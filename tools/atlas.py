#!/usr/bin/env python3
"""Monta assets/atlas.png + assets/atlas.json.

Junta as folhas 16x16 da Kenney (CC0) e desenha, no mesmo estilo (paleta da
Kenney, contorno escuro de 1 px, sombreamento por linha), os sprites que os
pacotes não trazem: monstros, ícones de materiais, comidas, armaduras e nós de coleta.
"""
import json, math, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'src')
T = 16

# Paleta da Kenney (Tiny Town/Dungeon/Farm)
P = {
 'o': '#3f2631', 'n': '#262b44', 'r': '#763b36', 'b': '#bd6c4a', 'c': '#cf8254', 't': '#eaa56c',
 's': '#f7c282', 'S': '#fec99c', 'w': '#ffffff', 'R': '#e84537', 'p': '#ff706d', 'y': '#feae34',
 'Y': '#fee761', 'g': '#25956a', 'G': '#43e1b3', 'l': '#69ffd4', 'v': '#9b4ca3', 'V': '#d176d0',
 'B': '#0099db', 'L': '#75e3ff', 'k': '#52607c', 'm': '#5a6988', 'e': '#8b9bb4', 'E': '#c0cbdc',
 'W': '#e4edf9', 'h': '#479f4a', 'H': '#65a556', 'j': '#84c669', 'J': '#8bd87d', 'a': '#aab7cc',
 'O': '#e38628', 'x': '#c34b35', 'z': '#3e4e6e',
}
# rampas: cor base -> (clara, escura)
RAMP = {
 'b': ('c', 'r'), 'c': ('t', 'b'), 't': ('s', 'c'), 'r': ('b', 'o'), 'e': ('E', 'k'), 'E': ('W', 'e'),
 'k': ('e', 'n'), 'H': ('j', 'h'), 'j': ('J', 'H'), 'h': ('H', 'g'), 'G': ('l', 'g'), 'g': ('G', 'n'),
 'v': ('V', 'n'), 'V': ('w', 'v'), 'R': ('p', 'r'), 'p': ('S', 'R'), 'y': ('Y', 'O'), 'Y': ('w', 'y'),
 'B': ('L', 'z'), 'L': ('W', 'B'), 'W': ('w', 'E'), 'S': ('w', 's'), 's': ('S', 't'), 'O': ('y', 'x'),
 'm': ('e', 'z'), 'n': ('k', 'o'), 'w': ('w', 'E'), 'l': ('w', 'G'), 'x': ('R', 'r'), 'z': ('m', 'n'),
 'a': ('W', 'e'), 'J': ('w', 'j'),
}

class Spr:
    def __init__(s, w=T, h=T):
        s.w, s.h = w, h
        s.px = [[None] * w for _ in range(h)]
        s.nooutline = set()
    def put(s, x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < s.w and 0 <= y < s.h and c:
            s.px[y][x] = c
    def ell(s, cx, cy, rx, ry, c, shade=True, half=None):
        for y in range(s.h):
            for x in range(s.w):
                dx, dy = (x + .5 - cx) / rx, (y + .5 - cy) / ry
                if dx * dx + dy * dy <= 1.0:
                    if half == 'top' and y + .5 > cy: continue
                    if half == 'bot' and y + .5 < cy: continue
                    col = c
                    if shade and c in RAMP:
                        if dy < -.45: col = RAMP[c][0]
                        elif dy > .55: col = RAMP[c][1]
                    s.put(x, y, col)
    def rect(s, x0, y0, x1, y1, c, shade=True):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                col = c
                if shade and c in RAMP and y1 - y0 >= 2:
                    if y == y0: col = RAMP[c][0]
                    elif y == y1: col = RAMP[c][1]
                s.put(x, y, col)
    def line(s, x0, y0, x1, y1, c):
        n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
        for i in range(n):
            t = i / max(1, n - 1)
            s.put(round(x0 + (x1 - x0) * t), round(y0 + (y1 - y0) * t), c)
    def pts(s, c, *xy):
        for i in range(0, len(xy), 2): s.put(xy[i], xy[i + 1], c)
    def grid(s, rows, mp=None):
        for y, row in enumerate(rows):
            for x, ch in enumerate(row):
                if ch != '.': s.put(x, y, (mp or {}).get(ch, ch))
    def outline(s, col='o'):
        add = []
        for y in range(s.h):
            for x in range(s.w):
                if s.px[y][x] is None:
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        xx, yy = x + dx, y + dy
                        if 0 <= xx < s.w and 0 <= yy < s.h and s.px[yy][xx] is not None and s.px[yy][xx] != col:
                            add.append((x, y)); break
        for x, y in add: s.px[y][x] = col
        return s
    def img(s):
        im = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0))
        for y in range(s.h):
            for x in range(s.w):
                c = s.px[y][x]
                if c:
                    h = P.get(c, c)
                    im.putpixel((x, y), tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,))
        return im

