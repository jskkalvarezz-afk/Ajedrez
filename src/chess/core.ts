// Utilidades de ajedrez sobre chess.js: seguridad de piezas, mates, problemas y explicación de errores.
import { Chess, type Move, type Square, type Color, type PieceSymbol } from 'chess.js'

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
export const VALUE: Record<PieceSymbol, number> = { p: 100, n: 300, b: 320, r: 500, q: 900, k: 0 }
export const SQUARES: Square[] = (() => {
  const out: Square[] = []
  for (const r of '12345678') for (const f of 'abcdefgh') out.push((f + r) as Square)
  return out
})()

export const game = (fen: string) => new Chess(fen, { skipValidation: true })

export function uciOf(m: { from: string; to: string; promotion?: string }) {
  return m.from + m.to + (m.promotion ?? '')
}

export function parseUci(u: string) {
  return { from: u.slice(0, 2) as Square, to: u.slice(2, 4) as Square, promotion: (u[4] as PieceSymbol | undefined) }
}

/** Juega una jugada uci y devuelve la nueva FEN (o null si es ilegal). */
export function playUci(fen: string, u: string): string | null {
  const g = game(fen)
  try {
    g.move(parseUci(u))
    return g.fen()
  } catch {
    return null
  }
}

export function sanOf(fen: string, u: string): string {
  const g = game(fen)
  try {
    return g.move(parseUci(u)).san
  } catch {
    return u
  }
}

export function legalMoves(fen: string): Move[] {
  return game(fen).moves({ verbose: true })
}

export function isMate(fen: string) {
  return game(fen).isCheckmate()
}

export function sideToMove(fen: string): Color {
  return fen.split(' ')[1] === 'b' ? 'b' : 'w'
}

/** Misma posición con el turno del otro bando (sin captura al paso). */
export function flipTurn(fen: string): string {
  const p = fen.split(' ')
  p[1] = p[1] === 'w' ? 'b' : 'w'
  p[3] = '-'
  return p.join(' ')
}

export const PIECE_NAME: Record<PieceSymbol, string> = { p: 'el peón', n: 'el caballo', b: 'el alfil', r: 'la torre', q: 'la dama', k: 'el rey' }

/** Intercambio estático en una casilla, empezando el bando que mueve. Ganancia en centipeones (>= 0). */
export function see(fen: string, target: Square): number {
  const g = game(fen)
  const victim = g.get(target)
  if (!victim || victim.color === g.turn()) return 0
  const caps = g.moves({ verbose: true }).filter((m) => m.to === target)
  if (!caps.length) return 0
  caps.sort((a, b) => (VALUE[a.piece] || 10000) - (VALUE[b.piece] || 10000))
  const m = caps[0]
  const gain = VALUE[victim.type] + (m.promotion ? VALUE[m.promotion] - 100 : 0)
  return Math.max(0, gain - see(m.after, target))
}

export interface Hanging { square: Square; piece: PieceSymbol; loss: number }

/** Piezas del bando `color` que el rival puede ganar ahora con un intercambio simple. */
export function hangingPieces(fen: string, color: Color): Hanging[] {
  const view = sideToMove(fen) === color ? flipTurn(fen) : fen
  const g = game(view)
  const out: Hanging[] = []
  for (const s of SQUARES) {
    const pc = g.get(s)
    if (!pc || pc.color !== color || pc.type === 'k') continue
    if (!g.isAttacked(s, color === 'w' ? 'b' : 'w')) continue
    const loss = see(view, s)
    if (loss >= 100) out.push({ square: s, piece: pc.type, loss })
  }
  return out.sort((a, b) => b.loss - a.loss)
}

export function matesInOne(fen: string): Move[] {
  return game(fen).moves({ verbose: true }).filter((m) => game(m.after).isCheckmate())
}

/** Primera jugada que da mate en n (o null). */
export function mateIn(fen: string, n: number): Move | null {
  for (const m of game(fen).moves({ verbose: true })) {
    const g2 = game(m.after)
    if (g2.isCheckmate()) return m
    if (n > 1) {
      const replies = g2.moves({ verbose: true })
      if (replies.length && replies.every((r) => mateIn(r.after, n - 1) !== null)) return m
    }
  }
  return null
}

