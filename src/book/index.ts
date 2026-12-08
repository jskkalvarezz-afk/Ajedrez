import type { Chapter, Item, Part } from './types'
import { PART0 } from './part0'
import { PART1 } from './part1'
import { PART2 } from './part2'
import { PART3 } from './part3'
import { PART4 } from './part4'
import { PART5 } from './part5'
import { PART6 } from './part6'
import { PART7 } from './part7'
import { game, hangingPieces, isMate, matesInOne, parseUci, playUci, see, sideToMove, uciOf, VALUE } from '../chess/core'

export const PARTS: Part[] = [
  { num: 0, title: 'Primeros pasos', range: '0 → 450', intro: 'De saber mover las piezas a jugar partidas completas y dar los mates básicos.' },
  { num: 1, title: 'No regalar', range: '450 → 800', intro: 'La seguridad de las piezas y los mates sencillos que deciden las partidas a este nivel.' },
  { num: 2, title: 'Táctica que gana', range: '800 → 1200', intro: 'Las armas tácticas (clavada, ensartada, descubierta, desviación…), los mates típicos, tus primeras aperturas y los finales de peones.' },
  { num: 3, title: 'Calcular y planear', range: '1200 → 1600', intro: 'Cálculo con método, ataque al rey, estructuras de peones, piezas buenas y malas, Lucena y Philidor, y tu repertorio completo.' },
  { num: 4, title: 'Estrategia sólida', range: '1600 → 2000', intro: 'Evaluar y planear: estructuras, peón aislado, Carlsbad, casillas débiles, profilaxis, sacrificio de calidad, finales técnicos y la Española.' },
  { num: 5, title: 'Experto: dinámica y precisión', range: '2000 → 2300', intro: 'Iniciativa, cálculo profundo, defensa, zugzwang, finales de experto, la Siciliana Abierta, el Marshall, la Catalana y las primeras partidas modelo.' },
  { num: 6, title: 'Maestro', range: '2300 → 2500', intro: 'Profilaxis, momentos críticos, sacrificios intuitivos, finales prácticos y teóricos, preparación con motor, la Nimzoindia y Kasparov.' },
  { num: 7, title: 'Gran Maestro y más allá', range: '2500 → 3000', intro: 'Ideas de los motores modernos, cálculo y defensa de élite, finales de GM, partidas de superGM y cómo construir tu propio entrenamiento.' },
]

export const BOOK_TITLE = 'El camino al Gran Maestro'
export const CHAPTERS: Chapter[] = [...PART0, ...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6, ...PART7]
export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id)
export const TEST_PASS = 6

/** Ganancia de una captura concreta (valor capturado menos lo que se pierde después). */
export function captureGain(fen: string, u: string): number {
  const g = game(fen)
  const m = g.moves({ verbose: true }).find((x) => uciOf(x) === u)
  if (!m || !m.captured) return -1
  return VALUE[m.captured] - see(m.after, m.to)
}

function forcesMate2(fen: string, u: string): boolean {
  const after = playUci(fen, u)
  if (!after) return false
  if (isMate(after)) return true
  const replies = game(after).moves({ verbose: true })
  return replies.length > 0 && replies.every((r) => matesInOne(r.after).length > 0)
}

/** Jugadas que el elemento da por buenas (para pistas y comprobaciones). */
export function acceptedMoves(item: Item): string[] {
  if (item.kind === 'choice') return []
  const fen = item.fen
  const moves = game(fen).moves({ verbose: true })
  switch (item.kind) {
    case 'move': return item.accept
    case 'mate': return moves.filter((m) => game(m.after).isCheckmate()).map(uciOf)
    case 'mate2': return moves.filter((m) => forcesMate2(fen, uciOf(m))).map(uciOf)
    case 'capture': return moves.filter((m) => m.captured && captureGain(fen, uciOf(m)) >= 100).map(uciOf)
    case 'safe': {
      const me = sideToMove(fen)
      // Sin piezas (caballo o más) colgadas y sin mate en 1 del rival
      return moves.filter((m) => !hangingPieces(m.after, me).some((h) => VALUE[h.piece] >= 300) && matesInOne(m.after).length === 0).map(uciOf)
    }
  }
}

export function itemPrompt(item: Item): string {
  if (item.kind === 'choice') return item.question
  if (item.prompt) return item.prompt
  switch (item.kind) {
    case 'mate': return 'Da mate en 1'
    case 'mate2': return 'Mate en 2: encuentra la primera jugada'
    case 'capture': return 'Captura la pieza que te regalan'
    default: return 'Encuentra la jugada'
  }
}

/** Comprueba una jugada; si falla, explica por qué. */
export function checkMove(item: Exclude<Item, { kind: 'choice' }>, u: string): { ok: boolean; why?: string } {
  const after = playUci(item.fen, u)
  if (!after) return { ok: false, why: 'Esa jugada no es legal.' }
  if (acceptedMoves(item).includes(u)) return { ok: true }
  const me = sideToMove(item.fen)
  if (matesInOne(after).length) return { ok: false, why: 'Cuidado: tras esa jugada el rival te da mate en una.' }
  const h = hangingPieces(after, me)[0]
  if (h && item.kind !== 'mate') return { ok: false, why: `Tras esa jugada tu pieza de ${h.square} queda sin defensa.` }
  switch (item.kind) {
    case 'mate': return { ok: false, why: game(after).inCheck() ? 'Es jaque, pero el rey todavía puede escapar, tapar o capturar.' : 'No es jaque. Busca jugadas que den jaque.' }
    case 'mate2': return { ok: false, why: 'Tras esa jugada el rival tiene una defensa. Busca una jugada que lo deje sin opciones.' }
    case 'capture': return { ok: false, why: captureGain(item.fen, u) >= 0 ? 'Esa no gana material. Busca una pieza rival sin defensa.' : 'Busca una pieza rival que no esté defendida.' }
    case 'safe': return { ok: false, why: 'Esa jugada deja algo en peligro. Mira qué ataca el rival.' }
    default: return { ok: false, why: 'No es la jugada que buscamos. Vuelve a leer la consigna.' }
  }
}

export { parseUci }
