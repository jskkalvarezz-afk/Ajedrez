import type { Chapter } from './types'

// Parte 3: Calcular y planear (1200 → 1600). Generado con scripts de apoyo; los ejemplos y ejercicios marcados como
// «partida real» salen de la base pública de problemas de Lichess (CC0). Todo verificado con Stockfish.

export const PART3: Chapter[] = [
  {
    "id": "P3C01",
    "part": 3,
    "num": 1,
    "title": "Calcular de verdad: candidatas, árbol y visualización",
    "summary": [
      "Primero elige 2 o 3 jugadas candidatas (empezando por jaques, capturas y amenazas).",
      "Calcula cada una hasta una posición tranquila; la mejor respuesta del rival, no la que te gustaría.",
      "Al final de cada línea pregúntate: ¿quién está mejor y por qué?"
    ],
    "pages": [
      {
        "text": "A partir de 1200 ya no basta con ver la jugada: hay que ver qué pasa DESPUÉS. Calcular es imaginar jugadas sin moverlas, con orden.\n\nEl método:\n1. Jugadas candidatas: 2 o 3, empezando por jaques, capturas y amenazas.\n2. Para cada candidata, la mejor respuesta del rival (no la que tú quieres).\n3. Sigue hasta una posición tranquila y evalúa."
      },
      {
        "text": "El ÁRBOL: cada candidata es una rama. No saltes de rama en rama: termina una antes de empezar otra. Si a mitad de cálculo se te ocurre otra idea, apúntala mentalmente y vuelve a ella después.\n\nLa VISUALIZACIÓN se entrena: en cada ejercicio de este capítulo intenta ver la posición final en tu cabeza antes de mover."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1300). Juegan blancas. Es una combinación de tres jugadas: calcula hasta el final antes de mover.\n\nLa solución: 71.Th2+ Rd1 72.Th1+ Rc2 73.Txa1. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/8/8/4K3/7R/4k3/r7 w - - 29 71",
        "demo": [
          "h3h2",
          "e2d1",
          "h2h1",
          "d1c2",
          "h1a1"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1450). Juegan negras. Es una combinación de tres jugadas: calcula hasta el final antes de mover.\n\nLa solución: 35…Df2+ 36.Rh1 Df1+ 37.Txf1 Txf1#. Pulsa «Ver jugada» para verla.",
        "fen": "5rk1/7p/4p1p1/4Q3/8/1r1PR3/2q3PP/4R1K1 b - - 3 35",
        "demo": [
          "c2f2",
          "g1h1",
          "f2f1",
          "e1f1",
          "f8f1"
        ]
      },
      {
        "text": "Pruébalo: calcula y encuentra la mejor jugada.",
        "fen": "2b3k1/4ppbp/p5p1/2Q5/8/1P1PB1Pn/P1P2pqP/2K2R2 w - - 2 27",
        "tryIt": {
          "kind": "move",
          "fen": "2b3k1/4ppbp/p5p1/2Q5/8/1P1PB1Pn/P1P2pqP/2K2R2 w - - 2 27",
          "prompt": "Calcula y encuentra la mejor jugada",
          "accept": [
            "c5c8"
          ],
          "explain": "La línea: 27.Dxc8+ Af8 28.Ah6 Dxf1+ 29.Rb2."
        }
      },
      {
        "text": "Errores típicos al calcular:\n• Olvidar que una pieza ya se ha movido en tu cabeza.\n• Calcular solo las respuestas que te convienen.\n• Parar el cálculo justo antes de un jaque o una captura del rival.\n\nRegla: no pares en una posición con jaques o capturas pendientes."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "5k2/5p2/6p1/3BN2p/7P/4P3/p1R2K1P/r7 b - - 1 52",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "a1f1"
        ],
        "explain": "La línea: 52…Tf1+ 53.Rxf1 a1=D+ 54.Rg2 Dxe5."
      },
      {
        "kind": "move",
        "fen": "1k5r/Np3ppp/r4n2/2ppb3/R7/P4P1B/1PP2P2/1R5K w - - 3 23",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "a4a6"
        ],
        "explain": "La línea: 23.Txa6 bxa6 24.Cc6+ Rc7 25.Cxe5."
      },
      {
        "kind": "move",
        "fen": "5r1k/2p3p1/p6p/2pPR3/2P2q1N/1P1Q4/P4PPP/6K1 b - - 0 29",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "f4f2"
        ],
        "explain": "La línea: 29…Dxf2+ 30.Rh1 Df1+ 31.Dxf1 Txf1#."
      },
      {
        "kind": "move",
        "fen": "2r1k1nr/1p1b1ppp/p3p3/3p4/5B2/P1q5/P2Q1PPP/R3KB1R w KQk - 0 14",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "d2c3"
        ],
        "explain": "La línea: 14.Dxc3 Txc3 15.Ae5 Tc8 16.Axg7."
      },
      {
        "kind": "move",
        "fen": "r3k2r/1b1n3p/p2q2pb/1PpN1p2/8/1B1Qp1P1/PP5P/1K1R3R w kq - 1 22",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "d5f6"
        ],
        "explain": "La línea: 22.Cf6+ Dxf6 23.Dxd7+ Rf8 24.Dxb7."
      },
      {
        "kind": "move",
        "fen": "2kr1bR1/pp6/2p1p3/4p3/4P3/4PQ2/PPP5/R1KNq3 b - - 5 21",
        "prompt": "Calcula y encuentra la mejor jugada",
        "accept": [
          "e1d2"
        ],
        "explain": "La línea: 21…Dd2+ 22.Rb1 Dxd1+ 23.Dxd1 Txd1#."
      }
    ],
    "bank": {
      "themes": [
        "long"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C02",
    "part": 3,
    "num": 2,
    "title": "Combinaciones de 3 a 5 jugadas",
    "summary": [
      "Una combinación es una serie forzada, normalmente con un sacrificio, que gana algo.",
      "Las combinaciones mezclan los temas que ya conoces: atracción, desviación, horquilla, mate.",
      "Si todas tus jugadas son jaques o capturas, el rival no tiene tiempo de defenderse."
    ],
    "pages": [
      {
        "text": "Una COMBINACIÓN es una serie de jugadas forzadas (casi siempre con un sacrificio) que termina ganando material o dando mate.\n\nLa clave es que cada jugada obligue: jaques, capturas que hay que recapturar, amenazas de mate. Así el rival no tiene tiempo de hacer lo que quiere."
      },
      {
        "text": "Cómo encontrarlas: busca los temas que conoces. ¿Hay una pieza sobrecargada? ¿Un rey con pocas casillas? ¿Dos piezas en la misma línea? Si los ves, pregúntate qué sacrificio los pone en marcha."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1300). Juegan blancas. Empieza con un sacrificio y mira qué temas aparecen.\n\nLa solución: 26.Df7+ Rh8 27.Df8+ Txf8 28.Txf8#. Pulsa «Ver jugada» para verla.",
        "fen": "4r1k1/2p3pp/p7/6q1/1P5b/P1Pp1Q1P/3Pr3/2R2R1K w - - 4 26",
        "demo": [
          "f3f7",
          "g8h8",
          "f7f8",
          "e8f8",
          "f1f8"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1500). Juegan blancas. Empieza con un sacrificio y mira qué temas aparecen.\n\nLa solución: 34.Dxf7+ Rh8 35.Df8+ Axf8 36.Txf8#. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/2Q2ppp/8/ppb5/4r3/1P4P1/P2rq2P/1R3R1K w - - 10 34",
        "demo": [
          "c7f7",
          "g8h8",
          "f7f8",
          "c5f8",
          "f1f8"
        ]
      },
      {
        "text": "Pruébalo: encuentra la combinación.",
        "fen": "4r1k1/p4ppp/Q1p5/8/8/1P3P2/PBq3PP/2R4K b - - 2 26",
        "tryIt": {
          "kind": "move",
          "fen": "4r1k1/p4ppp/Q1p5/8/8/1P3P2/PBq3PP/2R4K b - - 2 26",
          "prompt": "Encuentra la combinación",
          "accept": [
            "c2c1"
          ],
          "explain": "La línea: 26…Dxc1+ 27.Axc1 Te1+ 28.Df1 Txf1#."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "6k1/3r1p1p/1r3Qp1/q7/2B4P/1P3P2/P5P1/2R3K1 w - - 1 29",
        "prompt": "Encuentra la combinación",
        "accept": [
          "c4f7"
        ],
        "explain": "La línea: 29.Axf7+ Txf7 30.Tc8+ Tf8 31.Txf8#."
      },
      {
        "kind": "move",
        "fen": "4r1k1/5p2/1B2rb2/P5p1/1Pqp2Qp/8/5PPP/1RR3K1 b - - 1 26",
        "prompt": "Encuentra la combinación",
        "accept": [
          "c4c1"
        ],
        "explain": "La línea: 26…Dxc1+ 27.Txc1 Te1+ 28.Txe1 Txe1#."
      },
      {
        "kind": "move",
        "fen": "4r1k1/p2Q2pp/8/1p1p4/2pK4/8/qP2r2P/5R2 w - - 2 35",
        "prompt": "Encuentra la combinación",
        "accept": [
          "d7f7"
        ],
        "explain": "La línea: 35.Df7+ Rh8 36.Df8+ Txf8 37.Txf8#."
      },
      {
        "kind": "move",
        "fen": "8/p4p1k/1pq3pp/3np3/4N3/P1PQ3P/1P3PP1/6K1 w - - 0 29",
        "prompt": "Encuentra la combinación",
        "accept": [
          "d3d5"
        ],
        "explain": "La línea: 29.Dxd5 Dxd5 30.Cf6+ Rg7 31.Cxd5."
      },
      {
        "kind": "move",
        "fen": "r5rk/1b6/1pq1pN1B/p1p2p2/3p4/1P1P2QP/1PP3P1/4R1K1 w - - 0 28",
        "prompt": "Encuentra la combinación",
        "accept": [
          "h6g7"
        ],
        "explain": "La línea: 28.Ag7+ Txg7 29.Dh4+ Th7 30.Dxh7#."
      },
      {
        "kind": "move",
        "fen": "6k1/p4ppp/2n5/8/2q1r3/6B1/P1P3PP/1Q1R2K1 w - - 0 27",
        "prompt": "Encuentra la combinación",
        "accept": [
          "b1b8"
        ],
        "explain": "La línea: 27.Db8+ Cxb8 28.Td8+ Te8 29.Txe8#."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "mateIn3",
        "long"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C03",
    "part": 3,
    "num": 3,
    "title": "Ataque al enroque I: el sacrificio en h7 y otros clásicos",
    "summary": [
      "El sacrificio del alfil en h7 (h2) funciona con caballo que llega a g5 y dama que llega a h5.",
      "Antes de sacrificar, mira las defensas: ¿puede el rival tapar con …f5 o un caballo en f6?",
      "Un rey sin peones delante es un rey en peligro: acerca piezas, no peones."
    ],
    "pages": [
      {
        "text": "El SACRIFICIO CLÁSICO: Axh7+ (o …Axh2+ con negras). Tras Rxh7, llegan Cg5+ y Dh5 y el rey queda expuesto. Es uno de los sacrificios más famosos del ajedrez.\n\nIngredientes: alfil apuntando a h7, caballo que puede llegar a g5, dama que puede llegar a h5, y ningún caballo rival en f6 que defienda h7."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1300). Juegan blancas. Busca el sacrificio en h7 o h2.\n\nLa solución: 25.Txh7+ Rxh7 26.Dh5#. Pulsa «Ver jugada» para verla.",
        "fen": "3r1r1k/3q2pp/p2p4/1p1Bbp2/1P2P2R/P2P3P/6P1/1R1Q2K1 w - - 0 25",
        "demo": [
          "h4h7",
          "h8h7",
          "d1h5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1350). Juegan negras. Sacrifica y ataca.\n\nLa solución: 15…Txh2+ 16.Rxh2 Dh8+ 17.Ah3 Dxh3#. Pulsa «Ver jugada» para verla.",
        "fen": "r1bq3r/ppp1npk1/6p1/3Pp3/4P3/2NQb1P1/PPP1N1BP/R4R1K b - - 6 15",
        "demo": [
          "h8h2",
          "h1h2",
          "d8h8",
          "g2h3",
          "h8h3"
        ]
      },
      {
        "text": "Pruébalo: mate con ataque al enroque.",
        "fen": "2r2rk1/1pq2pBp/4p1p1/2Pp2n1/pP4n1/P3PN2/4BPPP/1RQ2RK1 b - - 0 19",
        "tryIt": {
          "kind": "mate2",
          "fen": "2r2rk1/1pq2pBp/4p1p1/2Pp2n1/pP4n1/P3PN2/4BPPP/1RQ2RK1 b - - 0 19",
          "explain": "La línea: 19…Cxf3+ 20.gxf3 Dxh2#."
        }
      },
      {
        "text": "Antes de sacrificar, revisa las defensas: …f5 cortando la dama, …Rg6 escapando, un caballo que vuelve a f6. Si el rey escapa y no hay continuación, has regalado una pieza."
      }
    ],
    "exercises": [
      {
        "kind": "mate2",
        "fen": "3r2rk/1pp2p1p/pbb2Pn1/2qNpR1Q/2P1B3/6P1/PP5P/R6K w - - 6 25",
        "explain": "La línea: 25.Dxh7+ Rxh7 26.Th5#."
      },
      {
        "kind": "mate2",
        "fen": "6kr/ppNnqp2/1b2p1p1/3pP3/5P2/2B5/PP4PP/2RQ1R1K b - - 0 25",
        "explain": "La línea: 25…Txh2+ 26.Rxh2 Dh4#."
      },
      {
        "kind": "mate2",
        "fen": "r5rk/pp1b1p1p/2p2PpQ/6R1/4PR2/3B2K1/3q2PP/8 w - - 2 29",
        "explain": "La línea: 29.Dxh7+ Rxh7 30.Th4#."
      },
      {
        "kind": "mate2",
        "fen": "8/pp4pk/2p1R1qp/2Pp4/1P1P3Q/5p1P/P4Pr1/4R2K b - - 1 33",
        "explain": "La línea: 33…Th2+ 34.Rxh2 Dg2#."
      },
      {
        "kind": "mate2",
        "fen": "6rk/pb1n1p1p/1p1pq1pQ/2p2N2/4PP2/6R1/P1P4P/4R1K1 w - - 5 28",
        "explain": "La línea: 28.Dxh7+ Rxh7 29.Th3#."
      }
    ],
    "bank": {
      "themes": [
        "kingsideAttack",
        "sacrifice"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C04",
    "part": 3,
    "num": 4,
    "title": "Enroques opuestos: la avalancha de peones",
    "summary": [
      "Con enroques a lados distintos, gana quien ataca primero.",
      "Lanza los peones contra el rey rival: tu rey no está detrás de ellos.",
      "Abre columnas para tus torres; un tiempo perdido puede costar la partida."
    ],
    "pages": [
      {
        "text": "Cuando un rey enroca corto y el otro largo, la partida se convierte en una carrera: cada uno lanza sus peones contra el rey rival.\n\nAhora sí se pueden avanzar los peones del flanco donde está el rey enemigo, porque tu rey no está detrás de ellos."
      },
      {
        "text": "Reglas de la carrera:\n• Cada tiempo cuenta: no hagas jugadas defensivas si no son imprescindibles.\n• Abre columnas: el peón que avanza se ofrece para abrir líneas a tus torres.\n• Un sacrificio para abrir el enroque rival suele valer la pena."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1250). Juegan blancas. Abre líneas hacia el rey rival.\n\nLa solución: 16.Dd8+ Ce8 17.Dxe8#. Pulsa «Ver jugada» para verla.",
        "fen": "rn4kr/p3Qppp/1p3nq1/4b3/2B3b1/8/PPP2PPP/RNB3K1 w - - 0 16",
        "demo": [
          "e7d8",
          "f6e8",
          "d8e8"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1450). Juegan blancas. Abre líneas hacia el rey rival.\n\nLa solución: 30.Dxd8#. Pulsa «Ver jugada» para verla.",
        "fen": "1k1bQ3/pp4r1/7p/2p1n3/5ppP/2P2q2/PP3P2/5RK1 w - - 0 30",
        "demo": [
          "e8d8"
        ]
      },
      {
        "text": "Pruébalo: ataca al rey.",
        "fen": "5rk1/1b1nbppp/p3pn2/q5B1/PpB5/1Q2PN2/1P3PPP/2RR2K1 b - - 0 19",
        "tryIt": {
          "kind": "move",
          "fen": "5rk1/1b1nbppp/p3pn2/q5B1/PpB5/1Q2PN2/1P3PPP/2RR2K1 b - - 0 19",
          "prompt": "Ataca al rey",
          "accept": [
            "b7f3"
          ],
          "explain": "La línea: 19…Axf3 20.gxf3 Dxg5+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "mate2",
        "fen": "3r2k1/1B2nppp/p3pq2/1pP1N3/4Q3/2P3P1/PP1r1P1P/R3R1K1 b - - 2 20",
        "explain": "La línea: 20…Dxf2+ 21.Rh1 Dxh2#."
      },
      {
        "kind": "move",
        "fen": "r4rk1/pp3Npp/2p5/5p2/3Ppq2/1QP5/PP4P1/R5K1 w - - 2 21",
        "prompt": "Ataca al rey",
        "accept": [
          "f7h6"
        ],
        "explain": "La línea: 21.Ch6+ Rh8 22.Dg8+ Txg8 23.Cf7#."
      },
      {
        "kind": "move",
        "fen": "r3kb2/1pp2qp1/p2p1nNp/4P3/P2P4/1P3P1b/2P4P/RNBQR1K1 b q - 0 15",
        "prompt": "Ataca al rey",
        "accept": [
          "f7g6"
        ],
        "explain": "La línea: 15…Dxg6+ 16.Rf2 Dg2+ 17.Re3 Cd5+."
      },
      {
        "kind": "move",
        "fen": "b4rk1/2q1bpp1/4p2p/2p1N3/p4PN1/PrPP2QP/6P1/4RRK1 w - - 1 30",
        "prompt": "Ataca al rey",
        "accept": [
          "g4h6"
        ],
        "explain": "La línea: 30.Cxh6+ Rh7 31.Chxf7."
      },
      {
        "kind": "mate2",
        "fen": "r1b2k1r/ppp3pp/1b3q2/3PQ3/2B1R3/8/PP3PPP/R1B3K1 b - - 0 15",
        "explain": "La línea: 15…Dxf2+ 16.Rh1 Dg1#."
      },
      {
        "kind": "mate2",
        "fen": "r1bq1r1k/p5pp/1pp5/4bp2/2Bp4/1PP3P1/P3QPP1/R3K2R w KQ - 0 19",
        "explain": "La línea: 19.Txh7+ Rxh7 20.Dh5#."
      }
    ],
    "bank": {
      "themes": [
        "kingsideAttack",
        "queensideAttack",
        "exposedKing"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C05",
    "part": 3,
    "num": 5,
    "title": "Estructuras de peones I: aislado, doblado y retrasado",
    "summary": [
      "Peón aislado: sin peones al lado; débil en el final, activo en el medio juego.",
      "Peones doblados: dos en la misma columna; son lentos, pero abren columnas.",
      "Peón retrasado: no puede avanzar sin perderse y deja una casilla débil delante."
    ],
    "pages": [
      {
        "text": "Los peones son el esqueleto de la posición: se mueven despacio y no vuelven atrás. Por eso sus debilidades duran toda la partida.\n\nPEÓN AISLADO: no tiene peones propios en las columnas de al lado. Nadie lo puede defender con un peón. Aquí el peón negro de d5 está aislado.",
        "fen": "r1bq1rk1/pp3ppp/2n2n2/2bp4/8/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
        "marks": [
          "d5"
        ]
      },
      {
        "text": "El peón aislado tiene una ventaja: da espacio y casillas (e4, c4) a las piezas. En el medio juego da ataque; en el final es una debilidad. Regla: quien tiene el aislado busca el ataque; quien juega contra él cambia piezas y bloquea la casilla de delante (d4 aquí).",
        "fen": "r1bq1rk1/pp3ppp/2n2n2/2bp4/8/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
        "marks": [
          "d4"
        ]
      },
      {
        "text": "PEONES DOBLADOS: dos peones en la misma columna. Aquí las negras tienen peones doblados en c7 y c6 tras la Variante del Cambio de la Española. A cambio tienen los dos alfiles. En el final, la mayoría de 4 contra 3 de las blancas en el flanco de rey puede crear un peón pasado; la de las negras, no.",
        "fen": "r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
        "marks": [
          "c7",
          "c6"
        ]
      },
      {
        "text": "PEÓN RETRASADO: se ha quedado atrás y no puede avanzar sin que lo capturen. Aquí el peón negro de d6 está retrasado en la columna d semiabierta, y delante tiene un agujero en d5 que las blancas querrán ocupar con un caballo.",
        "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b KQkq - 1 7",
        "marks": [
          "d6",
          "d5"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp3ppp/2n2n2/2bp4/8/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
        "question": "¿Qué peón negro está aislado?",
        "options": [
          "d5",
          "b7",
          "f7"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp3ppp/2n2n2/2bp4/8/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 10",
        "question": "Contra un peón aislado, ¿qué te conviene?",
        "options": [
          "Cambiar piezas y bloquear la casilla de delante",
          "Atacar al rey con todo",
          "Avanzar tus peones del flanco de rey"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b KQkq - 1 7",
        "question": "¿Qué casilla es la debilidad principal de las negras?",
        "options": [
          "d5",
          "h5",
          "a5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
        "question": "¿Qué tienen las negras a cambio de los peones doblados?",
        "options": [
          "La pareja de alfiles",
          "Un peón de más",
          "Nada"
        ],
        "correct": 0
      },
      {
        "kind": "move",
        "fen": "8/4P3/6k1/2K5/8/p7/8/8 b - - 0 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g6f7"
        ],
        "explain": "La línea: 56…Rf7 57.Rc4 a2 58.e8=D+ Rxe8."
      },
      {
        "kind": "move",
        "fen": "8/p5pp/8/7k/1K3P2/6P1/P6P/8 b - - 0 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5g4"
        ],
        "explain": "La línea: 38…Rg4 39.Rc5 Rh3 40.g4 Rxg4."
      },
      {
        "kind": "move",
        "fen": "8/8/1p6/1Pp1kpp1/2P5/3K1P1P/8/8 b - - 1 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5f4"
        ],
        "explain": "La línea: 40…Rf4 41.Re2 Rg3."
      },
      {
        "kind": "move",
        "fen": "8/8/8/5p2/4P3/3K2k1/8/8 b - - 0 59",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5f4"
        ],
        "explain": "La línea: 59…f4 60.Re2 Rg2 61.e5 f3+."
      }
    ],
    "bank": {
      "themes": [
        "pawnEndgame",
        "endgame"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C06",
    "part": 3,
    "num": 6,
    "title": "Piezas buenas y malas",
    "summary": [
      "Alfil malo: sus propios peones están en casillas de su color y le tapan.",
      "Un caballo en una casilla fuerte (que ningún peón puede atacar) vale como una torre.",
      "Mejora siempre tu peor pieza."
    ],
    "pages": [
      {
        "text": "Las piezas valen según lo que hacen, no según la tabla de valores.\n\nALFIL MALO: si tus peones están en casillas del mismo color que tu alfil, este se queda encerrado. En la Francesa, el alfil de c8 de las negras está detrás de los peones de e6 y d5: es el alfil malo.",
        "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5",
        "marks": [
          "c8",
          "e6",
          "d5"
        ]
      },
      {
        "text": "CASILLA FUERTE (puesto avanzado): una casilla en campo rival que ningún peón enemigo puede atacar. Un caballo instalado ahí es una pieza monstruosa.\n\nEn esta Siciliana, d5 es una casilla fuerte para las blancas: ningún peón negro puede ya echar a un caballo de ahí.",
        "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b KQkq - 1 7",
        "marks": [
          "d5"
        ],
        "arrows": [
          "c3d5"
        ]
      },
      {
        "text": "La regla de oro de las posiciones tranquilas: ¿cuál es tu PEOR pieza? Mejórala. Un alfil encerrado, un caballo en el borde, una torre sin columna. Muchas partidas de maestros se ganan solo con esto.\n\nY lo contrario: una pieza tan mala que se queda sin casillas puede quedar ATRAPADA. En los ejercicios, atrapa piezas rivales."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5",
        "question": "¿Cuál es el alfil malo de las negras?",
        "options": [
          "El de c8",
          "El de f8"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/4P3/1NN5/PPP1BPPP/R1BQK2R b KQkq - 1 7",
        "question": "¿Dónde quieren las blancas poner un caballo?",
        "options": [
          "En d5",
          "En a4",
          "En h5"
        ],
        "correct": 0
      },
      {
        "kind": "move",
        "fen": "5bk1/5pp1/2N1p2p/8/1p6/2p1P1P1/5P1P/2B2K2 b - - 1 33",
        "prompt": "Atrapa la pieza",
        "accept": [
          "b4b3"
        ],
        "explain": "La línea: 33…b3 34.Cd4 b2 35.Axb2 cxb2."
      },
      {
        "kind": "move",
        "fen": "3r2k1/ppp3pp/8/5pb1/2b2N2/2P3P1/qBB1rK1P/R1Q4R w - - 4 24",
        "prompt": "Atrapa la pieza",
        "accept": [
          "f4e2"
        ],
        "explain": "La línea: 24.Cxe2 Axc1 25.Txa2."
      },
      {
        "kind": "move",
        "fen": "2bq1rk1/Q3bppp/1p1p1n2/2r1p3/4P3/2NB3P/PPPB1PP1/R4RK1 b - - 9 17",
        "prompt": "Atrapa la pieza",
        "accept": [
          "c5a5"
        ],
        "explain": "La línea: 17…Ta5 18.Db8 Cd7 19.Dxc8 Dxc8."
      },
      {
        "kind": "move",
        "fen": "r5k1/p4pp1/1rpQ1b1p/8/7P/2P1qN2/PP1R2P1/2KR4 w - - 3 21",
        "prompt": "Atrapa la pieza",
        "accept": [
          "d1e1"
        ],
        "explain": "La línea: 21.Te1 Dxe1+ 22.Cxe1."
      },
      {
        "kind": "move",
        "fen": "2kr3r/ppp1bpQ1/2p1q3/4P2p/6b1/2NPB3/PPP2PP1/R3KB1R b KQ - 0 15",
        "prompt": "Atrapa la pieza",
        "accept": [
          "d8g8"
        ],
        "explain": "La línea: 15…Tdg8 16.Dxh8 Txh8."
      },
      {
        "kind": "move",
        "fen": "r2q1rk1/1ppb2p1/p3p3/5p1Q/2NP1P1b/P1N1PR2/1P4PP/R5K1 b - - 1 16",
        "prompt": "Atrapa la pieza",
        "accept": [
          "d7e8"
        ],
        "explain": "La línea: 16…Ae8 17.Dxh4 Dxh4."
      }
    ],
    "bank": {
      "themes": [
        "trappedPiece"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C07",
    "part": 3,
    "num": 7,
    "title": "Columnas abiertas y la séptima fila",
    "summary": [
      "Las torres quieren columnas abiertas: ponlas ahí antes que el rival.",
      "Una torre en la séptima ataca peones y encierra al rey.",
      "Dos torres en la séptima suelen ganar la partida."
    ],
    "pages": [
      {
        "text": "Las torres son las piezas que más tardan en entrar en juego. Necesitan COLUMNAS ABIERTAS (sin peones) o semiabiertas (sin peones propios).\n\nPlan sencillo: busca la columna que se va a abrir y pon ahí tu torre primero. Si hay una sola columna abierta, quien la controle con dos torres manda."
      },
      {
        "text": "La SÉPTIMA FILA (la segunda para las negras): una torre ahí ataca los peones que no se han movido y encierra al rey en la última fila. Dos torres en la séptima («los cerdos en la séptima») suelen dar mate o ganar todo."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1300). Juegan blancas. Las torres mandan en columnas abiertas y en la séptima fila.\n\nLa solución: 22.Ad5+ Rh8 23.Tf8#. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/1pp3pp/2n5/8/r1P1B1rq/4P1b1/P2NQ3/R4RK1 w - - 0 22",
        "demo": [
          "e4d5",
          "g8h8",
          "f1f8"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1450). Juegan blancas. Las torres mandan en columnas abiertas y en la séptima fila.\n\nLa solución: 32.De8+ Txe8 33.Txe8+ Tf8 34.Tfxf8#. Pulsa «Ver jugada» para verla.",
        "fen": "r6k/pp3rpp/4Q1p1/7n/8/8/Pq5P/4RR1K w - - 0 32",
        "demo": [
          "e6e8",
          "a8e8",
          "e1e8",
          "f7f8",
          "f1f8"
        ]
      },
      {
        "text": "Pruébalo: usa tus torres.",
        "fen": "r6k/Qb2qppp/4p3/8/2RPn3/4P3/4BPPP/6K1 w - - 4 28",
        "tryIt": {
          "kind": "move",
          "fen": "r6k/Qb2qppp/4p3/8/2RPn3/4P3/4BPPP/6K1 w - - 4 28",
          "prompt": "Usa tus torres",
          "accept": [
            "a7a8"
          ],
          "explain": "La línea: 28.Dxa8+ Axa8 29.Tc8+ Dd8 30.Txd8#."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/R7/4kp2/P5p1/r7/2K2R2/8 b - - 5 48",
        "prompt": "Usa tus torres",
        "accept": [
          "a3a2"
        ],
        "explain": "La línea: 48…Ta2+ 49.Rb3 Txf2."
      },
      {
        "kind": "move",
        "fen": "3r1r1k/1p2R2p/p1p2p2/3q1p2/7Q/8/PPP2PPP/2K1R3 b - - 3 23",
        "prompt": "Usa tus torres",
        "accept": [
          "d5d2"
        ],
        "explain": "La línea: 23…Dd2+ 24.Rb1 Dd1+ 25.Txd1 Txd1#."
      },
      {
        "kind": "move",
        "fen": "1r3bk1/3Q2pp/7q/pp1Pp3/8/P6P/1P4PK/5R2 w - - 1 30",
        "prompt": "Usa tus torres",
        "accept": [
          "d7f7"
        ],
        "explain": "La línea: 30.Df7+ Rh8 31.Dxf8+ Txf8 32.Txf8#."
      },
      {
        "kind": "move",
        "fen": "4r2k/4rQpp/p5n1/8/8/4R3/P2q2PP/4R2K w - - 0 32",
        "prompt": "Usa tus torres",
        "accept": [
          "f7e8"
        ],
        "explain": "La línea: 32.Dxe8+ Txe8 33.Txe8+ Cf8 34.Txf8#."
      },
      {
        "kind": "move",
        "fen": "3r1rk1/5pp1/2Q4p/pp6/8/P1N2N2/1Pq2PPP/1R4K1 b - - 0 27",
        "prompt": "Usa tus torres",
        "accept": [
          "c2b1"
        ],
        "explain": "La línea: 27…Dxb1+ 28.Cxb1 Td1+ 29.Ce1 Txe1#."
      },
      {
        "kind": "mate2",
        "fen": "4r3/4Pk1K/7R/8/1P6/P6r/8/4R3 b - - 1 51",
        "explain": "La línea: 51…Th8+ 52.Rxh8 Txh6#."
      }
    ],
    "bank": {
      "themes": [
        "rookEndgame",
        "backRankMate"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C08",
    "part": 3,
    "num": 8,
    "title": "Cuándo cambiar piezas y cuándo no",
    "summary": [
      "Con ventaja de material, cambia piezas (no peones).",
      "Si te atacan, cambia las piezas que atacan; si atacas, no cambies tus atacantes.",
      "Cambia tus piezas malas por las buenas del rival."
    ],
    "pages": [
      {
        "text": "Cada cambio cambia la partida. Antes de cambiar, pregúntate a quién le conviene.\n\n1. CON VENTAJA DE MATERIAL: cambia piezas. Una torre de más con todo el tablero lleno puede no bastar; una torre de más en un final gana sola. Pero no cambies peones: los necesitas para coronar."
      },
      {
        "text": "2. ATAQUE Y DEFENSA: si te están atacando, cambia las piezas que atacan (sobre todo la dama). Si eres tú quien ataca, evita los cambios: cada pieza cuenta.\n\n3. PIEZAS BUENAS Y MALAS: cambia tu pieza mala por la buena del rival. Tu alfil malo por su caballo en casilla fuerte es un gran negocio."
      },
      {
        "text": "4. ESPACIO: quien tiene poco espacio quiere cambiar piezas (hay menos piezas para pocas casillas). Quien tiene mucho espacio las conserva.\n\n5. FINALES: antes de cambiar la última pieza, cuenta el final de peones que queda. Lo aprendiste en la Parte 2: el rey activo y la oposición deciden."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "Tienes una torre de más en el medio juego. ¿Qué te conviene?",
        "options": [
          "Cambiar piezas",
          "Cambiar peones",
          "Evitar cualquier cambio"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "El rival te ataca con la dama y dos piezas. ¿Qué buscas?",
        "options": [
          "Cambiar damas",
          "Avanzar los peones de tu enroque",
          "Atacar en el otro flanco ignorando el ataque"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Tienes poco espacio y tus piezas se estorban. ¿Qué buscas?",
        "options": [
          "Cambios de piezas",
          "Más peones en el centro",
          "Mantener todas las piezas"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Tu alfil es malo y el rival tiene un caballo en una casilla fuerte. ¿Qué cambio te interesa?",
        "options": [
          "Tu alfil malo por su caballo",
          "Tu caballo por su alfil",
          "Las damas"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Antes de cambiar la última pieza y entrar en un final de peones, ¿qué haces?",
        "options": [
          "Calculo el final de peones: rey activo, oposición, peones pasados",
          "Cambio sin mirar: los finales de peones son tablas",
          "Evito siempre los finales de peones"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "endgame",
        "advantage"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C09",
    "part": 3,
    "num": 9,
    "title": "Finales de peones: oposición, triangulación y peón pasado alejado",
    "summary": [
      "El rey es una pieza de ataque en el final: llévalo al centro y adelante.",
      "Peón pasado alejado: desvía al rey rival y tu rey come en el otro flanco.",
      "Triangulación: pierdes un tiempo con el rey para que mueva el rival y ceda el paso."
    ],
    "pages": [
      {
        "text": "En los finales de peones cada tiempo decide. Tres ideas que todo jugador de 1600 conoce:\n\n1. EL REY ACTIVO: en el final, el rey es una pieza fuerte. Llévalo hacia los peones rivales."
      },
      {
        "text": "Aquí el rey blanco ataca el peón de b6. Solo una jugada gana: Rc6!, que ataca el peón y además queda delante de él. Pruébalo.",
        "fen": "8/8/1p6/1P1K4/8/k7/8/8 w - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/1p6/1P1K4/8/k7/8/8 w - - 0 1",
          "prompt": "Gana el peón",
          "accept": [
            "d5c6"
          ],
          "explain": "Rc6 gana el peón de b6 y después el de b5 corona."
        }
      },
      {
        "text": "2. PEÓN PASADO ALEJADO: un peón pasado lejos de los demás obliga al rey rival a ir a pararlo. Mientras tanto, tu rey se come los peones del otro flanco.\n\n3. TRIANGULACIÓN: a veces la posición sería ganadora si moviera el rival. Entonces das un rodeo de tres jugadas con el rey (un triángulo) mientras el rey rival solo puede ir y volver: así le pasas el turno."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/1p6/1P1K4/8/k7/8/8 w - - 0 1",
        "prompt": "Gana el peón",
        "accept": [
          "d5c6"
        ]
      },
      {
        "kind": "move",
        "fen": "8/3k3p/4p1p1/4K1P1/5P2/8/8/8 w - - 5 52",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5f6"
        ],
        "explain": "La línea: 52.Rf6 Rd6 53.Rg7 e5 54.fxe5+."
      },
      {
        "kind": "move",
        "fen": "8/8/1p5p/2k3p1/p1P3P1/P2K3P/8/8 w - - 2 41",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3c3"
        ],
        "explain": "La línea: 41.Rc3 b5 42.cxb5."
      },
      {
        "kind": "move",
        "fen": "8/2k5/2p1p1p1/p3Pp1p/3K1P1P/1P4P1/8/8 w - - 0 45",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d4c5"
        ],
        "explain": "La línea: 45.Rc5 Rb7 46.Rd6."
      },
      {
        "kind": "move",
        "fen": "8/p7/2P1k1pp/5p2/3K2PP/8/P7/8 b - - 0 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5g4"
        ],
        "explain": "La línea: 35…fxg4 36.c7 Rd7."
      },
      {
        "kind": "move",
        "fen": "8/4k3/8/3P4/p3p1K1/8/P7/8 b - - 0 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e7d6"
        ],
        "explain": "La línea: 47…Rd6 48.Rf4 Rxd5."
      },
      {
        "kind": "move",
        "fen": "8/1pk5/p7/P1P5/2K5/8/8/8 b - - 4 80",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c7c6"
        ],
        "explain": "La línea: 80…Rc6 81.Rb4 Rd5 82.c6 bxc6."
      }
    ],
    "bank": {
      "themes": [
        "pawnEndgame",
        "zugzwang"
      ],
      "maxRating": 1700,
      "count": 6
    }
  },
  {
    "id": "P3C10",
    "part": 3,
    "num": 10,
    "title": "Finales de torre I: Lucena y Philidor",
    "summary": [
      "Lucena (para ganar): construye el puente con la torre en la cuarta fila.",
      "Philidor (para hacer tablas): torre en tu tercera fila hasta que el peón avance; luego jaques desde atrás.",
      "Más de la mitad de los finales son de torres: estas dos posiciones son obligatorias."
    ],
    "pages": [
      {
        "text": "Los finales de torres son los más frecuentes. Dos posiciones hay que saberlas de memoria.\n\nPOSICIÓN DE LUCENA: el peón en séptima, tu rey delante, el rey rival cortado. Para ganar hay que proteger al rey de los jaques: se hace un PUENTE con la torre."
      },
      {
        "text": "La técnica: Td1+ para alejar el rey negro, Td4! (la torre en la cuarta fila), y el rey sale. Cuando lleguen los jaques, la torre se interpone en b4. Pulsa «Ver jugada».",
        "fen": "1K6/1P1k4/8/8/8/8/r7/5R2 w - - 0 1",
        "demo": [
          "f1d1",
          "d7e7",
          "d1d4",
          "a2a1",
          "b8c7",
          "a1c1",
          "c7b6",
          "c1b1",
          "b6c6",
          "b1c1",
          "c6b5",
          "c1b1",
          "d4b4"
        ],
        "arrows": [
          "f1d1",
          "d1d4"
        ]
      },
      {
        "text": "POSICIÓN DE PHILIDOR: para defenderse. Con el peón rival en la quinta fila, pon la torre en tu tercera fila (la sexta, si juegas con negras): el rey blanco no puede avanzar. Cuando el peón avance a la sexta, la torre se va atrás y da jaques desde lejos.\n\nPruébalo con negras.",
        "fen": "4k3/R7/4K3/4P3/8/8/8/1r6 b - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "4k3/R7/4K3/4P3/8/8/8/1r6 b - - 0 1",
          "prompt": "Defiéndete al estilo Philidor",
          "accept": [
            "b1b6",
            "e8f8"
          ],
          "explain": "Tb6 es la defensa de Philidor: la torre corta al rey en la sexta."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "4k3/R7/4K3/4P3/8/8/8/1r6 b - - 0 1",
        "prompt": "Defiéndete",
        "accept": [
          "b1b6",
          "e8f8"
        ]
      },
      {
        "kind": "move",
        "fen": "8/5k2/8/2P2K2/1P6/2r5/6p1/3R4 b - - 1 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3f3"
        ],
        "explain": "La línea: 56…Tf3+ 57.Re5 Tf1."
      },
      {
        "kind": "mate2",
        "fen": "8/1p6/p1ppk3/P3p3/2PPKpP1/7r/1P2R3/6R1 b - - 0 38",
        "explain": "La línea: 38…d5+ 39.cxd5+ cxd5#."
      },
      {
        "kind": "mate2",
        "fen": "8/7r/p5R1/k7/2K5/P7/1P4p1/8 w - - 0 51",
        "explain": "La línea: 51.b4+ Ra4 52.Txa6#."
      },
      {
        "kind": "move",
        "fen": "8/r3R3/8/8/8/8/1K1p4/3k4 w - - 0 51",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e7a7"
        ],
        "explain": "La línea: 51.Txa7 Re1 52.Te7+."
      },
      {
        "kind": "move",
        "fen": "8/1R3p2/4pk2/3p1p1p/3P4/5KPr/8/8 w - - 0 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3g2"
        ],
        "explain": "La línea: 40.Rg2 Txg3+ 41.Rxg3."
      }
    ],
    "bank": {
      "themes": [
        "rookEndgame"
      ],
      "maxRating": 1700,
      "count": 6
    },
    "game": {
      "fen": "1K6/1P1k4/8/8/8/8/r7/5R2 w - - 0 1",
      "goal": "Gana la posición de Lucena (en 40 jugadas o menos)",
      "maxMoves": 40,
      "elo": 3000,
      "win": true
    }
  },
  {
    "id": "P3C11",
    "part": 3,
    "num": 11,
    "title": "Finales de piezas menores: alfil equivocado y caballo contra peón",
    "summary": [
      "Alfil y peón de torre: si el alfil no controla la casilla de coronar, son tablas.",
      "El caballo es lento: le cuesta parar peones pasados lejanos, sobre todo los de torre.",
      "En finales con alfil, pon tus peones en casillas del color contrario al de tu alfil."
    ],
    "pages": [
      {
        "text": "ALFIL EQUIVOCADO: rey, alfil y peón de torre contra rey. Si la casilla de coronación (h8) es de color distinto al del alfil y el rey rival llega a la esquina, son TABLAS: nadie puede echarlo de ahí.\n\nAquí el alfil es de casillas blancas y h8 es negra: tablas.",
        "fen": "7k/8/6KP/8/8/8/8/3B4 w - - 0 1",
        "marks": [
          "h8"
        ]
      },
      {
        "text": "Con el alfil del color de la casilla de coronación, se gana fácil. Pruébalo: da mate rápido.",
        "fen": "7k/8/6KP/8/8/8/8/2B5 w - - 0 1",
        "tryIt": {
          "kind": "mate",
          "fen": "7k/7P/6K1/8/8/8/8/2B5 w - - 0 1",
          "prompt": "Varias jugadas después: da mate"
        }
      },
      {
        "text": "CABALLO CONTRA PEÓN: el caballo salta y tarda en cambiar de lado. Contra un peón de torre avanzado (en la séptima) a veces no llega. Regla práctica: si el caballo puede ponerse delante del peón o controlar la casilla de coronación a tiempo, lo para.\n\nEn finales con alfil, pon tus peones en casillas del color contrario al de tu alfil: así el alfil controla las otras."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "7k/8/6KP/8/8/8/8/3B4 w - - 0 1",
        "question": "Juegan blancas. ¿Resultado?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 1
      },
      {
        "kind": "choice",
        "fen": "7k/8/6KP/8/8/8/8/2B5 w - - 0 1",
        "question": "Juegan blancas. ¿Resultado?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 0
      },
      {
        "kind": "move",
        "fen": "8/4N1p1/1p5p/5n2/pP2k3/3p4/P2K2PP/8 w - - 5 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e7f5"
        ],
        "explain": "La línea: 40.Cxf5 Rxf5 41.Rxd3 Re5 42.Rc4."
      },
      {
        "kind": "move",
        "fen": "8/7p/P1b4P/2p1K1k1/6P1/8/1P6/8 w - - 0 54",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5d6"
        ],
        "explain": "La línea: 54.Rd6 Ae4 55.Rxc5."
      },
      {
        "kind": "move",
        "fen": "8/5K1k/5B2/1p1p2P1/1Pb5/2P5/8/8 b - - 0 54",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5d4"
        ],
        "explain": "La línea: 54…d4+ 55.Re7 d3 56.Ad4 d2."
      },
      {
        "kind": "move",
        "fen": "8/8/8/6p1/1Kp5/3k4/8/4B3 b - - 1 52",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g5g4"
        ],
        "explain": "La línea: 52…g4 53.Ra3 c3."
      },
      {
        "kind": "move",
        "fen": "8/5K2/8/1p1pk3/8/2P5/pB6/8 b - - 1 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5e4"
        ],
        "explain": "La línea: 48…Re4 49.Aa1 Rd3."
      }
    ],
    "bank": {
      "themes": [
        "bishopEndgame",
        "knightEndgame"
      ],
      "maxRating": 1700,
      "count": 6
    }
  },
  {
    "id": "P3C12",
    "part": 3,
    "num": 12,
    "title": "Repertorio con blancas: Italiana, Alapin y Avance",
    "summary": [
      "Italiana: plan lento con Te1, Cbd2-f1-g3 y la ruptura d4 cuando todo está listo.",
      "Contra la Siciliana, 2.c3 (Alapin): preparas d4 y tienes un centro de peones.",
      "Contra Francesa y Caro-Kann, 3.e5 (Avance): ganas espacio y luchas contra …c5."
    ],
    "pages": [
      {
        "text": "Completamos tu repertorio con blancas tras 1.e4.\n\nITALIANA, el plan completo: tras Te1, Ab3 y el viaje Cd2-f1-g3, la ruptura d4 abre el centro cuando tus piezas están mejor colocadas. Esta es la posición típica: ahora h3 (para que …Cg4 no moleste) y d4.",
        "fen": "r1bq1rk1/bp3ppp/p1pp1nn1/4p3/4P3/1BPP1NN1/PP3PPP/R1BQR1K1 w - - 0 12",
        "arrows": [
          "d3d4"
        ],
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/bp3ppp/p1pp1nn1/4p3/4P3/1BPP1NN1/PP3PPP/R1BQR1K1 w - - 0 12",
          "prompt": "Prepara la ruptura",
          "accept": [
            "h2h3",
            "d3d4",
            "a2a4"
          ]
        }
      },
      {
        "text": "Contra la SICILIANA (1…c5), juega 2.c3, la ALAPIN. Quieres jugar d4 y tener dos peones en el centro. Es sencilla de aprender y evita la enorme teoría de la Siciliana Abierta.",
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "prompt": "Juega la Alapin",
          "accept": [
            "c2c3"
          ]
        }
      },
      {
        "text": "Si 2…d5 3.exd5, las negras recapturan con la dama: …Dxd5 4.d4. La dama negra está en el centro pero no tiene a un caballo de c3 que la moleste: tu plan es Cf3, Ae2, O-O y Ae3.",
        "fen": "rnbqkbnr/pp2pppp/8/2pP4/8/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 3"
      },
      {
        "text": "Si 2…Cf6, empuja 3.e5: el caballo va a d5 y juegas 4.d4. Tienes espacio y un centro sólido.",
        "fen": "rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 1 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 1 3",
          "prompt": "Echa al caballo",
          "accept": [
            "e4e5"
          ]
        }
      },
      {
        "text": "Contra la FRANCESA (1…e6 2.d4 d5), juega 3.e5, la VARIANTE DEL AVANCE: ganas espacio y el alfil de c8 negro se queda encerrado (el alfil malo que estudiaste).",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "prompt": "Avanza",
          "accept": [
            "e4e5"
          ]
        }
      },
      {
        "text": "Las negras atacan tu cadena de peones en d4 con …c5, …Cc6 y …Db6. Defiéndela: c3, Cf3 y a3 (para jugar b4 algún día) o Ae2 y O-O.",
        "fen": "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6",
          "prompt": "Sigue el plan",
          "accept": [
            "a2a3",
            "f1e2",
            "f1d3"
          ]
        }
      },
      {
        "text": "Contra la CARO-KANN (1…c6 2.d4 d5), también 3.e5. Las negras sacan el alfil con 3…Af5: sigue con Cf3, Ae2 y O-O (o el agresivo h4).",
        "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "prompt": "Avanza",
          "accept": [
            "e4e5"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        "prompt": "Contra la Siciliana",
        "accept": [
          "c2c3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 1 3",
        "prompt": "Contra 2…Cf6",
        "accept": [
          "e4e5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
        "prompt": "Contra la Francesa",
        "accept": [
          "e4e5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",
        "prompt": "Desarrolla",
        "accept": [
          "g1f3",
          "h2h4",
          "f1e2",
          "b1d2"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/bp3ppp/p1pp1nn1/4p3/4P3/1BPP1NN1/PP3PPP/R1BQR1K1 w - - 0 12",
        "prompt": "Prepara la ruptura",
        "accept": [
          "h2h3",
          "d3d4",
          "a2a4"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C13",
    "part": 3,
    "num": 13,
    "title": "Repertorio con negras: 1…e5 y el Gambito de Dama Rehusado a fondo",
    "summary": [
      "Contra la Española: …a6, …Cf6, …Ae7, …b5, …d6 y enroque (Española Cerrada).",
      "Contra la Italiana con d4: …exd4 y juego activo; con d3: …d6, …O-O y …a5.",
      "En el GDR, la maniobra de Capablanca (…dxc4, …Cd5, cambios y …e5) libera tu posición."
    ],
    "pages": [
      {
        "text": "Contra la ESPAÑOLA, la Española Cerrada: 5…Ae7, …b5 (para que el alfil deje de atacar c6), …d6 y …O-O. Es la variante más jugada en la historia del ajedrez de élite.",
        "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
          "prompt": "Desarrolla",
          "accept": [
            "f8e7",
            "b7b5",
            "f6e4"
          ]
        }
      },
      {
        "text": "Posición típica tras 8.c3: enroca y prepara …Ca5 para cambiar el alfil de b3, o …Ab7 y …Te8. Tu ruptura es …d5 o …c5.",
        "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
          "prompt": "Sigue",
          "accept": [
            "e8g8"
          ]
        }
      },
      {
        "text": "Contra la ITALIANA lenta (5.d3): …d6, …O-O y …a5 (para que el alfil de c5 tenga casilla en a7 y para molestar en el flanco de dama).",
        "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 1 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 1 6",
          "prompt": "Sigue",
          "accept": [
            "e8g8",
            "a7a5",
            "a7a6"
          ]
        }
      },
      {
        "text": "Contra la ITALIANA con 5.d4: toma con …exd4. Si 6.e5, …d5! (golpe en el centro); si 6.cxd4, …Ab4+.",
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq - 0 5",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq - 0 5",
          "prompt": "Responde a d4",
          "accept": [
            "e5d4"
          ]
        }
      },
      {
        "text": "GAMBITO DE DAMA REHUSADO: la MANIOBRA DE CAPABLANCA. Las negras están algo apretadas. Solución: …dxc4 (cuando el alfil blanco ya ha movido), …Cd5 cambiando piezas, y …e5 para abrir el alfil de c8. Pulsa «Ver jugada».",
        "fen": "r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/2RQK2R b K - 1 8",
        "demo": [
          "d5c4",
          "d3c4",
          "f6d5",
          "g5e7",
          "d8e7",
          "e1g1",
          "d5c3",
          "c1c3",
          "e6e5"
        ]
      },
      {
        "text": "Contra la VARIANTE DEL CAMBIO: las blancas suelen jugar el ataque de minorías (b4-b5) en el flanco de dama. Tu juego está en el flanco de rey: …Te8, …Cf8, …Ce4 o …Cg6. Lo estudiarás más en la Parte 4.",
        "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/R3K2R b KQ - 6 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/R3K2R b KQ - 6 9",
          "prompt": "Sigue con el plan",
          "accept": [
            "f8e8",
            "h7h6"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
        "prompt": "Contra la Española",
        "accept": [
          "f8e7",
          "b7b5",
          "f6e4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R b KQkq - 0 5",
        "prompt": "Contra 5.d4",
        "accept": [
          "e5d4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/2RQK2R b K - 1 8",
        "prompt": "Maniobra de Capablanca",
        "accept": [
          "d5c4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/R3K2R b KQ - 6 9",
        "prompt": "Juego en el flanco de rey",
        "accept": [
          "f8e8",
          "h7h6"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C14",
    "part": 3,
    "num": 14,
    "title": "Defenderse: recursos defensivos y contraataque",
    "summary": [
      "Pregunta primero: ¿cuál es la amenaza exacta? A veces es menos de lo que parece.",
      "La mejor defensa a menudo es un contraataque con jaque o con amenaza.",
      "Cambia las piezas atacantes y busca casillas seguras para el rey."
    ],
    "pages": [
      {
        "text": "Todos los jugadores se ven atacados alguna vez. Los fuertes no se rinden: buscan la defensa.\n\n1. Identifica la amenaza EXACTA: ¿qué jugada del rival te hace daño?\n2. Lista todas las defensas: mover, tapar, defender, contraatacar.\n3. Elige la que deja tu posición más sana."
      },
      {
        "text": "El CONTRAATAQUE: muchas veces la mejor defensa es una amenaza mayor. Si das jaque o amenazas mate, el rival no tiene tiempo de ejecutar la suya.\n\nY si todo falla, busca el jaque perpetuo o el ahogado: medio punto es mucho mejor que cero."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1300). Juegan blancas. Hay una amenaza. Encuentra la única defensa buena.\n\nLa solución: 32.Ac3 Tbe2 33.Axe5 Txe5 34.c5. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/8/p6p/P3r1p1/1BP2p2/5P2/1r4PP/2R2K2 w - - 1 32",
        "demo": [
          "b4c3",
          "b2e2",
          "c3e5",
          "e2e5",
          "c4c5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1500). Juegan negras. Hay una amenaza. Encuentra la única defensa buena.\n\nLa solución: 23…Re8 24.Dxc6+ Dxc6. Pulsa «Ver jugada» para verla.",
        "fen": "r2k3r/pQ4p1/2b1q3/1p5p/8/7P/PPP3P1/RN1R3K b - - 2 23",
        "demo": [
          "d8e8",
          "b7c6",
          "e6c6"
        ]
      },
      {
        "text": "Pruébalo: encuentra la defensa.",
        "fen": "8/8/p1p1b1k1/1p1pPp2/1P1P1Bp1/2P3Pq/r3KQ1R/8 w - - 0 44",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/p1p1b1k1/1p1pPp2/1P1P1Bp1/2P3Pq/r3KQ1R/8 w - - 0 44",
          "prompt": "Encuentra la defensa",
          "accept": [
            "f4d2"
          ],
          "explain": "La línea: 44.Ad2 f4 45.Txh3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "QK6/4r3/5k2/7p/8/8/6p1/R7 b - - 0 59",
        "prompt": "Encuentra la defensa",
        "accept": [
          "e7e8"
        ],
        "explain": "La línea: 59…Te8+ 60.Rb7 Txa8 61.Rxa8 h4."
      },
      {
        "kind": "move",
        "fen": "1kb5/5B2/p3p3/1p1pn1P1/8/2N5/PPP4P/7K b - - 0 26",
        "prompt": "Encuentra la defensa",
        "accept": [
          "e5f7"
        ],
        "explain": "La línea: 26…Cxf7 27.g6 Ch6."
      },
      {
        "kind": "move",
        "fen": "8/p1r5/2k5/1R1p2p1/PP2p1Pp/4P2P/3K4/8 w - - 2 43",
        "prompt": "Encuentra la defensa",
        "accept": [
          "b5c5"
        ],
        "explain": "La línea: 43.Tc5+ Rd6 44.Txc7 Rxc7 45.Rc3."
      },
      {
        "kind": "move",
        "fen": "2r3k1/5p1p/3B2p1/p7/4P3/5P2/nR1K2PP/8 w - - 2 31",
        "prompt": "Encuentra la defensa",
        "accept": [
          "b2a2"
        ],
        "explain": "La línea: 31.Txa2 Td8 32.e5."
      },
      {
        "kind": "move",
        "fen": "2r4k/3R1ppp/4pq2/p1N5/2p5/b3QP1P/P1P3P1/7K w - - 1 30",
        "prompt": "Encuentra la defensa",
        "accept": [
          "e3a3"
        ],
        "explain": "La línea: 30.Dxa3 Da1+ 31.Rh2."
      },
      {
        "kind": "move",
        "fen": "8/8/8/2K1p3/4Pb2/k5p1/2R5/8 b - - 7 79",
        "prompt": "Encuentra la defensa",
        "accept": [
          "a3b3"
        ],
        "explain": "La línea: 79…Rb3 80.Te2 Rc3."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove"
      ],
      "maxRating": 1650,
      "count": 6
    }
  },
  {
    "id": "P3C15",
    "part": 3,
    "num": 15,
    "title": "Aprender de tus partidas",
    "summary": [
      "Revisa cada derrota: primero sin motor, luego con motor.",
      "Busca el momento en que la partida cambió y qué pensaste ahí.",
      "Apunta tus errores repetidos: son tu plan de entrenamiento."
    ],
    "pages": [
      {
        "text": "Los jugadores que más mejoran son los que mejor revisan sus partidas. La app ya analiza tus partidas de Chess.com y contra el entrenador; este capítulo te enseña a sacarles partido.\n\n1. Revisa SIEMPRE las derrotas, el mismo día.\n2. Primero sin motor: ¿dónde crees que se torció? ¿Qué pensabas?\n3. Luego con el motor: compara."
      },
      {
        "text": "Las preguntas que importan:\n• ¿En qué jugada cambió la evaluación de verdad?\n• ¿Vi la jugada del rival? Si no, ¿por qué? (no hice la rutina, falta de tiempo, no conocía el patrón)\n• ¿Mi plan tenía sentido?\n\nApunta el TIPO de error, no solo la jugada: «dejé una pieza colgada», «no vi una clavada», «cambié al final de peones perdido»."
      },
      {
        "text": "Tus errores repetidos son tu plan de entrenamiento. Si fallas muchas clavadas, repite el capítulo de la clavada y haz problemas de ese tema. La pestaña Progreso de la app te enseña tus patrones de error más frecuentes."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "¿Cuándo es mejor revisar una derrota?",
        "options": [
          "El mismo día, primero sin motor",
          "Nunca: hay que olvidarla rápido",
          "Solo con el motor, sin pensar"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿Qué apuntas al revisar?",
        "options": [
          "El tipo de error y por qué ocurrió",
          "Solo el resultado",
          "La apertura que jugó el rival"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Ves que pierdes muchas partidas por clavadas. ¿Qué haces?",
        "options": [
          "Repasar el capítulo de la clavada y hacer problemas de ese tema",
          "Cambiar de apertura",
          "Jugar más rápido"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "fork",
        "pin",
        "hangingPiece",
        "mateIn2",
        "discoveredAttack"
      ],
      "maxRating": 1600,
      "count": 6
    }
  },
  {
    "id": "P3C16",
    "part": 3,
    "num": 16,
    "title": "Examen de la Parte 3",
    "summary": [
      "Calcula con método: candidatas, árbol, posición final.",
      "Juega con plan: estructura, piezas buenas y malas, columnas, cambios.",
      "Lucena, Philidor y los finales de peones: técnica que da puntos."
    ],
    "pages": [
      {
        "text": "Has terminado la Parte 3. Ya calculas con método, sabes atacar el enroque, entiendes las estructuras de peones y conoces los finales de torre básicos.\n\nEl examen: un repaso de ejercicios difíciles y una partida contra el entrenador a nivel 1600."
      },
      {
        "text": "Gana la partida para completar la Parte 3. En el medio juego, antes de cada jugada importante: ¿cuál es mi peor pieza?, ¿qué quiere el rival?, ¿qué cambios me convienen? ¡Suerte!"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "5rk1/1p4p1/p1n2RQB/3r4/8/8/Pq4PP/1BR4K b - - 0 26",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b2c1"
        ],
        "explain": "La línea: 26…Dxc1+ 27.Axc1 Td1+ 28.Tf1 Tdxf1#."
      },
      {
        "kind": "move",
        "fen": "rn3rk1/pp2b1pp/2pq1n2/3p1pB1/2PP4/1B6/PP3PPP/RN1Q1RK1 b - - 0 11",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f6g4"
        ],
        "explain": "La línea: 11…Cg4 12.Dxg4 fxg4 13.Axe7 Dxe7."
      },
      {
        "kind": "move",
        "fen": "5r2/pp1qk3/5b1R/3R1n2/4P1Q1/1P6/P7/4K3 b - - 0 29",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f6c3"
        ],
        "explain": "La línea: 29…Ac3+ 30.Re2 Cd4+ 31.Rd3 Dxg4."
      },
      {
        "kind": "move",
        "fen": "6k1/1p5p/p1r1q1p1/5p2/4p3/1Q5P/PP3PP1/2R3K1 w - - 3 28",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c1c6"
        ],
        "explain": "La línea: 28.Txc6 Dxb3 29.Tc8+ Rg7 30.axb3."
      },
      {
        "kind": "move",
        "fen": "r5k1/ppp1qpp1/1b3n1p/3n4/3N4/PNP2PP1/1PQ2BKP/4R3 b - - 1 23",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e7e1"
        ],
        "explain": "La línea: 23…Dxe1 24.Axe1 Ce3+ 25.Rh3 Cxc2."
      },
      {
        "kind": "move",
        "fen": "8/8/8/6k1/P5p1/7p/6K1/8 w - - 0 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g2g3"
        ],
        "explain": "La línea: 48.Rg3 Rf6 49.a5 Re5 50.a6."
      }
    ],
    "bank": {
      "themes": [
        "long",
        "sacrifice",
        "defensiveMove",
        "kingsideAttack"
      ],
      "maxRating": 1700,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (nivel 1600)",
      "maxMoves": 200,
      "elo": 1600,
      "win": true
    }
  }
]
