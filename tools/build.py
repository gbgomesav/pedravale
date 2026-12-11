#!/usr/bin/env python3
"""Gera dist/ (artefato) e docs/ (site instalável offline) a partir de src/ e assets/."""
import glob, hashlib, json, os, shutil, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHASER_VER = '3.90.0'
os.chdir(ROOT)
if '--atlas' in sys.argv or not os.path.exists('assets/atlas.png'):
    subprocess.run([sys.executable, 'tools/atlas.py'], check=True)

atlas = json.load(open('assets/atlas.json'))
js = "/* Crônicas de Pedravale — código do jogo. Arte: Ninja Adventure (Pixel-boy e AAA, CC0) e Kenney (CC0). Motor: Phaser (MIT). */\n"
js += 'const ATLAS = ' + json.dumps(atlas, separators=(',', ':')) + ';\n'
for f in sorted(glob.glob('src/*.js')):
    js += f'\n/* ---- {os.path.basename(f)} ---- */\n' + open(f, encoding='utf-8').read()
tpl = open('tools/index.template.html', encoding='utf-8').read()
import base64
for fn, mime in (('kenney-pixel.ttf', 'font/ttf'), ('kenney-high.ttf', 'font/ttf'), ('pixelify-sans.woff2', 'font/woff2'), ('mplus-rounded-700.woff2', 'font/woff2')):
    tpl = tpl.replace(f'url(assets/fonts/{fn})', f'url(data:{mime};base64,' + base64.b64encode(open(f'assets/fonts/{fn}', 'rb').read()).decode() + ')')

BUILD = hashlib.sha256(js.encode()).hexdigest()[:8]
js = js.replace("'use strict';", f"'use strict';\nconst BUILD = '{BUILD}';", 1)
ASSET_DIRS = {'sfx': '*.mp3', 'music': '*.mp3', 'actors': '*.png', 'fx': '*.png'}
def copy_assets(out):
    for d, pat in ASSET_DIRS.items():
        os.makedirs(f'{out}/assets/{d}', exist_ok=True)
        for f in glob.glob(f'assets/{d}/{pat}'): shutil.copy(f, f'{out}/assets/{d}/')
    for f in ('atlas.png', 'faces.png', 'skills.png', 'equip.png', 'mundo.png'): shutil.copy(f'assets/{f}', f'{out}/assets/{f}')  # mundo.png: mapa-múndi (tools/mundo.py)
    open(f'{out}/game.js', 'w', encoding='utf-8-sig').write(js)  # BOM: acentos certos mesmo se o servidor não mandar o charset

# ---------- artefato ----------
DIST = os.environ.get('PV_DIST', 'dist')  # pastas de saída: PV_DIST/PV_DOCS permitem gerar um build de teste sem mexer no que está servido
shutil.rmtree(DIST, ignore_errors=True); os.makedirs(DIST)
copy_assets(DIST)
shutil.copy('tools/thumb.png', f'{DIST}/thumb.png')  # imagem do cartão na galeria do Claude
html = tpl.replace('{{HEAD}}', '<meta charset="utf-8">\n<link rel="artifact-thumbnail" href="thumb.png">\n<meta name="claude:viewport-fit-sides" content="cover">').replace(
    '{{PHASER}}', f'<script src="https://cdn.jsdelivr.net/npm/phaser@{PHASER_VER}/dist/phaser.min.js"></script>').replace('{{PWA}}', '')
open(f'{DIST}/index.html', 'w', encoding='utf-8').write(html)

