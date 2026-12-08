// Tipos del libro «El camino al Gran Maestro».

/** Pantalla de lectura: texto y, si procede, un tablero con flechas, casillas marcadas o jugadas animadas. */
export interface Page {
  text: string
  fen?: string
  arrows?: string[] // "c1g5"
  marks?: string[] // "e5"
  demo?: string[] // jugadas uci que se animan con el botón «Ver jugada»
  /** «Pruébalo»: una posición dentro del texto donde mueve el lector. */
  tryIt?: Item
}

/**
 * Elemento interactivo (ejercicio o pregunta de test).
 * - move: se aceptan las jugadas de `accept`.
 * - mate: cualquier jugada que dé mate.
 * - mate2: cualquier jugada que fuerce mate en 2.
 * - capture: cualquier captura que gane material.
 * - safe: cualquier jugada que no deje piezas colgadas ni permita mate en 1.
 * - choice: pregunta con opciones (puede llevar tablero).
 */
export type Item =
  /** teach: ejercicio de reglas o de principios; no se exige la mejor jugada, solo que no sea un error. */
  | { kind: 'move'; fen: string; prompt: string; accept: string[]; explain?: string; teach?: boolean }
  | { kind: 'mate'; fen: string; prompt?: string; explain?: string }
  | { kind: 'mate2'; fen: string; prompt?: string; explain?: string }
  | { kind: 'capture'; fen: string; prompt?: string; explain?: string }
  | { kind: 'safe'; fen: string; prompt: string; explain?: string }
  | { kind: 'choice'; fen?: string; question: string; options: string[]; correct: number; explain?: string }

export interface PracticeGame {
  fen: string
  goal: string
  maxMoves: number
  /** Nivel del entrenador: 3000 = defiende a tope. */
  elo: number
  /** Ganar la partida (en vez de dar mate en N). */
  win?: boolean
}

export interface Chapter {
  id: string
  part: number
  num: number
  title: string
  summary: string[] // las 3 ideas a recordar
  pages: Page[]
  exercises: Item[]
  /** Problemas extra de la base de Lichess por tema. */
  bank?: { themes: string[]; maxRating: number; count: number }
  /** Test: 8 elementos; si falta, se arma con `bank`. Se aprueba con 6. */
  test?: Item[]
  game?: PracticeGame
  /** Partida final como test (capítulo 12). */
  gameTest?: PracticeGame
}

export interface Part {
  num: number
  title: string
  range: string
  intro: string
}