# ---------------- monstros (virados para a direita) ----------------
def javali():
    s = Spr()
    s.ell(7, 9.6, 5.2, 3.3, 'b')
    s.ell(6.5, 7.2, 4.2, 1.5, 'r', shade=False)
    s.ell(11.8, 9.4, 2.7, 2.5, 'b')
    s.rect(13, 9, 14, 10, 'p', shade=False)
    s.pts('o', 12, 8)
    s.pts('w', 13, 11, 14, 11, 14, 12)
    s.pts('r', 10, 6, 11, 6)
    for x in (3, 6, 9, 11): s.rect(x, 12, x, 14, 'r', shade=False)
    s.pts('r', 1, 8, 1, 9)
    return s.outline()

def lobo():
    s = Spr()
    s.ell(7, 9.4, 4.8, 2.6, 'e')
    s.ell(7, 10.6, 3.5, 1.2, 'E', shade=False)
    s.ell(12, 7.6, 2.4, 2.2, 'e')
    s.rect(13, 8, 15, 9, 'E', shade=False)
    s.pts('o', 15, 8)
    s.pts('k', 11, 4, 11, 5, 13, 4, 13, 5, 12, 5)
    s.pts('Y', 13, 7)
    s.line(2, 9, 0, 6, 'e'); s.pts('E', 0, 5)
    for x in (4, 6, 9, 11): s.rect(x, 11, x, 14, 'k', shade=False)
    return s.outline()

def vespa():
    s = Spr()
    s.ell(8, 4.6, 3.2, 1.6, 'L', shade=False); s.ell(10.5, 5.2, 2.0, 1.3, 'W', shade=False)
    s.ell(6, 9.4, 3.4, 2.4, 'y')
    for x in (4, 7): s.rect(x, 8, x, 11, 'n', shade=False)
    s.ell(10.2, 8.6, 1.8, 1.7, 'n', shade=False)
    s.ell(12.8, 8, 1.6, 1.6, 'y')
    s.pts('o', 13, 7)
    s.pts('k', 2, 10, 1, 10)
    s.pts('k', 9, 11, 9, 12, 11, 11, 11, 12)
    return s.outline()

def ninho():
    s = Spr()
    s.ell(8, 8.8, 5.6, 6.0, 't')
    for y in (5, 8, 11): s.rect(4, y, 12, y, 'c', shade=False)
    s.ell(8, 9.8, 1.7, 1.6, 'n', shade=False)
    s.pts('y', 4, 3, 12, 5); s.pts('n', 3, 3, 13, 5)
    return s.outline()

def cogumelo():
    s = Spr()
    s.rect(5, 8, 10, 14, 'S')
    s.ell(8, 7.2, 6.6, 4.8, 'v', half='top')
    s.rect(2, 7, 13, 7, 'n', shade=False)
    s.pts('w', 5, 4, 6, 4, 10, 3, 11, 5, 8, 5, 3, 6)
    s.pts('o', 6, 10, 9, 10)
    s.pts('r', 7, 12, 8, 12)
    return s.outline()

def toco():
    s = Spr()
    s.rect(3, 7, 12, 14, 'b')
    s.ell(7.5, 6.6, 5, 1.6, 't', shade=False)
    s.ell(7.5, 6.6, 2.6, .8, 'c', shade=False)
    s.ell(12.5, 4, 2.6, 2.3, 'H')
    s.pts('Y', 5, 9, 10, 9)
    s.rect(6, 11, 9, 11, 'n', shade=False)
    s.pts('r', 2, 14, 13, 14, 1, 13)
    s.pts('r', 4, 8, 4, 12, 11, 8)
    return s.outline()

def duende():
    s = Spr()
    s.rect(5, 9, 10, 12, 'r')
    s.ell(8, 6.2, 3.4, 2.8, 'H')
    s.pts('H', 3, 5, 4, 5, 4, 6, 12, 5, 11, 5, 11, 6, 2, 4, 13, 4)
    s.pts('Y', 6, 6, 9, 6); s.pts('o', 7, 8, 8, 8)
    s.ell(12, 11, 2.2, 2.2, 't')
    s.pts('y', 12, 11)
    s.rect(6, 13, 6, 14, 'n', shade=False); s.rect(9, 13, 9, 14, 'n', shade=False)
    return s.outline()

def golem():
    s = Spr()
    s.rect(3, 5, 12, 12, 'e')
    s.rect(6, 1, 9, 4, 'e')
    s.pts('L', 7, 2, 8, 2)
    s.rect(1, 6, 2, 11, 'k', shade=False); s.rect(13, 6, 14, 11, 'k', shade=False)
    s.rect(4, 13, 6, 14, 'k', shade=False); s.rect(9, 13, 11, 14, 'k', shade=False)
    s.pts('H', 3, 5, 4, 5, 11, 5, 12, 5, 5, 6)
    s.line(7, 7, 9, 10, 'k')
    s.pts('L', 7, 8)
    return s.outline()

def sapo():
    s = Spr()
    s.ell(8, 10.4, 5.4, 3.6, 'H')
    s.ell(8, 11.8, 3.2, 1.8, 'J', shade=False)
    s.ell(5, 6.8, 1.8, 1.8, 'H'); s.ell(11, 6.8, 1.8, 1.8, 'H')
    s.pts('w', 5, 6, 11, 6); s.pts('o', 5, 7, 11, 7)
    s.rect(5, 9, 11, 9, 'g', shade=False)
    s.pts('h', 2, 13, 3, 13, 13, 13, 12, 13)
    return s.outline()