# ---------- site instalável (PWA) ----------
D = os.environ.get('PV_DOCS', 'docs')
shutil.rmtree(D, ignore_errors=True); os.makedirs(f'{D}/icons')
copy_assets(D)
shutil.copy('tools/phaser.min.js', f'{D}/phaser.min.js')
for f in glob.glob('LICENSES/*'): os.makedirs(f'{D}/LICENSES', exist_ok=True); shutil.copy(f, f'{D}/LICENSES/')
# ícones: os três heróis (Ninja Adventure) sobre a grama, em fundo noturno
src = Image.open('assets/atlas.png').convert('RGBA'); C = atlas['cols']
def frame(name):
    if name.startswith('A:'): return Image.open(f'assets/actors/{name[2:]}.png').convert('RGBA').crop((0, 0, 16, 16))
    k, i = name.split(':'); n = atlas['offsets'][k] + int(i)
    return src.crop(((n % C) * 16, (n // C) * 16, (n % C) * 16 + 16, (n // C) * 16 + 16))
def icon(size, pad, rounded):
    im = Image.new('RGBA', (size, size), (38, 43, 68, 255))
    S = size * (1 - 2 * pad); cell = S / 3.2; z = int(cell // 16) or 1
    heroes = [frame('A:knight'), frame('A:mage'), frame('A:hunter')]
    tot = 3 * 16 * z + 2 * z * 2; x0 = int((size - tot) / 2); y0 = int(size / 2 - 8 * z + z * 2)
    grass = frame('NL:264').resize((16 * z, 16 * z), Image.NEAREST)
    for gx in range(-1, size // (16 * z) + 2):
        im.paste(grass, (gx * 16 * z, y0 + 14 * z))
    for i, h in enumerate(heroes):
        im.paste(h.resize((16 * z, 16 * z), Image.NEAREST), (x0 + i * (16 * z + 2 * z), y0), h.resize((16 * z, 16 * z), Image.NEAREST))
    if rounded:
        m = Image.new('L', (size, size), 0)
        from PIL import ImageDraw
        ImageDraw.Draw(m).rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * .2), fill=255)
        im.putalpha(m)
    return im
icon(512, .08, True).save(f'{D}/icons/icon-512.png'); icon(192, .08, True).save(f'{D}/icons/icon-192.png')
icon(512, .2, False).save(f'{D}/icons/maskable-512.png'); icon(180, .12, False).save(f'{D}/icons/apple-touch-icon.png'); icon(64, .05, False).save(f'{D}/icons/favicon-64.png')
manifest = {"id": "./", "name": "Crônicas de Pedravale", "short_name": "Pedravale", "description": "RPG de ação em pixel art: três classes, coleta, forja, culinária e quests.",
            "lang": "pt-BR", "start_url": "./", "scope": "./", "display": "fullscreen", "display_override": ["fullscreen", "standalone"], "orientation": "landscape",
            "background_color": "#1d1320", "theme_color": "#1d1320", "categories": ["games"],
            "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"}, {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}, {"src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
json.dump(manifest, open(f'{D}/manifest.webmanifest', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
head = ('<meta name="description" content="RPG de ação em pixel art com Guerreiro, Mago e Arqueiro. Funciona offline.">\n<meta name="theme-color" content="#1d1320">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
        '<meta name="apple-mobile-web-app-title" content="Pedravale">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icons/favicon-64.png">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">')
pwa = r"""<div id="updBar" hidden style="position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:60;background:#f6e2bf;color:#3f2631;border:3px solid #3f2631;padding:4px 6px 4px 12px;display:flex;gap:10px;align-items:center;font-size:18px">Nova versão disponível <button type="button" class="b" id="updGo">Atualizar</button></div>
<script>
(()=>{const $=id=>document.getElementById(id);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
let deferred=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;window.__canInstall=1;document.dispatchEvent(new Event('pv-install'))});
window.pvInstall=async()=>{if(!deferred)return false;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;window.__canInstall=0;return true};
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  const had=!!navigator.serviceWorker.controller;let rl=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||rl)return;rl=true;location.reload()});
  addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(reg=>{
    const show=w=>{$('updBar').hidden=false;$('updGo').onclick=()=>{try{window.G&&G.save&&G.save(true)}catch(e){}w.postMessage('skipWaiting')}};
    if(reg.waiting&&navigator.serviceWorker.controller)show(reg.waiting);
    reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)show(w)})});
    setInterval(()=>reg.update().catch(()=>{}),3600000);
  }).catch(()=>{})});
}})();
</script>"""
i = tpl.index('<style>')
page = tpl.replace('{{HEAD}}', head).replace('{{PHASER}}', '<script src="phaser.min.js"></script>').replace('{{PWA}}', pwa)
j = page.index('<div id="game">')
page = ('<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        + page[:j] + '</head>\n<body>\n' + page[j:] + '\n</body>\n</html>\n')
open(f'{D}/index.html', 'w', encoding='utf-8').write(page)
assets = ['./', 'index.html', 'manifest.webmanifest', 'game.js', 'phaser.min.js', 'assets/atlas.png', 'assets/faces.png', 'assets/skills.png', 'assets/equip.png', 'assets/mundo.png']
for d, pat in ASSET_DIRS.items(): assets += sorted(f'assets/{d}/' + os.path.basename(f) for f in glob.glob(f'{D}/assets/{d}/{pat}'))
assets += sorted('icons/' + os.path.basename(f) for f in glob.glob(f'{D}/icons/*'))
h = hashlib.sha256()
for a in assets[1:]: h.update(open(f'{D}/{a}', 'rb').read())
ver = 'pedravale2-' + h.hexdigest()[:10]
sw = f"""/* Guarda o jogo no aparelho para rodar sem internet. */
const VERSION = '{ver}';
const ASSETS = {json.dumps(assets)};
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pedravale') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => {{ if (e.data === 'skipWaiting') self.skipWaiting(); }});
self.addEventListener('fetch', e => {{
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {{ e.respondWith(caches.open(VERSION).then(c => c.match('index.html')).then(x => x || fetch(r))); return; }}
  e.respondWith(caches.open(VERSION).then(c => c.match(r, {{ ignoreSearch: true }}).then(hit => hit || fetch(r).then(res => {{ if (res.ok) c.put(r, res.clone()); return res; }}))));
}});
"""
open(f'{D}/sw.js', 'w').write(sw); open(f'{D}/.nojekyll', 'w').write('')
print('build ok', ver, f'game.js {len(js)//1024} KB', f'{len(assets)} arquivos no cache')
