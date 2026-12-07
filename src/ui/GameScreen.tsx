// Partidas contra el entrenador: completas, prácticas de mate y partidas de examen.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { Chess } from 'chess.js'
import { Board } from './Board'
import { Header } from './Trainer'
import { bestMove, chooseMove, safetyWarning } from '../chess/coach'
import { parseUci, START_FEN, uciOf } from '../chess/core'
import type { PracticeGame } from '../book/types'
import { currentProfile, get, recordExamGame, recordExamQueenMate, saveGame, setChapter, todayDay, dayOf, type GameRecord } from '../data/store'
import { es } from './util'

interface Saved { start: string; moves: string[]; color: 'w' | 'b'; elo: number; exam?: boolean }
const saveKey = () => 'ajedrez.v1.partida.' + (currentProfile()?.id ?? 'x')

export function loadSavedGame(): Saved | null {
  try { return JSON.parse(localStorage.getItem(saveKey()) ?? 'null') } catch { return null }
}

/** Posición de examen: dama y rey contra rey, colocados al azar sin jaque. */
function queenExamFen(): string {
  for (;;) {
    const sq = () => 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8))
    const [wk, wq, bk] = [sq(), sq(), sq()]
    if (new Set([wk, wq, bk]).size < 3) continue
    const g = new Chess()
    g.clear()
    g.put({ type: 'k', color: 'w' }, wk as never)
    g.put({ type: 'q', color: 'w' }, wq as never)
    g.put({ type: 'k', color: 'b' }, bk as never)
    const fen = g.fen().replace(' w ', ' b ')
    try {
      const t = new Chess(fen)
      if (t.inCheck() || t.isGameOver()) continue
      // El rey negro debe estar lejos de las bandas para que tenga mérito
      if ('ah'.includes(bk[0]) || '18'.includes(bk[1])) continue
      const w = new Chess(g.fen())
      if (w.inCheck()) continue
      return g.fen()
    } catch { continue }
  }
}

export function GameScreen(p: { practice?: PracticeGame; exam?: 'queen' | 'game'; onExit: () => void; onFinished: (r: { result: 'win' | 'loss' | 'draw'; success: boolean; gameId?: string }) => void; onReview: (gameId: string) => void }) {
  const d = get()
  const practice: PracticeGame | undefined = useMemo(() => p.exam === 'queen'
    ? { fen: queenExamFen(), goal: 'Da mate con dama y rey en 20 jugadas o menos', maxMoves: 20, elo: 3000 }
    : p.practice, [])
  const full = !practice
  const saved = full && !p.exam ? loadSavedGame() : null
  const [setup, setSetup] = useState<Saved | null>(saved ?? (practice ? { start: practice.fen, moves: [], color: practice.fen.split(' ')[1] as 'w' | 'b', elo: practice.elo } : null))
  const elo = p.exam === 'game' ? 300 : d.settings.coachElo

  if (!setup) {
    const start = (color: 'w' | 'b') => setSetup({ start: START_FEN, moves: [], color, elo, exam: p.exam === 'game' })
    return (
      <div class="screen"><Header title={p.exam ? 'Examen: partida' : 'Partida'} onExit={p.onExit} />
        <div class="card">
          <p>Juegas contra el entrenador a nivel <b>{elo}</b>{p.exam ? ' (examen)' : ''}. Sin reloj: piensa cada jugada con tu rutina de seguridad.</p>
          {d.settings.warnings && !p.exam && <p class="muted">Modo con ayuda: te aviso si dejas una pieza sin defensa y puedes deshacer.</p>}
          <p>¿Con qué color juegas?</p>
          <div class="actions">
            <button class="btn primary" onClick={() => start('w')}>Blancas</button>
            <button class="btn primary" onClick={() => start('b')}>Negras</button>
            <button class="btn" onClick={() => start(Math.random() < 0.5 ? 'w' : 'b')}>Al azar</button>
          </div>
        </div>
      </div>
    )
  }
  return <Play setup={setup} practice={practice} exam={p.exam} onExit={p.onExit} onFinished={p.onFinished} onReview={p.onReview} />
}