def croc():
    s = Spr()
    s.ell(6.5, 10.4, 6.2, 2.4, 'h')
    s.rect(10, 9, 15, 11, 'h')
    s.pts('w', 11, 11, 13, 11, 15, 11, 12, 9, 14, 9)
    s.pts('Y', 10, 8); s.pts('o', 10, 7)
    for x in (2, 4, 6, 8): s.pts('g', x, 8)
    s.rect(3, 13, 3, 14, 'g', shade=False); s.rect(8, 13, 8, 14, 'g', shade=False)
    return s.outline()

def wisp():
    s = Spr()
    s.ell(8, 9.5, 3.8, 4.2, 'L')
    s.ell(8, 10.5, 2.2, 2.4, 'W', shade=False)
    s.pts('L', 8, 4, 7, 3, 9, 5, 6, 5, 10, 4)
    s.pts('n', 7, 9, 9, 9)
    return s.outline('n')

def esqueleto(extra=None):
    s = Spr()
    s.rect(6, 8, 10, 11, 'E')
    for y in (8, 10): s.rect(6, y, 10, y, 'e', shade=False)
    s.rect(8, 8, 8, 11, 'W', shade=False)
    s.ell(8, 4.4, 3, 2.8, 'W')
    s.rect(6, 6, 10, 7, 'E', shade=False)
    s.pts('n', 7, 4, 9, 4); s.pts('e', 7, 7, 9, 7)
    s.rect(4, 8, 4, 11, 'E', shade=False); s.rect(12, 8, 12, 11, 'E', shade=False)
    s.rect(6, 12, 10, 12, 'E', shade=False)
    s.rect(6, 13, 6, 14, 'E', shade=False); s.rect(10, 13, 10, 14, 'E', shade=False)
    if extra == 'escudo':
        s.ell(12.5, 10, 2.6, 3.2, 'e'); s.pts('y', 12, 10); s.pts('k', 11, 7, 14, 7)
        s.line(3, 6, 3, 11, 'k'); s.pts('E', 3, 5)
    if extra == 'arco':
        for y in range(4, 14):
            x = 13 + round(1.6 * math.sin((y - 4) / 9 * math.pi))
            s.put(x, y, 'b')
        s.line(13, 4, 13, 13, 'W')
    return s.outline()

def presa():
    # presa curva cor de marfim (javali e lobo juntos, ajuste 10/12/2026)
    s = Spr(); s.grid([
        '................',
        '................',
        '................',
        '...SSS..........',
        '..SWWWS.........',
        '..SWWWWS........',
        '...SWWWWS.......',
        '....SWWWWS......',
        '.....sWWWWS.....',
        '......sWWWS.....',
        '.......sWWWs....',
        '........sWWs....',
        '.........sWs....',
        '..........ss....',
        '...........s....',
        '................',
    ]); return s.outline()
def coroa():
    s = Spr()
    s.rect(3, 9, 12, 12, 'y')
    s.pts('y', 3, 8, 3, 7, 6, 8, 6, 7, 6, 6, 9, 8, 9, 7, 9, 6, 12, 8, 12, 7)
    s.pts('R', 6, 10); s.pts('B', 9, 10); s.pts('G', 4, 11, 11, 11)
    return s.outline()

# ---------------- ícones ----------------
def lingote(m):
    s = Spr(); s.rect(3, 8, 12, 11, m); s.rect(4, 6, 11, 7, RAMP[m][0], shade=False)
    s.pts('w', 5, 6, 6, 6); return s.outline()
def tabua(c='b'):
    s = Spr(); s.rect(2, 4, 13, 7, c); s.rect(3, 9, 14, 12, c)
    s.pts(RAMP[c][1], 5, 5, 9, 6, 11, 5, 6, 10, 10, 11, 12, 10); return s.outline()
def tecido(c):
    s = Spr(); s.ell(8, 8, 5.6, 4.2, c); s.ell(12.2, 8, 1.6, 4, RAMP[c][0], shade=False)
    s.pts(RAMP[c][1], 12, 8, 12, 7); s.line(3, 6, 10, 6, RAMP[c][0]); return s.outline()
def couro(c):
    s = Spr(); s.rect(3, 4, 12, 12, c)
    s.pts(None, 3, 4); s.px[4][3] = None; s.px[4][12] = None; s.px[12][3] = None; s.px[12][12] = None
    s.pts(RAMP[c][1], 2, 6, 13, 9, 7, 3, 8, 13); s.pts(RAMP[c][0], 5, 6, 9, 8); return s.outline()
def carne():
    s = Spr(); s.ell(7, 8.5, 5, 3.8, 'p'); s.ell(7, 8.5, 2.6, 1.8, 'R', shade=False)
    s.rect(11, 7, 14, 9, 'W'); s.pts('w', 14, 6, 14, 10); return s.outline()
def peixe(c='B'):
    s = Spr(); s.ell(7, 8.5, 5.2, 2.8, c); s.ell(7, 9.6, 3.4, 1, RAMP[c][0], shade=False)
    s.pts(c, 12, 7, 13, 6, 14, 5, 12, 10, 13, 11, 14, 12, 13, 8, 13, 9)
    s.pts('o', 4, 7); s.pts('w', 3, 7); return s.outline()
