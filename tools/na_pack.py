#!/usr/bin/env python3
"""Copia do pacote Ninja Adventure (pixel-boy, CC0) só o que o jogo usa e monta:
- assets/na/tiles/*.png     (tilesets usados no mapa; entram no atlas principal)
- assets/actors/*.png       (folhas de animação de personagens, monstros, animais e chefes)
- assets/fx/*.png           (efeitos animados e projéteis)
- assets/faces.png + json   (retratos 38x38 para diálogos, HUD e bestiário)
- assets/skills.png + json  (ícones 24x24 das habilidades e botões)
- assets/na/items/*.png     (ícones de itens 16x16; entram no atlas principal)
- assets/music/*.mp3 e assets/sfx/na_*.mp3
Uso: python3 tools/na_pack.py <pasta "Ninja Adventure - Asset Pack">
"""
import json, os, shutil, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NA = sys.argv[1]
A = os.path.join(ROOT, 'assets')
for d in ('na/tiles', 'na/items', 'actors', 'fx', 'music'):
    os.makedirs(os.path.join(A, d), exist_ok=True)

def cp(src, dst):
    shutil.copy(os.path.join(NA, src), os.path.join(A, dst))

# ---------- cenários ----------
TILES = {'NF': 'TilesetField', 'NN': 'TilesetNature', 'NW': 'TilesetWater', 'NL': 'TilesetFloor', 'NH': 'TilesetHouse', 'ND': 'TilesetDungeon', 'NR': 'TilesetRelief'}
for k, n in TILES.items():
    cp(f'Backgrounds/Tilesets/{n}.png', f'na/tiles/{k}.png')

# ---------- atores ----------
ACTORS = {
    # jogador
    'knight': 'Character/Knight', 'mage': 'Character/NinjaMageBlack', 'hunter': 'Character/Hunter',
    # NPCs
    'princess': 'Character/Princess', 'smith': 'Character/Caveman2', 'oldwoman': 'Character/OldWoman', 'herbal': 'Character/Cavegirl',
    'lumber': 'Character/Villager3', 'samurai': 'Character/Samurai', 'sultan': 'Character/Sultan', 'oldman': 'Character/OldMan',
    'farmer': 'Character/Villager4', 'ranger': 'Character/CamouflageGreen',
    # monstros humanoides (folha de personagem)
    'skeleton': 'Character/Skeleton', 'skeldemon': 'Character/SkeletonDemon', 'vampire': 'Character/Vampire', 'shaman': 'Character/Shaman',
    # monstros 4 direções
    'slime_g': 'Monster/Slime4', 'slime_e': 'Monster/Slime2', 'slime_b': 'Monster/Slime3', 'mouse': 'Monster/Mouse', 'bug': 'Monster/Butterfly',
    'mushroom': 'Monster/Mushroom', 'spider': 'Monster/SpiderRed', 'spider_y': 'Monster/SpiderYellow', 'bamboo': 'Monster/Bamboo',
    'racoon': 'Monster/Racoon', 'bat': 'Monster/BlueBat', 'mole': 'Monster/Mole', 'frog2': 'Monster/GreenOctopus',
    'lizard': 'Monster/Lizard', 'flam2': 'Monster/Flam2', 'spirit': 'Monster/Spirit', 'cyclope': 'Monster/Cyclope', 'beast': 'Monster/Beast',
    'statue': 'Character/Statue', 'goldstatue': 'Character/GoldStatue', 'sorcerer': 'Character/SorcererBlack',
    # visual do conjunto lendário completo
    'knight_gold': 'Character/KnightGold', 'sorc_orange': 'Character/SorcererOrange', 'ninja_green': 'Character/NinjaGreen',
    # animais (2 quadros, vista lateral)
    'boar': 'Animal/WildBoar', 'wolf': 'Animal/DogBlack'
}
meta = {}
faces = {}
for key, path in ACTORS.items():
    d = os.path.join(NA, 'Actor', path)
    sheet = None
    for cand in ('SpriteSheet.png', os.path.basename(path) + '.png'):
        if os.path.exists(os.path.join(d, cand)): sheet = cand; break
    if not sheet:
        sheet = [f for f in os.listdir(d) if f.endswith('.png') and 'Faceset' not in f][0]
    im = Image.open(os.path.join(d, sheet)).convert('RGBA')
    kind = 'char' if path.startswith('Character') else 'animal' if path.startswith('Animal') else 'mon'
    if kind == 'animal': fw, fh = im.width // 2, im.height
    else: fw, fh = 16, 16
    im.save(os.path.join(A, 'actors', key + '.png'))
    meta[key] = {'kind': kind, 'fw': fw, 'fh': fh, 'w': im.width, 'h': im.height}
    f = os.path.join(d, 'Faceset.png')
    if os.path.exists(f): faces[key] = Image.open(f).convert('RGBA')
