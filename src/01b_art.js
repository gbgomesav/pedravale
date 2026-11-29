/* ===== Arte: pacote Ninja Adventure (pixel-boy, CC0) — atores animados, efeitos e cenários ===== */
const NAJ = ATLAS.na;
const ART = {
  cls: { esp: 'knight', mag: 'mage', arq: 'hunter' },
  npc: { lucia: 'princess', bruno: 'smith', rosa: 'oldwoman', iris: 'herbal', tiao: 'lumber', rui: 'samurai', otto: 'sultan', ze: 'oldman', ana: 'farmer', vera: 'ranger' },
  mob: {
    gosma: 'slime_g', gosma_grande: 'slime_e', lodo: 'slime_b', rato: 'mouse', javali: 'boar', vespa: 'bug', lobo: 'wolf', lobo_alfa: 'wolf',
    cogumelo: 'mushroom', aranha: 'spider', toco: 'bamboo', duende: 'racoon', morcego: 'bat', golem: 'statue', toupeira: 'mole', sapo: 'frog2',
    bruxa: 'shaman', croc: 'lizard', wisp: 'flam2', esq_escudo: 'skeleton', esq_arco: 'skeldemon', espectro: 'spirit', necro: 'vampire',
    ciclope: 'cyclope', demonio: 'beast', rei_gosma: 'giantslime', mae_aranha: 'spider_y', golem_antigo: 'goldstatue', bruxa_mae: 'giantfrog', lich: 'sorcerer'
  },
  mobTint: { lobo_alfa: 0xd9b8ff },
  mobScale: { rei_gosma: .34, bruxa_mae: .46 }, // chefes com folhas grandes (62 e 40 px): ficam em escala 1
  crownY: { rei_gosma: 22, lich: 15 }, // altura da cabeça para apoiar a coroa
  // árvores 2x2 do TilesetNature: [topo-esq, topo-dir, base-esq, base-dir]
  tree: { round: [0, 1, 24, 25], pine: [2, 3, 26, 27], dead: [4, 5, 28, 29], twisted: [6, 7, 30, 31], oak: [16, 17, 40, 41], moss: [18, 19, 42, 43] },
  node: {
    arvore: { tree: 'round' }, carvalho: { tree: 'oak' }, arvore_escura: { tree: 'twisted' }, arvore_antiga: { tree: 'dead' },
    pedra: { t: 'NN:342', dep: 'NN:448' }, cobre: { t: 'NN:365', dep: 'NN:366' }, ferro: { t: 'NN:340', dep: 'NN:448' }, prata: { t: 'NN:341', dep: 'NN:448' },
    cristal: { t: 'NN:337', dep: 'NN:449' }, runico: { t: 'NN:388', dep: 'NN:390' }, erva_doce: { t: 'NN:249', dep: 'NN:245' }, toco: { t: 'NN:227' }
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
}
function makeAnims(scene) {
  const A = scene.anims;
  for (const [k, a] of Object.entries(NAJ.actors)) {
    if (a.kind === 'char' || a.kind === 'mon') {
      const rows = Math.min(4, a.h / a.fh);
      for (let d = 0; d < 4; d++) if (!A.exists(k + '_w' + d)) A.create({ key: k + '_w' + d, frames: [...Array(rows)].map((_, r) => ({ key: k, frame: r * 4 + d })), frameRate: 8, repeat: -1 });
    } else if (a.kind === 'animal') { if (!A.exists(k + '_w')) A.create({ key: k + '_w', frames: A.generateFrameNumbers(k, { start: 0, end: 1 }), frameRate: 7, repeat: -1 }); }
    else if (a.kind === 'boss') { if (!A.exists(k + '_i')) A.create({ key: k + '_i', frames: A.generateFrameNumbers(k, { start: 0, end: Math.round(a.w / a.fw) - 1 }), frameRate: 7, repeat: -1 }); }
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
  } else if (kind === 'boss') { s.anims.timeScale = moving ? 1.3 : 1; if (dir === 3) s.setFlipX(true); else if (dir === 2) s.setFlipX(false); }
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
  ferro: 'Armor', sangue: 'Heal', afiada: 'Upgrade', mente: 'Mist', foco: 'BookLight', escudo: 'Guard', aguia: 'Vision', leve: 'Boot', veneno: 'Alchemy'
};

/* retratos e ícones novos na interface */
for (const k in NPCS) if (ART.npc[k]) NPCS[k].spr = 'face:' + ART.npc[k];
for (const k in CLASSES) { CLASSES[k].sprite = 'face:' + ART.cls[k]; if (SKICON['basic_' + k]) CLASSES[k].basic.icon = 'sk:' + SKICON['basic_' + k]; }
for (const k in SK) if (SKICON[k]) SK[k].icon = 'sk:' + SKICON[k];
for (const k in MOBS) if (ART.mob[k] && NAJ.faces[ART.mob[k]] !== undefined) MOBS[k].ico = 'face:' + ART.mob[k];
