import type { Chapter } from './types'

// Parte 4: Estrategia sólida (1600 → 2000). Generado con scripts de apoyo; los ejemplos y ejercicios marcados como
// «partida real» salen de la base pública de problemas de Lichess (CC0). Todo verificado con Stockfish.

export const PART4: Chapter[] = [
  {
    "id": "P4C01",
    "part": 4,
    "num": 1,
    "title": "Evaluar una posición",
    "summary": [
      "Cinco factores: material, seguridad del rey, actividad de las piezas, estructura de peones y espacio.",
      "Los factores estáticos duran; los dinámicos (actividad, ataque) hay que usarlos ya.",
      "De la evaluación sale el plan: juega en el lado donde estás mejor."
    ],
    "pages": [
      {
        "text": "Bienvenido a la Parte 4. Hasta ahora has aprendido a encontrar jugadas. Ahora aprenderás a encontrar PLANES, y para eso primero hay que saber quién está mejor y por qué.\n\nLos cinco factores:\n1. Material.\n2. Seguridad del rey.\n3. Actividad de las piezas.\n4. Estructura de peones.\n5. Espacio."
      },
      {
        "text": "ESTÁTICO o DINÁMICO. Material y estructura son factores estáticos: duran toda la partida. Actividad, ataque y desarrollo son dinámicos: si no los usas pronto, desaparecen.\n\nRegla: quien tiene ventaja dinámica debe actuar ya (abrir, atacar). Quien tiene ventaja estática debe neutralizar la actividad rival y llevar la partida a un final."
      },
      {
        "text": "Ejemplo: peón de dama aislado de las blancas. Estático: d4 es débil (bien para las negras). Dinámico: las piezas blancas están activas y apuntan al rey (bien para las blancas). El plan de cada bando sale de ahí: las blancas atacan, las negras cambian piezas y bloquean en d5.",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "marks": [
          "d4",
          "d5"
        ]
      },
      {
        "text": "Ejemplo: India de Rey cerrada. El centro está bloqueado, así que cada bando juega en un flanco: las blancas en el flanco de dama (más espacio ahí, ruptura c5), las negras en el flanco de rey (…f5). La evaluación te dice DÓNDE jugar.",
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",
        "arrows": [
          "c4c5",
          "f7f5"
        ]
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "question": "¿Qué plan corresponde a las negras?",
        "options": [
          "Cambiar piezas y bloquear d5",
          "Atacar al rey blanco con los peones",
          "Abrir el centro con …e5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",
        "question": "¿En qué flanco deben jugar las blancas?",
        "options": [
          "En el de dama, con c5",
          "En el de rey, con g4",
          "En el centro, con dxe6"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9",
        "question": "Berlín: las negras no pueden enrocar pero tienen la pareja de alfiles y no hay damas. ¿Qué factor pesa menos aquí?",
        "options": [
          "La seguridad del rey: sin damas, el rey negro está bien en el centro",
          "La estructura de peones",
          "La pareja de alfiles"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Tienes mejor desarrollo y el rey rival está en el centro. ¿Qué haces?",
        "options": [
          "Abrir la posición rápido antes de que se ponga a salvo",
          "Cambiar damas",
          "Jugar despacio para mejorar la estructura"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Tienes un final con mejor estructura de peones. ¿Qué te conviene?",
        "options": [
          "Cambiar piezas y llegar al final",
          "Lanzar un ataque al rey",
          "Sacrificar material para activar piezas"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "quietMove",
        "advantage"
      ],
      "maxRating": 1900,
      "count": 6
    }
  },
  {
    "id": "P4C02",
    "part": 4,
    "num": 2,
    "title": "Estructuras II: cadenas de peones y mayorías",
    "summary": [
      "Una cadena de peones se ataca por la BASE, no por la cabeza.",
      "Cada bando juega en el flanco hacia donde apuntan sus peones.",
      "Una mayoría de peones sana en un flanco produce un peón pasado en el final."
    ],
    "pages": [
      {
        "text": "CADENA DE PEONES: peones en diagonal que se defienden entre sí. La regla de Nimzowitsch: se ataca por la BASE (el peón de abajo, que nadie defiende).\n\nEn la Francesa del Avance la cadena blanca es d4-e5. Las negras atacan su base, d4, con …c5, …Cc6 y …Db6. Aquí las negras han cerrado con …c4 y ahora atacarán con …b5-b4.",
        "fen": "r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7",
        "marks": [
          "d4",
          "e5"
        ]
      },
      {
        "text": "India de Rey cerrada: las cadenas d5-e4 (blancas) y d6-e5 (negras) apuntan a flancos distintos. Las negras atacan la base e4 con …f5; las blancas atacan la base d6 con c5.\n\nPruébalo con negras: prepara …f5 (el caballo de f6 se aparta).",
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - - 2 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - - 2 9",
          "prompt": "Prepara …f5",
          "accept": [
            "f6d7",
            "f6e8"
          ]
        }
      },
      {
        "text": "MAYORÍAS: si en un flanco tienes más peones que el rival (por ejemplo 3 contra 2), puedes crear un peón pasado avanzándolos juntos, empezando por el que no tiene enfrente un peón rival.\n\nUna mayoría sana (sin doblados) en el flanco de dama es especialmente buena en el final, porque los reyes suelen estar en el otro lado."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - - 2 9",
        "prompt": "Prepara la ruptura",
        "accept": [
          "f6d7",
          "f6e8"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",
        "prompt": "Juega en tu flanco",
        "accept": [
          "f3e1",
          "f3d2",
          "b2b4",
          "c1d2"
        ],
        "explain": "Las blancas preparan c5: Ce1/Cd2 y b4."
      },
      {
        "kind": "choice",
        "fen": "r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7",
        "question": "¿Por dónde atacan las negras la cadena blanca ahora?",
        "options": [
          "Por el flanco de dama con …b5-b4",
          "Con …f6 contra e5 inmediatamente",
          "No hay que atacarla"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿Por dónde se ataca una cadena de peones?",
        "options": [
          "Por la base",
          "Por la cabeza",
          "Por el medio"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "advancedPawn",
        "quietMove"
      ],
      "maxRating": 1900,
      "count": 6
    }
  },
  {
    "id": "P4C03",
    "part": 4,
    "num": 3,
    "title": "La estructura Carlsbad y el ataque de minorías",
    "summary": [
      "Carlsbad: peones d4 contra d5 y c6, con la columna c abierta para las blancas y la e para las negras.",
      "Ataque de minorías: b4-b5 para crear un peón débil en c6 (o en d5).",
      "Las negras juegan en el flanco de rey: …Ce4, …Cg6, …Te8 y a veces …f5."
    ],
    "pages": [
      {
        "text": "La ESTRUCTURA CARLSBAD sale del Gambito de Dama, Variante del Cambio, y la verás con los dos colores.\n\nBlancas: peones a2, b2, d4, e3. Negras: a7, b7, c6, d5. Las blancas tienen 2 contra 3 en el flanco de dama… y precisamente ahí atacan.",
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
        "marks": [
          "c6",
          "d5"
        ]
      },
      {
        "text": "EL ATAQUE DE MINORÍAS: b4 y b5. Cuando b5xc6 (o …cxb5), a las negras les queda un peón débil en c6 o en d5 que las blancas atacarán con piezas. Pulsa «Ver jugada».",
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
        "demo": [
          "b2b4",
          "a7a6",
          "a2a4",
          "e7d6",
          "b4b5",
          "a6b5",
          "a4b5"
        ],
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
          "prompt": "Empieza el ataque de minorías",
          "accept": [
            "b2b4",
            "a2a3"
          ]
        }
      },
      {
        "text": "El plan de las negras (tu plan con negras en el GDR): juego en el flanco de rey. …Ce4 con apoyo de …f5, …Cg6 y …Ad6 apuntando al rey, …Dc7 o …Df6. Si las blancas se distraen en el flanco de dama, el ataque negro llega antes.",
        "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 10 11",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 10 11",
          "prompt": "Sigue el plan en el flanco de rey",
          "accept": [
            "f8g6",
            "f6e4",
            "a7a5",
            "g7g6"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
        "prompt": "Ataque de minorías",
        "accept": [
          "b2b4",
          "a2a3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 b - - 10 11",
        "prompt": "Plan de las negras",
        "accept": [
          "f8g6",
          "f6e4",
          "a7a5",
          "g7g6"
        ]
      },
      {
        "kind": "choice",
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
        "question": "¿Qué quieren conseguir las blancas con b4-b5?",
        "options": [
          "Dejar a las negras un peón débil en c6 o d5",
          "Coronar un peón en b8",
          "Atacar al rey negro"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "quietMove",
        "advantage"
      ],
      "maxRating": 1900,
      "count": 6
    }
  },
  {
    "id": "P4C04",
    "part": 4,
    "num": 4,
    "title": "El peón de dama aislado: atacarlo y jugar con él",
    "summary": [
      "Con el aislado: actividad, ataque al rey, casillas e5/c5 para los caballos y la ruptura d5.",
      "Contra el aislado: bloquea en d5 (o d4), cambia piezas y ataca el peón en el final.",
      "Cada cambio de piezas favorece al que juega contra el aislado."
    ],
    "pages": [
      {
        "text": "El PEÓN DE DAMA AISLADO (en d4 o d5) es la estructura más estudiada del ajedrez. Sale de muchas aperturas: Caro-Kann Panov, Tarrasch, Nimzoindia, Siciliana Alapin…\n\nCon el aislado: tus piezas tienen espacio y casillas (e5, c5). Tus planes: ataque al rey, Ce5, la dama y el alfil en la diagonal b1-h7, y la ruptura d5 en el momento justo.",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "marks": [
          "d4",
          "e5",
          "c5"
        ]
      },
      {
        "text": "Contra el aislado: el bloqueo. Pon una pieza en la casilla de delante (d5), idealmente un caballo: ahí no lo puede echar ningún peón. Cambia piezas (sobre todo las menores que atacan a tu rey) y en el final el aislado caerá.\n\nPruébalo con negras: refuerza el bloqueo.",
        "fen": "rnbq1rk1/pp3ppp/4pn2/8/1bBP4/2N2N2/PP3PPP/R1BQ1RK1 b - - 0 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "rnbq1rk1/pp3ppp/4pn2/8/1bBP4/2N2N2/PP3PPP/R1BQ1RK1 b - - 0 9",
          "prompt": "Juega contra el aislado",
          "accept": [
            "b7b6",
            "b8c6",
            "b4c3",
            "b8d7"
          ]
        }
      },
      {
        "text": "La ruptura d5: cuando las piezas blancas están listas, d5 abre todas las líneas de golpe. Es el momento clave de la estructura: si llega a tiempo, las blancas suelen atacar con ventaja."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/pp3ppp/2n1pb2/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 6 11",
        "prompt": "Juega con el aislado",
        "accept": [
          "c1e3",
          "f3e5",
          "d3e4",
          "a2a3"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "rnbq1rk1/pp3ppp/4pn2/8/1bBP4/2N2N2/PP3PPP/R1BQ1RK1 b - - 0 9",
        "prompt": "Contra el aislado",
        "accept": [
          "b7b6",
          "b8c6",
          "b4c3",
          "b8d7"
        ]
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "question": "¿Qué cambio favorece a las negras?",
        "options": [
          "Cualquier cambio de piezas menores",
          "Ninguno",
          "Que las blancas jueguen d5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "question": "¿Cuál es la casilla ideal para un caballo negro?",
        "options": [
          "d5",
          "h5",
          "a5"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "quietMove",
        "kingsideAttack"
      ],
      "maxRating": 1900,
      "count": 6
    }
  },
  {
    "id": "P4C05",
    "part": 4,
    "num": 5,
    "title": "Casillas débiles y puestos avanzados",
    "summary": [
      "Una casilla débil es la que ya no puede defender ningún peón.",
      "Ocúpala con una pieza, mejor un caballo: será tu puesto avanzado.",
      "Piensa antes de mover un peón: cada avance deja casillas débiles detrás."
    ],
    "pages": [
      {
        "text": "Los peones no vuelven atrás. Cada vez que avanzas uno, las casillas que defendía quedan sin defensa para siempre: son CASILLAS DÉBILES.\n\nUna casilla débil en campo rival, defendida por un peón tuyo, es un PUESTO AVANZADO. Un caballo ahí es una de las piezas más fuertes del tablero."
      },
      {
        "text": "Cómo explotarlas:\n1. Identifícalas: ¿qué casillas ya no puede cubrir ningún peón rival?\n2. Lleva una pieza ahí (a veces tardas 3 o 4 jugadas: vale la pena).\n3. Cambia la pieza rival que podría pelear por esa casilla (por ejemplo, el alfil de ese color).\n\nLos ejercicios de este capítulo son jugadas tranquilas: sin jaques ni capturas, pero con una idea fuerte."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1650). Juegan blancas. No es un jaque ni una captura: es una jugada tranquila que mejora la posición o crea una amenaza imparable.\n\nLa solución: 66.Th8 Txa7 67.Th7+ Rg6 68.Txa7. Pulsa «Ver jugada» para verla.",
        "fen": "R7/P4k2/8/4p3/3p4/5PK1/r7/8 w - - 0 66",
        "demo": [
          "a8h8",
          "a2a7",
          "h8h7",
          "f7g6",
          "h7a7"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1850). Juegan blancas. No es un jaque ni una captura: es una jugada tranquila que mejora la posición o crea una amenaza imparable.\n\nLa solución: 63.Axc3 Rxc3 64.e4 a5 65.bxa5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/p7/1p3K2/1P1B4/2rkP3/8/8 w - - 0 63",
        "demo": [
          "d4c3",
          "d3c3",
          "e3e4",
          "a6a5",
          "b4a5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "1r1r2k1/1b1R1ppp/p1p1p3/4B3/8/1P6/5PPP/2K4R w - - 6 21",
        "tryIt": {
          "kind": "move",
          "fen": "1r1r2k1/1b1R1ppp/p1p1p3/4B3/8/1P6/5PPP/2K4R w - - 6 21",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "h1d1"
          ],
          "explain": "La línea: 21.Thd1 Txd7 22.Txd7."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/p1k5/6R1/3P4/1PP5/8/2K3p1/6r1 b - - 0 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g1a1"
        ],
        "explain": "La línea: 40…Ta1 41.Txg2 Ta2+ 42.Rc3 Txg2."
      },
      {
        "kind": "move",
        "fen": "8/8/6p1/4pp1k/4P2P/5P1K/8/8 b - - 0 52",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f5f4"
        ],
        "explain": "La línea: 52…f4 53.Rh2 Rxh4."
      },
      {
        "kind": "move",
        "fen": "r6k/6p1/1p4Kp/3Q3P/8/8/8/8 b - - 19 57",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a8f8"
        ],
        "explain": "La línea: 57…Tf8 58.De5 Tf6+ 59.Dxf6 gxf6."
      },
      {
        "kind": "move",
        "fen": "8/8/7K/6p1/p2bP3/B2k3P/8/8 b - - 1 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d4e3"
        ],
        "explain": "La línea: 43…Ae3 44.Rg6 Rxe4."
      },
      {
        "kind": "move",
        "fen": "3r4/pB4p1/P1RP4/1k4b1/6Pp/5p2/5P1P/6K1 b - - 0 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d8e8"
        ],
        "explain": "La línea: 47…Te8 48.Rf1 Ad2 49.Tc1 Axc1."
      },
      {
        "kind": "move",
        "fen": "5k2/p2p1P2/8/8/2p5/4r1P1/P2R3P/6K1 b - - 1 38",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c4c3"
        ],
        "explain": "La línea: 38…c3 39.Tc2 d5 40.Rf2 d4."
      }
    ],
    "bank": {
      "themes": [
        "quietMove"
      ],
      "maxRating": 2050,
      "count": 6
    }
  },
  {
    "id": "P4C06",
    "part": 4,
    "num": 6,
    "title": "Ventaja de espacio y mejorar la peor pieza",
    "summary": [
      "Con más espacio, evita cambios: el rival se ahoga con sus propias piezas.",
      "Con menos espacio, cambia piezas y busca rupturas.",
      "Pregunta en cada posición tranquila: ¿cuál es mi peor pieza y adónde debe ir?"
    ],
    "pages": [
      {
        "text": "ESPACIO: tener peones más avanzados te da más casillas detrás para maniobrar. Al rival le faltan: sus piezas se estorban.\n\nCon más espacio: evita cambios y prepara una ruptura en el momento justo. Con menos espacio: cambia piezas y busca rupturas para liberarte (las …c5 y …e5 que viste en el Gambito de Dama)."
      },
      {
        "text": "LA PEOR PIEZA: en posiciones tranquilas, el plan más sencillo y más fuerte es mejorar tu peor pieza. Un alfil malo que sale por otro lado, un caballo en el borde que va al centro, una torre que busca columna.\n\nY al revés: una pieza rival con muy poco espacio puede quedar atrapada. Los ejercicios van de eso."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1750). Juegan blancas. Una pieza rival no tiene casillas: aprovéchalo.\n\nLa solución: 41.Rg2 Txg3+ 42.Rxg3. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/5pp1/7p/3R4/1p6/1PbN2Pr/8/5K2 w - - 2 41",
        "demo": [
          "f1g2",
          "h3g3",
          "g2g3"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan blancas. Una pieza rival no tiene casillas: aprovéchalo.\n\nLa solución: 81.b5 Dxd7+ 82.Rxd7. Pulsa «Ver jugada» para verla.",
        "fen": "8/2KQ4/8/5qp1/1P4k1/8/8/8 w - - 0 81",
        "demo": [
          "b4b5",
          "f5d7",
          "c7d7"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "2k5/Qpq2ppp/1np1p3/4P3/3r1PP1/3BK2P/PPP5/4R3 b - - 4 25",
        "tryIt": {
          "kind": "move",
          "fen": "2k5/Qpq2ppp/1np1p3/4P3/3r1PP1/3BK2P/PPP5/4R3 b - - 4 25",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "d4a4"
          ],
          "explain": "La línea: 25…Ta4 26.Dxa4 Cxa4."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "3r2k1/1p3ppp/pq2b3/1N1p4/PB2n3/1P5P/2R1BPP1/5RK1 w - - 0 21",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a4a5"
        ],
        "explain": "La línea: 21.a5 Dxb5 22.Axb5."
      },
      {
        "kind": "mate2",
        "fen": "4b3/1pk5/p7/K7/1P5P/P1P5/7R/8 b - - 0 46",
        "explain": "La línea: 46…Ab5 47.a4 b6#."
      },
      {
        "kind": "move",
        "fen": "8/8/7p/2pbk3/4p1PP/4K3/P3B3/8 w - - 1 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a2a4"
        ],
        "explain": "La línea: 40.a4 c4 41.a5."
      },
      {
        "kind": "move",
        "fen": "8/3k1p2/1p1P4/pP1K4/P7/8/8/8 b - - 1 55",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f7f6"
        ],
        "explain": "La línea: 55…f6 56.Rc4 Rxd6."
      },
      {
        "kind": "move",
        "fen": "5k2/p4p2/1p3p1p/8/b5R1/r1rB4/2P3PP/4R1K1 w - - 2 29",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3h7"
        ],
        "explain": "La línea: 29.Ah7 Te3 30.Txe3 Txe3 31.Txa4."
      },
      {
        "kind": "move",
        "fen": "8/8/1kp3pp/3p1p2/1P1P3P/1K3PP1/8/8 b - - 4 48",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b6b5"
        ],
        "explain": "La línea: 48…Rb5 49.g4 f4 50.Ra3 Rc4."
      }
    ],
    "bank": {
      "themes": [
        "trappedPiece",
        "quietMove"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C07",
    "part": 4,
    "num": 7,
    "title": "Profilaxis I: qué quiere hacer el rival",
    "summary": [
      "Antes de tu plan, pregunta: ¿qué haría el rival si le tocara mover ahora?",
      "Si su idea es buena, impídela primero; si no, sigue con tu plan.",
      "Una buena jugada profiláctica también mejora tu posición."
    ],
    "pages": [
      {
        "text": "PROFILAXIS: impedir el plan del rival antes de que lo ejecute. Es lo que separa al jugador de 1600 del de 2000.\n\nEl método de Dvoretsky: antes de buscar tu jugada, pregúntate «si ahora le tocara al rival, ¿qué jugaría?». Si su jugada sería peligrosa, impídela."
      },
      {
        "text": "Ejemplos típicos de profilaxis:\n• h3 (o …h6) para que un caballo o alfil no se instale en g4.\n• a4 para frenar …b5.\n• Rh1 para salir de la diagonal de un alfil rival antes de abrir el centro.\n• Llevar una pieza a defender una casilla que el rival quiere ocupar."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1700). Juegan blancas. El rival amenaza algo. Encuentra la única jugada que lo para.\n\nLa solución: 55.Rb3 Ta8 56.Td8 Txd8 57.cxd8=D. Pulsa «Ver jugada» para verla.",
        "fen": "4b3/2P5/3R4/4pp1p/r1K1k1pP/4P1P1/8/8 w - - 1 55",
        "demo": [
          "c4b3",
          "a4a8",
          "d6d8",
          "a8d8",
          "c7d8q"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1850). Juegan blancas. El rival amenaza algo. Encuentra la única jugada que lo para.\n\nLa solución: 38.Txg4 hxg4 39.a4 Rf6 40.a5. Pulsa «Ver jugada» para verla.",
        "fen": "8/6k1/6p1/1p5p/4R1r1/1P6/P4K2/8 w - - 2 38",
        "demo": [
          "e4g4",
          "h5g4",
          "a2a4",
          "g7f6",
          "a4a5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la defensa.",
        "fen": "8/5p2/4r1k1/6p1/8/4R1P1/5PK1/8 b - - 3 48",
        "tryIt": {
          "kind": "move",
          "fen": "8/5p2/4r1k1/6p1/8/4R1P1/5PK1/8 b - - 3 48",
          "prompt": "Encuentra la defensa",
          "accept": [
            "e6e3"
          ],
          "explain": "La línea: 48…Txe3 49.fxe3 Rf5."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "b3k1nr/3pppbp/6p1/1PQP4/1n2PB2/5N2/5PPP/1N2K2R b Kk - 0 15",
        "prompt": "Encuentra la defensa",
        "accept": [
          "b4d3"
        ],
        "explain": "La línea: 15…Cd3+ 16.Re2 Cxc5 17.Tc1 d6."
      },
      {
        "kind": "move",
        "fen": "8/8/3nk1p1/ppp4p/P1p1PB1P/2P1K1P1/2P5/8 w - - 0 33",
        "prompt": "Encuentra la defensa",
        "accept": [
          "f4d6"
        ],
        "explain": "La línea: 33.Axd6 Rxd6 34.axb5 Rc7 35.e5."
      },
      {
        "kind": "move",
        "fen": "8/R4pk1/4P3/6p1/6Kp/1P2R3/P6r/6r1 w - - 2 45",
        "prompt": "Encuentra la defensa",
        "accept": [
          "g4h5"
        ],
        "explain": "La línea: 45.Rh5 Tf2 46.e7 Tf6 47.e8=C+."
      },
      {
        "kind": "move",
        "fen": "r3rbk1/1p3q1p/p2pN1RP/2pP3n/2P5/1PN1Bn2/P1Q2P2/2K3R1 b - - 0 26",
        "prompt": "Encuentra la defensa",
        "accept": [
          "h7g6"
        ],
        "explain": "La línea: 26…hxg6 27.Txg6+ Rh8."
      },
      {
        "kind": "move",
        "fen": "8/4k1p1/6p1/5pP1/5P1P/5K2/8/8 b - - 0 48",
        "prompt": "Encuentra la defensa",
        "accept": [
          "e7d6"
        ],
        "explain": "La línea: 48…Rd6 49.Re2 Rc5 50.Rd3 Rd5."
      },
      {
        "kind": "move",
        "fen": "7Q/8/8/5p2/4k1pP/5qP1/8/6K1 w - - 2 54",
        "prompt": "Encuentra la defensa",
        "accept": [
          "h8a8"
        ],
        "explain": "La línea: 54.Da8+ Re3 55.Dxf3+ gxf3 56.Rf1."
      }
    ],
    "bank": {
      "themes": [
        "defensiveMove"
      ],
      "maxRating": 2050,
      "count": 6
    }
  },
  {
    "id": "P4C08",
    "part": 4,
    "num": 8,
    "title": "El sacrificio de calidad",
    "summary": [
      "Dar una torre por una pieza menor es buen negocio si la pieza menor domina o el rey rival queda expuesto.",
      "Tras el sacrificio, cuenta lo que ganas: estructura, actividad, ataque, casillas.",
      "Muchas veces la torre rival no tiene columnas: vale menos que tu pieza."
    ],
    "pages": [
      {
        "text": "El valor de las piezas (torre 5, alfil 3) es una media. En posiciones concretas una torre sin columnas vale menos que un caballo en una casilla fuerte.\n\nEl SACRIFICIO DE CALIDAD (dar torre por alfil o caballo) es un arma de jugadores fuertes: Petrosian lo usaba para defender y Kasparov para atacar."
      },
      {
        "text": "Cuándo funciona:\n• Elimina una pieza clave del rival (el alfil que defiende sus casillas negras, por ejemplo).\n• Rompe la estructura de peones del rey rival.\n• Deja tu pieza menor dominando una casilla central.\n• Tu torre no tenía nada que hacer."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1750). Juegan blancas. Entrega material para conseguir algo más importante.\n\nLa solución: 45.Dxb6 Dxb6 46.Cxd5+ Rg5 47.Cxb6. Pulsa «Ver jugada» para verla.",
        "fen": "8/2Q5/1n2qk2/1p1p4/1NpP2p1/2P1P1K1/1P6/8 w - - 4 45",
        "demo": [
          "c7b6",
          "e6b6",
          "b4d5",
          "f6g5",
          "d5b6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan negras. Entrega material para conseguir algo más importante.\n\nLa solución: 11…Dxc3+ 12.bxc3 Aa3#. Pulsa «Ver jugada» para verla.",
        "fen": "2kr3r/ppp2pp1/2nb1q1p/5b2/8/2P1PN2/PP1NQPPP/2KR1B1R b - - 1 11",
        "demo": [
          "f6c3",
          "b2c3",
          "d6a3"
        ]
      },
      {
        "text": "Pruébalo: encuentra el sacrificio.",
        "fen": "rn3rk1/3b1p1p/2p3p1/1N6/3b1P2/6P1/PP4BP/R1B2R1K b - - 0 17",
        "tryIt": {
          "kind": "move",
          "fen": "rn3rk1/3b1p1p/2p3p1/1N6/3b1P2/6P1/PP4BP/R1B2R1K b - - 0 17",
          "prompt": "Encuentra el sacrificio",
          "accept": [
            "c6b5"
          ],
          "explain": "La línea: 17…cxb5 18.Axa8 Cc6 19.Ab7 Tb8."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "r2r2k1/1p3pp1/2n4p/p3p3/qB2Q3/2P3RP/P1P2PP1/R5K1 w - - 0 21",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "g3g7"
        ],
        "explain": "La línea: 21.Txg7+ Rxg7 22.Af8+ Rxf8 23.Dxa4."
      },
      {
        "kind": "move",
        "fen": "5r1k/p4rpp/1p6/2p1p1b1/2PqB3/P2P4/4QPPP/1R3RK1 b - - 6 25",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "f7f2"
        ],
        "explain": "La línea: 25…Txf2 26.Txf2 Txf2 27.Dxf2 Ae3 28.Dxe3 Dxe3+."
      },
      {
        "kind": "move",
        "fen": "1r3r1k/Q2R2pp/2p5/4P3/2P1n3/3B4/P5PP/7K b - - 2 25",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "b8b1"
        ],
        "explain": "La línea: 25…Tb1+ 26.Axb1 Tf1+ 27.Dg1 Cf2#."
      },
      {
        "kind": "move",
        "fen": "1r6/p1q1kpR1/4p2p/2b5/2P1Q3/5P2/PB3P2/4K3 w - - 2 25",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "g7f7"
        ],
        "explain": "La línea: 25.Txf7+ Rxf7 26.Dh7+ Re8 27.Dxc7."
      },
      {
        "kind": "move",
        "fen": "3q1r1k/5pp1/p2r1p1p/Ppp2B2/8/5bR1/1PPQ1P1P/2K1R3 w - - 0 25",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "g3g7"
        ],
        "explain": "La línea: 25.Txg7 Txd2 26.Th7+ Rg8 27.Tg1+ Ag2 28.Txg2#."
      },
      {
        "kind": "move",
        "fen": "8/1p4k1/p3p3/P2pP3/1P1P2b1/3B2Kp/8/8 w - - 1 37",
        "prompt": "Encuentra el sacrificio",
        "accept": [
          "d3a6"
        ],
        "explain": "La línea: 37.Axa6 bxa6 38.b5 axb5 39.a6."
      }
    ],
    "bank": {
      "themes": [
        "sacrifice"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C09",
    "part": 4,
    "num": 9,
    "title": "Ataque al enroque II: sacrificios en f7, g7, h6 y e6",
    "summary": [
      "Cuantas más piezas atacan al rey que lo defienden, más probable es que un sacrificio funcione.",
      "Los sacrificios en g7/h6 rompen el escudo de peones; los de f7/e6 abren líneas al rey.",
      "Calcula las defensas: …f6, …Rh8 y la dama rival que vuelve a defender."
    ],
    "pages": [
      {
        "text": "En la Parte 3 viste el sacrificio en h7. Ahora los otros: en g7 (rompe el fianchetto o el escudo), en h6 (abre la columna h y la diagonal), en f7 y e6 (abren líneas en el centro hacia el rey).\n\nRegla práctica: cuenta atacantes y defensores alrededor del rey. Con dos atacantes más que defensores, busca el sacrificio."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1700). Juegan negras. Rompe el enroque con un sacrificio.\n\nLa solución: 28…Th1+ 29.Rxh1 Dh2#. Pulsa «Ver jugada» para verla.",
        "fen": "1b4k1/pp4p1/2p2p1p/2Pp1Q2/7r/1P2P1q1/P3R1B1/3R2K1 b - - 5 28",
        "demo": [
          "h4h1",
          "g1h1",
          "g3h2"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan blancas. Rompe el enroque con un sacrificio.\n\nLa solución: 24.Dg7+ Cxg7 25.Cf6+ Rh8 26.hxg7+ Rxg7 27.Txh7#. Pulsa «Ver jugada» para verla.",
        "fen": "r4rk1/5b1p/p3pQpP/1p2PnP1/2pqN3/P2B1K2/1PP5/R6R w - - 4 24",
        "demo": [
          "f6g7",
          "f5g7",
          "e4f6",
          "g8h8",
          "h6g7",
          "h8g7",
          "h1h7"
        ]
      },
      {
        "text": "Pruébalo: ataca al rey.",
        "fen": "r5k1/2RR1pp1/p3r1qp/1p6/1P2p3/PQ2Pn1P/B4PP1/7K b - - 4 25",
        "tryIt": {
          "kind": "move",
          "fen": "r5k1/2RR1pp1/p3r1qp/1p6/1P2p3/PQ2Pn1P/B4PP1/7K b - - 4 25",
          "prompt": "Ataca al rey",
          "accept": [
            "g6g2"
          ],
          "explain": "La línea: 25…Dxg2+ 26.Rxg2 Tg6+ 27.Rf1 Tg1+ 28.Re2 Te1#."
        }
      }
    ],
    "exercises": [
      {
        "kind": "mate2",
        "fen": "1N3rk1/b4ppp/4p3/1B1p4/Pp2nP2/4q3/P1P3PP/R2Q1R1K b - - 1 19",
        "explain": "La línea: 19…Dg1+ 20.Txg1 Cf2#."
      },
      {
        "kind": "move",
        "fen": "3q2r1/1b1kbB2/4p2p/pp1n3Q/2pP1P2/2P5/PP1B2PP/4RRK1 b - - 5 22",
        "prompt": "Ataca al rey",
        "accept": [
          "g8g2"
        ],
        "explain": "La línea: 22…Txg2+ 23.Rxg2 Cxf4+ 24.Rg1 Cxh5."
      },
      {
        "kind": "mate2",
        "fen": "r2qr2k/p1p2Qbp/3p3N/2n5/2P2P2/8/P4Pp1/1R2R1K1 w - - 3 25",
        "explain": "La línea: 25.Dg8+ Txg8 26.Cf7#."
      },
      {
        "kind": "move",
        "fen": "r5k1/pp4b1/3q2n1/3PpRB1/2p1Q2p/7P/PPP3P1/7K w - - 1 28",
        "prompt": "Ataca al rey",
        "accept": [
          "f5f6"
        ],
        "explain": "La línea: 28.Tf6 Axf6 29.Dxg6+."
      },
      {
        "kind": "mate2",
        "fen": "r4rkn/5ppp/p7/1pqN1P1n/2p2P2/1P1B2QP/PBP3P1/5R1K w - - 3 21",
        "explain": "La línea: 21.Dxg7+ Cxg7 22.Cf6#."
      },
      {
        "kind": "move",
        "fen": "2k2r2/ppp3p1/4pq1p/8/3Pnb2/2P1B3/PP1NQ1PP/R5K1 b - - 7 21",
        "prompt": "Ataca al rey",
        "accept": [
          "f4h2"
        ],
        "explain": "La línea: 21…Axh2+ 22.Rxh2 Dh4+ 23.Rg1 Cg3."
      }
    ],
    "bank": {
      "themes": [
        "kingsideAttack",
        "sacrifice",
        "exposedKing"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C10",
    "part": 4,
    "num": 10,
    "title": "Finales de torre II: torre activa, corte del rey y regla de Tarrasch",
    "summary": [
      "Torre activa: en los finales de torre, una torre pasiva pierde; da un peón para activarla si hace falta.",
      "Corta al rey rival con la torre por una fila o columna.",
      "Regla de Tarrasch: las torres van DETRÁS de los peones pasados (propios o rivales)."
    ],
    "pages": [
      {
        "text": "Tres reglas de los finales de torre, más importantes que cualquier variante:\n\n1. TORRE ACTIVA: la torre que ataca vale mucho más que la que defiende. A menudo conviene dar un peón para activarla.\n2. CORTAR AL REY: una torre en una columna o fila aleja al rey rival de la acción.\n3. REGLA DE TARRASCH: pon la torre detrás de los peones pasados, los tuyos (para empujarlos) y los del rival (para frenarlos)."
      },
      {
        "text": "Y un consejo práctico: «todos los finales de torres son tablas» es un dicho con algo de verdad. Si vas perdiendo, busca un final de torres; si vas ganando, piensa dos veces antes de cambiar a uno."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1650). Juegan negras. Final de torres: la actividad manda.\n\nLa solución: 52…Ta6+ 53.Rxb5 Txg6. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/2K3R1/1p6/r2P2Pk/2P5/8/8 b - - 0 52",
        "demo": [
          "a4a6",
          "c6b5",
          "a6g6"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan negras. Final de torres: la actividad manda.\n\nLa solución: 64…Txf2 65.Rxf2 Rg4 66.h5 Rxh5 67.Rg3 Rg5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/6p1/5k2/7P/4K3/1r3R2/8 b - - 0 64",
        "demo": [
          "b2f2",
          "e3f2",
          "f5g4",
          "h4h5",
          "g4h5",
          "f2g3",
          "h5g5"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "1r3k1R/8/P3p2p/7P/8/1P4p1/8/2K5 b - - 1 40",
        "tryIt": {
          "kind": "move",
          "fen": "1r3k1R/8/P3p2p/7P/8/1P4p1/8/2K5 b - - 1 40",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f8g7"
          ],
          "explain": "La línea: 40…Rg7 41.Txb8 g2 42.Tb4 g1=D+."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/2p5/r1p1k3/4P1p1/3PK3/8/P1R5/8 w - - 0 44",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c2c6"
        ],
        "explain": "La línea: 44.Txc6+ Txc6 45.d5+ Rd7 46.dxc6+."
      },
      {
        "kind": "move",
        "fen": "8/2R4r/8/pRpk3r/8/1P6/8/5K2 w - - 0 51",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c7c5"
        ],
        "explain": "La línea: 51.Tcxc5+ Rd4 52.Txh5."
      },
      {
        "kind": "move",
        "fen": "8/pp3R2/3P3p/7P/8/6k1/P1PK1p2/4r3 w - - 4 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d6d7"
        ],
        "explain": "La línea: 43.d7 f1=T 44.Txf1 Txf1 45.d8=D."
      },
      {
        "kind": "move",
        "fen": "8/6p1/4P1p1/2k3Pp/4KP1P/2p5/4R3/3r4 w - - 0 47",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e6e7"
        ],
        "explain": "La línea: 47.e7 c2 48.Txc2+ Rd6 49.e8=C+."
      },
      {
        "kind": "move",
        "fen": "8/8/4R3/4P1rp/3Pk3/8/r5PK/5R2 b - - 0 40",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g5g2"
        ],
        "explain": "La línea: 40…Tgxg2+ 41.Rh3 Th2+ 42.Rg3 Tag2#."
      },
      {
        "kind": "move",
        "fen": "4r1k1/3RP2p/8/1p6/8/p1P5/rP3R2/6K1 b - - 0 44",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3b2"
        ],
        "explain": "La línea: 44…axb2 45.Tf1 Ta1 46.Tdd1 Txd1."
      }
    ],
    "bank": {
      "themes": [
        "rookEndgame"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C11",
    "part": 4,
    "num": 11,
    "title": "Alfiles de distinto color; alfil contra caballo",
    "summary": [
      "Final de alfiles de distinto color: con frecuencia tablas aun con 1 o 2 peones de menos.",
      "En el medio juego, los alfiles de distinto color favorecen al que ataca.",
      "Alfil mejor que caballo con peones en los dos flancos; caballo mejor en posiciones cerradas."
    ],
    "pages": [
      {
        "text": "ALFILES DE DISTINTO COLOR: cada alfil controla casillas que el otro nunca podrá tocar. En el final, el bando que defiende bloquea los peones en casillas de su color y suelen ser tablas, incluso con dos peones de menos.\n\nEn el MEDIO JUEGO es al revés: el atacante tiene un alfil que el defensor no puede cambiar. Los alfiles de distinto color favorecen al que ataca."
      },
      {
        "text": "ALFIL CONTRA CABALLO:\n• Peones en los dos flancos y posición abierta: mejor el alfil (es rápido).\n• Posición cerrada, peones en un solo flanco, casillas fuertes: mejor el caballo.\n• El rival tiene peones en casillas del color de su alfil: tu caballo disfruta."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1700). Juegan negras. Final de piezas menores.\n\nLa solución: 42…c4 43.Rf2 c3 44.Cc5 Cxc5. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/N6k/p1p2p2/P4P1P/1n4K1/8/8 b - - 0 42",
        "demo": [
          "c5c4",
          "g3f2",
          "c4c3",
          "a6c5",
          "b3c5"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan negras. Final de piezas menores.\n\nLa solución: 56…h4 57.gxh4 g3 58.Ae1 g2 59.Af2 Rf3. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/p7/7p/P3k1p1/1PKp2P1/3B4/8 b - - 1 56",
        "demo": [
          "h5h4",
          "g3h4",
          "g4g3",
          "d2e1",
          "g3g2",
          "e1f2",
          "e4f3"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "4B3/2K5/8/k1pP4/2P5/5pp1/6P1/8 b - - 1 65",
        "tryIt": {
          "kind": "move",
          "fen": "4B3/2K5/8/k1pP4/2P5/5pp1/6P1/8 b - - 1 65",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "f3g2"
          ],
          "explain": "La línea: 65…fxg2 66.d6 g1=D."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/5k1P/6n1/1p2Pp2/8/3N2K1/8/8 w - - 8 65",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3f4"
        ],
        "explain": "La línea: 65.Cf4 Rg7 66.Cxg6."
      },
      {
        "kind": "move",
        "fen": "8/5p2/2P2p1p/4p2P/3bP1P1/pkPB4/1p6/1K6 w - - 0 65",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "d3c2"
        ],
        "explain": "La línea: 65.Ac2+ Rxc3 66.c7 a2+ 67.Rxa2 Rxc2 68.c8=D+."
      },
      {
        "kind": "move",
        "fen": "8/8/6p1/2K1Pp2/p1N3p1/2k5/8/8 w - - 0 60",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "e5e6"
        ],
        "explain": "La línea: 60.e6 g3 61.Ce3 a3 62.e7."
      },
      {
        "kind": "move",
        "fen": "8/2k5/p1p5/PPPnK3/5p2/8/2N5/8 b - - 0 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f4f3"
        ],
        "explain": "La línea: 56…f3 57.Cd4 f2."
      },
      {
        "kind": "move",
        "fen": "8/8/8/p3p2p/k1P1Pp2/1p1B1P1P/4K3/8 b - - 1 53",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a4b4"
        ],
        "explain": "La línea: 53…Rb4 54.Rd2 a4."
      },
      {
        "kind": "move",
        "fen": "8/8/8/6k1/p1PK2b1/5B2/8/8 w - - 0 43",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f3g4"
        ],
        "explain": "La línea: 43.Axg4 a3 44.Rc3 Rxg4 45.Rb3 Rf5 46.Rxa3."
      }
    ],
    "bank": {
      "themes": [
        "bishopEndgame",
        "knightEndgame"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C12",
    "part": 4,
    "num": 12,
    "title": "Finales de dama",
    "summary": [
      "En los finales de dama, el peón pasado más avanzado vale más que el material.",
      "La seguridad del rey sigue importando: un jaque perpetuo salva muchos finales.",
      "Centraliza la dama: desde el centro defiende y ataca a la vez."
    ],
    "pages": [
      {
        "text": "Los finales de dama son los más tácticos: la dama da jaques desde lejos, así que el rey nunca está del todo seguro.\n\nReglas:\n1. Un peón pasado muy avanzado decide más que un peón de más.\n2. Si tu rey está expuesto, busca el jaque perpetuo.\n3. Centraliza la dama.\n4. Antes de empujar un peón, mira qué jaques te pueden dar."
      },
      {
        "text": "Primer ejemplo (partida real, nivel 1700). Juegan blancas. Final con damas: mira los jaques de los dos bandos.\n\nLa solución: 43.Dxf4+ Rxf4 44.b4 g3 45.hxg3+. Pulsa «Ver jugada» para verla.",
        "fen": "8/8/6p1/6k1/5qp1/8/KP1Q3P/8 w - - 10 43",
        "demo": [
          "d2f4",
          "g5f4",
          "b2b4",
          "g4g3",
          "h2g3"
        ]
      },
      {
        "text": "Segundo ejemplo (partida real, nivel 1900). Juegan negras. Final con damas: mira los jaques de los dos bandos.\n\nLa solución: 44…Dxf3+ 45.Rxf3 Rf8. Pulsa «Ver jugada» para verla.",
        "fen": "6k1/5p1p/p1q3p1/2P5/8/5QP1/2P3KP/8 b - - 2 44",
        "demo": [
          "c6f3",
          "g2f3",
          "g8f8"
        ]
      },
      {
        "text": "Pruébalo: encuentra la mejor jugada.",
        "fen": "4q3/8/2Q3pk/1pK2p1p/1P2p2P/2P5/5PP1/8 b - - 2 58",
        "tryIt": {
          "kind": "move",
          "fen": "4q3/8/2Q3pk/1pK2p1p/1P2p2P/2P5/5PP1/8 b - - 2 58",
          "prompt": "Encuentra la mejor jugada",
          "accept": [
            "e8c6"
          ],
          "explain": "La línea: 58…Dxc6+ 59.Rxc6 f4 60.Rxb5 e3 61.fxe3 fxe3."
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "8/5pkp/6p1/p7/1p2P3/1PqQ1P1P/2P2KP1/8 b - - 8 34",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c3d3"
        ],
        "explain": "La línea: 34…Dxd3 35.cxd3 a4 36.bxa4 b3."
      },
      {
        "kind": "move",
        "fen": "4Q3/8/6pp/1p6/6PP/1R1pK3/P1k5/5r2 b - - 2 56",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f1e1"
        ],
        "explain": "La línea: 56…Te1+ 57.Rd4 Txe8 58.Tc3+ Rb2."
      },
      {
        "kind": "move",
        "fen": "6k1/p7/7p/6p1/1Q6/q1P3PP/6P1/7K b - - 1 30",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "a3b4"
        ],
        "explain": "La línea: 30…Dxb4 31.cxb4 Rf7 32.Rg1 Re6 33.Rf2 Rd5."
      },
      {
        "kind": "move",
        "fen": "6k1/2p2p2/2pqpP1p/p5p1/P7/2P3Q1/1P3PPK/8 w - - 1 37",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "g3d6"
        ],
        "explain": "La línea: 37.Dxd6 cxd6 38.b4 axb4 39.cxb4."
      },
      {
        "kind": "move",
        "fen": "6rk/1R3R2/p2p2q1/3P4/2P4p/6PK/P6P/8 w - - 0 31",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f7f4"
        ],
        "explain": "La línea: 31.Tf4 Tc8 32.Txh4+ Rg8 33.Tg4 Dxg4+ 34.Rxg4."
      },
      {
        "kind": "move",
        "fen": "8/6QP/3kp3/8/5p2/5P1K/p5P1/4q3 w - - 0 74",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h7h8q"
        ],
        "explain": "La línea: 74.h8=D Dh1+ 75.Rg4 Dxg2+ 76.Rxf4."
      }
    ],
    "bank": {
      "themes": [
        "queenEndgame",
        "queenRookEndgame"
      ],
      "maxRating": 2100,
      "count": 6
    }
  },
  {
    "id": "P4C13",
    "part": 4,
    "num": 13,
    "title": "Con blancas: paso a la Española",
    "summary": [
      "3.Ab5 presiona el caballo que defiende e5: la presión dura toda la partida.",
      "Española Cerrada: Te1, c3, h3 y d4; luego Cbd2-f1-g3 como en la Italiana.",
      "Contra la Berlinesa, 4.O-O y 5.d4; o el tranquilo 4.d3."
    ],
    "pages": [
      {
        "text": "A partir de 1600, la Italiana se queda pequeña: es hora de la ESPAÑOLA (Ruy López), la apertura más rica de 1.e4 e5. La idea: 3.Ab5 ataca al caballo que defiende e5. No es una amenaza inmediata, pero la presión dura toda la partida.",
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "prompt": "Juega la Española",
          "accept": [
            "f1b5"
          ]
        }
      },
      {
        "text": "ESPAÑOLA CERRADA: tras 8…O-O, juega 9.h3 (para que el alfil no vaya a g4) y luego d4. Es la misma idea de la Italiana pero con más presión en el centro.",
        "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9",
          "prompt": "Prepara d4",
          "accept": [
            "h2h3",
            "a2a4",
            "d2d4"
          ]
        }
      },
      {
        "text": "Posición típica de la Chigorin: el caballo de b1 hace el viaje d2-f1-g3 y las blancas preparan el ataque en el flanco de rey. Las negras juegan en el flanco de dama con …c5 y …Cc6.",
        "fen": "r1bq1rk1/4bppp/p2p1n2/npp1p3/3PP3/2P2N1P/PPB2PP1/RNBQR1K1 b - - 0 11"
      },
      {
        "text": "Contra la BERLINESA (3…Cf6), la jugada principal es 4.O-O. Tras 4…Cxe4 5.d4 Cd6 6.Axc6 dxc6 7.dxe5 Cf5 8.Dxd8+ Rxd8 se llega al famoso final berlinés: tienes la mayoría sana en el flanco de rey; las negras, los dos alfiles. Si prefieres evitarlo, 4.d3.",
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "prompt": "Contra la Berlinesa",
          "accept": [
            "e1g1",
            "d2d3"
          ]
        }
      },
      {
        "text": "El final berlinés: tu plan es avanzar la mayoría (f4, g4, f5) y crear un peón pasado. El de las negras, activar los alfiles y bloquear.",
        "fen": "r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9"
      },
      {
        "text": "El ATAQUE MARSHALL (8…d5): las negras sacrifican un peón por el ataque. Es una línea muy teórica: si no la quieres, juega 8.h3 o 8.a4 antes de c3 (los «anti-Marshall»).",
        "fen": "r1bq1rk1/2p1bppp/p1n2n2/1p1pp3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 0 9"
      },
      {
        "text": "Si las negras juegan 3…a6, tienes la opción de la VARIANTE DEL CAMBIO, 4.Axc6: no ganas un peón, pero dejas al rival con peones doblados y llegas a finales con tu mayoría sana. Es una buena arma práctica.",
        "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
        "tryIt": {
          "kind": "move",
          "teach": true,
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
          "prompt": "Elige",
          "accept": [
            "b5a4",
            "b5c6"
          ]
        }
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        "prompt": "Española",
        "accept": [
          "f1b5"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9",
        "prompt": "Española Cerrada",
        "accept": [
          "h2h3",
          "a2a4",
          "d2d4"
        ]
      },
      {
        "kind": "move",
        "teach": true,
        "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        "prompt": "Contra la Berlinesa",
        "accept": [
          "e1g1",
          "d2d3"
        ]
      },
      {
        "kind": "choice",
        "fen": "r1bk1b1r/ppp2ppp/2p5/4Pn2/8/5N2/PPP2PPP/RNB2RK1 w - - 0 9",
        "question": "En el final berlinés, ¿cuál es el plan de las blancas?",
        "options": [
          "Avanzar la mayoría del flanco de rey para crear un peón pasado",
          "Atacar al rey negro",
          "Cambiar todos los peones"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "opening"
      ],
      "maxRating": 2000,
      "count": 6
    }
  },
  {
    "id": "P4C14",
    "part": 4,
    "num": 14,
    "title": "Del final de la apertura al plan",
    "summary": [
      "La estructura de peones decide el plan, no la apertura.",
      "Aprende 5 estructuras y tendrás plan en la mayoría de tus partidas.",
      "Cuando dudes: mejora tu peor pieza y pregunta qué quiere el rival."
    ],
    "pages": [
      {
        "text": "El momento más difícil de la partida es la jugada 12: la apertura se acaba y hay que inventar. El secreto: no pienses en la apertura, mira la ESTRUCTURA DE PEONES. Cada estructura tiene sus planes, y se repiten.\n\nRepaso de las cinco estructuras de tu repertorio:"
      },
      {
        "text": "1. FRANCESA DEL AVANCE: cadena d4-e5. Blancas: espacio en el flanco de rey, f4-f5 si pueden. Negras: atacar d4, juego en el flanco de dama.",
        "fen": "r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7"
      },
      {
        "text": "2. CARLSBAD: blancas, ataque de minorías (b4-b5). Negras, juego en el flanco de rey (…Ce4, …f5).",
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12"
      },
      {
        "text": "3. PEÓN AISLADO: el que lo tiene ataca; el otro bloquea y cambia.",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10"
      },
      {
        "text": "4. INDIA DE REY CERRADA: blancas, c5 en el flanco de dama. Negras, …f5 y ataque al rey.",
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9"
      },
      {
        "text": "5. ESPAÑOLA CERRADA: centro tenso; blancas maniobran Cbd2-f1-g3 y buscan el flanco de rey; negras, espacio en el flanco de dama (…c5, …Cc6, …Ab7).",
        "fen": "r1bq1rk1/4bppp/p2p1n2/npp1p3/3PP3/2P2N1P/PPB2PP1/RNBQR1K1 b - - 0 11"
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "fen": "r1b1kbnr/pp3ppp/1qn1p3/3pP3/2pP4/P1P2N2/1P3PPP/RNBQKB1R w KQkq - 0 7",
        "question": "Francesa del Avance. ¿Qué buscan las negras?",
        "options": [
          "Atacar d4 y jugar en el flanco de dama",
          "Enrocar largo y atacar con …g5",
          "Cambiar damas cuanto antes"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bqr1k1/pp2bppp/2p2nn1/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 11 12",
        "question": "Carlsbad. ¿Cuál es el plan de las blancas?",
        "options": [
          "Ataque de minorías con b4-b5",
          "Avanzar e4 inmediatamente",
          "Atacar al rey con g4-g5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 1 9",
        "question": "India de Rey cerrada. ¿Cuál es la ruptura de las negras?",
        "options": [
          "…f5",
          "…c5",
          "…b5"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "fen": "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 5 10",
        "question": "Peón aislado blanco. ¿Plan de las blancas?",
        "options": [
          "Atacar en el flanco de rey y preparar d5",
          "Cambiar todas las piezas",
          "Jugar b4-b5"
        ],
        "correct": 0
      }
    ],
    "bank": {
      "themes": [
        "quietMove",
        "opening"
      ],
      "maxRating": 2000,
      "count": 6
    }
  },
  {
    "id": "P4C15",
    "part": 4,
    "num": 15,
    "title": "Psicología y tiempo: rápidas, 15+10 y partidas largas",
    "summary": [
      "En 10 minutos gana quien comete menos errores graves: juega sólido y usa la rutina.",
      "Para mejorar de verdad, juega también partidas más lentas (15+10 o 30+0) y revísalas.",
      "Después de una derrota, para 5 minutos antes de la siguiente partida."
    ],
    "pages": [
      {
        "text": "Llegar a 2000 en partidas de 10 minutos exige técnica y también cabeza.\n\n1. EN RÁPIDAS gana quien comete menos errores graves. No busques jugadas geniales con 1 minuto en el reloj: busca jugadas seguras.\n2. PARA MEJORAR, juega también partidas más lentas (15+10 o 30+0). Ahí practicas el cálculo y los planes que luego te saldrán rápido."
      },
      {
        "text": "3. EL TILT: después de una derrota tonta, la tentación es jugar otra enseguida. Es la manera más rápida de perder ELO. Regla: tras una derrota, 5 minutos de pausa y revisa la partida.\n4. Juega a horas en las que estés fresco. Cansado, tu ELO real es 200 puntos menos."
      },
      {
        "text": "5. CONTRA RIVALES MÁS FUERTES no juegues con miedo: juega tu ajedrez. Contra rivales más flojos, no te relajes: los puntos que más duelen son los que se regalan."
      }
    ],
    "exercises": [
      {
        "kind": "choice",
        "question": "Acabas de perder una partida por un error grave. ¿Qué haces?",
        "options": [
          "Pausa de 5 minutos y reviso la partida",
          "Juego otra enseguida para recuperar",
          "Subo el ritmo a 3 minutos"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "¿Qué ritmo te ayuda más a mejorar el cálculo y los planes?",
        "options": [
          "Partidas más lentas, como 15+10 o 30+0",
          "Bala de 1 minuto",
          "Solo 10 minutos"
        ],
        "correct": 0
      },
      {
        "kind": "choice",
        "question": "Te quedan 40 segundos en una posición igualada y complicada. ¿Qué buscas?",
        "options": [
          "Jugadas seguras y sencillas",
          "La combinación más bonita",
          "Pensar 30 segundos en una jugada"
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
        "mateIn3"
      ],
      "maxRating": 2000,
      "count": 6
    }
  },
  {
    "id": "P4C16",
    "part": 4,
    "num": 16,
    "title": "Examen de la Parte 4",
    "summary": [
      "Evalúa con los cinco factores y saca el plan de la estructura.",
      "Profilaxis: pregunta siempre qué quiere el rival.",
      "Finales de torre, de alfil y de dama: actividad y peones pasados."
    ],
    "pages": [
      {
        "text": "Has terminado la Parte 4: ya piensas como un jugador de club fuerte. Evalúas posiciones, conoces las estructuras clave, sabes cuándo sacrificar la calidad y tienes la Española en tu repertorio.\n\nEl examen: ejercicios de nivel 2000 y una partida contra el entrenador a nivel 2000."
      }
    ],
    "exercises": [
      {
        "kind": "move",
        "fen": "1r5k/6p1/2p4p/8/Qp2P3/p6P/5PP1/6K1 b - - 0 29",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "b4b3"
        ],
        "explain": "La línea: 29…b3 30.Da7 Tb5 31.Dxa3 b2."
      },
      {
        "kind": "mate2",
        "fen": "8/3N2k1/N3p1p1/5pK1/R4P1P/6P1/4n3/8 b - - 1 45",
        "explain": "La línea: 45…Cg1 46.g4 Cf3#."
      },
      {
        "kind": "move",
        "fen": "r3k2r/pppb1ppp/1b3q2/4N3/6n1/2N5/PPP1BPPP/R1BQR1K1 b kq - 0 12",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "f6f2"
        ],
        "explain": "La línea: 12…Dxf2+ 13.Rh1 Dg1+ 14.Txg1 Cf2#."
      },
      {
        "kind": "mate2",
        "fen": "3r4/pr5R/b1ppkpp1/4p3/4Pq2/4N3/PPPQ4/1K1R4 w - - 0 25",
        "explain": "La línea: 25.Dd5+ cxd5 26.exd5#."
      },
      {
        "kind": "move",
        "fen": "8/7p/6p1/1p2pk2/2P4r/1P2KP2/3R3P/8 w - - 0 33",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "c4c5"
        ],
        "explain": "La línea: 33.c5 Tb4 34.Td3 Re6 35.c6."
      },
      {
        "kind": "move",
        "fen": "8/8/8/4k2p/6P1/6P1/6K1/8 b - - 0 52",
        "prompt": "Encuentra la mejor jugada",
        "accept": [
          "h5g4"
        ],
        "explain": "La línea: 52…hxg4 53.Rf2 Rd4 54.Re2 Re4."
      }
    ],
    "bank": {
      "themes": [
        "quietMove",
        "sacrifice",
        "rookEndgame",
        "defensiveMove",
        "kingsideAttack"
      ],
      "maxRating": 2100,
      "count": 6
    },
    "gameTest": {
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      "goal": "Gana la partida al entrenador (nivel 2000)",
      "maxMoves": 200,
      "elo": 2000,
      "win": true
    }
  }
]
