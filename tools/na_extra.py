"""Acrescenta ao jogo o que veio na versão de dezembro de 2026 do Ninja Adventure (Pixel-boy e AAA, CC0):
cenários (deserto, vulcão, templo, vila abandonada, relevo detalhado, elementos), monstros, personagens e chefes
novos (com folhas de ataque, investida, pulo, transformação), ícones de equipamento 24x24 (atlas próprio
assets/equip.png), retratos e músicas.

Roda DEPOIS do tools/na_pack.py: acrescenta ao assets/na.json e ao assets/faces.png sem mudar os índices antigos.
Uso: python3 -I tools/na_extra.py "<pasta Ninja Adventure - Asset Pack>"
"""
import json, os, shutil, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NA = sys.argv[1]
A = os.path.join(ROOT, 'assets')
for d in ('na/tiles', 'actors', 'music'):
    os.makedirs(os.path.join(A, d), exist_ok=True)

# ---------- cenários ----------
TILES = {'NS': 'TilesetDesert', 'NV': 'TilesetVolcano', 'NT': 'TilesetTemple', 'NA': 'TilesetVillageAbandoned',
         'NX': 'TilesetReliefDetail', 'NE': 'TilesetElement'}
for k, n in TILES.items():
    shutil.copy(os.path.join(NA, 'Backgrounds', 'Tilesets', n + '.png'), os.path.join(A, 'na', 'tiles', k + '.png'))