def minerio(g):
    s = Spr(); s.ell(8, 9, 5.4, 4.2, 'e')
    s.pts(g, 6, 8, 7, 8, 9, 10, 10, 9, 5, 10); s.pts(RAMP.get(g, ('w', 'w'))[0], 6, 7, 10, 8); return s.outline()
def erva(c='H', flor=None):
    s = Spr()
    for x, h in ((5, 6), (8, 4), (11, 6)): s.line(x, 14, x, h, 'h')
    s.ell(5, 6, 1.6, 2.2, c); s.ell(8, 4, 1.8, 2.4, c); s.ell(11, 6, 1.6, 2.2, c)
    if flor: s.pts(flor, 5, 5, 8, 3, 11, 5)
    s.rect(4, 12, 12, 12, 'b', shade=False); return s.outline()
def algodao_planta():
    s = Spr()
    s.line(8, 14, 8, 6, 'h'); s.line(8, 10, 4, 7, 'h'); s.line(8, 9, 12, 6, 'h')
    for cx, cy in ((4, 6), (12, 5), (8, 5)): s.ell(cx, cy, 2.1, 1.9, 'W')
    s.ell(6, 12, 2, 1, 'H', shade=False); s.ell(10, 12, 2, 1, 'H', shade=False); return s.outline()
def algodao():
    s = Spr()
    for cx, cy in ((5, 9), (11, 9), (8, 6), (8, 10)): s.ell(cx, cy, 2.7, 2.4, 'W')
    s.pts('b', 8, 13, 7, 13, 9, 13); return s.outline()
def linho_planta():
    s = Spr()
    for x, h in ((4, 5), (7, 3), (10, 4), (12, 6)):
        s.line(x, 14, x, h, 'H'); s.pts('B', x, h - 1); s.pts('L', x - 1, h - 1, x + 1, h - 1)
    return s.outline()
def junco():
    s = Spr()
    for x, h in ((4, 4), (6, 2), (9, 3), (11, 5)):
        s.line(x, 14, x, h + 2, 'h'); s.rect(x, h, x, h + 2, 'r', shade=False)
    return s.outline()
def pimenta_planta():
    s = Spr(); s.ell(8, 8, 5, 4.2, 'H')
    s.pts('R', 5, 7, 6, 8, 10, 6, 11, 7, 8, 10, 9, 11); s.line(8, 14, 8, 11, 'h'); return s.outline()
def flor_lunar():
    s = Spr(); s.line(8, 14, 8, 8, 'h'); s.ell(6, 12, 2, 1, 'H', shade=False)
    for dx, dy in ((0, -3), (-3, 0), (3, 0), (0, 3), (-2, -2), (2, -2), (-2, 2), (2, 2)):
        s.put(8 + dx, 6 + dy, 'L')
    s.ell(8, 6, 1.8, 1.8, 'W', shade=False); s.pts('Y', 8, 6); return s.outline('n')
def raiz_planta():
    s = Spr(); s.ell(8, 6, 4.4, 3.2, 'H'); s.rect(7, 9, 9, 12, 'O'); s.pts('O', 8, 13); return s.outline()
def tigela(sopa):
    s = Spr(); s.ell(8, 9, 6, 4.6, 'b', half='bot'); s.rect(2, 9, 13, 9, sopa, shade=False)
    s.rect(3, 8, 12, 8, sopa, shade=False); s.pts('E', 5, 5, 6, 4, 9, 4, 10, 3); return s.outline()
def pao():
    s = Spr(); s.ell(8, 9, 6, 3.8, 't'); s.pts('c', 5, 7, 6, 8, 8, 7, 9, 8, 11, 7, 12, 8); return s.outline()
def torta(f='R'):
    s = Spr(); s.ell(8, 9.5, 6.2, 3.8, 't'); s.ell(8, 8.6, 4.4, 2, f, shade=False)
    s.pts('s', 5, 8, 8, 7, 11, 8); return s.outline()
def espeto():
    s = Spr(); s.line(2, 14, 14, 2, 'c')
    for cx, cy, c in ((5, 11, 'r'), (8, 8, 'b'), (11, 5, 'r')): s.ell(cx, cy, 1.8, 1.8, c)
    s.pts('H', 6, 9, 9, 6); return s.outline()
def xicara(liq):
    s = Spr(); s.rect(4, 7, 10, 12, 'W'); s.rect(5, 7, 9, 7, liq, shade=False)
    s.pts('W', 11, 8, 12, 9, 12, 10, 11, 11); s.pts('E', 6, 4, 7, 3, 8, 4); return s.outline()
def omelete():
    s = Spr(); s.ell(8, 9.5, 6.4, 3.4, 'Y'); s.ell(7, 9, 2, 1.2, 'y', shade=False); s.pts('H', 10, 9, 11, 10); return s.outline()
def banquete():
    s = Spr(); s.ell(8, 11, 7, 3, 'E'); s.ell(6, 9, 3, 2.2, 'b'); s.ell(10, 8.5, 2.6, 2.4, 'R'); s.pts('H', 11, 6, 12, 7); s.pts('Y', 4, 8); return s.outline()
