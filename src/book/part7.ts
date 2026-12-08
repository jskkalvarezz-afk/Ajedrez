import type { Chapter } from './types'

// Parte 7: Gran Maestro y más allá (2500 → 3000). Generado con scripts de apoyo; los ejemplos y ejercicios marcados como
// «partida real» salen de la base pública de problemas de Lichess (CC0). Todo verificado con Stockfish.

export const PART7: Chapter[] = [
  {
    "id": "P7C01",
    "part": 7,
    "num": 1,
    "title": "Ideas de los motores modernos",
    "summary": [
      "El avance del peón de torre (h4-h5-h6) contra el enroque es un arma moderna habitual.",
      "Los motores sacrifican material a largo plazo por restricción y actividad.",
      "Reyes activos incluso en el medio juego y peones que avanzan para ganar espacio."
    ],
    "pages": [
      {
        "text": "Bienvenido a la Parte 7. Desde 2017 (AlphaZero, Leela, Stockfish con redes neuronales), el ajedrez de élite ha cambiado. Ideas que los motores popularizaron:\n\n• EL PEÓN DE TORRE: h4-h5-h6 contra el enroque, incluso sin preparación, para crear debilidades permanentes.\n• SACRIFICIOS A LARGO PLAZO: un peón o una calidad por restricción duradera del rival.\n• EL REY ACTIVO: el rey participa antes, incluso con damas en el tablero.\n• ESPACIO: avances de peones de flanco para quitar casillas al rival."
      },
      {
        "text": "Las posiciones de este capítulo son jugadas tranquilas de nivel 2500-2900: no hay jaques ni capturas, pero cambian la evaluación."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2600). Juegan negras. Jugada tranquila de nivel GM.\n\nLa solución: 26…De1+ 27.Cg1 h5 28.Dxb7+ Rh6. Pulsa «Ver jugada» para verla.",
        "fen": "Q7/1p5k/2pb2pp/6n1/1q2p3/1B1P3P/PPP1N1P1/7K b - - 1 26",
        "demo": [
          "b4e1",
          "e2g1",
          "h6h5",
          "a8b7",
          "h7h6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2750). Juegan negras. Jugada tranquila de nivel GM.\n\nLa solución: 49…Re5 50.g4 h4 51.Re3 g5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/4k1p1/7p/8/5KP1/6P1/8 b - - 1 49",
        "demo": [
          "e6e5",
          "g3g4",
          "h5h4",
          "f3e3",
          "g6g5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la jugada.",
        "fen": "8/5pp1/4p2p/3pPP2/3K2PP/8/4k3/8 w - - 1 51",
        "tryIt": {
          "kind": "move",
          "fen": "8/5pp1/4p2p/3pPP2/3K2PP/8/4k3/8 w - - 1 51",
          "prompt": "Encuentra la jugada",
          "accept": [
            "h4h5"
          ],
          "explain": "La línea: 51.h5 Rf3 52.g5 exf5 53.g6."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/7r/7P/1k1p3R/4p3/4K3/8/8 w - - 0 55",
        "prompt": "Encuentra la jugada",
        "accept": [
          "h5d5"
        ],
        "explain": "La línea: 55.Txd5+ Rc6 56.Ta5 Rb6 57.Th5 Rc7 58.Rxe4."
      },
      {
        "kind": "move",
        "fen": "r2qk1nr/pp3p1p/2ppb3/3N3Q/2BnPR2/8/PPP3PP/R5K1 w kq - 0 13",
        "prompt": "Encuentra la jugada",
        "accept": [
          "a1f1"
        ],
        "explain": "La línea: 13.Taf1 cxd5 14.Txf7 Ce7 15.Tf8+ Rd7 16.Txd8+."
      },
      {
        "kind": "move",
        "fen": "2r2rk1/1p2ppbp/p2p1np1/3P4/2PQ4/1P4P1/qB3PBP/3R1RK1 w - - 0 17",
        "prompt": "Encuentra la jugada",
        "accept": [
          "d4c3"
        ],
        "explain": "La línea: 17.Dc3 Ch5 18.Td4 b5 19.Ta1 Dxb2 20.Dxb2."
      },
      {
        "kind": "move",
        "fen": "8/6p1/7p/4p2k/4P1bP/5BP1/5K2/8 b - - 2 58",
        "prompt": "Encuentra la jugada",
        "accept": [
          "g4f3"
        ],
        "explain": "La línea: 58…Axf3 59.Rxf3 g6 60.Rf2 Rg4 61.Rg2 g5."
      },
      {
        "kind": "move",
        "fen": "8/8/2p1p2P/4P3/8/2kBK3/1p6/n7 w - - 0 61",
        "prompt": "Encuentra la jugada",
        "accept": [
          "d3b1"
        ],
        "explain": "La línea: 61.Ab1 Cc2+ 62.Re2 Ca3 63.Aa2."
      },
      {
        "kind": "move",
        "fen": "8/5p2/8/3p3k/3P2qp/4P3/5P2/5K1Q b - - 15 51",
        "prompt": "Encuentra la jugada",
        "accept": [
          "g4d1"
        ],
        "explain": "La línea: 51…Dd1+ 52.Rg2 Dxh1+ 53.Rxh1 f5 54.Rg2 f4."
      }
    ],
    "bank": {
      "themes": [
        "quietMove"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C02",
    "part": 7,
    "num": 2,
    "title": "Profilaxis y restricción a nivel GM",
    "summary": [
      "A nivel GM, el rival casi nunca regala: hay que quitarle opciones hasta que no tenga buenas.",
      "Busca la jugada que impide la idea más fuerte del rival sin empeorar tu posición.",
      "La restricción paciente gana más partidas que los ataques espectaculares."
    ],
    "pages": [
      {
        "text": "A partir de 2500 la táctica la ven los dos jugadores. Las partidas se ganan por restricción: dejar al rival sin rupturas, sin casillas y sin planes, y esperar al error.\n\nPregunta constante: «¿cuál es la mejor jugada del rival ahora mismo?». Si es buena, impídela. Si no tiene ninguna buena, mejora tu posición sin prisa."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2600). Juegan negras. Defensa o profilaxis precisa.\n\nLa solución: 31…b5 32.h6 Re5 33.c3 Rf5 34.a3 Re5. Pulsa «Ver jugada» para verla.",
        "fen": "8/7p/1pp5/5k1P/1P2p3/4K3/P1P5/8 b - - 1 31",
        "demo": [
          "b6b5",
          "h5h6",
          "f5e5",
          "c2c3",
          "e5f5",
          "a2a3",
          "f5e5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2750). Juegan blancas. Defensa o profilaxis precisa.\n\nLa solución: 30.Rf3 Dd1+ 31.Rf4 Df1+ 32.Rg3 Dxf5 33.Dxf5. Pulsa «Ver jugada» para verla.",
        "fen": "r6k/pb5p/1p2Q3/3p1R2/3P4/4P3/PP1q1KPP/8 w - - 3 30",
        "demo": [
          "f2f3",
          "d2d1",
          "f3f4",
          "d1f1",
          "f4g3",
          "f1f5",
          "e6f5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/8/2p4p/1p2k1pP/2b3P1/1BP2P2/5K2/8 w - - 1 39",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/2p4p/1p2k1pP/2b3P1/1BP2P2/5K2/8 w - - 1 39",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "b3c4"
          ],
          "explain": "La línea: 39.Axc4 bxc4 40.Re3 Re6 41.Re4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2R5/1P6/2Pk4/4p3/8/4r3/2K2p2/8 b - - 0 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f2f1q"
        ],
        "explain": "La línea: 47…f1=D 48.b8=D+ Rd5 49.Td8+ Rc4."
      },
      {
        "kind": "move",
        "fen": "8/p2k4/1p4pp/4p3/2K1P3/P1P3P1/7P/8 b - - 1 30",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d7c6"
        ],
        "explain": "La línea: 30…Rc6 31.g4 a5 32.Rb3 Rc5."
      },
      {
        "kind": "move",
        "fen": "8/8/4k3/pp3p2/5K2/PPP4p/7P/8 w - - 2 39",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f4g3"
        ],
        "explain": "La línea: 39.Rg3 Re5 40.Rxh3 Rf4 41.Rg2 Re3 42.Rf1."
      },
      {
        "kind": "move",
        "fen": "6k1/1R4pp/p2p4/3Pp1Q1/3nP3/5rP1/q5K1/3Rr3 w - - 0 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g2h3"
        ],
        "explain": "La línea: 33.Rh3 Ce6 34.dxe6 Dxe6+ 35.Rg2."
      },
      {
        "kind": "move",
        "fen": "r4rk1/2p5/4Q3/4P3/4P2P/8/p3B3/6K1 b - - 0 45",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g8h7"
        ],
        "explain": "La línea: 45…Rh7 46.Dxa2 Txa2."
      },
      {
        "kind": "move",
        "fen": "4r3/7p/pp3pk1/3Qn3/5P2/7R/2PB2PP/q5K1 w - - 1 36",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g1f2"
        ],
        "explain": "La línea: 36.Rf2 Cg4+ 37.Rg3 f5 38.Th5."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C03",
    "part": 7,
    "num": 3,
    "title": "Defensa de élite: aguantar posiciones malas",
    "summary": [
      "Los GM salvan posiciones perdidas encontrando la única defensa una y otra vez.",
      "Busca recursos ocultos: contraataque, sacrificio defensivo, fortaleza, ahogado.",
      "Hazle la vida difícil al rival: la defensa más resistente, no la más cómoda."
    ],
    "pages": [
      {
        "text": "Al máximo nivel, la defensa es un arte. Los grandes defensores encuentran recursos donde parece que no los hay:\n• Un contraataque que llega justo a tiempo.\n• Un sacrificio defensivo que rompe el ataque.\n• Una fortaleza.\n• Un ahogado o un jaque perpetuo.\n\nEn cada ejercicio de este capítulo solo hay una defensa buena."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2550). Juegan blancas. Solo una jugada salva la posición.\n\nLa solución: 47.Rh2 g4 48.Ta5+ Rh6 49.h4. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/R7/6pk/8/6KP/p5P1/r7 w - - 0 47",
        "demo": [
          "g3h2",
          "g5g4",
          "a6a5",
          "h5h6",
          "h3h4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2750). Juegan blancas. Solo una jugada salva la posición.\n\nLa solución: 31.Ta8 Te7 32.Df8+ Rg6 33.Td8 Df3 34.Txd3 Ta7 35.Rh2. Pulsa «Ver jugada» para verla.",
        "fen": "1Q6/3r1kpp/4pp2/2Pq4/1P5P/3bB3/5P2/R5K1 w - - 3 31",
        "demo": [
          "a1a8",
          "d7e7",
          "b8f8",
          "f7g6",
          "a8d8",
          "d5f3",
          "d8d3",
          "e7a7",
          "g1h2"
        ]
      },
      {
        "text": "Pruébalo: encuentra la defensa.",
        "fen": "6k1/p6p/1p6/2pP1R2/2P5/5p1r/PP1K4/8 w - - 0 41",
        "tryIt": {
          "kind": "move",
          "fen": "6k1/p6p/1p6/2pP1R2/2P5/5p1r/PP1K4/8 w - - 0 41",
          "prompt": "Encuentra la defensa",
          "accept": [
            "d5d6"
          ],
          "explain": "La línea: 41.d6 Th2+ 42.Rc3 Th6 43.d7 Td6 44.Td5 Txd7 45.Txd7."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/p1p1k3/2P1ppp1/1P4P1/P2K1P2/8/8 b - - 2 37",
        "prompt": "Encuentra la defensa",
        "accept": [
          "f5g4"
        ],
        "explain": "La línea: 37…fxg4 38.fxg4 Rd5 39.Re3 e4 40.a4 Re5."
      },
      {
        "kind": "move",
        "fen": "r3rnkb/pp2p2p/3p2p1/3P2P1/2n2B2/5P1B/1PPK3Q/q2R2NR w - - 3 21",
        "prompt": "Encuentra la defensa",
        "accept": [
          "d2e2"
        ],
        "explain": "La línea: 21.Re2 Dxb2 22.Ae6+ Cxe6 23.Dxh7+ Rf8 24.dxe6."
      },
      {
        "kind": "move",
        "fen": "8/3k2p1/1K6/2P1n3/1P6/8/2P4P/8 w - - 7 57",
        "prompt": "Encuentra la defensa",
        "accept": [
          "b6b7"
        ],
        "explain": "La línea: 57.Rb7 Cc6 58.b5 Cd8+ 59.Rb8 Ce6 60.c6+."
      },
      {
        "kind": "move",
        "fen": "5rk1/pq2p2p/3pP1pQ/1p1P1p2/5P2/1P6/1Pr3PP/3R1RK1 w - - 1 25",
        "prompt": "Encuentra la defensa",
        "accept": [
          "d1d3"
        ],
        "explain": "La línea: 25.Td3 Db6+ 26.Rh1 Df2 27.Tg1 Tc1 28.Txc1."
      },
      {
        "kind": "move",
        "fen": "8/3bkB2/p2p1pK1/1p1PpP2/1P1pP3/P2P4/8/8 w - - 1 45",
        "prompt": "Encuentra la defensa",
        "accept": [
          "f7e6"
        ],
        "explain": "La línea: 45.Ae6 Ae8+ 46.Rh6 Rf8 47.Ac8."
      },
      {
        "kind": "move",
        "fen": "r3nr2/1p1bq2k/p3p1p1/3pQpPp/5N1P/P2B4/1PP5/1K3R1R w - - 4 25",
        "prompt": "Encuentra la defensa",
        "accept": [
          "f4g6"
        ],
        "explain": "La línea: 25.Cxg6 Rxg6 26.Txf5 Txf5 27.Axf5+ Rf7 28.Ah7."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C04",
    "part": 7,
    "num": 4,
    "title": "Cálculo de élite",
    "summary": [
      "Un GM calcula variantes forzadas de 8-12 jugadas con precisión.",
      "Clave: posiciones intermedias claras en la cabeza y evaluación correcta al final.",
      "Entrena con posiciones largas, sin mover las piezas, y comprueba siempre."
    ],
    "pages": [
      {
        "text": "Las posiciones de este capítulo tienen variantes de 6 a 7 jugadas por bando, de nivel 2500 a 2900. Son el entrenamiento más exigente del libro.\n\nConsejo de Kotov: en cada posición, decide las candidatas primero y calcula cada rama UNA sola vez, con orden. Volver atrás una y otra vez gasta tiempo y energía."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2600). Juegan negras. Variante muy larga. Visualiza.\n\nLa solución: 32…Th1+ 33.Rg3 Tf1 34.Cf6+ Rg7 35.Dxd8 d1=D. Pulsa «Ver jugada» para verla.",
        "fen": "3r4/4Qp1k/p5pp/3N4/6P1/8/PP1p2PK/2r5 b - - 1 32",
        "demo": [
          "c1h1",
          "h2g3",
          "h1f1",
          "d5f6",
          "h7g7",
          "e7d8",
          "d2d1q"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2750). Juegan negras. Variante muy larga. Visualiza.\n\nLa solución: 25…Txf3 26.Cxf3 Ad5 27.e4 Dg6 28.Ch4 Axe4+ 29.f3 Axd3. Pulsa «Ver jugada» para verla.",
        "fen": "5rk1/p5pp/3bb2q/8/3P4/2nQPB1p/P2N1P2/1RB2R1K b - - 3 25",
        "demo": [
          "f8f3",
          "d2f3",
          "e6d5",
          "e3e4",
          "h6g6",
          "f3h4",
          "d5e4",
          "f2f3",
          "e4d3"
        ]
      },
      {
        "text": "Pruébalo: calcula hasta el final.",
        "fen": "8/5pp1/2k1p3/3pP1P1/3K4/4P3/2P5/8 w - - 4 44",
        "tryIt": {
          "kind": "move",
          "fen": "8/5pp1/2k1p3/3pP1P1/3K4/4P3/2P5/8 w - - 4 44",
          "prompt": "Calcula hasta el final",
          "accept": [
            "e3e4"
          ],
          "explain": "La línea: 44.e4 dxe4 45.c4 Rb6 46.Rxe4 Rc5 47.Rd3 Rb4 48.Rd4 g6 49.Rd3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r4r1k/pp1Q2p1/1q2B2p/5n2/6n1/2N2N2/PPP2PPP/R1B1R1K1 b - - 0 16",
        "prompt": "Calcula hasta el final",
        "accept": [
          "b6f2"
        ],
        "explain": "La línea: 16…Dxf2+ 17.Rh1 Dxe1+ 18.Cxe1 Cg3+ 19.hxg3 Tf1#."
      },
      {
        "kind": "move",
        "fen": "4r1k1/3Q1pp1/p2p2qp/3P4/1P2r1P1/7P/P4R2/4R1K1 w - - 0 35",
        "prompt": "Calcula hasta el final",
        "accept": [
          "d7e8"
        ],
        "explain": "La línea: 35.Dxe8+ Txe8 36.Txe8+ Rh7 37.Tf5 f6 38.Tf8."
      },
      {
        "kind": "move",
        "fen": "8/5p2/ppk1p1p1/6Pp/PPKP3P/5P2/8/8 w - - 1 55",
        "prompt": "Calcula hasta el final",
        "accept": [
          "b4b5"
        ],
        "explain": "La línea: 55.b5+ axb5+ 56.axb5+ Rd7 57.Rd3 Re7 58.Re4 f6 59.gxf6+ Rxf6 60.f4."
      },
      {
        "kind": "move",
        "fen": "2r1k2r/2q1Ppp1/p1np3p/4pP2/7P/2p1BQ2/PPP2PB1/2KR3R b k - 0 16",
        "prompt": "Calcula hasta el final",
        "accept": [
          "c3b2"
        ],
        "explain": "La línea: 16…cxb2+ 17.Rb1 Cb4 18.De4 Da5 19.Dd5 Cxd5."
      },
      {
        "kind": "move",
        "fen": "r1q1n1k1/1pb4p/1np3pP/4p3/p3P3/5Q2/PPP2P1N/2KR2R1 w - - 2 27",
        "prompt": "Calcula hasta el final",
        "accept": [
          "g1g6"
        ],
        "explain": "La línea: 27.Txg6+ hxg6 28.h7+ Rxh7 29.Df7+ Cg7 30.Cf3 Rh6 31.Tg1."
      },
      {
        "kind": "move",
        "fen": "7R/8/7P/8/4K1p1/6k1/7r/8 b - - 0 96",
        "prompt": "Calcula hasta el final",
        "accept": [
          "h2h5"
        ],
        "explain": "La línea: 96…Th5 97.h7 Rh3 98.Rf4 Th4 99.Tg8 Txh7."
      }
    ],
    "bank": {
      "themes": [
        "veryLong"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C05",
    "part": 7,
    "num": 5,
    "title": "Finales de élite",
    "summary": [
      "La técnica de Carlsen: presión constante, sin riesgos, hasta que el rival falle.",
      "En los finales de élite cada tiempo cuenta: calcula carreras de peones con exactitud.",
      "Conoce los finales teóricos: te dicen a qué posición ir."
    ],
    "pages": [
      {
        "text": "Los finales son donde Carlsen ha marcado diferencias. Su técnica:\n1. Llevar la partida a finales donde solo él puede ganar.\n2. Mejorar cada pieza antes de actuar.\n3. Presionar en los dos flancos.\n4. Esperar el error, con paciencia infinita.\n\nLas posiciones de este capítulo son finales de nivel 2500-2900 donde una jugada precisa decide."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2600). Juegan blancas. Final de nivel GM.\n\nLa solución: 54.Rxb5 d2 55.c7 d1=D 56.c8=D. Pulsa «Ver jugada» para verla.",
        "fen": "8/k4p1P/P1P1pP2/1rK1P3/8/3p4/8/8 w - - 3 54",
        "demo": [
          "c5b5",
          "d3d2",
          "c6c7",
          "d2d1q",
          "c7c8q"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2750). Juegan negras. Final de nivel GM.\n\nLa solución: 41…Txa2+ 42.Rd1 Rh7 43.Axc3 bxc3. Pulsa «Ver jugada» para verla.",
        "fen": "7k/1R4p1/8/6Pp/rp2p2P/2p5/P1Kn1P2/B6R b - - 3 41",
        "demo": [
          "a4a2",
          "c2d1",
          "h8h7",
          "a1c3",
          "b4c3"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/2k5/p6p/np3P1K/1P6/8/8/8 w - - 0 68",
        "tryIt": {
          "kind": "move",
          "fen": "8/2k5/p6p/np3P1K/1P6/8/8/8 w - - 0 68",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f5f6"
          ],
          "explain": "La línea: 68.f6 Rd7 69.Rxh6 Re6 70.Rg7 Cc6 71.f7."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/p7/2p5/2k3pp/P1P5/3K2PP/2P5/8 b - - 1 42",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c5b4"
        ],
        "explain": "La línea: 42…Rb4 43.Rd4 a5 44.Re5 Rxa4."
      },
      {
        "kind": "move",
        "fen": "8/8/3BQ3/3p1P2/8/3kN2p/6pK/r7 b - - 2 62",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g2g1q"
        ],
        "explain": "La línea: 62…g1=D+ 63.Rxh3 Dxe3+ 64.Dxe3+ Rxe3."
      },
      {
        "kind": "move",
        "fen": "8/8/2k5/2p5/R7/Prp5/1PK5/8 b - - 0 61",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3b2"
        ],
        "explain": "La línea: 61…cxb2 62.Rb1 Rd5."
      },
      {
        "kind": "move",
        "fen": "8/8/5k1p/pr4p1/3K2P1/R6P/P7/8 w - - 6 44",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3b3"
        ],
        "explain": "La línea: 44.Tb3 Txb3 45.axb3 h5 46.Rd5."
      },
      {
        "kind": "move",
        "fen": "5k2/6pp/5b2/5R2/1p3P1P/1P1r2P1/pKP5/8 w - - 0 36",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5f6"
        ],
        "explain": "La línea: 36.Txf6+ gxf6 37.cxd3 h5 38.f5 a1=T 39.Rxa1."
      },
      {
        "kind": "move",
        "fen": "6k1/3r1pp1/1pN1p3/p6p/1bRPP3/3Q2P1/5PK1/q7 w - - 4 34",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c6b4"
        ],
        "explain": "La línea: 34.Cxb4 axb4 35.Tc8+ Rh7 36.Db5."
      }
    ],
    "bank": {
      "themes": [
        "endgame"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C06",
    "part": 7,
    "num": 6,
    "title": "Repertorio completo de GM: mantenimiento y sorpresas",
    "summary": [
      "Mantén tu repertorio: revisa las partidas de élite en tus líneas cada mes.",
      "Ten preparadas sorpresas para partidas clave: líneas secundarias poco estudiadas.",
      "Tu repertorio del libro: Española e Italiana; Siciliana Abierta; Avance; 1…e5 con Marshall y Berlinesa; GDR, Catalana y Nimzoindia."
    ],
    "pages": [
      {
        "text": "Tu repertorio, construido parte a parte:\n\nCON BLANCAS (1.e4): Española (Italiana como segunda arma), Siciliana Abierta (Alapin como alternativa), Avance contra Francesa y Caro-Kann. Opción especial: 1.d4 y Gambito de Dama.\n\nCON NEGRAS: contra 1.e4, 1…e5 con Española Cerrada, Marshall o Berlinesa. Contra 1.d4, GDR (Ortodoxa, Tartakower) y Nimzoindia. Contra 1.c4 y 1.Cf3, esquema …e6-d5."
      },
      {
        "text": "A nivel GM, el repertorio se mantiene vivo:\n1. Cada mes, revisa las partidas de élite en tus líneas: la teoría cambia.\n2. Ten un archivo con tus análisis y las ideas nuevas.\n3. Prepara sorpresas para partidas clave: una línea secundaria que el rival no espere.\n4. No cambies todo de golpe: cambia una línea cada vez."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "¿Cada cuánto conviene revisar tus líneas con las partidas de élite?",
        "options": [
          "Cada mes",
          "Nunca",
          "Solo cuando pierdes"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Partida clave contra un rival que conoce tu repertorio. ¿Qué haces?",
        "options": [
          "Sacar una sorpresa preparada",
          "Jugar lo de siempre sin preparar",
          "Improvisar una apertura nueva"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "opening",
        "masterVsMaster"
      ],
      "maxRating": 2900,
      "count": 6
    }
  },
  {
    "id": "P7C07",
    "part": 7,
    "num": 7,
    "title": "Partidas de superGM: momentos decisivos",
    "summary": [
      "Los mejores del mundo también deciden sus partidas en pocos momentos.",
      "Sus jugadas decisivas suelen ser simples cuando las ves: el mérito es verlas.",
      "Estudia cómo convierten: casi nunca arriesgan con ventaja."
    ],
    "pages": [
      {
        "text": "Las posiciones de este capítulo salen de partidas entre superGM (jugadores de más de 2700) y entre maestros titulados. Son los momentos en que se decidió la partida.\n\nCompara tu forma de pensar con la suya: ¿miraste la jugada correcta?, ¿la descartaste?, ¿por qué?"
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2300). Juegan blancas. Posición de una partida entre los mejores jugadores del mundo o entre maestros.\n\nLa solución: 18.Cxf6+ Rh8 19.Cd5. Pulsa «Ver jugada» para verla.",
        "fen": "r4rk1/1b1N1ppp/2qbpn2/pp6/5B2/1BP5/PP2QPPP/3R1RK1 w - - 4 18",
        "demo": [
          "d7f6",
          "g8h8",
          "f6d5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2550). Juegan negras. Posición de una partida entre los mejores jugadores del mundo o entre maestros.\n\nLa solución: 36…Tg8 37.g4 hxg4. Pulsa «Ver jugada» para verla.",
        "fen": "2r5/5p2/p2rpk2/5p1p/2PNbP2/1PR1K1PP/4R3/8 b - - 4 36",
        "demo": [
          "c8g8",
          "g3g4",
          "h5g4"
        ]
      },
      {
        "text": "Pruébalo: juega como un supergm.",
        "fen": "2r3k1/5ppp/3N4/p2Q1b2/8/2PnqB2/P5PP/R6K w - - 2 28",
        "tryIt": {
          "kind": "move",
          "fen": "2r3k1/5ppp/3N4/p2Q1b2/8/2PnqB2/P5PP/R6K w - - 2 28",
          "prompt": "Juega como un superGM",
          "accept": [
            "d5f7"
          ],
          "explain": "La línea: 28.Dxf7+ Rh8 29.Dxg7+ Rxg7 30.Cxf5+ Rh8 31.Cxe3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r3r1k1/5p2/2bP3p/p3BRq1/P7/8/2p2QPP/4R2K b - - 3 39",
        "prompt": "Juega como un superGM",
        "accept": [
          "c2c1q"
        ],
        "explain": "La línea: 39…c1=D 40.Txg5+ Dxg5."
      },
      {
        "kind": "move",
        "fen": "4k3/pp1bq3/5nNQ/3p1P2/8/P4PPp/1P3R1P/2r1rR1K w - - 7 33",
        "prompt": "Juega como un superGM",
        "accept": [
          "h6c1"
        ],
        "explain": "La línea: 33.Dxc1 Txc1 34.Cxe7."
      },
      {
        "kind": "move",
        "fen": "8/8/8/6p1/3K1pk1/4P1P1/N6P/8 b - - 0 47",
        "prompt": "Juega como un superGM",
        "accept": [
          "f4f3"
        ],
        "explain": "La línea: 47…f3 48.h3+ Rxh3 49.Cc3 f2 50.Ce4 f1=D."
      },
      {
        "kind": "move",
        "fen": "5k2/5p2/2N1pK2/4P3/5P2/3b4/8/8 w - - 11 47",
        "prompt": "Juega como un superGM",
        "accept": [
          "c6d8"
        ],
        "explain": "La línea: 47.Cd8 Re8 48.Cxf7 Rd7 49.Cd6."
      },
      {
        "kind": "move",
        "fen": "b5qk/4b1rp/5p2/1p3P2/3N2PQ/1n1PB1R1/7P/1B2K3 b - - 0 39",
        "prompt": "Juega como un superGM",
        "accept": [
          "b3d4"
        ],
        "explain": "La línea: 39…Cxd4 40.Axd4 Db3."
      },
      {
        "kind": "move",
        "fen": "3r1rk1/1b4np/1B4p1/pB2q3/P2p4/1QP3P1/1P5P/R4RK1 b - - 1 26",
        "prompt": "Juega como un superGM",
        "accept": [
          "g8h8"
        ],
        "explain": "La línea: 26…Rh8 27.cxd4 De4 28.d5 Axd5."
      }
    ],
    "bank": {
      "themes": [
        "superGM",
        "masterVsMaster"
      ],
      "maxRating": 3100,
      "count": 6
    }
  },
  {
    "id": "P7C08",
    "part": 7,
    "num": 8,
    "title": "Partidas modelo V: la Siempreviva y el arte del ataque",
    "summary": [
      "Con iniciativa, los jaques y las amenazas mandan sobre el material.",
      "Antes de defenderte de una amenaza, mira si puedes atacar primero con jaques.",
      "Los mates con piezas menores aparecen cuando el rey está en el centro."
    ],
    "pages": [
      {
        "text": "LA SIEMPREVIVA: Anderssen contra Dufresne, Berlín 1852. Un Gambito Evans: las blancas dan un peón para desarrollar rápido y abrir el centro.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "e2e4",
          "e7e5",
          "g1f3",
          "b8c6",
          "f1c4",
          "f8c5",
          "b2b4",
          "c5b4",
          "c2c3",
          "b4a5",
          "d2d4",
          "e5d4",
          "e1g1",
          "d4d3",
          "d1b3",
          "d8f6",
          "e4e5",
          "f6g6",
          "f1e1",
          "g8e7",
          "c1a3",
          "b7b5",
          "b3b5",
          "a8b8",
          "b5a4",
          "a5b6",
          "b1d2",
          "c8b7",
          "d2e4",
          "g6f5",
          "c4d3",
          "f5h5"
        ]
      },
      {
        "text": "Con las piezas negras sin coordinar, 17.Cf6+!! abre la columna e y la diagonal hacia el rey.",
        "fen": "1r2k2r/pbppnppp/1bn5/4P2q/Q3N3/B1PB1N2/P4PPP/R3R1K1 w k - 1 17",
        "demo": [
          "e4f6",
          "g7f6",
          "e5f6",
          "h8g8",
          "a1d1",
          "h5f3"
        ]
      },
      {
        "text": "Las negras amenazan mate en g2. Anderssen ataca primero, con jaques.",
        "fen": "1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20",
        "demo": [
          "e1e7",
          "c6e7"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20",
          "prompt": "Ataca con jaque",
          "accept": [
            "e1e7"
          ]
        }
      },
      {
        "text": "Y ahora, el sacrificio de dama que da nombre a la partida: mate en 4.",
        "fen": "1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21",
        "demo": [
          "a4d7",
          "e8d7",
          "d3f5",
          "d7e8",
          "f5d7",
          "e8f8",
          "a3e7"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21",
          "prompt": "Mate en 4",
          "accept": [
            "a4d7"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20",
        "prompt": "Ataca con jaque",
        "accept": [
          "e1e7"
        ]
      },
      {
        "kind": "move",
        "fen": "1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21",
        "prompt": "Mate en 4",
        "accept": [
          "a4d7"
        ]
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "mateIn4",
        "mateIn5"
      ],
      "maxRating": 2900,
      "count": 6
    }
  },
  {
    "id": "P7C09",
    "part": 7,
    "num": 9,
    "title": "Rápidas y blitz de élite: intuición y patrones",
    "summary": [
      "En rápidas, los GM juegan con patrones: miles de posiciones guardadas en la memoria.",
      "Los ejercicios cortos y rápidos de nivel alto entrenan esa intuición.",
      "Primera impresión, comprobación rápida de jaques y capturas, y mover."
    ],
    "pages": [
      {
        "text": "Tu formato favorito son las partidas de 10 minutos. Los mejores del mundo pasan de 3000 en rápidas online porque reconocen patrones al instante.\n\nEste capítulo son posiciones de solución corta pero de nivel 2500-2900: no necesitas calcular mucho, necesitas VER. Intenta resolver cada una en menos de 30 segundos."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2550). Juegan negras. Solución corta, nivel alto.\n\nLa solución: 21…axb3 22.Txg7+ Cxg7. Pulsa «Ver jugada» para verla.",
        "fen": "r4rk1/1p3ppp/3Rnq1B/4p2Q/p3P3/1P6/1PP2P1P/2K3R1 b - - 1 21",
        "demo": [
          "a4b3",
          "g1g7",
          "e6g7"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2700). Juegan negras. Solución corta, nivel alto.\n\nLa solución: 41…Re7 42.Db4+ Re6. Pulsa «Ver jugada» para verla.",
        "fen": "2r2k2/5p2/2P5/4p3/2Q1P1R1/3pqPK1/8/8 b - - 0 41",
        "demo": [
          "f8e7",
          "c4b4",
          "e7e6"
        ]
      },
      {
        "text": "Pruébalo: rápido: la mejor jugada.",
        "fen": "2r2rk1/1pqbBpbp/p5p1/4P2n/8/1NN4P/PPP1Q1P1/2KR3R b - - 0 16",
        "tryIt": {
          "kind": "move",
          "fen": "2r2rk1/1pqbBpbp/p5p1/4P2n/8/1NN4P/PPP1Q1P1/2KR3R b - - 0 16",
          "prompt": "Rápido: la mejor jugada",
          "accept": [
            "d7b5"
          ],
          "explain": "La línea: 16…Ab5 17.Cxb5 Dxe7."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "3r3r/p4p2/kp2p2p/2q1N1p1/4Qn2/2P4P/PP3P2/2KR3R w - - 0 24",
        "prompt": "Rápido: la mejor jugada",
        "accept": [
          "e5f7"
        ],
        "explain": "La línea: 24.Cxf7 Txd1+ 25.Txd1."
      },
      {
        "kind": "move",
        "fen": "8/6pk/7p/2p5/3q2P1/4QPKP/8/8 w - - 2 44",
        "prompt": "Rápido: la mejor jugada",
        "accept": [
          "e3d4"
        ],
        "explain": "La línea: 44.Dxd4 cxd4 45.f4."
      },
      {
        "kind": "move",
        "fen": "8/8/5p2/3p1kPp/1p1P4/1P3PP1/4K3/8 b - - 0 40",
        "prompt": "Rápido: la mejor jugada",
        "accept": [
          "f5g5"
        ],
        "explain": "La línea: 40…Rxg5 41.f4+ Rg4."
      },
      {
        "kind": "mate2",
        "fen": "4r1k1/p2bp2p/3pNp2/1p1P1PpQ/6N1/1P4PK/P5BP/2rq4 w - - 4 32",
        "explain": "La línea: 32.Df7+ Rxf7 33.Ch6#."
      },
      {
        "kind": "move",
        "fen": "6k1/5p2/4p1pp/3p4/1P1Q1PPK/2P4P/2q5/8 b - - 1 48",
        "prompt": "Rápido: la mejor jugada",
        "accept": [
          "e6e5"
        ],
        "explain": "La línea: 48…e5 49.fxe5 Dg2."
      },
      {
        "kind": "move",
        "fen": "1R6/8/1P4p1/2p1p1k1/1rP5/1P6/2K5/8 w - - 0 49",
        "prompt": "Rápido: la mejor jugada",
        "accept": [
          "c2d3"
        ],
        "explain": "La línea: 49.Rd3 Rf4 50.b7."
      }
    ],
    "bank": {
      "themes": [
        "short"
      ],
      "maxRating": 3000,
      "count": 6
    }
  },
  {
    "id": "P7C10",
    "part": 7,
    "num": 10,
    "title": "Construir tu propio entrenamiento",
    "summary": [
      "A partir de cierto nivel, nadie conoce tus debilidades mejor que tú: diséñate el entrenamiento.",
      "Equilibrio semanal: cálculo, finales, aperturas, partidas lentas y revisión.",
      "Mide: ELO, precisión en tus partidas, porcentaje de ejercicios resueltos."
    ],
    "pages": [
      {
        "text": "Has llegado al final del camino que te propone el libro. A partir de aquí, el entrenamiento lo diseñas tú. Un plan semanal de alguien que aspira a GM (adáptalo a tu tiempo):\n\n• Cálculo: posiciones largas, 3 días.\n• Finales: técnica y teoría, 2 días.\n• Aperturas: mantenimiento, 1-2 días.\n• Partidas lentas: 2-3 por semana, revisadas.\n• Partidas rápidas: para practicar, nunca en exceso."
      },
      {
        "text": "MIDE tu progreso: ELO, sí, pero también la precisión de tus partidas (la revisión de la app), el porcentaje de ejercicios resueltos a la primera y qué patrones de error se repiten. Cuando un tipo de error desaparezca, cambia el foco."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "Llevas un mes perdiendo puntos en finales de torres. ¿Qué cambias?",
        "options": [
          "Más días de finales de torres en el plan",
          "Más aperturas",
          "Más blitz"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿Qué es lo más importante después de cada partida lenta?",
        "options": [
          "Revisarla",
          "Jugar otra enseguida",
          "Nada"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "veryLong",
        "endgame",
        "quietMove"
      ],
      "maxRating": 2900,
      "count": 6
    }
  },
  {
    "id": "P7C11",
    "part": 7,
    "num": 11,
    "title": "Psicología de competición al máximo nivel",
    "summary": [
      "Al máximo nivel, la diferencia está en los nervios: quien mantiene la calma en los momentos críticos gana.",
      "Rutinas fijas antes y durante la partida; nunca dejes que una mala jugada te arrastre.",
      "Juega la posición, no al rival ni el resultado."
    ],
    "pages": [
      {
        "text": "Los jugadores de élite trabajan la cabeza tanto como el ajedrez:\n\n1. CALMA en los momentos críticos: respira, levántate si hace falta, vuelve al método (candidatas, cálculo, comprobación).\n2. TRAS UN ERROR, no hay que arreglarlo todo en una jugada: evalúa la nueva posición desde cero.\n3. JUEGA LA POSICIÓN: no al nombre del rival ni al resultado que necesitas."
      },
      {
        "text": "4. ENERGÍA: el deporte y el sueño cuentan. Los mejores jugadores del mundo entrenan físicamente.\n5. CONFIANZA realista: sabes lo que sabes. Este libro te ha dado las herramientas; el resto es práctica y partidas."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "Acabas de cometer un error y tu posición ha empeorado. ¿Qué haces?",
        "options": [
          "Evalúo la nueva posición desde cero y busco la mejor defensa",
          "Busco compensarlo con un ataque desesperado",
          "Abandono"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Te enfrentas a un rival con 200 puntos más. ¿Qué haces?",
        "options": [
          "Juego la posición, como contra cualquiera",
          "Ofrezco tablas pronto",
          "Juego muy arriesgado para sorprenderle"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "crushing",
        "defensiveMove"
      ],
      "maxRating": 2900,
      "count": 6
    }
  },
  {
    "id": "P7C12",
    "part": 7,
    "num": 12,
    "title": "Las posiciones que separan al MI del GM",
    "summary": [
      "Las posiciones de 2700 en adelante mezclan todo: táctica profunda, defensa, finales.",
      "Si resuelves la mitad a la primera, tu cálculo ya es de GM.",
      "Repite las que falles a la semana: ahí está el progreso."
    ],
    "pages": [
      {
        "text": "El capítulo más difícil del libro: posiciones de nivel 2700 a 3000, de todos los temas. Son la prueba de que tu cálculo y tu comprensión llegan al nivel de Gran Maestro.\n\nRegla: si fallas una, no mires la solución enseguida. Vuelve a ella al día siguiente."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2750). Juegan negras. Nivel GM.\n\nLa solución: 19…Dd4+ 20.Re2 Dc4+ 21.Rf2 Dc2+ 22.Re3 De4+. Pulsa «Ver jugada» para verla.",
        "fen": "r1b4k/pp3Qpp/1q2BP2/3p4/1b6/6P1/PP5P/R1BK3R b - - 0 19",
        "demo": [
          "b6d4",
          "d1e2",
          "d4c4",
          "e2f2",
          "c4c2",
          "f2e3",
          "c2e4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2800). Juegan blancas. Nivel GM.\n\nLa solución: 29.Dg4 Da7 30.Dxe6+ Rf8 31.Dd6+ De7 32.Txf6. Pulsa «Ver jugada» para verla.",
        "fen": "r7/1q2kB2/2p1pb1R/1pPp4/1P1P4/4p3/8/3QK3 w - - 0 29",
        "demo": [
          "d1g4",
          "b7a7",
          "g4e6",
          "e7f8",
          "e6d6",
          "a7e7",
          "h6f6"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/8/5qkp/6p1/5P2/4Q2P/7K/8 b - - 0 60",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/5qkp/6p1/5P2/4Q2P/7K/8 b - - 0 60",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f6f4"
          ],
          "explain": "La línea: 60…Dxf4+ 61.Dg3 Dxg3+ 62.Rxg3 Rf5 63.Rf3 h5 64.Re3 Re5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/6p1/3pk2P/r1P2RK1/7P/8/8 b - - 0 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a4c4"
        ],
        "explain": "La línea: 43…Txc4 44.Txc4 gxh5+ 45.Rf3 dxc4."
      },
      {
        "kind": "move",
        "fen": "4r3/6p1/p4Bk1/Pp1p3p/1PpP2P1/2P2P2/8/4RK2 b - - 0 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e8e1"
        ],
        "explain": "La línea: 35…Txe1+ 36.Rxe1 Rxf6 37.Rf2 Rg5."
      },
      {
        "kind": "move",
        "fen": "r4rk1/1b1n1p2/1qp3pp/p4N2/Pb2p1Q1/2B4P/5PP1/R3NRK1 w - - 0 23",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5h6"
        ],
        "explain": "La línea: 23.Cxh6+ Rh7 24.Cxf7 Axc3 25.Cg5+."
      },
      {
        "kind": "move",
        "fen": "3Q1q2/5pnk/4p2p/p2pP2N/2r5/5P1P/r5P1/5RK1 w - - 0 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5f6"
        ],
        "explain": "La línea: 33.Cf6+ Rg6 34.Dxf8 Tcc2 35.Rh1 Txg2 36.Tg1."
      },
      {
        "kind": "move",
        "fen": "r1b2r2/pp1p2pp/2n4k/1q2p2P/4n2Q/2b2N2/PB3PP1/R5KR w - - 0 17",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b2c1"
        ],
        "explain": "La línea: 17.Ac1+ Tf4 18.g4 g6 19.hxg6+."
      },
      {
        "kind": "move",
        "fen": "4k3/6pp/8/pp1P1Q2/7P/2P5/q5PK/8 w - - 4 42",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5d6"
        ],
        "explain": "La línea: 42.d6 Dc4 43.De5+ Rf7 44.De7+."
      },
      {
        "kind": "move",
        "fen": "4r1k1/ppQ4p/6p1/5p2/8/3B4/PqPb2PP/5R1K w - - 0 22",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c7d7"
        ],
        "explain": "La línea: 22.Dd7 Rf8 23.Ac4 Df6 24.Dxd2."
      },
      {
        "kind": "move",
        "fen": "2r3k1/5p2/p3NQp1/4P3/PbB5/1Pp4P/5PP1/3q2K1 w - - 1 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g1h2"
        ],
        "explain": "La línea: 38.Rh2 fxe6 39.Dxe6+ Rh8 40.Dxc8+."
      },
      {
        "kind": "move",
        "fen": "8/8/4k1pp/8/5P2/5K2/5P2/8 b - - 1 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h6h5"
        ],
        "explain": "La línea: 43…h5 44.Re4 Rf6."
      },
      {
        "kind": "move",
        "fen": "r3Q3/ppk3p1/2n2r2/3p4/1B4P1/5q2/P4P2/2R1K2R w K - 10 29",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b4a5"
        ],
        "explain": "La línea: 29.Aa5+ Rd6 30.Ac7+ Rxc7 31.De7+ Rb6 32.Tb1+."
      }
    ],
    "bank": {
      "themes": [
        "crushing",
        "veryLong"
      ],
      "maxRating": 3200,
      "count": 6
    }
  },
  {
    "id": "P7C13",
    "part": 7,
    "num": 13,
    "title": "Tu estilo: aperturas y planes que te encajan",
    "summary": [
      "Todos los campeones tenían un estilo: Tal atacaba, Petrosian prevenía, Carlsen exprime.",
      "Conoce el tuyo: revisa en qué posiciones ganas y en cuáles pierdes.",
      "Elige aperturas que lleven a tus posiciones, pero entrena también las otras."
    ],
    "pages": [
      {
        "text": "Llegados aquí, ya tienes una forma de jugar propia. Pregúntate:\n• ¿Gano más atacando o en finales?\n• ¿Me siento cómodo en posiciones abiertas o cerradas?\n• ¿Prefiero calcular o maniobrar?\n\nRevisa tus últimas 50 partidas: la respuesta está ahí."
      },
      {
        "text": "Elige aperturas que te lleven a las posiciones donde eres fuerte. Pero no te encierres: el ajedrez completo es la mejor garantía de seguir subiendo. Los campeones del mundo modernos (Carlsen, Caruana, Ding) juegan bien todo tipo de posiciones."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "¿Dónde está la información sobre tu estilo?",
        "options": [
          "En tus propias partidas",
          "En los libros de aperturas",
          "En el ELO de tus rivales"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Ganas casi siempre en ataque y pierdes en finales. ¿Qué haces?",
        "options": [
          "Elijo aperturas de ataque y además entreno finales",
          "Solo juego ataques y evito pensar en finales",
          "Cambio a un estilo defensivo"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "kingsideAttack",
        "endgame"
      ],
      "maxRating": 2900,
      "count": 6
    }
  },
  {
    "id": "P7C14",
    "part": 7,
    "num": 14,
    "title": "Examen final del libro",
    "summary": [
      "Todo lo que has aprendido, de la Parte 0 a la 7.",
      "El ELO llega jugando, revisando y entrenando: el libro te ha dado el mapa.",
      "Sigue usando la app: el entrenamiento diario es el camino."
    ],
    "pages": [
      {
        "text": "Has llegado al final de «El camino al Gran Maestro». De saber mover las piezas a las posiciones de los mejores del mundo.\n\nEl examen final: ejercicios de nivel 2800-3000 y una partida contra el entrenador a su máxima fuerza. Ganarla es casi imposible para un humano: hacer tablas ya es un resultado de GM."
      },
      {
        "text": "Gracias por recorrer el camino. Ahora: partidas, revisión y entrenamiento diario. ¡Nos vemos en el tablero!"
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "7k/8/7P/4bPP1/6K1/8/8/8 w - - 1 66",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5f6"
        ],
        "explain": "La línea: 66.f6 Rh7 67.Rf5 Ad4 68.Re6 Ae3 69.f7 Ac5 70.Rd7."
      },
      {
        "kind": "move",
        "fen": "3r3k/pp4p1/2p4p/3PP3/4q1r1/2Q5/PB4RP/6RK b - - 4 30",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g4g2"
        ],
        "explain": "La línea: 30…Txg2 31.Txg2 Txd5 32.Dc2 Df3 33.h3 Td1+ 34.Dxd1 Dxd1+."
      },
      {
        "kind": "move",
        "fen": "1K6/1P6/8/6k1/6p1/8/1R6/r7 w - - 1 60",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b2b5"
        ],
        "explain": "La línea: 60.Tb5+ Rh4 61.Rc7 Ta7 62.Rd6 Txb7 63.Txb7."
      },
      {
        "kind": "move",
        "fen": "8/8/4p1p1/1p3k2/P3p2P/P3P1K1/8/8 b - - 0 45",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b5a4"
        ],
        "explain": "La línea: 45…bxa4 46.Rh3 Rf6 47.Rg4 Rg7 48.Rf4 Rh6."
      },
      {
        "kind": "move",
        "fen": "4k2r/1pq2p2/p3ppp1/2p5/6Q1/1P2R2P/P1r2PP1/R5K1 w k - 0 21",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g4d1"
        ],
        "explain": "La línea: 21.Dd1 Tb2 22.Dc1 Txf2 23.Rxf2."
      },
      {
        "kind": "move",
        "fen": "8/5k2/8/2r1ppp1/p1R5/P2K4/1P3PP1/8 b - - 0 36",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5e4"
        ],
        "explain": "La línea: 36…e4+ 37.Rc3 Txc4+ 38.Rxc4 g4."
      },
      {
        "kind": "move",
        "fen": "8/6p1/3k3p/4p3/p7/P2K1PP1/7P/8 w - - 2 35",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3c4"
        ],
        "explain": "La línea: 35.Rc4 g5 36.g4 Rc6 37.Rb4 Rd5 38.Rxa4 Rc4 39.Ra5."
      },
      {
        "kind": "move",
        "fen": "8/p6p/2k1p1p1/2ppP3/2P3P1/3K3P/PP6/8 b - - 0 31",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5c4"
        ],
        "explain": "La línea: 31…dxc4+ 32.Rxc4 g5 33.b3 a6 34.b4 cxb4 35.Rxb4 Rd5."
      }
    ],
    "bank": {
      "themes": [
        "veryLong",
        "endgame",
        "defensiveMove",
        "quietMove",
        "crushing"
      ],
      "maxRating": 3100,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (máxima fuerza)",
      "maxMoves": 200,
      "elo": 3000,
      "win": true
    }
  }
]