NAJ = json.load(open(os.path.join(A, 'na.json')))
meta = NAJ['actors']
FC = NAJ['faceCols']
old_faces = Image.open(os.path.join(A, 'faces.png')).convert('RGBA')
face_img = {k: old_faces.crop(((i % FC) * 38, (i // FC) * 38, (i % FC) * 38 + 38, (i // FC) * 38 + 38)) for k, i in NAJ['faces'].items()}
face_order = sorted(NAJ['faces'], key=lambda k: NAJ['faces'][k])

def add_face(key, path):
    if not os.path.exists(path): return
    face_img[key] = Image.open(path).convert('RGBA')
    if key not in face_order: face_order.append(key)

# ---------- monstros (16x16, 4x4) e personagens (16x16, 4x7) ----------
MONS = {
    'snake': 'Snake', 'snake3': 'Snake3', 'reptile': 'Reptile', 'skull': 'Skull', 'trex_g': 'Grey Trex', 'trex': 'TRex',
    'ybat': 'YellowsBat', 'mole2': 'Mole2', 'flam': 'Flam', 'lizard2': 'Lizard2', 'beast2': 'Beast2', 'larva': 'Larva',
    'dragon': 'Dragon', 'dragon_y': 'DragonYellow', 'eye': 'Eye2', 'goldracoon': 'GoldRacoon', 'octo': 'Octopus'
}
CHARS = {'tengu_s': 'Tengu', 'samurai_r': 'SamuraiRed', 'inspector': 'Inspector', 'camo_red': 'CamouflageRed', 'noble': 'Noble',
         'child': 'Child', 'woman': 'Woman', 'monk': 'Monk'}
# cavalo de carga (escolta e caravana, Fase D): folha lateral de 2 quadros, olhando para a direita
horse = Image.open(os.path.join(NA, 'Actor', 'Animal', 'Horse', 'SpriteSheetBrownSide.png')).convert('RGBA')
horse.save(os.path.join(A, 'actors', 'horse.png')); meta['horse'] = {'kind': 'animal', 'fw': horse.width // 2, 'fh': horse.height, 'w': horse.width, 'h': horse.height}
for key, name in list(MONS.items()) + list(CHARS.items()):
    kind = 'mon' if key in MONS else 'char'
    d = os.path.join(NA, 'Actor', 'Monster' if kind == 'mon' else 'Character', name)
    pngs = [f for f in os.listdir(d) if f.endswith('.png') and 'Faceset' not in f]
    sheet = 'SpriteSheet.png' if 'SpriteSheet.png' in pngs else pngs[0]
    im = Image.open(os.path.join(d, sheet)).convert('RGBA')
    im.save(os.path.join(A, 'actors', key + '.png'))
    meta[key] = {'kind': kind, 'fw': 16, 'fh': 16, 'w': im.width, 'h': im.height}
    add_face(key, os.path.join(d, 'Faceset.png'))

# ---------- chefes: folha parada (kind boss) + folhas extras (kind bossx) ----------
# chave: (pasta, {pose: (arquivo, largura do quadro, altura)})
BOSSES = {
    'b_cyclop': ('DemonCyclop', {'i': ('Idle.png', 50, 50), 'walk': ('Walk.png', 50, 50), 'hit': ('Hit.png', 50, 50)}),
    'b_flam': ('GiantFlam', {'i': ('Idle.png', 50, 50), 'hit': ('Hit.png', 50, 50)}),
    'b_racoon': ('GiantRacoon', {'i': ('Idle.png', 60, 60), 'atk': ('Attack.png', 60, 60), 'charge': ('Charge.png', 60, 60), 'jump': ('Jump.png', 60, 60)}),
    'b_samr': ('GiantRedSamurai', {'i': ('Idle.png', 48, 48), 'walk': ('Walk.png', 48, 48), 'hit': ('Hit.png', 48, 48),
                                   'atkl': ('AttackLeft.png', 96, 96), 'atkr': ('AttackRight.png', 96, 96), 'chl': ('ChargeLeft.png', 96, 96), 'chr': ('ChargeRight.png', 96, 96)}),
    'b_samb': ('GiantBlueSamurai', {'i': ('Idle.png', 48, 48), 'walk': ('Walk.png', 48, 48), 'hit': ('Hit.png', 48, 48),
                                    'atkl': ('AttackLeft.png', 96, 96), 'atkr': ('AttackRight.png', 96, 96), 'chl': ('ChargeLeft.png', 96, 96), 'chr': ('ChargeRight.png', 96, 96)}),
    'b_tengu': ('TenguRed', {'i': ('Idle.png', 82, 82), 'walk': ('Walk.png', 82, 82), 'atk': ('Attack.png', 82, 82), 'trans': ('Trans.png', 82, 82), 'hit': ('Hit.png', 82, 82)}),
    'b_tengub': ('TenguBlue', {'i': ('Idle.png', 68, 68), 'hit': ('Hit.png', 68, 68)}),
    'b_spirit': ('GiantSpirit', {'i': ('Idle.png', 50, 50), 'hit': ('Hit.png', 50, 50)}),
    'giantfrog': ('GiantFrog', {'i': ('Idle40x40.png', 40, 40), 'jump': ('Jump.png', 40, 40), 'atk': ('Attack.png', 40, 40), 'charge': ('Charge.png', 40, 40)}),
    'b_slime2': ('GiantSlime2', {'i': ('Idle.png', 62, 52), 'jump': ('Jump.png', 62, 52)}),
    'giantslime': ('GiantSlime', {'i': ('Idle.png', 62, 52), 'jump': ('Jump.png', 62, 52)}),
}
for key, (folder, poses) in BOSSES.items():
    d = os.path.join(NA, 'Actor', 'Boss', folder)
    alt = {}
    for pose, (fn, fw, fh) in poses.items():
        k = key if pose == 'i' else f'{key}_{pose}'
        im = Image.open(os.path.join(d, fn)).convert('RGBA')
        if im.height != fh:  # quadros com altura diferente: encaixa na altura declarada, pelo pé
            c = Image.new('RGBA', (im.width, fh)); c.paste(im, (0, fh - im.height)); im = c
        im.save(os.path.join(A, 'actors', k + '.png'))
        meta[k] = {'kind': 'boss' if pose == 'i' else 'bossx', 'fw': fw, 'fh': fh, 'w': im.width, 'h': im.height}
        if pose != 'i': alt[pose] = k
    if alt: meta[key]['alt'] = alt
    add_face(key, os.path.join(d, 'Faceset.png'))

# ---------- retratos: mesmos índices antigos + novos no fim ----------
fa = Image.new('RGBA', (FC * 38, ((len(face_order) + FC - 1) // FC) * 38))
for i, k in enumerate(face_order): fa.paste(face_img[k], ((i % FC) * 38, (i // FC) * 38))
fa.save(os.path.join(A, 'faces.png'))
NAJ['faces'] = {k: i for i, k in enumerate(face_order)}

# ---------- ícones de equipamento 24x24 (assets/equip.png) ----------
E = 24
icons = {}
def fit(im):
    im = im.convert('RGBA'); b = im.getbbox()
    if b: im = im.crop(b)
    if im.width > E or im.height > E: im.thumbnail((E, E), Image.NEAREST)
    c = Image.new('RGBA', (E, E)); c.paste(im, ((E - im.width) // 2, (E - im.height) // 2)); return c
for root, _, files in os.walk(os.path.join(NA, 'Items', 'Equipment')):
    for f in sorted(files):
        if f.endswith('.png'): icons[os.path.splitext(f)[0]] = fit(Image.open(os.path.join(root, f)))
for w in sorted(os.listdir(os.path.join(NA, 'Items', 'WeaponCharacter'))):
    p = os.path.join(NA, 'Items', 'WeaponCharacter', w, 'Sprite.png')
    if os.path.exists(p):  # arcos ficam em pé (deitados pareciam tigelas)
        im = Image.open(p).convert('RGBA'); icons['W' + w.replace(' ', '')] = fit(im.transpose(Image.ROTATE_90) if w.startswith('Bow') else im)
for f in ('GemRed', 'GemGreen', 'GemYellow', 'GemPurple'):
    icons[f] = fit(Image.open(os.path.join(NA, 'Items', 'Resource', f + '.png')))

RAMPS = {  # material: cores da mais clara para a mais escura
    'cobre': ['ffd8a8', 'e0a060', 'b06a35', '6e3f22'], 'ferro': ['e6ecf2', 'b8bec8', '7d8592', '4a505c'],
    'prata': ['ffffff', 'eef4fb', 'a9b8cc', '6b7a90'], 'ouro': ['fff3b0', 'ffe27a', 'd9a62e', '8a5a12'],
    'sombrio': ['c9a8ff', '8a6aa8', '5a3f78', '33224a'], 'cristal': ['e8ffff', '9fe2ff', '4fb0e0', '2a5a90'],
    'runico': ['d0fff0', '7fe0c8', '3a9d8f', '1f5a5a'], 'verde': ['d8ffb0', '8fcf7a', '4f8f4a', '2f5a35'],
    'fogo': ['fff0a0', 'ffae34', 'e84537', '763b36'], 'osso': ['ffffff', 'e4edf9', 'c0cbdc', '8b9bb4'],
    'areia': ['fff3c8', 'f7c282', 'cf8254', '8a5a35'], 'azul': ['d8f0ff', '75b8ff', '3a6ad8', '1f2f6a']
}
def hexrgb(h): return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def tint(im, mat):
    r = [hexrgb(c) for c in RAMPS[mat]]; out = im.copy(); px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            p = px[x, y]
            if p[3] < 10: continue
            L = (p[0] * 299 + p[1] * 587 + p[2] * 114) / 255000
            if L < .16: continue  # contorno fica
            px[x, y] = (r[0] if L > .78 else r[1] if L > .55 else r[2] if L > .33 else r[3]) + (p[3],)
    return out
TINTS = {
    'WSword2': ['cobre', 'sombrio'], 'WKatana': ['ferro', 'fogo', 'areia'], 'WRapier': ['prata'], 'WBigSword': ['runico', 'fogo'],
    'MagicSword': ['sombrio'], 'WNinjaku': ['verde'], 'WSai': ['sombrio'], 'WHammer': ['ouro'], 'Scythe': ['verde'],
    'WAxe': ['fogo', 'areia'], 'WClub': ['cobre'], 'WLance': ['prata'], 'WLance2': ['sombrio'],
    'WMagicWand': ['cobre', 'cristal', 'sombrio', 'ouro', 'verde', 'fogo', 'areia'], 'WStick': ['verde', 'osso', 'ferro', 'areia'],
    'WBow': ['verde', 'sombrio', 'ferro', 'cobre', 'cristal', 'fogo', 'prata'], 'WBow2': ['runico', 'ouro', 'verde', 'sombrio', 'cobre', 'ferro', 'fogo', 'areia'],
    'GetaWood': ['ouro'], 'HatWitch': ['areia', 'fogo'], 'RingSpikeIron': ['fogo', 'cristal'], 'PendantJewelIron': ['fogo', 'areia']
}
for base, mats in TINTS.items():
    for m in mats: icons[f'{base}_{m}'] = tint(icons[base], m)
# gemas: lascada (rachadura e mais escura), lapidada (normal) e perfeita (brilhos); safira = rubi recolorido em azul
gbase = {'rubi': icons['GemRed'], 'esmeralda': icons['GemGreen'], 'topazio': icons['GemYellow'], 'ametista': icons['GemPurple'], 'safira': tint(icons['GemRed'], 'azul')}
for g, im in gbase.items():
    b = im.getbbox(); x0, y0, x1, y1 = b
    lasc = im.copy(); px = lasc.load()
    for y in range(lasc.height):
        for x in range(lasc.width):
            p = px[x, y]
            if p[3]: px[x, y] = (int(p[0] * .72), int(p[1] * .72), int(p[2] * .72), p[3])
    for i in range(min(x1 - x0, y1 - y0) - 2):  # rachadura em diagonal
        xx, yy = x0 + 1 + i, y0 + 1 + i
        if px[xx, yy][3]: px[xx, yy] = (40, 30, 45, 255)
    perf = im.copy(); pp = perf.load()
    for (sx, sy) in ((x0 - 2, y0 - 1), (x1 + 1, y0 + 2), (x0 - 1, y1 + 1)):
        for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            X, Y = sx + dx, sy + dy
            if 0 <= X < E and 0 <= Y < E and not pp[X, Y][3]: pp[X, Y] = (255, 255, 255, 255) if (dx, dy) == (0, 0) else (255, 243, 176, 200)
    icons[f'gem_{g}_0'], icons[f'gem_{g}_1'], icons[f'gem_{g}_2'] = lasc, im, perf

names = sorted(icons); EC = 16
ea = Image.new('RGBA', (EC * E, ((len(names) + EC - 1) // EC) * E))
for i, n in enumerate(names): ea.paste(icons[n], ((i % EC) * E, (i // EC) * E))
ea.save(os.path.join(A, 'equip.png'), optimize=True)
NAJ['equip'] = {n: i for i, n in enumerate(names)}; NAJ['equipCols'] = EC

json.dump(NAJ, open(os.path.join(A, 'na.json'), 'w'), separators=(',', ':'))

# ---------- músicas ----------
def mp3(src, dst, br='40k', rate='22050'):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-ac', '1', '-ar', rate, '-b:a', br, dst], check=True)
MUSIC = {'deserto': '23 - Road', 'vulcao': '24 - Final Area', 'dg_toca': '21 - Dungeon', 'dg_templo': '12 - Temple', 'dg_tengu': '40 - Crypt',
         'evento': '28 - Tension', 'boss2': '34  - Fight'}
for k, n in MUSIC.items():
    mp3(os.path.join(NA, 'Audio', 'Musics', n + '.ogg'), os.path.join(A, 'music', k + '.mp3'))
print('ok', len(meta), 'atores', len(face_order), 'retratos', len(names), 'ícones de equipamento')