def elmo(m):
    s = Spr(); s.ell(8, 8, 5.4, 5, m, half='top'); s.rect(2, 8, 13, 9, RAMP[m][1], shade=False)
    s.rect(7, 4, 8, 11, RAMP[m][0], shade=False); s.rect(3, 10, 5, 12, m, shade=False); s.rect(10, 10, 12, 12, m, shade=False); return s.outline()
def chapeu(c):
    s = Spr(); s.ell(8, 12, 7, 2, c); s.pts(c, 8, 2, 8, 3, 7, 4, 8, 4, 9, 4)
    s.ell(8, 8, 3.4, 4.4, c, half='bot'); s.rect(6, 5, 10, 8, c); s.rect(5, 10, 11, 10, 'y', shade=False); return s.outline()
def capuz(c):
    s = Spr(); s.ell(8, 9, 5.6, 6, c); s.ell(8, 10.5, 3, 3.4, 'n', shade=False); s.pts(RAMP[c][0], 6, 4, 7, 3); return s.outline()
def peitoral(m):
    s = Spr(); s.rect(3, 4, 12, 13, m); s.rect(1, 4, 2, 7, RAMP[m][1], shade=False); s.rect(13, 4, 14, 7, RAMP[m][1], shade=False)
    s.rect(6, 3, 9, 4, None if False else 'o', shade=False); s.px[3][6] = None; s.px[3][9] = None
    s.line(8, 6, 8, 12, RAMP[m][0]); s.rect(3, 10, 12, 10, RAMP[m][1], shade=False); return s.outline()
def tunica(c):
    s = Spr(); s.rect(4, 3, 11, 9, c); s.rect(3, 10, 12, 13, c); s.rect(1, 4, 3, 6, c, shade=False); s.rect(12, 4, 14, 6, c, shade=False)
    s.rect(4, 9, 11, 9, 'y', shade=False); s.pts('o', 7, 3, 8, 3, 8, 4); return s.outline()
def botas(m):
    s = Spr(); s.rect(2, 4, 5, 12, m); s.rect(2, 12, 7, 13, RAMP[m][1], shade=False)
    s.rect(9, 4, 12, 12, m); s.rect(9, 12, 14, 13, RAMP[m][1], shade=False); s.rect(2, 4, 5, 4, RAMP[m][0], shade=False); return s.outline()
def anel(g):
    s = Spr()
    for a in range(24):
        t = a / 24 * 2 * math.pi; s.put(8 + 3.6 * math.cos(t), 9.5 + 3.4 * math.sin(t), 'y')
    s.ell(8, 5, 1.9, 1.7, g); return s.outline()
def amuleto(g):
    s = Spr(); s.line(3, 2, 8, 8, 'E'); s.line(13, 2, 8, 8, 'E'); s.ell(8, 10.5, 2.8, 3, 'y'); s.ell(8, 10.5, 1.6, 1.8, g, shade=False); return s.outline()
def vara():
    s = Spr(); s.line(2, 14, 12, 2, 'b'); s.line(12, 2, 14, 9, 'E'); s.pts('R', 14, 10); s.pts('k', 4, 12, 5, 11); return s.outline()
def fogueira():
    s = Spr(); s.line(3, 13, 12, 10, 'b'); s.line(3, 10, 12, 13, 'r')
    s.ell(8, 8, 3, 4, 'y'); s.ell(8, 9, 1.6, 2.2, 'Y', shade=False); s.pts('R', 6, 5, 10, 6); return s.outline()
def pedra_guia():
    s = Spr(); s.rect(5, 2, 10, 14, 'e'); s.rect(3, 13, 12, 14, 'k', shade=False)
    s.pts('L', 7, 5, 8, 5, 8, 6, 7, 7, 8, 8, 7, 9, 7, 10, 8, 10); return s.outline()
def no_minerio(g):
    s = Spr(); s.ell(8, 10.2, 6.6, 4.6, 'e'); s.ell(5, 9, 2.4, 2, 'E', shade=False)
    s.pts(g, 6, 10, 7, 10, 10, 8, 11, 9, 9, 12, 4, 11); s.pts(RAMP.get(g, ('w', 'w'))[0], 6, 9, 10, 7); return s.outline()
def ondas():
    s = Spr()
    for a in range(20):
        t = a / 20 * 2 * math.pi; s.put(8 + 5 * math.cos(t), 8 + 2.6 * math.sin(t), 'W')
    for a in range(12):
        t = a / 12 * 2 * math.pi; s.put(8 + 2.2 * math.cos(t), 8 + 1.2 * math.sin(t), 'w')
    return s
def jarra(c):
    s = Spr(); s.rect(4, 5, 11, 13, c); s.rect(5, 3, 10, 4, 'b', shade=False); s.rect(5, 8, 10, 10, 'W', shade=False); return s.outline()
def saco(c='S'):
    s = Spr(); s.ell(8, 9.5, 5, 4.4, c); s.rect(6, 4, 9, 5, c, shade=False); s.pts('b', 6, 5, 7, 5, 8, 5, 9, 5); return s.outline()
