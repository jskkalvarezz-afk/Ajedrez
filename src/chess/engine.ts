// Stockfish 19 (versión ligera, WASM) en un Web Worker. Habla UCI.
import { legalMoves, uciOf, game, VALUE } from './core'

export interface EngineLine { move: string; cp: number; mate?: number; score: number }

function scoreOf(cp: number, mate?: number) {
  if (mate === undefined) return cp
  return mate > 0 ? 10000 - mate * 10 : -10000 - mate * 10
}

type Job = { cmds: string[]; resolve: (l: EngineLine[]) => void; lines: Map<number, EngineLine> }

class Engine {
  private worker: Worker | null = null
  private ready: Promise<boolean> | null = null
  private queue: Job[] = []
  private current: Job | null = null
  failed = false

  private start(): Promise<boolean> {
    if (this.ready) return this.ready
    this.ready = new Promise((res) => {
      try {
        const url = new URL('engine/stockfish-19-lite-single.js', document.baseURI).href
        const w = new Worker(url)
        this.worker = w
        const timer = setTimeout(() => { this.failed = true; res(false) }, 20000)
        w.onmessage = (e) => {
          const line = String(e.data)
          if (line === 'uciok') { w.postMessage('setoption name Hash value 16'); w.postMessage('isready') }
          else if (line === 'readyok' && !this.current) { clearTimeout(timer); res(true); this.next() }
          else this.onLine(line)
        }
        w.onerror = () => { this.failed = true; clearTimeout(timer); res(false) }
        w.postMessage('uci')
      } catch {
        this.failed = true
        res(false)
      }
    })
    return this.ready
  }

  private onLine(line: string) {
    const job = this.current
    if (!job) return
    if (line.startsWith('info') && line.includes(' pv ') && line.includes(' score ')) {
      const t = line.split(' ')
      const i = t.indexOf('multipv')
      const idx = i >= 0 ? parseInt(t[i + 1], 10) : 1
      const s = t.indexOf('score')
      const kind = t[s + 1]
      const v = parseInt(t[s + 2], 10)
      const bound = t[s + 3]
      if (bound === 'lowerbound' || bound === 'upperbound') return
      const pv = t[t.indexOf('pv') + 1]
      const mate = kind === 'mate' ? v : undefined
      const cp = kind === 'mate' ? 0 : v
      job.lines.set(idx, { move: pv, cp, mate, score: scoreOf(cp, mate) })
    } else if (line.startsWith('bestmove')) {
      const out = [...job.lines.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1])
      if (!out.length) {
        const bm = line.split(' ')[1]
        if (bm && bm !== '(none)') out.push({ move: bm, cp: 0, score: 0 })
      }
      this.current = null
      job.resolve(out)
      this.next()
    }
  }

  private next() {
    if (this.current || !this.queue.length || !this.worker) return
    this.current = this.queue.shift()!
    for (const c of this.current.cmds) this.worker.postMessage(c)
  }

  /** Analiza la posición: hasta `multiPv` líneas, de mejor a peor (puntuación para el bando que mueve). */
  async analyse(fen: string, depth: number, multiPv = 1, movetime = 1000): Promise<EngineLine[]> {
    if (!legalMoves(fen).length) return []
    const ok = await this.start()
    if (!ok) return fallback(fen, multiPv)
    return new Promise((resolve) => {
      this.queue.push({
        cmds: [`setoption name MultiPV value ${multiPv}`, `position fen ${fen}`, `go depth ${depth} movetime ${movetime}`],
        resolve, lines: new Map(),
      })
      this.next()
    })
  }

  newGame() { this.worker?.postMessage('ucinewgame') }
}

export const engine = new Engine()

/** Motor de reserva muy simple (material a 2 jugadas) por si el WASM no arranca. */
function fallback(fen: string, multiPv: number): EngineLine[] {
  const mat = (f: string) => {
    const g = game(f)
    let s = 0
    for (const row of g.board()) for (const p of row) if (p) s += (p.color === g.turn() ? 1 : -1) * VALUE[p.type]
    return s
  }
  const scored = legalMoves(fen).map((m) => {
    const g2 = game(m.after)
    if (g2.isCheckmate()) return { move: uciOf(m), cp: 0, mate: 1, score: 9990 }
    let worst = Infinity
    for (const r of g2.moves({ verbose: true })) {
      const g3 = game(r.after)
      const v = g3.isCheckmate() ? -10000 : mat(r.after)
      worst = Math.min(worst, v)
    }
    if (worst === Infinity) worst = g2.inCheck() ? 10000 : 0
    return { move: uciOf(m), cp: worst, score: worst }
  })
  return scored.sort((a, b) => b.score - a.score).slice(0, multiPv)
}
