// Ajustes, partidas de la semana, examen de etapa y elección de perfil.
import { useRef, useState } from 'preact/hooks'
import { Header } from './Trainer'
import { push } from './nav'
import { syncChessCom } from '../data/chesscom'
import { examTasks } from '../data/planner'
import {
  PROFILES, currentProfile, examStatus, exportAll, importAll, recordExamPuzzles, selectProfile, todayDay, update, useStore,
} from '../data/store'
import { download, reminderIcs } from './util'
import { gameLabel } from './ReviewScreen'
import { stageInfo } from './Tabs'

export function ProfilePicker() {
  return (
    <div class="screen picker">
      <h1 class="book-title">Mi entrenador de Ajedrez</h1>
      <p class="muted center">¿Quién entrena?</p>
      <div class="profiles">
        {PROFILES.map((p) => (
          <button class="profile" style={{ borderColor: p.color }} onClick={() => selectProfile(p.id)}>
            <span class="avatar" style={{ background: p.color }}>{p.emoji}{'︎'}</span>
            <b>{p.name}</b>
          </button>
        ))}
      </div>
      <p class="muted center small">Cada perfil guarda su progreso en este dispositivo.</p>
    </div>
  )
}

export function SettingsScreen(p: { onExit: () => void }) {
  const d = useStore()
  const prof = currentProfile()!
  const [msg, setMsg] = useState<string | null>(null)
  const file = useRef<HTMLInputElement>(null)
  const hh = String(d.settings.reminderHour).padStart(2, '0'), mm = String(d.settings.reminderMinute).padStart(2, '0')
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent)
  const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone
  return (
    <div class="screen">
      <Header title="Ajustes" onExit={p.onExit} />
      <div class="card">
        <p><b>Recordatorio diario</b></p>
        <label class="field">Hora <input type="time" value={`${hh}:${mm}`} onChange={(e) => {
          const [h, m] = (e.target as HTMLInputElement).value.split(':').map(Number)
          if (!isNaN(h)) update((x) => { x.settings.reminderHour = h; x.settings.reminderMinute = m || 0 })
        }} /></label>
        <p class="muted">Una app web no puede avisarte sola de forma fiable, así que el aviso lo pone el calendario de tu móvil: un evento diario a las {hh}:{mm} con alarma.</p>
        <button class="btn primary wide" onClick={() => download(`recordatorio-ajedrez-${prof.id}.ics`, reminderIcs(prof.name, d.settings.reminderHour, d.settings.reminderMinute), 'text/calendar')}>Añadir el recordatorio a mi calendario</button>
        <p class="muted small">{ios ? 'En iPhone: pulsa el botón y luego «Añadir todo» o «Añadir al calendario».' : 'En Android: pulsa el botón, abre el archivo descargado y elige tu app de Calendario.'}</p>
      </div>
      <div class="card">
        <p><b>Chess.com</b></p>
        <label class="field">Usuario <input value={d.settings.chessComUser} placeholder="tu usuario" autocapitalize="off" autocorrect="off" spellcheck={false}
          onChange={(e) => update((x) => { x.settings.chessComUser = (e.target as HTMLInputElement).value.trim() })} /></label>
        <p class="muted small">Solo se leen tus partidas públicas. No hace falta contraseña.</p>
      </div>
      {!standalone && (
        <div class="card">
          <p><b>Instalar en el móvil</b></p>
          {ios
            ? <p>En Safari, pulsa el botón Compartir (el cuadrado con la flecha) y elige «Añadir a pantalla de inicio».</p>
            : <p>En Chrome, abre el menú (⋮) y elige «Instalar aplicación» o «Añadir a pantalla de inicio».</p>}
        </div>
      )}
      <div class="card">
        <p><b>Copia de seguridad</b></p>
        <p class="muted">Tu progreso se guarda en este móvil. Guarda una copia de vez en cuando (o para pasarlo a otro móvil).</p>
        <div class="actions">
          <button class="btn" onClick={() => download(`ajedrez-copia-${new Date().toISOString().slice(0, 10)}.json`, exportAll(), 'application/json')}>Guardar copia</button>
          <button class="btn" onClick={() => file.current?.click()}>Recuperar copia</button>
        </div>
        <input type="file" accept=".json,application/json" ref={file} style={{ display: 'none' }} onChange={async (e) => {
          const f = (e.target as HTMLInputElement).files?.[0]
          if (!f) return
          try { setMsg(`Recuperado: ${importAll(await f.text()).join(' y ')}.`) } catch (err) { setMsg(String((err as Error).message ?? err)) }
        }} />
        {msg && <p class="feedback info">{msg}</p>}
      </div>
      <div class="card">
        <p>Perfil: <b>{prof.name}</b> · etapa {d.stage} ({stageInfo(d.stage).range})</p>
        <button class="btn wide" onClick={() => { p.onExit(); setTimeout(() => selectProfile(null), 50) }}>Cambiar de perfil</button>
      </div>
      <p class="muted small center">Problemas: base pública de Lichess (CC0). Motor: Stockfish (GPL). Tablero y piezas: chessground y cburnett (Lichess).</p>
    </div>
  )
}

