#!/usr/bin/env python3
"""Añade a public/puzzles.csv problemas de Lichess (CC0) de 1500 a 3000 de ELO, por temas,
para las Partes 4 a 7 del libro. Conserva los problemas que ya había.

Uso: zstd -dc lichess_db_puzzle.csv.zst | python3 prepare_puzzles_advanced.py - public/puzzles.csv
"""
import csv
import random
import sys

THEMES = [
    "fork", "pin", "skewer", "discoveredAttack", "doubleCheck", "capturingDefender", "deflection", "attraction",
    "intermezzo", "clearance", "interference", "xRayAttack", "sacrifice", "quietMove", "defensiveMove", "zugzwang",
    "trappedPiece", "kingsideAttack", "queensideAttack", "exposedKing", "attackingF2F7", "advancedPawn", "promotion",
    "underPromotion", "mateIn2", "mateIn3", "mateIn4", "mateIn5", "smotheredMate", "backRankMate", "hookMate",
    "pawnEndgame", "rookEndgame", "bishopEndgame", "knightEndgame", "queenEndgame", "queenRookEndgame",
    "opening", "masterVsMaster", "superGM", "equality", "long", "veryLong",
]
PER_THEME = 360
MIN_R, MAX_R = 1500, 3100


def main():
    src = sys.stdin if sys.argv[1] == "-" else open(sys.argv[1], newline="", encoding="utf-8")
    out_path = sys.argv[2]
    rng = random.Random(20261208)
    old = {}
    with open(out_path, encoding="utf-8") as f:
        for row in csv.reader(f):
            if row and row[0] != "id":
                old[row[0]] = row
    pools = {t: {} for t in THEMES}
    n = 0
    for row in csv.reader(src):
        if not row or row[0] == "PuzzleId":
            continue
        n += 1
        try:
            pid, fen, moves, rating, rd, pop, plays, themes = row[:8]
            rating, rd, pop, plays = int(rating), int(rd), int(pop), int(plays)
        except ValueError:
            continue
        if not (MIN_R <= rating <= MAX_R) or rd > 90 or pop < 80 or plays < 100 or pid in old:
            continue
        if len(moves.split()) > 14:
            continue
        t = themes.split()
        band = rating // 100
        for th in THEMES:
            if th in t:
                pools[th].setdefault(band, []).append([pid, fen, moves, str(rating), " ".join(t)])
    chosen = {}
    for th, bands in pools.items():
        per_band = max(1, PER_THEME // max(1, len(bands)))
        for b in sorted(bands):
            items = bands[b]
            rng.shuffle(items)
            for p in items[:per_band]:
                chosen[p[0]] = p
    rows = list(old.values()) + list(chosen.values())
    rows.sort(key=lambda r: int(r[3]))
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("id,fen,moves,rating,themes\n")
        for r in rows:
            f.write(",".join(r) + "\n")
    print(f"Leídos {n}; había {len(old)}; añadidos {len(chosen)}; total {len(rows)}")
    if len(chosen) < 3000:
        sys.exit("Muy pocos problemas nuevos: algo falló en la descarga")


if __name__ == "__main__":
    main()
