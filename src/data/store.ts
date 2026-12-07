// Datos de cada perfil, guardados en este dispositivo (localStorage).
import { useEffect, useState } from 'preact/hooks'
import type { Puzzle } from '../chess/core'
import type { Analysis } from '../chess/coach'
import { CHAPTERS, TEST_PASS } from '../book'

// ------------------------------------------------------------------ Días

/** Día local como número (días desde 1970 en la zona horaria del móvil). */
export function dayOf(d = new Date()): number {
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000)
}
export const todayDay = () => dayOf()
export function dateOfDay(day: number): Date {
  const d = new Date(day * 86400000)
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
}
export const isSunday = (day = todayDay()) => dateOfDay(day).getDay() === 0
/** Semana lunes-domingo a la que pertenece el día. */
const weekOf = (day: number) => Math.floor((day - 4) / 7) // 1970-01-05 fue lunes

// ------------------------------------------------------------------ Tipos

export interface Settings {
  reminderHour: number
  reminderMinute: number
  chessComUser: string
  coachElo: number
  autoCoach: boolean
  warnings: boolean
  sound: boolean
}

export interface ReviewItem { puzzle: Puzzle; step: number; due: number; fromLostGame?: boolean }

export interface GameRecord {
  id: string
  source: 'coach' | 'chesscom'
  day: number
  endTime: number
  pgn: string
  myColor: 'w' | 'b'
  result: 'win' | 'loss' | 'draw'
  opponent: string
  opponentElo: number
  myElo: number
  analysis?: Analysis
  exam?: boolean
}

export interface ChapterProgress {
  read: boolean
  exercisesDone: boolean
  testBest: number
  passed: boolean
  gameDone?: boolean
}

export interface TodaySession {
  day: number
  done: string[]
  shortDone: boolean
}

export interface ProfileData {
  v: 1
  settings: Settings
  stage: number
  puzzleRating: number
  themeStats: Record<string, [number, number]>
  trainedDays: Record<number, 'full' | 'short'>
  today: TodaySession
  reviews: ReviewItem[]
  seen: string[]
  book: Record<string, ChapterProgress>
  games: GameRecord[]
  ratingHistory: [number, number][]
  startRapid: number
  bestRapid: number
  recordBase: number
  currentRapid: number
  achievements: Record<string, number>
  matesSolved: number
  itemsSolved: number
  exam: { puzzlesBest: number; puzzlesPassed: boolean; queenMate: boolean; gameResults: ('win' | 'loss' | 'draw')[]; passedStages: number[] }
  lastSync: number
  syncMessage: string
  firstOpenDay: number
}

export interface Profile { id: string; name: string; emoji: string; color: string }

export const PROFILES: Profile[] = [
  { id: 'jose', name: 'Jose', emoji: '♞', color: '#2f6f4f' },
  { id: 'saray', name: 'Saray', emoji: '♛', color: '#8a3b6b' },
]

function newData(profileId: string): ProfileData {
  const jose = profileId === 'jose'
  return {
    v: 1,
    settings: {
      reminderHour: 18, reminderMinute: 0, chessComUser: jose ? 'jskkkk84' : '',
      coachElo: jose ? 500 : 150, autoCoach: true, warnings: !jose, sound: true,
    },
    stage: jose ? 1 : 0,
    puzzleRating: jose ? 600 : 400,
    themeStats: {}, trainedDays: {}, today: { day: todayDay(), done: [], shortDone: false },
    reviews: [], seen: [], book: {}, games: [], ratingHistory: [],
    startRapid: 0, bestRapid: 0, recordBase: 0, currentRapid: 0,
    achievements: {}, matesSolved: 0, itemsSolved: 0,
    exam: { puzzlesBest: 0, puzzlesPassed: false, queenMate: false, gameResults: [], passedStages: [] },
    lastSync: -1, syncMessage: '', firstOpenDay: todayDay(),
  }
}

// ------------------------------------------------------------------ Estado global

const KEY = 'ajedrez.v1.'
let profileId: string | null = localStorage.getItem(KEY + 'perfil')
let data: ProfileData | null = null
const listeners = new Set<() => void>()
let version = 0

