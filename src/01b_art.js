/* ===== Arte: pacote Ninja Adventure (pixel-boy, CC0) — atores animados, efeitos e cenários ===== */
const NAJ = ATLAS.na;
const ART = {
  cls: { esp: 'knight', mag: 'mage', arq: 'hunter' },
  npc: { lucia: 'princess', bruno: 'smith', rosa: 'oldwoman', iris: 'herbal', tiao: 'lumber', rui: 'samurai', otto: 'sultan', ze: 'oldman', ana: 'farmer', vera: 'ranger', lia: 'inspector' },
  mob: {
    gosma: 'slime_g', gosma_grande: 'slime_e', lodo: 'slime_b', rato: 'mouse', javali: 'boar', vespa: 'bug', lobo: 'wolf', lobo_alfa: 'wolf',
    cogumelo: 'mushroom', aranha: 'spider', toco: 'bamboo', duende: 'racoon', morcego: 'bat', golem: 'statue', toupeira: 'mole', sapo: 'frog2',
    bruxa: 'shaman', croc: 'lizard', wisp: 'flam2', esq_escudo: 'skeleton', esq_arco: 'skeldemon', espectro: 'spirit', necro: 'vampire',
    ciclope: 'cyclope', demonio: 'beast', rei_gosma: 'giantslime', mae_aranha: 'spider_y', golem_antigo: 'goldstatue', bruxa_mae: 'giantfrog', lich: 'sorcerer',
    /* Deserto, Cratera e a cobra da Campina (ajuste 10/12/2026) */
    cobra: 'snake3', serpente: 'snake', cuspidor: 'reptile', caveira: 'skull', rex: 'trex_g', morcego_ouro: 'ybat', toupeira_areia: 'mole2',
    chama: 'flam', lagarto_magma: 'lizard2', fera_brasa: 'beast2', larva: 'larva', dragaozinho: 'dragon', olho_chama: 'eye',
    ciclope_areias: 'b_cyclop', senhor_chamas: 'b_flam',
    /* masmorras */ guaxinim_rei: 'b_racoon', samurai_rubro: 'b_samr', samurai_azul: 'b_samb', tengu_rubro: 'b_tengu', tengu_clone: 'b_tengu', tengu_menor: 'tengu_s', guaxinim_dourado: 'goldracoon'
  },
  mobTint: { lobo_alfa: 0xd9b8ff, lagarto_magma: 0xffb8a0, fera_brasa: 0xff9a7a, larva: 0xffb080 },
  mobScale: { rei_gosma: .34, bruxa_mae: .46, ciclope_areias: .385, senhor_chamas: .385, guaxinim_rei: .385, samurai_rubro: .42, samurai_azul: .42, tengu_rubro: .334, tengu_clone: .334 }, // chefes com folhas grandes (62 e 40 px): ficam em escala 1
  crownY: { rei_gosma: 22, lich: 15 }, // altura da cabeça para apoiar a coroa
  // árvores 2x2 do TilesetNature: [topo-esq, topo-dir, base-esq, base-dir]
  tree: { round: [0, 1, 24, 25], pine: [2, 3, 26, 27], dead: [4, 5, 28, 29], twisted: [6, 7, 30, 31], oak: [16, 17, 40, 41], moss: [18, 19, 42, 43],
    palm: ['NS:210', 'NS:211', 'NS:230', 'NS:231'], palm2: ['NS:212', 'NS:213', 'NS:232', 'NS:233'] }, // número = TilesetNature; texto = quadro de outra folha (palmeiras do Deserto)
  node: {
    arvore: { tree: 'round' }, carvalho: { tree: 'oak' }, arvore_escura: { tree: 'twisted' }, arvore_antiga: { tree: 'dead' },
    pedra: { t: 'NN:342', dep: 'NN:448' }, cobre: { t: 'NN:365', dep: 'NN:366' }, ferro: { t: 'NN:340', dep: 'NN:448' }, prata: { t: 'NN:341', dep: 'NN:448' },
    cristal: { t: 'NN:337', dep: 'NN:449' }, runico: { t: 'NN:388', dep: 'NN:390' }, palmeira: { tree: 'palm' }, ouro: { t: 'NN:412', dep: 'NN:414' }, obsidiana: { t: 'NN:338', dep: 'NN:449', tint: 0x8a78b0 }, erva_doce: { t: 'NN:264', dep: 'NN:242' } /* antes NN:249, igual ao mato decorativo (ajuste 6/12/2026) */, toco: { t: 'NN:227' }
  }
};
const DIRA = [Math.PI / 2, -Math.PI / 2, Math.PI, 0]; // baixo, cima, esquerda, direita (colunas das folhas)
function dirOf(a, cur) {
  if (cur !== undefined && cur !== null) { const d = Math.abs(Math.atan2(Math.sin(a - DIRA[cur]), Math.cos(a - DIRA[cur]))); if (d < .98) return cur; }
  const c = Math.cos(a), s = Math.sin(a);
  return Math.abs(c) >= Math.abs(s) ? (c > 0 ? 3 : 2) : (s > 0 ? 0 : 1);
}
function loadArt(scene) {
  for (const [k, a] of Object.entries(NAJ.actors)) {
    const path = a.kind === 'fx' ? `assets/fx/${k.slice(3)}.png` : `assets/actors/${k}.png`;
    if (a.kind === 'img') scene.load.image(k, path); else scene.load.spritesheet(k, path, { frameWidth: a.fw, frameHeight: a.fh });
  }
  scene.load.spritesheet('faces', 'assets/faces.png', { frameWidth: 38, frameHeight: 38 });
  scene.load.image('skills', 'assets/skills.png');
  scene.load.image('equip', 'assets/equip.png'); // ícones 24x24 de equipamento e gemas (pacote completo, dez/2026)
}
function makeAnims(scene) {
  const A = scene.anims;
  for (const [k, a] of Object.entries(NAJ.actors)) {
    if (a.kind === 'char' || a.kind === 'mon') {
      const rows = Math.min(4, a.h / a.fh);
      for (let d = 0; d < 4; d++) if (!A.exists(k + '_w' + d)) A.create({ key: k + '_w' + d, frames: [...Array(rows)].map((_, r) => ({ key: k, frame: r * 4 + d })), frameRate: 8, repeat: -1 });
    } else if (a.kind === 'animal') { if (!A.exists(k + '_w')) A.create({ key: k + '_w', frames: A.generateFrameNumbers(k, { start: 0, end: 1 }), frameRate: 7, repeat: -1 }); }
    else if (a.kind === 'boss') { if (!A.exists(k + '_i')) A.create({ key: k + '_i', frames: A.generateFrameNumbers(k, { start: 0, end: Math.round(a.w / a.fw) - 1 }), frameRate: 7, repeat: -1 }); }
    else if (a.kind === 'bossx') { if (!A.exists(k + '_a')) A.create({ key: k + '_a', frames: A.generateFrameNumbers(k, { start: 0, end: Math.max(0, Math.round(a.w / a.fw) - 1) }), frameRate: /_walk$/.test(k) ? 8 : 10, repeat: /_walk$/.test(k) ? -1 : 0 }); }
    else if (a.kind === 'fx' && !A.exists(k)) {
      A.create({ key: k, frames: A.generateFrameNumbers(k, { start: 0, end: a.n - 1 }), frameRate: 18, repeat: 0 });
      if (a.n > 1) A.create({ key: k + '_loop', frames: A.generateFrameNumbers(k, { start: 0, end: a.n - 1 }), frameRate: 12, repeat: -1 });
    }
  }
}
/* sprite de personagem/monstro com animação em 4 direções */
function actor(scene, key, x, y) {
  const a = NAJ.actors[key], s = scene.add.sprite(x, y, key, 0).setOrigin(.5, 1);
  s.akey = key; s.akind = a.kind; s.amode = ''; s.adir = 0;
  if (a.kind === 'boss') s.play(key + '_i');
  return s;
}
function animate(s, dir, moving, pose) {
  const k = s.akey, kind = s.akind; s.adir = dir;
  if (kind === 'char' || kind === 'mon') {
    const rows = NAJ.actors[k].h / 16;
    if (pose && kind === 'char' && rows >= 6) { const f = (pose === 'atk' ? 16 : 20) + dir, m = 'p' + f; if (s.amode !== m) { s.stop(); s.setFrame(f); s.amode = m; } return; }
    if (moving || kind === 'mon') { // monstros mantêm a animação (respiração), mais lenta parados
      const an = k + '_w' + dir; if (s.amode !== an) { s.play(an, true); s.amode = an; }
      s.anims.timeScale = moving ? 1 : .45;
    } else if (s.amode !== 'i' + dir) { s.stop(); s.setFrame(dir); s.amode = 'i' + dir; }
  } else if (kind === 'animal') {
    if (s.amode !== 'w') { s.play(k + '_w'); s.amode = 'w'; }
    s.anims.timeScale = moving ? 1.4 : .35;
    if (dir === 2) s.setFlipX(true); else if (dir === 3) s.setFlipX(false);
  } else if (kind === 'boss') {
    if (s.bpose) return; // pose especial em andamento (ataque, pulo, golpe)
    const alt = NAJ.actors[k].alt || {}, an = moving && alt.walk ? alt.walk + '_a' : k + '_i';
    if (s.amode !== an) { s.play(an, true); s.amode = an; }
    s.anims.timeScale = moving && !alt.walk ? 1.3 : 1; if (dir === 3) s.setFlipX(true); else if (dir === 2) s.setFlipX(false);
  }
}
/* pose de chefe com folha própria (atk, jump, charge, hit, trans...). Folhas com lado (atkl/atkr) escolhem pelo rumo.
   ms: duração mínima (para poses que devem segurar o último quadro, como o pulo). Ao terminar volta ao normal. */