# chefes com folhas próprias
BOSSES = {'giantslime': ('Boss/GiantSlime/Idle.png', 62, 52), 'giantfrog': ('Boss/GiantFrog/Idle40x40.png', 40, 40)}
for key, (p, fw, fh) in BOSSES.items():
    cp('Actor/' + p, f'actors/{key}.png'); im = Image.open(os.path.join(A, 'actors', key + '.png'))
    meta[key] = {'kind': 'boss', 'fw': fw, 'fh': fh, 'w': im.width, 'h': im.height}
    fpath = os.path.join(NA, 'Actor', os.path.dirname(p), 'Faceset.png')
    if os.path.exists(fpath): faces[key] = Image.open(fpath).convert('RGBA')
# armas na mão
for k, p in {'w_sword': 'Items/Weapons/Sword/SpriteInHand.png', 'w_wand': 'Items/Weapons/MagicWand/SpriteInHand.png', 'w_bow': 'Items/Weapons/Bow/Sprite.png', 'w_arrow': 'Items/Weapons/Bow/Arrow.png'}.items():
    cp(p, f'actors/{k}.png'); im = Image.open(os.path.join(A, 'actors', k + '.png')); meta[k] = {'kind': 'img', 'fw': im.width, 'fh': im.height}

# ---------- efeitos ----------
FX = {
    'slash': ('FX/Attack/SlashCurved/SpriteSheet.png', 32, 32), 'cut': ('FX/Attack/Cut/SpriteSheet.png', 32, 32), 'circ': ('FX/Attack/CircularSlash/SpriteSheet.png', 32, 32),
    'claw': ('FX/Attack/Claw/SpriteSheet.png', 32, 32), 'spark': ('FX/Magic/Spark/SpriteSheet.png', 30, 35), 'explo': ('FX/Elemental/Explosion/SpriteSheet.png', 40, 40),
    'flam': ('FX/Elemental/Flam/SpriteSheet.png', 25, 30), 'ice': ('FX/Elemental/Ice/SpriteSheet.png', 32, 32), 'thunder': ('FX/Elemental/Thunder/SpriteSheet.png', 20, 28),
    'rock': ('FX/Elemental/Rock/SpriteSheet.png', 30, 30), 'spike': ('FX/Elemental/RockSpike/SpriteSheet.png', 45, 48), 'plant': ('FX/Elemental/Plant/SpriteSheet.png', 24, 28),
    'smoke': ('FX/Smoke/Smoke/SpriteSheet.png', 32, 32), 'boost': ('FX/Magic/Boost/SpriteSheet.png', 53, 35), 'shieldfx': ('FX/Magic/Shield/SpriteSheetBlue.png', 24, 26),
    'aura': ('FX/Magic/Aura/SpriteSheet.png', 25, 24), 'circle': ('FX/Magic/Circle/SpriteSheetSpark.png', 32, 32), 'spirit': ('FX/Magic/Spirit/SpriteSheetBlue.png', 32, 32),
    'p_fire': ('FX/Projectile/Fireball.png', 16, 16), 'p_energy': ('FX/Projectile/EnergyBall.png', 16, 16), 'p_icespike': ('FX/Projectile/IceSpike.png', 16, 10),
    'p_arrow': ('FX/Projectile/Arrow.png', 13, 5), 'p_shuriken': ('FX/Projectile/Shuriken.png', 16, 16), 'p_bigenergy': ('FX/Projectile/BigEnergyBall.png', 24, 24),
    'p_plant': ('FX/Projectile/PlantSpike.png', 16, 20)
}
for k, (p, fw, fh) in FX.items():
    cp(p, f'fx/{k}.png'); im = Image.open(os.path.join(A, 'fx', k + '.png'))
    meta['fx_' + k] = {'kind': 'fx', 'fw': fw, 'fh': fh, 'n': max(1, im.width // fw), 'w': im.width, 'h': im.height}

# ---------- retratos (38x38) ----------
fk = sorted(faces); FC = 8
fa = Image.new('RGBA', (FC * 38, ((len(fk) + FC - 1) // FC) * 38))
for i, k in enumerate(fk): fa.paste(faces[k], ((i % FC) * 38, (i // FC) * 38))
fa.save(os.path.join(A, 'faces.png'))

# ---------- ícones de habilidades (24x24) ----------
SKI = {}
for folder in ('Spell', 'Items & Weapon', 'Job & Action', 'Meteo'):
    for f in sorted(os.listdir(os.path.join(NA, 'Ui', 'Skill Icon', folder))):
        if f.endswith('.png') and 'Disabled' not in f: SKI[os.path.splitext(f)[0]] = os.path.join(NA, 'Ui', 'Skill Icon', folder, f)
sk = sorted(SKI); SC = 12
sa = Image.new('RGBA', (SC * 24, ((len(sk) + SC - 1) // SC) * 24))
for i, k in enumerate(sk): sa.paste(Image.open(SKI[k]).convert('RGBA').resize((24, 24), Image.NEAREST), ((i % SC) * 24, (i // SC) * 24))
sa.save(os.path.join(A, 'skills.png'))

# ---------- ícones de itens (16x16, centralizados) ----------
ITEMS = {}
for folder in ('Food', 'Potion', 'Resource', 'Object', 'Treasure', 'Tool', 'Scroll'):
    for f in os.listdir(os.path.join(NA, 'Items', folder)):
        if f.endswith('.png') and 'Preview' not in f:
            im = Image.open(os.path.join(NA, 'Items', folder, f)).convert('RGBA')
            if im.width > 16 or im.height > 16: im.thumbnail((16, 16), Image.NEAREST)
            c = Image.new('RGBA', (16, 16)); c.paste(im, ((16 - im.width) // 2, (16 - im.height) // 2)); c.save(os.path.join(A, 'na', 'items', os.path.splitext(f)[0].replace(' ', '') + '.png'))
for w in ('Sword', 'Sword2', 'Katana', 'BigSword', 'Rapier', 'MagicWand', 'Stick', 'Book', 'Bow', 'Bow2', 'Axe', 'Hammer'):
    im = Image.open(os.path.join(NA, 'Items', 'Weapons', w, 'Sprite.png')).convert('RGBA')
    if im.width > 16 or im.height > 16: im.thumbnail((16, 16), Image.NEAREST)
    c = Image.new('RGBA', (16, 16)); c.paste(im, ((16 - im.width) // 2, (16 - im.height) // 2)); c.save(os.path.join(A, 'na', 'items', 'W' + w + '.png'))

json.dump({'actors': meta, 'faces': {k: i for i, k in enumerate(fk)}, 'faceCols': FC, 'skills': {k: i for i, k in enumerate(sk)}, 'skillCols': SC},
          open(os.path.join(A, 'na.json'), 'w'), separators=(',', ':'))

# ---------- áudio ----------
def mp3(src, dst, br='48k', rate='22050'):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', src, '-ac', '1', '-ar', rate, '-b:a', br, dst], check=True)
MUSIC = {'title': '1 - Adventure Begin', 'vila': '33 - Calm Village', 'campina': '31 - Sunny', 'bosque': '11 - Clearing', 'mina': '2 - The Cave',
         'pantano': '14 - Curse', 'ruinas': '30 - Ruins', 'boss': '17 - Fight'}
for k, n in MUSIC.items():
    mp3(os.path.join(NA, 'Audio', 'Musics', n + '.ogg'), os.path.join(A, 'music', k + '.mp3'), '40k')
SND = {'na_fire': 'Elemental/Fireball.wav', 'na_boom': 'Elemental/Explosion.wav', 'na_magic1': 'Magic & Skill/Magic1.wav', 'na_magic2': 'Magic & Skill/Magic2.wav',
       'na_ice': 'Magic & Skill/Magic3.wav', 'na_zap': 'Magic & Skill/Magic5.wav', 'na_heal': 'Magic & Skill/Heal.wav', 'na_spirit': 'Magic & Skill/Spirit.wav',
       'na_hit1': 'Hit & Impact/Hit1.wav', 'na_hit2': 'Hit & Impact/Hit2.wav', 'na_hit3': 'Hit & Impact/Hit3.wav', 'na_impact': 'Hit & Impact/Impact.wav',
       'na_coin': 'Bonus/Coin.wav', 'na_power': 'Bonus/PowerUp1.wav', 'na_accept': 'Menu/Accept.wav', 'na_cancel': 'Menu/Cancel.wav', 'na_move': 'Menu/Move1.wav',
       'na_water': 'Elemental/Water1.wav', 'na_grass': 'Elemental/Grass.wav', 'na_wings': 'Creature/Wings.wav'}
for k, p in SND.items(): mp3(os.path.join(NA, 'Audio', 'Sounds', p), os.path.join(A, 'sfx', k + '.mp3'))
for k, p in {'na_lvl': 'LevelUp1.wav', 'na_success': 'Success1.wav', 'na_gameover': 'GameOver.wav', 'na_secret': 'Secret1.wav'}.items():
    mp3(os.path.join(NA, 'Audio', 'Jingles', p), os.path.join(A, 'sfx', k + '.mp3'))
shutil.copy(os.path.join(NA, 'LICENSE.txt'), os.path.join(ROOT, 'LICENSES', 'ninja-adventure-CC0.txt'))
print('ok', len(meta), 'atores/efeitos', len(fk), 'retratos', len(sk), 'ícones de habilidade')
