#!/usr/bin/env python3
"""Filtra la base pública de problemas de Lichess (CC0) para la etapa 1.

Uso: python3 prepare_puzzles.py lichess_db_puzzle.csv salida.csv
Lee el CSV ya descomprimido (o '-' para la entrada estándar).
Columnas de Lichess: PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags
Salida: id,fen,moves,rating,themes
"""
import csv
import random
import sys

BUCKETS = {
    "hangingPiece": 2600,
    "mateIn1": 1500,
    "mateIn2": 1500,
    "backRankMate": 900,
    "fork": 1500,
    "trappedPiece": 400,
    "capturingDefender": 400,
    "pin": 500,
    "skewer": 300,
    "discoveredAttack": 300,
    "general": 2000,
}


def main():
    src = sys.stdin if sys.argv[1] == "-" else open(sys.argv[1], newline="", encoding="utf-8")
    out_path = sys.argv[2]
    rng = random.Random(20261207)
    pools = {k: [] for k in BUCKETS}
    seen_count = 0
    reader = csv.reader(src)
    for row in reader:
        if not row or row[0] == "PuzzleId":
            continue
        seen_count += 1
        try:
            pid, fen, moves, rating, rd, pop, plays, themes = row[:8]
            rating, rd, pop, plays = int(rating), int(rd), int(pop), int(plays)
        except ValueError:
            continue
        if not (350 <= rating <= 1600) or rd > 90 or pop < 80 or plays < 200:
            continue
        mv = moves.split()
        if len(mv) > 8:
            continue
        t = themes.split()
        line = (pid, fen, moves, rating, " ".join(t))
        placed = False
        for k in BUCKETS:
            if k != "general" and k in t:
                pools[k].append(line)
                placed = True
                break
        if not placed and len(mv) <= 6:
            pools["general"].append(line)
    chosen = {}
    for k, cap in BUCKETS.items():
        pool = pools[k]
        # Reparto equilibrado por franjas de dificultad
        bands = {}
        for p in pool:
            bands.setdefault(p[3] // 100, []).append(p)
        per_band = max(1, cap // max(1, len(bands)))
        picked = []
        for b in sorted(bands):
            items = bands[b]
            rng.shuffle(items)
            picked.extend(items[:per_band])
        for p in picked[:cap]:
            chosen[p[0]] = p
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("id,fen,moves,rating,themes\n")
        for p in sorted(chosen.values(), key=lambda x: x[3]):
            f.write(",".join(str(x) for x in p) + "\n")
    print(f"Leídos {seen_count} problemas; guardados {len(chosen)} en {out_path}")
    for k in BUCKETS:
        print(f"  {k}: {len(pools[k])} candidatos")
    if len(chosen) < 3000:
        sys.exit("Muy pocos problemas: algo falló en la descarga")


if __name__ == "__main__":
    main()
