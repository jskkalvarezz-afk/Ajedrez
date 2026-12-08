# Mi entrenador de Ajedrez

App web (se instala en el móvil) para entrenar ajedrez cada día, con dos perfiles (Jose y Saray),
el libro guiado «El camino al Gran Maestro», ejercicios, partidas contra el entrenador y revisión de partidas de Chess.com.

App: https://jskkalvarezz-afk.github.io/Ajedrez/

- Cada cambio en `main` se publica solo en GitHub Pages (`.github/workflows/pages.yml`, rama `gh-pages`).
- El progreso se guarda en el propio móvil; en Ajustes se puede guardar y recuperar una copia.
- Problemas: base pública de Lichess (CC0), filtrados con `scripts/prepare_puzzles.py`.
- Motor: Stockfish 19 (GPL-3). Tablero: chessground (GPL-3). Licencia del proyecto: GPL-3.0.

Desarrollo: `npm install`, `npm run dev`, `npm test`, `npm run build`.

Libro: cada posición y cada solución se comprueban con Stockfish en `test/engine.test.ts`
(con `stockfish` instalado; en CI es obligatorio). `BOOK_DEPTH` fija la profundidad (20 por defecto).
Un ejercicio con `teach: true` enseña una regla o un principio: solo se exige que la jugada no sea un error.
