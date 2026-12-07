// Arma la sesión del día según la etapa, el capítulo del libro, los repasos y los errores recientes.
import type { Puzzle } from '../chess/core'
import type { Chapter, Item } from '../book/types'
import { CHAPTERS } from '../book'
import { chapterProgress, currentChapter, dueReviews, get, isSunday, topPatterns, type ProfileData, type ReviewItem } from './store'
import { pickPuzzles, shuffle } from './puzzles'

/** Un ejercicio: elemento del libro o problema. */
export type Task =
  | { kind: 'item'; item: Item; chapterId?: string }
  | { kind: 'puzzle'; puzzle: Puzzle; review?: ReviewItem }

export interface Block { id: string; title: string; minutes: number; desc: string }

export function blocksFor(d: ProfileData = get(), day?: number): Block[] {
  const ch = currentChapter(d)
  if (d.stage === 0) {
    const hasReview = d.reviews.length > 0 || Object.values(d.book).some((c) => c.passed)
    const out: Block[] = []
    if (hasReview) out.push({ id: 'repaso', title: 'Repaso', minutes: 10, desc: 'Ejercicios de lo que ya has aprendido' })
    out.push({ id: 'libro', title: 'Libro', minutes: hasReview ? 25 : 35, desc: `Capítulo ${ch.num}: ${ch.title}` })
    out.push({ id: 'practica', title: 'Práctica', minutes: 15, desc: ch.game ? ch.game.goal : 'Ejercicios del capítulo y anteriores' })
    out.push({ id: 'partida', title: 'Partida con ayuda', minutes: 10, desc: 'Una partida contra el entrenador, que te avisa si dejas algo colgado' })
    return out
  }
  const sunday = isSunday(day)
  return [
    { id: 'calentamiento', title: 'Calentamiento', minutes: 10, desc: 'Problemas tácticos rápidos y tus repasos' },
    { id: 'libro', title: 'Libro', minutes: 15, desc: `Parte ${ch.part}, capítulo ${ch.num}: ${ch.title}` },
    { id: 'calculo', title: 'Cálculo', minutes: 10, desc: '3 problemas más difíciles, sin prisa' },
    sunday
      ? { id: 'semana', title: 'Tus partidas de la semana', minutes: 20, desc: 'Revisión de tus rápidas de Chess.com' }
      : { id: 'partida', title: 'Partida contra el entrenador', minutes: 20, desc: 'Partida a tu nivel, sin prisa' },
    { id: 'revision', title: 'Revisión', minutes: 5, desc: 'Tus errores clave, explicados' },
  ]
}

const reviewTasks = (max: number): Task[] =>
  dueReviews().sort((a, b) => a.due - b.due).slice(0, max).map((r) => ({ kind: 'puzzle', puzzle: r.puzzle, review: r }))

/** Ejercicios del libro de los capítulos ya aprobados (y del actual si se pide). */
function bookItems(n: number, includeCurrent = false): Task[] {
  const d = get()
  const cur = currentChapter(d)
  const chs = CHAPTERS.filter((c) => chapterProgress(c.id, d).passed || (includeCurrent && c.id === cur.id))
  const items: Task[] = chs.flatMap((c) => [...c.exercises, ...(c.test ?? [])].map((item) => ({ kind: 'item' as const, item, chapterId: c.id })))
  return shuffle(items).slice(0, n)
}

/** Problemas de la base para los temas de los capítulos aprobados (etapa 0). */
async function bankFromChapters(n: number): Promise<Task[]> {
  const d = get()
  const banks = CHAPTERS.filter((c) => c.bank && chapterProgress(c.id, d).passed).map((c) => c.bank!)
  if (!banks.length) return []
  const themes = [...new Set(banks.flatMap((b) => b.themes))]
  const max = Math.max(...banks.map((b) => b.maxRating))
  return (await pickPuzzles(n, Math.min(d.puzzleRating, max), themes, { maxRating: max })).map((p) => ({ kind: 'puzzle', puzzle: p }))
}