function bossPose(s, pose, ms) {
  if (!s || !s.active || s.akind !== 'boss') return false;
  const alt = NAJ.actors[s.akey].alt || {}; let key = alt[pose], flip = null;
  if (!key && (alt[pose + 'l'] || alt[pose + 'r'])) { const right = s.adir === 3; key = alt[pose + (right ? 'r' : 'l')] || alt[pose + 'l']; flip = !alt[pose + (right ? 'r' : 'l')] && right; }
  if (!key || !s.scene || !s.scene.anims.exists(key + '_a')) return false;
  s.bpose = pose; s.amode = 'x' + pose; if (flip !== null) s.setFlipX(flip);
  s.play(key + '_a', true);
  const end = () => { if (!s.active || s.bpose !== pose) return; s.bpose = null; s.amode = ''; animate(s, s.adir, false); };
  if (ms) s.scene.time.delayedCall(ms, end); else s.once('animationcomplete', end);
  return true;
}
/* ícone 24x24 de equipamento (folha 'equip' do pacote completo) */
const eqCache = {};
function equipURL(name, scale = 2) {
  const k = name + scale; if (eqCache[k]) return eqCache[k];
  const [base, tint] = name.split('~'); // 'BootsIron~azul': o mesmo desenho, recolorido (peças de conjunto)
  const i = NAJ.equip && NAJ.equip[base]; if (i === undefined || !G.equipImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 24 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.equipImg, (i % NAJ.equipCols) * 24, Math.floor(i / NAJ.equipCols) * 24, 24, 24, 0, 0, 24 * scale, 24 * scale);
  if (tint) eqTint(x, 24 * scale, tint);
  return (eqCache[k] = c.toDataURL());
}
const EQ_RAMP = { azul: ['d8f0ff', '75b8ff', '3a6ad8', '1f2f6a'], areia: ['fff3c8', 'f7c282', 'cf8254', '8a5a35'], fogo: ['fff0a0', 'ffae34', 'e84537', '763b36'], verde: ['d8ffb0', '8fcf7a', '4f8f4a', '2f5a35'], sombrio: ['c9a8ff', '8a6aa8', '5a3f78', '33224a'], ouro: ['fff3b0', 'ffe27a', 'd9a62e', '8a5a12'] };
function eqTint(x, S, mat) { // mesma regra do tools/na_extra.py: o contorno fica, o resto segue a rampa do material
  const r = (EQ_RAMP[mat] || []).map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]); if (!r.length) return;
  const img = x.getImageData(0, 0, S, S), d = img.data;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 10) continue; const L = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 255000; if (L < .16) continue; const c = r[L > .78 ? 0 : L > .55 ? 1 : L > .33 ? 2 : 3]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
  x.putImageData(img, 0, 0);
}
/* efeito animado que se destrói ao terminar */
function fxPlay(key, x, y, o = {}) {
  const sc = G.scene, k = 'fx_' + key; if (!sc || !NAJ.actors[k]) return null;
  const s = sc.add.sprite(x, y, k, 0).setDepth(o.depth || 4e5);
  if (o.scale) s.setScale(o.scale); if (o.rot !== undefined) s.setRotation(o.rot); if (o.tint) s.setTint(o.tint); if (o.flipX) s.setFlipX(true);
  if (o.alpha) s.setAlpha(o.alpha); if (o.origin) s.setOrigin(o.origin[0], o.origin[1]); if (o.add) s.setBlendMode(Phaser.BlendModes.ADD);
  s.play({ key: k, frameRate: o.fps || 18 });
  s.once('animationcomplete', () => s.destroy());
  if (o.follow) G.fx.push({ upd: () => { if (!s.active) return false; s.setPosition(o.follow.x + (o.dx || 0), o.follow.y + (o.dy || 0)); return true; } });
  return s;
}
/* retrato 38x38 como imagem para a interface */
const faceCache = {};
function faceURL(key, scale = 2) {
  const c0 = faceCache[key + scale]; if (c0) return c0;
  const i = NAJ.faces[key]; if (i === undefined || !G.faceImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 38 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.faceImg, (i % NAJ.faceCols) * 38, Math.floor(i / NAJ.faceCols) * 38, 38, 38, 0, 0, 38 * scale, 38 * scale);
  return (faceCache[key + scale] = c.toDataURL());
}
/* ícone 24x24 de habilidade */
const skCache = {};
function skillURL(name, scale = 2) {
  const k = name + scale; if (skCache[k]) return skCache[k];
  const i = NAJ.skills[name]; if (i === undefined || !G.skillImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 24 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.skillImg, (i % NAJ.skillCols) * 24, Math.floor(i / NAJ.skillCols) * 24, 24, 24, 0, 0, 24 * scale, 24 * scale);
  return (skCache[k] = c.toDataURL());
}
const SKICON = {
  basic_esp: 'Cut', basic_mag: 'OrbLight', basic_arq: 'Arrow', investida: 'Counter', giro: 'Permutation', grito: 'AttackUpgrade', sismo: 'RockSpike',
  fogo: 'Fireball', gelo: 'BookIce', raio: 'BookThunder', meteoro: 'Explosion', multi: 'Shuriken', rolar: 'Camouflage', perfura: 'Kunai', chuva: 'BookWind',
  egide: 'DefenseUpgrade', furia: 'Death', inferno: 'OrbFire', prisao: 'OrbWater', armadilha: 'Hook', arcana: 'MagicWeapon',
  ferro: 'Armor', sangue: 'Heal', afiada: 'Upgrade', mente: 'Mist', foco: 'BookLight', escudo: 'Guard', aguia: 'Vision', leve: 'Boot', veneno: 'Alchemy',
  vigor: 'Sun', fluxo: 'Moon', olho: 'LuckUpgrade', brasa: 'BookFire', coracao: 'Snow', tempestade: 'Rain', presenca: 'Helmet', bandeira: 'Sing',
  inabalavel: 'BookRock', predador: 'Amulet', vento: 'OrbPlant', certeiro: 'BookDarkness'
};

