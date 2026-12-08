import type { Chapter } from './types'

// Parte 6: Maestro (2300 → 2500). Generado con scripts de apoyo; los ejemplos y ejercicios marcados como
// «partida real» salen de la base pública de problemas de Lichess (CC0). Todo verificado con Stockfish.

export const PART6: Chapter[] = [
  {
    "id": "P6C01",
    "part": 6,
    "num": 1,
    "title": "Profilaxis II: el pensamiento de Petrosian y Karpov",
    "summary": [
      "Profilaxis avanzada: quita al rival sus mejores planes antes de que los piense.",
      "Restringe: deja al rival sin rupturas ni casillas para sus piezas.",
      "Una jugada profiláctica perfecta impide algo y a la vez mejora tu posición."
    ],
    "pages": [
      {
        "text": "Bienvenido a la Parte 6, el nivel de maestro. Aquí la diferencia está en las jugadas que el rival no ve venir… porque no pasan.\n\nPetrosian y Karpov ganaban partidas sin que se viera una sola combinación: iban quitando al rival cada plan, cada ruptura, cada buena casilla, hasta que el rival se quedaba sin jugadas útiles y se equivocaba solo."
      },
      {
        "text": "El método:\n1. Para cada pieza rival: ¿adónde quiere ir? ¿puedo impedirlo?\n2. Para cada peón rival: ¿qué ruptura busca? ¿puedo hacerla imposible o mala?\n3. Elige la jugada que impide lo más peligroso y además mejora tu peor pieza."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2350). Juegan negras. La jugada fuerte es tranquila: impide algo o mejora una pieza.\n\nLa solución: 24…Af5 25.e4 Cg6 26.Dxf6+ Rxf6. Pulsa «Ver jugada» para verla.",
        "fen": "3r4/pp2npkp/4bp2/4p3/2P4Q/PN1rP3/1PK2PPP/2R5 b - - 3 24",
        "demo": [
          "e6f5",
          "e3e4",
          "e7g6",
          "h4f6",
          "g7f6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan blancas. La jugada fuerte es tranquila: impide algo o mejora una pieza.\n\nLa solución: 32.Df7+ Rh8 33.Ag5 T4e7 34.Af6+ Dxf6 35.Dxf6+. Pulsa «Ver jugada» para verla.",
        "fen": "4r1k1/1p5p/p2p2p1/3P4/4r3/2q1B2P/5QP1/5RK1 w - - 0 32",
        "demo": [
          "f2f7",
          "g8h8",
          "e3g5",
          "e4e7",
          "g5f6",
          "c3f6",
          "f7f6"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/p6p/6pk/8/P2Q4/4P1PK/1P2q2P/8 b - - 7 39",
        "tryIt": {
          "kind": "move",
          "fen": "8/p6p/6pk/8/P2Q4/4P1PK/1P2q2P/8 b - - 7 39",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "e2f1"
          ],
          "explain": "La línea: 39…Df1+ 40.Rh4 Df5 41.Df4+ g5+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "3q2k1/Qpp3pp/2p5/4N3/4P2P/2Pr1bP1/PP5K/5R2 b - - 0 26",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3d2"
        ],
        "explain": "La línea: 26…Td2+ 27.Tf2 b6 28.Da4 Txf2+."
      },
      {
        "kind": "move",
        "fen": "8/8/2p5/6P1/1p6/1Pk2P2/p1N5/2K5 b - - 1 62",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c6c5"
        ],
        "explain": "La línea: 62…c5 63.Ca1 c4 64.bxc4 b3 65.Cxb3 Rxb3."
      },
      {
        "kind": "move",
        "fen": "8/8/8/5k1p/6pN/8/3K4/8 b - - 1 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5g5"
        ],
        "explain": "La línea: 56…Rg5 57.Cg2 h4 58.Re3 h3 59.Cf4 h2."
      },
      {
        "kind": "move",
        "fen": "3B4/8/1k6/1P1pb3/P5p1/3K1p1P/6P1/8 b - - 1 46",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b6b7"
        ],
        "explain": "La línea: 46…Rb7 47.gxf3 gxh3."
      },
      {
        "kind": "move",
        "fen": "r4rk1/pp3ppp/1q3n2/3p4/3n1P2/2PB2QP/P5P1/R1B2RK1 w - - 1 15",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c1e3"
        ],
        "explain": "La línea: 15.Ae3 Ce4 16.De1 Cc5 17.Axd4."
      },
      {
        "kind": "move",
        "fen": "8/8/1k5P/4R3/p4n2/8/r5PK/8 w - - 3 41",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5g5"
        ],
        "explain": "La línea: 41.Tg5 Td2 42.h7 Td8 43.Tg8."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove",
        "quietMove"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C02",
    "part": 6,
    "num": 2,
    "title": "Momentos críticos: cuándo pensar 10 minutos",
    "summary": [
      "En cada partida hay 3 o 4 momentos que deciden el resultado.",
      "Señales: cambios de estructura, sacrificios posibles, transición al final, el rival cambia de plan.",
      "En ellos, invierte tiempo: calcula, evalúa y compara planes; en el resto, juega rápido y sólido."
    ],
    "pages": [
      {
        "text": "Los maestros no piensan todas las jugadas por igual. Saben reconocer los MOMENTOS CRÍTICOS, las posiciones donde una decisión cambia la partida:\n• Un cambio de estructura de peones (una ruptura, un cambio central).\n• La posibilidad de un sacrificio (tuyo o del rival).\n• La transición a un final.\n• Cuando el rival cambia de plan o hace algo inesperado.\n\nEn esos momentos merece la pena gastar 5-10 minutos en una partida lenta, o 30-60 segundos en una de 10 minutos."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2350). Juegan blancas. Es un momento crítico: la jugada correcta gana, las demás no.\n\nLa solución: 54.Tc7 Cd4 55.Cf8 Txh4+ 56.Rxh4. Pulsa «Ver jugada» para verla.",
        "fen": "8/R7/2n1N1pk/7p/6rP/7K/6P1/8 w - - 21 54",
        "demo": [
          "a7c7",
          "c6d4",
          "e6f8",
          "g4h4",
          "h3h4"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan blancas. Es un momento crítico: la jugada correcta gana, las demás no.\n\nLa solución: 35.Cxf7+ Txf7 36.Ae3+ g5 37.Txf7. Pulsa «Ver jugada» para verla.",
        "fen": "5R2/1p3p1p/p1p3pk/2P1N3/1P3r2/P7/1Q2n1K1/3q2B1 w - - 7 35",
        "demo": [
          "e5f7",
          "f4f7",
          "g1e3",
          "g6g5",
          "f8f7"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "5r2/pp5k/6p1/5bQp/3r3P/3qP3/PP3PP1/R3K2R w KQ - 0 23",
        "tryIt": {
          "kind": "move",
          "fen": "5r2/pp5k/6p1/5bQp/3r3P/3qP3/PP3PP1/R3K2R w KQ - 0 23",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "g5e7"
          ],
          "explain": "La línea: 23.De7+ Rg8 24.exd4 Db5 25.a4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/8/2p4p/2Pk2pP/3Ppp2/4P1P1/5K2/8 b - - 0 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f4e3"
        ],
        "explain": "La línea: 47…fxe3+ 48.Rxe3 g4 49.Rf4 Rxd4."
      },
      {
        "kind": "move",
        "fen": "1k6/8/P6p/3pP1p1/3P2K1/3n4/5B2/8 b - - 0 63",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3f2"
        ],
        "explain": "La línea: 63…Cxf2+ 64.Rf5 Ce4 65.e6 Cd6+."
      },
      {
        "kind": "move",
        "fen": "8/R3N3/1p2Pp2/3P2pk/8/3q3P/6P1/6K1 w - - 6 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e7f5"
        ],
        "explain": "La línea: 43.Cf5 Rg6 44.e7 Rxf5 45.e8=D."
      },
      {
        "kind": "move",
        "fen": "8/1r3k2/1PR2P1p/3pP3/3P4/5b2/8/4K3 w - - 1 52",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c6c7"
        ],
        "explain": "La línea: 52.Tc7+ Txc7 53.e6+ Rxe6 54.bxc7."
      },
      {
        "kind": "move",
        "fen": "b6r/4n1k1/1q6/3PpPn1/3PP1Q1/1B6/6P1/5RK1 w - - 0 32",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5f6"
        ],
        "explain": "La línea: 32.f6+ Rg6 33.fxe7 Dxb3 34.Df5+."
      }
    ],
    "bank": {
      "themes": [
        "long",
        "crushing"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C03",
    "part": 6,
    "num": 3,
    "title": "Sacrificios intuitivos: cuando no se puede calcular todo",
    "summary": [
      "Algunos sacrificios no se pueden calcular hasta el final: se juegan por la evaluación.",
      "Hazlo cuando el rival queda con piezas sin desarrollar, rey expuesto o sin coordinación duradera.",
      "Tal: «hay dos tipos de sacrificios, los correctos y los míos». Pero calcula lo que se pueda."
    ],
    "pages": [
      {
        "text": "Mikhail Tal sacrificaba piezas en posiciones donde ningún humano podía calcularlo todo. No era una apuesta: evaluaba que, aunque no viera el final, el rival tendría problemas enormes.\n\nCuándo es razonable un SACRIFICIO INTUITIVO:\n• El rey rival queda expuesto mucho tiempo.\n• Las piezas rivales están lejos o sin desarrollar.\n• Tus piezas entran en juego con tiempo.\n• En la práctica, el rival tiene que encontrar varias jugadas únicas seguidas."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2350). Juegan blancas. Sacrificio de nivel maestro.\n\nLa solución: 66.Axf5+ Axf5 67.h7 Rxh7 68.Rxf5. Pulsa «Ver jugada» para verla.",
        "fen": "8/3B4/6kP/5p2/5K2/1p1b4/1P6/8 w - - 1 66",
        "demo": [
          "d7f5",
          "d3f5",
          "h6h7",
          "g6h7",
          "f4f5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan blancas. Sacrificio de nivel maestro.\n\nLa solución: 34.Tg7 Dxg7 35.Da7+ Rc8 36.Dxg7. Pulsa «Ver jugada» para verla.",
        "fen": "1r6/3k1q2/p4r1p/1pQp3P/2pP4/8/PP4R1/1KR5 w - - 2 34",
        "demo": [
          "g2g7",
          "f7g7",
          "c5a7",
          "d7c8",
          "a7g7"
        ]
      },
      {
        "text": "Pruébalo: sacrifica.",
        "fen": "1r3k1r/2Q1q1p1/p1n3Bp/3pn3/8/8/PP3PPP/2R1R1K1 w - - 2 28",
        "tryIt": {
          "kind": "move",
          "fen": "1r3k1r/2Q1q1p1/p1n3Bp/3pn3/8/8/PP3PPP/2R1R1K1 w - - 2 28",
          "prompt": "Sacrifica",
          "accept": [
            "c7b8"
          ],
          "explain": "La línea: 28.Dxb8+ Cxb8 29.Tc8+ Dd8 30.Txd8+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2rq1rk1/pp3ppp/2b1p1n1/8/3P1n2/P1N1QN2/1P3PPP/1BR2RK1 b - - 7 17",
        "prompt": "Sacrifica",
        "accept": [
          "f4g2"
        ],
        "explain": "La línea: 17…Cxg2 18.Rxg2 Ch4+."
      },
      {
        "kind": "move",
        "fen": "3r1k2/p4rpp/Q1p2p2/1p1b4/1P3q2/P3RP2/5BPP/4RK2 w - - 6 32",
        "prompt": "Sacrifica",
        "accept": [
          "e3e8"
        ],
        "explain": "La línea: 32.Te8+ Txe8 33.Txe8+ Rxe8 34.Dc8+ Re7 35.Ac5+."
      },
      {
        "kind": "move",
        "fen": "r2q1r1k/p2b2pp/3b4/8/2Q1N1P1/2N2p2/PPPP1PP1/R1B2RK1 b - - 0 20",
        "prompt": "Sacrifica",
        "accept": [
          "d6h2"
        ],
        "explain": "La línea: 20…Ah2+ 21.Rxh2 Dh4+."
      },
      {
        "kind": "mate2",
        "fen": "b2qk2r/2bn1p2/1np1p1p1/4P2p/6Q1/B2B1N2/5PPP/3R2K1 w k - 0 24",
        "explain": "La línea: 24.Dxe6+ fxe6 25.Axg6#."
      },
      {
        "kind": "move",
        "fen": "r2q1rk1/1b2bppp/ppn1p3/2ppN1P1/3P1P2/2PB3P/PP1N1P2/R2QK2R w KQ - 1 13",
        "prompt": "Sacrifica",
        "accept": [
          "d1h5"
        ],
        "explain": "La línea: 13.Dh5 g6 14.Cxg6 hxg6 15.Axg6 fxg6 16.Dxg6+ Rh8 17.Dh6+."
      },
      {
        "kind": "move",
        "fen": "r4rk1/pp4p1/2pqpnNp/2bp4/P3P3/3P3P/1PPB1PP1/R2QK2R b KQ - 2 15",
        "prompt": "Sacrifica",
        "accept": [
          "c5f2"
        ],
        "explain": "La línea: 15…Axf2+ 16.Rxf2 Cg4+ 17.Re2 Dg3 18.De1 Dxg2+ 19.Rd1 Cf2+."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C04",
    "part": 6,
    "num": 4,
    "title": "Temas tácticos de maestro: despeje, interferencia y rayos X",
    "summary": [
      "Despeje: quitas una pieza propia de en medio para que otra use su casilla o su línea.",
      "Interferencia: pones una pieza entre dos piezas rivales para cortar su comunicación.",
      "Rayos X: una pieza ataca o defiende a través de otra."
    ],
    "pages": [
      {
        "text": "Tres temas tácticos que aparecen sobre todo a nivel alto:\n\nDESPEJE: una pieza tuya estorba (ocupa la casilla o tapa la línea que necesitas). La mueves con tempo y la otra entra.\n\nINTERFERENCIA: dos piezas rivales se defienden a lo largo de una línea. Pones una pieza (a menudo sacrificándola) en medio y cortas la defensa.\n\nRAYOS X: una torre detrás de la torre rival, o una dama detrás de un alfil: atacan o defienden a través de la pieza de delante."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2300). Juegan blancas. Busca despejes, interferencias o rayos X.\n\nLa solución: 21.e5 dxe5 22.Axc3. Pulsa «Ver jugada» para verla.",
        "fen": "r3r1k1/pp3p1p/3p1qp1/2pP3n/2P1P1b1/1Pb2N2/PB2PRB1/R2Q2K1 w - - 0 21",
        "demo": [
          "e4e5",
          "d6e5",
          "b2c3"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan blancas. Busca despejes, interferencias o rayos X.\n\nLa solución: 21.Dd7+ Rxg6 22.Rh1 Dxe3 23.Tg1+. Pulsa «Ver jugada» para verla.",
        "fen": "4rr2/p5kp/2p1QpP1/3p4/3P4/2q1BP2/P1b4P/R4RK1 w - - 1 21",
        "demo": [
          "e6d7",
          "g7g6",
          "g1h1",
          "c3e3",
          "f1g1"
        ]
      },
      {
        "text": "Pruébalo: encuentra la combinación.",
        "fen": "3r2k1/1p3pp1/p1p1p1q1/7p/P1PP2rP/4Q1P1/1P3P1K/R2R4 w - - 3 23",
        "tryIt": {
          "kind": "move",
          "fen": "3r2k1/1p3pp1/p1p1p1q1/7p/P1PP2rP/4Q1P1/1P3P1K/R2R4 w - - 3 23",
          "prompt": "Encuentra la combinación",
          "accept": [
            "f2f3"
          ],
          "explain": "La línea: 23.f3 Txg3 24.Df2 Txf3 25.Dxf3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "2r1k3/pp3p1Q/4p1pP/3pP3/8/1qr2P2/1P4P1/1KR4R w - - 0 33",
        "prompt": "Encuentra la combinación",
        "accept": [
          "h7g8"
        ],
        "explain": "La línea: 33.Dg8+ Re7 34.Dxc8 Txc8 35.Txc8."
      },
      {
        "kind": "move",
        "fen": "6k1/pp3ppp/2q5/8/P7/8/1P4PP/R3R2K w - - 1 25",
        "prompt": "Encuentra la combinación",
        "accept": [
          "a1c1"
        ],
        "explain": "La línea: 25.Tac1 Dd7 26.Tc7 Dd8 27.Tec1."
      },
      {
        "kind": "move",
        "fen": "6k1/3r1ppp/8/2bb1N2/5P2/4P3/4BKP1/3R4 w - - 4 34",
        "prompt": "Encuentra la combinación",
        "accept": [
          "e2b5"
        ],
        "explain": "La línea: 34.Ab5 Ac6 35.Txd7 Axd7 36.Axd7."
      },
      {
        "kind": "move",
        "fen": "8/pb4pk/4pr2/2pq4/7Q/P1P4P/1P3BP1/5R1K b - - 4 38",
        "prompt": "Encuentra la combinación",
        "accept": [
          "f6h6"
        ],
        "explain": "La línea: 38…Th6 39.Dg4 Tg6 40.Td1 Dxg2+ 41.Dxg2 Txg2."
      },
      {
        "kind": "move",
        "fen": "5rk1/p1p1q1pp/2p1b3/1p3r2/4N1P1/2QPPn1P/PPP5/2KR1B1R b - - 2 19",
        "prompt": "Encuentra la combinación",
        "accept": [
          "b5b4"
        ],
        "explain": "La línea: 19…b4 20.Dxc6 Ta5 21.d4 Ad5 22.Ac4 Dxe4."
      },
      {
        "kind": "move",
        "fen": "6rk/Np1B3p/4p2q/3pPpn1/3P1Pp1/P7/1P4PP/3Q1RK1 b - - 0 26",
        "prompt": "Encuentra la combinación",
        "accept": [
          "g4g3"
        ],
        "explain": "La línea: 26…g3 27.hxg3 Ch3+ 28.gxh3 Txg3+ 29.Rf2 Dxf4+."
      }
    ],
    "bank": {
      "themes": [
        "clearance",
        "interference",
        "xRayAttack"
      ],
      "maxRating": 2650,
      "count": 6
    }
  },
  {
    "id": "P6C05",
    "part": 6,
    "num": 5,
    "title": "Finales prácticos: ganar finales «iguales»",
    "summary": [
      "Muchos finales igualados se ganan presionando: el rival tiene que acertar muchas veces.",
      "Mejora rey y piezas al máximo antes de mover peones.",
      "Principio de las dos debilidades: ataca una, crea otra lejos, y la defensa se rompe."
    ],
    "pages": [
      {
        "text": "Carlsen ha ganado cientos de partidas en finales que «eran tablas». Su secreto es práctico:\n\n1. PRESIONA sin arriesgar: mientras el rival tenga que encontrar jugadas precisas, puede fallar.\n2. MEJORA TODO antes de actuar: rey activo, piezas en sus mejores casillas, peones en el color adecuado.\n3. LAS DOS DEBILIDADES: una sola debilidad se defiende. Ataca una, crea otra en el otro flanco, y el defensor no llega a las dos.\n4. NO TE APRESURES: «no hay prisa» es un principio de técnica."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2350). Juegan blancas. Final de alto nivel.\n\nLa solución: 50.h7+ Rh8 51.Re7 Cc6+ 52.Rf8 Cd4 53.g7+. Pulsa «Ver jugada» para verla.",
        "fen": "3n2k1/8/p4KPP/8/8/8/8/8 w - - 1 50",
        "demo": [
          "h6h7",
          "g8h8",
          "f6e7",
          "d8c6",
          "e7f8",
          "c6d4",
          "g6g7"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan negras. Final de alto nivel.\n\nLa solución: 27…De4+ 28.Tf3 hxg3 29.Dd5 Th2+. Pulsa «Ver jugada» para verla.",
        "fen": "7r/1pp3k1/p1np1p2/4q3/1PP2P1p/P3P1P1/3Q2K1/2R2R2 b - - 0 27",
        "demo": [
          "e5e4",
          "f1f3",
          "h4g3",
          "d2d5",
          "h8h2"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "5r1k/pp1q2pp/3b4/8/5N2/PQ4P1/1PP4P/4R1K1 b - - 0 23",
        "tryIt": {
          "kind": "move",
          "fen": "5r1k/pp1q2pp/3b4/8/5N2/PQ4P1/1PP4P/4R1K1 b - - 0 23",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "d6c5"
          ],
          "explain": "La línea: 23…Ac5+ 24.Rg2 Txf4 25.gxf4 Dd2+ 26.Rh3 Dxe1."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/pp1N1Qpk/2p4p/3p1K2/1P1PnB2/7P/P5q1/8 b - - 1 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e4d6"
        ],
        "explain": "La línea: 33…Cd6+ 34.Re6 Cxf7 35.Rxf7 Dg6+."
      },
      {
        "kind": "move",
        "fen": "r7/4k3/2p1p1PP/2Pp2K1/1p1P4/8/8/q3R3 w - - 0 51",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e1a1"
        ],
        "explain": "La línea: 51.Txa1 Txa1 52.h7 Tg1+ 53.Rf4 Th1 54.g7 Txh7 55.g8=D."
      },
      {
        "kind": "move",
        "fen": "8/1R1P2p1/6p1/3rP3/5P2/5P2/1pk1K3/8 b - - 0 59",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5d2"
        ],
        "explain": "La línea: 59…Td2+ 60.Re3 Txd7 61.Txd7 b1=D."
      },
      {
        "kind": "move",
        "fen": "8/8/8/1p6/6K1/1k3QP1/8/3q4 b - - 2 57",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b3c2"
        ],
        "explain": "La línea: 57…Rc2 58.Dxd1+ Rxd1."
      },
      {
        "kind": "move",
        "fen": "8/8/4p3/1P1nk3/5pP1/5P1p/2N2K2/8 b - - 1 44",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d5e3"
        ],
        "explain": "La línea: 44…Ce3 45.b6 Rd6 46.b7 Rc7 47.Cd4 h2."
      },
      {
        "kind": "move",
        "fen": "8/8/5p1k/PR1P1K1p/8/r4p2/7P/8 b - - 1 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3f2"
        ],
        "explain": "La línea: 48…f2 49.Tb1 Tf3+ 50.Re6 Te3+ 51.Rf7 Te1."
      }
    ],
    "bank": {
      "themes": [
        "endgame"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C06",
    "part": 6,
    "num": 6,
    "title": "Finales teóricos avanzados",
    "summary": [
      "Dama contra torre: gana la dama, con técnica (posición de Philidor).",
      "Torre y alfil contra torre: normalmente tablas; el defensor debe conocer la defensa de Cochrane o la de la segunda fila.",
      "Torre contra pieza menor: tablas casi siempre si el defensor no se separa de su rey."
    ],
    "pages": [
      {
        "text": "Los finales teóricos que separan al maestro del experto:\n\n• DAMA CONTRA TORRE: gana, pero hay que saber llegar a la posición de Philidor y separar la torre del rey.\n• TORRE Y ALFIL CONTRA TORRE: tablas teóricas; en la práctica el defensor pierde a menudo con poco tiempo. Defensa: rey en la esquina contraria al color del alfil o defensa de la segunda fila.\n• DOS ALFILES CONTRA CABALLO: gana, pero puede necesitar más de 50 jugadas.\n• TORRE Y PEÓN CONTRA TORRE con el peón en la sexta: la defensa de Vancura (torre de lado atacando el peón)."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2400). Juegan blancas. Final teórico avanzado.\n\nLa solución: 43.fxg4 hxg4 44.hxg4 fxg4 45.Rc5. Pulsa «Ver jugada» para verla.",
        "fen": "8/1k6/p7/5p1p/PK4p1/5PPP/8/8 w - - 0 43",
        "demo": [
          "f3g4",
          "h5g4",
          "h3g4",
          "f5g4",
          "b4c5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2500). Juegan negras. Final teórico avanzado.\n\nLa solución: 50…c5 51.Rf3 Rd3 52.Rf2 c4. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/2p5/8/3k1K2/6P1/8/8 b - - 2 50",
        "demo": [
          "c6c5",
          "f4f3",
          "d4d3",
          "f3f2",
          "c5c4"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "8/8/4kp2/6pp/2P1K2P/6P1/8/8 w - - 3 49",
        "tryIt": {
          "kind": "move",
          "fen": "8/8/4kp2/6pp/2P1K2P/6P1/8/8 w - - 3 49",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "g3g4"
          ],
          "explain": "La línea: 49.g4 hxg4 50.h5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "7K/3r2P1/1p6/2p5/2k5/8/PP1p4/3R4 b - - 3 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d7d8"
        ],
        "explain": "La línea: 43…Td8+ 44.g8=D+ Txg8+ 45.Rxg8 Rd3."
      },
      {
        "kind": "move",
        "fen": "8/1p1rpk2/p2P3R/P1p5/4KP2/8/8/8 w - - 1 50",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h6h7"
        ],
        "explain": "La línea: 50.Th7+ Rf6 51.dxe7 Td1 52.e8=C+."
      },
      {
        "kind": "move",
        "fen": "8/1p6/6k1/p1p4p/2P5/1P3KP1/P7/8 w - - 0 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g3g4"
        ],
        "explain": "La línea: 56.g4 hxg4+ 57.Rxg4 Rf6 58.Rf4 Re6 59.Re4."
      },
      {
        "kind": "move",
        "fen": "8/7p/1P6/P1kp4/K7/5R2/4rp1P/8 b - - 0 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e2e4"
        ],
        "explain": "La línea: 43…Te4+ 44.Ra3 Te3+ 45.Txe3 f1=D."
      },
      {
        "kind": "move",
        "fen": "8/8/6R1/7p/1pk2P1P/4K3/r7/8 b - - 0 54",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b4b3"
        ],
        "explain": "La línea: 54…b3 55.Tc6+ Rb5 56.Tc8 b2 57.Tb8+ Rc4."
      },
      {
        "kind": "move",
        "fen": "8/8/8/5k1p/3K1Pp1/6P1/8/8 b - - 1 50",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5h4"
        ],
        "explain": "La línea: 50…h4 51.gxh4 g3 52.Re3 Rg4 53.h5 Rh3."
      }
    ],
    "bank": {
      "themes": [
        "queenEndgame",
        "rookEndgame",
        "pawnEndgame"
      ],
      "maxRating": 2700,
      "count": 6
    }
  },
  {
    "id": "P6C07",
    "part": 6,
    "num": 7,
    "title": "Preparar aperturas con motor",
    "summary": [
      "El motor muestra la mejor jugada, pero tú necesitas entender el porqué: estudia los planes.",
      "Busca líneas que te gusten y que el rival no conozca bien; revisa tus partidas para encontrar huecos.",
      "Repaso espaciado: repasa tus líneas a 1, 3, 7 y 30 días."
    ],
    "pages": [
      {
        "text": "A partir de 2300, las aperturas se preparan con motor. Pero el motor puede engañarte:\n\n1. Un «+0.3» puede ser una posición imposible de jugar para un humano. Pregúntate si TÚ entiendes los planes.\n2. Las mejores jugadas del motor a veces son raras. Para ti, a veces vale más la segunda mejor si encaja con tus ideas.\n3. Mira las partidas de maestros en tu línea: ahí están los planes que el motor no explica."
      },
      {
        "text": "Cómo prepararte contra un rival concreto: mira sus últimas partidas (Chess.com o Lichess las muestran), busca qué apertura juega y dónde suele salirse de la teoría. Prepara una línea concreta y estúdiala hasta la jugada 15-20."
      },
      {
        "text": "Para no olvidar: REPASO ESPACIADO. Repasa cada línea nueva al día siguiente, a los 3 días, a la semana y al mes. La app ya hace esto con los ejercicios que fallas: úsalo también con tus aperturas."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "El motor dice +0.3 en una línea muy complicada que no entiendes. ¿Qué haces?",
        "options": [
          "Busco una alternativa que entienda, aunque dé +0.1",
          "La juego igualmente: el motor nunca falla",
          "Abandono la apertura entera"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿Cuál es la mejor forma de no olvidar una línea?",
        "options": [
          "Repasarla a 1, 3, 7 y 30 días",
          "Estudiarla 5 horas seguidas una vez",
          "No estudiarla: improvisar"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Vas a jugar contra un rival concreto. ¿Qué miras primero?",
        "options": [
          "Sus últimas partidas y qué aperturas juega",
          "Su foto de perfil",
          "Las partidas de Carlsen"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 2500,
      "count": 6
    }
  },
  {
    "id": "P6C08",
    "part": 6,
    "num": 8,
    "title": "Ampliar el repertorio: segunda opción con blancas y con negras",
    "summary": [
      "A nivel maestro, ser predecible se paga: ten una segunda arma con cada color.",
      "Con negras contra 1.d4, la Nimzoindia (3…Ab4) es la compañera ideal del GDR.",
      "Con blancas, la Italiana como segunda arma de la Española; o 1.d4 para ocasiones especiales."
    ],
    "pages": [
      {
        "text": "Contra 1.d4, añade la NIMZOINDIA: 1…Cf6 2.c4 e6 3.Cc3 Ab4. Clavas el caballo que controla e4 y amenazas doblar los peones blancos. Es una de las defensas más respetadas de la historia.",
        "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
          "prompt": "Nimzoindia",
          "accept": [
            "f8b4",
            "d7d5"
          ]
        }
      },
      {
        "text": "Contra 4.e3 (Rubinstein), juega …O-O, …d5 y …c5 (o …b6 y …Ab7). Contra 4.Dc2, …O-O o …d5.",
        "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq - 0 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq - 0 4",
          "prompt": "Sigue",
          "accept": [
            "e8g8",
            "c7c5",
            "b7b6",
            "d7d5"
          ]
        }
      },
      {
        "text": "Y en el GDR, la variante TARTAKOWER: …h6 y …b6 con …Ab7. Una forma sólida y activa de desarrollar el alfil de c8.",
        "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7",
          "prompt": "Tartakower",
          "accept": [
            "b7b6",
            "f6e4"
          ]
        }
      },
      {
        "text": "Con blancas, para sorprender: 1.d4 con el Gambito de Dama. Ya conoces las estructuras desde el lado negro (Carlsbad, aislado): ahora las juegas del otro lado.",
        "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "prompt": "Gambito de Dama",
          "accept": [
            "c2c4"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        "prompt": "Nimzoindia",
        "accept": [
          "f8b4",
          "d7d5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq - 0 4",
        "prompt": "Contra 4.e3",
        "accept": [
          "e8g8",
          "c7c5",
          "b7b6",
          "d7d5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7",
        "prompt": "Tartakower",
        "accept": [
          "b7b6",
          "f6e4"
        ]
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 2500,
      "count": 6
    }
  },
  {
    "id": "P6C09",
    "part": 6,
    "num": 9,
    "title": "Partidas modelo III: Kasparov",
    "summary": [
      "Un sacrificio de torre puede ser el comienzo, no el final, de un ataque.",
      "Contra un rey sin escudo, los jaques que acercan piezas valen más que el material.",
      "Kasparov calculaba profundo, pero sobre todo evaluaba bien: el rey negro iba a sufrir siempre."
    ],
    "pages": [
      {
        "text": "LA INMORTAL DE KASPAROV: Kasparov contra Topalov, Wijk aan Zee 1999. Considerada por muchos la mejor partida de ataque de la historia.\n\nUna Pirc en la que las negras enrocan largo; Kasparov ataca con todo.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "demo": [
          "e2e4",
          "d7d6",
          "d2d4",
          "g8f6",
          "b1c3",
          "g7g6",
          "c1e3",
          "f8g7",
          "d1d2",
          "c7c6",
          "f2f3",
          "b7b5",
          "g1e2",
          "b8d7",
          "e3h6",
          "g7h6",
          "d2h6",
          "c8b7",
          "a2a3",
          "e7e5",
          "e1c1",
          "d8e7",
          "c1b1",
          "a7a6",
          "e2c1",
          "e8c8",
          "c1b3",
          "e5d4",
          "d1d4",
          "c6c5",
          "d4d1",
          "d7b6",
          "g2g3",
          "c8b8",
          "b3a5",
          "b7a8"
        ]
      },
      {
        "text": "Las negras han jugado …d5-d4 para abrir líneas. 22.Cd5! Cbxd5 23.exd5 Dd6. Ahora llega el sacrificio que nadie esperaba.",
        "fen": "bk1r3r/4qp1p/pn1p1npQ/Npp5/4P3/P1N2PP1/1PP4P/1K1R1B1R w - - 3 19",
        "demo": [
          "f1h3",
          "d6d5",
          "h6f4",
          "b8a7",
          "h1e1",
          "d5d4",
          "c3d5",
          "b6d5",
          "e4d5",
          "e7d6"
        ]
      },
      {
        "text": "Juegan blancas.",
        "fen": "b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24",
        "demo": [
          "d1d4"
        ],
        "tryIt": {
          "kind": "move",
          "fen": "b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24",
          "prompt": "El sacrificio de Kasparov",
          "accept": [
            "d1d4"
          ]
        }
      },
      {
        "text": "Tras 24…cxd4 25.Te7+! el rey negro inicia un paseo por todo el tablero: …Rb6 26.Dxd4+ Rxa5 27.b4+ Ra4 28.Dc3 y el rey acaba en d1. Kasparov había visto todo esto al jugar 24.Txd4.",
        "fen": "b2r3r/k4p1p/p2q1np1/NppP4/3R1Q2/P4PPB/1PP4P/1K2R3 b - - 0 24",
        "demo": [
          "c5d4",
          "e1e7",
          "a7b6",
          "f4d4",
          "b6a5",
          "b2b4",
          "a5a4",
          "d4c3",
          "d6d5",
          "e7a7",
          "a8b7",
          "a7b7",
          "d5c4",
          "c3f6",
          "a4a3",
          "f6a6",
          "a3b4",
          "c2c3",
          "b4c3",
          "a6a1",
          "c3d2",
          "a1b2",
          "d2d1",
          "h3f1",
          "d8d2",
          "b7d7",
          "d2d7",
          "f1c4",
          "b5c4",
          "b2h8",
          "d7d3",
          "h8a8",
          "c4c3",
          "a8a4",
          "d1e1",
          "f3f4",
          "f7f5",
          "b1c1",
          "d3d2",
          "a4a7"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24",
        "prompt": "El sacrificio de Kasparov",
        "accept": [
          "d1d4"
        ]
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "exposedKing",
        "masterVsMaster"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C10",
    "part": 6,
    "num": 10,
    "title": "Partidas modelo IV: momentos decisivos entre maestros",
    "summary": [
      "En las partidas entre maestros, las decisiones se toman en pocas jugadas clave.",
      "Antes de mirar la solución, explica en voz alta por qué tu jugada es buena.",
      "Compara tu idea con la del maestro: ahí está el aprendizaje."
    ],
    "pages": [
      {
        "text": "Todas las posiciones de este capítulo salen de partidas entre maestros titulados. Son los momentos en que uno de los dos encontró la jugada que decidió la partida.\n\nMétodo de estudio: antes de mover, di (en voz alta o por escrito) cuál es tu jugada y por qué. Después compara con la solución. Lo que aprendes está en la diferencia."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2100). Juegan blancas. Posición de una partida entre maestros.\n\nLa solución: 12.Ab5+ Ad7 13.Axd7+. Pulsa «Ver jugada» para verla.",
        "fen": "r1b1kb1r/pp2pppp/8/3P4/1n2pB2/2q5/P2N1PPP/R2QKB1R w KQkq - 1 12",
        "demo": [
          "f1b5",
          "c8d7",
          "b5d7"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2400). Juegan blancas. Posición de una partida entre maestros.\n\nLa solución: 24.Cg5+ Rg8 25.dxe6. Pulsa «Ver jugada» para verla.",
        "fen": "r4r2/1b1q1p1k/p3pQpp/1p1PP3/2P5/5N2/P3B1PP/3R1nK1 w - - 0 24",
        "demo": [
          "f3g5",
          "h7g8",
          "d5e6"
        ]
      },
      {
        "text": "Pruébalo: juega como el maestro.",
        "fen": "8/5p2/6p1/3kp2p/1p5P/1PnKP1P1/4BP2/8 b - - 5 45",
        "tryIt": {
          "kind": "move",
          "fen": "8/5p2/6p1/3kp2p/1p5P/1PnKP1P1/4BP2/8 b - - 5 45",
          "prompt": "Juega como el maestro",
          "accept": [
            "e5e4"
          ],
          "explain": "La línea: 45…e4+ 46.Rd2 Cxe2."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "3rr1k1/qpp2ppp/2n2n2/p4Q2/P7/5N1P/1P1BB1P1/R3RK2 b - - 0 19",
        "prompt": "Juega como el maestro",
        "accept": [
          "f6e4"
        ],
        "explain": "La línea: 19…Ce4 20.Dxe4 Txe4."
      },
      {
        "kind": "move",
        "fen": "r5k1/4RpBp/3p2p1/qP1n1r2/8/1PQ4P/p4PP1/3R2K1 w - - 3 29",
        "prompt": "Juega como el maestro",
        "accept": [
          "e7e8"
        ],
        "explain": "La línea: 29.Te8+ Txe8 30.Dxa5."
      },
      {
        "kind": "move",
        "fen": "4rk2/p3npbQ/1p1Bp3/3pR1N1/3P1qP1/2r5/P1P5/1R4K1 w - - 0 23",
        "prompt": "Juega como el maestro",
        "accept": [
          "g5e6"
        ],
        "explain": "La línea: 23.Cxe6+ fxe6 24.Tf5+ exf5 25.Axf4."
      },
      {
        "kind": "move",
        "fen": "8/8/5pp1/3Pq1k1/4P3/8/Q7/5K2 w - - 1 39",
        "prompt": "Juega como el maestro",
        "accept": [
          "a2d2"
        ],
        "explain": "La línea: 39.Dd2+ Rh4 40.d6."
      },
      {
        "kind": "move",
        "fen": "8/p6p/8/3k1p2/3P1P2/1p5P/3Kp1p1/6R1 b - - 1 44",
        "prompt": "Juega como el maestro",
        "accept": [
          "b3b2"
        ],
        "explain": "La línea: 44…b2 45.Rxe2 Rxd4 46.Rd2 Re4."
      },
      {
        "kind": "move",
        "fen": "2rr1k2/4bb1p/6p1/qpPp1Q2/p2P1BP1/2R4P/PP3P2/3R2K1 w - - 0 27",
        "prompt": "Juega como el maestro",
        "accept": [
          "f5e5"
        ],
        "explain": "La línea: 27.De5 Rg8 28.Dxe7."
      }
    ],
    "bank": {
      "themes": [
        "masterVsMaster"
      ],
      "maxRating": 2700,
      "count": 6
    }
  },
  {
    "id": "P6C11",
    "part": 6,
    "num": 11,
    "title": "El cálculo en apuros de tiempo",
    "summary": [
      "Con poco tiempo, simplifica el cálculo: solo jaques, capturas y amenazas del rival.",
      "Juega jugadas «seguras» que no permitan tácticas, aunque no sean las mejores.",
      "Prepara la posición antes de que llegue el apuro: tiempo y posición son lo mismo."
    ],
    "pages": [
      {
        "text": "Incluso los maestros pierden partidas ganadas por el reloj. Técnicas para el apuro:\n\n1. CÁLCULO REDUCIDO: solo las jugadas forzantes del rival. Si no hay ningún jaque, captura o amenaza peligrosa, juega rápido.\n2. JUGADAS SEGURAS: con 10 segundos, una jugada que no permite tácticas vale más que una brillante que no has comprobado.\n3. PATRONES: cuanto más patrones conoces, menos calculas. Los ejercicios de este capítulo son para hacerlos rápido."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2350). Juegan negras. Patrón rápido.\n\nLa solución: 24…De5+ 25.Rd1 Dxd5+. Pulsa «Ver jugada» para verla.",
        "fen": "1q3rk1/1p2Qp1p/4P1pP/p2P4/5n2/5P2/PP6/2R1KB2 b - - 0 24",
        "demo": [
          "b8e5",
          "e1d1",
          "e5d5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2450). Juegan negras. Patrón rápido.\n\nLa solución: 8…Rxf7 9.f4 Ad6. Pulsa «Ver jugada» para verla.",
        "fen": "r1bqk2r/pppp1Bpp/5n2/4b3/4P3/2P5/PP3PPP/RNBQK2R b KQkq - 0 8",
        "demo": [
          "e8f7",
          "f2f4",
          "e5d6"
        ]
      },
      {
        "text": "Pruébalo: rápido: encuentra la mejor jugada.",
        "fen": "r1bq1rk1/p7/6p1/1ppN2Np/2QnP2P/2B3p1/PP2Bn2/2K3R1 w - - 0 24",
        "tryIt": {
          "kind": "move",
          "fen": "r1bq1rk1/p7/6p1/1ppN2Np/2QnP2P/2B3p1/PP2Bn2/2K3R1 w - - 0 24",
          "prompt": "Rápido: encuentra la mejor jugada",
          "accept": [
            "d5e7"
          ],
          "explain": "La línea: 24.Ce7+ Rg7 25.Dxc5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r3kb2/p1p2p1p/2p1pn2/7P/3q1P1p/1PN2Q2/PBPP3P/R3K1rR w KQq - 2 15",
        "prompt": "Rápido: encuentra la mejor jugada",
        "accept": [
          "e1e2"
        ],
        "explain": "La línea: 15.Re2 Txh1 16.Dxc6+."
      },
      {
        "kind": "move",
        "fen": "1r4k1/3R1ppp/p3p3/3Nbn2/8/P2Q1B2/5qPP/7K w - - 0 26",
        "prompt": "Rápido: encuentra la mejor jugada",
        "accept": [
          "d7d8"
        ],
        "explain": "La línea: 26.Td8+ Txd8 27.Ce7+ Cxe7 28.Dxd8#."
      },
      {
        "kind": "move",
        "fen": "6k1/2p2pp1/1q2p3/6p1/2P3P1/1r3Q1P/5PK1/3R4 w - - 0 35",
        "prompt": "Rápido: encuentra la mejor jugada",
        "accept": [
          "d1d8"
        ],
        "explain": "La línea: 35.Td8+ Rh7 36.Dxf7."
      },
      {
        "kind": "mate2",
        "fen": "3r2k1/5p1p/6p1/pp6/1n6/P1KPB1bP/1P6/R2R4 b - - 0 33",
        "explain": "La línea: 33…Ae1+ 34.Ad2 Txd3#."
      },
      {
        "kind": "move",
        "fen": "r3k1nr/1p3pBp/p1b1p3/q3b3/8/5B2/PPP2PPP/R2Q1RK1 w kq - 1 14",
        "prompt": "Rápido: encuentra la mejor jugada",
        "accept": [
          "f3c6"
        ],
        "explain": "La línea: 14.Axc6+ bxc6 15.Dh5."
      },
      {
        "kind": "move",
        "fen": "8/5p1k/b3pBp1/3p3p/p1qP3P/P5P1/1P1Q1P2/6K1 b - - 0 31",
        "prompt": "Rápido: encuentra la mejor jugada",
        "accept": [
          "c4f1"
        ],
        "explain": "La línea: 31…Df1+ 32.Rh2 Ad3."
      }
    ],
    "bank": {
      "themes": [
        "mateIn2",
        "mateIn3",
        "short"
      ],
      "maxRating": 2600,
      "count": 6
    }
  },
  {
    "id": "P6C12",
    "part": 6,
    "num": 12,
    "title": "Torneos: preparación, energía y resultados",
    "summary": [
      "Prepárate para el rival, pero llega descansado: el cansancio cuesta más que la teoría.",
      "Entre rondas, no analices tus derrotas a fondo: déjalo para después del torneo.",
      "Gestiona el resultado: con ventaja en la clasificación, juega sólido; necesitando ganar, busca posiciones con desequilibrio."
    ],
    "pages": [
      {
        "text": "Para el título de maestro hacen falta torneos presenciales (FIDE). Lo que no se ve en el tablero también cuenta:\n\n1. DESCANSO: dormir bien vale más que una hora más de preparación.\n2. COMIDA Y AGUA durante la partida: las partidas largas duran 4-5 horas.\n3. RUTINA: misma preparación antes de cada ronda."
      },
      {
        "text": "4. ENTRE RONDAS: una derrota se revisa brevemente (¿qué pasó?) y se aparca. El análisis a fondo, después del torneo.\n5. GESTIÓN DEL RESULTADO: si vas primero, juega sólido; si necesitas ganar, elige aperturas con desequilibrio y evita simplificar.\n6. Para la norma de Maestro Internacional o Gran Maestro hacen falta resultados contra rivales titulados: busca torneos abiertos fuertes."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "La noche antes de una ronda importante, ¿qué es mejor?",
        "options": [
          "Dormir bien con una preparación breve",
          "Preparar 4 horas hasta tarde",
          "Jugar blitz online"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Pierdes en la ronda 3 de 9. ¿Qué haces antes de la ronda 4?",
        "options": [
          "Revisión breve y descansar",
          "Analizar la partida 3 horas",
          "Cambiar todo tu repertorio"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Última ronda, necesitas ganar con negras. ¿Qué apertura buscas?",
        "options": [
          "Una con desequilibrio y juego para los dos",
          "La más simétrica posible",
          "Ofrecer tablas en la jugada 1"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "crushing",
        "long"
      ],
      "maxRating": 2500,
      "count": 6
    }
  },
  {
    "id": "P6C13",
    "part": 6,
    "num": 13,
    "title": "Estudios y posiciones de cálculo para entrenar",
    "summary": [
      "Las posiciones de cálculo largo entrenan la visualización como nada.",
      "Resuelve sin mover las piezas: escribe la variante completa antes de comprobar.",
      "Busca la jugada sorprendente: coronar en torre, una jugada tranquila en medio de un ataque."
    ],
    "pages": [
      {
        "text": "Los grandes entrenadores (Dvoretsky, Yusupov) usaban estudios y posiciones de cálculo largo para entrenar a sus alumnos. Obligan a ver muchas jugadas sin mover las piezas.\n\nEl método:\n1. Mira la posición 5 minutos sin mover nada.\n2. Escribe (o di en voz alta) la variante principal completa.\n3. Solo entonces comprueba.\n\nAquí hay posiciones con variantes de 6 a 7 jugadas, y algunas con coronación en pieza menor."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 2400). Juegan blancas. Variante larga: visualízala entera antes de mover.\n\nLa solución: 20.Da8+ Rd7 21.Axb5+ c6 22.Axc6+ bxc6 23.Dxc6#. Pulsa «Ver jugada» para verla.",
        "fen": "2kr3r/1pp1qpb1/3p2bp/Qp1P2p1/6P1/5P2/PP2B2P/2KR3R w - - 0 20",
        "demo": [
          "a5a8",
          "c8d7",
          "e2b5",
          "c7c6",
          "b5c6",
          "b7c6",
          "a8c6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 2600). Juegan negras. Variante larga: visualízala entera antes de mover.\n\nLa solución: 26…Dxg2+ 27.Dxg2 Txd1+ 28.Rf2 Td2+ 29.Rf3 Txg2. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/p1p4p/4P1p1/2p1Ppq1/2P5/P3PQ2/3r2PP/3R2K1 b - - 1 26",
        "demo": [
          "g5g2",
          "f3g2",
          "d2d1",
          "g1f2",
          "d1d2",
          "f2f3",
          "d2g2"
        ]
      },
      {
        "text": "Pruébalo: calcula hasta el final.",
        "fen": "8/5pk1/3p2p1/8/Q3K2P/P7/1P1q3P/8 b - - 5 49",
        "tryIt": {
          "kind": "move",
          "fen": "8/5pk1/3p2p1/8/Q3K2P/P7/1P1q3P/8 b - - 5 49",
          "prompt": "Calcula hasta el final",
          "accept": [
            "d2e2"
          ],
          "explain": "La línea: 49…De2+ 50.Rd5 De6+ 51.Rc6 De8+ 52.Rb6 Dxa4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "5Rr1/p1b4k/2p2Qbp/2PP4/4N3/4P2P/P5Pq/2K5 w - - 4 34",
        "prompt": "Calcula hasta el final",
        "accept": [
          "f6e7"
        ],
        "explain": "La línea: 34.De7+ Rh8 35.Txg8+ Rxg8 36.Cf6+ Rh8 37.Df8#."
      },
      {
        "kind": "move",
        "fen": "6k1/4pp2/6pB/pQ1p3q/P3n3/2r5/6PP/5R1K w - - 2 29",
        "prompt": "Calcula hasta el final",
        "accept": [
          "b5e8"
        ],
        "explain": "La línea: 29.De8+ Rh7 30.Dxf7+ Rxh6 31.Df8+ Rg5 32.Df4#."
      },
      {
        "kind": "move",
        "fen": "r1b2rk1/2q2ppp/2pb4/pp1n4/8/1Q3N1P/PB3PP1/1B1R1RK1 w - - 0 17",
        "prompt": "Calcula hasta el final",
        "accept": [
          "d1d5"
        ],
        "explain": "La línea: 17.Txd5 cxd5 18.Dd3 g6 19.Dd4 f6 20.Dxd5+ Rg7 21.Dxa8 Ab7 22.Da7."
      },
      {
        "kind": "move",
        "fen": "3rr1k1/1p2qp2/p1p2n1p/4p1p1/2Pb4/5QB1/PP3PPP/3RRBK1 w - - 0 23",
        "prompt": "Calcula hasta el final",
        "accept": [
          "d1d4"
        ],
        "explain": "La línea: 23.Txd4 Txd4 24.Txe5 Dd8 25.Dxf6 Dxf6 26.Txe8+ Rh7 27.Ae5 Dd8 28.Txd8."
      },
      {
        "kind": "move",
        "fen": "r5k1/pp3qb1/6pp/1NPnrpB1/4p3/PQ5P/5PP1/3R1RK1 w - - 0 25",
        "prompt": "Calcula hasta el final",
        "accept": [
          "b5d6"
        ],
        "explain": "La línea: 25.Cd6 De6 26.Dxb7 Tf8 27.Cc4 hxg5 28.Cxe5."
      },
      {
        "kind": "move",
        "fen": "8/8/4k3/5pP1/3ppK1P/8/5P2/8 b - - 1 46",
        "prompt": "Calcula hasta el final",
        "accept": [
          "e6f7"
        ],
        "explain": "La línea: 46…Rf7 47.h5 Rg7 48.g6 Rf6 49.f3 e3."
      }
    ],
    "bank": {
      "themes": [
        "veryLong",
        "underPromotion"
      ],
      "maxRating": 2800,
      "count": 6
    }
  },
  {
    "id": "P6C14",
    "part": 6,
    "num": 14,
    "title": "Examen de la Parte 6",
    "summary": [
      "Profilaxis, momentos críticos y sacrificios intuitivos.",
      "Finales prácticos y teóricos de nivel maestro.",
      "Repertorio ampliado y preparación con motor."
    ],
    "pages": [
      {
        "text": "Has terminado la Parte 6: el nivel de maestro. El examen: ejercicios de nivel 2500 y una partida contra el entrenador a nivel 2500."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r1b1r1k1/5ppp/1npq1n2/pp1p4/3P4/2PB1QNP/PP1N1PP1/4RRK1 w - - 2 15",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3f6"
        ],
        "explain": "La línea: 15.Dxf6 gxf6 16.Txe8+ Rg7 17.Txc8 Cxc8 18.Cf5+ Rf8 19.Cxd6."
      },
      {
        "kind": "move",
        "fen": "rn3r2/pp4kp/2p1p1n1/8/2P1QqPP/b2B1N2/5P2/1R3RK1 w - - 0 23",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b1b7"
        ],
        "explain": "La línea: 23.Txb7+ Tf7 24.Cg5 Dxe4 25.Txf7+ Rg8 26.Axe4."
      },
      {
        "kind": "move",
        "fen": "1k6/1P5p/P2Kn3/8/2b5/2B5/8/8 w - - 1 58",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3e5"
        ],
        "explain": "La línea: 58.Ae5 Ra7 59.Re7."
      },
      {
        "kind": "move",
        "fen": "r3r1k1/5ppp/8/p2p4/2pP4/2P3QP/1p3PP1/1R4K1 b - - 0 24",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e8b8"
        ],
        "explain": "La línea: 24…Teb8 25.Dd6 a4 26.Da3 Tb3."
      },
      {
        "kind": "move",
        "fen": "8/7p/R7/7k/8/5KP1/p4P2/r7 w - - 0 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3f4"
        ],
        "explain": "La línea: 38.Rf4 Tg1 39.f3 Txg3 40.Rxg3 a1=D 41.Txa1."
      },
      {
        "kind": "move",
        "fen": "8/7p/p4k2/rp3p2/P2P4/1PK2B1P/8/8 w - - 0 37",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3b4"
        ],
        "explain": "La línea: 37.Rb4 bxa4 38.bxa4 Te5 39.dxe5+."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice",
        "quietMove",
        "endgame",
        "defensiveMove",
        "veryLong"
      ],
      "maxRating": 2600,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (nivel 2500)",
      "maxMoves": 200,
      "elo": 2500,
      "win": true
    }
  }
]
