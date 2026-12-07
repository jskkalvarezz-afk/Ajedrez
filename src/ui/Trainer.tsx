// Ejercicios en serie: elementos del libro y problemas, con pistas y explicación de cada fallo.
import { useEffect, useMemo, useState } from 'preact/hooks'
import { Board } from './Board'
import { acceptedMoves, checkMove, itemPrompt } from '../book'
import type { Item } from '../book/types'
import { PuzzleRun, playUci, puzzleGoal, sideToMove, sanOf, startOf, type Puzzle } from '../chess/core'
import type { Task } from '../data/planner'
import { recordPuzzle, update, type ReviewItem } from '../data/store'
import { es } from './util'

type Mode = 'normal' | 'test' | 'exam'

export function Trainer(p: { title: string; load: () => Promise<Task[]>; mode?: Mode; onFinish: (correct: number, total: number) => void; onExit: () => void }) {
  const [tasks, setTasks] = useState<Task[] | null>(null)
  const [i, setI] = useState(0)
  const [results, setResults] = useState<boolean[]>([])
  useEffect(() => { p.load().then(setTasks) }, [])

  if (!tasks) return <div class="screen"><Header title={p.title} onExit={p.onExit} /><p class="muted center">Preparando ejercicios…</p></div>
  if (!tasks.length) return (
    <div class="screen"><Header title={p.title} onExit={p.onExit} />
      <div class="card"><p>No hay ejercicios disponibles ahora mismo. Si es la primera vez que abres la app, comprueba que tienes internet para descargar los problemas.</p>
        <button class="btn" onClick={() => p.onFinish(0, 0)}>Volver</button></div></div>
  )
  if (i >= tasks.length) {
    const ok = results.filter(Boolean).length
    return (
      <div class="screen"><Header title={p.title} onExit={p.onExit} />
        <div class="card center">
          <div class="big">{ok} / {tasks.length}</div>
          <p>{p.mode === 'normal' || !p.mode ? 'resueltos a la primera' : 'bien'}</p>
          <p>{ok === tasks.length ? '¡Perfecto! Así se hace.' : ok >= tasks.length * 0.75 ? '¡Muy bien! Los que fallaste volverán en tus repasos.' : 'Buen trabajo. Lo que hoy cuesta, mañana sale solo: lo repasaremos.'}</p>
          <button class="btn primary" onClick={() => p.onFinish(ok, tasks.length)}>Continuar</button>
        </div></div>
    )
  }
  const t = tasks[i]
  const next = (clean: boolean) => { setResults([...results, clean]); setI(i + 1) }
  return (
    <div class="screen">
      <Header title={p.title} onExit={p.onExit} />
      <div class="progress-dots">{tasks.map((_, k) => <span class={k < i ? (results[k] ? 'ok' : 'ko') : k === i ? 'now' : ''} />)}</div>
      {t.kind === 'item'
        ? (t.item.kind === 'choice' ? <ChoiceView key={i} item={t.item} mode={p.mode ?? 'normal'} onDone={next} /> : <ItemView key={i} item={t.item} mode={p.mode ?? 'normal'} onDone={next} />)
        : <PuzzleView key={i} puzzle={t.puzzle} review={t.review} mode={p.mode ?? 'normal'} onDone={next} />}
    </div>
  )
}

export function Header(p: { title: string; onExit: () => void }) {
  return <div class="sub-header"><button class="back" onClick={p.onExit} aria-label="Atrás">‹</button><h2>{p.title}</h2></div>
}

const turnText = (fen: string) => (sideToMove(fen) === 'w' ? 'Juegan blancas' : 'Juegan negras')

function Feedback(p: { kind: 'ok' | 'ko' | 'info'; text: string }) {
  return <div class={'feedback ' + p.kind}>{p.text}</div>
}

