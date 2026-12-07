// Un capítulo del libro: lectura guiada, ejercicios, práctica y test.
import { useState } from 'preact/hooks'
import { Board } from './Board'
import { ChoiceView, Header, ItemView, Trainer } from './Trainer'
import { GameScreen } from './GameScreen'
import { chapterById, CHAPTERS, PARTS, TEST_PASS } from '../book'
import type { Chapter, Page } from '../book/types'
import { chapterProgress, chapterUnlocked, recordTest, setChapter, useStore } from '../data/store'
import { chapterBank, chapterTest, type Task } from '../data/planner'
import { playUci } from '../chess/core'
import { push } from './nav'

type Step = 'hub' | 'read' | 'exercises' | 'game' | 'test'

export function ChapterScreen(p: { id: string; onExit: () => void; onBlockDone?: () => void }) {
  useStore()
  const ch = chapterById(p.id)!
  const [step, setStep] = useState<Step>(chapterProgress(ch.id).read ? 'hub' : 'read')
  const pr = chapterProgress(ch.id)
  const toHub = () => { setStep('hub'); window.scrollTo(0, 0) }

  if (step === 'read') return <Reader ch={ch} onExit={toHub} onDone={() => { setChapter(ch.id, (c) => { c.read = true }); toHub() }} />
  if (step === 'exercises') {
    const load = async (): Promise<Task[]> => [...ch.exercises.map((item) => ({ kind: 'item' as const, item, chapterId: ch.id })), ...(await chapterBank(ch, ch.test ? 2 : 4))]
    return <Trainer title={`Ejercicios · ${ch.title}`} load={load} onExit={toHub} onFinish={() => { setChapter(ch.id, (c) => { c.exercisesDone = true }); toHub() }} />
  }
  if (step === 'game') {
    const g = ch.game ?? ch.gameTest!
    return <GameScreen practice={g} onExit={toHub} onReview={() => {}} onFinished={(r) => {
      if (r.success || r.result === 'win') {
        if (ch.game) setChapter(ch.id, (c) => { c.gameDone = true })
        else { recordTest(ch.id, 8); p.onBlockDone?.() }
      }
    }} />
  }
  if (step === 'test') {
    return <Trainer title={`Test · ${ch.title}`} mode="test" load={() => chapterTest(ch)} onExit={toHub} onFinish={(ok) => {
      recordTest(ch.id, ok)
      if (ok >= TEST_PASS) p.onBlockDone?.()
      toHub()
    }} />
  }

  const idx = CHAPTERS.findIndex((c) => c.id === ch.id)
  const next = CHAPTERS[idx + 1]
  const part = PARTS.find((x) => x.num === ch.part)!
  const hasGameTest = !!ch.gameTest
  return (
    <div class="screen">
      <Header title={`Capítulo ${ch.num}`} onExit={p.onExit} />
      <p class="eyebrow">Parte {part.num} · {part.title}</p>
      <h1 class="chapter-title">{ch.title}</h1>
      <div class="card">
        <p class="muted">Lo que vas a aprender:</p>
        <ul class="ideas">{ch.summary.map((s) => <li>{s}</li>)}</ul>
      </div>
      <div class="steps">
        <StepRow n={1} title="Leer el capítulo" sub={`${ch.pages.length} páginas`} done={pr.read} onClick={() => setStep('read')} />
        <StepRow n={2} title="Ejercicios" sub="Practica lo que has leído" done={pr.exercisesDone} onClick={() => setStep('exercises')} />
        {ch.game && <StepRow n={3} title="Práctica contra el entrenador" sub={ch.game.goal} done={!!pr.gameDone} onClick={() => setStep('game')} />}
        {hasGameTest
          ? <StepRow n={ch.game ? 4 : 3} title="Test final: una partida" sub={ch.gameTest!.goal} done={pr.passed} onClick={() => setStep('game')} />
          : <StepRow n={ch.game ? 4 : 3} title="Test del capítulo" sub={pr.testBest ? `Mejor: ${pr.testBest}/8 · aprobado con ${TEST_PASS}` : `8 preguntas · se aprueba con ${TEST_PASS}`} done={pr.passed} onClick={() => setStep('test')} />}
      </div>
      {pr.passed && <div class="feedback ok">¡Capítulo aprobado!{next ? ' Ya tienes abierto el siguiente.' : ''}</div>}
      {p.onBlockDone && !pr.passed && <button class="btn wide" onClick={() => { p.onBlockDone!(); p.onExit() }}>He terminado el libro por hoy</button>}
      {pr.passed && next && chapterUnlocked(next.id) && <button class="btn primary wide" onClick={() => { p.onExit(); setTimeout(() => push({ kind: 'chapter', id: next.id }), 50) }}>Ir al capítulo {next.num}: {next.title}</button>}
    </div>
  )
}