// ------------------------------------------------------------------ Problemas

export interface Puzzle {
  id: string
  fen: string
  moves: string[] // uci; si setup, la primera es del rival
  rating: number
  themes: string[]
  setup: boolean
  source: 'lichess' | 'libro' | 'partida'
  note?: string
  accept?: string[]
  /** Texto propio del objetivo (si no, se deduce de los temas). */
  goal?: string
}

export function puzzleFromCsv(line: string): Puzzle | null {
  const p = line.split(',')
  if (p.length < 5) return null
  const rating = parseInt(p[3], 10)
  if (!p[1] || isNaN(rating)) return null
  return { id: p[0], fen: p[1], moves: p[2].trim().split(' '), rating, themes: p[4].trim().split(' '), setup: true, source: 'lichess' }
}

export function puzzleGoal(p: Puzzle): string {
  if (p.goal) return p.goal
  const t = p.themes
  if (t.includes('mateIn1')) return 'Mate en 1'
  if (t.includes('mateIn2')) return 'Mate en 2'
  if (t.includes('mateIn3')) return 'Mate en 3'
  if (t.includes('mate')) return 'Da mate'
  if (t.includes('hangingPiece')) return 'Captura la pieza sin defensa'
  return 'Gana material'
}

export function startOf(p: Puzzle): string {
  return p.setup ? playUci(p.fen, p.moves[0])! : p.fen
}

export function lineOf(p: Puzzle): string[] {
  return p.setup ? p.moves.slice(1) : p.moves
}

export type Answer = { ok: true; reply?: string; solved: boolean } | { ok: false; why: string }

/** Estado de un problema mientras se resuelve. */
export class PuzzleRun {
  fen: string
  index = 0
  mistakes = 0
  usedHint = false
  readonly student: Color
  private line: string[]
  constructor(readonly puzzle: Puzzle) {
    this.fen = startOf(puzzle)
    this.line = lineOf(puzzle)
    this.student = sideToMove(this.fen)
  }
  get done() { return this.index >= this.line.length }
  expected(): string | undefined { return this.line[this.index] }

  attempt(u: string): Answer {
    const exp = this.line[this.index]
    const after = playUci(this.fen, u)
    if (!after) return { ok: false, why: 'Esa jugada no es legal.' }
    const isLast = this.index === this.line.length - 1
    const matesNow = isMate(after)
    const expMates = isMate(playUci(this.fen, exp) ?? this.fen)
    const alt = this.index === 0 && (this.puzzle.accept ?? []).includes(u)
    const ok = u === exp || alt || (isLast && matesNow) || (matesNow && expMates)
    if (!ok) {
      this.mistakes++
      return { ok: false, why: this.explainWrong(u, after) }
    }
    this.fen = after
    this.index++
    let reply: string | undefined
    if (!this.done) {
      reply = this.line[this.index]
      this.fen = playUci(this.fen, reply)!
      this.index++
    }
    return { ok: true, reply, solved: this.done }
  }

  explainWrong(u: string, after: string): string {
    if (matesInOne(after).length) return 'Cuidado: tras esa jugada el rival te da mate en una.'
    const h = hangingPieces(after, this.student)[0]
    if (h) return `Tras esa jugada ${PIECE_NAME[h.piece]} de ${h.square} queda sin defensa.`
    const exp = this.line[this.index]
    const g = game(this.fen)
    const expMove = g.moves({ verbose: true }).find((m) => uciOf(m) === exp)
    const myMove = g.moves({ verbose: true }).find((m) => uciOf(m) === u)
    if (expMove?.captured && !myMove?.captured) return 'Hay algo que capturar. Mira qué piezas del rival están mal defendidas.'
    if (expMove && game(expMove.after).inCheck() && !game(after).inCheck()) return 'Prueba con jugadas que den jaque: obligan al rival a responder.'
    return 'No es la mejor. Busca jaques, capturas y amenazas, en ese orden.'
  }

  hint(): string {
    this.usedHint = true
    const exp = this.line[this.index]
    const pc = game(this.fen).get(exp.slice(0, 2) as Square)
    return `Mueve ${pc ? PIECE_NAME[pc.type] : 'la pieza'} de ${exp.slice(0, 2)}.`
  }
}

