import { describe, it, expect } from 'vitest'
import { CHAPTERS, acceptedMoves } from '../src/book'
import type { Item } from '../src/book/types'
import { game, playUci, isMate, hangingPieces, matesInOne, see, mateIn } from '../src/chess/core'

function validFen(fen: string, where: string) {
  const g = game(fen)
  expect(g.fen(), where).toBe(fen)
  const b = g.board().flat().filter(Boolean)
  expect(b.filter((p) => p!.type === 'k').length, where + ' reyes').toBe(2)
  // el bando que NO mueve no puede estar en jaque
  const other = game(fen.replace(/ ([wb]) /, (_, s) => (s === 'w' ? ' b ' : ' w ')).replace(/ [a-h][36] /, ' - '))
  expect(other.inCheck(), where + ' rival en jaque').toBe(false)
  expect(g.moves().length > 0 || g.isCheckmate() || g.isStalemate(), where).toBe(true)
}

function checkItem(item: Item, where: string) {
  if (item.kind === 'choice') {
    expect(item.correct, where).toBeLessThan(item.options.length)
    if (item.fen) validFen(item.fen, where)
    return
  }
  validFen(item.fen, where)
  const acc = acceptedMoves(item)
  expect(acc.length, where + ' sin solución').toBeGreaterThan(0)
  if (item.kind === 'move') for (const u of item.accept) expect(playUci(item.fen, u), where + ' ilegal ' + u).not.toBeNull()
}

describe('libro', () => {
  it('ids únicos y estructura', () => {
    expect(new Set(CHAPTERS.map((c) => c.id)).size).toBe(CHAPTERS.length)
    for (const c of CHAPTERS) {
      expect(c.summary.length, c.id).toBe(3)
      expect(c.pages.length, c.id).toBeGreaterThan(0)
      if (c.test) expect(c.test.length, c.id).toBe(8)
      else if (!c.gameTest) expect(c.bank, c.id + ' sin test').toBeDefined()
    }
  })
  it('todas las posiciones y elementos son válidos', () => {
    for (const c of CHAPTERS) {
      c.pages.forEach((p, i) => {
        const w = `${c.id} pág ${i + 1}`
        if (p.fen) {
          validFen(p.fen, w)
          let f = p.fen
          for (const u of p.demo ?? []) { const n = playUci(f, u); expect(n, w + ' demo ' + u).not.toBeNull(); f = n! }
        }
        if (p.tryIt) checkItem(p.tryIt, w + ' pruébalo')
      })
      c.exercises.forEach((it, i) => checkItem(it, `${c.id} ejercicio ${i + 1}`))
      c.test?.forEach((it, i) => checkItem(it, `${c.id} test ${i + 1}`))
      if (c.game) validFen(c.game.fen, c.id + ' juego')
    }
  })
  it('afirmaciones del texto', () => {
    // Ahogados y mates que el texto afirma
    expect(game('k7/8/1Q6/8/8/8/8/6K1 b - - 0 1').isStalemate()).toBe(true)
    expect(game('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').isStalemate()).toBe(true)
    expect(isMate('R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1')).toBe(true)
    expect(game('4k3/8/8/8/8/8/8/4R1K1 b - - 0 1').inCheck()).toBe(true)
    // Cxe5 pierde el caballo
    const f = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'
    expect(see(playUci(f, 'f3e5')!, 'e5')).toBeGreaterThanOrEqual(300)
    // Dxd7+ pierde la dama
    expect(playUci('4k3/3p4/8/8/8/8/8/3QK3 w - - 0 1', 'd1d7')).not.toBeNull()
    expect(see(playUci('4k3/3p4/8/8/8/8/8/3QK3 w - - 0 1', 'd1d7')!, 'd7')).toBeGreaterThanOrEqual(900)
    // L01: amenaza de Dxf7# y defensas g6/De7
    const s = 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3'
    for (const d of ['g7g6', 'd8e7']) expect(matesInOne(playUci(s, d)!).length, d).toBe(0)
    // L02: caballo de e5 colgado
    expect(hangingPieces('rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4', 'w').some((h) => h.square === 'e5')).toBe(true)
    // mate en 2 de la escalera y no en 1
    expect(mateIn('7k/8/8/8/8/8/R7/1R4K1 w - - 0 1', 1)).toBeNull()
    // con …h6 ya no hay mate
    expect(matesInOne('6k1/5pp1/7p/8/8/8/5PPP/3R2K1 w - - 0 1').length).toBe(0)
    // enroque y al paso
    expect(game('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2').moves({ verbose: true }).some((m) => m.flags.includes('e'))).toBe(true)
  })
})