/* retratos e ícones novos na interface */
for (const k in NPCS) if (ART.npc[k]) NPCS[k].spr = 'face:' + ART.npc[k];
for (const k in CLASSES) { CLASSES[k].sprite = 'face:' + ART.cls[k]; if (SKICON['basic_' + k]) CLASSES[k].basic.icon = 'sk:' + SKICON['basic_' + k]; }
for (const k in SK) if (SKICON[k]) SK[k].icon = 'sk:' + SKICON[k];
for (const k in MOBS) if (ART.mob[k] && NAJ.faces[ART.mob[k]] !== undefined) MOBS[k].ico = 'face:' + ART.mob[k];

/* ---------- visual do herói conforme o equipamento ----------
   Cada classe tem poucas cores de roupa. Elas são trocadas pela cor do material equipado, por faixa do corpo:
   cabeça (linhas 0–7 de cada quadro), corpo (8–12) e pés (13–15). Conjunto lendário completo troca o personagem. */
const HERO_PAL = {
  knight: { '8d977f': 0, '5f7160': 1, '4e484a': 2, '3b3643': 2 },
  mage: { '5f7160': 0, '4e484a': 1 },
  hunter: { 'd14b34': 0, '8f3e56': 1, '4a5270': 2, '548789': 1 }
};
const MAT_RAMP = {
  placas: [null, ['e0a060', 'b06a35', '6e3f22'], ['b8bec8', '7d8592', '4a505c'], ['eef4fb', 'a9b8cc', '6b7a90'], ['7fe0c8', '3a9d8f', '1f5a5a'], ['ffe27a', 'd9a62e', '8a5a12']],
  couro: [null, ['c08a5a', '8a5a35', '5a3a22'], ['b0b0b8', '6d6d78', '44444c'], ['8fcf7a', '4f8f4a', '2f5a35'], ['8a6aa8', '5a3f78', '33224a'], ['ffd27a', 'c8862e', '7a4a12']],
  tecido: [null, ['f4ecd8', 'cfc3a8', '8f8370'], ['b8dcf0', '7aa8c8', '4a6a88'], ['f0a8d8', 'c068a8', '7a3a6a'], ['9a7ad0', '5f45a0', '352560'], ['ffe27a', 'e0a030', '9a6010']]
};
const HERO_GOLD = { esp: 'knight_gold', mag: 'sorc_orange', arq: 'ninja_green' };
function heroLook() { // { base, sig, parts: {cabeca: [fam, t], ...} }
  const base = ART.cls[P.cls], parts = {};
  for (const s of ['cabeca', 'corpo', 'pes']) { const it = itemByUid(P.eq[s]); const m = it && /^(placas|couro|tecido)_\w+_(\d)$/.exec(it.key); if (m) parts[s] = [m[1], +m[2]]; else if (it && GEAR[it.key] && GEAR[it.key].sx) parts[s] = SETX[GEAR[it.key].sx].look.slice(); }
  const full5 = ['cabeca', 'corpo', 'pes'].every(s => parts[s] && parts[s][1] === 5);
  if (full5) return { base: HERO_GOLD[P.cls], sig: HERO_GOLD[P.cls], parts: {} };
  const sig = base + ':' + ['cabeca', 'corpo', 'pes'].map(s => parts[s] ? parts[s].join('') : '-').join(',');
  return { base, sig, parts };
}
function heroTexture(scene) {
  const L = heroLook(); if (!Object.keys(L.parts).length) return L.base;
  const key = 'hero_' + L.sig.replace(/[^\w]/g, '_'); if (scene.textures.exists(key)) return key;
  const src = scene.textures.get(L.base).getSourceImage(), c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const x = c.getContext('2d'); x.drawImage(src, 0, 0); const img = x.getImageData(0, 0, c.width, c.height), d = img.data, pal = HERO_PAL[L.base];
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const hex = ((1 << 24) | (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]).toString(16).slice(1), tone = pal[hex]; if (tone === undefined) continue;
    const ly = ((i / 4) / c.width | 0) % 16, part = ly <= 7 ? 'cabeca' : ly <= 12 ? 'corpo' : 'pes', p = L.parts[part]; if (!p) continue;
    const col = MAT_RAMP[p[0]][p[1]][tone]; d[i] = parseInt(col.slice(0, 2), 16); d[i + 1] = parseInt(col.slice(2, 4), 16); d[i + 2] = parseInt(col.slice(4, 6), 16);
  }
  x.putImageData(img, 0, 0);
  scene.textures.addSpriteSheet(key, c, { frameWidth: 16, frameHeight: 16 });
  NAJ.actors[key] = Object.assign({}, NAJ.actors[L.base]);
  const rows = Math.min(4, NAJ.actors[key].h / 16);
  for (let dd = 0; dd < 4; dd++) scene.anims.create({ key: key + '_w' + dd, frames: [...Array(rows)].map((_, r) => ({ key, frame: r * 4 + dd })), frameRate: 8, repeat: -1 });
  return key;
}
function refreshHero() { const sc = G.scene; if (!sc || !P || !P.sprite || !P.sprite.active) return; const k = heroTexture(sc); if (P.sprite.akey !== k) { P.sprite.setTexture(k, 0); P.sprite.akey = k; P.sprite.amode = ''; } }
