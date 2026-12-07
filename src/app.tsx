import { back, push, replace, setTab, useNav, type Screen, type Tab } from './ui/nav'
import { currentProfile, markBlockDone, markShortDone, recordExamPuzzles, setChapter, useStore, get } from './data/store'
import { blocksFor } from './data/planner'
import { BookTab, PlayTab, ProgressTab, TodayTab, TrainTab } from './ui/Tabs'
import { ExamScreen, ProfilePicker, SettingsScreen, WeekScreen } from './ui/Other'
import { ChapterScreen } from './ui/ChapterScreen'
import { Trainer } from './ui/Trainer'
import { GameScreen } from './ui/GameScreen'
import { ReviewScreen } from './ui/ReviewScreen'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'hoy', label: 'Hoy', icon: '☀' },
  { id: 'libro', label: 'Libro', icon: '📖' },
  { id: 'entrenar', label: 'Entrenar', icon: '♞' },
  { id: 'jugar', label: 'Jugar', icon: '♟' },
  { id: 'progreso', label: 'Progreso', icon: '📈' },
]

const blockDone = (b?: string) => { if (b) markBlockDone(b, blocksFor(get()).map((x) => x.id)) }

function renderScreen(s: Screen) {
  const exit = () => back()
  switch (s.kind) {
    case 'chapter':
      return <ChapterScreen key={s.id} id={s.id} onExit={exit} onBlockDone={s.block ? () => blockDone(s.block) : undefined} />
    case 'trainer':
      return <Trainer title={s.title} load={s.load} mode={s.mode} onExit={exit} onFinish={(ok) => {
        if (s.mode === 'exam') recordExamPuzzles(ok)
        if (s.short) markShortDone()
        blockDone(s.block)
        back()
      }} />
    case 'game':
      return <GameScreen practice={s.practice} exam={s.exam} onExit={exit}
        onReview={(id) => replace({ kind: 'review', gameId: id, block: s.block })}
        onFinished={(r) => {
          if (s.chapterId && s.practice && (r.success || r.result === 'win')) setChapter(s.chapterId, (c) => { c.gameDone = true })
          blockDone(s.block)
        }} />
    case 'review':
      return <ReviewScreen gameId={s.gameId} onExit={exit} onDone={() => blockDone(s.block)} />
    case 'week':
      return <WeekScreen onExit={exit} onDone={() => blockDone(s.block)} />
    case 'settings':
      return <SettingsScreen onExit={exit} />
    case 'exam':
      return <ExamScreen onExit={exit} />
  }
}

export function App() {
  useStore()
  const { tab, top } = useNav()
  const prof = currentProfile()
  if (!prof) return <ProfilePicker />
  return (
    <div class="app">
      {!top && (
        <header class="topbar">
          <span class="brand">Mi entrenador de Ajedrez</span>
          <button class="me" style={{ background: prof.color }} onClick={() => push({ kind: 'settings' })} aria-label="Ajustes y perfil">{prof.emoji}{'︎'} {prof.name} ⚙</button>
        </header>
      )}
      <main>
        {top ? renderScreen(top) : tab === 'hoy' ? <TodayTab /> : tab === 'libro' ? <BookTab /> : tab === 'entrenar' ? <TrainTab /> : tab === 'jugar' ? <PlayTab /> : <ProgressTab />}
      </main>
      {!top && (
        <nav class="tabbar">
          {TABS.map((t) => (
            <button class={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              <span class="ti">{t.icon}{'︎'}</span><span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
