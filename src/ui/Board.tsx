// Tablero (chessground de Lichess) con selección de coronación.
import { useEffect, useRef, useState } from 'preact/hooks'
import { Chessground } from '@lichess-org/chessground'
import type { Api } from '@lichess-org/chessground/api'
import type { Key } from '@lichess-org/chessground/types'
import type { DrawShape } from '@lichess-org/chessground/draw'
import { game, legalMoves, sideToMove } from '../chess/core'

export interface BoardProps {
  fen: string
  orientation?: 'w' | 'b'
  /** Bando que puede mover (o null para solo mirar). */
  movable?: 'w' | 'b' | null
  onMove?: (uci: string) => void
  lastMove?: string
  arrows?: string[]
  /** Flechas en otro color (soluciones, errores). */
  redArrows?: string[]
  marks?: string[]
}

const COLOR = { w: 'white', b: 'black' } as const

function dests(fen: string) {
  const m = new Map<Key, Key[]>()
  for (const mv of legalMoves(fen)) {
    const a = m.get(mv.from as Key) ?? []
    a.push(mv.to as Key)
    m.set(mv.from as Key, a)
  }
  return m
}

export function Board(p: BoardProps) {
  const el = useRef<HTMLDivElement>(null)
  const cg = useRef<Api | null>(null)
  const onMove = useRef(p.onMove)
  onMove.current = p.onMove
  const [promo, setPromo] = useState<{ from: string; to: string } | null>(null)
  const fenRef = useRef(p.fen)
  fenRef.current = p.fen

  const config = () => {
    const turn = sideToMove(p.fen)
    const canMove = p.movable && p.movable === turn
    const shapes: DrawShape[] = [
      ...(p.arrows ?? []).map((a) => ({ orig: a.slice(0, 2) as Key, dest: a.slice(2, 4) as Key, brush: 'green' })),
      ...(p.redArrows ?? []).map((a) => ({ orig: a.slice(0, 2) as Key, dest: a.slice(2, 4) as Key, brush: 'red' })),
      ...(p.marks ?? []).map((s) => ({ orig: s as Key, brush: 'yellow' })),
    ]
    return {
      fen: p.fen.split(' ')[0],
      orientation: COLOR[p.orientation ?? 'w'],
      turnColor: COLOR[turn],
      check: game(p.fen).inCheck(),
      lastMove: p.lastMove ? [p.lastMove.slice(0, 2) as Key, p.lastMove.slice(2, 4) as Key] : undefined,
      movable: { free: false, color: canMove ? COLOR[turn] : undefined, dests: canMove ? dests(p.fen) : new Map(), showDests: true },
      selected: undefined,
      drawable: { enabled: false, visible: true, autoShapes: shapes },
    }
  }

  const cfgRef = useRef(config)
  cfgRef.current = config
  const resync = () => setTimeout(() => cg.current?.set(cfgRef.current()), 40)

  useEffect(() => {
    cg.current = Chessground(el.current!, {
      ...config(),
      coordinates: true,
      animation: { enabled: true, duration: 220 },
      highlight: { lastMove: true, check: true },
      premovable: { enabled: false },
      draggable: { enabled: true, showGhost: true },
      jsHover: true,
      movable: {
        ...config().movable,
        events: {
          after: (from: Key, to: Key) => {
            const g = game(fenRef.current)
            const pc = g.get(from as never)
            if (pc?.type === 'p' && (to[1] === '8' || to[1] === '1')) setPromo({ from, to })
            else { onMove.current?.(from + to); resync() }
          },
        },
      },
    })
    return () => cg.current?.destroy()
  }, [])

  useEffect(() => {
    cg.current?.set(config())
  }, [p.fen, p.orientation, p.movable, p.lastMove, (p.arrows ?? []).join(), (p.redArrows ?? []).join(), (p.marks ?? []).join()])

  const choose = (r: string | null) => {
    const pr = promo
    setPromo(null)
    if (!pr) return
    if (!r) { cg.current?.set(config()); return }
    onMove.current?.(pr.from + pr.to + r)
    resync()
  }

  const white = sideToMove(p.fen) === 'w'
  return (
    <div class="board-wrap">
      <div class="board brown cburnett" ref={el} />
      {promo && (
        <div class="promo" onClick={() => choose(null)}>
          <div class="promo-box" onClick={(e) => e.stopPropagation()}>
            <p>¿En qué pieza se convierte?</p>
            <div class="promo-row">
              {(['q', 'r', 'b', 'n'] as const).map((r) => (
                <button class="promo-btn" onClick={() => choose(r)}>
                  <span>{(white ? { q: '♕', r: '♖', b: '♗', n: '♘' } : { q: '♛', r: '♜', b: '♝', n: '♞' })[r]}{'︎'}</span>
                  <small>{{ q: 'Dama', r: 'Torre', b: 'Alfil', n: 'Caballo' }[r]}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