function load(id: string): ProfileData {
  try {
    const raw = localStorage.getItem(KEY + 'datos.' + id)
    if (raw) return { ...newData(id), ...JSON.parse(raw) }
  } catch { /* datos dañados: empezamos de cero */ }
  return newData(id)
}

function save() {
  if (!profileId || !data) return
  try {
    localStorage.setItem(KEY + 'datos.' + profileId, JSON.stringify(data))
  } catch {
    // Sin espacio: recortamos lo menos importante y reintentamos
    data.seen = data.seen.slice(-1500)
    data.games = data.games.slice(-80)
    try { localStorage.setItem(KEY + 'datos.' + profileId, JSON.stringify(data)) } catch { /* nada más que hacer */ }
  }
}

function emit() {
  version++
  listeners.forEach((l) => l())
}

export function currentProfile(): Profile | null {
  return PROFILES.find((p) => p.id === profileId) ?? null
}

export function selectProfile(id: string | null) {
  profileId = id
  if (id) localStorage.setItem(KEY + 'perfil', id)
  else localStorage.removeItem(KEY + 'perfil')
  data = id ? load(id) : null
  if (data) { rollDay(); checkAchievements() }
  emit()
}

export function get(): ProfileData {
  if (!data) data = load(profileId ?? 'jose')
  return data
}

export function update(f: (d: ProfileData) => void) {
  const d = get()
  f(d)
  save()
  emit()
}

/** Hook: vuelve a pintar el componente cuando cambian los datos. */
export function useStore(): ProfileData {
  const [, set] = useState(version)
  useEffect(() => {
    const l = () => set(version)
    listeners.add(l)
    return () => { listeners.delete(l) }
  }, [])
  return get()
}

if (profileId) selectProfile(profileId)

// ------------------------------------------------------------------ Sesión del día

export function rollDay() {
  const d = todayDay()
  const t = get().today
  if (t.day !== d) update((x) => { x.today = { day: d, done: [], shortDone: false } })
}

export function markBlockDone(block: string, allBlocks: string[]) {
  rollDay()
  update((d) => {
    if (!d.today.done.includes(block)) d.today.done.push(block)
    if (allBlocks.every((b) => d.today.done.includes(b))) d.trainedDays[d.today.day] = 'full'
  })
  checkAchievements()
}

export function markShortDone() {
  rollDay()
  update((d) => {
    d.today.shortDone = true
    if (d.trainedDays[d.today.day] !== 'full') d.trainedDays[d.today.day] = 'short'
  })
  checkAchievements()
}

export const trainedToday = (d = get()) => d.trainedDays[todayDay()] !== undefined

/**
 * Racha: días seguidos con sesión. Se permite 1 día de descanso por semana (lunes a domingo).
 * Si hoy aún no has entrenado, cuenta hasta ayer.
 */
export function streak(d = get()): number {
  const days = new Set(Object.keys(d.trainedDays).map(Number))
  if (!days.size) return 0
  let day = todayDay()
  if (!days.has(day)) day--
  let count = 0
  const rest = new Set<number>()
  for (;;) {
    if (days.has(day)) { count++; day--; continue }
    const w = weekOf(day)
    if (!rest.has(w) && days.has(day - 1) && count > 0) { rest.add(w); day--; continue }
    break
  }
  return count
}

export function bestStreak(d = get()): number {
  const days = Object.keys(d.trainedDays).map(Number).sort((a, b) => a - b)
  let best = 0, cur = 0, prev = -1e9
  for (const x of days) {
    cur = x === prev + 1 || x === prev + 2 ? cur + 1 : 1
    best = Math.max(best, cur)
    prev = x
  }
  return best
}

// ------------------------------------------------------------------ Problemas y repasos

export const REVIEW_STEPS = [1, 3, 7, 21]