/** Elemento del libro con tablero. */
export function ItemView(p: { item: Exclude<Item, { kind: 'choice' }>; mode: Mode; onDone: (clean: boolean) => void; inline?: boolean }) {
  const { item } = p
  const [fen, setFen] = useState(item.fen)
  const [last, setLast] = useState<string>()
  const [state, setState] = useState<'ask' | 'right' | 'shown'>('ask')
  const [msg, setMsg] = useState<{ kind: 'ok' | 'ko' | 'info'; text: string } | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [hinted, setHinted] = useState(false)
  const [marks, setMarks] = useState<string[]>([])
  const accepted = useMemo(() => acceptedMoves(item), [item])
  const me = sideToMove(item.fen)
  const finished = state !== 'ask'

  const onMove = (u: string) => {
    if (finished) return
    const r = checkMove(item, u)
    const after = playUci(item.fen, u)
    if (r.ok && after) {
      setFen(after); setLast(u); setState('right')
      setMsg({ kind: 'ok', text: `¡Correcto! ${es(sanOf(item.fen, u))}. ${item.explain ?? ''}` })
      if (!p.inline) update((d) => { d.itemsSolved++ })
    } else {
      setMistakes(mistakes + 1)
      if (p.mode !== 'normal') {
        setState('shown')
        setMsg({ kind: 'ko', text: `${r.why ?? 'No es esa.'} La buena era ${es(sanOf(item.fen, accepted[0]))}. ${item.explain ?? ''}` })
      } else setMsg({ kind: 'ko', text: (r.why ?? 'No es esa.') + ' Prueba otra vez.' })
    }
  }
  const hint = () => { setHinted(true); setMarks([accepted[0].slice(0, 2)]); setMsg({ kind: 'info', text: 'Pista: mueve la pieza marcada.' }) }
  const show = () => {
    setState('shown')
    setMsg({ kind: 'info', text: `La solución es ${es(sanOf(item.fen, accepted[0]))}. ${item.explain ?? ''}` })
  }
  return (
    <div class="task">
      <p class="prompt"><b>{itemPrompt(item)}</b> <span class="muted">· {turnText(item.fen)}</span></p>
      <Board fen={fen} orientation={me} movable={finished ? null : me} onMove={onMove} lastMove={last} marks={marks}
        arrows={state === 'shown' ? [accepted[0]] : []} />
      {msg && <Feedback {...msg} />}
      <div class="actions">
        {!finished && p.mode === 'normal' && !hinted && <button class="btn" onClick={hint}>Pista</button>}
        {!finished && p.mode === 'normal' && (mistakes > 0 || hinted) && <button class="btn" onClick={show}>Ver solución</button>}
        {finished && <button class="btn primary" onClick={() => p.onDone(state === 'right' && mistakes === 0 && !hinted)}>{p.inline ? 'Seguir leyendo' : 'Siguiente'}</button>}
      </div>
    </div>
  )
}

/** Pregunta con opciones. */
export function ChoiceView(p: { item: Extract<Item, { kind: 'choice' }>; mode: Mode; onDone: (clean: boolean) => void; inline?: boolean }) {
  const { item } = p
  const [picked, setPicked] = useState<number[]>([])
  const right = picked.includes(item.correct)
  const finished = right || (p.mode !== 'normal' && picked.length > 0)
  const choose = (k: number) => {
    if (finished || picked.includes(k)) return
    setPicked([...picked, k])
    if (k === item.correct && picked.length === 0 && !p.inline) update((d) => { d.itemsSolved++ })
  }
  const lastPick = picked[picked.length - 1]
  return (
    <div class="task">
      <p class="prompt"><b>{item.question}</b></p>
      {item.fen && <Board fen={item.fen} orientation={sideToMove(item.fen)} movable={null} />}
      <div class="options">
        {item.options.map((o, k) => (
          <button class={'option' + (picked.includes(k) ? (k === item.correct ? ' ok' : ' ko') : '') + (finished && k === item.correct ? ' ok' : '')} onClick={() => choose(k)}>{o}</button>
        ))}
      </div>
      {lastPick !== undefined && (
        lastPick === item.correct
          ? <Feedback kind="ok" text={`¡Correcto! ${item.explain ?? ''}`} />
          : <Feedback kind="ko" text={finished ? `No. La respuesta era: ${item.options[item.correct]}. ${item.explain ?? ''}` : 'No es esa. Piénsalo otra vez.'} />
      )}
      {finished && <div class="actions"><button class="btn primary" onClick={() => p.onDone(right && picked.length === 1)}>{p.inline ? 'Seguir leyendo' : 'Siguiente'}</button></div>}
    </div>
  )
}

