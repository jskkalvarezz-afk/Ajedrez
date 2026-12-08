import type { Chapter } from './types'

// Parte 2: Táctica que gana (800 → 1200). Generado con scripts de apoyo; los ejemplos
// y ejercicios marcados como «partida real» salen de la base pública de problemas de Lichess (CC0).

export const PART2: Chapter[] = [
  {
    "id": "P2C01",
    "part": 2,
    "num": 1,
    "title": "Jaques, capturas y amenazas: tu rutina de 10 segundos",
    "summary": [
      "Antes de jugar, mira todos los jaques, todas las capturas y todas las amenazas.",
      "Hazlo para ti y también para el rival.",
      "Juega la jugada más forzada primero: jaque, luego captura, luego amenaza."
    ],
    "pages": [
      {
        "text": "Entre 800 y 1200 de ELO casi todas las partidas se ganan con táctica: una jugada que gana material o da mate porque el rival no la vio.\n\nLos jugadores fuertes no son más listos: miran más jugadas. Esta parte del libro te enseña a mirar."
      },
      {
        "text": "La rutina JCA, en este orden:\n\n1. Jaques: ¿qué jaques puedo dar? Son las jugadas más forzadas.\n2. Capturas: ¿qué puedo capturar? ¿Gano material después de todas las recapturas?\n3. Amenazas: ¿qué jugada ataca algo valioso o amenaza mate?\n\nY después, lo mismo desde el lado del rival: ¿qué jaques, capturas y amenazas tiene él?"
      },
      {
        "text": "Primer ejemplo (partida real, nivel 850). Juegan blancas. Haz la rutina: mira los jaques y las capturas.\n\nLa solución: 19.Dxc8#. Pulsa «Ver jugada» para verla.",
        "fen": "Q1b1k3/p1pp1p1r/1p5p/4P1p1/2q2p2/B7/P1P3PP/1R1n3K w - - 0 19",
        "demo": [
          "a8c8"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 950). Juegan negras. Busca la jugada que ataca dos cosas a la vez.\n\nLa solución: 40…Cg4+ 41.Rg1 Cxe5. Pulsa «Ver jugada» para verla.",
        "fen": "2b1k1r1/1p3p2/p1p1q2n/2PpQ3/3PpP1N/4P1P1/PP3K2/5N1R b - - 5 40",
        "demo": [
          "h6g4",
          "f2g1",
          "g4e5"
        ]
      },
      {
        "text": "Pruébalo: haz la rutina JCA y encuentra la mejor jugada.",
        "fen": "3r2k1/1b2b3/7p/p3PBp1/2rp4/P5PP/1B6/R2R2K1 w - - 1 30",
        "tryIt": {
          "kind": "move",
          "fen": "3r2k1/1b2b3/7p/p3PBp1/2rp4/P5PP/1B6/R2R2K1 w - - 1 30",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f5e6"
          ],
          "explain": "La línea: 30.Ae6+ Rh7 31.Axc4."
        }
      },
      {
        "text": "En partidas de 10 minutos tienes unos 15 segundos por jugada de media. La rutina JCA cuesta 10 segundos al principio y 3 cuando se vuelve automática. Es la mejor inversión de tiempo de la partida."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r2r4/pp2kp1p/4pn2/1BqPn1p1/8/P1N4P/1P1QNP2/R4RK1 b - - 0 17",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5f3"
        ],
        "explain": "La línea: 17…Cf3+ 18.Rg2 Cxd2."
      },
      {
        "kind": "mate2",
        "fen": "8/Q2nkppp/p2rq3/4R3/8/6B1/PP3PPP/3R2K1 b - - 0 29",
        "explain": "La línea: 29…Txd1+ 30.Te1 Txe1#."
      },
      {
        "kind": "mate2",
        "fen": "2R2R2/p4ppk/1p5p/5P1K/1P2p1P1/P6P/5q2/8 b - - 3 35",
        "explain": "La línea: 35…g6+ 36.fxg6+ fxg6#."
      },
      {
        "kind": "move",
        "fen": "r5k1/p5pp/5Rq1/2N5/6n1/3P1PP1/PPP3K1/R2Q4 b - - 0 22",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g4e3"
        ],
        "explain": "La línea: 22…Ce3+ 23.Rf2 Cxd1+."
      },
      {
        "kind": "mate2",
        "fen": "8/8/6pk/1N2P3/P4Q1K/1P3P1P/6q1/8 b - - 2 49",
        "explain": "La línea: 49…g5+ 50.Dxg5+ Dxg5#."
      },
      {
        "kind": "mate2",
        "fen": "8/5r1k/8/1p4p1/2pB1q1p/P1P4P/1P2Q1P1/6K1 w - - 0 41",
        "explain": "La línea: 41.Dh5+ Rg8 42.Dh8#."
      }
    ],
    "bank": {
      "themes": [
        "fork",
        "hangingPiece",
        "mateIn2"
      ],
      "maxRating": 1200,
      "count": 6
    }
  },
  {
    "id": "P2C02",
    "part": 2,
    "num": 2,
    "title": "La clavada",
    "summary": [
      "Clavada: una pieza no puede moverse porque detrás hay algo más valioso.",
      "Absoluta (detrás está el rey): la pieza no puede moverse nunca.",
      "A una pieza clavada se la ataca con más piezas, sobre todo con peones."
    ],
    "pages": [
      {
        "text": "Una CLAVADA ocurre cuando un alfil, una torre o una dama atacan una pieza que no puede apartarse porque detrás hay otra más valiosa.\n\nAquí el alfil de b5 clava el caballo de c6 al rey: el caballo no puede moverse, porque dejaría al rey en jaque. Es una clavada ABSOLUTA.",
        "fen": "4k3/8/2n5/1B6/8/8/8/4K3 w - - 0 1",
        "arrows": [
          "b5e8"
        ],
        "marks": [
          "c6"
        ]
      },
      {
        "text": "Si detrás está la dama (o una torre), la clavada es RELATIVA: la pieza puede moverse, pero se pierde lo de atrás.\n\nGambito de Dama: 1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Ag5. El alfil clava el caballo de f6 a la dama de d8.",
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        "arrows": [
          "g5d8"
        ],
        "marks": [
          "f6"
        ]
      },
      {
        "text": "Cómo se aprovecha una clavada:\n\n• Ataca la pieza clavada con más piezas de las que la defienden.\n• Mejor todavía, atácala con un peón: no puede escapar.\n\nAquí el peón avanza a d5 y el caballo clavado de c6 se pierde.",
        "fen": "4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1",
        "arrows": [
          "d4d5"
        ],
        "marks": [
          "c6"
        ],
        "demo": [
          "d4d5"
        ]
      },
      {
        "text": "Primer ejemplo (partida real, nivel 850). Juegan blancas. Busca una pieza rival que no pueda moverse.\n\nLa solución: 33.Txd5+ Dxd5 34.Txd5+. Pulsa «Ver jugada» para verla.",
        "fen": "2rn4/3k1p2/4p3/ppqpP3/6Q1/8/3R1P2/3R2K1 w - - 0 33",
        "demo": [
          "d2d5",
          "c5d5",
          "d1d5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 950). Juegan negras. Busca la clavada.\n\nLa solución: 14…Ab4 15.Dxb4 Dxb4+. Pulsa «Ver jugada» para verla.",
        "fen": "r3kb1r/pp3ppp/4p3/q2pP3/3P4/7P/PP1QBPP1/R3K2R b KQkq - 2 14",
        "demo": [
          "f8b4",
          "d2b4",
          "a5b4"
        ]
      },
      {
        "text": "Pruébalo: encuentra la clavada que gana material.",
        "fen": "r6r/p1p1k1pp/3b1q2/1Q2p3/7P/8/PP3PP1/nNB2RK1 w - - 0 16",
        "tryIt": {
          "kind": "move",
          "fen": "r6r/p1p1k1pp/3b1q2/1Q2p3/7P/8/PP3PP1/nNB2RK1 w - - 0 16",
          "prompt": "Clava y gana",
          "accept": [
            "c1g5"
          ],
          "explain": "La línea: 16.Ag5 Dxg5 17.hxg5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "1k6/1p6/3N1b1p/1P1Pp1pP/1K2P1P1/8/8/8 b - - 2 36",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "f6e7"
        ],
        "explain": "La línea: 36…Ae7 37.Ra5 Axd6."
      },
      {
        "kind": "move",
        "fen": "r1b1r1k1/ppp3pp/1b6/4B1q1/3PQ3/2P5/PP4PP/1K1R1B1R b - - 2 15",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "c8f5"
        ],
        "explain": "La línea: 15…Af5 16.Dxf5 Dxf5+."
      },
      {
        "kind": "move",
        "fen": "8/7p/4p1p1/p3k3/P3p3/1rP4P/1p4P1/1R1B2K1 b - - 2 41",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "b3c3"
        ],
        "explain": "La línea: 41…Txc3 42.Txb2 Tc1 43.Rf2 Txd1."
      },
      {
        "kind": "move",
        "fen": "r3n1k1/1b4p1/p4pP1/1p6/2n1PP2/8/PPR3Q1/1N3KBr b - - 2 34",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "c4e3"
        ],
        "explain": "La línea: 34…Ce3+ 35.Rf2 Cxg2."
      },
      {
        "kind": "move",
        "fen": "4kr2/5p2/4b1P1/4Q1K1/2P2R2/1P4P1/8/2q5 b - - 8 57",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "f7f6"
        ],
        "explain": "La línea: 57…f6+ 58.Dxf6 Txf6."
      },
      {
        "kind": "move",
        "fen": "1r4k1/2p2p2/1p1pr2p/1P4q1/2Pp4/P2P4/3QP3/R3R2K w - - 0 25",
        "prompt": "Aprovecha la clavada",
        "accept": [
          "e1g1"
        ],
        "explain": "La línea: 25.Tg1 Rh7 26.Txg5."
      }
    ],
    "bank": {
      "themes": [
        "pin"
      ],
      "maxRating": 1250,
      "count": 6
    }
  },
  {
    "id": "P2C03",
    "part": 2,
    "num": 3,
    "title": "La ensartada",
    "summary": [
      "Ensartada: atacas una pieza valiosa y, al apartarse, cae la de detrás.",
      "Es una clavada al revés: lo valioso va delante.",
      "Aparece mucho en los finales de torres: rey y torre en la misma línea."
    ],
    "pages": [
      {
        "text": "La ENSARTADA es una clavada al revés: atacas una pieza muy valiosa (a menudo el rey) y, cuando se aparta, capturas la que estaba detrás.\n\nAquí Th5+ da jaque al rey de e5. El rey tiene que salir de la fila 5 y la torre de a5 cae.",
        "fen": "8/8/8/r3k3/8/8/8/4K2R w - - 0 1",
        "arrows": [
          "h1h5",
          "h5a5"
        ],
        "demo": [
          "h1h5",
          "e5d4",
          "h5a5"
        ]
      },
      {
        "text": "Dónde buscarla: cuando el rey rival y otra pieza suya (dama o torre) están en la misma fila, columna o diagonal, mira si puedes dar jaque por esa línea.\n\nEn los finales de torres pasa todo el rato: un rey en la misma columna que su torre es una invitación."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 800). Juegan negras. Mira qué piezas rivales están en la misma línea.\n\nLa solución: 42…Tb7+ 43.Rc6 Txb2. Pulsa «Ver jugada» para verla.",
        "fen": "8/7r/5kp1/1K4p1/p5P1/P7/1R5P/8 b - - 7 42",
        "demo": [
          "h7b7",
          "b5c6",
          "b7b2"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 950). Juegan negras. Busca el jaque que ensarta.\n\nLa solución: 81…Tf3+ 82.Rg4 Txf8. Pulsa «Ver jugada» para verla.",
        "fen": "5R2/2k5/2P5/5K2/8/2r5/8/8 b - - 4 81",
        "demo": [
          "c3f3",
          "f5g4",
          "f3f8"
        ]
      },
      {
        "text": "Pruébalo: encuentra la ensartada.",
        "fen": "r5k1/1p2npp1/3N4/2npP1N1/2p4P/r1P1R3/2B5/2K3R1 b - - 3 37",
        "tryIt": {
          "kind": "move",
          "fen": "r5k1/1p2npp1/3N4/2npP1N1/2p4P/r1P1R3/2B5/2K3R1 b - - 3 37",
          "prompt": "Ensarta y gana",
          "accept": [
            "a3a1"
          ],
          "explain": "La línea: 37…Ta1+ 38.Rd2 Txg1."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/7k/2R2K1P/8/5P2/8/8/6r1 b - - 8 74",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "g1g6"
        ],
        "explain": "La línea: 74…Tg6+ 75.Rf7 Txc6."
      },
      {
        "kind": "move",
        "fen": "8/2k5/1b3pp1/1P1p1p1p/3P1P1P/2K3P1/8/4N3 b - - 1 43",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "b6a5"
        ],
        "explain": "La línea: 43…Aa5+ 44.Rd3 Axe1."
      },
      {
        "kind": "move",
        "fen": "8/p3kNp1/1p2b1Pp/3p2r1/8/P4p2/1P3P2/2Q2K2 b - - 3 37",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "e6h3"
        ],
        "explain": "La línea: 37…Ah3+ 38.Re1 Tg1+ 39.Rd2 Txc1."
      },
      {
        "kind": "move",
        "fen": "2k5/1p2pR2/1Bp2bp1/8/8/8/P1Pr1PK1/8 w - - 1 28",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "f7f8"
        ],
        "explain": "La línea: 28.Tf8+ Rd7 29.Td8+ Re6 30.Txd2."
      },
      {
        "kind": "move",
        "fen": "8/8/4Q3/8/P7/4K3/1k6/3q4 b - - 0 66",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "d1e1"
        ],
        "explain": "La línea: 66…De1+ 67.Rd3 Dxe6."
      },
      {
        "kind": "move",
        "fen": "8/8/8/5K2/8/7R/r7/4k3 w - - 14 69",
        "prompt": "Encuentra la ensartada",
        "accept": [
          "h3h1"
        ],
        "explain": "La línea: 69.Th1+ Rd2 70.Th2+ Re3 71.Txa2."
      }
    ],
    "bank": {
      "themes": [
        "skewer"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C04",
    "part": 2,
    "num": 4,
    "title": "Ataque a la descubierta y jaque doble",
    "summary": [
      "Al mover una pieza, la de detrás puede quedar atacando: es un ataque a la descubierta.",
      "Si la pieza que se aparta también ataca algo, el rival no puede defender las dos cosas.",
      "Jaque doble: dos piezas dan jaque a la vez; solo se sale moviendo el rey."
    ],
    "pages": [
      {
        "text": "En el ATAQUE A LA DESCUBIERTA mueves una pieza que tapaba la línea de otra. La de detrás ataca de golpe.\n\nAquí el caballo de e2 tapa la torre de e1. Si el caballo se va a c3 y captura la dama, la torre da jaque al rey de e8: es un jaque a la descubierta. Las negras tienen que atender el jaque y la dama está perdida.",
        "fen": "4k3/8/8/8/8/2q5/4N3/4R1K1 w - - 0 1",
        "arrows": [
          "e2c3",
          "e1e8"
        ],
        "demo": [
          "e2c3"
        ]
      },
      {
        "text": "Lo más peligroso del ataque a la descubierta: la pieza que se aparta puede ir a cualquier sitio, incluso a una casilla atacada, porque el rival tiene que ocuparse primero del jaque.\n\nCuando dos piezas dan jaque a la vez, es un JAQUE DOBLE. No se puede tapar ni capturar las dos: el rey tiene que moverse. Muchas veces es mate."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 900). Juegan negras. Busca qué pieza tuya está tapando a otra.\n\nLa solución: 17…Cxe4 18.dxe4 Axg5. Pulsa «Ver jugada» para verla.",
        "fen": "r3k2r/p1p1bp2/1pqp1n2/4p1Bp/2P1N3/PQ1P1PP1/5PKP/1R3R2 b kq - 1 17",
        "demo": [
          "f6e4",
          "d3e4",
          "e7g5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1000). Juegan blancas. Busca un jaque doble.\n\nLa solución: 34.dxe5+ Rxe5 35.Txd8. Pulsa «Ver jugada» para verla.",
        "fen": "3r4/1pp5/3k4/p3pPpp/2pP4/P1P1K3/1P1R3P/8 w - - 0 34",
        "demo": [
          "d4e5",
          "d6e5",
          "d2d8"
        ]
      },
      {
        "text": "Pruébalo: encuentra el ataque a la descubierta.",
        "fen": "r1b1k2r/ppq2ppp/2pp4/4n1b1/8/1NNBR3/PPPQ1PPP/R5K1 w kq - 7 14",
        "tryIt": {
          "kind": "move",
          "fen": "r1b1k2r/ppq2ppp/2pp4/4n1b1/8/1NNBR3/PPPQ1PPP/R5K1 w kq - 7 14",
          "prompt": "Ataque a la descubierta",
          "accept": [
            "e3e5"
          ],
          "explain": "La línea: 14.Txe5+ dxe5 15.Dxg5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r2q1rk1/1pp1ppbp/1p4p1/3Pn3/2P3b1/2N2N2/PP2B1PP/R2QK2R w KQ - 0 13",
        "prompt": "Encuentra la descubierta",
        "accept": [
          "f3e5"
        ],
        "explain": "La línea: 13.Cxe5 Axe5 14.Axg4."
      },
      {
        "kind": "move",
        "fen": "3rr1k1/pp2qpp1/2pQb2p/2P1P3/8/8/P4PPP/3RR1K1 w - - 6 24",
        "prompt": "Encuentra la descubierta",
        "accept": [
          "d6e7"
        ],
        "explain": "La línea: 24.Dxe7 Txe7 25.Txd8+."
      },
      {
        "kind": "move",
        "fen": "4rrk1/1p1q2p1/p6p/2PN4/3Q4/P3p2P/1P4P1/2R4K w - - 0 27",
        "prompt": "Encuentra la descubierta",
        "accept": [
          "d5f6"
        ],
        "explain": "La línea: 27.Cf6+ Txf6 28.Dxd7."
      },
      {
        "kind": "move",
        "fen": "2k2r2/ppp3b1/3p4/6p1/P1b1P1n1/1PN2B2/2P2R2/2K5 w - - 0 26",
        "prompt": "Encuentra la descubierta",
        "accept": [
          "f3g4"
        ],
        "explain": "La línea: 26.Axg4+ Rd8 27.Txf8+ Axf8 28.bxc4."
      },
      {
        "kind": "move",
        "fen": "r1bq1rk1/pp3pbp/3p1np1/2p1N3/5B2/2PBP2P/PP1N1PP1/R2QK2R b KQ - 0 10",
        "prompt": "Encuentra la descubierta",
        "accept": [
          "d6e5"
        ],
        "explain": "La línea: 10…dxe5 11.Axe5 Dxd3."
      },
      {
        "kind": "mate",
        "fen": "4rrk1/2qn1Rpp/pp1p4/2pB4/P2PP3/4b3/1PP2QPP/3R2K1 w - - 0 18",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "mate2",
        "fen": "5r2/1Q3N1k/p1p2bpp/3p4/8/3n3P/Pq4P1/5R1K w - - 0 34",
        "explain": "La línea: 34.Cg5+ Rh8 35.Dh7#."
      }
    ],
    "bank": {
      "themes": [
        "discoveredAttack",
        "doubleCheck",
        "discoveredCheck"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C05",
    "part": 2,
    "num": 5,
    "title": "Eliminar al defensor",
    "summary": [
      "Si una pieza solo está defendida por otra, captura o echa a la defensora.",
      "Pregunta: ¿quién defiende eso? y ¿puedo quitar a ese defensor?",
      "A veces cambias una pieza tuya buena solo para quitar al defensor."
    ],
    "pages": [
      {
        "text": "Muchas veces el rival tiene todo defendido… por una sola pieza. Si capturas esa pieza defensora (o la obligas a moverse), lo que defendía queda colgado.\n\nLa pregunta clave: «¿Quién defiende eso?». Y luego: «¿Puedo eliminar a ese defensor?»."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 850). Juegan negras. Busca la pieza que lo defiende todo.\n\nLa solución: 30…Axf1 31.Rxf1 Txf3+. Pulsa «Ver jugada» para verla.",
        "fen": "5r2/p1p1R1pk/3p4/2p5/2P5/1P1b1PPp/P6P/5RK1 b - - 1 30",
        "demo": [
          "d3f1",
          "g1f1",
          "f8f3"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 950). Juegan negras. Elimina al defensor.\n\nLa solución: 23…Axe5 24.dxe5 Dxd3. Pulsa «Ver jugada» para verla.",
        "fen": "r2q3r/p4pk1/4bb1p/4N1p1/3P4/3B2P1/PP3QPP/R4RK1 b - - 3 23",
        "demo": [
          "f6e5",
          "d4e5",
          "d8d3"
        ]
      },
      {
        "text": "Pruébalo: elimina al defensor.",
        "fen": "2r3k1/3bppbp/6p1/n2q4/8/4PN1P/1PB2PP1/2BQ1RK1 b - - 3 18",
        "tryIt": {
          "kind": "move",
          "fen": "2r3k1/3bppbp/6p1/n2q4/8/4PN1P/1PB2PP1/2BQ1RK1 b - - 3 18",
          "prompt": "Elimina al defensor",
          "accept": [
            "d5d1"
          ],
          "explain": "La línea: 18…Dxd1 19.Txd1 Txc2."
        }
      },
      {
        "text": "Fíjate: en estos ejemplos se cambia una pieza por otra de igual valor, o incluso se entrega material. No importa: lo que se gana después vale más. Cuenta siempre hasta el final de la secuencia."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "1k5r/pp3pp1/2b2b2/2Nr4/3pBP2/1P4P1/P6P/1RR3K1 b - - 2 24",
        "prompt": "Elimina al defensor",
        "accept": [
          "d5c5"
        ],
        "explain": "La línea: 24…Txc5 25.Txc5 Axe4."
      },
      {
        "kind": "move",
        "fen": "5rk1/p4rp1/1p1PQ3/2p2R2/2q4P/6P1/4RPK1/8 b - - 0 35",
        "prompt": "Elimina al defensor",
        "accept": [
          "c4e6"
        ],
        "explain": "La línea: 35…Dxe6 36.Txe6 Txf5."
      },
      {
        "kind": "move",
        "fen": "rn1q1rk1/pb1p1pp1/1p5p/2npP3/1B6/1Q1B1N2/PP3PPP/R4RK1 w - - 3 14",
        "prompt": "Elimina al defensor",
        "accept": [
          "b4c5"
        ],
        "explain": "La línea: 14.Axc5 bxc5 15.Dxb7."
      },
      {
        "kind": "move",
        "fen": "r3kb1r/pppn1ppp/4pn2/3q2B1/3P2b1/5N2/PPP1BPPP/RN1Q1RK1 b kq - 1 7",
        "prompt": "Elimina al defensor",
        "accept": [
          "g4f3"
        ],
        "explain": "La línea: 7…Axf3 8.Axf3 Dxg5."
      },
      {
        "kind": "move",
        "fen": "r1b3k1/p1ppr2p/1np2bp1/8/2P2P2/1PN5/PB2B1PP/2KR3R b - - 1 16",
        "prompt": "Elimina al defensor",
        "accept": [
          "f6c3"
        ],
        "explain": "La línea: 16…Axc3 17.Axc3 Txe2."
      },
      {
        "kind": "move",
        "fen": "8/p4pk1/1p4p1/8/6Pp/4rR1P/PPR3K1/3r1B2 b - - 5 46",
        "prompt": "Elimina al defensor",
        "accept": [
          "e3f3"
        ],
        "explain": "La línea: 46…Txf3 47.Rxf3 Txf1+."
      }
    ],
    "bank": {
      "themes": [
        "capturingDefender"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C06",
    "part": 2,
    "num": 6,
    "title": "Desviación y atracción",
    "summary": [
      "Desviación: obligas a una pieza a irse de donde tenía un trabajo.",
      "Atracción: obligas a una pieza (a menudo el rey) a ir a una casilla mala.",
      "Las dos suelen empezar con un sacrificio con jaque o una captura."
    ],
    "pages": [
      {
        "text": "DESVIACIÓN: una pieza rival está haciendo un trabajo (defender otra pieza, una casilla, la fila de atrás). Le ofreces algo que tiene que aceptar y, al irse, deja de hacer su trabajo.\n\nATRACCIÓN: obligas a una pieza rival, muchas veces el rey, a ir a una casilla donde le va a pasar algo malo: una horquilla, un jaque doble o un mate."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 950). Juegan negras. Una pieza rival está defendiendo algo. Desvíala.\n\nLa solución: 41…Ad1+ 42.Rf2 Axg4. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/3k3p/p3p1p1/b3B1P1/4PKP1/1P6/8 b - - 9 41",
        "demo": [
          "a4d1",
          "f3f2",
          "d1g4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1100). Juegan blancas. Atrae una pieza rival a una casilla mala.\n\nLa solución: 37.Txh7+ Rxh7 38.Dh5#. Pulsa «Ver jugada» para verla.",
        "fen": "5rrk/6pp/8/1Q6/p6R/2q4P/6P1/R6K w - - 0 37",
        "demo": [
          "h4h7",
          "h8h7",
          "b5h5"
        ]
      },
      {
        "text": "Pruébalo: desvía al defensor.",
        "fen": "5k2/2p5/3pQ3/2pP1p2/2P2Pp1/1P4P1/6K1/3q4 b - - 13 57",
        "tryIt": {
          "kind": "move",
          "fen": "5k2/2p5/3pQ3/2pP1p2/2P2Pp1/1P4P1/6K1/3q4 b - - 13 57",
          "prompt": "Desvía al defensor",
          "accept": [
            "d1f3"
          ],
          "explain": "La línea: 57…Df3+ 58.Rg1 Dxg3+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/3n4/1k1np3/5p2/PKP2P2/8/1P4B1/8 w - - 1 39",
        "prompt": "Desvía o atrae",
        "accept": [
          "c4c5"
        ],
        "explain": "La línea: 39.c5+ Cxc5 40.a5+ Rc7 41.Rxc5."
      },
      {
        "kind": "mate2",
        "fen": "r3kr2/2p5/2Pp2R1/p2Pp3/4P1p1/P5P1/5R2/3q1NK1 w q - 2 43",
        "explain": "La línea: 43.Te6+ Rd8 44.Txf8#."
      },
      {
        "kind": "move",
        "fen": "6k1/p4p2/1p1Br2p/6p1/1P6/P2Q2P1/2q4P/3R2K1 b - - 5 29",
        "prompt": "Desvía o atrae",
        "accept": [
          "e6e1"
        ],
        "explain": "La línea: 29…Te1+ 30.Txe1 Dxd3."
      },
      {
        "kind": "move",
        "fen": "6k1/2p3pp/5qp1/p7/Q1Pp4/2bP2PP/1r2PPB1/2R3K1 w - - 2 22",
        "prompt": "Desvía o atrae",
        "accept": [
          "a4e8"
        ],
        "explain": "La línea: 22.De8+ Df8 23.Ad5+ Rh8 24.Dxf8#."
      },
      {
        "kind": "move",
        "fen": "8/1k6/p4p2/4pN2/1q2P3/1P3PP1/P2r3R/2R4K b - - 2 45",
        "prompt": "Desvía o atrae",
        "accept": [
          "d2h2"
        ],
        "explain": "La línea: 45…Txh2+ 46.Rxh2 Dd2+ 47.Rh3 Dxc1."
      },
      {
        "kind": "move",
        "fen": "3k4/8/2p3R1/8/7P/2N5/p5PK/r7 b - - 0 36",
        "prompt": "Desvía o atrae",
        "accept": [
          "a1h1"
        ],
        "explain": "La línea: 36…Th1+ 37.Rxh1 a1=D+ 38.Rh2 Dxc3."
      },
      {
        "kind": "move",
        "fen": "1R3br1/3rkp1Q/3p3p/p1pbp1p1/3P2P1/7P/PB2qP2/2R3K1 w - - 4 29",
        "prompt": "Desvía o atrae",
        "accept": [
          "h7g8"
        ],
        "explain": "La línea: 29.Dxg8 Td8 30.Txd8 Rxd8 31.Dxf8+."
      }
    ],
    "bank": {
      "themes": [
        "deflection",
        "attraction"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C07",
    "part": 2,
    "num": 7,
    "title": "Sobrecarga y jugada intermedia",
    "summary": [
      "Una pieza sobrecargada defiende dos cosas: no puede con las dos.",
      "Jugada intermedia: antes de recapturar, mete un jaque o una amenaza más fuerte.",
      "Nunca recaptures en automático: mira primero los jaques."
    ],
    "pages": [
      {
        "text": "SOBRECARGA: una pieza rival defiende dos cosas a la vez. Si atacas una de ellas, la defensora tiene que elegir y la otra cae.\n\nCuando veas una pieza que defiende varias cosas, pregúntate: «¿y si ataco lo que defiende?»."
      },
      {
        "text": "JUGADA INTERMEDIA: el rival captura y espera que recaptures. Pero antes de recapturar metes otra jugada más fuerte (un jaque, una captura, una amenaza de mate) y después recapturas igualmente.\n\nEs el error más típico de este nivel: recapturar en automático sin mirar si hay algo mejor."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1000). Juegan blancas. No recapturas en automático: busca algo más fuerte primero.\n\nLa solución: 11.Axe6 dxe6 12.Dxd4. Pulsa «Ver jugada» para verla.",
        "fen": "r1b1k1nr/pp1p1qpp/2p1n3/8/3bP3/1BN5/PPP2PPP/R1BQ1RK1 w kq - 0 11",
        "demo": [
          "b3e6",
          "d7e6",
          "d1d4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1050). Juegan blancas. Busca la jugada intermedia.\n\nLa solución: 33.Dxf8+ Rb7 34.Txg3. Pulsa «Ver jugada» para verla.",
        "fen": "1k3r2/2p2Q2/p7/6B1/1P1Pp3/2P3bp/P3q3/6RK w - - 0 33",
        "demo": [
          "f7f8",
          "b8b7",
          "g1g3"
        ]
      },
      {
        "text": "Pruébalo: encuentra la jugada intermedia.",
        "fen": "4r1k1/pp2Rppp/2p2pq1/8/2PP4/1Q4P1/PP3PP1/1R4K1 b - - 0 21",
        "tryIt": {
          "kind": "move",
          "fen": "4r1k1/pp2Rppp/2p2pq1/8/2PP4/1Q4P1/PP3PP1/1R4K1 b - - 0 21",
          "prompt": "Jugada intermedia",
          "accept": [
            "g6b1"
          ],
          "explain": "La línea: 21…Dxb1+ 22.Rh2 Txe7."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2r3k1/p3p2p/Q3pbp1/4q3/N7/8/PPP2PPP/3r1RK1 w - - 0 20",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "a6c8"
        ],
        "explain": "La línea: 20.Dxc8+ Rf7 21.Txd1."
      },
      {
        "kind": "move",
        "fen": "3r2k1/p5p1/1p4qp/2p1P3/2b2P1Q/6P1/1P3nP1/4R1K1 w - - 0 29",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "h4d8"
        ],
        "explain": "La línea: 29.Dxd8+ Rh7 30.Rxf2."
      },
      {
        "kind": "move",
        "fen": "r3r1k1/pppnb1pb/2n3p1/2P5/7N/P1N1B3/1P2BP2/2R1K2R w K - 0 23",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "e2c4"
        ],
        "explain": "La línea: 23.Ac4+ Rf8 24.Cxg6+ Axg6 25.Th8#."
      },
      {
        "kind": "move",
        "fen": "r2q1rk1/p1p2pp1/1p1p1n1p/n7/2PQb2B/P1P2N2/4BPPP/R4RK1 w - - 0 14",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "h4f6"
        ],
        "explain": "La línea: 14.Axf6 Dxf6 15.Dxe4."
      },
      {
        "kind": "move",
        "fen": "rn1Q1rk1/1p3ppp/p3b3/8/PbB5/4BN2/1P3PPP/R4K1R b - - 0 13",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "e6c4"
        ],
        "explain": "La línea: 13…Axc4+ 14.Rg1 Txd8."
      },
      {
        "kind": "move",
        "fen": "r1b2rk1/ppppnppp/2N2q2/8/4P3/2P1b3/PP2BPPP/RN1Q1RK1 w - - 0 11",
        "prompt": "Encuentra la jugada intermedia",
        "accept": [
          "c6e7"
        ],
        "explain": "La línea: 11.Cxe7+ Dxe7 12.fxe3."
      }
    ],
    "bank": {
      "themes": [
        "intermezzo",
        "deflection"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C08",
    "part": 2,
    "num": 8,
    "title": "Mates típicos",
    "summary": [
      "Los mates se repiten: aprende sus dibujos y los verás en tus partidas.",
      "Ahogado (con caballo), Anastasia, árabe, Boden y del pasillo son los más comunes.",
      "Si el rey rival tiene pocas casillas, busca jaques: el mate puede estar ahí."
    ],
    "pages": [
      {
        "text": "Los mates no son todos distintos: se repiten unos pocos dibujos. Si los conoces, los reconoces en un segundo.\n\nMATE AHOGADO (de Philidor): el rey está rodeado por sus propias piezas y un caballo le da jaque. Nadie puede tapar un jaque de caballo.",
        "fen": "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",
        "arrows": [
          "g5f7"
        ],
        "demo": [
          "g5f7"
        ]
      },
      {
        "text": "Primer ejemplo (partida real, nivel 950). Juegan blancas. Mate ahogado: busca el jaque de caballo.\n\nLa solución: 14.Cd6#. Pulsa «Ver jugada» para verla.",
        "fen": "r2qkbr1/pp1nnp2/4pB1p/1Np3p1/3pP3/3P1N2/PPP2PPP/R2Q1RK1 w q - 2 14",
        "demo": [
          "b5d6"
        ]
      },
      {
        "text": "MATE DE ANASTASIA: un caballo quita casillas al rey y una torre (o la dama) da mate por la columna del borde. En el ejemplo juegan blancas. Solución: 24.Ce7+ Rh7 25.Dh5#. Pulsa «Ver jugada».",
        "fen": "rq3rk1/3n1pp1/p7/1p3N2/2pPp2p/1P3Q1P/P1P2PP1/R4BK1 w - - 0 24",
        "demo": [
          "f5e7",
          "g8h7",
          "f3h5"
        ]
      },
      {
        "text": "MATE ÁRABE: torre y caballo juntos. El caballo protege a la torre y además quita la casilla de escape. En el ejemplo juegan blancas. Solución: 38.Cxf6+ Rh8 39.Tg8#. Pulsa «Ver jugada».",
        "fen": "6k1/1p2rr2/p4p1B/3p1n2/P1nPp1N1/2P3RP/1P5K/R7 w - - 0 38",
        "demo": [
          "g4f6",
          "g8h8",
          "g3g8"
        ]
      },
      {
        "text": "MATE DE BODEN: dos alfiles que se cruzan delante del rey enrocado largo. En el ejemplo juegan blancas. Solución: 20.Txc6+ bxc6 21.Aa6#. Pulsa «Ver jugada».",
        "fen": "2kr1b1r/pp1n2p1/2p1pn2/8/3P1B2/3B4/P4PPP/2R3K1 w - - 0 20",
        "demo": [
          "c1c6",
          "b7c6",
          "d3a6"
        ]
      },
      {
        "text": "Pruébalo: mate ahogado.",
        "fen": "2r3k1/1Q3p1p/6p1/4p3/1B6/P6n/6PP/6RK b - - 0 29",
        "tryIt": {
          "kind": "mate",
          "fen": "2r3k1/1Q3p1p/6p1/4p3/1B6/P6n/6PP/6RK b - - 0 29",
          "prompt": "Da mate en 1"
        }
      }
    ],
    "exercises": [
      {
        "kind": "mate",
        "fen": "r3r1k1/pp3pp1/3p3p/2pP4/Q1P2N2/P6n/6PP/4R1RK b - - 0 23",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "mate",
        "fen": "r2qkb1r/pp1nppp1/2p2n1p/8/4N3/2N4P/PPPPQPP1/R1B2RK1 w kq - 2 11",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "move",
        "fen": "1r3rk1/1b1pbppn/B3p3/q2N2P1/4P3/4BP2/1PP5/2KR3R w - - 0 21",
        "prompt": "Da mate",
        "accept": [
          "d5e7"
        ],
        "explain": "La línea: 21.Cxe7+ Rh8 22.Txh7+ Rxh7 23.Th1#."
      },
      {
        "kind": "mate2",
        "fen": "7k/pb3pp1/1p2pN1p/2q5/8/3r2RQ/PPP3PP/5K2 w - - 0 28",
        "explain": "La línea: 28.Dxh6+ gxh6 29.Tg8#."
      },
      {
        "kind": "mate2",
        "fen": "2b2rk1/p1p2ppp/2p2q2/3p4/4N3/1P4R1/P1PQ1PPP/R5K1 b - - 0 17",
        "explain": "La línea: 17…Dxa1+ 18.Dc1 Dxc1#."
      },
      {
        "kind": "mate",
        "fen": "2krr3/pppq1pp1/5n1p/2Q5/5B2/8/PPP2PPP/RN2R1K1 b - - 0 15",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "mate2",
        "fen": "r4r1k/5pbp/5NpP/4qbP1/p7/2P2P2/PP2B3/2KR2NR w - - 0 25",
        "explain": "La línea: 25.hxg7+ Rxg7 26.Txh7#."
      }
    ],
    "bank": {
      "themes": [
        "smotheredMate",
        "anastasiaMate",
        "arabianMate",
        "backRankMate",
        "hookMate",
        "mateIn2"
      ],
      "maxRating": 1400,
      "count": 6
    }
  },
  {
    "id": "P2C09",
    "part": 2,
    "num": 9,
    "title": "Peones que coronan",
    "summary": [
      "Un peón pasado es un peón que ningún peón rival puede parar: empújalo.",
      "Cuanto más avanzado, más vale: en la séptima fila vale casi una pieza.",
      "Las tácticas de coronación quitan de en medio a quien vigila la casilla de coronar."
    ],
    "pages": [
      {
        "text": "Un PEÓN PASADO no tiene peones rivales delante ni en las columnas de al lado. Nadie lo puede parar salvo las piezas.\n\nRegla: los peones pasados hay que empujarlos. En la séptima fila un peón obliga a una pieza rival a vigilarlo todo el rato."
      },
      {
        "text": "LA ROTURA. Tres peones contra tres, sin piezas. Las blancas juegan b6!! y uno de sus peones corona, porque el rey negro está lejos.\n\nSi …cxb6, a6! y si …axb6, c6!. Pulsa «Ver jugada».",
        "fen": "7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1",
        "arrows": [
          "b5b6"
        ],
        "demo": [
          "b5b6",
          "c7b6",
          "a5a6",
          "b7a6",
          "c5c6",
          "h8g7",
          "c6c7",
          "g7f7",
          "c7c8q"
        ]
      },
      {
        "text": "Pruébalo: empieza la rotura.",
        "fen": "7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1",
          "prompt": "Rompe con un peón",
          "accept": [
            "b5b6"
          ],
          "explain": "b6 abre camino: uno de los tres peones corona."
        }
      },
      {
        "text": "Primer ejemplo (partida real, nivel 900). Juegan blancas. El peón está cerca de coronar. Ayúdalo.\n\nLa solución: 57.Rh7 Cg4 58.g8=D+. Pulsa «Ver jugada» para verla.",
        "fen": "8/5kP1/7K/5p2/5P2/4n3/8/8 w - - 1 57",
        "demo": [
          "h6h7",
          "e3g4",
          "g7g8q"
        ]
      },
      {
        "text": "Pruébalo: corona.",
        "fen": "8/2P5/7P/3p4/6K1/5P2/3k4/2r5 w - - 1 70",
        "tryIt": {
          "kind": "move",
          "fen": "8/2P5/7P/3p4/6K1/5P2/3k4/2r5 w - - 1 70",
          "prompt": "Ayuda a coronar al peón",
          "accept": [
            "h6h7"
          ],
          "explain": "La línea: 70.h7 Txc7 71.h8=D."
        }
      }
    ],
    "exercises": [
      {
        "kind": "mate",
        "fen": "8/7Q/p2pk3/2p5/3q4/1P5P/P1P3p1/1K3R2 b - - 0 48",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "move",
        "fen": "5r2/5bKP/4kP2/8/8/8/8/8 w - - 0 65",
        "prompt": "Corona o gana con el peón",
        "accept": [
          "g7f8"
        ],
        "explain": "La línea: 65.Rxf8 Rxf6 66.h8=D+."
      },
      {
        "kind": "move",
        "fen": "4Rr1k/p2P2p1/1p5p/2pq4/3b2p1/8/5PPP/3R3K w - - 0 35",
        "prompt": "Corona o gana con el peón",
        "accept": [
          "e8f8"
        ],
        "explain": "La línea: 35.Txf8+ Rh7 36.d8=D Dxd8 37.Txd8."
      },
      {
        "kind": "move",
        "fen": "4B3/7k/1P4p1/1r5p/8/p6P/8/5NK1 w - - 0 41",
        "prompt": "Corona o gana con el peón",
        "accept": [
          "e8b5"
        ],
        "explain": "La línea: 41.Axb5 a2 42.b7 a1=D 43.b8=D."
      },
      {
        "kind": "mate2",
        "fen": "r6k/ppp1P1rp/3p4/8/1P6/7q/BQ2bR2/4K3 w - - 0 34",
        "explain": "La línea: 34.Tf8+ Txf8 35.exf8=D#."
      },
      {
        "kind": "move",
        "fen": "N6k/pp4p1/3R4/4r3/1P1Rb3/4B1pn/P3BP2/5K2 b - - 1 34",
        "prompt": "Corona o gana con el peón",
        "accept": [
          "g3g2"
        ],
        "explain": "La línea: 34…g2+ 35.Re1 g1=D+."
      }
    ],
    "bank": {
      "themes": [
        "advancedPawn",
        "promotion"
      ],
      "maxRating": 1300,
      "count": 6
    }
  },
  {
    "id": "P2C10",
    "part": 2,
    "num": 10,
    "title": "Rey y peón contra rey",
    "summary": [
      "Regla del cuadrado: si el rey entra en el cuadrado del peón, lo alcanza.",
      "Oposición: reyes enfrentados con una casilla en medio; pierde terreno el que mueve.",
      "Pon el rey DELANTE del peón: con el rey en la sexta fila delante del peón se gana siempre (salvo peón de torre)."
    ],
    "pages": [
      {
        "text": "Es el final más importante del ajedrez: todos los finales de peones acaban aquí. Si lo dominas, sabrás cuándo cambiar piezas y cuándo no.\n\nPrimero, LA REGLA DEL CUADRADO: dibuja un cuadrado desde el peón hasta la fila de coronación. Si el rey rival puede entrar en él, alcanza al peón.",
        "fen": "8/8/8/5k2/P7/8/8/7K w - - 0 1",
        "marks": [
          "a4",
          "a8",
          "e8",
          "e4"
        ]
      },
      {
        "text": "Aquí las blancas juegan a5 y el cuadrado del peón va de a5 a d8. El rey negro en f5 no llega a entrar: el peón corona.\n\nPruébalo: corona el peón.",
        "fen": "8/8/8/5k2/P7/8/8/7K w - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/8/5k2/P7/8/8/7K w - - 0 1",
          "prompt": "Corre con el peón",
          "accept": [
            "a4a5"
          ],
          "explain": "El rey negro no entra en el cuadrado de a5: el peón corona."
        }
      },
      {
        "text": "LA OPOSICIÓN: dos reyes enfrentados con una sola casilla en medio. El que tiene que mover está obligado a ceder el paso.\n\nAquí, si juegan negras, tienen que apartarse y el rey blanco avanza: las blancas ganan. Si juegan blancas, las negras mantienen la oposición y son tablas.",
        "fen": "8/8/8/3k4/8/3K4/3P4/8 b - - 0 1",
        "marks": [
          "d3",
          "d5"
        ]
      },
      {
        "text": "La técnica: lleva tu rey DELANTE del peón, no detrás. Aquí el rey blanco avanza a la cuarta fila delante del peón y ya no lo paran.\n\nPruébalo: adelanta el rey.",
        "fen": "8/8/3k4/8/8/3K4/3P4/8 w - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/3k4/8/8/3K4/3P4/8 w - - 0 1",
          "prompt": "Adelanta el rey delante del peón",
          "accept": [
            "d3c4",
            "d3e4",
            "d3d4"
          ],
          "explain": "Con el rey delante del peón, las blancas ganan la oposición más adelante."
        }
      },
      {
        "text": "La posición ganadora de manual: rey en la sexta fila delante de su peón. Se gana siempre, mueva quien mueva.\n\nPruébalo: gana. (Pista: el rey se pone al lado del peón para dejarlo pasar.)",
        "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
          "prompt": "Juega la jugada ganadora",
          "accept": [
            "e6d6",
            "e6f6"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/8/5k2/P7/8/8/7K w - - 0 1",
        "prompt": "Corre con el peón",
        "accept": [
          "a4a5"
        ]
      },
      {
        "kind": "move",
        "fen": "8/8/3k4/8/8/3K4/3P4/8 w - - 0 1",
        "prompt": "Adelanta el rey",
        "accept": [
          "d3c4",
          "d3e4",
          "d3d4"
        ]
      },
      {
        "kind": "move",
        "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
        "prompt": "Gana el final",
        "accept": [
          "e6d6",
          "e6f6"
        ]
      },
      {
        "kind": "choice",
        "fen": "8/8/8/3k4/8/3K4/3P4/8 w - - 0 1",
        "question": "Juegan blancas. ¿Cuál es el resultado con buen juego?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 1,
        "explain": "Las negras tienen la oposición: el rey blanco no puede avanzar."
      },
      {
        "kind": "choice",
        "fen": "8/8/8/3k4/8/3K4/3P4/8 b - - 0 1",
        "question": "Juegan negras. ¿Cuál es el resultado con buen juego?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 0,
        "explain": "Las negras tienen que ceder el paso: el rey blanco avanza y el peón corona."
      },
      {
        "kind": "choice",
        "fen": "8/8/8/4k3/P7/8/8/7K w - - 0 1",
        "question": "Juegan blancas. ¿Puede coronar el peón?",
        "options": [
          "Sí",
          "No: el rey negro entra en el cuadrado"
        ],
        "correct": 1
      }
    ],
    "bank": {
      "themes": [
        "pawnEndgame"
      ],
      "maxRating": 1300,
      "count": 6
    },
    "game": {
      "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
      "goal": "Corona y da mate en 20 jugadas o menos",
      "maxMoves": 20,
      "elo": 3000
    }
  },
  {
    "id": "P2C11",
    "part": 2,
    "num": 11,
    "title": "Torre contra peón y dama contra peón",
    "summary": [
      "Torre contra peón: si tu rey llega a tiempo, ganas; si no, a menudo son tablas.",
      "Dama contra peón en séptima: gana contra peón central o de caballo.",
      "Contra peón de alfil o de torre en séptima, con el rey lejos, suelen ser tablas."
    ],
    "pages": [
      {
        "text": "Cuando solo queda una pieza contra un peón muy avanzado, cuenta mucho dónde están los reyes.\n\nTORRE CONTRA PEÓN: aquí el peón negro de d2 está a punto de coronar. La única defensa es Ta2!, que clava el peón al rey: si …d1=D+, nada; el peón no puede avanzar sin perderse y el rey negro tiene que apartarse.",
        "fen": "8/8/8/8/8/R7/3pk3/K7 w - - 0 1",
        "arrows": [
          "a3a2"
        ]
      },
      {
        "text": "Pruébalo: para el peón.",
        "fen": "8/8/8/8/8/R7/3pk3/K7 w - - 0 1",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/8/8/8/R7/3pk3/K7 w - - 0 1",
          "prompt": "Para el peón",
          "accept": [
            "a3a2"
          ],
          "explain": "Ta2 clava el peón: es la única jugada que no pierde."
        }
      },
      {
        "text": "DAMA CONTRA PEÓN EN SÉPTIMA (peón central o de caballo): la dama se acerca con jaques y clavadas hasta obligar al rey a ponerse delante del peón. Cada vez que eso pasa, el rey blanco se acerca una casilla. Gana siempre.",
        "fen": "K7/8/8/8/8/8/3pk3/7Q w - - 0 1"
      },
      {
        "text": "Excepción: contra peón de alfil (o de torre), el rey negro se esconde en la esquina y, si la dama le quita casillas, queda AHOGADO. Con el rey blanco lejos, son tablas.",
        "fen": "K7/8/8/8/8/8/2pk4/7Q w - - 0 1"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/8/8/8/R7/3pk3/K7 w - - 0 1",
        "prompt": "Para el peón",
        "accept": [
          "a3a2"
        ]
      },
      {
        "kind": "choice",
        "fen": "K7/8/8/8/8/8/3pk3/7Q w - - 0 1",
        "question": "Juegan blancas. ¿Resultado?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "K7/8/8/8/8/8/2pk4/7Q w - - 0 1",
        "question": "Juegan blancas. ¿Resultado?",
        "options": [
          "Ganan las blancas",
          "Tablas"
        ],
        "correct": 1,
        "explain": "Peón de alfil en séptima con el rey blanco lejos: el truco del ahogado salva a las negras."
      },
      {
        "kind": "move",
        "fen": "2r3k1/3P3p/6p1/1p6/p2p4/P1r5/7P/K3R3 w - - 1 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e1e8"
        ],
        "explain": "La línea: 48.Te8+ Txe8 49.dxe8=D+."
      },
      {
        "kind": "move",
        "fen": "6rk/5rp1/2p3P1/p7/3P4/5p1P/PP6/K3R3 w - - 0 41",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g6f7"
        ],
        "explain": "La línea: 41.gxf7 Tf8 42.Te8 Rh7 43.Txf8."
      },
      {
        "kind": "move",
        "fen": "1k5r/p4R1p/2ppP1p1/8/8/8/P5PP/7K w - - 0 32",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e6e7"
        ],
        "explain": "La línea: 32.e7 Te8 33.Tf8 Rc7 34.Txe8."
      },
      {
        "kind": "move",
        "fen": "4r3/p4r2/kp1pP3/2p4R/8/2P3P1/PP6/1K6 w - - 0 36",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e6f7"
        ],
        "explain": "La línea: 36.exf7 Te1+ 37.Rc2 Tf1 38.Th7."
      }
    ],
    "bank": {
      "themes": [
        "rookEndgame",
        "queenEndgame"
      ],
      "maxRating": 1300,
      "count": 6
    },
    "game": {
      "fen": "K7/8/8/8/8/8/3pk3/7Q w - - 0 1",
      "goal": "Gana con la dama contra el peón (en 50 jugadas o menos)",
      "maxMoves": 50,
      "elo": 3000,
      "win": true
    }
  },
  {
    "id": "P2C12",
    "part": 2,
    "num": 12,
    "title": "Con blancas: la Italiana",
    "summary": [
      "1.e4 e5 2.Cf3 Cc6 3.Ac4: desarrollas y apuntas a f7.",
      "Plan: c3 y d3, enroque, Te1, a4, y el caballo de b1 por d2 a f1 y g3.",
      "Contra 3…Cf6, la jugada sólida es d3 (si quieres atacar, Cg5)."
    ],
    "pages": [
      {
        "text": "Tu apertura con blancas: la ITALIANA. Es la que juegan los campeones del mundo cuando quieren una posición sana y llena de planes, y además encaja con todo lo que ya sabes: desarrollar, enrocar, controlar el centro.\n\n1.e4 e5 2.Cf3 Cc6 3.Ac4.",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "arrows": [
          "f1c4"
        ],
        "demo": [
          "f1c4"
        ]
      },
      {
        "text": "Contra 3…Ac5 (Giuoco Piano) juega 4.c3: prepara d4 algún día y deja una casilla de retirada al alfil en c2 o b3. Después llega 5.d3, que defiende e4 con calma.\n\nPruébalo.",
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "prompt": "Juega la jugada de la Italiana",
          "accept": [
            "c2c3",
            "d2d3",
            "e1g1"
          ],
          "explain": "c3, d3 y el enroque son el esquema de la Italiana."
        }
      },
      {
        "text": "Tras 4…Cf6 el caballo ataca e4. Defiéndelo con 5.d3.",
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
          "prompt": "Defiende e4",
          "accept": [
            "d2d3"
          ],
          "explain": "d3 defiende e4 y abre el alfil de c1."
        }
      },
      {
        "text": "Después, el enroque. Siempre que puedas, enroca antes de empezar cualquier aventura.",
        "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6",
          "prompt": "Pon el rey a salvo",
          "accept": [
            "e1g1"
          ]
        }
      },
      {
        "text": "El PLAN de la Italiana lenta: Te1, a4 (para que el alfil no sea atacado con …b5), Ab3 o Aa2, y el caballo de b1 hace un viaje: d2 → f1 → g3. Desde g3 apunta a f5 y h5, cerca del rey negro.\n\nCuando todo está listo, d4 abre el centro.",
        "fen": "r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N2/PP1N1PPP/R1BQR1K1 b - - 3 9",
        "arrows": [
          "d2f1",
          "f1g3"
        ]
      },
      {
        "text": "Contra 3…Cf6 (Dos Caballos) la jugada sólida es 4.d3. Si te apetece atacar, 4.Cg5 ataca f7 (lo viste en la Parte 1), pero las negras sacrifican un peón con 4…d5 y tienen juego. Te recomendamos 4.d3.",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "prompt": "Juega la jugada sólida",
          "accept": [
            "d2d3",
            "b1c3",
            "f3g5"
          ],
          "explain": "4.d3 es lo más sólido; 4.Cc3 también es bueno."
        }
      },
      {
        "text": "En la Italiana las negras pueden caer en trampas contra f7. Dos ejemplos de partidas reales: 5…Dxf2# · 15.Cxf7 Dc7 16.Cxh8.",
        "fen": "r1b1k1nr/pppp1ppp/2n2q2/2b1p3/4P3/P2P4/BPP2PPP/RNBQK1NR b KQkq - 2 5",
        "demo": [
          "f6f2"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "prompt": "Juega la Italiana",
        "accept": [
          "f1c4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "prompt": "Sigue con el esquema",
        "accept": [
          "c2c3",
          "d2d3",
          "e1g1"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
        "prompt": "Defiende e4",
        "accept": [
          "d2d3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7",
        "prompt": "Siguiente paso del plan",
        "accept": [
          "f1e1",
          "a2a4",
          "c4b3",
          "h2h3"
        ]
      },
      {
        "kind": "mate",
        "fen": "r1b1k1nr/pppp1ppp/2n2q2/2b1p3/4P3/P2P4/BPP2PPP/RNBQK1NR b KQkq - 2 5",
        "prompt": "Da mate en 1"
      },
      {
        "kind": "move",
        "fen": "r2qk2r/pp2bppb/2p1p2p/2PpN3/3Pn1P1/4P2P/PP2B1P1/R1BQ1RK1 w kq - 7 15",
        "prompt": "Ataca f7",
        "accept": [
          "e5f7"
        ],
        "explain": "La línea: 15.Cxf7 Dc7 16.Cxh8."
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 1250,
      "count": 6
    }
  },
  {
    "id": "P2C13",
    "part": 2,
    "num": 13,
    "title": "Con negras contra 1.e4: la respuesta 1…e5",
    "summary": [
      "1…e5 ocupa el centro y abre la dama y el alfil: el camino clásico.",
      "Contra casi todo: …Cc6, …Cf6, …Ac5 o …Ae7, enroque.",
      "Contra jugadas raras y gambitos, desarrolla y no te lances a ganar peones a cualquier precio."
    ],
    "pages": [
      {
        "text": "Tu respuesta con negras a 1.e4 es 1…e5: la misma idea que con blancas (centro, desarrollo, enroque) y la que juegan los mejores del mundo.\n\nContra 2.Cf3, defiende e5 con 2…Cc6.",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "prompt": "Defiende e5 desarrollando",
          "accept": [
            "b8c6"
          ]
        }
      },
      {
        "text": "Contra la ITALIANA (3.Ac4): 3…Ac5 o 3…Cf6. Con 3…Ac5 juegas la misma posición que estudiaste con blancas, pero al revés: …Cf6, …d6, enroque.",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "prompt": "Desarrolla",
          "accept": [
            "f8c5",
            "g8f6"
          ]
        }
      },
      {
        "text": "Contra la ESPAÑOLA (3.Ab5) juega 3…a6: preguntas al alfil. Si 4.Aa4, 4…Cf6 y 5…Ae7. Si 4.Axc6 dxc6, tienes la pareja de alfiles y no pasa nada por el peón doblado.\n\nOjo: tras 4.Aa4 Cf6 5.O-O no hace falta defender e5 todavía: si Cxe5, Cxe4 y recuperas.",
        "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "prompt": "Pregunta al alfil",
          "accept": [
            "a7a6",
            "g8f6"
          ]
        }
      },
      {
        "text": "Contra la ESCOCESA (3.d4 exd4 4.Cxd4): desarrolla con ataque, 4…Cf6 (ataca e4) o 4…Ac5.",
        "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "prompt": "Desarrolla con ataque",
          "accept": [
            "g8f6",
            "f8c5"
          ]
        }
      },
      {
        "text": "Contra la VIENESA (2.Cc3): 2…Cf6, desarrollando y vigilando d5.",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 2",
          "prompt": "Desarrolla",
          "accept": [
            "g8f6",
            "b8c6"
          ]
        }
      },
      {
        "text": "Contra el GAMBITO DE REY (2.f4): lo más sencillo es aceptar con 2…exf4 y desarrollarte rápido con …Cf6 y …d5. Otra opción tranquila es 2…d5.",
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",
          "prompt": "Responde al gambito",
          "accept": [
            "e5f4",
            "d7d5"
          ]
        }
      },
      {
        "text": "Contra la dama rápida (2.Dh5): 2…Cc6 defiende e5. Después, …g6 o …De7 si amenaza f7, y desarrolla atacando a la dama (Cf6). Lo viste en el capítulo de las trampas.",
        "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
          "prompt": "Defiende e5",
          "accept": [
            "b8c6",
            "d7d6"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        "prompt": "Defiende e5",
        "accept": [
          "b8c6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        "prompt": "Contra la Española",
        "accept": [
          "a7a6",
          "g8f6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        "prompt": "Contra la Escocesa",
        "accept": [
          "g8f6",
          "f8c5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",
        "prompt": "Contra el Gambito de Rey",
        "accept": [
          "e5f4",
          "d7d5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
        "prompt": "Contra la dama rápida",
        "accept": [
          "b8c6",
          "d7d6"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 1250,
      "count": 6
    }
  },
  {
    "id": "P2C14",
    "part": 2,
    "num": 14,
    "title": "Con negras contra 1.d4: el Gambito de Dama Rehusado",
    "summary": [
      "1.d4 d5 2.c4 e6: defiendes d5 con un peón y abres el alfil de f8.",
      "Esquema: …Cf6, …Ae7, …O-O y luego …Cbd7, …c6 o …b6.",
      "Cuando estés desarrollado, libérate con …c5 o …e5."
    ],
    "pages": [
      {
        "text": "Contra 1.d4, juega 1…d5. Si 2.c4 (Gambito de Dama), no tomes el peón: juega 2…e6, el GAMBITO DE DAMA REHUSADO. Es una de las defensas más sólidas de la historia: Capablanca, Karpov y Carlsen la juegan.",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "prompt": "Rehúsa el gambito",
          "accept": [
            "e7e6",
            "c7c6"
          ]
        }
      },
      {
        "text": "Después: …Cf6, …Ae7 y enroque. Contra 3.Cc3, 3…Cf6.",
        "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
          "prompt": "Desarrolla",
          "accept": [
            "g8f6",
            "f8e7"
          ]
        }
      },
      {
        "text": "Contra 4.Ag5 (la clavada que estudiaste) 4…Ae7 rompe la clavada.",
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
          "prompt": "Rompe la clavada",
          "accept": [
            "f8e7"
          ]
        }
      },
      {
        "text": "Tras 5.e3 O-O 6.Cf3: 6…h6 (pregunta al alfil) y luego …b6 con …Ab7, o 6…Cbd7. Tu plan es terminar el desarrollo y liberarte con …c5 o …e5.",
        "fen": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQ - 2 6",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R b KQ - 2 6",
          "prompt": "Sigue el esquema",
          "accept": [
            "h7h6",
            "b8d7",
            "b7b6"
          ]
        }
      },
      {
        "text": "Si las blancas cambian en d5 (Variante del Cambio), recaptura con el peón: …exd5. Abres el alfil de c8 y tienes un centro sólido.",
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 4",
          "prompt": "Recaptura",
          "accept": [
            "e6d5"
          ]
        }
      },
      {
        "text": "Contra el SISTEMA LONDRES (2.Af4), mismo esquema: …Cf6, …e6, …c5 y …Cc6. El …c5 ataca el centro de las blancas.",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
          "prompt": "Desarrolla",
          "accept": [
            "g8f6",
            "c7c5",
            "e7e6"
          ]
        }
      },
      {
        "text": "Contra 1.c4 y 1.Cf3 juega con la misma idea: …e6, …d5, …Cf6. Muchas veces llegarás a las mismas posiciones del Gambito de Dama.",
        "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "prompt": "Responde a 1.c4",
          "accept": [
            "e7e6",
            "g8f6",
            "e7e5"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
        "prompt": "Rehúsa el gambito",
        "accept": [
          "e7e6",
          "c7c6"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        "prompt": "Rompe la clavada",
        "accept": [
          "f8e7"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/ppp2ppp/4pn2/3P4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq - 0 4",
        "prompt": "Recaptura bien",
        "accept": [
          "e6d5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1",
        "prompt": "Responde a 1.Cf3",
        "accept": [
          "d7d5",
          "g8f6"
        ]
      },
      {
        "kind": "choice",
        "question": "En el Gambito de Dama Rehusado, ¿con qué rupturas te liberas?",
        "options": [
          "…c5 o …e5",
          "…g5 y …h5",
          "…a5 y …b5"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 1250,
      "count": 6
    }
  },
  {
    "id": "P2C15",
    "part": 2,
    "num": 15,
    "title": "El reloj en las partidas de 10 minutos",
    "summary": [
      "Apertura rápida (1-2 min), medio juego con calma, guarda 2 minutos para el final.",
      "Piensa más en las jugadas críticas: capturas, jaques, cambios de estructura.",
      "Si vas ganando y con poco tiempo, simplifica: cambia piezas."
    ],
    "pages": [
      {
        "text": "Una partida de 10 minutos tiene unas 40 jugadas: 15 segundos por jugada de media. Pero no todas valen igual.\n\nReparto recomendado:\n• Apertura (jugadas 1-10): 1 o 2 minutos. Ya la conoces.\n• Medio juego: la mayor parte del tiempo.\n• Final: guarda al menos 2 minutos."
      },
      {
        "text": "Dónde gastar tiempo: en las JUGADAS CRÍTICAS. Son las que cambian la partida: una captura, un sacrificio, un cambio de damas, abrir una columna. Ahí piensa 30 segundos o un minuto.\n\nDónde no: en jugadas forzadas (recapturas obvias) o cuando solo hay una jugada razonable."
      },
      {
        "text": "Con poco tiempo:\n• Si vas ganando, cambia piezas y simplifica. Menos piezas = menos tácticas = menos errores.\n• Si vas perdiendo, complica: deja piezas en el tablero y busca amenazas.\n• Nunca dejes de hacer la rutina de seguridad, aunque sea en 2 segundos."
      },
      {
        "text": "Un truco práctico: piensa en el tiempo del rival. Mientras él piensa, tú también puedes pensar en lo que va a jugar. Cuando juegue lo que esperabas, ya tienes la respuesta."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "Vas por la jugada 8, con una apertura que conoces. ¿Cuánto tiempo deberías llevar gastado?",
        "options": [
          "Unos 1-2 minutos",
          "Unos 5 minutos",
          "No importa"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Tienes una dama de ventaja y te quedan 40 segundos. ¿Qué haces?",
        "options": [
          "Cambiar piezas y simplificar",
          "Buscar el mate más bonito",
          "Pensar cada jugada 10 segundos"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿En qué jugadas merece la pena pensar más?",
        "options": [
          "En las críticas: capturas, sacrificios, cambios de estructura",
          "En la apertura",
          "En las recapturas obvias"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Vas perdiendo y quedan 2 minutos para cada uno. ¿Qué te conviene?",
        "options": [
          "Complicar: dejar piezas y crear amenazas",
          "Cambiar todas las piezas",
          "Ofrecer tablas"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "fork",
        "pin",
        "skewer",
        "discoveredAttack",
        "mateIn2"
      ],
      "maxRating": 1250,
      "count": 6
    }
  },
  {
    "id": "P2C16",
    "part": 2,
    "num": 16,
    "title": "Examen de la Parte 2",
    "summary": [
      "JCA en cada jugada: jaques, capturas y amenazas, tuyas y del rival.",
      "Conoces las armas tácticas: clavada, ensartada, descubierta, desviación, eliminar al defensor.",
      "Sabes tu apertura y los finales básicos de peones: úsalos."
    ],
    "pages": [
      {
        "text": "Has terminado la Parte 2. Ahora conoces las armas tácticas que deciden las partidas hasta 1200, tus aperturas y los finales de peones básicos.\n\nEl examen: un repaso de ejercicios mezclados y una partida contra el entrenador, que jugará como un rival de unos 1200."
      },
      {
        "text": "Gana la partida para completar la Parte 2. Consejo: aplica la rutina JCA y el reparto del reloj que acabas de aprender. ¡Suerte!"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "4r2k/1pp3pp/p7/2P5/3pn1Bq/5Q1P/PB5P/R4K2 b - - 2 27",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e4d2"
        ],
        "explain": "La línea: 27…Cd2+ 28.Rg2 Cxf3."
      },
      {
        "kind": "move",
        "fen": "3r1rk1/ppp2pp1/3q2np/5N2/3P4/P1P3P1/1P1Q1PKP/R3R3 b - - 0 18",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d6d5"
        ],
        "explain": "La línea: 18…Dd5+ 19.Rg1 Dxf5."
      },
      {
        "kind": "move",
        "fen": "r1b2rk1/pp4pp/2n5/3q1p2/3Pp3/3BPN2/P2Q1PPP/R1R3K1 w - - 0 16",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3c4"
        ],
        "explain": "La línea: 16.Ac4 Dxc4 17.Txc4."
      },
      {
        "kind": "move",
        "fen": "2b1k2r/rp4pp/4pp2/6q1/2QP4/3n2P1/PP3P1P/R4R1K w k - 0 22",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c4c8"
        ],
        "explain": "La línea: 22.Dxc8+ Rf7 23.Dxh8."
      },
      {
        "kind": "move",
        "fen": "2rqn1k1/1b2b1pp/2n1pr2/p2p2B1/Pp1P4/1Q3N2/NP3PPP/2R1RBK1 b - - 1 19",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f6f3"
        ],
        "explain": "La línea: 19…Txf3 20.Dxf3 Axg5."
      },
      {
        "kind": "move",
        "fen": "2q3k1/R4pp1/2p2b1p/2B5/3P4/2P3PQ/5P1K/4r3 b - - 1 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e1h1"
        ],
        "explain": "La línea: 35…Th1+ 36.Rxh1 Dxh3+."
      }
    ],
    "bank": {
      "themes": [
        "fork",
        "pin",
        "skewer",
        "discoveredAttack",
        "deflection",
        "capturingDefender",
        "mateIn2"
      ],
      "maxRating": 1300,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (nivel 1200)",
      "maxMoves": 200,
      "elo": 1200,
      "win": true
    }
  }
]
