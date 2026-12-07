import type { Chapter } from './types'

// Parte 1: No regalar (450 → 800). Las 10 lecciones de la etapa 1.

export const PART1: Chapter[] = [
  {
    id: 'P1C01', part: 1, num: 1, title: 'Tu rutina de seguridad',
    summary: ['Antes de cada jugada: ¿qué quiere la última jugada del rival?', '¿Tengo alguna pieza atacada o sin defender?', 'Si hago mi jugada, ¿qué deja colgado?'],
    pages: [
      { text: 'A este nivel, la mayoría de partidas se deciden por piezas regaladas, no por grandes planes. La buena noticia: se arregla con un hábito.\n\nAntes de CADA jugada, hazte estas 3 preguntas:\n1. ¿Qué quiere la última jugada del rival?\n2. ¿Tengo alguna pieza atacada o sin defender?\n3. Si hago mi jugada, ¿qué deja colgado?' },
      { text: 'Pregunta 1 en acción. Las negras acaban de jugar …Dh4. ¿Qué quiere esa dama?\n\nAtaca el peón de e4, que no tiene defensa. Si no te lo preguntas, lo pierdes con jaque. Defiéndelo con d3 o Cc3.', fen: 'rnb1kbnr/pppp1ppp/8/4p3/2B1P2q/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3', arrows: ['h4e4'], marks: ['e4'] },
      { text: 'Ahora juegas con negras. Las blancas amenazan Dxf7 mate: la dama y el alfil atacan f7 a la vez.\n\nSi solo piensas en tu plan, pierdes en una jugada. Si te preguntas «¿qué quiere?», lo ves y defiendes con …g6 o …De7.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', arrows: ['h5f7', 'c4f7'], marks: ['f7'] },
      { text: 'Cuando estés seguro, busca tus oportunidades en este orden: Jaques, Capturas y Amenazas.\n\nEn las partidas de 10 minutos tienes tiempo de sobra para esta rutina: unos 10 segundos por jugada.' },
    ],
    exercises: [{ kind: 'move', fen: 'rnb1kbnr/pppp1ppp/8/4p3/2B1P2q/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3', prompt: 'Defiende lo que ataca la dama', accept: ['d2d3', 'b1c3', 'd1e2', 'd1f3', 'c4d3', 'c4d5'] }],
    bank: { themes: ['hangingPiece'], maxRating: 900, count: 6 },
  },
  {
    id: 'P1C02', part: 1, num: 2, title: 'Piezas colgadas: cuenta atacantes y defensores',
    summary: ['Una pieza con más atacantes que defensores está en peligro.', 'Si te ataca una pieza que vale menos, también estás en peligro.', 'Tras cada jugada rival, recorre TODAS tus piezas con la vista.'],
    pages: [
      { text: 'Una pieza «colgada» es una pieza que el rival puede capturar gratis.\n\nAquí el caballo blanco de e5 está atacado por el peón de d6 y nadie lo defiende. Las blancas tienen que moverlo ya.', fen: 'rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4', arrows: ['d6e5'], marks: ['e5'] },
      { text: 'La regla para contar:\n\n• Si una pieza tiene más atacantes que defensores, está en peligro.\n• Si un peón o una pieza menor ataca a una pieza que vale más, también está en peligro, aunque esté defendida.\n\nEjemplo: tu torre defendida, atacada por un caballo, sigue siendo un mal negocio: cambias 5 por 3.' },
      { text: 'Truco práctico: después de que el rival mueva, recorre con la vista TODAS tus piezas, una por una, y pregúntate «¿quién la ataca y quién la defiende?». Al principio es lento; en dos semanas será automático.' },
    ],
    exercises: [{ kind: 'safe', fen: 'rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4', prompt: 'Salva tu caballo' }],
    bank: { themes: ['hangingPiece'], maxRating: 1000, count: 6 },
  },
  {
    id: 'P1C03', part: 1, num: 3, title: 'Captura lo que te regalan',
    summary: ['Tus rivales también regalan piezas: búscalas en cada jugada.', 'Antes de capturar, comprueba la respuesta del rival.', 'Una captura que te deja recibir mate no es gratis.'],
    pages: [
      { text: 'Tus rivales de 400-800 también regalan piezas. Muchas veces se gana solo con verlas.\n\nAquí la dama negra se ha ido a g5 sin defensa y el alfil de c1 la puede capturar: Axg5.', fen: 'rnb1kbnr/pppp1ppp/8/4p1q1/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 1 3', arrows: ['c1g5'], marks: ['g5'] },
      { text: 'Pero antes de capturar, comprueba la respuesta: ¿me recapturan? ¿Me dan jaque? ¿Dejo algo colgado?\n\nUna captura «gratis» que te deja recibir mate no es gratis.' },
    ],
    exercises: [{ kind: 'capture', fen: 'rnb1kbnr/pppp1ppp/8/4p1q1/4P3/3P4/PPP2PPP/RNBQKBNR w KQkq - 1 3' }],
    bank: { themes: ['hangingPiece'], maxRating: 1100, count: 6 },
  },
  {
    id: 'P1C04', part: 1, num: 4, title: 'Mate en 1: mira todos los jaques',
    summary: ['Revisa cada jaque posible: alguno puede ser mate.', 'El rey encerrado por sus peones es el blanco favorito.', 'Una pieza defendida junto al rey puede dar mate.'],
    pages: [
      { text: 'El rey negro está encerrado por sus propios peones. La torre da jaque en a8 y el rey no tiene casillas: Ta8 es mate.', fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', arrows: ['a1a8'], marks: ['g8'] },
      { text: 'El mate del pastor: Dxf7. La dama está defendida por el alfil, así que el rey no puede capturarla.\n\nPara encontrar mates: haz la lista de TODOS tus jaques y, para cada uno, mira si el rey puede escapar, tapar o capturar.', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', arrows: ['h5f7'], marks: ['f7'] },
    ],
    exercises: [
      { kind: 'mate', fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1' },
      { kind: 'mate', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4' },
    ],
    bank: { themes: ['mateIn1'], maxRating: 1000, count: 6 },
  },
  {
    id: 'P1C05', part: 1, num: 5, title: 'El mate del pasillo',
    summary: ['El rey enroscado tras sus peones muere en su última fila.', 'Úsalo cuando el rival no tenga «ventana».', 'Abre una ventana a tu rey (h3, g3) cuando tengas un momento tranquilo.'],
    pages: [
      { text: 'Es el mate más frecuente en las partidas de este nivel: el rey enroscado detrás de sus peones y una torre o dama que entra en la última fila.', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', arrows: ['d1d8'], marks: ['g8'] },
      { text: 'Cómo evitarlo: cuando tengas un momento tranquilo, abre una «ventana» a tu rey moviendo un peón (h3 o g3 con blancas, …h6 o …g6 con negras).\n\nAquí las negras ya jugaron …h6: Td8+ ya no es mate porque el rey escapa a h7.', fen: '6k1/5pp1/7p/8/8/8/5PPP/3R2K1 w - - 0 1', marks: ['h7'] },
    ],
    exercises: [{ kind: 'mate', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1' }],
    bank: { themes: ['backRankMate'], maxRating: 1200, count: 6 },
  },
  {
    id: 'P1C06', part: 1, num: 6, title: 'Lo que vale cada pieza',
    summary: ['Peón 1, caballo 3, alfil 3, torre 5, dama 9.', 'Antes de cambiar, suma lo que ganas y resta lo que pierdes.', 'Si vas ganando material, los cambios te ayudan.'],
    pages: [
      { text: 'Valores para contar rápido:\n\n• Peón: 1\n• Caballo: 3\n• Alfil: 3\n• Torre: 5\n• Dama: 9\n• Rey: no se cambia nunca\n\nAntes de capturar, suma lo que ganas y resta lo que pierdes.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' },
      { text: 'Ejemplos:\n• Alfil por caballo: 3 por 3, cambio igualado.\n• Torre por caballo: das 5 y recibes 3, pierdes 2.\n• Dama por torre: das 9 y recibes 5, pierdes 4.\n\nSi vas ganando material, los cambios te ayudan: cuantas menos piezas, más fácil es ganar.' },
    ],
    exercises: [],
    bank: { themes: ['hangingPiece', 'capturingDefender', 'trappedPiece'], maxRating: 1100, count: 6 },
  },
  {
    id: 'P1C07', part: 1, num: 7, title: 'Mate en 2: jaques que obligan',
    summary: ['La primera jugada suele ser un jaque o una amenaza que deja una sola respuesta.', 'Calcula: mi jugada → todas sus respuestas → mi mate.', 'La escalera con dos torres es el ejemplo más claro.'],
    pages: [
      { text: 'La escalera: una torre corta la séptima fila y la otra da mate en la octava.\n\n1. Ta7 encierra al rey en la última fila; después de …Rg8 llega Tb8 mate.', fen: '7k/8/8/8/8/8/R7/1R4K1 w - - 0 1', demo: ['a2a7', 'h8g8', 'b1b8'] },
      { text: 'En los mates en 2, la primera jugada suele ser un jaque o una amenaza tan fuerte que el rival solo tiene una respuesta.\n\nCalcula así: mi jugada → todas sus respuestas → mi mate para cada una.' },
    ],
    exercises: [{ kind: 'mate2', fen: '7k/8/8/8/8/8/R7/1R4K1 w - - 0 1', prompt: 'Mate en 2: primera jugada' }],
    bank: { themes: ['mateIn2'], maxRating: 1200, count: 6 },
  },
  {
    id: 'P1C08', part: 1, num: 8, title: 'Mate con dama y rey (repaso rápido)',
    summary: ['Caja con la dama a un salto de caballo.', 'Acerca tu rey cuando el rival esté en el borde.', 'Comprueba siempre que no sea ahogado.'],
    pages: [
      { text: 'Con dama y rey contra rey solo se gana si sabes el método:\n\n1. Usa la dama para encerrar al rey en una caja cada vez más pequeña.\n2. Cuando el rey esté en el borde, acerca TU rey.\n3. Da mate con la dama apoyada por el rey.', fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1' },
      { text: '¡Cuidado con el ahogado! Aquí juegan negras, el rey no está en jaque y no tiene ninguna jugada: es tablas.', fen: 'k7/8/1Q6/8/8/8/8/6K1 b - - 0 1', marks: ['a8'] },
    ],
    exercises: [{ kind: 'mate', fen: 'k7/2Q5/1K6/8/8/8/8/8 w - - 0 1', prompt: 'Da mate (¡sin ahogar!)' }],
    game: { fen: '8/8/8/3k4/8/8/8/4K1Q1 w - - 0 1', goal: 'Da mate en 15 jugadas o menos', maxMoves: 15, elo: 3000 },
    bank: { themes: ['mateIn1'], maxRating: 900, count: 4 },
  },
  {
    id: 'P1C09', part: 1, num: 9, title: 'Mate con torre y rey',
    summary: ['La torre corta al rey en una parte del tablero.', 'Tu rey se pone enfrente del rival (oposición) y la torre da jaque.', 'Repite hasta el borde y da mate.'],
    pages: [
      { text: 'Con torre es más lento pero igual de seguro:\n\n1. La torre corta al rey en una parte del tablero.\n2. Tu rey se pone enfrente del rey rival (oposición).\n3. Jaque con la torre: el rey retrocede una fila.\n4. Repite hasta el borde y da mate.', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1' },
      { text: 'Así acaba: reyes enfrentados y jaque de torre en la última fila. Ta8 es mate.', fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1', arrows: ['a1a8'] },
    ],
    exercises: [{ kind: 'mate', fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1' }],
    game: { fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'Da mate en 30 jugadas o menos', maxMoves: 30, elo: 3000 },
    bank: { themes: ['mateIn1', 'backRankMate'], maxRating: 1000, count: 4 },
  },
  {
    id: 'P1C10', part: 1, num: 10, title: 'Ataques dobles',
    summary: ['Una jugada que ataca dos cosas: el rival solo puede salvar una.', 'El caballo es el rey de las horquillas.', 'Busca piezas rivales sin defensa y el rey: ahí están los ataques dobles.'],
    pages: [
      { text: 'La horquilla de caballo: Cc7+ da jaque al rey y ataca la torre de a8 a la vez. El rey se mueve y la torre cae.', fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', arrows: ['b5c7', 'c7e8', 'c7a8'] },
      { text: 'También los peones hacen horquillas: d5 ataca el caballo de c6 y el alfil de e6. Una de las dos piezas se pierde.', fen: '4k3/8/2n1b3/8/3P4/8/8/4K3 w - - 0 1', arrows: ['d4d5'], marks: ['c6', 'e6'] },
      { text: 'Para encontrarlos, mira las piezas del rival que estén sin defender y el rey: si una de tus piezas puede atacar dos de ellas a la vez, tienes un ataque doble.' },
    ],
    exercises: [{ kind: 'move', fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', prompt: 'Haz la horquilla', accept: ['b5c7'] }],
    bank: { themes: ['fork'], maxRating: 1100, count: 6 },
  },
]