def osso_po():
    s = Spr(); s.ell(8, 10, 5, 3, 'W'); s.pts('E', 6, 9, 9, 11, 10, 9); return s.outline()
def asa():
    s = Spr(); s.ell(8, 8, 6, 4, 'k', half='top'); s.pts('n', 4, 8, 6, 9, 8, 8, 10, 9, 12, 8); return s.outline()
def frasco(c):
    s = Spr(); s.ell(8, 10, 4, 4, c); s.rect(7, 3, 8, 6, 'E', shade=False); s.rect(6, 2, 9, 2, 'b', shade=False); s.pts('w', 6, 8); return s.outline()
def olho():
    s = Spr(); s.ell(8, 8, 5, 4, 'W'); s.ell(8, 8, 2.4, 2.4, 'G', shade=False); s.ell(8, 8, 1, 1, 'n', shade=False); return s.outline()
def gema(c):
    s = Spr(); s.ell(8, 8.5, 4.4, 5, c); s.pts('w', 6, 6, 7, 5); return s.outline()
# materiais do Deserto e da Cratera (ajuste 10/12/2026, fase B)
def obsidiana():
    s = Spr()
    for y in range(3, 14):  # lasca pontuda de vidro escuro
        w = int((y - 3) * .42)
        for x in range(8 - w, 9 + w): s.put(x, y, 'n')
    s.line(8, 4, 6, 12, 'k'); s.pts('V', 7, 6, 6, 9); s.pts('w', 8, 5); return s.outline()
def brasa():
    s = Spr(); s.ell(8, 9.5, 4.8, 3.8, 'x'); s.ell(8, 9, 2.8, 2.2, 'O', shade=False); s.ell(8, 8.6, 1.3, 1, 'Y', shade=False)
    s.pts('r', 5, 11, 11, 12); return s.outline()
def olho_ciclope():
    s = Spr(); s.ell(8, 8, 6, 4.6, 'W'); s.ell(8, 8, 2.9, 2.9, 'R', shade=False); s.ell(8, 8, 1.3, 1.3, 'n', shade=False); s.pts('w', 7, 7); return s.outline()
def coracao(c='x'):
    s = Spr(); s.ell(5.6, 6.6, 2.8, 2.6, c); s.ell(10.4, 6.6, 2.8, 2.6, c)
    for y in range(7, 14):
        w = max(0, int((13.5 - y) * .85))
        for x in range(8 - w, 8 + w): s.put(x, y, c)
    s.pts('Y', 6, 6, 9, 8); s.pts('w', 5, 6); return s.outline()
def faca():
    s = Spr(); s.line(3, 13, 6, 10, 'r'); s.line(6, 10, 13, 3, 'E'); s.line(7, 10, 13, 4, 'e'); return s.outline()
def seda():
    return tecido('W')

CUSTOM = {}
def add(name, spr):
    CUSTOM[name] = spr if isinstance(spr, Image.Image) else spr.img()

for n, f in [('javali', javali), ('lobo', lobo), ('vespa', vespa), ('ninho', ninho), ('cogumelo', cogumelo),
             ('toco', toco), ('duende', duende), ('golem', golem), ('sapo', sapo), ('croc', croc), ('wisp', wisp),
             ('coroa', coroa)]:
    add(n, f())
add('esqueleto', esqueleto()); add('esq_escudo', esqueleto('escudo')); add('esq_arco', esqueleto('arco'))
for m, k in (('cobre', 'O'), ('ferro', 'E'), ('prata', 'W'), ('runico', 'G'), ('ouro', 'y')):
    add('lingote_' + m, lingote(k))
add('tabua', tabua('b')); add('tabua_carvalho', tabua('r')); add('tabua_antiga', tabua('v'))
add('tecido_algodao', tecido('W')); add('tecido_linho', tecido('L')); add('tecido_seda', tecido('E')); add('tecido_sombrio', tecido('v'))
add('couro', couro('c')); add('couro_lobo', couro('e')); add('couro_escama', couro('h')); add('couro_cru', couro('t'))
add('carne', carne()); add('peixe', peixe('B')); add('peixe_bagre', peixe('m')); add('peixe_cego', peixe('E'))
for n, g in (('pedra', 'k'), ('cobre', 'O'), ('ferro', 'W'), ('prata', 'w'), ('cristal', 'L'), ('runico', 'G')):
    add('min_' + n, minerio(g)); add('no_' + n, no_minerio(g))
add('erva_doce', erva('H', 'Y')); add('algodao_planta', algodao_planta()); add('algodao', algodao())
add('linho_planta', linho_planta()); add('linho', erva('j', 'L')); add('junco', junco()); add('pimenta_planta', pimenta_planta())
add('pimenta', gema('R')); add('flor_lunar', flor_lunar()); add('raiz_planta', raiz_planta()); add('raiz', gema('O'))
for n, c in (('sopa_cogumelo', 'c'), ('ensopado', 'x'), ('caldo', 'S'), ('mingau', 'L'), ('sopa_pantano', 'h'), ('gororoba', 'k')):
    add(n, tigela(c))
