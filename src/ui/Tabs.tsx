// Pestañas principales: Hoy, Libro, Entrenar, Jugar y Progreso.
import { useState } from 'preact/hooks'
import { CHAPTERS, PARTS, chapterById } from '../book'
import {
  ACHIEVEMENTS, THEME_NAMES, bestStreak, chapterProgress, chapterUnlocked, currentChapter, currentProfile, dueReviews,
  examStatus, get, markBlockDone, markShortDone, streak, todayDay, topPatterns, trainedToday, update, useStore, type ProfileData,
} from '../data/store'
import { blocksFor, calcTasks, practiceTasks, reviewsOnly, shortTasks, themedTasks, warmupTasks, type Block } from '../data/planner'
import { PATTERN_LABEL, type Pattern } from '../chess/core'
import { push } from './nav'
import { hasSavedGame, loadSavedGame } from './GameScreen'
import { gameLabel, lastGames } from './ReviewScreen'
import { fmtDay } from './util'

const STAGES = [
  { range: '0 → 450', name: 'Primeros pasos' },
  { range: '450 → 800', name: 'No regalar' },
  { range: '800 → 1.200', name: 'Táctica que gana' },
  { range: '1.200 → 1.600', name: 'Calcular y planear' },
  { range: '1.600 → 2.000', name: 'Estrategia sólida' },
  { range: '2.000 → 2.300', name: 'Experto' },
  { range: '2.300 → 2.500', name: 'Maestro' },
  { range: '2.500 → 3.000', name: 'Gran Maestro y más allá' },
]
export const stageInfo = (s: number) => STAGES[Math.min(s, STAGES.length - 1)]

const PHRASES = [
  'Cada gran maestro empezó exactamente donde estás tú.',
  'Una hora al día, todos los días: así se llega lejos.',
  'Hoy no hace falta ser brillante, solo constante.',
  'Lo que hoy cuesta, dentro de un mes saldrá solo.',
  'Piensa antes de soltar la pieza. Ese es el secreto.',
  'Los errores de hoy son los ejercicios de mañana.',
  'Despacio y seguro gana más partidas que rápido y con prisa.',
]

/** Abre la actividad de un bloque de la sesión. */
export function openBlock(b: Block, d: ProfileData = get()) {
  const all = blocksFor(d).map((x) => x.id)
  const done = () => markBlockDone(b.id, all)
  switch (b.id) {
    case 'repaso':
    case 'calentamiento':
      return push({ kind: 'trainer', title: b.title, load: () => warmupTasks(), block: b.id })
    case 'libro':
      return push({ kind: 'chapter', id: currentChapter(d).id, block: b.id })
    case 'practica': {
      const ch = currentChapter(d)
      if (ch.game) return push({ kind: 'game', practice: ch.game, chapterId: ch.id, block: b.id })
      return push({ kind: 'trainer', title: 'Práctica', load: practiceTasks, block: b.id })
    }
    case 'calculo':
      return push({ kind: 'trainer', title: 'Cálculo', load: calcTasks, block: b.id })
    case 'partida':
      return push({ kind: 'game', block: b.id })
    case 'semana':
      return push({ kind: 'week', block: b.id })
    case 'revision': {
      const g = lastGames(1)[0]
      if (!g) { done(); return }
      return push({ kind: 'review', gameId: g.id, block: b.id })
    }
  }
}