export function recordPuzzle(p: Puzzle, solved: boolean, clean: boolean, fromReview?: ReviewItem) {
  update((d) => {
    if (p.source === 'lichess') {
      const expected = 1 / (1 + 10 ** ((p.rating - d.puzzleRating) / 400))
      d.puzzleRating = Math.round(Math.min(3000, Math.max(200, d.puzzleRating + 24 * ((clean ? 1 : 0) - expected))))
    }
    for (const t of statThemes(p)) {
      const s = d.themeStats[t] ?? [0, 0]
      d.themeStats[t] = [s[0] + (clean ? 1 : 0), s[1] + 1]
    }
    const today = todayDay()
    if (fromReview) {
      d.reviews = d.reviews.filter((r) => r.puzzle.id !== fromReview.puzzle.id)
      if (clean) {
        const next = fromReview.step + 1
        if (next < REVIEW_STEPS.length) d.reviews.push({ ...fromReview, step: next, due: today + REVIEW_STEPS[next] })
        if (fromReview.fromLostGame) d.achievements.venganza ??= today
      } else d.reviews.push({ ...fromReview, step: 0, due: today + REVIEW_STEPS[0] })
    } else if (!clean && !d.reviews.some((r) => r.puzzle.id === p.id)) {
      d.reviews.push({ puzzle: p, step: 0, due: today + REVIEW_STEPS[0] })
    }
    d.seen = [...d.seen, p.id].slice(-4000)
    if (solved && p.themes.some((t) => t.startsWith('mate'))) d.matesSolved++
    if (solved) d.itemsSolved++
  })
  checkAchievements()
}

export function addReview(p: Puzzle, fromLostGame = false) {
  update((d) => {
    if (!d.reviews.some((r) => r.puzzle.id === p.id)) d.reviews.push({ puzzle: p, step: 0, due: todayDay(), fromLostGame })
  })
}

export const dueReviews = (d = get()) => d.reviews.filter((r) => r.due <= todayDay())

export const THEME_NAMES: Record<string, string> = {
  hangingPiece: 'Piezas colgadas', mateIn1: 'Mate en 1', mateIn2: 'Mate en 2', backRankMate: 'Mate del pasillo',
  fork: 'Ataque doble', pin: 'Clavada', skewer: 'Pincho', discoveredAttack: 'Ataque a la descubierta',
  trappedPiece: 'Pieza atrapada', capturingDefender: 'Eliminar al defensor', libro: 'Ejercicios del libro',
  'mis partidas': 'De mis partidas', otros: 'Otros',
}

function statThemes(p: Puzzle): string[] {
  if (p.source === 'libro') return ['libro']
  const t = p.themes.filter((x) => x in THEME_NAMES)
  return t.length ? t : [p.source === 'lichess' ? 'otros' : 'mis partidas']
}

// ------------------------------------------------------------------ Libro

export function chapterProgress(id: string, d = get()): ChapterProgress {
  return d.book[id] ?? { read: false, exercisesDone: false, testBest: 0, passed: false }
}

export function setChapter(id: string, f: (c: ChapterProgress) => void) {
  update((d) => {
    const c = { ...chapterProgress(id, d) }
    f(c)
    d.book[id] = c
  })
  checkAchievements()
}

export function recordTest(id: string, correct: number) {
  setChapter(id, (c) => {
    c.testBest = Math.max(c.testBest, correct)
    if (correct >= TEST_PASS) c.passed = true
  })
}

/** Un capítulo está abierto si el anterior está aprobado, o si es de una parte anterior a la etapa del perfil. */
export function chapterUnlocked(id: string, d = get()): boolean {
  const i = CHAPTERS.findIndex((c) => c.id === id)
  if (i <= 0) return true
  const ch = CHAPTERS[i]
  if (ch.part < d.stage) return true
  const prev = CHAPTERS[i - 1]
  if (prev.part < ch.part && ch.part <= d.stage) return true
  return chapterProgress(prev.id, d).passed
}

/** Capítulo en el que vas: el primero de tu etapa sin aprobar. */
export function currentChapter(d = get()) {
  return CHAPTERS.find((c) => c.part >= d.stage && !chapterProgress(c.id, d).passed && chapterUnlocked(c.id, d))
    ?? CHAPTERS.find((c) => !chapterProgress(c.id, d).passed)
    ?? CHAPTERS[CHAPTERS.length - 1]
}

// ------------------------------------------------------------------ Partidas