add('pao', pao()); add('torta', torta('R')); add('espeto', espeto()); add('peixe_assado', peixe('O'))
add('cha', xicara('O')); add('infusao', xicara('L')); add('suco', xicara('R')); add('omelete', omelete()); add('banquete', banquete())
for n, m in (('cobre', 'O'), ('ferro', 'E'), ('prata', 'W'), ('runico', 'G'), ('lendario', 'y')):
    add('elmo_' + n, elmo(m)); add('peito_' + n, peitoral(m)); add('botas_' + n, botas(m))
for n, c in (('couro', 'c'), ('lobo', 'e'), ('escama', 'h'), ('sombra', 'n')):
    add('capuz_' + n, capuz(c)); add('peito_' + n, peitoral(c)); add('botas_' + n, botas(c))
for n, c in (('algodao', 'W'), ('linho', 'L'), ('seda', 'V'), ('sombrio', 'v')):
    add('chapeu_' + n, chapeu(c)); add('tunica_' + n, tunica(c)); add('botas_' + n, botas(c))
for n, g in (('verde', 'G'), ('azul', 'L'), ('rubi', 'R'), ('roxo', 'V'), ('ouro', 'Y')):
    add('anel_' + n, anel(g)); add('amuleto_' + n, amuleto(g))
add('vara', vara()); add('faca', faca()); add('fogueira', fogueira()); add('pedra_guia', pedra_guia()); add('ondas', ondas())
add('mel', jarra('y')); add('sal', saco('W')); add('farinha', saco('S')); add('po_osso', osso_po()); add('presa', presa()); add('asa', asa())
add('ectoplasma', frasco('l')); add('essencia_sombria', frasco('v')); add('veneno', frasco('H')); add('olho_bruxa', olho())
add('cristal_lodo', gema('L')); add('nucleo', gema('e')); add('escama', gema('h')); add('cera', gema('Y')); add('seiva', gema('O'))
add('ferrao', gema('k')); add('gel', gema('G')); add('esporo', gema('V')); add('teia', algodao()); add('perna_sapo', carne())
add('filacterio', gema('v')); add('coracao_golem', gema('l')); add('glandula', gema('H')); add('essencia_antiga', gema('Y'))
add('min_ouro', minerio('y')); add('obsidiana', obsidiana()); add('brasa', brasa()); add('olho_ciclope', olho_ciclope()); add('coracao_brasa', coracao('x'))

# recoloridos a partir de sprites da Kenney
def recolor(im, mp):
    im = im.copy(); px = im.load()
    src = {tuple(int(k[i:i + 2], 16) for i in (1, 3, 5)): tuple(int(v[i:i + 2], 16) for i in (1, 3, 5)) for k, v in mp.items()}
    for y in range(im.height):
        for x in range(im.width):
            p = px[x, y]
            if p[3] and p[:3] in src: px[x, y] = src[p[:3]] + (255,)
    return im

NA = os.path.join(ROOT, 'assets', 'na')
sheets = [('T', 'town.png'), ('D', 'dungeon.png'), ('F', 'farm.png'), ('B', 'battle.png'), ('U', 'ui.png')]
# tilesets do Ninja Adventure (pixel-boy, CC0)
sheets += [(k, os.path.join(NA, 'tiles', k + '.png')) for k in ('NF', 'NN', 'NW', 'NL', 'NH', 'ND', 'NR')]
# cenários da versão de dez/2026 (tools/na_extra.py): deserto, vulcão, templo, vila abandonada, relevo detalhado, elementos
sheets += [(k, os.path.join(NA, 'tiles', k + '.png')) for k in ('NS', 'NV', 'NT', 'NA', 'NX', 'NE') if os.path.exists(os.path.join(NA, 'tiles', k + '.png'))]
tiles, offsets = [], {}
for key, fn in sheets:
    im = Image.open(os.path.join(SRC, fn)).convert('RGBA')
    cols, rows = im.width // T, im.height // T
    offsets[key] = len(tiles)
    for r in range(rows):
        for c in range(cols):
            tiles.append(im.crop((c * T, r * T, c * T + T, r * T + T)))

def frame(key, i): return tiles[offsets[key] + i]
add('gosma_cristal', recolor(frame('D', 108), {'#69ffd4': '#e4edf9', '#43e1b3': '#75e3ff', '#25956a': '#0099db'}))
add('gosma_rei', recolor(frame('D', 108), {'#69ffd4': '#fee761', '#43e1b3': '#65a556', '#25956a': '#479f4a'}))
add('bruxa', recolor(frame('D', 111), {'#763b36': '#25956a', '#bd6c4a': '#43e1b3', '#cf8254': '#69ffd4'}))
add('lich', recolor(frame('D', 111), {'#763b36': '#262b44', '#bd6c4a': '#9b4ca3', '#cf8254': '#d176d0'}))
add('aranha_mae', recolor(frame('D', 122), {'#bd6c4a': '#9b4ca3', '#eaa56c': '#d176d0', '#763b36': '#262b44'}))
add('espectro', recolor(frame('D', 121), {'#c0cbdc': '#75e3ff', '#8b9bb4': '#0099db'}))
add('golem_antigo', recolor(CUSTOM['golem'], {'#8b9bb4': '#aab7cc', '#75e3ff': '#feae34', '#69ffd4': '#fee761'}))
add('lobo_alfa', recolor(CUSTOM['lobo'], {'#8b9bb4': '#5a6988', '#c0cbdc': '#8b9bb4', '#e4edf9': '#c0cbdc'}))
add('gosma_grande', recolor(frame('D', 108), {'#69ffd4': '#8bd87d', '#43e1b3': '#65a556', '#25956a': '#479f4a'}))

