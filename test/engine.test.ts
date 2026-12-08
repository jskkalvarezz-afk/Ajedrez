// Verificación del libro con Stockfish: cada solución tiene que ser la mejor jugada
// y no puede haber otra igual de buena que el ejercicio no acepte.
// Sin Stockfish instalado la prueba se salta, salvo con BOOK_ENGINE=required (en CI).
import { describe, it, expect, afterAll } from 'vitest'
import { CHAPTERS, acceptedMoves } from '../src/book'
import type { Item } from '../src/book/types'
import { findStockfish, score, Stockfish } from './sf'
import { sanOf } from '../src/chess/core'

const DEPTH = Number(process.env.BOOK_DEPTH ?? 20)
const path = findStockfish()
if (!path && process.env.BOOK_ENGINE === 'required') throw new Error('Stockfish no encontrado')

const MATE = 99000
/** ¿`a` es igual de buena que `best`? */
export function equivalent(a: number, best: number): boolean {
  if (best >= MATE) return a >= MATE // cualquier mate vale
  if (best >= 600) return a >= 600 && a >= best - 250 // ambas ganan con claridad
  return a >= best - 40
}
/** ¿Se puede aceptar `a` como solución? (un poco más tolerante) */
const acceptable = (a: number, best: number) =>
  equivalent(a, best) || (best < MATE && a >= best - 80) || (best < MATE && best >= 600 && a >= 600)

const fmt = (s: number) => (s >= MATE ? `mate en ${100000 - s}` : s <= -MATE ? `recibe mate` : `${(s / 100).toFixed(2)}`)

interface Where { id: string; item: Item }
const items: Where[] = []
for (const c of CHAPTERS) {
  c.pages.forEach((p, i) => p.tryIt && items.push({ id: `${c.id} pág ${i + 1} pruébalo`, item: p.tryIt }))
  c.exercises.forEach((it, i) => items.push({ id: `${c.id} ejercicio ${i + 1}`, item: it }))
  c.test?.forEach((it, i) => items.push({ id: `${c.id} test ${i + 1}`, item: it }))
}

describe.skipIf(!path)('libro verificado con Stockfish', () => {
  const sf = path ? new Stockfish(path) : null
  const ready = sf?.init()
  afterAll(() => sf?.quit())

  for (const { id, item } of items) {
    if (item.kind === 'choice' || item.kind === 'safe' || item.kind === 'mate' || item.kind === 'mate2') continue
    it(id, async () => {
      await ready
      const fen = item.fen
      const top = await sf!.analyse(fen, { depth: DEPTH, multipv: 5 })
      const best = score(top[0])
      const acc = acceptedMoves(item)
      const problems: string[] = []
      for (const u of acc) {
        if (u === top[0].move) continue // es la mejor jugada del motor
        const [l] = await sf!.analyse(fen, { depth: DEPTH, searchmoves: [u] })
        const s = score(l)
        const ok = item.kind === 'move' && item.teach ? s >= best - 150 || (best >= 300 && s >= 300) || (best <= -300 && s <= -300) : acceptable(s, best)
        if (!ok) problems.push(`acepta ${sanOf(fen, u)} (${fmt(s)}) pero lo mejor es ${sanOf(fen, top[0].move)} (${fmt(best)})`)
      }
      if (item.kind === 'move' && !item.teach) {
        for (const l of top) {
          if (!acc.includes(l.move) && equivalent(score(l), best)) problems.push(`${sanOf(fen, l.move)} (${fmt(score(l))}) es igual de buena y no se acepta`)
        }
      }
      if (problems.length) console.log(`PROBLEMA ${id} · ${fen}\n  ` + problems.join("\n  "))
      expect(problems, `${id} · ${fen}`).toEqual([])
    }, 120_000)
  }

  for (const c of CHAPTERS) {
    const g = c.game
    if (!g || g.win) continue
    const n = Number(/en (\d+) jugadas/.exec(g.goal)?.[1] ?? g.maxMoves)
    it(`${c.id} partida de práctica: el mate cabe en ${n} jugadas`, async () => {
      await ready
      const pieces = g.fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length
      const [l] = await sf!.analyse(g.fen, { depth: pieces <= 5 ? 36 : Math.max(DEPTH, 26) })
      expect(l.mate, `${c.id} · ${g.fen}`).not.toBeNull()
      expect(l.mate!, c.id).toBeGreaterThan(0)
      expect(l.mate!, c.id).toBeLessThanOrEqual(n)
    }, 120_000)
  }
})