export function saveGame(g: GameRecord) {
  update((d) => {
    const isNew = !d.games.some((x) => x.id === g.id)
    d.games = [...d.games.filter((x) => x.id !== g.id), g].sort((a, b) => a.endTime - b.endTime).slice(-150)
    if (isNew && g.source === 'coach' && d.settings.autoCoach && !g.exam) {
      const delta = g.result === 'win' ? 50 : g.result === 'loss' ? -50 : 0
      d.settings.coachElo = Math.min(2000, Math.max(100, d.settings.coachElo + delta))
    }
  })
  checkAchievements()
}

export function topPatterns(d = get()): [string, number][] {
  const acc: Record<string, number> = {}
  d.games.filter((g) => g.analysis).slice(-15).forEach((g) => {
    for (const [k, v] of Object.entries(g.analysis!.patterns)) acc[k] = (acc[k] ?? 0) + (v ?? 0)
  })
  return Object.entries(acc).sort((a, b) => b[1] - a[1])
}

export function recentPiecesGiven(d = get()): number {
  const last = d.games.filter((g) => g.analysis).slice(-10)
  return last.length ? last.reduce((s, g) => s + g.analysis!.piecesGiven, 0) / last.length : 0
}

/** Etapa 1: menos de 1 pieza regalada por partida en las 10 últimas partidas revisadas. */
export function gamesCriterion(d = get()): boolean {
  const last = d.games.filter((g) => g.analysis).slice(-10)
  return last.length >= 10 && last.reduce((s, g) => s + g.analysis!.piecesGiven, 0) < last.length
}

// ------------------------------------------------------------------ Exámenes de etapa

export function examStatus(d = get()) {
  const e = d.exam
  if (d.stage === 0) {
    const wins = e.gameResults.slice(-5).filter((r) => r === 'win').length
    return {
      parts: [
        { label: '20 posiciones: 16 bien o más', ok: e.puzzlesPassed, detail: `Mejor: ${e.puzzlesBest}/20` },
        { label: 'Mate con dama y rey en 20 jugadas o menos', ok: e.queenMate, detail: e.queenMate ? 'Conseguido' : 'Pendiente' },
        { label: 'Ganar 3 de 5 partidas al entrenador (nivel 300)', ok: wins >= 3, detail: `${wins} de las últimas ${Math.min(5, e.gameResults.length)}` },
      ],
    }
  }
  return {
    parts: [
      { label: '20 problemas de piezas colgadas: 18 bien o más', ok: e.puzzlesPassed, detail: `Mejor: ${e.puzzlesBest}/20` },
      { label: 'Menos de 1 pieza regalada por partida (10 últimas)', ok: gamesCriterion(d), detail: `Ahora: ${recentPiecesGiven(d).toFixed(1)} por partida` },
    ],
  }
}

export function recordExamPuzzles(correct: number) {
  update((d) => {
    d.exam.puzzlesBest = Math.max(d.exam.puzzlesBest, correct)
    if (correct >= (d.stage === 0 ? 16 : 18)) d.exam.puzzlesPassed = true
  })
  checkStagePass()
}

export function recordExamQueenMate() {
  update((d) => { d.exam.queenMate = true })
  checkStagePass()
}

export function recordExamGame(r: 'win' | 'loss' | 'draw') {
  update((d) => { d.exam.gameResults = [...d.exam.gameResults, r].slice(-5) })
  checkStagePass()
}

/** Si todas las partes del examen están aprobadas, sube de etapa. */
export function checkStagePass(): boolean {
  const d = get()
  if (!examStatus(d).parts.every((p) => p.ok)) return false
  update((x) => {
    x.exam.passedStages = [...x.exam.passedStages, x.stage]
    x.achievements['etapa' + x.stage] ??= todayDay()
    x.stage++
    x.exam = { puzzlesBest: 0, puzzlesPassed: false, queenMate: false, gameResults: [], passedStages: x.exam.passedStages }
    if (x.stage === 1) x.settings.warnings = true
  })
  return true
}

// ------------------------------------------------------------------ Logros

