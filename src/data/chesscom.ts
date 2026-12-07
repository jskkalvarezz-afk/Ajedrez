// Lectura de la API pública de Chess.com (solo lectura, sin contraseña).
import { parsePgn } from '../chess/core'
import { analyseGame, exerciseFrom } from '../chess/coach'
import { addReview, checkAchievements, dayOf, get, saveGame, todayDay, update, type GameRecord } from './store'

async function getJson(url: string) {
  const r = await fetch(url, { headers: { Accept: 'application/json' } })
  if (r.status === 404) throw new Error('No encuentro ese usuario en Chess.com. Revísalo en Ajustes.')
  if (!r.ok) throw new Error(`Chess.com respondió con el código ${r.status}. Prueba más tarde.`)
  return r.json()
}

const DRAWS = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient'])

/** Descarga ELO y partidas rápidas de los 2 últimos meses y revisa hasta `maxAnalyse` nuevas. */
export async function syncChessCom(maxAnalyse = 5, onStatus: (s: string) => void = () => {}): Promise<string> {
  const user = get().settings.chessComUser.trim().toLowerCase()
  if (!user) return 'Pon tu usuario de Chess.com en Ajustes.'
  onStatus('Leyendo tu ELO…')
  const stats = await getJson(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/stats`)
  const last: number = stats.chess_rapid?.last?.rating ?? 0
  const best: number = stats.chess_rapid?.best?.rating ?? last
  onStatus('Buscando partidas nuevas…')
  const archives: string[] = (await getJson(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/games/archives`)).archives ?? []
  const known = new Set(get().games.map((g) => g.id))
  const fresh: GameRecord[] = []
  const history: [number, number][] = []
  for (const url of archives.slice(-2)) {
    const games = (await getJson(url)).games ?? []
    for (const o of games) {
      if (o.rules !== 'chess' || o.time_class !== 'rapid') continue
      const white = o.white ?? {}, black = o.black ?? {}
      const iAmWhite = String(white.username ?? '').toLowerCase() === user
      if (!iAmWhite && String(black.username ?? '').toLowerCase() !== user) continue
      const me = iAmWhite ? white : black
      const opp = iAmWhite ? black : white
      const end: number = o.end_time ?? 0
      const day = dayOf(new Date(end * 1000))
      if (me.rating) history.push([day, me.rating])
      const id: string = o.url
      if (!id || known.has(id) || !o.pgn) continue
      const res = String(me.result ?? '')
      fresh.push({
        id, source: 'chesscom', day, endTime: end, pgn: o.pgn, myColor: iAmWhite ? 'w' : 'b',
        result: res === 'win' ? 'win' : DRAWS.has(res) ? 'draw' : 'loss',
        opponent: opp.username ?? '?', opponentElo: opp.rating ?? 0, myElo: me.rating ?? 0,
      })
    }
  }
  update((d) => {
    const map = new Map<number, number>(d.ratingHistory)
    for (const [day, r] of history) map.set(day, r)
    d.ratingHistory = [...map.entries()].sort((a, b) => a[0] - b[0]).slice(-400)
    if (last > 0) d.currentRapid = last
    d.bestRapid = Math.max(d.bestRapid, best)
    if (!d.startRapid) d.startRapid = last
    if (!d.recordBase) d.recordBase = best
  })
  fresh.forEach(saveGame)
  const pending = get().games.filter((g) => g.source === 'chesscom' && !g.analysis).sort((a, b) => b.endTime - a.endTime).slice(0, maxAnalyse)
  let done = 0
  for (const g of pending) {
    onStatus(`Revisando partida ${done + 1} de ${pending.length}…`)
    await analyseAndStore(g)
    done++
  }
  const msg = fresh.length ? `${fresh.length} partidas nuevas, ${done} revisadas. ELO actual: ${last}` : `Sin partidas nuevas. ELO actual: ${last || '—'}`
  update((d) => { d.lastSync = todayDay(); d.syncMessage = msg })
  checkAchievements()
  return msg
}

/** Revisa una partida, la guarda y mete sus 3 errores clave en tus repasos. */
export async function analyseAndStore(g: GameRecord, onProgress?: (done: number, total: number) => void): Promise<GameRecord> {
  const p = parsePgn(g.pgn)
  const analysis = await analyseGame(p.fens, p.ucis, p.sans, g.myColor, onProgress)
  const updated = { ...g, analysis }
  saveGame(updated)
  const gid = Math.abs(hash(g.id)).toString(16)
  for (const e of analysis.keyErrors) addReview(await exerciseFrom(e, gid), g.result === 'loss')
  return updated
}

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return h
}