export function TodayTab() {
  const d = useStore()
  const prof = currentProfile()!
  const blocks = blocksFor(d)
  const s = streak(d)
  const allDone = blocks.every((b) => d.today.done.includes(b.id))
  const ch = currentChapter(d)
  const saved = loadSavedGame()
  const phrase = PHRASES[todayDay() % PHRASES.length]
  const partDone = CHAPTERS.filter((c) => c.part === d.stage).every((c) => chapterProgress(c.id, d).passed)
  const minutes = blocks.reduce((a, b) => a + b.minutes, 0)
  return (
    <div class="screen">
      <div class="hero" style={{ background: prof.color }}>
        <p class="hero-hi">Hola, {prof.name}</p>
        <p class="hero-streak">{s > 0 ? <>🔥 {s} {s === 1 ? 'día' : 'días'} de racha</> : 'Empieza tu racha hoy'}</p>
        <p class="hero-phrase">{phrase}</p>
      </div>
      {allDone
        ? <div class="feedback ok">¡Sesión de hoy completada! Mañana a las {String(d.settings.reminderHour).padStart(2, '0')}:{String(d.settings.reminderMinute).padStart(2, '0')}, más.</div>
        : trainedToday(d)
          ? <div class="feedback info">Hoy ya cuenta para tu racha. Si tienes tiempo, termina la sesión completa.</div>
          : null}
      {saved && <button class="banner" onClick={() => push({ kind: 'game' })}>Tienes una partida a medias. <b>Continuar ›</b></button>}
      <h3>Sesión de hoy · {minutes} min</h3>
      <div class="steps">
        {blocks.map((b, i) => {
          const done = d.today.done.includes(b.id)
          return (
            <button class={'step' + (done ? ' done' : '')} onClick={() => openBlock(b, d)}>
              <span class="step-n">{done ? '✓' : i + 1}</span>
              <span class="step-t"><b>{b.title} <small class="min">{b.minutes} min</small></b><small>{b.desc}</small></span>
              <span class="chev">›</span>
            </button>
          )
        })}
      </div>
      {!trainedToday(d) && (
        <button class="btn wide" onClick={() => push({ kind: 'trainer', title: 'Sesión corta', load: shortTasks, short: true })}>
          ¿Poco tiempo hoy? Sesión corta de 20 min (cuenta para la racha)
        </button>
      )}
      <div class="card">
        <p class="eyebrow">Libro · Parte {ch.part}</p>
        <p><b>Capítulo {ch.num}: {ch.title}</b></p>
        <Progress value={CHAPTERS.filter((c) => c.part === ch.part && chapterProgress(c.id, d).passed).length} max={CHAPTERS.filter((c) => c.part === ch.part).length} />
      </div>
      {partDone && !d.exam.passedStages.includes(d.stage) && (
        <button class="card exam-card" onClick={() => push({ kind: 'exam' })}>
          <b>🎓 Examen de la etapa {d.stage}</b>
          <span>Has terminado esta parte del libro. ¡Toca demostrarlo!</span>
        </button>
      )}
    </div>
  )
}

export function Progress(p: { value: number; max: number }) {
  return <div class="bar-row"><div class="bar"><span style={{ width: `${(100 * p.value) / Math.max(1, p.max)}%` }} /></div><small>{p.value}/{p.max}</small></div>
}

