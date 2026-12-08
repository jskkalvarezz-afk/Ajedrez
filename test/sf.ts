// Envoltorio mínimo de Stockfish (binario nativo, protocolo UCI) para verificar el libro.
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { existsSync } from 'node:fs'

export interface Line { move: string; cp: number; mate: number | null; pv: string[] }

/** Puntuación única para comparar: los mates valen más que cualquier ventaja. */
export const score = (l: Pick<Line, 'cp' | 'mate'>) =>
  l.mate === null ? l.cp : l.mate > 0 ? 100000 - l.mate : -100000 - l.mate

export function findStockfish(): string | null {
  const cands = [process.env.STOCKFISH, '/usr/games/stockfish', '/usr/bin/stockfish', '/usr/local/bin/stockfish'].filter(Boolean) as string[]
  return cands.find((p) => existsSync(p)) ?? null
}

export class Stockfish {
  private p: ChildProcessWithoutNullStreams
  private buf = ''
  private waiters: { test: (l: string) => boolean; resolve: (l: string) => void }[] = []
  private listeners: ((l: string) => void)[] = []

  constructor(path: string) {
    this.p = spawn(path)
    this.p.stdout.on('data', (d) => {
      this.buf += d.toString()
      let i
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, i).trim()
        this.buf = this.buf.slice(i + 1)
        this.listeners.forEach((f) => f(line))
        const w = this.waiters.findIndex((x) => x.test(line))
        if (w >= 0) this.waiters.splice(w, 1)[0].resolve(line)
      }
    })
  }

  private send(c: string) { this.p.stdin.write(c + '\n') }
  private wait(test: (l: string) => boolean) { return new Promise<string>((resolve) => this.waiters.push({ test, resolve })) }

  async init(threads = 2, hash = 128) {
    this.send('uci')
    await this.wait((l) => l === 'uciok')
    this.send(`setoption name Threads value ${threads}`)
    this.send(`setoption name Hash value ${hash}`)
    this.send('isready')
    await this.wait((l) => l === 'readyok')
  }

  /** Analiza una posición. `searchmoves` limita la búsqueda a esas jugadas. */
  async analyse(fen: string, opts: { depth: number; multipv?: number; searchmoves?: string[] }): Promise<Line[]> {
    const multipv = opts.multipv ?? 1
    this.send('ucinewgame')
    this.send(`setoption name MultiPV value ${multipv}`)
    this.send('isready')
    await this.wait((l) => l === 'readyok')
    const lines = new Map<number, Line>()
    const onLine = (l: string) => {
      if (!l.startsWith('info ') || !l.includes(' pv ')) return
      const t = l.split(' ')
      const g = (k: string) => t[t.indexOf(k) + 1]
      if (t.includes('lowerbound') || t.includes('upperbound')) return
      const n = t.includes('multipv') ? Number(g('multipv')) : 1
      const isMate = t[t.indexOf('score') + 1] === 'mate'
      const val = Number(t[t.indexOf('score') + 2])
      const pv = t.slice(t.indexOf('pv') + 1)
      lines.set(n, { move: pv[0], cp: isMate ? 0 : val, mate: isMate ? val : null, pv })
    }
    this.listeners.push(onLine)
    this.send(`position fen ${fen}`)
    this.send(`go depth ${opts.depth}${opts.searchmoves?.length ? ' searchmoves ' + opts.searchmoves.join(' ') : ''}`)
    await this.wait((l) => l.startsWith('bestmove'))
    this.listeners = this.listeners.filter((f) => f !== onLine)
    return [...lines.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1])
  }

  quit() { this.send('quit') }
}
