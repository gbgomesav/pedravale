#!/usr/bin/env python3
"""Monta assets/mundo.png (mapa-múndi do painel Mapa › Mundo) com o tileset de mapa-múndi do Ninja Adventure (CC0).

Uso: python3 -I tools/mundo.py "<pasta Ninja Adventure - Asset Pack>"
Ilhas 6×3 ladrilhos por região, sobre o mar; os ícones (casas, árvores, montanhas, ruínas) ficam na metade de cima
de cada ilha, porque o nome da região aparece por cima da metade de baixo (src/04c_aventuras.js, WORLD).
"""
import os
import sys

from PIL import Image

T = 16
W, H = 30, 18  # 480 × 288 px (5:3)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# canto superior esquerdo de cada amostra de ilha no tileset (índice = linha*30 + coluna)
BIOME = {'verde': 0, 'mata': 120, 'terra': 127, 'areia': 240, 'brasa': 360, 'brejo': 367, 'neve': 7}
# região: (bioma, coluna, linha) em ladrilhos; ícones: (índice, dx, dy) em ladrilhos a partir do canto da ilha
ISLES = {
    'vila':    ('verde', 1, 14, [(229, 1, 0), (230, 2, 0), (140, 4, 0)]),
    'campina': ('verde', 8, 14, [(410, 1, 0), (320, 2, 0), (412, 3, 0), (382, 4, 0)]),
    'mina':    ('terra', 1, 10, [(344, 1, 0), (315, 2, 0), (345, 4, 0)]),
    'bosque':  ('mata', 8, 10, [(350, 1, 0), (352, 2, 0), (351, 3, 0), (321, 4, 0)]),
    'pantano': ('brejo', 15, 10, [(470, 1, 0), (292, 2, 0), (472, 3, 0), (471, 4, 0)]),
    'ruinas':  ('neve', 15, 6, [(233, 1, 0), (143, 2, 0), (263, 4, 0)]),
    'deserto': ('areia', 22, 6, [(291, 1, 0), (260, 3, 0), (322, 4, 0)]),
    'vulcao':  ('brasa', 22, 2, [(316, 1, -1), (317, 2, -1), (318, 3, -1), (346, 1, 0), (347, 2, 0), (348, 3, 0), (440, 4, 0)]),
}
DECOR = [(518, 2, 3), (531, 5, 6), (530, 9, 2), (532, 13, 4), (530, 26, 15), (519, 20, 16), (531, 17, 2), (517, 11, 7), (532, 2, 8)]


def main():
    if len(sys.argv) < 2:
        sys.exit('uso: python3 -I tools/mundo.py "<pasta Ninja Adventure - Asset Pack>"')
    src = Image.open(os.path.join(sys.argv[1], 'Backgrounds', 'Tilesets', 'TilesetWorldMap.png')).convert('RGBA')
    cols = src.width // T

    def tile(i):
        x, y = (i % cols) * T, (i // cols) * T
        return src.crop((x, y, x + T, y + T))

    out = Image.new('RGBA', (W * T, H * T), (0, 0, 0, 255))
    sea = [487, 488, 489, 490, 491, 492, 493]
    for y in range(H):
        for x in range(W):
            out.alpha_composite(tile(sea[(x * 7 + y * 3) % len(sea)]), (x * T, y * T))
    for i, x, y in DECOR:
        out.alpha_composite(tile(i), (x * T, y * T))
    for reg, (bio, cx, cy, icons) in ISLES.items():
        b = BIOME[bio]
        w, h = 6, 3
        for r in range(h):
            for c in range(w):
                if r == 0:
                    i = b if c == 0 else b + 4 if c == w - 1 else b + 1 + (c - 1) % 3
                elif r == h - 1:
                    i = b + 90 if c == 0 else b + 94 if c == w - 1 else b + 91 + (c - 1) % 2  # sem a peça com caverna
                else:
                    i = b + 30 if c == 0 else b + 34 if c == w - 1 else [b + 31, b + 33, b + 31, b + 32][c % 4]  # interior da amostra
                out.alpha_composite(tile(i), ((cx + c) * T, (cy + r) * T))
        if bio == 'neve':  # ruínas: platô de pedra (o branco da neve vira cinza-areia)
            box = (cx * T, cy * T, (cx + w) * T, (cy + h) * T)
            reg_img = out.crop(box)
            px = reg_img.load()
            for yy in range(reg_img.height):
                for xx in range(reg_img.width):
                    r_, g_, b_, a_ = px[xx, yy]
                    if r_ > 200 and g_ > 200 and b_ > 200:
                        px[xx, yy] = (int(r_ * .78), int(g_ * .74), int(b_ * .68), a_)
            out.paste(reg_img, box)
        for i, dx, dy in icons:
            out.alpha_composite(tile(i), ((cx + dx) * T, (cy + dy) * T - 6))
    dst = os.path.join(ROOT, 'assets', 'mundo.png')
    out.convert('RGB').save(dst, optimize=True)
    # coordenadas para WORLD (centro da ilha em x; 70% da altura em y, onde fica o nome)
    for reg, (bio, cx, cy, _) in ISLES.items():
        print(f"{reg}: [{round((cx + 3) * T / (W * T) * 100)}, {round((cy + 3 * .7) * T / (H * T) * 100)}]")
    print('ok', dst, out.size)


if __name__ == '__main__':
    main()