export function BookTab() {
  const d = useStore()
  const cur = currentChapter(d)
  return (
    <div class="screen">
      <h1 class="book-title">El camino al Gran Maestro</h1>
      <p class="muted">Tu libro de ajedrez. Cada capítulo: lees, practicas y haces un test. Con {6} de 8 se abre el siguiente.</p>
      {PARTS.map((part) => (
        <div>
          <h3>Parte {part.num}: {part.title} <small class="muted">({part.range})</small></h3>
          <p class="muted">{part.intro}</p>
          <div class="steps">
            {CHAPTERS.filter((c) => c.part === part.num).map((c) => {
              const pr = chapterProgress(c.id, d)
              const open = chapterUnlocked(c.id, d)
              return (
                <button class={'step' + (pr.passed ? ' done' : '') + (!open ? ' locked' : '') + (c.id === cur.id ? ' current' : '')} disabled={!open}
                  onClick={() => push({ kind: 'chapter', id: c.id })}>
                  <span class="step-n">{pr.passed ? '✓' : open ? c.num : '🔒'}</span>
                  <span class="step-t"><b>{c.title}</b><small>{pr.passed ? `Aprobado (${pr.testBest || 8}/8)` : c.id === cur.id ? 'Aquí vas' : open ? 'Abierto' : 'Aprueba el anterior para abrirlo'}</small></span>
                  <span class="chev">›</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
      {PARTS.length < STAGES.length && <div class="card"><p class="muted">Próximamente: Parte {PARTS.length} «{STAGES[PARTS.length].name}» ({STAGES[PARTS.length].range}).</p></div>}
    </div>
  )
}

export function TrainTab() {
  const d = useStore()
  const due = dueReviews(d).length
  const stage0 = d.stage === 0
  const themes = stage0
    ? (['hangingPiece', 'mateIn1'] as const).filter((t) => chapterProgress(t === 'mateIn1' ? 'P0C07' : 'P0C06', d).passed)
    : Object.keys(THEME_NAMES).filter((t) => !['libro', 'mis partidas', 'otros'].includes(t))
  return (
    <div class="screen">
      <h2>Entrenar</h2>
      {!stage0 && <div class="card"><p>Tu nivel en problemas: <b>{d.puzzleRating}</b></p><p class="muted">Sube cuando resuelves a la primera y baja cuando fallas.</p></div>}
      <div class="steps">
        <button class="step" disabled={!due} onClick={() => push({ kind: 'trainer', title: 'Repasos', load: async () => reviewsOnly() })}>
          <span class="step-n">↺</span><span class="step-t"><b>Repasos pendientes</b><small>{due ? `${due} para hoy` : 'Nada pendiente hoy'}</small></span><span class="chev">›</span>
        </button>
        <button class="step" onClick={() => push({ kind: 'trainer', title: 'Ejercicios mezclados', load: () => warmupTasks(12) })}>
          <span class="step-n">⚡</span><span class="step-t"><b>Ejercicios mezclados</b><small>12 ejercicios de tu nivel</small></span><span class="chev">›</span>
        </button>
        <button class="step" onClick={() => push({ kind: 'exam' })}>
          <span class="step-n">🎓</span><span class="step-t"><b>Examen de la etapa {d.stage}</b><small>{stageInfo(d.stage).name} ({stageInfo(d.stage).range})</small></span><span class="chev">›</span>
        </button>
      </div>
      {themes.length > 0 && <h3>Por tema</h3>}
      <div class="steps">
        {themes.map((t) => {
          const s = d.themeStats[t]
          return (
            <button class="step" onClick={() => push({ kind: 'trainer', title: THEME_NAMES[t], load: () => themedTasks(t) })}>
              <span class="step-t"><b>{THEME_NAMES[t]}</b><small>{s ? `${Math.round((100 * s[0]) / s[1])} % de acierto en ${s[1]}` : 'Sin intentos aún'}</small></span><span class="chev">›</span>
            </button>
          )
        })}
      </div>
      {stage0 && !themes.length && <p class="muted">Los problemas por tema se abren al aprobar los capítulos 6 y 7 del libro.</p>}
    </div>
  )
}

export function PlayTab() {
  const d = useStore()
  const games = lastGames(12)
  const saved = hasSavedGame()
  const setElo = (e: number) => update((x) => { x.settings.coachElo = Math.max(100, Math.min(2000, e)) })
  const p8 = chapterProgress('P0C08', d).read, p9 = chapterProgress('P0C09', d).read
  return (
    <div class="screen">
      <h2>Jugar</h2>
      <div class="card">
        <p><b>Partida contra el entrenador</b></p>
        <div class="elo-row">
          <button class="btn small" onClick={() => setElo(d.settings.coachElo - 50)}>−</button>
          <span>Nivel <b>{d.settings.coachElo}</b></span>
          <button class="btn small" onClick={() => setElo(d.settings.coachElo + 50)}>+</button>
        </div>
        <label class="check"><input type="checkbox" checked={d.settings.autoCoach} onChange={(e) => update((x) => { x.settings.autoCoach = (e.target as HTMLInputElement).checked })} /> Ajustar el nivel solo (+50 si ganas, −50 si pierdes)</label>
        <label class="check"><input type="checkbox" checked={d.settings.warnings} onChange={(e) => update((x) => { x.settings.warnings = (e.target as HTMLInputElement).checked })} /> Modo con ayuda (avisos y deshacer)</label>
        <button class="btn primary wide" onClick={() => push({ kind: 'game' })}>{saved ? 'Continuar la partida' : 'Nueva partida'}</button>
      </div>
      {(p8 || p9 || d.stage > 0) && (
        <div class="card">
          <p><b>Prácticas de mate</b></p>
          <div class="actions">
            <button class="btn" onClick={() => push({ kind: 'game', practice: chapterById('P0C08')!.game })}>Dos torres</button>
            <button class="btn" onClick={() => push({ kind: 'game', practice: chapterById('P0C09')!.game })}>Dama y rey</button>
          </div>
        </div>
      )}
      <div class="card">
        <p><b>Chess.com</b> {d.settings.chessComUser ? <span class="muted">· {d.settings.chessComUser}</span> : null}</p>
        {d.settings.chessComUser
          ? <><p class="muted">{d.syncMessage || 'Trae tus partidas rápidas y las reviso contigo.'}</p><button class="btn wide" onClick={() => push({ kind: 'week' })}>Traer y revisar mis partidas</button></>
          : <><p class="muted">Pon tu usuario en Ajustes para traer tus partidas y tu ELO.</p><button class="btn wide" onClick={() => push({ kind: 'settings' })}>Ir a Ajustes</button></>}
      </div>
      {games.length > 0 && <h3>Últimas partidas</h3>}
      <div class="steps">
        {games.map((g) => (
          <button class="step" onClick={() => push({ kind: 'review', gameId: g.id })}>
            <span class={'step-n ' + g.result}>{g.result === 'win' ? 'G' : g.result === 'draw' ? '½' : 'P'}</span>
            <span class="step-t"><b>{gameLabel(g)}</b><small>{g.analysis ? `${g.analysis.piecesGiven} piezas regaladas · ${g.analysis.blunders} errores graves` : 'Sin revisar'}</small></span>
            <span class="chev">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Chart(p: { points: [number, number][] }) {
  if (p.points.length < 2) return null
  const W = 320, H = 120
  const xs = p.points.map((x) => x[0]), ys = p.points.map((x) => x[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys) - 20, Math.max(...ys) + 20]
  const pts = p.points.map(([x, y]) => `${((x - x0) / Math.max(1, x1 - x0)) * W},${H - ((y - y0) / Math.max(1, y1 - y0)) * H}`).join(' ')
  return (
    <svg viewBox={`-4 -4 ${W + 8} ${H + 8}`} class="chart" role="img" aria-label="Evolución de tu ELO">
      <polyline points={pts} fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
    </svg>
  )
}

export function ProgressTab() {
  const d = useStore()
  const st = stageInfo(d.stage)
  const pats = topPatterns(d).slice(0, 3)
  const got = Object.keys(d.achievements)
  const exam = examStatus(d)
  return (
    <div class="screen">
      <h2>Progreso</h2>
      <div class="card">
        <p class="eyebrow">Etapa {d.stage}</p>
        <p><b>{st.name}</b> <span class="muted">({st.range})</span></p>
        <div class="stats3">
          <div><b>{streak(d)}</b><small>racha</small></div>
          <div><b>{bestStreak(d)}</b><small>mejor racha</small></div>
          <div><b>{Object.keys(d.trainedDays).length}</b><small>días entrenados</small></div>
        </div>
      </div>
      <div class="card">
        <p><b>Examen de etapa</b></p>
        {exam.parts.map((x) => <p class={x.ok ? 'ok-line' : ''}>{x.ok ? '✓' : '○'} {x.label} <small class="muted">· {x.detail}</small></p>)}
      </div>
      {d.currentRapid > 0 && (
        <div class="card">
          <p><b>ELO de rápidas en Chess.com: {d.currentRapid}</b></p>
          <p class="muted">Empezaste en {d.startRapid} · mejor {d.bestRapid}</p>
          <Chart points={d.ratingHistory} />
        </div>
      )}
      <div class="card">
        <p><b>Libro</b></p>
        {PARTS.map((part) => {
          const chs = CHAPTERS.filter((c) => c.part === part.num)
          return <div><small>Parte {part.num}: {part.title}</small><Progress value={chs.filter((c) => chapterProgress(c.id, d).passed).length} max={chs.length} /></div>
        })}
      </div>
      <div class="card">
        <p><b>Ejercicios</b></p>
        <p>{d.itemsSolved} resueltos · {d.matesSolved} mates{d.stage > 0 ? ` · nivel en problemas ${d.puzzleRating}` : ''}</p>
        {Object.entries(d.themeStats).sort((a, b) => b[1][1] - a[1][1]).slice(0, 8).map(([t, s]) => (
          <div><small>{THEME_NAMES[t] ?? t} · {Math.round((100 * s[0]) / s[1])} % ({s[1]})</small><Progress value={s[0]} max={s[1]} /></div>
        ))}
      </div>
      {pats.length > 0 && (
        <div class="card">
          <p><b>Tus fallos más repetidos</b></p>
          {pats.map(([k, v]) => <p>{PATTERN_LABEL[k as Pattern]} <small class="muted">({v})</small></p>)}
          <p class="muted">El calentamiento y la lección del día se centran en el primero.</p>
        </div>
      )}
      <h3>Logros</h3>
      <div class="achievements">
        {ACHIEVEMENTS.map((a) => {
          const have = a.id === 'mas100' ? got.filter((g) => g.startsWith('mas100_')).length : got.includes(a.id) ? 1 : 0
          const day = d.achievements[a.id]
          return (
            <div class={'ach' + (have ? ' got' : '')}>
              <b>{have ? '🏆' : '🔒'} {a.title}{a.id === 'mas100' && have > 1 ? ` ×${have}` : ''}</b>
              <small>{a.how}{day !== undefined ? ` · ${fmtDay(day)}` : ''}</small>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { markShortDone }