/** Problema de varias jugadas (Lichess o de tus partidas). */
export function PuzzleView(p: { puzzle: Puzzle; review?: ReviewItem; mode: Mode; onDone: (clean: boolean) => void }) {
  const run = useMemo(() => new PuzzleRun(p.puzzle), [p.puzzle])
  const [fen, setFen] = useState(run.fen)
  const [last, setLast] = useState<string | undefined>(p.puzzle.setup ? p.puzzle.moves[0] : undefined)
  const [state, setState] = useState<'ask' | 'right' | 'shown'>('ask')
  const [msg, setMsg] = useState<{ kind: 'ok' | 'ko' | 'info'; text: string } | null>(null)
  const [marks, setMarks] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const finished = state !== 'ask'

  const finish = (solved: boolean) => {
    const clean = solved && run.mistakes === 0 && !run.usedHint
    recordPuzzle(p.puzzle, solved, clean, p.review)
    return clean
  }
  const [clean, setClean] = useState(false)

  const onMove = (u: string) => {
    if (finished || busy) return
    const before = run.fen
    const r = run.attempt(u)
    setMarks([])
    if (!r.ok) {
      if (p.mode !== 'normal') {
        const exp = run.expected()!
        setState('shown'); setClean(finish(false))
        setMsg({ kind: 'ko', text: `${r.why} La buena era ${es(sanOf(before, exp))}.` })
      } else setMsg({ kind: 'ko', text: r.why + ' Prueba otra vez.' })
      return
    }
    setFen(playUci(before, u)!); setLast(u)
    if (r.solved) {
      setState('right'); setClean(finish(true))
      setMsg({ kind: 'ok', text: '¡Resuelto! ' + (p.puzzle.note && p.puzzle.source === 'partida' ? 'Esta vez sí lo has visto.' : '') })
      return
    }
    setMsg({ kind: 'ok', text: 'Bien. Sigue: ¿cuál es la siguiente?' })
    if (r.reply) {
      setBusy(true)
      setTimeout(() => { setFen(run.fen); setLast(r.reply); setBusy(false) }, 450)
    }
  }
  const hint = () => { setMarks([run.expected()!.slice(0, 2)]); setMsg({ kind: 'info', text: run.hint() }) }
  const show = () => {
    const exp = run.expected()!
    setState('shown'); setClean(finish(false))
    setMsg({ kind: 'info', text: `La jugada era ${es(sanOf(run.fen, exp))}. Volverá en tus repasos.` })
  }
  return (
    <div class="task">
      {p.puzzle.note && <p class="note">{p.puzzle.note}</p>}
      <p class="prompt"><b>{puzzleGoal(p.puzzle)}</b> <span class="muted">· {turnText(startOf(p.puzzle))}{p.review ? ' · repaso' : ''}</span></p>
      <Board fen={fen} orientation={run.student} movable={finished || busy ? null : run.student} onMove={onMove} lastMove={last} marks={marks}
        arrows={state === 'shown' ? [run.expected()!] : []} />
      {msg && <Feedback {...msg} />}
      <div class="actions">
        {!finished && p.mode === 'normal' && <button class="btn" onClick={hint}>Pista</button>}
        {!finished && p.mode === 'normal' && <button class="btn" onClick={show}>Ver solución</button>}
        {finished && <button class="btn primary" onClick={() => p.onDone(clean)}>Siguiente</button>}
      </div>
    </div>
  )
}
