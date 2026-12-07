// Banco de problemas de la base pública de Lichess (filtrados al publicar la app).
import { puzzleFromCsv, type Puzzle } from '../chess/core'
import { get } from './store'

let all: Puzzle[] | null = null
let loading: Promise<Puzzle[]> | null = null

export function loadPuzzles(): Promise<Puzzle[]> {
  if (all) return Promise.resolve(all)
  loading ??= fetch(new URL('puzzles.csv', document.baseURI).href)
    .then((r) => (r.ok ? r.text() : ''))
    .catch(() => '')
    .then((t) => {
      all = t.split('\n').slice(1).map(puzzleFromCsv).filter((p): p is Puzzle => p !== null)
      return all
    })
  return loading
}

export const puzzleCount = () => all?.length ?? 0

/**
 * Elige `n` problemas cerca de `rating`, de los temas dados, que no hayas visto.
 * Si no hay suficientes, va abriendo el margen.
 */
export async function pickPuzzles(n: number, rating: number, themes: string[] | null, opts: { spread?: number; maxRating?: number; maxMoves?: number } = {}): Promise<Puzzle[]> {
  const list = await loadPuzzles()
  const seen = new Set(get().seen)
  let spread = opts.spread ?? 150
  const ok = (p: Puzzle) =>
    (!themes || p.themes.some((t) => themes.includes(t))) &&
    (opts.maxRating === undefined || p.rating <= opts.maxRating) &&
    (opts.maxMoves === undefined || p.moves.length <= opts.maxMoves)
  const pool = list.filter(ok)
  let cand: Puzzle[] = []
  for (let i = 0; i < 6 && cand.length < n; i++, spread *= 1.6) {
    cand = pool.filter((p) => Math.abs(p.rating - rating) <= spread && !seen.has(p.id))
  }
  if (cand.length < n) cand = pool.filter((p) => !seen.has(p.id))
  if (cand.length < n) cand = pool
  return shuffle(cand).slice(0, n)
}

export function shuffle<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