# ícones de itens do Ninja Adventure
for f in sorted(os.listdir(os.path.join(NA, 'items'))):
    add('i_' + os.path.splitext(f)[0], Image.open(os.path.join(NA, 'items', f)).convert('RGBA'))

# ---------- transições automáticas (blob 8 vizinhos) ----------
def classify(im, inner):
    """Assinatura 3x3 do tile: 1 onde predomina o terreno 'inner' (terra/água)."""
    px = im.load(); R = ((0, 5), (5, 11), (11, 16)); sig = []
    for ry in R:
        for rx in R:
            tot = hit = 0
            for y in range(*ry):
                for x in range(*rx):
                    p = px[x, y]
                    if p[3] < 128: continue
                    tot += 1; hit += 1 if inner(p) else 0
            sig.append(1 if tot and hit / tot > .5 else 0)
    return sig
def blob_table(key, cols, rows, c0, c1, inner, exclude=()):
    C = Image.open(dict(sheets)[key]).width // T
    cands = []
    for r in range(rows[0], rows[1]):
        for c in range(c0, c1):
            i = r * C + c
            if i in exclude: continue
            t = tiles[offsets[key] + i]
            if sum(1 for p in t.get_flattened_data() if p[3] > 200) < 250: continue  # vazio ou com transparência
            cands.append((i, classify(t, inner)))
    full = [i for i, s in cands if sum(s) == 9]
    table = []
    for bits in range(256):
        n, e, s_, w = bits & 1, bits >> 1 & 1, bits >> 2 & 1, bits >> 3 & 1
        ne, se, sw, nw = bits >> 4 & 1, bits >> 5 & 1, bits >> 6 & 1, bits >> 7 & 1
        want = [nw and n and w, n, ne and n and e, w, 1, e, sw and s_ and w, s_, se and s_ and e]
        wt = [1, 3, 1, 3, 4, 3, 1, 3, 1]
        best = min(cands, key=lambda c: (sum(wt[k] * (c[1][k] != want[k]) for k in range(9)), c[0]))
        table.append(offsets[key] + best[0])
    return {'t': table, 'full': [offsets[key] + i for i in full]}
dirt = lambda p: p[0] > p[1] + 22
AUTO = {
    'dirt': blob_table('NL', 22, (7, 12), 0, 11, dirt, exclude=(242, 243)),
    'cave': blob_table('NL', 22, (14, 19), 11, 22, lambda p: p[0] + p[1] + p[2] < 400),
    'sand': blob_table('NL', 22, (0, 5), 0, 10, lambda p: p[1] >= 185),  # areia clara sobre a areia laranja (deserto)
}
# topo de rocha com borda (paredes da mina; o jogo escurece com tinta). Linhas 0-4, colunas 0-3 do TilesetRelief
AUTO['rock'] = blob_table('NR', 20, (0, 5), 0, 4, lambda p: p[0] > 200 and p[1] > 200 and p[2] > 200, exclude=(62, 63, 82, 83))
if 'NV' in offsets:  # lagos de lava com borda de rocha (vulcão)
    AUTO['lava'] = blob_table('NV', 32, (8, 17), 0, 8, lambda p: p[0] > 200 and p[2] < 150)

names = sorted(CUSTOM)
offsets['C'] = len(tiles)
custom_idx = {}
for n in names:
    custom_idx[n] = len(tiles); tiles.append(CUSTOM[n])

COLS = 64
rows = math.ceil(len(tiles) / COLS)
atlas = Image.new('RGBA', (COLS * T, rows * T), (0, 0, 0, 0))
for i, t in enumerate(tiles):
    atlas.paste(t, ((i % COLS) * T, (i // COLS) * T))
out = os.path.join(ROOT, 'assets')
atlas.save(os.path.join(out, 'atlas.png'), optimize=True)
NAJ = json.load(open(os.path.join(ROOT, 'assets', 'na.json')))
json.dump({'cols': COLS, 'tile': T, 'count': len(tiles), 'offsets': offsets, 'custom': custom_idx, 'auto': AUTO, 'na': NAJ},
          open(os.path.join(out, 'atlas.json'), 'w'), separators=(',', ':'))
# prévia ampliada dos sprites próprios
Z = 4; pc = 16
prev = Image.new('RGBA', (pc * (T * Z + 4), math.ceil(len(names) / pc) * (T * Z + 4)), (34, 36, 48, 255))
for i, n in enumerate(names):
    prev.paste(CUSTOM[n].resize((T * Z, T * Z), Image.NEAREST), ((i % pc) * (T * Z + 4), (i // pc) * (T * Z + 4)), CUSTOM[n].resize((T * Z, T * Z), Image.NEAREST))
prev.save(os.path.join(ROOT, 'tools', 'custom_preview.png'))
print('atlas', atlas.size, 'tiles', len(tiles), 'custom', len(names))