function StepRow(p: { n: number; title: string; sub: string; done: boolean; onClick: () => void }) {
  return (
    <button class={'step' + (p.done ? ' done' : '')} onClick={p.onClick}>
      <span class="step-n">{p.done ? '✓' : p.n}</span>
      <span class="step-t"><b>{p.title}</b><small>{p.sub}</small></span>
      <span class="chev">›</span>
    </button>
  )
}

/** Lectura página a página. */
function Reader(p: { ch: Chapter; onExit: () => void; onDone: () => void }) {
  const [i, setI] = useState(0)
  const pages = p.ch.pages
  if (i >= pages.length) {
    return (
      <div class="screen"><Header title={p.ch.title} onExit={p.onExit} />
        <div class="card">
          <h3>Las 3 ideas de este capítulo</h3>
          <ol class="ideas">{p.ch.summary.map((s) => <li>{s}</li>)}</ol>
          <p class="muted">Ahora toca practicarlas con ejercicios.</p>
          <div class="actions"><button class="btn" onClick={() => setI(pages.length - 1)}>‹ Atrás</button><button class="btn primary" onClick={p.onDone}>Entendido</button></div>
        </div>
      </div>
    )
  }
  const go = (k: number) => { setI(k); window.scrollTo(0, 0) }
  return (
    <div class="screen">
      <Header title={p.ch.title} onExit={p.onExit} />
      <div class="page-count">Página {i + 1} de {pages.length}</div>
      <PageView key={`${p.ch.id}-${i}`} page={pages[i]} />
      <div class="actions">
        <button class="btn" disabled={i === 0} onClick={() => go(i - 1)}>‹ Atrás</button>
        <button class="btn primary" onClick={() => go(i + 1)}>Siguiente ›</button>
      </div>
    </div>
  )
}

function Text(p: { text: string }) {
  return <div class="prose">{p.text.split('\n\n').map((para) => <p>{para.split('\n').map((l, k) => <>{k > 0 && <br />}{l}</>)}</p>)}</div>
}

function PageView(p: { page: Page }) {
  const { page } = p
  const [demoAt, setDemoAt] = useState(0)
  const [tryDone, setTryDone] = useState(false)
  let fen = page.fen
  let last: string | undefined
  if (fen && page.demo) for (const u of page.demo.slice(0, demoAt)) { fen = playUci(fen, u) ?? fen; last = u }
  return (
    <div class="page">
      <Text text={page.text} />
      {page.fen && !page.tryIt && (
        <>
          <Board fen={fen!} orientation={page.fen.split(' ')[1] === 'b' ? 'b' : 'w'} movable={null} lastMove={last}
            arrows={demoAt === 0 ? page.arrows : []} marks={demoAt === 0 ? page.marks : []} />
          {page.demo && (
            <div class="actions">
              {demoAt < page.demo.length
                ? <button class="btn primary" onClick={() => setDemoAt(demoAt + 1)}>{demoAt === 0 ? 'Ver jugada' : 'Siguiente jugada'}</button>
                : <button class="btn" onClick={() => setDemoAt(0)}>Ver otra vez</button>}
            </div>
          )}
        </>
      )}
      {page.tryIt && (
        <div class="tryit">
          <p class="eyebrow">Pruébalo</p>
          {page.tryIt.kind === 'choice'
            ? <ChoiceView item={page.tryIt} mode="normal" inline onDone={() => setTryDone(true)} />
            : <ItemView item={page.tryIt} mode="normal" inline onDone={() => setTryDone(true)} />}
          {tryDone && <p class="muted center">¡Bien! Pasa a la página siguiente.</p>}
        </div>
      )}
    </div>
  )
}