export interface AchievementDef { id: string; title: string; how: string }

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'primera_sesion', title: 'Primera sesión', how: 'Completar tu primera sesión de 1 hora' },
  { id: 'semana', title: 'Semana completa', how: '7 días seguidos de racha' },
  { id: 'mes', title: 'Mes de hierro', how: '30 días seguidos de racha' },
  { id: 'primer_capitulo', title: 'Primer capítulo', how: 'Aprobar el test de un capítulo del libro' },
  { id: 'parte0', title: 'Primeros pasos', how: 'Aprobar los 12 capítulos de la Parte 0 del libro' },
  { id: 'parte1', title: 'Sin regalos', how: 'Aprobar los 10 capítulos de la Parte 1 del libro' },
  { id: 'mate_dama', title: 'Mate con dama', how: 'Dar mate con dama y rey contra el entrenador' },
  { id: 'primera_victoria', title: 'Primera victoria', how: 'Ganar una partida completa al entrenador' },
  { id: 'manos_limpias', title: 'Manos limpias', how: '5 partidas seguidas contra el entrenador sin regalar piezas' },
  { id: 'cazador', title: 'Cazador de mates', how: '50 mates resueltos' },
  { id: 'cien', title: '100 ejercicios', how: 'Resolver 100 ejercicios y problemas' },
  { id: 'record', title: 'Nuevo récord', how: 'Superar tu mejor ELO de rápidas en Chess.com' },
  { id: 'mas100', title: '+100', how: 'Subir 100 puntos de ELO desde que empezaste (se repite cada 100)' },
  { id: 'etapa0', title: 'Etapa 0 superada', how: 'Aprobar el examen de la etapa 0' },
  { id: 'etapa1', title: 'Etapa 1 superada', how: 'Aprobar el examen de la etapa 1' },
  { id: 'venganza', title: 'Venganza', how: 'Resolver bien un ejercicio sacado de una partida que perdiste' },
]

export function checkAchievements() {
  if (!profileId) return
  const d = get()
  const today = todayDay()
  const got = { ...d.achievements }
  const give = (id: string) => { got[id] ??= today }
  if (Object.values(d.trainedDays).includes('full')) give('primera_sesion')
  const s = Math.max(streak(d), bestStreak(d))
  if (s >= 7) give('semana')
  if (s >= 30) give('mes')
  if (Object.values(d.book).some((c) => c.passed)) give('primer_capitulo')
  for (const part of [0, 1]) {
    const chs = CHAPTERS.filter((c) => c.part === part)
    if (chs.every((c) => chapterProgress(c.id, d).passed)) give('parte' + part)
  }
  if (chapterProgress('P0C09', d).gameDone || d.exam.queenMate) give('mate_dama')
  if (d.games.some((g) => g.source === 'coach' && g.result === 'win')) give('primera_victoria')
  const coach = d.games.filter((g) => g.source === 'coach' && g.analysis).slice(-5)
  if (coach.length === 5 && coach.every((g) => g.analysis!.piecesGiven === 0)) give('manos_limpias')
  if (d.matesSolved >= 50) give('cazador')
  if (d.itemsSolved >= 100) give('cien')
  if (d.recordBase > 0 && d.currentRapid > d.recordBase) give('record')
  if (d.startRapid > 0) for (let i = 1; i <= Math.floor((d.currentRapid - d.startRapid) / 100); i++) give('mas100_' + i)
  if (Object.keys(got).length !== Object.keys(d.achievements).length) update((x) => { x.achievements = got })
}

// ------------------------------------------------------------------ Copia de seguridad

export function exportAll(): string {
  const out: Record<string, unknown> = { app: 'mi-entrenador-de-ajedrez', fecha: new Date().toISOString(), perfiles: {} }
  for (const p of PROFILES) {
    const raw = localStorage.getItem(KEY + 'datos.' + p.id)
    if (raw) (out.perfiles as Record<string, unknown>)[p.id] = JSON.parse(raw)
  }
  return JSON.stringify(out)
}

export function importAll(text: string): string[] {
  const o = JSON.parse(text)
  if (o.app !== 'mi-entrenador-de-ajedrez' || !o.perfiles) throw new Error('Este archivo no es una copia de la app.')
  const done: string[] = []
  for (const p of PROFILES) {
    if (o.perfiles[p.id]) {
      localStorage.setItem(KEY + 'datos.' + p.id, JSON.stringify(o.perfiles[p.id]))
      done.push(p.name)
    }
  }
  if (profileId) selectProfile(profileId)
  return done
}