export function WeekScreen(p: { onExit: () => void; onDone?: () => void }) {
  const d = useStore()
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const week = d.games.filter((g) => g.source === 'chesscom' && g.day > todayDay() - 7).sort((a, b) => b.endTime - a.endTime)
  const sync = async () => {
    setBusy(true)
    try { setStatus(await syncChessCom(5, setStatus)); p.onDone?.() } catch (e) { setStatus(`No he podido conectar con Chess.com: ${(e as Error).message}`) }
    setBusy(false)
  }
  return (
    <div class="screen">
      <Header title="Tus partidas" onExit={p.onExit} />
      <div class="card">
        <p>Traigo tus partidas rápidas de Chess.com{d.settings.chessComUser ? ` (${d.settings.chessComUser})` : ''}, las reviso con el motor y meto tus 3 errores clave de cada una en tus repasos.</p>
        <button class="btn primary wide" disabled={busy || !d.settings.chessComUser} onClick={sync}>{busy ? 'Trabajando…' : 'Traer y revisar'}</button>
        {status && <p class="muted">{status}</p>}
      </div>
      <h3>Esta semana</h3>
      {!week.length && <p class="muted">Aún no hay partidas de esta semana.</p>}
      <div class="steps">
        {week.map((g) => (
          <button class="step" onClick={() => push({ kind: 'review', gameId: g.id })}>
            <span class={'step-n ' + g.result}>{g.result === 'win' ? 'G' : g.result === 'draw' ? '½' : 'P'}</span>
            <span class="step-t"><b>{gameLabel(g)}</b><small>{g.analysis ? `${g.analysis.piecesGiven} piezas regaladas` : 'Sin revisar (pulsa para revisarla)'}</small></span>
            <span class="chev">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function ExamScreen(p: { onExit: () => void }) {
  const d = useStore()
  const st = examStatus(d)
  const stage = d.stage
  return (
    <div class="screen">
      <Header title={`Examen de la etapa ${stage}`} onExit={p.onExit} />
      <div class="card">
        <p>Para pasar de <b>{stageInfo(stage).name}</b> a <b>{stageInfo(stage + 1).name}</b> tienes que aprobar todas las partes. Puedes repetirlas cuando quieras: cuenta tu mejor resultado.</p>
      </div>
      {st.parts.map((x, i) => (
        <div class={'card' + (x.ok ? ' win' : '')}>
          <p><b>{x.ok ? '✓' : i + 1}. {x.label}</b></p>
          <p class="muted">{x.detail}</p>
          {i === 0 && <button class="btn primary" onClick={() => push({ kind: 'trainer', title: 'Examen: posiciones', mode: 'exam', load: examTasks })}>Hacer esta parte</button>}
          {stage === 0 && i === 1 && <button class="btn primary" onClick={() => push({ kind: 'game', exam: 'queen' })}>Hacer esta parte</button>}
          {stage === 0 && i === 2 && <button class="btn primary" onClick={() => push({ kind: 'game', exam: 'game' })}>Jugar una partida de examen</button>}
          {stage >= 1 && i === 1 && <p class="muted small">Se mide solo con tus partidas revisadas (entrenador y Chess.com).</p>}
        </div>
      ))}
    </div>
  )
}

export { recordExamPuzzles }