// ------------------------------------------------------------------ Errores en partidas

export type Severity = 'BLUNDER' | 'MISTAKE' | 'INACCURACY'
export const SEVERITY_LABEL: Record<Severity, string> = { BLUNDER: 'Error grave', MISTAKE: 'Error', INACCURACY: 'Imprecisión' }
export const SEVERITY_SYMBOL: Record<Severity, string> = { BLUNDER: '??', MISTAKE: '?', INACCURACY: '?!' }

export function severity(loss: number): Severity | null {
  if (loss >= 250) return 'BLUNDER'
  if (loss >= 120) return 'MISTAKE'
  if (loss >= 60) return 'INACCURACY'
  return null
}

export type Pattern = 'HANGING' | 'MISSED_FREE_PIECE' | 'ALLOWED_MATE' | 'MISSED_MATE' | 'BAD_TRADE' | 'OTHER'
export const PATTERN_LABEL: Record<Pattern, string> = {
  HANGING: 'Dejas piezas sin defender',
  MISSED_FREE_PIECE: 'No ves piezas que te regalan',
  ALLOWED_MATE: 'No ves el mate del rival',
  MISSED_MATE: 'No ves tus mates',
  BAD_TRADE: 'Cambios que pierden material',
  OTHER: 'Imprecisiones de posición',
}

/** Clasifica el fallo y da la frase de «qué debías pensar». */
export function explainMistake(before: string, played: string, best: string | null, mateAgainstAfter: boolean, mateForBefore: boolean): [Pattern, string] {
  const me = sideToMove(before)
  const after = playUci(before, played)!
  if (mateForBefore && best && best !== played) {
    return ['MISSED_MATE', `Tenías mate con ${sanOf(before, best)}. Antes de mover, mira siempre los jaques: ¿alguno es mate?`]
  }
  if (mateAgainstAfter) return ['ALLOWED_MATE', 'Tras tu jugada el rival tiene mate. Pregúntate siempre: ¿qué jaques me puede dar el rival ahora?']
  const g = game(before)
  const moves = g.moves({ verbose: true })
  const bestMove = best ? moves.find((m) => uciOf(m) === best) : undefined
  const playedMove = moves.find((m) => uciOf(m) === played)
  if (bestMove?.captured && !playedMove?.captured) {
    if (see(before, bestMove.to) >= 200) {
      return ['MISSED_FREE_PIECE', `El rival dejó ${PIECE_NAME[bestMove.captured]} sin defender en ${bestMove.to}. Mira primero qué piezas del rival puedes capturar gratis.`]
    }
  }
  const before0 = new Set(hangingPieces(before, me).map((h) => h.square))
  const newly = hangingPieces(after, me).filter((h) => !before0.has(h.square) || h.square === playedMove?.to)
  if (newly.length) {
    const h = newly[0]
    return ['HANGING', `Tras tu jugada ${PIECE_NAME[h.piece]} de ${h.square} se queda sin defensa suficiente. Antes de soltar la pieza, pregunta: ¿qué ataca el rival ahora?`]
  }
  if (playedMove?.captured && VALUE[playedMove.piece] > VALUE[playedMove.captured] && game(after).isAttacked(playedMove.to, me === 'w' ? 'b' : 'w')) {
    return ['BAD_TRADE', 'Capturaste con una pieza que vale más y el rival la recupera. Cuenta atacantes y defensores antes de cambiar.']
  }
  return ['OTHER', `Esta jugada empeora tu posición.${best ? ` Mejor era ${sanOf(before, best)}.` : ''} Busca jugadas que desarrollen piezas, controlen el centro o creen amenazas.`]
}

/** Lee un PGN (Chess.com u otro) y devuelve las posiciones y jugadas de la línea principal. */
export function parsePgn(pgn: string): { fens: string[]; ucis: string[]; sans: string[]; headers: Record<string, string> } {
  const g = new Chess()
  g.loadPgn(pgn)
  const hist = g.history({ verbose: true })
  const fens = hist.length ? [hist[0].before, ...hist.map((m) => m.after)] : [g.fen()]
  return { fens, ucis: hist.map(uciOf), sans: hist.map((m) => m.san), headers: g.getHeaders() as Record<string, string> }
}
