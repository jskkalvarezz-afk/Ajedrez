import type { Chapter } from './types'

// Parte 5: Experto: dinámica y precisión (2000 → 2300). Generado con scripts de apoyo; los ejemplos y ejercicios marcados como
// «partida real» salen de la base pública de problemas de Lichess (CC0). Todo verificado con Stockfish.

export const PART5: Chapter[] = [
  {
    "id": "P5C01",
    "part": 5,
    "num": 1,
    "title": "Iniciativa y compensación",
    "summary": [
      "La iniciativa es poder hacer amenazas una tras otra: el rival solo responde.",
      "Un peón (o más) vale la pena si a cambio tienes desarrollo, ataque o un rey rival expuesto.",
      "Con la iniciativa, no pierdas tiempo: cada jugada tranquila devuelve el turno al rival."
    ],
    "pages": [
      {
        "text": "Bienvenido a la Parte 5. Entre 2000 y 2300 las partidas ya no se deciden por errores simples: se deciden por quién manda.\n\nINICIATIVA: poder hacer una amenaza detrás de otra. El rival solo tiene tiempo de responder y nunca ejecuta su plan.\n\nCOMPENSACIÓN: lo que recibes a cambio del material que das: ventaja de desarrollo, ataque, un rey rival en el centro, casillas, un peón pasado."
      },
      {
        "text": "La pregunta clave antes de sacrificar: «¿qué tengo después?». Si la respuesta es «amenazas que duran», adelante. Si la respuesta es «una amenaza y luego nada», no.\n\nY con la iniciativa en la mano, regla de oro: no hagas jugadas tranquilas sin necesidad. Cada una le devuelve el tiempo al rival."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan blancas. Entrega material para atacar.\n\nLa solución: 21.Txg6+ hxg6 22.Dxg6+ Rh8 23.Dh6+ Ch7 24.Dxd6. Pulsa «Ver jugada» para verla.",
        "fen": "r4rk1/pp3p1p/2pq1np1/6R1/3P2Q1/1BP5/PP4PP/5RK1 w - - 2 21",
        "demo": [
          "g5g6",
          "h7g6",
          "g4g6",
          "g8h8",
          "g6h6",
          "f6h7",
          "h6d6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2200). Juegan blancas. Entrega material para atacar.\n\nLa solución: 25.Dxg7+ Cxg7 26.Tf8+ Txf8 27.Txf8#. Pulsa «Ver jugada» para verla.",
        "fen": "r6k/1bqp1Rpp/p3n3/1p2p3/6Q1/P7/1PP3PP/5RK1 w - - 0 25",
        "demo": [
          "g4g7",
          "e6g7",
          "f7f8",
          "a8f8",
          "f1f8"
        ]
      },
      {
        "text": "Pruébalo: toma la iniciativa.",
        "fen": "2r1k1r1/p2np2p/7B/2P5/Q3R3/P3KPp1/1P3q2/3R4 w - - 2 30",
        "tryIt": {
          "kind": "move",
          "fen": "2r1k1r1/p2np2p/7B/2P5/Q3R3/P3KPp1/1P3q2/3R4 w - - 2 30",
          "prompt": "Toma la iniciativa",
          "accept": [
            "e3f4"
          ],
          "explain": "La línea: 30.Rf4 Tc7 31.Txe7+ Rxe7 32.De4+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "6k1/4npbp/6p1/4q3/8/4B3/3RQKPP/2r5 w - - 0 32",
        "prompt": "Toma la iniciativa",
        "accept": [
          "d2d8"
        ],
        "explain": "La línea: 32.Td8+ Af8 33.Txf8+ Rxf8 34.Ah6+ Re8 35.Dxe5."
      },
      {
        "kind": "mate2",
        "fen": "5rk1/1p3pbp/3p2p1/Q2Np3/1n2q3/1P2PPP1/PBr1N2P/1K1R1R2 b - - 0 19",
        "explain": "La línea: 19…Tc1+ 20.Rxc1 Dc2#."
      },
      {
        "kind": "move",
        "fen": "8/3k4/1p1P4/p1p1P3/P7/1PKR4/3N2rr/8 w - - 1 62",
        "prompt": "Toma la iniciativa",
        "accept": [
          "e5e6"
        ],
        "explain": "La línea: 62.e6+ Rxe6 63.d7 Txd2 64.d8=C+."
      },
      {
        "kind": "move",
        "fen": "5rk1/pb4pp/1p2p3/8/2PNn3/3B1qP1/PPQ2P1P/5RK1 b - - 8 24",
        "prompt": "Toma la iniciativa",
        "accept": [
          "f3h1"
        ],
        "explain": "La línea: 24…Dh1+ 25.Rxh1 Cxf2+ 26.Rg1 Ch3#."
      },
      {
        "kind": "move",
        "fen": "r1b2rk1/1pp1q1pp/8/3p4/1P1B4/P3n3/3QB1PP/RN2K2R b KQ - 1 17",
        "prompt": "Toma la iniciativa",
        "accept": [
          "e7h4"
        ],
        "explain": "La línea: 17…Dh4+ 18.g3 Dxd4 19.Dxd4 Cc2+ 20.Rd2 Cxd4."
      },
      {
        "kind": "move",
        "fen": "1r3r2/6p1/1p1kq1P1/p1p1p3/3nB3/Q2P1p2/6PP/1RR4K w - - 0 36",
        "prompt": "Toma la iniciativa",
        "accept": [
          "b1b6"
        ],
        "explain": "La línea: 36.Txb6+ Txb6 37.Dxc5+ Rd7 38.Dxf8."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C02",
    "part": 5,
    "num": 2,
    "title": "Dinámica contra estática",
    "summary": [
      "Ventajas estáticas (estructura, material) duran; las dinámicas (actividad, tiempo) se evaporan.",
      "Con ventaja dinámica: actúa ya. Con ventaja estática: neutraliza y simplifica.",
      "Muchas jugadas fuertes cambian una ventaja dinámica por una estática que dura."
    ],
    "pages": [
      {
        "text": "En la Parte 4 viste los factores de una posición. Ahora, cómo se enfrentan.\n\nDINÁMICA: actividad, ataque, tiempo, iniciativa. Es fuerte pero temporal.\nESTÁTICA: material, estructura, casillas. Es lenta pero permanente.\n\nEl arte del jugador fuerte es convertir una cosa en la otra en el momento justo."
      },
      {
        "text": "Ejemplos de conversión:\n• Tienes ataque (dinámico) → cambias damas ganando un peón (estático).\n• Tienes mejor estructura (estático) → aguantas su ataque, cambias piezas y llegas al final.\n• Tienes los dos alfiles → abres la posición para que se muevan (dinámico).\n\nLos ejercicios son jugadas tranquilas que hacen exactamente eso."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan negras. Una jugada tranquila que mantiene o convierte la ventaja.\n\nLa solución: 34…Rf4 35.Re2 b5 36.Rd3 b4. Pulsa «Ver jugada» para verla.",
        "fen": "8/1p6/8/3pk3/6P1/5P2/5K2/8 b - - 2 34",
        "demo": [
          "e5f4",
          "f2e2",
          "b7b5",
          "e2d3",
          "b5b4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2250). Juegan blancas. Una jugada tranquila que mantiene o convierte la ventaja.\n\nLa solución: 55.Ag8 d2 56.f5#. Pulsa «Ver jugada» para verla.",
        "fen": "8/6p1/6k1/p1n3P1/P1B2PK1/1Pnp4/8/8 w - - 0 55",
        "demo": [
          "c4g8",
          "d3d2",
          "f4f5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/7p/1p1k2p1/p4p2/P2K1PP1/2P4P/8/8 w - - 0 37",
        "tryIt": {
          "kind": "move",
          "fen": "8/7p/1p1k2p1/p4p2/P2K1PP1/2P4P/8/8 w - - 0 37",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "g4g5"
          ],
          "explain": "La línea: 37.g5 Rd7 38.Rd5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/1p2k3/p1b3pp/2PBK3/1P5P/P7/8/8 w - - 0 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5c6"
        ],
        "explain": "La línea: 38.Axc6 bxc6 39.a4 Rf7 40.Rd6."
      },
      {
        "kind": "move",
        "fen": "8/5pk1/4pqp1/3pQ2p/3P3P/P5PK/8/8 w - - 2 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3a4"
        ],
        "explain": "La línea: 35.a4 Dxe5 36.dxe5 d4 37.Rg2."
      },
      {
        "kind": "move",
        "fen": "6k1/1P6/8/7p/p2B3P/5Nb1/r5P1/5K2 w - - 0 44",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3e5"
        ],
        "explain": "La línea: 44.Ce5 Tf2+ 45.Axf2."
      },
      {
        "kind": "move",
        "fen": "8/3bk3/p4p2/4pP2/1KP1P2P/1P3P2/8/8 w - - 4 45",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h4h5"
        ],
        "explain": "La línea: 45.h5 Ae8 46.h6."
      },
      {
        "kind": "move",
        "fen": "8/1p6/3K1p1p/5Pp1/3P2P1/P1b4P/8/1k6 w - - 1 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d4d5"
        ],
        "explain": "La línea: 48.d5 Rb2 49.Rc7."
      },
      {
        "kind": "move",
        "fen": "8/6k1/4p2p/ppp4P/4P1K1/P1PP4/2P5/8 b - - 0 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a5a4"
        ],
        "explain": "La línea: 38…a4 39.c4 b4."
      }
    ],
    "bank": {
      "themes": [
        "quietMove"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C03",
    "part": 5,
    "num": 3,
    "title": "Cálculo profundo: variantes forzadas y jugadas intermedias",
    "summary": [
      "En variantes forzadas calcula hasta el final: los jugadores fuertes ven 5-8 jugadas.",
      "Busca en cada rama las jugadas intermedias del rival (y las tuyas).",
      "Comprobación final (blunder check): antes de jugar, ¿qué jaques y capturas tiene el rival?"
    ],
    "pages": [
      {
        "text": "El cálculo de un jugador de 2200 no es mágico: es el mismo método (candidatas, árbol, evaluación) pero más profundo y con menos errores.\n\nDos claves nuevas:\n1. JUGADAS INTERMEDIAS: en cada rama, antes de dar por buena una recaptura, mira si el rival (o tú) tiene un jaque o una amenaza en medio.\n2. COMPROBACIÓN FINAL: antes de tocar la pieza, mira una vez más los jaques y capturas del rival en la posición que va a quedar."
      },
      {
        "text": "Entrenamiento: en los ejercicios de este capítulo, no muevas hasta haber visto la posición final de la variante. Si fallas, repasa en qué jugada te perdiste: normalmente es una jugada intermedia que no viste."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan negras. Es una variante larga y forzada. Visualiza hasta el final antes de mover.\n\nLa solución: 39…g5 40.hxg5 hxg5 41.f4 f6#. Pulsa «Ver jugada» para verla.",
        "fen": "4b3/4kp2/4p1pp/1p1pK3/1R1P2PP/5P2/8/8 b - - 0 39",
        "demo": [
          "g6g5",
          "h4g5",
          "h6g5",
          "f3f4",
          "f7f6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2200). Juegan blancas. Es una variante larga y forzada. Visualiza hasta el final antes de mover.\n\nLa solución: 36.exf7+ Rh7 37.f8=C+ Rh6 38.Dh8#. Pulsa «Ver jugada» para verla.",
        "fen": "2rr2k1/2R2p2/3PP1p1/7p/pp1Q1PnP/6P1/PPK5/5q2 w - - 4 36",
        "demo": [
          "e6f7",
          "g8h7",
          "f7f8n",
          "h7h6",
          "d4h8"
        ]
      },
      {
        "text": "Pruébalo: calcula hasta el final.",
        "fen": "r3kbnr/1p3p2/p1n5/2q1PQ2/4R3/8/PP3RKB/8 w kq - 1 28",
        "tryIt": {
          "kind": "move",
          "fen": "r3kbnr/1p3p2/p1n5/2q1PQ2/4R3/8/PP3RKB/8 w kq - 1 28",
          "prompt": "Calcula hasta el final",
          "accept": [
            "f5f7"
          ],
          "explain": "La línea: 28.Dxf7+ Rd8 29.Dxf8+ Dxf8 30.Txf8+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/1Q1P2pk/8/p4PK1/4r2P/P7/4r3 b - - 0 44",
        "prompt": "Calcula hasta el final",
        "accept": [
          "e1g1"
        ],
        "explain": "La línea: 44…Tg1+ 45.Rh4 Tgg3 46.Dxe3 Txe3."
      },
      {
        "kind": "move",
        "fen": "5r2/3R1pk1/2p2p1p/1pb1pQ2/4P1P1/pBq4P/5PK1/8 w - - 2 39",
        "prompt": "Calcula hasta el final",
        "accept": [
          "f5e6"
        ],
        "explain": "La línea: 39.De6 Rg8 40.Txf7 Dxb3 41.Txf8+ Rxf8 42.Dxb3."
      },
      {
        "kind": "move",
        "fen": "6k1/pp5p/2p3p1/2p2N2/3q4/PP1Pr3/R1P1bKP1/2Q1R3 b - - 0 25",
        "prompt": "Calcula hasta el final",
        "accept": [
          "e3f3"
        ],
        "explain": "La línea: 25…Tf3+ 26.Rxe2 Tf2+ 27.Rd1 Dg4+ 28.Te2 Dxe2#."
      },
      {
        "kind": "move",
        "fen": "7Q/5R2/6k1/8/P7/4pp1r/8/4K3 b - - 0 50",
        "prompt": "Calcula hasta el final",
        "accept": [
          "f3f2"
        ],
        "explain": "La línea: 50…f2+ 51.Re2 Txh8 52.Tf3 Th1."
      },
      {
        "kind": "move",
        "fen": "2kr3r/1bp1q1p1/p2pp2p/Q1P1N3/3P4/7P/2P2PP1/1R4K1 w - - 0 21",
        "prompt": "Calcula hasta el final",
        "accept": [
          "c5c6"
        ],
        "explain": "La línea: 21.c6 dxe5 22.Txb7 Dd6 23.Dxa6."
      },
      {
        "kind": "move",
        "fen": "3r1r1k/Q6p/8/8/1P6/P3Pp1P/5P1K/8 b - - 0 32",
        "prompt": "Calcula hasta el final",
        "accept": [
          "f8g8"
        ],
        "explain": "La línea: 32…Tg8 33.h4 Td1 34.Dd4+ Txd4."
      }
    ],
    "bank": {
      "themes": [
        "long",
        "veryLong",
        "intermezzo"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C04",
    "part": 5,
    "num": 4,
    "title": "Defensa en posiciones peores",
    "summary": [
      "Defender bien es tan importante como atacar bien: medio punto salvado vale lo mismo que medio ganado.",
      "Busca la defensa más resistente, no la más cómoda; crea problemas al rival.",
      "Cambia piezas atacantes, busca fortalezas, perpetuos y finales de alfiles de distinto color o de torres."
    ],
    "pages": [
      {
        "text": "Los grandes defensores (Petrosian, Karpov, Carlsen) ganan muchos puntos salvando posiciones malas.\n\nPrincipios:\n1. No te rindas mentalmente: busca la defensa MÁS RESISTENTE, la que le da más problemas al rival.\n2. Cambia las piezas que atacan, sobre todo la dama.\n3. Busca los finales salvables: torres, alfiles de distinto color, fortalezas.\n4. Busca contrajuego: una amenaza tuya obliga al rival a pensar en defenderse."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan negras. Estás peor o te amenazan. Hay una defensa precisa.\n\nLa solución: 43…Rf8 44.Dxe4 Th2+ 45.Rf3 Dxf6+ 46.Re3 Dxf1. Pulsa «Ver jugada» para verla.",
        "fen": "7r/6k1/1ppq1Pp1/p3b3/P1B1pQ2/1P1P4/2P3K1/5R2 b - - 0 43",
        "demo": [
          "g7f8",
          "f4e4",
          "h8h2",
          "g2f3",
          "d6f6",
          "f3e3",
          "f6f1"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2250). Juegan negras. Estás peor o te amenazan. Hay una defensa precisa.\n\nLa solución: 41…f4 42.gxf4 gxf4 43.exf4 Rd4. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/8/3k1pp1/1Pp1p3/4P1P1/3K3P/8 b - - 3 41",
        "demo": [
          "f5f4",
          "g3f4",
          "g5f4",
          "e3f4",
          "d5d4"
        ]
      },
      {
        "text": "Pruébalo: encuentra la defensa.",
        "fen": "8/8/p5n1/1p1p1p2/2k1pN2/P3P2P/1P1K1P2/8 b - - 3 39",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/p5n1/1p1p1p2/2k1pN2/P3P2P/1P1K1P2/8 b - - 3 39",
          "prompt": "Encuentra la defensa",
          "accept": [
            "g6f4"
          ],
          "explain": "La línea: 39…Cxf4 40.exf4 d4 41.h4 Rd5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/1k2p3/2p1P3/3PK1p1/8/7P/8 w - - 0 42",
        "prompt": "Encuentra la defensa",
        "accept": [
          "d4d5"
        ],
        "explain": "La línea: 42.d5 exd5+ 43.Rxd5 c4 44.Rxc4 Rc6 45.Rd4."
      },
      {
        "kind": "move",
        "fen": "8/8/4N3/6p1/2K2k1p/4b2P/6P1/8 b - - 9 55",
        "prompt": "Encuentra la defensa",
        "accept": [
          "f4g3"
        ],
        "explain": "La línea: 55…Rg3 56.Rd3 Ac1 57.Re2 Rxg2."
      },
      {
        "kind": "move",
        "fen": "6k1/2r2p2/2p2Pp1/pp5p/4Q2P/6P1/1P1r3K/8 w - - 2 37",
        "prompt": "Encuentra la defensa",
        "accept": [
          "h2h3"
        ],
        "explain": "La línea: 37.Rh3 Rh7 38.De8."
      },
      {
        "kind": "move",
        "fen": "8/5P2/R5K1/1p6/p7/1k6/8/5r2 w - - 5 60",
        "prompt": "Encuentra la defensa",
        "accept": [
          "a6f6"
        ],
        "explain": "La línea: 60.Tf6 Tg1+ 61.Rf5 a3 62.f8=D."
      },
      {
        "kind": "move",
        "fen": "8/8/1P2k2Q/5p2/8/3qp3/P7/4K3 b - - 1 61",
        "prompt": "Encuentra la defensa",
        "accept": [
          "e6d5"
        ],
        "explain": "La línea: 61…Rd5 62.Dh1+ Rc5."
      },
      {
        "kind": "move",
        "fen": "8/p7/1p4k1/2p3P1/5K1P/8/P7/8 w - - 1 38",
        "prompt": "Encuentra la defensa",
        "accept": [
          "h4h5"
        ],
        "explain": "La línea: 38.h5+ Rf7 39.Rf5."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C05",
    "part": 5,
    "num": 5,
    "title": "Zugzwang y fortalezas",
    "summary": [
      "Zugzwang: cualquier jugada empeora la posición; el que mueve pierde.",
      "Muy frecuente en finales de peones y de piezas: a veces la mejor jugada es pasar el turno.",
      "Fortaleza: una posición defensiva que el rival no puede romper aunque tenga más material."
    ],
    "pages": [
      {
        "text": "ZUGZWANG (palabra alemana: «obligación de mover»): la posición está bien para ti… siempre que le toque al rival. Cualquier cosa que haga empeora su posición.\n\nEn los finales es muy frecuente: la oposición de la Parte 2 es un zugzwang. Técnica: si la posición sería ganadora con el rival al turno, busca cómo pasarle el turno (triangulación, una jugada de espera con un peón)."
      },
      {
        "text": "FORTALEZA: una posición defensiva que no se puede romper. Ejemplos: el alfil equivocado con peón de torre, ciertos finales de torre contra torre y alfil, un bloqueo total de peones. Cuando defiendas algo perdido, pregúntate: ¿hay una fortaleza a la que pueda llegar?"
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1950). Juegan blancas. Busca la jugada que deja al rival sin buenas jugadas.\n\nLa solución: 41.fxg5 hxg5 42.Re4 Rd6 43.Rf5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/4k2p/p1p3p1/P1P2PP1/4K3/8/8 w - - 1 41",
        "demo": [
          "f4g5",
          "h6g5",
          "e3e4",
          "e6d6",
          "e4f5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2250). Juegan negras. Busca la jugada que deja al rival sin buenas jugadas.\n\nLa solución: 41…gxf3 42.Re3 Rg6 43.Rxf3 Rg5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/p4k2/1p1p1p2/1P1P1Kp1/P4PP1/8/8 b - - 0 41",
        "demo": [
          "g4f3",
          "f4e3",
          "f6g6",
          "e3f3",
          "g6g5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la jugada.",
        "fen": "8/2pk2p1/5pp1/1pP5/1P1K1PPP/8/8/8 b - - 0 39",
        "tryIt": {
          "kind": "move",
          "fen": "8/2pk2p1/5pp1/1pP5/1P1K1PPP/8/8/8 b - - 0 39",
          "prompt": "Encuentra la jugada",
          "accept": [
            "d7e6"
          ],
          "explain": "La línea: 39…Re6 40.c6 Rd6."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/5pk1/5np1/3N3p/4K2P/6P1/5P2/8 w - - 10 39",
        "prompt": "Encuentra la jugada",
        "accept": [
          "d5f6"
        ],
        "explain": "La línea: 39.Cxf6 Rxf6 40.Rf4 Re6 41.Rg5."
      },
      {
        "kind": "move",
        "fen": "8/7k/7p/7P/4rKP1/8/8/8 w - - 0 55",
        "prompt": "Encuentra la jugada",
        "accept": [
          "f4e4"
        ],
        "explain": "La línea: 55.Rxe4 Rg8 56.Re5 Rf7 57.Rf5."
      },
      {
        "kind": "move",
        "fen": "8/8/ppp5/3k4/PP1P1p1p/3K1P1P/8/8 b - - 1 48",
        "prompt": "Encuentra la jugada",
        "accept": [
          "a6a5"
        ],
        "explain": "La línea: 48…a5 49.bxa5 bxa5 50.Rc3 c5 51.dxc5 Rxc5."
      },
      {
        "kind": "move",
        "fen": "8/8/p1k2p2/1p2pP2/P1K1p2p/4P3/1P3P1P/8 w - - 0 39",
        "prompt": "Encuentra la jugada",
        "accept": [
          "a4b5"
        ],
        "explain": "La línea: 39.axb5+ axb5+ 40.Rb4 h3 41.Ra5 Rc5 42.b3."
      },
      {
        "kind": "move",
        "fen": "8/8/4p1p1/pk2Pp1p/2PK1P1P/6P1/8/8 b - - 0 41",
        "prompt": "Encuentra la jugada",
        "accept": [
          "b5b4"
        ],
        "explain": "La línea: 41…Rb4 42.c5 Rb5 43.c6 Rxc6 44.Rc4 Rb6."
      },
      {
        "kind": "move",
        "fen": "8/p7/5k1K/P3pp2/7P/8/5P2/8 w - - 0 42",
        "prompt": "Encuentra la jugada",
        "accept": [
          "h6h5"
        ],
        "explain": "La línea: 42.Rh5 e4 43.a6 Re6 44.Rg5 Re5 45.h5."
      }
    ],
    "bank": {
      "themes": [
        "zugzwang",
        "pawnEndgame"
      ],
      "maxRating": 2500,
      "count": 6
    }
  },
  {
    "id": "P5C06",
    "part": 5,
    "num": 6,
    "title": "Transformar ventajas y pasar al final correcto",
    "summary": [
      "Una ventaja se transforma: ataque en material, material en final ganado.",
      "Antes de simplificar, evalúa el final concreto que queda, no solo el material.",
      "La técnica: no te apresures; elimina el contrajuego rival antes de ir a por todo."
    ],
    "pages": [
      {
        "text": "Ganar una posición ganada es una técnica propia. Capablanca era el maestro.\n\n1. TRANSFORMAR: rara vez una ventaja se mantiene igual. Ataque → material; material → final; final → peón pasado → dama.\n2. ELEGIR EL FINAL: antes de cambiar la última pieza, calcula el final concreto. Una calidad de más en un final de torres con todos los peones en un flanco puede ser tablas.\n3. SIN PRISA: cuando vas ganando, primero quita todo el contrajuego del rival. Luego avanza."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan blancas. Tienes ventaja: conviértela en algo concreto.\n\nLa solución: 26.Rg3 Dxe5+ 27.Dxe5. Pulsa «Ver jugada» para verla.",
        "fen": "1Q6/5ppk/4b2p/3pNq2/P5P1/4P2P/5r1K/5R2 w - - 0 26",
        "demo": [
          "h2g3",
          "f5e5",
          "b8e5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2200). Juegan negras. Tienes ventaja: conviértela en algo concreto.\n\nLa solución: 30…Rb8 31.De2 Txd3+ 32.Re1 Dd4. Pulsa «Ver jugada» para verla.",
        "fen": "2kr4/pPp3p1/4p3/6bP/8/P2PqP2/2Q5/1R1K3R b - - 0 30",
        "demo": [
          "c8b8",
          "c2e2",
          "d8d3",
          "d1e1",
          "e3d4"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "4rk2/R3b2p/p4p2/1p1p2p1/3P4/B4P2/PP3P1P/6K1 b - - 9 28",
        "tryIt": {
          "kind": "move",
          "fen": "4rk2/R3b2p/p4p2/1p1p2p1/3P4/B4P2/PP3P1P/6K1 b - - 9 28",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "b5b4"
          ],
          "explain": "La línea: 28…b4 29.Axb4 Axb4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "6k1/5pp1/4p2p/RP1b4/3P4/Br2P1P1/5P1P/5K2 b - - 4 26",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5f3"
        ],
        "explain": "La línea: 26…Af3 27.Ab4 Txb4."
      },
      {
        "kind": "move",
        "fen": "7r/p4rk1/4q3/1R3p2/2p3P1/P3PQ2/5PP1/R5K1 b - - 0 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e6h6"
        ],
        "explain": "La línea: 35…Dh6 36.g3 Dh2+ 37.Rf1 Dh1+ 38.Re2 Dxa1."
      },
      {
        "kind": "move",
        "fen": "5r1k/2p3pp/8/8/5b2/Q1Nq4/PP3PPP/5RK1 b - - 2 21",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f4d6"
        ],
        "explain": "La línea: 21…Ad6 22.Da4 Axh2+ 23.Rxh2 Dxf1."
      },
      {
        "kind": "move",
        "fen": "5k2/1pp3p1/p5p1/3p2N1/PP1n3P/3q2P1/5pK1/R4R2 w - - 0 29",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a1d1"
        ],
        "explain": "La línea: 29.Tad1 Db3 30.Txd4."
      },
      {
        "kind": "move",
        "fen": "7k/pp6/4P1rp/2p3b1/3pQ3/P2P1RqP/1P4B1/6K1 b - - 4 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g5e3"
        ],
        "explain": "La línea: 40…Ae3+ 41.Txe3 Dxe3+ 42.Dxe3 dxe3."
      },
      {
        "kind": "move",
        "fen": "2r4r/1p2kppp/pR6/4N3/P3b3/8/1PP2PPP/2K1R3 b - - 1 21",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c8c2"
        ],
        "explain": "La línea: 21…Txc2+ 22.Rd1 Td8+ 23.Cd3 Tc4."
      }
    ],
    "bank": {
      "themes": [
        "endgame",
        "advantage"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C07",
    "part": 5,
    "num": 7,
    "title": "Finales de torre III: 4 contra 3 y 3 contra 2 en el mismo flanco",
    "summary": [
      "Con todos los peones en el mismo flanco y uno de más, los finales de torre suelen ser tablas con buena defensa.",
      "El defensor: rey delante de los peones y torre activa.",
      "El atacante: avanza los peones con cuidado para crear un pasado sin cambiar demasiados."
    ],
    "pages": [
      {
        "text": "El final más frecuente del ajedrez de torneo: torres y peones en el mismo flanco, con un peón de más para un bando. La teoría dice que con 4 contra 3 o 3 contra 2 en el mismo flanco, la defensa correcta suele hacer tablas.\n\nEl defensor: rey delante de los peones, torre activa (dando jaques desde lejos o atacando peones), y evitar quedarse pasivo.\nEl atacante: mejora el rey, avanza los peones juntos y busca crear un peón pasado en el momento justo."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan negras. Final de torres de nivel avanzado.\n\nLa solución: 45…h2 46.e7 Tf2+. Pulsa «Ver jugada» para verla.",
        "fen": "1R6/1P3K1k/4P1p1/8/8/7p/1r6/8 b - - 0 45",
        "demo": [
          "h3h2",
          "e6e7",
          "b2f2"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2200). Juegan blancas. Final de torres de nivel avanzado.\n\nLa solución: 40.Ta8+ Rg7 41.h6#. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/R4p1p/8/6KP/8/5P2/p7/r7 w - - 0 40",
        "demo": [
          "a7a8",
          "g8g7",
          "h5h6"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/6p1/5p2/6k1/p5rp/2K3P1/PR3P1P/8 w - - 0 39",
        "tryIt": {
          "kind": "move",
          "fen": "8/6p1/5p2/6k1/p5rp/2K3P1/PR3P1P/8 w - - 0 39",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f2f3"
          ],
          "explain": "La línea: 39.f3 Txg3 40.hxg3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/4k2p/6pP/6P1/r4RK1/8/8 b - - 6 58",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3f3"
        ],
        "explain": "La línea: 58…Txf3+ 59.Rxf3 Rd5 60.Re3 Re5."
      },
      {
        "kind": "move",
        "fen": "8/3P4/4K3/6R1/8/3r2p1/7k/8 w - - 3 66",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g5h5"
        ],
        "explain": "La línea: 66.Th5+ Rg1 67.Td5 Txd5 68.Rxd5 g2 69.d8=D."
      },
      {
        "kind": "move",
        "fen": "7R/8/1p1kp3/p2r3p/3PKP2/1P6/P7/8 w - - 16 53",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h8d8"
        ],
        "explain": "La línea: 53.Td8+ Rc6 54.Txd5 exd5+ 55.Rf5."
      },
      {
        "kind": "move",
        "fen": "8/8/4pkp1/p2r1p1p/R4K1P/1P4P1/P4P2/8 b - - 5 42",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5d3"
        ],
        "explain": "La línea: 42…Td3 43.Txa5 e5+ 44.Txe5 Td4+ 45.Re3 Rxe5."
      },
      {
        "kind": "move",
        "fen": "r4k2/2PK1pp1/8/7p/8/1P4P1/8/8 w - - 7 51",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b3b4"
        ],
        "explain": "La línea: 51.b4 Te8 52.b5."
      },
      {
        "kind": "move",
        "fen": "4k3/1p4r1/p2PKR2/P1p3pp/8/8/1P6/8 w - - 2 49",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f6h6"
        ],
        "explain": "La línea: 49.Th6 Tg8 50.d7+ Rd8 51.Rf7 Rxd7 52.Rxg8."
      }
    ],
    "bank": {
      "themes": [
        "rookEndgame"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C08",
    "part": 5,
    "num": 8,
    "title": "Finales de alfil, de caballo y mixtos",
    "summary": [
      "Alfil contra caballo con peones en los dos flancos: suele ganar el alfil.",
      "Finales de caballos: se parecen a los de peones; el rey activo y los pasados deciden.",
      "Alfiles del mismo color: el peón pasado alejado y la mala posición de los peones rivales deciden."
    ],
    "pages": [
      {
        "text": "Repaso de la Parte 4 con un nivel más:\n• FINALES DE CABALLOS: el caballo no pierde tiempos fácilmente, así que se juegan como finales de peones: rey activo, peones pasados, zugzwang.\n• ALFILES DEL MISMO COLOR: ataca los peones rivales que estén en casillas del color de tu alfil y fija los suyos en ese color.\n• ALFIL CONTRA CABALLO: abre la posición si tienes el alfil; ciérrala y busca casillas fuertes si tienes el caballo."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan blancas. Final de piezas menores.\n\nLa solución: 48.Rxe4 c2 49.Ce5+ Rxe7 50.Cd3 Rd6 51.Rd4. Pulsa «Ver jugada» para verla.",
        "fen": "8/2pkP3/1pN5/1P1P2p1/p3n2p/2pK3P/6P1/8 w - - 0 48",
        "demo": [
          "d3e4",
          "c3c2",
          "c6e5",
          "d7e7",
          "e5d3",
          "e7d6",
          "e4d4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2200). Juegan negras. Final de piezas menores.\n\nLa solución: 45…f3 46.Rg1 g3 47.Cc4 f2+ 48.Rf1 h2. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/8/8/N7/P4pp1/7p/8/7K b - - 1 45",
        "demo": [
          "f4f3",
          "h1g1",
          "g4g3",
          "a5c4",
          "f3f2",
          "g1f1",
          "h3h2"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/1N6/8/1p1k4/2n4P/6K1/6P1/8 b - - 1 51",
        "tryIt": {
          "kind": "move",
          "fen": "8/1N6/8/1p1k4/2n4P/6K1/6P1/8 b - - 1 51",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "b5b4"
          ],
          "explain": "La línea: 51…b4 52.h5 b3 53.h6 Ce5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "6b1/6P1/8/p7/4K3/2pB4/1kP5/8 b - - 4 54",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a5a4"
        ],
        "explain": "La línea: 54…a4 55.Rd4 a3 56.Ac4 a2 57.Axg8 a1=D."
      },
      {
        "kind": "move",
        "fen": "8/p2k2p1/1ppPpp1p/4PP2/1P1KB2P/P5P1/8/5b2 w - - 0 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5e6"
        ],
        "explain": "La línea: 33.fxe6+ Rxe6 34.Af5+ Rxf5 35.d7."
      },
      {
        "kind": "move",
        "fen": "8/pp6/6k1/3KP1pp/5n2/1P6/P3N2P/8 w - - 1 34",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e2f4"
        ],
        "explain": "La línea: 34.Cxf4+ gxf4 35.Re4 f3 36.Rxf3."
      },
      {
        "kind": "move",
        "fen": "8/8/8/2k1np1N/p2p4/3P2P1/2K2P1P/8 b - - 0 54",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5d3"
        ],
        "explain": "La línea: 54…Cxd3 55.Rxd3 a3."
      },
      {
        "kind": "move",
        "fen": "8/n1p5/P3p3/1P3kp1/1KP2p2/8/5P1P/8 w - - 5 45",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c4c5"
        ],
        "explain": "La línea: 45.c5 Cc8 46.Ra5 e5 47.b6."
      },
      {
        "kind": "move",
        "fen": "3b4/7p/7k/p1B2p2/2P5/1P4P1/8/3K4 w - - 0 39",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c5d6"
        ],
        "explain": "La línea: 39.Ad6 Rg5 40.c5 Rf6 41.c6."
      }
    ],
    "bank": {
      "themes": [
        "bishopEndgame",
        "knightEndgame"
      ],
      "maxRating": 2400,
      "count": 6
    }
  },
  {
    "id": "P5C09",
    "part": 5,
    "num": 9,
    "title": "Las posiciones de finales que todo jugador fuerte sabe",
    "summary": [
      "Rey y peón, Lucena, Philidor, alfil equivocado, dama contra peón: la base que ya tienes.",
      "Añade: torre contra alfil (normalmente tablas), torre y alfil contra torre (Philidor de Philidor), dama contra torre (gana).",
      "Conocer el final teórico te dice a qué posición llevar la partida."
    ],
    "pages": [
      {
        "text": "Ya conoces la base: rey y peón contra rey, regla del cuadrado, oposición, Lucena, Philidor, alfil equivocado, dama contra peón en séptima.\n\nOtras posiciones que un jugador de 2300 sabe evaluar sin calcular:\n• Torre contra alfil: normalmente tablas (el rey defensor va a la esquina del color contrario al alfil).\n• Torre contra caballo: tablas si el caballo está cerca del rey.\n• Dama contra torre: gana la dama, con técnica.\n• Torre y alfil contra torre: normalmente tablas, aunque hay que saber defender."
      },
      {
        "text": "Para qué sirve: durante la partida, cuando simplifiques, sabrás si el final al que vas es ganado o tablas sin calcularlo todo. Los ejercicios son finales de alto nivel de partidas reales."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2200). Juegan blancas. Final teórico: piensa en la posición objetivo.\n\nLa solución: 39.g7 Tg3 40.Te4+ Rc3 41.Tg4. Pulsa «Ver jugada» para verla.",
        "fen": "8/4R3/p5P1/8/P2k3p/3p1P1r/8/4K3 w - - 0 39",
        "demo": [
          "g6g7",
          "h3g3",
          "e7e4",
          "d4c3",
          "e4g4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2350). Juegan blancas. Final teórico: piensa en la posición objetivo.\n\nLa solución: 37.Td1 Ta1 38.Txa1. Pulsa «Ver jugada» para verla.",
        "fen": "5k2/pp6/2p1pP2/4P1R1/7r/8/r7/5RK1 w - - 0 37",
        "demo": [
          "f1d1",
          "a2a1",
          "d1a1"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/2p5/1p2pk1p/p1p3p1/P1P1K2P/1P3PP1/8/8 w - - 0 33",
        "tryIt": {
          "kind": "move",
          "fen": "8/2p5/1p2pk1p/p1p3p1/P1P1K2P/1P3PP1/8/8 w - - 0 33",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "h4g5"
          ],
          "explain": "La línea: 33.hxg5+ hxg5 34.g4 c6 35.f4 gxf4 36.Rxf4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "1R6/4pk2/3p4/8/1R3P2/p3K3/1p6/r7 b - - 3 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3a2"
        ],
        "explain": "La línea: 40…a2 41.Txb2 Te1+."
      },
      {
        "kind": "move",
        "fen": "8/p4p1p/4k3/1p6/2p1pK2/1P6/P4PPP/8 w - - 0 31",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b3c4"
        ],
        "explain": "La línea: 31.bxc4 bxc4 32.Rxe4 Rd6 33.Rd4."
      },
      {
        "kind": "move",
        "fen": "8/2p5/1p3pp1/pPkPp2p/P3P1P1/2PK3P/8/8 b - - 0 34",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5h4"
        ],
        "explain": "La línea: 34…h4 35.Rc2 Rc4 36.Rd2 Rb3 37.d6 cxd6 38.g5 fxg5."
      },
      {
        "kind": "move",
        "fen": "2k5/7p/1P4p1/3P1p2/4r3/1R1K4/8/8 w - - 1 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5d6"
        ],
        "explain": "La línea: 47.d6 Te6 48.d7+ Rxd7 49.b7."
      },
      {
        "kind": "move",
        "fen": "8/p4p2/1p1k1r2/5PK1/3p2pP/P1R5/1P6/8 w - - 0 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3c1"
        ],
        "explain": "La línea: 40.Tc1 Rd5 41.Rxf6."
      },
      {
        "kind": "move",
        "fen": "7r/8/8/3P1kp1/P2R1p2/3K4/1P6/8 b - - 2 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g5g4"
        ],
        "explain": "La línea: 35…g4 36.d6 g3."
      }
    ],
    "bank": {
      "themes": [
        "pawnEndgame",
        "rookEndgame",
        "queenEndgame"
      ],
      "maxRating": 2550,
      "count": 6
    }
  },
  {
    "id": "P5C10",
    "part": 5,
    "num": 10,
    "title": "Con blancas: la Siciliana Abierta",
    "summary": [
      "2.Cf3 y 3.d4: abres el centro y juegas con ventaja de desarrollo.",
      "Contra la Najdorf y el Dragón, el Ataque Inglés/Yugoslavo: Ae3, f3, Dd2, O-O-O y g4-h4.",
      "Con enroques opuestos, la carrera de ataques: cada tiempo cuenta."
    ],
    "pages": [
      {
        "text": "Con 2000 de ELO llega el momento de la SICILIANA ABIERTA, la apertura más rica y combativa. 2.Cf3 y 3.d4: abres el centro, tienes más espacio y desarrollo; las negras tienen la columna c y la mayoría central.",
        "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "prompt": "Abre el centro",
          "accept": [
            "d2d4"
          ]
        }
      },
      {
        "text": "Contra la NAJDORF (5…a6), el ATAQUE INGLÉS: 6.Ae3, f3, Dd2, O-O-O y avalancha g4-h4-g5. Es un esquema que sirve contra casi todo.",
        "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
          "prompt": "Ataque Inglés",
          "accept": [
            "c1e3"
          ]
        }
      },
      {
        "text": "Posición típica: enroques opuestos. Tu plan: g4-g5 echando al caballo de f6 y abriendo líneas. El de las negras: …b5-b4 y ataque en la columna c. Gana quien llega antes.",
        "fen": "r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - - 5 11",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - - 5 11",
          "prompt": "Lanza el ataque",
          "accept": [
            "g2g4",
            "f1e2",
            "c1b1"
          ]
        }
      },
      {
        "text": "Contra el DRAGÓN (5…g6), el ATAQUE YUGOSLAVO: Ae3, f3, Dd2, Ac4 u O-O-O, y luego Ah6 para cambiar el alfil del dragón y h4-h5 para abrir la columna h.",
        "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
          "prompt": "Yugoslavo",
          "accept": [
            "c1e3"
          ]
        }
      },
      {
        "text": "Posición del Yugoslavo: ahora O-O-O o Ac4, y después Ah6 y h4-h5.",
        "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 3 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 3 9",
          "prompt": "Sigue el plan",
          "accept": [
            "e1c1",
            "f1c4",
            "g2g4"
          ]
        }
      },
      {
        "text": "Contra la SVESHNIKOV (2…Cc6 … 5…e5): 6.Cdb5, d6 7.Ag5 a6 8.Ca3 b5 y la lucha por d5.",
        "fen": "r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
          "prompt": "Responde",
          "accept": [
            "d4b5",
            "d4f5"
          ]
        }
      },
      {
        "text": "Contra 2…e6 (Taimanov, Kan, Paulsen): desarrollo natural con Cc3, Ae2 o Ad3, O-O y f4.",
        "fen": "rnbqkbnr/pp1p1ppp/4p3/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "prompt": "Contra la Najdorf",
        "accept": [
          "c1e3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "prompt": "Contra el Dragón",
        "accept": [
          "c1e3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r2q1rk1/1p1nbppp/p2pbn2/4p3/4P3/1NN1BP2/PPPQ2PP/2KR1B1R w - - 5 11",
        "prompt": "Ataque",
        "accept": [
          "g2g4",
          "f1e2",
          "c1b1"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
        "prompt": "Contra la Sveshnikov",
        "accept": [
          "d4b5",
          "d4f5"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening",
        "kingsideAttack",
        "queensideAttack"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C11",
    "part": 5,
    "num": 11,
    "title": "Con negras: Española Cerrada y el Ataque Marshall",
    "summary": [
      "Contra 9.h3, …Ab7 y …Te8 (Zaitsev) o …Ca5 (Chigorin): presión sobre e4.",
      "El Marshall (8…d5): un peón por un ataque duradero contra el rey blanco.",
      "Si quieres algo más sólido, la Berlinesa (3…Cf6) lleva a finales muy resistentes."
    ],
    "pages": [
      {
        "text": "Tu repertorio con 1…e5 sube de nivel. En la Española Cerrada, tras 9.h3: la ZAITSEV (9…Ab7 y 10…Te8, presión sobre e4) o la CHIGORIN (9…Ca5, …c5 y …Dc7).",
        "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9",
          "prompt": "Elige tu sistema",
          "accept": [
            "c8b7",
            "c6a5",
            "c6b8",
            "h7h6"
          ]
        }
      },
      {
        "text": "EL ATAQUE MARSHALL: tras 7…O-O 8.c3, 8…d5!? Das un peón y a cambio tus piezas atacan al rey blanco. Es tan fuerte que muchos campeones evitan dejarlo jugar.",
        "fen": "r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b - - 0 8",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b - - 0 8",
          "prompt": "Ataque Marshall",
          "accept": [
            "d7d5",
            "d7d6"
          ]
        }
      },
      {
        "text": "Posición clave del Marshall: la dama negra en h3, el alfil de d6 apunta al rey, y llegan …Ag4, …Tae8 y …Te6-h6 o …f5. Las blancas tienen un peón de más pero tienen que defenderse con precisión.",
        "fen": "r1b2rk1/5ppp/p1pb4/1p1n4/3P4/1BP3Pq/PP3P1P/RNBQR1K1 w - - 1 15"
      },
      {
        "text": "Alternativa sólida: la BERLINESA, 3…Cf6. Tras 4.O-O Cxe4 5.d4 Cd6 llegas al final berlinés que estudiaste desde el otro lado: muy difícil de ganar para las blancas.",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
          "prompt": "Berlinesa",
          "accept": [
            "f6e4",
            "f8e7",
            "f8c5"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 b - - 0 9",
        "prompt": "Tras 9.h3",
        "accept": [
          "c8b7",
          "c6a5",
          "c6b8",
          "h7h6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b - - 0 8",
        "prompt": "Elige",
        "accept": [
          "d7d5",
          "d7d6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
        "prompt": "Berlinesa",
        "accept": [
          "f6e4",
          "f8e7",
          "f8c5"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C12",
    "part": 5,
    "num": 12,
    "title": "Con negras contra 1.d4: GDR a fondo, Catalana, 1.c4 y 1.Cf3",
    "summary": [
      "Contra la Catalana, toma en c4 y juega …a6, …b5 o …Ad7-c6 para defender el peón o devolverlo bien.",
      "Contra 1.c4 y 1.Cf3, mismo esquema …e6, …d5, …Cf6: buscarás llegar a tus estructuras.",
      "Siempre la misma idea: desarrollo sólido y luego …c5 o …e5."
    ],
    "pages": [
      {
        "text": "La CATALANA (3.g3) es la apertura favorita de Carlsen y Kramnik contra el GDR. El alfil de g2 presiona la gran diagonal. Tu respuesta: 3…d5, 4…Ae7, enroque y …dxc4.",
        "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq - 0 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq - 0 3",
          "prompt": "Contra la Catalana",
          "accept": [
            "d7d5",
            "f8b4"
          ]
        }
      },
      {
        "text": "Catalana Abierta: tras …dxc4 y 7.Dc2, juega 7…a6 con idea de …b5 o …Ad7-c6. Libera el alfil de c8 y discute la diagonal larga.",
        "fen": "rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - - 1 7",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - - 1 7",
          "prompt": "Sigue",
          "accept": [
            "a7a6",
            "b7b5",
            "b8c6"
          ]
        }
      },
      {
        "text": "Contra 1.c4 (Inglesa) y 1.Cf3 (Réti), juega con tu esquema: …e6, …d5, …Cf6, …Ae7. Muchas veces llegarás a posiciones de GDR o Catalana.",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq - 0 3"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR b KQkq - 0 3",
        "prompt": "Contra la Catalana",
        "accept": [
          "d7d5",
          "f8b4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PPQ1PPBP/RNB2RK1 b - - 1 7",
        "prompt": "Catalana Abierta",
        "accept": [
          "a7a6",
          "b7b5",
          "b8c6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/8/5NP1/PPPPPP1P/RNBQKB1R b KQkq - 0 2",
        "prompt": "Contra la Réti",
        "accept": [
          "g8f6",
          "c7c6",
          "e7e6"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C13",
    "part": 5,
    "num": 13,
    "title": "Estructuras de la Siciliana y de la India de Rey",
    "summary": [
      "Erizo/Scheveningen: las negras esperan con …a6, …b5, …Dc7 y golpean con …d5 o …b4.",
      "Las blancas atacan con f4-f5 o g4-g5 antes de que llegue el golpe central.",
      "India de Rey Mar del Plata: carrera entre c5 (blancas) y …g5-g4 (negras)."
    ],
    "pages": [
      {
        "text": "Aunque no juegues estas aperturas con los dos colores, te las vas a encontrar. Conocer su estructura te da el plan.\n\nSCHEVENINGEN: peones negros en d6 y e6 (el «pequeño centro»). Las negras son elásticas: …a6, …b5, …Ab7, …Dc7 y esperan el momento de …d5 o …e5. Las blancas atacan con f4, g4-g5 o f5.",
        "fen": "rnbq1rk1/1p2bppp/p2ppn2/8/3NPP2/2N5/PPP1B1PP/R1BQ1RK1 w - - 1 9",
        "marks": [
          "d6",
          "e6"
        ]
      },
      {
        "text": "INDIA DE REY, MAR DEL PLATA: cadenas cerradas. Las blancas atacan en el flanco de dama con c5 y Cb5; las negras, en el flanco de rey con …g5-g4. Las dos cosas a la vez: gana quien llega antes y con más fuerza.",
        "fen": "r1bq1rk1/ppp1n1bp/3p1np1/3Pp3/2P1Pp2/2NN1P2/PP1BB1PP/R2Q1RK1 w - - 0 13",
        "arrows": [
          "c4c5",
          "g7g5"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "rnbq1rk1/1p2bppp/p2ppn2/8/3NPP2/2N5/PPP1B1PP/R1BQ1RK1 w - - 1 9",
        "question": "Scheveningen. ¿Qué golpe central buscan las negras?",
        "options": [
          "…d5",
          "…h5",
          "…f5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "rnbq1rk1/1p2bppp/p2ppn2/8/3NPP2/2N5/PPP1B1PP/R1BQ1RK1 w - - 1 9",
        "question": "¿Y las blancas?",
        "options": [
          "f5 o g4-g5",
          "b4",
          "c4"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/ppp1n1bp/3p1np1/3Pp3/2P1Pp2/2NN1P2/PP1BB1PP/R2Q1RK1 w - - 0 13",
        "question": "Mar del Plata. ¿Plan de las negras?",
        "options": [
          "…g5-g4 contra el rey",
          "…c6 y …b5",
          "Cambiar damas"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/ppp1n1bp/3p1np1/3Pp3/2P1Pp2/2NN1P2/PP1BB1PP/R2Q1RK1 w - - 0 13",
        "question": "¿Plan de las blancas?",
        "options": [
          "c5 y abrir la columna c",
          "g4 en el flanco de rey",
          "Enroque largo"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "kingsideAttack",
        "queensideAttack"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C14",
    "part": 5,
    "num": 14,
    "title": "Partidas modelo I: Morphy y Anderssen",
    "summary": [
      "Desarrollo antes que material: Morphy gana con piezas que juegan contra piezas dormidas.",
      "Contra un rey en el centro, abre líneas aunque cueste material.",
      "Lo que cuenta no es el material que tienes, sino el que juega."
    ],
    "pages": [
      {
        "text": "Las partidas modelo son la mejor forma de aprender cómo piensan los grandes. En cada página, lee el comentario y pulsa «Ver jugada» para ver cómo sigue la partida. En los momentos clave, te toca a ti."
      },
      {
        "text": "PAUL MORPHY contra el Duque de Brunswick y el Conde Isouard, París 1858, durante una función de ópera. Es la partida más famosa para aprender desarrollo: Morphy no hace ni una jugada sin sentido.\n\n1.e4 e5 2.Cf3 d6 3.d4 Ag4?! 4.dxe5 Axf3 5.Dxf3 dxe5 6.Ac4: las negras han perdido tiempo y la pareja de alfiles.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "e2e4",
          "e7e5",
          "g1f3",
          "d7d6",
          "d2d4",
          "c8g4",
          "d4e5",
          "g4f3",
          "d1f3",
          "d6e5",
          "f1c4",
          "g8f6"
        ]
      },
      {
        "text": "7.Db3: ataque doble a f7 y b7. Las negras defienden con 7…De7, pero bloquean su propio alfil. Morphy sigue desarrollando: 8.Cc3 c6 9.Ag5 b5?",
        "fen": "rn1qkb1r/ppp2ppp/5n2/4p3/2B1P3/5Q2/PPP2PPP/RNB1K2R w KQkq - 2 7",
        "demo": [
          "f3b3",
          "d8e7",
          "b1c3",
          "c7c6",
          "c1g5",
          "b7b5"
        ]
      },
      {
        "text": "10.Cxb5! Morphy entrega piezas para abrir líneas contra un rey que no ha enrocado. 10…cxb5 11.Axb5+ Cbd7 12.O-O-O: todas las piezas blancas atacan; las negras están clavadas.",
        "fen": "rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10",
        "demo": [
          "c3b5",
          "c6b5",
          "c4b5",
          "b8d7",
          "e1c1",
          "a8d8"
        ]
      },
      {
        "text": "Ahora 13.Txd7! elimina un defensor clave.",
        "fen": "3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13",
        "demo": [
          "d1d7",
          "d8d7",
          "h1d1",
          "e7e6"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13",
          "prompt": "Elimina al defensor",
          "accept": [
            "d1d7"
          ]
        }
      },
      {
        "text": "Tras 13…Txd7 14.Td1 De6, llega 15.Axd7+ Cxd7 y el remate.",
        "fen": "4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15",
        "demo": [
          "b5d7",
          "f6d7"
        ]
      },
      {
        "text": "El final: mate en 2 con un sacrificio de dama.",
        "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
        "demo": [
          "b3b8",
          "d7b8",
          "d1d8"
        ],
        "tryIt": {
          "kind": "mate2",
          "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
          "prompt": "Mate en 2"
        }
      },
      {
        "text": "LA INMORTAL: Anderssen contra Kieseritzky, Londres 1851. Un Gambito de Rey del siglo XIX: las blancas entregan un alfil, las dos torres y la dama… y dan mate con las piezas menores.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "e2e4",
          "e7e5",
          "f2f4",
          "e5f4",
          "f1c4",
          "d8h4",
          "e1f1",
          "b7b5",
          "c4b5",
          "g8f6",
          "g1f3",
          "h4h6",
          "d2d3",
          "f6h5",
          "f3h4",
          "h6g5",
          "h4f5",
          "c7c6",
          "g2g4",
          "h5f6",
          "h1g1",
          "c6b5",
          "h2h4",
          "g5g6",
          "h4h5",
          "g6g5",
          "d1f3",
          "f6g8",
          "c1f4",
          "g5f6",
          "b1c3",
          "f8c5"
        ]
      },
      {
        "text": "Las negras se comen todo lo que encuentran, pero sus piezas no están desarrolladas. 17.Cd5! Dxb2 18.Ad6!! entrega las dos torres.",
        "fen": "rnb1k1nr/p2p1ppp/5q2/1pb2N1P/4PBP1/2NP1Q2/PPP5/R4KR1 w kq - 3 17",
        "demo": [
          "c3d5",
          "f6b2",
          "f4d6",
          "c5g1",
          "e4e5",
          "b2a1",
          "f1e2",
          "b8a6",
          "f5g7",
          "e8d8"
        ]
      },
      {
        "text": "Con el rey negro rodeado, Anderssen remata con sacrificio de dama: mate en 2.",
        "fen": "r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22",
        "demo": [
          "f3f6",
          "g8f6",
          "d6e7"
        ],
        "tryIt": {
          "kind": "mate2",
          "fen": "r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22",
          "prompt": "Mate en 2"
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13",
        "prompt": "Elimina al defensor",
        "accept": [
          "d1d7"
        ]
      },
      {
        "kind": "mate2",
        "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
        "prompt": "Mate en 2"
      },
      {
        "kind": "mate2",
        "fen": "r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22",
        "prompt": "Mate en 2"
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "exposedKing",
        "attackingF2F7"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C15",
    "part": 5,
    "num": 15,
    "title": "Partidas modelo II: Rubinstein y Fischer",
    "summary": [
      "Desarrollo sólido primero; la combinación llega sola cuando las piezas están bien.",
      "Sacrificar la dama es posible si las piezas que quedan coordinan.",
      "Un rey sin enrocar es un objetivo durante toda la partida."
    ],
    "pages": [
      {
        "text": "LA INMORTAL DE RUBINSTEIN: Rotlewi contra Rubinstein, Lodz 1907. Las negras juegan una apertura tranquila, desarrollan todo y, cuando las blancas se descuidan, la posición explota.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "d2d4",
          "d7d5",
          "g1f3",
          "e7e6",
          "e2e3",
          "c7c5",
          "c2c4",
          "b8c6",
          "b1c3",
          "g8f6",
          "d4c5",
          "f8c5",
          "a2a3",
          "a7a6",
          "b2b4",
          "c5d6",
          "c1b2",
          "e8g8",
          "d1d2",
          "d8e7",
          "f1d3",
          "d5c4",
          "d3c4",
          "b7b5",
          "c4d3",
          "f8d8",
          "d2e2",
          "c8b7",
          "e1g1",
          "c6e5",
          "f3e5",
          "d6e5",
          "f2f4",
          "e5c7",
          "e3e4",
          "a8c8",
          "e4e5",
          "c7b6"
        ]
      },
      {
        "text": "Las blancas han avanzado sus peones sin terminar de coordinar. 20…Cg4! apunta a h2. 21.Ae4 Dh4 22.g3 y ahora, la jugada genial.",
        "fen": "2rr2k1/1b2qppp/pb2pn2/1p2P3/1P3P2/P1NB4/1B2Q1PP/R4RK1 w - - 1 20",
        "demo": [
          "g1h1",
          "f6g4",
          "d3e4",
          "e7h4",
          "g2g3"
        ]
      },
      {
        "text": "Juegan negras: todos los alfiles negros apuntan al rey blanco.",
        "fen": "2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22",
        "demo": [
          "c8c3",
          "g3h4",
          "d8d2",
          "e2d2",
          "b7e4",
          "d2g2",
          "c3h3"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22",
          "prompt": "Encuentra la jugada genial",
          "accept": [
            "c8c3"
          ]
        }
      },
      {
        "text": "LA PARTIDA DEL SIGLO: Donald Byrne contra Bobby Fischer (13 años), Nueva York 1956.\n\nFischer juega la Grünfeld y aprovecha que el rey blanco no ha enrocado.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "g1f3",
          "g8f6",
          "c2c4",
          "g7g6",
          "b1c3",
          "f8g7",
          "d2d4",
          "e8g8",
          "c1f4",
          "d7d5",
          "d1b3",
          "d5c4",
          "b3c4",
          "c7c6",
          "e2e4",
          "b8d7",
          "a1d1",
          "d7b6",
          "c4c5",
          "c8g4"
        ]
      },
      {
        "text": "11…Ca4!! El caballo se ofrece porque, si 12.Cxa4, …Cxe4 y la dama y el alfil de e7 caen.",
        "fen": "r2q1rk1/pp2ppbp/1np2np1/2Q5/3PPBb1/2N2N2/PP3PPP/3RKB1R w K - 5 11",
        "demo": [
          "f4g5",
          "b6a4",
          "c5a3",
          "a4c3",
          "b2c3",
          "f6e4",
          "g5e7",
          "d8b6",
          "f1c4",
          "e4c3",
          "e7c5",
          "f8e8",
          "e1f1"
        ]
      },
      {
        "text": "El momento más famoso: Fischer abandona la dama.",
        "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17",
        "demo": [
          "g4e6"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17",
          "prompt": "La jugada del siglo",
          "accept": [
            "g4e6"
          ]
        }
      },
      {
        "text": "Tras 18.Axb6 Axc4+ llega un MOLINO: jaques del caballo a la descubierta que se comen todo. Al final Fischer tiene torre, dos alfiles y caballo por la dama, y lo convierte en mate.",
        "fen": "r3r1k1/pp3pbp/1qp1b1p1/2B5/2BP4/Q1n2N2/P4PPP/3R1K1R w - - 4 18",
        "demo": [
          "c5b6",
          "e6c4",
          "f1g1",
          "c3e2",
          "g1f1",
          "e2d4",
          "f1g1",
          "d4e2",
          "g1f1",
          "e2c3",
          "f1g1",
          "a7b6",
          "a3b4",
          "a8a4",
          "b4b6",
          "c3d1",
          "h2h3",
          "a4a2",
          "g1h2",
          "d1f2",
          "h1e1",
          "e8e1",
          "b6d8",
          "g7f8",
          "f3e1",
          "c4d5",
          "e1f3",
          "f2e4",
          "d8b8",
          "b7b5",
          "h3h4",
          "h7h5",
          "f3e5",
          "g8g7",
          "h2g1",
          "f8c5",
          "g1f1",
          "e4g3",
          "f1e1",
          "c5b4",
          "e1d1",
          "d5b3",
          "d1c1",
          "g3e2",
          "c1b1",
          "e2c3",
          "b1c1",
          "a2c2"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22",
        "prompt": "Encuentra la jugada genial",
        "accept": [
          "c8c3"
        ]
      },
      {
        "kind": "move",
        "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17",
        "prompt": "La jugada del siglo",
        "accept": [
          "g4e6"
        ]
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "kingsideAttack",
        "discoveredCheck"
      ],
      "maxRating": 2300,
      "count": 6
    }
  },
  {
    "id": "P5C16",
    "part": 5,
    "num": 16,
    "title": "Examen de la Parte 5",
    "summary": [
      "Iniciativa, dinámica y cálculo profundo.",
      "Defensa y finales técnicos de nivel experto.",
      "Repertorio de experto: Siciliana Abierta, Española Cerrada, Marshall, Catalana."
    ],
    "pages": [
      {
        "text": "Has terminado la Parte 5: ya juegas como un experto. El examen: ejercicios de nivel 2300 y una partida contra el entrenador a nivel 2300."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2kr4/ppp1ppb1/2q1r2p/2P3p1/P1PP4/6NP/5PP1/R2Q1RK1 w - - 1 26",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d4d5"
        ],
        "explain": "La línea: 26.d5 Dxc5 27.Dg4 Axa1 28.Txa1."
      },
      {
        "kind": "move",
        "fen": "r5k1/ppb1Q2p/2p1P1p1/2Pp1b2/NP6/8/PB1NqrPP/R1KR4 b - - 0 24",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e2d2"
        ],
        "explain": "La línea: 24…Dxd2+ 25.Txd2 Tf1+ 26.Td1 Af4#."
      },
      {
        "kind": "move",
        "fen": "2r3qk/p6p/PpR1n3/1P1pPp1B/3b1B2/7P/7K/5Q2 w - - 6 37",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5f7"
        ],
        "explain": "La línea: 37.Af7 Txc6 38.Axg8 Tc2+ 39.Rh1."
      },
      {
        "kind": "move",
        "fen": "8/2P5/1krQ4/1b6/2r5/7P/6PK/8 w - - 11 50",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c7c8n"
        ],
        "explain": "La línea: 50.c8=C+ Ra6 51.Da3+ Ta4 52.Df8."
      },
      {
        "kind": "move",
        "fen": "8/2R1R1pp/5pk1/1p6/5P2/1P1r1K2/r4P1P/8 w - - 2 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3e4"
        ],
        "explain": "La línea: 33.Re4 f5+ 34.Rxd3."
      },
      {
        "kind": "move",
        "fen": "8/8/8/p1p5/1k1p2p1/1P1P2P1/PK6/8 w - - 10 46",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a2a4"
        ],
        "explain": "La línea: 46.a4 c4 47.dxc4."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "defensiveMove",
        "rookEndgame",
        "long",
        "quietMove"
      ],
      "maxRating": 2400,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (nivel 2300)",
      "maxMoves": 200,
      "elo": 2300,
      "win": true
    }
  }
]