function Play(p: { setup: Saved; practice?: PracticeGame; exam?: 'queen' | 'game'; onExit: () => void; onFinished: (r: { result: 'win' | 'loss' | 'draw'; success: boolean; gameId?: string }) => void; onReview: (gameId: string) => void }) {
  const { setup, practice } = p
  const full = !practice
  const settings = get().settings
  const helpOn = settings.warnings && !p.exam && full
  const chess = useRef<Chess>(null as unknown as Chess)
  if (!chess.current) {
    chess.current = new Chess(setup.start)
    for (const u of setup.moves) chess.current.move(parseUci(u))
  }
  const [moves, setMoves] = useState<string[]>(setup.moves)
  const [fen, setFen] = useState(chess.current.fen())
  const [thinking, setThinking] = useState(false)
  const [warning, setWarning] = useState<string | null>(null)
  const [end, setEnd] = useState<{ result: 'win' | 'loss' | 'draw'; text: string; success: boolean; gameId?: string } | null>(null)
  const me = setup.color
  const myMoves = moves.filter((_, i) => (i % 2 === 0) === (setup.start.split(' ')[1] === me)).length

  const persist = (m: string[]) => {
    if (full && !p.exam) localStorage.setItem(saveKey(), JSON.stringify({ ...setup, moves: m }))
  }

  const finish = (result: 'win' | 'loss' | 'draw', text: string, success: boolean) => {
    let gameId: string | undefined
    if (full) {
      localStorage.removeItem(saveKey())
      const g = chess.current
      const pr = currentProfile()?.name ?? 'Yo'
      g.setHeader('Event', p.exam ? 'Examen' : 'Partida contra el entrenador')
      g.setHeader('Date', new Date().toISOString().slice(0, 10).replace(/-/g, '.'))
      g.setHeader('White', me === 'w' ? pr : `Entrenador ${setup.elo}`)
      g.setHeader('Black', me === 'b' ? pr : `Entrenador ${setup.elo}`)
      g.setHeader('Result', result === 'draw' ? '1/2-1/2' : (result === 'win') === (me === 'w') ? '1-0' : '0-1')
      gameId = 'coach-' + Date.now()
      const rec: GameRecord = {
        id: gameId, source: 'coach', day: dayOf(), endTime: Math.floor(Date.now() / 1000), pgn: g.pgn(), myColor: me, result,
        opponent: 'Entrenador', opponentElo: setup.elo, myElo: 0, exam: !!p.exam,
      }
      saveGame(rec)
      if (p.exam === 'game') recordExamGame(result)
    }
    if (p.exam === 'queen' && success) recordExamQueenMate()
    setEnd({ result, text, success, gameId })
    p.onFinished({ result, success, gameId })
  }

  /** Comprueba si la partida ha terminado tras la última jugada. */
  const checkEnd = (moverIsMe: boolean): boolean => {
    const g = chess.current
    if (g.isCheckmate()) {
      if (moverIsMe) finish('win', practice && !practice.win ? `¡Mate en ${myMoves + 1} jugadas! Objetivo cumplido.` : '¡Jaque mate! Has ganado.', true)
      else finish('loss', 'Jaque mate. Esta vez ganó el entrenador, pero de cada derrota sale un ejercicio.', false)
      return true
    }
    if (g.isStalemate()) { finish('draw', practice ? '¡Ahogado! El rey rival no puede mover y no está en jaque: es tablas. Deja siempre una casilla libre al rey.' : 'Ahogado: tablas.', false); return true }
    if (g.isDraw()) { finish('draw', g.isInsufficientMaterial() ? 'Tablas: no queda material para dar mate.' : g.isThreefoldRepetition() ? 'Tablas por repetición.' : 'Tablas.', false); return true }
    if (practice && !practice.win) {
      // Si pierde material de ataque (dama o torre), la práctica no vale
      const mine = g.board().flat().filter((x) => x && x.color === me && (x.type === 'q' || x.type === 'r')).length
      const before = new Chess(practice.fen).board().flat().filter((x) => x && x.color === me && (x.type === 'q' || x.type === 'r')).length
      if (mine < before) { finish('loss', 'El rey rival te ha capturado una pieza. Mantén las piezas defendidas o lejos del rey rival.', false); return true }
      if (moverIsMe && myMoves + 1 >= practice.maxMoves) { finish('loss', `Has llegado a ${practice.maxMoves} jugadas sin dar mate. Repasa la técnica y vuelve a intentarlo.`, false); return true }
    }
    return false
  }

  const coachMove = async () => {
    setThinking(true)
    const f = chess.current.fen()
    const u = practice && practice.elo >= 3000 ? await bestMove(f) : await chooseMove(f, practice?.elo ?? setup.elo)
    await new Promise((r) => setTimeout(r, 250))
    chess.current.move(parseUci(u))
    const m = [...chess.current.history({ verbose: true })].map(uciOf)
    setMoves(m); setFen(chess.current.fen()); persist(m)
    setThinking(false)
    checkEnd(false)
  }

  useEffect(() => {
    if (!end && chess.current.turn() !== me) coachMove()
  }, [])

  const onMove = (u: string) => {
    if (end || thinking) return
    try { chess.current.move(parseUci(u)) } catch { return }
    const m = chess.current.history({ verbose: true }).map(uciOf)
    setMoves(m); setFen(chess.current.fen()); persist(m)
    setWarning(helpOn || (practice && !p.exam) ? safetyWarning(chess.current.fen(), me) : null)
    if (!checkEnd(true)) coachMove()
  }

  const undo = () => {
    if (thinking || end) return
    chess.current.undo()
    if (chess.current.turn() !== me) chess.current.undo()
    const m = chess.current.history({ verbose: true }).map(uciOf)
    setMoves(m); setFen(chess.current.fen()); persist(m); setWarning(null)
  }

  const resign = () => {
    if (end) return
    if (confirmResign()) finish('loss', 'Has abandonado. Revisa la partida: ahí está lo que hay que mejorar.', false)
  }

  const sans = chess.current.history()
  const title = p.exam === 'queen' ? 'Examen: mate con dama' : p.exam === 'game' ? 'Examen: partida' : practice ? 'Práctica' : 'Partida'
  return (
    <div class="screen">
      <Header title={title} onExit={p.onExit} />
      {practice && <p class="prompt"><b>{practice.goal}</b> <span class="muted">· jugada {Math.min(myMoves + 1, practice.maxMoves)} de {practice.maxMoves}</span></p>}
      {!practice && <p class="prompt muted">Entrenador nivel {setup.elo} · juegas con {me === 'w' ? 'blancas' : 'negras'}</p>}
      <Board fen={fen} orientation={me} movable={end || thinking ? null : me} onMove={onMove} lastMove={moves[moves.length - 1]} />
      <p class="status">{end ? '' : thinking ? 'El entrenador está pensando…' : chess.current.inCheck() ? '¡Estás en jaque!' : 'Tu turno'}</p>
      {warning && !end && <div class="feedback info">{warning}{helpOn ? ' Puedes deshacer.' : ''}</div>}
      {end && (
        <div class={'card center ' + (end.success || end.result === 'win' ? 'win' : '')}>
          <p class="big">{end.result === 'win' ? '¡Victoria!' : end.result === 'draw' ? 'Tablas' : practice ? 'Casi' : 'Derrota'}</p>
          <p>{end.text}</p>
          <div class="actions">
            {end.gameId && <button class="btn primary" onClick={() => p.onReview(end.gameId!)}>Revisar la partida</button>}
            <button class="btn" onClick={p.onExit}>Volver</button>
          </div>
        </div>
      )}
      {!end && (
        <div class="actions">
          {(helpOn || (practice && !p.exam)) && <button class="btn" onClick={undo} disabled={thinking || moves.length === 0}>Deshacer</button>}
          {full && <button class="btn" onClick={resign}>Abandonar</button>}
        </div>
      )}
      {sans.length > 0 && (
        <div class="movelist">{sans.map((s, i) => <span>{chess.current.history().length && (i % 2 === 0) ? <b>{Math.floor(i / 2) + 1}.</b> : null}{es(s)} </span>)}</div>
      )}
    </div>
  )
}

function confirmResign() {
  return window.confirm('¿Seguro que quieres abandonar la partida?')
}

export const hasSavedGame = () => loadSavedGame() !== null
export const discardSavedGame = () => localStorage.removeItem(saveKey())
export { todayDay }
