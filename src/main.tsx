import { render } from 'preact'
import '@lichess-org/chessground/assets/chessground.base.css'
import '@lichess-org/chessground/assets/chessground.brown.css'
import '@lichess-org/chessground/assets/chessground.cburnett.css'
import './styles.css'
import { App } from './app'
import { loadPuzzles } from './data/puzzles'

render(<App />, document.getElementById('app')!)
loadPuzzles()

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('sw.js').catch(() => {})
}
