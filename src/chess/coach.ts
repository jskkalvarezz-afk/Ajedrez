// El entrenador: juega a un nivel aproximado, revisa partidas y crea ejercicios con tus errores.
import { engine, type EngineLine } from './engine'
import {
  explainMistake, game, hangingPieces, legalMoves, PIECE_NAME, sanOf, severity, sideToMove, uciOf,
  type Pattern, type Puzzle, type Severity,
} from './core'

const rand = () => Math.random()
const pick = <T,>(a: T[]) => a[Math.floor(rand() * a.length)]

/**
 * Jugada del entrenador para un ELO aproximado (100 a 2.000).
 * Stockfish no baja de ~1.300 por sí mismo, así que lo debilitamos: poca profundidad,
 * algunas jugadas despistadas y elección «humana» entre las mejores.
 */
export async function chooseMove(fen: string, elo: number): Promise<string> {
  const legal = legalMoves(fen)
  if (!legal.length) throw new Error('sin jugadas')
  if (legal.length === 1) return uciOf(legal[0])
  const t = Math.min(1, Math.max(0, (elo - 100) / 1900)) // 0 = 100 ELO, 1 = 2.000
  const depth = Math.round(1 + t * 11) // 1..12
  const pRandom = 0.55 * (1 - t) ** 2.2 // 55 % a 100, ~20 % a 500, ~0 a 1.600+
  const temperature = 260 * (1 - t) + 15
  const lines = await engine.analyse(fen, depth, 6, 250 + Math.round(t * 700))
  if (!lines.length) return uciOf(pick(legal))
  const best = lines[0]
  // A niveles bajos a veces no ve su propio mate
  if (best.mate !== undefined && best.mate > 0 && rand() < 0.45 + 0.55 * t) return best.move
  if (rand() < pRandom) {
    // Despiste de principiante: le atraen las capturas y los jaques
    const natural = legal.filter((m) => m.captured || game(m.after).inCheck())
    return uciOf(natural.length && rand() < 0.5 ? pick(natural) : pick(legal))
  }
  const weights = lines.map((l) => Math.exp(-Math.max(0, best.score - l.score) / temperature))
  let r = rand() * weights.reduce((a, b) => a + b, 0)
  for (let i = 0; i < lines.length; i++) {
    r -= weights[i]
    if (r <= 0) return lines[i].move
  }
  return best.move
}

/** Jugada que defiende lo mejor posible (para prácticas de mate). */
export async function bestMove(fen: string): Promise<string> {
  const l = await engine.analyse(fen, 12, 1, 600)
  return l[0]?.move ?? uciOf(legalMoves(fen)[0])
}

export interface KeyError {
  ply: number
  moveNumber: string
  san: string
  bestSan: string
  severity: Severity
  pattern: Pattern
  text: string
  fenBefore: string
  bestUci: string
  lossCp: number
}

export interface MoveMark { ply: number; san: string; severity?: Severity; bestSan?: string }

export interface Analysis {
  marks: MoveMark[]
  keyErrors: KeyError[]
  blunders: number
  mistakes: number
  inaccuracies: number
  piecesGiven: number
  patterns: Partial<Record<Pattern, number>>
}

const clamp = (s: number) => Math.max(-1000, Math.min(1000, s))

/** Revisa una partida: errores del alumno, patrones repetidos y sus 3 errores clave. */
export async function analyseGame(
  fens: string[], ucis: string[], sans: string[], myColor: 'w' | 'b',
  onProgress: (done: number, total: number) => void = () => {}, depth = 10,
): Promise<Analysis> {
  const evals: (EngineLine | undefined)[] = []
  for (let i = 0; i < fens.length; i++) {
    onProgress(i, fens.length)
    evals.push((await engine.analyse(fens[i], depth, 1, 350))[0])
  }
  onProgress(fens.length, fens.length)
  const scoreOf = (i: number) => {
    const e = evals[i]
    if (!e) return game(fens[i]).isCheckmate() ? -10000 : 0
    return e.score
  }
  const a: Analysis = { marks: [], keyErrors: [], blunders: 0, mistakes: 0, inaccuracies: 0, piecesGiven: 0, patterns: {} }
  for (let i = 0; i < ucis.length; i++) {
    const before = fens[i]
    const san = sans[i]
    if (sideToMove(before) !== myColor) { a.marks.push({ ply: i, san }); continue }
    const sBefore = clamp(scoreOf(i))
    const sAfter = clamp(-scoreOf(i + 1))
    const loss = sBefore - sAfter
    const sev = sAfter > 600 ? null : severity(loss)
    const best = evals[i]?.move
    if (!sev || !best || best === ucis[i]) { a.marks.push({ ply: i, san }); continue }
    if (sev === 'BLUNDER') a.blunders++
    else if (sev === 'MISTAKE') a.mistakes++
    else a.inaccuracies++
    const mateAgainst = (evals[i + 1]?.mate ?? 0) > 0
    const mateFor = (evals[i]?.mate ?? 0) > 0
    const [pattern, text] = explainMistake(before, ucis[i], best, mateAgainst, mateFor)
    if (sev !== 'INACCURACY') {
      a.patterns[pattern] = (a.patterns[pattern] ?? 0) + 1
      if (pattern === 'HANGING' || (pattern === 'BAD_TRADE' && loss >= 200)) a.piecesGiven++
    }
    const bestSan = sanOf(before, best)
    const full = parseInt(before.split(' ')[5] || '1', 10)
    a.marks.push({ ply: i, san, severity: sev, bestSan })
    a.keyErrors.push({
      ply: i, moveNumber: `${full}${myColor === 'w' ? '.' : '...'}`, san, bestSan, severity: sev, pattern,
      text, fenBefore: before, bestUci: best, lossCp: loss,
    })
  }
  a.keyErrors = [...a.keyErrors].sort((x, y) => y.lossCp - x.lossCp).slice(0, 3).sort((x, y) => x.ply - y.ply)
  return a
}

/** Convierte un error clave en un ejercicio de repaso con tu propia posición. */
export async function exerciseFrom(e: KeyError, gameId: string): Promise<Puzzle> {
  const lines = await engine.analyse(e.fenBefore, 12, 3, 800)
  const top = lines[0]?.score ?? 0
  const accept = lines.filter((l) => top - l.score <= 30).map((l) => l.move).filter((m) => m !== e.bestUci)
  const theme = e.pattern === 'MISSED_MATE' ? 'mate' : e.pattern === 'MISSED_FREE_PIECE' ? 'hangingPiece' : 'mis partidas'
  return {
    id: `mia-${gameId}-${e.ply}`, fen: e.fenBefore, moves: [e.bestUci], rating: 800, themes: [theme, 'mis partidas'],
    setup: false, source: 'partida', note: `En la partida jugaste ${e.san}. ${e.text}`, accept, goal: 'Encuentra la mejor jugada',
  }
}

/** Aviso en partidas de práctica si acabas de dejar una pieza sin defensa. */
export function safetyWarning(after: string, me: 'w' | 'b'): string | null {
  const h = hangingPieces(after, me).find((x) => x.loss >= 200)
  return h ? `Ojo: ${PIECE_NAME[h.piece]} de ${h.square} está sin defensa suficiente.` : null
}