function focusThemes(): string[] {
  const top = topPatterns()[0]?.[0]
  if (top === 'MISSED_MATE' || top === 'ALLOWED_MATE') return ['mateIn1', 'mateIn2', 'backRankMate', 'hangingPiece']
  if (top === 'HANGING' || top === 'MISSED_FREE_PIECE' || top === 'BAD_TRADE') return ['hangingPiece', 'trappedPiece', 'capturingDefender', 'mateIn1']
  return ['hangingPiece', 'mateIn1', 'mateIn2', 'backRankMate', 'fork', 'pin', 'trappedPiece', 'capturingDefender', 'skewer', 'discoveredAttack']
}

export async function warmupTasks(total = 14): Promise<Task[]> {
  const d = get()
  const rev = reviewTasks(8)
  if (d.stage === 0) {
    const bank = await bankFromChapters(Math.max(0, Math.floor((total - rev.length) / 2)))
    const items = bookItems(total - rev.length - bank.length, true)
    return [...rev, ...shuffle([...items, ...bank])]
  }
  const fresh = await pickPuzzles(Math.max(8, total - rev.length), d.puzzleRating - 100, focusThemes())
  return [...rev, ...fresh.map((p) => ({ kind: 'puzzle' as const, puzzle: p }))]
}

export async function practiceTasks(): Promise<Task[]> {
  const d = get()
  const cur = currentChapter(d)
  const own = cur.exercises.map((item) => ({ kind: 'item' as const, item, chapterId: cur.id }))
  const bank = cur.bank ? (await chapterBank(cur, 4)) : []
  return [...shuffle(own), ...bank, ...bookItems(Math.max(0, 10 - own.length - bank.length))].slice(0, 12)
}

export async function chapterBank(ch: Chapter, count: number): Promise<Task[]> {
  if (!ch.bank) return []
  const b = ch.bank
  const r = Math.min(get().puzzleRating, b.maxRating - 100)
  return (await pickPuzzles(count, r, b.themes, { maxRating: b.maxRating, spread: 200 })).map((p) => ({ kind: 'puzzle', puzzle: p }))
}

/** Test del capítulo: sus 8 preguntas, o 8 problemas de la base de su tema. */
export async function chapterTest(ch: Chapter): Promise<Task[]> {
  if (ch.test?.length) return ch.test.map((item) => ({ kind: 'item', item, chapterId: ch.id }))
  return chapterBank(ch, 8)
}

export async function calcTasks(): Promise<Task[]> {
  return (await pickPuzzles(3, get().puzzleRating + 200, null, { spread: 120, maxMoves: 8 })).map((p) => ({ kind: 'puzzle', puzzle: p }))
}

export const shortTasks = () => warmupTasks(12)

export async function themedTasks(theme: string, count = 10): Promise<Task[]> {
  return (await pickPuzzles(count, get().puzzleRating, [theme])).map((p) => ({ kind: 'puzzle', puzzle: p }))
}

export const reviewsOnly = (): Task[] => dueReviews().map((r) => ({ kind: 'puzzle', puzzle: r.puzzle, review: r }))

/** Examen de etapa: 20 posiciones. */
export async function examTasks(): Promise<Task[]> {
  const d = get()
  if (d.stage === 0) {
    const items: Task[] = CHAPTERS.filter((c) => c.part === 0)
      .flatMap((c) => (c.test ?? []).filter((i) => i.kind !== 'choice').map((item) => ({ kind: 'item' as const, item, chapterId: c.id })))
    const bank = (await pickPuzzles(8, 550, ['hangingPiece', 'mateIn1'], { maxRating: 750, spread: 200 })).map((p) => ({ kind: 'puzzle' as const, puzzle: p }))
    return shuffle([...shuffle(items).slice(0, 20 - bank.length), ...bank])
  }
  return (await pickPuzzles(20, 850, ['hangingPiece'], { spread: 200 })).map((p) => ({ kind: 'puzzle', puzzle: p }))
}
