// Revisión de una partida: errores, los 3 fallos clave y qué debías pensar.
import { useEffect, useState } from 'preact/hooks'
import { Board } from './Board'
import { Header } from './Trainer'
import { analyseAndStore } from '../data/chesscom'
import { get, useStore, type GameRecord } from '../data/store'
import { PATTERN_LABEL, SEVERITY_LABEL, SEVERITY_SYMBOL, parsePgn, type Pattern } from '../chess/core'
import { es, fmtDay } from './util'

export function ReviewScreen(p: { gameId: string; onExit: () => void; onDone?: () => void }) {
  const d = useStore()
  const g = d.games.find((x) => x.id === p.gameId)
  const [progress, setProgress] = useState<[number, number] | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [ply, setPly] = useState<number | null>(null)

  useEffect(() => {
    if (g && !g.analysis) {
      setProgress([0, 1])
      analyseAndStore(g, (a, b) => setProgress([a, b])).then(() => { setProgress(null); p.onDone?.() }).catch((e) => setErr(String(e)))
    } else p.onDone?.()
  }, [p.gameId])

  if (!g) return <div class="screen"><Header title="Revisión" onExit={p.onExit} /><p>No encuentro esa partida.</p></div>
  const title = `${g.source === 'coach' ? 'Entrenador' : g.opponent} · ${fmtDay(g.day)}`
  if (!g.analysis) return (
    <div class="screen"><Header title="Revisión" onExit={p.onExit} />
      <div class="card center">
        <p>{err ?? 'Revisando la partida con el motor…'}</p>
        {progress && <div class="bar"><span style={{ width: `${(100 * progress[0]) / Math.max(1, progress[1])}%` }} /></div>}
        <p class="muted">Tarda unos segundos por jugada. Puedes dejar el móvil quieto.</p>
      </div></div>
  )
  const a = g.analysis
  const parsed = parsePgn(g.pgn)
  const sel = ply !== null ? ply : null
  return (
    <div class="screen">
      <Header title={title} onExit={p.onExit} />
      <div class="card">
        <p><b>{g.result === 'win' ? 'Victoria' : g.result === 'draw' ? 'Tablas' : 'Derrota'}</b> con {g.myColor === 'w' ? 'blancas' : 'negras'}{g.opponentElo ? ` contra ${g.opponentElo}` : ''}.</p>
        <div class="stats3">
          <div><b>{a.blunders}</b><small>errores graves</small></div>
          <div><b>{a.mistakes}</b><small>errores</small></div>
          <div><b>{a.inaccuracies}</b><small>imprecisiones</small></div>
        </div>
        <p>{a.piecesGiven === 0 ? '¡No regalaste ninguna pieza! 👏' : `Piezas regaladas: ${a.piecesGiven}.`}</p>
        {Object.keys(a.patterns).length > 0 && (
          <p class="muted">Patrón: {Object.entries(a.patterns).sort((x, y) => (y[1] ?? 0) - (x[1] ?? 0)).map(([k]) => PATTERN_LABEL[k as Pattern]).slice(0, 2).join(' · ')}</p>
        )}
      </div>
      {a.keyErrors.length > 0 ? <h3>Tus 3 momentos clave</h3> : <div class="card"><p>Sin errores importantes. ¡Gran partida!</p></div>}
      {a.keyErrors.map((e) => (
        <div class="card">
          <p><b>{e.moveNumber} {es(e.san)}{SEVERITY_SYMBOL[e.severity]}</b> <span class="tag">{SEVERITY_LABEL[e.severity]}</span></p>
          <Board fen={e.fenBefore} orientation={g.myColor} movable={null} arrows={[e.bestUci]} />
          <p>Mejor era <b>{es(e.bestSan)}</b> (flecha verde).</p>
          <p class="think"><b>Qué debías pensar:</b> {e.text}</p>
        </div>
      ))}
      {a.keyErrors.length > 0 && <p class="muted center">Estas posiciones ya están en tus repasos: volverán mañana.</p>}
      <h3>Toda la partida</h3>
      {sel !== null && <Board fen={parsed.fens[sel + 1]} orientation={g.myColor} movable={null} lastMove={parsed.ucis[sel]} />}
      <div class="movelist">
        {a.marks.map((m) => (
          <button class={'mv' + (m.severity ? ' ' + m.severity.toLowerCase() : '') + (sel === m.ply ? ' sel' : '')} onClick={() => setPly(m.ply)}>
            {m.ply % 2 === 0 ? `${Math.floor(m.ply / 2) + 1}. ` : ''}{es(m.san)}{m.severity ? SEVERITY_SYMBOL[m.severity] : ''}
          </button>
        ))}
      </div>
    </div>
  )
}

export function gameLabel(g: GameRecord) {
  return `${fmtDay(g.day)} · ${g.result === 'win' ? 'Victoria' : g.result === 'draw' ? 'Tablas' : 'Derrota'} · ${g.source === 'coach' ? `Entrenador ${g.opponentElo}` : `${g.opponent} (${g.opponentElo})`}`
}

export const lastGames = (n = 10) => [...get().games].sort((a, b) => b.endTime - a.endTime).slice(0, n)
