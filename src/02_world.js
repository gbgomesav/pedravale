/* ===== Mundo: geração de mapas, render, colisão, luz, clima ===== */
/* Cenários: Ninja Adventure (pixel-boy, CC0). Grama 'NL:264', terra com transição automática, água em 13 peças. */
const WATER13 = { tl: 168, t: 169, tr: 170, l: 196, c: 197, r: 198, bl: 224, b: 225, br: 226, itl: 230, itr: 229, ibl: 202, ibr: 201 };
const WATER9 = Object.fromEntries(Object.entries(WATER13).map(([k, v]) => [k, 'NW:' + v]));
const SWAMP9 = Object.fromEntries(Object.entries(WATER13).map(([k, v]) => [k, 'NW:' + (v + 13)]));
const BIOME = {
  vila: { tint: 0, trees: ['round', 'oak'] },
  campina: { tint: 0, trees: ['round', 'oak', 'round'] },
  bosque: { tint: 0xa9c49c, trees: ['pine', 'oak', 'moss', 'pine'], pathTint: 0xd9ccb4 },
  pantano: { tint: 0xc4c094, trees: ['twisted', 'dead', 'moss'], pathTint: 0xb8a68a, swamp: 1 },
  ruinas: { tint: 0xc6c2b2, trees: ['dead', 'pine', 'dead'], pathTint: 0xc8bcac },
  mina: { tint: 0 },
  /* Fase B (10/12/2026): areia laranja com trilhas de areia clara; rocha vulcânica com trilhas de pedra e lagos de lava */
  deserto: { tint: 0, trees: ['palm', 'palm2'], bush: ['NX:40', 'NX:52', 'NX:64', 'NS:188'], sand: 1 },
  vulcao: { tint: 0, trees: ['dead'], bush: ['NV:164', 'NV:167', 'NV:261', 'NV:262', 'NV:263'], lava: 1 }
};
/* areia: base lisa com 7% de detalhes (os detalhes ficam no meio do ladrilho, então não aparecem cortados) */
function sandTile(x, y) { const h = hash2(x, y, 21); return h < .93 ? 'NL:110' : 'NL:' + (111 + Math.min(3, Math.floor((h - .93) / .07 * 4))); }
/* trilha de pedra do vulcão e lagoa do oásis (peças de borda; a lagoa é retangular, então os cantos internos nunca aparecem) */
const COBBLE9 = { tl: 'NV:12', t: 'NV:13', tr: 'NV:14', l: 'NV:44', c: 'NV:45', r: 'NV:46', bl: 'NV:76', b: 'NV:77', br: 'NV:78', itl: 'NV:45', itr: 'NV:45', ibl: 'NV:45', ibr: 'NV:45' };
const OASIS9 = { tl: 'NS:157', t: 'NS:158', tr: 'NS:159', l: 'NS:177', c: 'NS:178', r: 'NS:179', bl: 'NS:197', b: 'NS:198', br: 'NS:199', itl: 'NS:178', itr: 'NS:178', ibl: 'NS:178', ibr: 'NS:178' };
function grassTile(x, y, seed) { const h = hash2(x, y, seed); return h < .9 ? 'NL:264' : 'NL:' + (265 + Math.floor((h - .9) * 40)); }
function autoBits(mask, w, h, x, y) {
  const at = (xx, yy) => xx < 0 || yy < 0 || xx >= w || yy >= h ? 1 : mask[yy * w + xx] ? 1 : 0;
  return at(x, y - 1) | at(x + 1, y) << 1 | at(x, y + 1) << 2 | at(x - 1, y) << 3 | at(x + 1, y - 1) << 4 | at(x + 1, y + 1) << 5 | at(x - 1, y + 1) << 6 | at(x - 1, y - 1) << 7;
}
function blobTile(set, mask, w, h, x, y) { // devolve índice do atlas já resolvido
  const A = ATLAS.auto[set], b = autoBits(mask, w, h, x, y);
  if (b === 255) return A.full[Math.floor(hash2(x, y, 77) * A.full.length)];
  return A.t[b];
}
G.maps = {};

function autotile(mask, w, h, x, y, set) {
  const at = (xx, yy) => xx < 0 || yy < 0 || xx >= w || yy >= h ? 1 : mask[yy * w + xx];
  const n = at(x, y - 1), s = at(x, y + 1), e = at(x + 1, y), wv = at(x - 1, y);
  if (!n && !wv) return set.tl; if (!n && !e) return set.tr; if (!s && !wv) return set.bl; if (!s && !e) return set.br;
  if (!n) return set.t; if (!s) return set.b; if (!wv) return set.l; if (!e) return set.r;
  if (!at(x - 1, y - 1)) return set.itl; if (!at(x + 1, y - 1)) return set.itr; if (!at(x - 1, y + 1)) return set.ibl; if (!at(x + 1, y + 1)) return set.ibr;
  return set.c;
}
function thin(mask, w, h) { // remove pontas de 1 tile que o autotile não cobre
  for (let it = 0; it < 4; it++) {
    let ch = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (!mask[i]) continue;
      if ((!mask[i - 1] && !mask[i + 1]) || (!mask[i - w] && !mask[i + w])) { mask[i] = 0; ch = 1; }
    }
    if (!ch) break;
  }
}

function newMap(id, w, h) {
  const n = w * h;
  return { id, w, h, ground: new Array(n).fill('NL:264'), gtint: new Uint32Array(n), props: new Array(n).fill(null), ptint: new Uint32Array(n), over: new Array(n).fill(null), solid: new Uint8Array(n), water: new Uint8Array(n),
    path: new Uint8Array(n), nodes: [], camps: [], exits: [], npcs: [], stations: [], plots: [], lights: [], signs: [], waystone: null, arena: null, spawn: null, overG: new Int32Array(n), ogN: 0 };
}
const idx = (m, x, y) => y * m.w + x;
function inb(m, x, y) { return x >= 0 && y >= 0 && x < m.w && y < m.h; }
function setProp(m, x, y, f, solid = 1, tint = 0) { if (!inb(m, x, y)) return; const i = idx(m, x, y); m.props[i] = f; m.ptint[i] = tint; if (solid) m.solid[i] = 1; }
function free(m, x, y, pad = 0) {
  for (let yy = y - pad; yy <= y + pad; yy++) for (let xx = x - pad; xx <= x + pad; xx++) {
    if (!inb(m, xx, yy)) return false; const i = idx(m, xx, yy);
    if (m.solid[i] || m.water[i] || m.props[i] || m.over[i] || m.path[i] === 2) return false;
  }
  return true;
}
function carvePath(m, ax, ay, bx, by, r, rnd, wiggle = 6) {
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay));
  const mx = (ax + bx) / 2 + (rnd() - .5) * wiggle * 2, my = (ay + by) / 2 + (rnd() - .5) * wiggle * 2;
  for (let s = 0; s <= steps; s++) {
    const t = s / steps, x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx, y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by;
    for (let yy = Math.round(y - r); yy <= Math.round(y + r); yy++) for (let xx = Math.round(x - r); xx <= Math.round(x + r); xx++)
      if (inb(m, xx, yy) && Math.hypot(xx - x, yy - y) <= r + .3) { const i = idx(m, xx, yy); if (!m.water[i]) m.path[i] = 1; }
  }
}
function exitPos(m, d) {
  const cx = Math.floor(m.w / 2), cy = Math.floor(m.h / 2);
  if (d === 'n') return { x: cx, y: 1, ix: cx, iy: 5 }; if (d === 's') return { x: cx, y: m.h - 2, ix: cx, iy: m.h - 6 };
  if (d === 'w') return { x: 1, y: cy, ix: 5, iy: cy }; return { x: m.w - 2, y: cy, ix: m.w - 6, iy: cy };
}
const OPP = { n: 's', s: 'n', e: 'w', w: 'e' };

function genOutdoor(id) {
  const R = REGIONS[id], B = BIOME[R.biome], m = newMap(id, R.w, R.h), rnd = mulberry(id.length * 991 + id.charCodeAt(0) * 37);
  const W = m.w, H = m.h, seed = id.charCodeAt(1) * 13;
  // água
  const lakes = R.biome === 'pantano' ? 9 : R.biome === 'campina' ? 2 : R.biome === 'bosque' ? 2 : R.biome === 'vulcao' ? 7 : 0;
  for (let k = 0; k < lakes; k++) {
    const cx = 10 + rnd() * (W - 20), cy = 10 + rnd() * (H - 20), rx = 3 + rnd() * (R.biome === 'pantano' ? 5 : 4), ry = 2.5 + rnd() * 3.5;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + (vnoise(x / 3, y / 3, seed) - .5) * .6;
      if (d < 1) m.water[idx(m, x, y)] = 1;
    }
  }
  if (B.sand) { // oásis: até 4 lagoas retangulares longe das bordas e umas das outras
    m.pools = [];
    for (let tries = 0; tries < 300 && m.pools.length < 4; tries++) {
      const w = 3 + Math.floor(rnd() * 3), h = 3 + Math.floor(rnd() * 2), x = 8 + Math.floor(rnd() * (W - 16 - w)), y = 8 + Math.floor(rnd() * (H - 16 - h));
      if (m.pools.some(p => x < p.x + p.w + 7 && p.x < x + w + 7 && y < p.y + p.h + 7 && p.y < y + h + 7)) continue;
      m.pools.push({ x, y, w, h });
    }
    for (const p of m.pools) for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) m.water[idx(m, x, y)] = 1;
  }
  // saídas e trilhas
  const ex = EXITS[id];
  const hub = { x: Math.floor(W / 2 + (rnd() - .5) * 10), y: Math.floor(H / 2 + (rnd() - .5) * 8) };
  for (const [d, to] of Object.entries(ex)) {
    const p = exitPos(m, d);
    for (let k = -2; k <= 2; k++) { const xx = d === 'n' || d === 's' ? p.x + k : p.x, yy = d === 'n' || d === 's' ? p.y : p.y + k; for (let j = -1; j <= 1; j++) { const a = d === 'n' || d === 's' ? [xx, yy + j] : [xx + j, yy]; if (inb(m, a[0], a[1])) m.water[idx(m, a[0], a[1])] = 0; } }
    for (let yy = p.iy - 5; yy <= p.iy + 5; yy++) for (let xx = p.ix - 5; xx <= p.ix + 5; xx++) if (inb(m, xx, yy) && Math.hypot(xx - p.ix, yy - p.iy) <= 4.5) m.water[idx(m, xx, yy)] = 0; // chegada e pedra-guia nunca na água ou na lava
    carvePath(m, p.x, p.y, hub.x, hub.y, 1.4, rnd);
    m.exits.push({ d, to, x: p.x, y: p.y, ix: p.ix, iy: p.iy });
  }
  // arena do chefe
  const bossSide = { campina: 'e', bosque: 'n', pantano: 'e', ruinas: 'n', deserto: 'e', vulcao: 'n' }[id];
  if (R.boss) {
    const bp = exitPos(m, bossSide), ax = bossSide === 'e' ? W - 14 : bossSide === 'w' ? 13 : Math.floor(W / 2), ay = bossSide === 'n' ? 13 : bossSide === 's' ? H - 14 : Math.floor(H / 2);
    m.arena = { x: ax, y: ay, r: 8 };
    for (let y = ay - 9; y <= ay + 9; y++) for (let x = ax - 9; x <= ax + 9; x++) if (inb(m, x, y) && Math.hypot(x - ax, y - ay) <= 8.5) m.water[idx(m, x, y)] = 0;
    carvePath(m, hub.x, hub.y, ax, ay, 1.4, rnd);
  }
  if (m.pools) m.pools = m.pools.filter(p => { // lagoa cortada pela arena some inteira (pedaço de lagoa ficaria com a borda errada)
    let cut = false; for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) if (!m.water[idx(m, x, y)]) cut = true;
    if (cut) for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) m.water[idx(m, x, y)] = 0;
    return !cut;
  });
  if (R.biome === 'ruinas' || R.biome === 'campina' || R.biome === 'deserto') // praças de terra batida (no deserto, areia clara)
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) if (fbm(x / 6, y / 6, seed) > (R.biome === 'ruinas' ? .62 : R.biome === 'deserto' ? .6 : .7)) m.path[idx(m, x, y)] = 1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m.water[idx(m, x, y)]) m.path[idx(m, x, y)] = 0;
  thin(m.water, W, H); thin(m.path, W, H);
  // chão
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(m, x, y);
    m.ground[i] = B.sand ? sandTile(x, y) : B.lava ? 'NV:34' : grassTile(x, y, seed); m.gtint[i] = B.tint;
    if (m.path[i]) { m.ground[i] = B.sand ? blobTile('sand', m.path, W, H, x, y) : B.lava ? autotile(m.path, W, H, x, y, COBBLE9) : blobTile('dirt', m.path, W, H, x, y); m.gtint[i] = B.pathTint || 0; }
    if (m.water[i]) {
      if (B.sand) m.props[i] = autotile(m.water, W, H, x, y, OASIS9); // lagoa por cima da areia (os cantos da lagoa são arredondados)
      else if (B.lava) m.ground[i] = blobTile('lava', m.water, W, H, x, y);
      else { m.ground[i] = autotile(m.water, W, H, x, y, B.swamp ? SWAMP9 : WATER9); m.gtint[i] = B.swamp ? 0 : B.tint; }
      m.solid[i] = 1;
    }
  }
  if (B.lava) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m.water[idx(m, x, y)] && hash2(x, y, 31) < .1) m.lights.push({ x, y, r: 30, flick: 1 }); // a lava brilha no escuro
    for (let k = 0, n = Math.round(W * H / 110); k < n; k++) { // rachaduras no chão: sempre o desenho inteiro (3x2)
      const x = 2 + Math.floor(rnd() * (W - 6)), y = 2 + Math.floor(rnd() * (H - 5)), set = rnd() < .35 ? [108, 109, 110, 140, 141, 142] : [172, 173, 174, 204, 205, 206];
      let ok = true; for (let j = 0; j < 6 && ok; j++) if (m.ground[idx(m, x + j % 3, y + (j / 3 | 0))] !== 'NV:34') ok = false;
      if (ok) for (let j = 0; j < 6; j++) m.ground[idx(m, x + j % 3, y + (j / 3 | 0))] = 'NV:' + set[j];
    }
  }
  borderForest(m, B, seed);
  for (const e of m.exits) { // marcações das saídas
    m.signs.push({ x: e.ix + (e.d === 'n' || e.d === 's' ? 3 : 0), y: e.iy + (e.d === 'e' || e.d === 'w' ? -3 : 0), text: `${REGIONS[e.to].name}`, sub: REGIONS[e.to].sub });
  }
  // arena: anel decorativo
  if (m.arena) {
    const a = m.arena, deco = R.biome === 'ruinas' ? 'ND:27' : R.biome === 'pantano' ? 'NN:390' : R.biome === 'deserto' ? 'NX:40' : R.biome === 'vulcao' ? 'NV:261' : 'NN:342';
    for (let k = 0; k < 14; k++) {
      const t = k / 14 * Math.PI * 2, x = Math.round(a.x + Math.cos(t) * 9), y = Math.round(a.y + Math.sin(t) * 9);
      if (inb(m, x, y) && !m.path[idx(m, x, y)] && !m.water[idx(m, x, y)]) setProp(m, x, y, deco, 1);
    }
  }
  // detalhes do bioma
  if (R.biome === 'ruinas') {
    for (let k = 0; k < 26; k++) {
      const x = 4 + Math.floor(rnd() * (W - 8)), y = 4 + Math.floor(rnd() * (H - 8)), len = 2 + Math.floor(rnd() * 5), hor = rnd() < .5;
      for (let j = 0; j < len; j++) { const xx = hor ? x + j : x, yy = hor ? y : y + j; if (free(m, xx, yy) && !near(m, xx, yy, 4)) setProp(m, xx, yy, j === 0 || j === len - 1 ? 'ND:27' : 'ND:44', 1); }
    }
    for (let k = 0; k < 30; k++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y) && free(m, x, y - 1) && !near(m, x, y, 4)) { setProp(m, x, y, 'NH:693', 1); m.over[idx(m, x, y - 1)] = 'NH:660'; } }
  }
  if (R.biome === 'pantano') for (let k = 0; k < 40; k++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (treeOk(m, x, y) && !near(m, x, y, 3) && !near(m, x + 1, y, 3)) placeTree(m, x, y, pick(['twisted', 'dead'])); }
  // ponto de chegada / pedra-guia
  const first = m.exits[0];
  m.waystone = { x: first.ix + (first.d === 'n' || first.d === 's' ? -3 : 0), y: first.iy + (first.d === 'e' || first.d === 'w' ? 3 : 0) };
  setProp(m, m.waystone.x, m.waystone.y, 'ND:43', 1); m.lights.push({ x: m.waystone.x, y: m.waystone.y, r: 40 });
  // acampamentos
  const camps = [], specs = R.camps;
  for (let tries = 0, k = 0; tries < 2000 && camps.length < 17; tries++) {
    const x = 6 + Math.floor(rnd() * (W - 12)), y = 6 + Math.floor(rnd() * (H - 12));
    if (!free(m, x, y, 1)) continue;
    if (m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 10)) continue;
    if (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 13) continue;
    if (camps.some(c => Math.hypot(c.x - x, c.y - y) < 9)) continue;
    camps.push({ x, y, spec: specs[k++ % specs.length] });
  }
  m.camps = camps;
  // nós de coleta
  const reserve = (x, y) => camps.some(c => Math.hypot(c.x - x, c.y - y) < 2.5) || m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 4) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 9.5) || Math.hypot(m.waystone.x - x, m.waystone.y - y) < 2;
  for (const [type, count] of Object.entries(R.nodes)) {
    const N = NODES[type]; let placed = 0;
    for (let tries = 0; tries < 4000 && placed < count; tries++) {
      let x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6));
      if (N.water) { // borda da água
        const i = idx(m, x, y); if (!m.water[i]) continue;
        if (!(free(m, x + 1, y) || free(m, x - 1, y) || free(m, x, y + 1) || free(m, x, y - 1))) continue;
        if (m.nodes.some(o => Math.hypot(o.x - x, o.y - y) < 5)) continue;
      } else {
        if (!free(m, x, y) || reserve(x, y)) continue;
        if (ART.node[type] && ART.node[type].tree && (!treeOk(m, x, y) || reserve(x + 1, y))) continue;
        if (N.solid && (m.path[idx(m, x, y + 1)] || m.path[idx(m, x, y - 1)])) continue;
        if (type === 'arvore' || type === 'carvalho' || type === 'arvore_escura') { // agrupar árvores em bosquetes
          if (fbm(x / 9, y / 9, seed + 1) < (R.biome === 'bosque' ? .35 : .5) && rnd() < .7) continue;
        }
      }
      addNode(m, type, x, y); placed++;
    }
  }
  if (m.pools) for (const p of m.pools) { // 2 a 3 palmeiras em volta de cada lagoa
    let n = 0;
    for (let k = 0; k < 40 && n < 3; k++) {
      const s = Math.floor(rnd() * 4), x = s < 2 ? p.x - 2 + Math.floor(rnd() * (p.w + 3)) : s === 2 ? p.x - 3 : p.x + p.w + 1, y = s === 0 ? p.y - 1 : s === 1 ? p.y + p.h + 2 : p.y + 1 + Math.floor(rnd() * p.h);
      if (treeOk(m, x, y) && !reserve(x, y) && !reserve(x + 1, y) && !m.path[idx(m, x, y)] && !m.path[idx(m, x + 1, y)]) { addNode(m, 'palmeira', x, y); n++; }
    }
  }
  if (R.biome === 'bosque') { // bosque denso: mais carvalhos em manchas
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++)
      if (fbm(x / 6, y / 6, seed + 9) > .66 && hash2(x, y, 11) < .4 && treeOk(m, x, y) && !reserve(x, y) && !reserve(x + 1, y) && !m.path[idx(m, x, y + 1)] && !m.path[idx(m, x + 1, y + 1)]) addNode(m, 'carvalho', x, y);
  }
  placeDecor(m, R.biome, rnd, (x, y) => reserve(x, y) || camps.some(c => Math.hypot(c.x - x, c.y - y) < 4) || m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 6) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 11) || Math.hypot(m.waystone.x - x, m.waystone.y - y) < 3);
  scatterDecor(m, R.biome, rnd);
  m.spawn = { x: first.ix, y: first.iy };
  m.name = R.name; m.biome = R.biome;
  placeDungeonMouth(m); // entrada da masmorra (Bosque, Ruínas e Cratera)
  return m;
}
function near(m, x, y, d) { return m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < d) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 10) || m.path[idx(m, x, y)]; }
function treeOk(m, x, y) {
  if (!inb(m, x + 1, y) || !inb(m, x, y - 1) || !free(m, x, y) || !free(m, x + 1, y)) return false;
  for (let dx = 0; dx < 2; dx++) { const i = idx(m, x + dx, y - 1); if (m.props[i] || m.over[i] || m.solid[i]) return false; }
  return true;
}
const TREE_NODE = { vila: 'arvore', campina: 'arvore', bosque: 'carvalho', pantano: 'arvore_escura', ruinas: 'arvore_antiga', deserto: 'palmeira', vulcao: 'arvore_antiga' };
const tk = v => typeof v === 'string' ? v : 'NN:' + v; // quadro da árvore: número = folha da natureza; texto = qualquer folha (palmeira do deserto)
function placeTree(m, x, y, kind, asNode = true) { // árvore 2x2: base sólida na camada de objetos, copa por cima dos personagens; toda árvore pode ser cortada
  const T = ART.tree[kind];
  if (asNode) { const type = TREE_NODE[m.id] || 'arvore'; m.nodes.push({ type, x, y, hits: NODES[type].hits || 1, depleted: 0, regrow: 0, w: 2, tree: kind }); }
  setProp(m, x, y, tk(T[2]), 1); setProp(m, x + 1, y, tk(T[3]), 1);
  const g = ++m.ogN; // a copa inteira é um objeto só (some junta quando o herói passa por trás)
  if (inb(m, x, y - 1)) { m.over[idx(m, x, y - 1)] = tk(T[0]); m.overG[idx(m, x, y - 1)] = g; }
  if (inb(m, x + 1, y - 1)) { m.over[idx(m, x + 1, y - 1)] = tk(T[1]); m.overG[idx(m, x + 1, y - 1)] = g; }
}
/* objeto alto: base sólida nos objetos e as partes de cima na camada de cima, como um grupo só. parts: [[dx, dy, quadro, camada]] */
function placeTall(m, x, y, parts, solid = 1) {
  const g = ++m.ogN;
  for (const [dx, dy, f, layer] of parts) { const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) continue; const i = idx(m, X, Y); if (layer === 'over') { m.over[i] = f; m.overG[i] = g; } else { m.props[i] = f; if (solid) m.solid[i] = 1; } }
}
function borderForest(m, B, seed) {
  const W = m.w, H = m.h;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = Math.min(x, y, W - 1 - x, H - 1 - y), i = idx(m, x, y); if (e <= 1 && !m.path[i]) m.solid[i] = 1; }
  for (let gy = 1; gy < H; gy += 2) for (let gx = 0; gx < W - 1; gx += 2) {
    const e = Math.min(gx, gy - 1, W - 2 - gx, H - 1 - gy);
    if (e > 2 || (e === 2 && hash2(gx, gy, 5) < .5)) continue;
    let ok = true;
    for (const [dx, dy] of [[0, 0], [1, 0], [0, -1], [1, -1]]) { const xx = gx + dx, yy = gy + dy; if (!inb(m, xx, yy)) continue; const i = idx(m, xx, yy); if (m.path[i] || m.water[i] || m.props[i] || m.over[i]) ok = false; }
    if (!ok) continue;
    placeTree(m, gx, gy, B.trees[Math.floor(hash2(gx, gy, seed + 3) * B.trees.length)]);
  }
  // cantos que sobraram na borda: arbustos (nada de parede invisível)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = idx(m, x, y); if (m.solid[i] && !m.water[i] && !m.props[i] && !m.over[i]) setProp(m, x, y, B.bush ? B.bush[Math.floor(hash2(x, y, 9) * B.bush.length)] : hash2(x, y, 9) < .5 ? 'NN:241' : 'NN:240', 1); }
}
function scatterDecor(m, biome, rnd) { // flores, tufos e juncos que não bloqueiam
  const pool = { campina: ['NN:265', 'NN:266', 'NN:244', 'NN:245', 'NN:249', 'NN:270'], bosque: ['NN:244', 'NN:245', 'NN:249', 'NN:276', 'NN:277', 'NN:300'],
    pantano: ['NN:247', 'NN:250', 'NN:245', 'NN:301'], ruinas: ['NN:244', 'NN:447', 'NN:448', 'NN:245'], vila: ['NN:265', 'NN:266', 'NN:267', 'NN:244', 'NN:270'],
    deserto: ['NS:236', 'NS:238', 'NS:239', 'NS:188', 'NX:64'] }[biome]; /* vulcão: as rachaduras do chão fazem esse papel */ /* NN:264 (flor amarela) é só da Erva-doce */
  if (!pool) return;
  const n = Math.round(m.w * m.h * (biome === 'deserto' ? .012 : .035));
  for (let k = 0; k < n; k++) {
    const x = 2 + Math.floor(rnd() * (m.w - 4)), y = 2 + Math.floor(rnd() * (m.h - 4)), i = idx(m, x, y);
    if (m.path[i] || m.water[i] || m.props[i] || m.solid[i] || m.over[i] || m.plots.some(p => p.x === x && p.y === y)) continue;
    m.props[i] = pool[Math.floor(rnd() * pool.length)]; m.deco = m.deco || new Uint8Array(m.w * m.h); m.deco[i] = 1;
  }
}
/* objetos de cenário por região (ajuste 10/12/2026, item 4). Partes: [dx, dy, quadro, 'over' = por cima do herói].
   [quantidade, partes, sólido]. Só entram onde a base tem 1 tile livre em volta: nunca em trilha, água, saída, arena, acampamento, nó ou pedra-guia */
const COL = (a, b, c) => [[0, -2, 'NT:' + a, 'over'], [0, -1, 'NT:' + b, 'over'], [0, 0, 'NT:' + c]];
/* carimbo w×h de uma folha com `cols` colunas, começando no quadro i0; as `top` linhas de cima vão por cima do herói, a última linha é a base */
const STAMP = (sh, i0, w, h, cols, top) => { const o = []; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) o.push(r < top ? [c, r - h + 1, sh + ':' + (i0 + r * cols + c), 'over'] : [c, r - h + 1, sh + ':' + (i0 + r * cols + c)]); return o; };
const DECOR_OBJ = {
  campina: [[3, [[0, -1, 'NE:48', 'over'], [1, -1, 'NE:49', 'over'], [0, 0, 'NE:64'], [1, 0, 'NE:65']]], [5, [[0, -1, 'NE:76', 'over'], [0, 0, 'NE:92']]], [6, [[0, 0, 'NE:56']]], [4, [[0, 0, 'NE:0']]],
    [3, [[0, -1, 'NE:80', 'over'], [0, 0, 'NE:96']]], [3, [[0, 0, 'NE:6']]]],
  bosque: [[6, [[0, -1, 'NA:64', 'over'], [0, 0, 'NA:84']]], [5, [[0, 0, 'NA:229'], [1, 0, 'NA:230']]], [4, [[0, 0, 'NA:147']]], [4, [[0, 0, 'NA:148']]],
    [3, [[0, 0, 'NA:66']]], [3, [[0, 0, 'NA:67']]], [3, [[0, 0, 'NA:69']]], [2, [[0, -1, 'NA:62', 'over'], [0, 0, 'NA:82']]]],
  pantano: [[2, [[0, -2, 'NA:129', 'over'], [1, -2, 'NA:130', 'over'], [0, -1, 'NA:149', 'over'], [1, -1, 'NA:150', 'over'], [0, 0, 'NA:169'], [1, 0, 'NA:170']]],
    [5, [[0, -1, 'NA:63', 'over'], [0, 0, 'NA:83']]], [4, [[0, 0, 'NA:86']]], [4, [[0, 0, 'NA:87']]], [3, [[0, 0, 'NA:88']]], [4, [[0, 0, 'NA:166']]], [2, [[0, -1, 'NA:60', 'over'], [1, -1, 'NA:61', 'over'], [0, 0, 'NA:80'], [1, 0, 'NA:81']]]],
  ruinas: [[8, COL(0, 20, 40)], [6, COL(2, 22, 42)], [6, [[0, 0, 'NT:41']]], [4, [[0, -2, 'NT:4', 'over'], [0, -1, 'NT:24', 'over'], [0, 0, 'NT:44']]],
    [3, [[0, -2, 'NT:241', 'over'], [1, -2, 'NT:242', 'over'], [0, -1, 'NT:261', 'over'], [1, -1, 'NT:262', 'over'], [0, 0, 'NT:281'], [1, 0, 'NT:282']]],
    [1, [[0, -2, 'NT:251', 'over'], [1, -2, 'NT:252', 'over'], [2, -2, 'NT:253', 'over'], [0, -1, 'NT:271'], [1, -1, 'NT:272'], [2, -1, 'NT:273'], [0, 0, 'NT:291'], [1, 0, 'NT:292'], [2, 0, 'NT:293']]],
    [2, [[0, -2, 'NT:128', 'over'], [1, -2, 'NT:129', 'over'], [2, -2, 'NT:130', 'over'], [0, -1, 'NT:148', 'over'], [1, -1, 'NT:149', 'over'], [2, -1, 'NT:150', 'over'], [0, 0, 'NT:168'], [1, 0, 'NT:169'], [2, 0, 'NT:170']]],
    [2, [[0, -2, 'NA:11', 'over'], [1, -2, 'NA:12', 'over'], [2, -2, 'NA:13', 'over'], [0, -1, 'NA:31', 'over'], [1, -1, 'NA:32', 'over'], [2, -1, 'NA:33', 'over'], [0, 0, 'NA:51'], [1, 0, 'NA:52'], [2, 0, 'NA:53']]],
    [1, [[0, -2, 'NA:14', 'over'], [1, -2, 'NA:15', 'over'], [2, -2, 'NA:16', 'over'], [0, -1, 'NA:34', 'over'], [1, -1, 'NA:35', 'over'], [2, -1, 'NA:36', 'over'], [0, 0, 'NA:54'], [1, 0, 'NA:55'], [2, 0, 'NA:56']]],
    [4, [[0, 0, 'NE:36']]], [3, [[0, 0, 'NE:37']]], [3, [[0, 0, 'NE:35']]],
    [5, [[0, 0, 'NT:232']], 0], [5, [[0, 0, 'NT:233']], 0], [4, [[0, 0, 'NT:235']], 0]],
  mina: [[4, [[0, -1, 'NE:48', 'over'], [1, -1, 'NE:49', 'over'], [0, 0, 'NE:64'], [1, 0, 'NE:65']]], [4, [[0, 0, 'NE:0']]], [3, [[0, -1, 'NE:81', 'over'], [0, 0, 'NE:97']]], [3, [[0, 0, 'NE:6']]], [3, [[0, 0, 'NE:33']]]],
  /* Deserto: casas de barro, torre, cúpula, poço, barracas, estátuas, colunas de rocha laranja, caixotes e ossadas */
  deserto: [[3, STAMP('NS', 6, 4, 3, 20, 2)], [3, STAMP('NS', 0, 3, 3, 20, 2)], [2, STAMP('NS', 3, 3, 5, 20, 3)], [3, STAMP('NS', 60, 2, 2, 20, 0)],
    [2, STAMP('NS', 202, 2, 2, 20, 1)], [2, STAMP('NS', 204, 2, 2, 20, 1)], [2, STAMP('NS', 146, 2, 2, 20, 1)], [2, STAMP('NS', 120, 2, 3, 20, 1)], [2, STAMP('NS', 180, 2, 3, 20, 1)],
    [8, [[0, -2, 'NX:41', 'over'], [0, -1, 'NX:53', 'over'], [0, 0, 'NX:65']]], [6, [[0, 0, 'NX:40']]], [5, [[0, 0, 'NX:52']]], [4, [[0, 0, 'NS:226']]], [3, [[0, 0, 'NS:227']]],
    [5, [[0, 0, 'NS:236']], 0], [5, [[0, 0, 'NS:237']], 0], [5, [[0, 0, 'NS:188']], 0]],
  /* Vulcão: picos de rocha (com as pontas, que ficam uma linha acima), pedregulhos, lajes e poças de lava */
  vulcao: [[7, [[1, -2, 'NV:165', 'over'], [2, -2, 'NV:166', 'over'], [0, -1, 'NV:196', 'over'], [1, -1, 'NV:197', 'over'], [2, -1, 'NV:198', 'over'], [0, 0, 'NV:228'], [1, 0, 'NV:229'], [2, 0, 'NV:230']]],
    [6, [[1, -2, 'NV:168', 'over'], [2, -2, 'NV:169', 'over'], [0, -1, 'NV:199', 'over'], [1, -1, 'NV:200', 'over'], [2, -1, 'NV:201', 'over'], [0, 0, 'NV:231'], [1, 0, 'NV:232'], [2, 0, 'NV:233']]],
    [8, [[0, 0, 'NV:164']]], [8, [[0, 0, 'NV:167']]], [5, [[0, 0, 'NV:261']]], [5, [[0, 0, 'NV:262']]], [5, [[0, 0, 'NV:263']]],
    [6, STAMP('NV', 160, 2, 2, 32, 0), 0], [5, STAMP('NV', 162, 2, 2, 32, 0)], [4, [[0, 0, 'NV:226']]], [4, [[0, 0, 'NV:227']]]]
};
function placeDecor(m, biome, rnd, keepOut) {
  const L = DECOR_OBJ[biome]; if (!L || !ATLAS.offsets.NT || !ATLAS.offsets.NV) return 0; let n = 0;
  for (const [count, parts, solid = 1] of L) for (let k = 0, tries = 0; k < count && tries < 400; tries++) {
    const x = 3 + Math.floor(rnd() * (m.w - 7)), y = 4 + Math.floor(rnd() * (m.h - 7));
    let ok = true;
    for (const [dx, dy, , layer] of parts) {
      const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) { ok = false; break; } const i = idx(m, X, Y);
      if (m.path[i] || m.water[i] || m.props[i] || m.over[i] || m.solid[i] || keepOut(X, Y)) { ok = false; break; }
      if (layer !== 'over' && (!free(m, X, Y, 1) || m.nodes.some(o => Math.abs(o.x - X) <= 2 && Math.abs(o.y - Y) <= 2))) { ok = false; break; }
    }
    if (!ok) continue;
    placeTall(m, x, y, parts, solid); if (!solid) { m.deco = m.deco || new Uint8Array(m.w * m.h); m.deco[idx(m, x, y)] = 1; } k++; n++;
  }
  return n;
}
function addNode(m, type, x, y) {
  const N = NODES[type], i = idx(m, x, y);
  const node = { type, x, y, hits: N.hits || 1, depleted: 0, regrow: 0 }, A = ART.node[type] || {};
  m.nodes.push(node);
  if (A.tree) { placeTree(m, x, y, A.tree, false); node.w = 2; node.tree = A.tree; }
  else { m.props[i] = A.t || N.spr; m.ptint[i] = A.t ? A.tint || 0 : N.tint || 0; if (N.solid) m.solid[i] = 1; }
  if (N.glow) m.lights.push({ x, y, r: 22, node });
  return node;
}

function genMine() {
  const id = 'mina', R = REGIONS[id], m = newMap(id, R.w, R.h), rnd = mulberry(777), W = m.w, H = m.h;
  let open = new Uint8Array(W * H);
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) open[y * W + x] = rnd() < .54 ? 1 : 0;
  for (let it = 0; it < 5; it++) {
    const nx = new Uint8Array(W * H);
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
      let c = 0; for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) c += open[(y + yy) * W + x + xx];
      nx[y * W + x] = c >= 5 ? 1 : 0;
    }
    open = nx;
  }
  const carve = (ax, ay, bx, by, r) => { const s = Math.ceil(Math.hypot(bx - ax, by - ay)); for (let k = 0; k <= s; k++) { const t = k / s, x = lerp(ax, bx, t) + Math.sin(t * 9) * 2, y = lerp(ay, by, t); for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const X = Math.round(x + xx), Y = Math.round(y + yy); if (X > 1 && Y > 1 && X < W - 2 && Y < H - 2) open[Y * W + X] = 1; } } };
  const ent = exitPos(m, 'e'), hub = { x: Math.floor(W / 2), y: Math.floor(H / 2) };
  m.arena = { x: 13, y: Math.floor(H / 2), r: 8 };
  carve(W - 2, ent.y, hub.x, hub.y, 2); carve(hub.x, hub.y, m.arena.x, m.arena.y, 2);
  for (let k = 0; k < 6; k++) carve(hub.x, hub.y, 8 + rnd() * (W - 16), 6 + rnd() * (H - 12), 1);
  for (let y = m.arena.y - 8; y <= m.arena.y + 8; y++) for (let x = m.arena.x - 8; x <= m.arena.x + 8; x++) if (Math.hypot(x - m.arena.x, y - m.arena.y) < 8 && x > 1) open[y * W + x] = 1;
  for (let k = -2; k <= 2; k++) for (let j = 0; j < 4; j++) open[(ent.y + k) * W + W - 1 - j] = 1;
  // mantém só a região conectada à entrada
  const keep = new Uint8Array(W * H), st = [[W - 3, ent.y]];
  while (st.length) { const [x, y] = st.pop(), i = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || keep[i] || !open[i]) continue; keep[i] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  // lago subterrâneo
  const lk = { x: hub.x + 8, y: hub.y + 9 };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (keep[i] && ((x - lk.x) / 4) ** 2 + ((y - lk.y) / 2.6) ** 2 < 1) m.water[i] = 1;
  }
  thin(m.water, W, H);
  const patch = new Uint8Array(W * H); // manchas de terra escura no chão de pedra
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (keep[y * W + x] && fbm(x / 5, y / 5, 31) > .6) patch[y * W + x] = 1;
  thin(patch, W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (keep[i]) {
      const h = hash2(x, y, 4); m.ground[i] = h < .9 ? 'NL:429' : 'NL:' + (430 + Math.floor((h - .9) * 40));
      if (patch[i]) m.ground[i] = blobTile('cave', patch, W, H, x, y);
      if (m.water[i]) { m.ground[i] = autotile(m.water, W, H, x, y, SWAMP9); m.gtint[i] = 0xa8c4ff; m.solid[i] = 1; }
    } else { // paredes: face do penhasco logo acima do chão; o resto é o topo da rocha com borda (antes era escuridão e o chão parecia cortado)
      const b1 = y + 1 < H && keep[(y + 1) * W + x], b2 = y + 2 < H && keep[(y + 2) * W + x];
      m.ground[i] = b1 ? 'NR:45' : b2 ? 'NR:25' : null; m.solid[i] = 1;
    }
  }
  if (ATLAS.auto.rock) {
    const rock = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) rock[i] = !keep[i] && m.ground[i] === null ? 1 : 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (rock[i]) { m.ground[i] = blobTile('rock', rock, W, H, x, y); m.gtint[i] = 0x6a6170; } }
  }
  m.exits.push({ d: 'e', to: 'bosque', x: W - 2, y: ent.y, ix: W - 6, iy: ent.y });
  m.signs.push({ x: W - 6, y: ent.y - 3, text: REGIONS.bosque.name, sub: REGIONS.bosque.sub });
  m.waystone = { x: W - 8, y: ent.y + 2 }; setProp(m, m.waystone.x, m.waystone.y, 'ND:43', 1);
  m.lights.push({ x: m.waystone.x, y: m.waystone.y, r: 44 });
  // tochas (braseiros)
  for (let tries = 0, k = 0; tries < 800 && k < 26; tries++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y) && keep[(y - 1) * W + x] === 0 && m.lights.every(l => Math.hypot(l.x - x, l.y - y) > 7)) { setProp(m, x, y, 'fogueira', 1); m.lights.push({ x, y, r: 52, flick: 1 }); k++; } }
  for (let tries = 0, k = 0; tries < 800 && k < 30; tries++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y, 1) && rnd() < .5) { const d = pick(['ND:14', 'NH:511', 'NN:342', 'NN:447', 'ND:15']); setProp(m, x, y, d, d !== 'NN:447'); k++; } }
  const camps = [];
  for (let tries = 0, k = 0; tries < 3000 && camps.length < 15; tries++) {
    const x = 4 + Math.floor(rnd() * (W - 8)), y = 4 + Math.floor(rnd() * (H - 8));
    if (!free(m, x, y, 1) || Math.hypot(x - (W - 6), y - ent.y) < 10 || Math.hypot(x - m.arena.x, y - m.arena.y) < 12 || camps.some(c => Math.hypot(c.x - x, c.y - y) < 8)) continue;
    camps.push({ x, y, spec: R.camps[k++ % R.camps.length] });
  }
  m.camps = camps;
  for (const [type, count] of Object.entries(R.nodes)) {
    const N = NODES[type]; let placed = 0;
    for (let tries = 0; tries < 4000 && placed < count; tries++) {
      const x = 2 + Math.floor(rnd() * (W - 4)), y = 2 + Math.floor(rnd() * (H - 4));
      if (N.water) { if (!m.water[y * W + x] || !(free(m, x + 1, y) || free(m, x - 1, y) || free(m, x, y + 1) || free(m, x, y - 1)) || m.nodes.some(o => o.type === type && Math.hypot(o.x - x, o.y - y) < 4)) continue; }
      else if (!free(m, x, y) || camps.some(c => Math.hypot(c.x - x, c.y - y) < 2.5) || Math.hypot(x - m.arena.x, y - m.arena.y) < 9 || m.solid[(y + 1) * W + x] + m.solid[(y - 1) * W + x] + m.solid[y * W + x + 1] + m.solid[y * W + x - 1] === 0 && rnd() < .7) continue;
      const n = addNode(m, type, x, y); if (type === 'cristal') m.lights.push({ x, y, r: 26, node: n }); placed++;
    }
  }
  placeDecor(m, 'mina', rnd, (x, y) => camps.some(c => Math.hypot(c.x - x, c.y - y) < 4) || Math.hypot(x - (W - 6), y - ent.y) < 8 || Math.hypot(x - m.arena.x, y - m.arena.y) < 11 || Math.hypot(x - m.waystone.x, y - m.waystone.y) < 3);
  m.spawn = { x: W - 6, y: ent.y }; m.name = R.name; m.biome = 'mina';
  return m;
}

function genVillage() {
  const R = REGIONS.vila, m = newMap('vila', R.w, R.h), W = m.w, H = m.h, rnd = mulberry(4242);
  const dirt = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inb(m, x, y)) m.path[idx(m, x, y)] = 1; };
  dirt(14, 10, 37, 28); dirt(37, 18, W - 1, 21); dirt(6, 17, 14, 20); dirt(23, 4, 26, 10); dirt(24, 28, 27, 33); dirt(8, 24, 14, 26); dirt(37, 24, 44, 26); dirt(37, 11, 41, 13);
  // lago do Zé
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (((x - 46) / 4.2) ** 2 + ((y - 33) / 3) ** 2 < 1) m.water[idx(m, x, y)] = 1;
  thin(m.water, W, H); thin(m.path, W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(m, x, y); m.ground[i] = grassTile(x, y, 2);
    if (m.path[i]) m.ground[i] = blobTile('dirt', m.path, W, H, x, y);
    if (m.water[i]) { m.ground[i] = autotile(m.water, W, H, x, y, WATER9); m.solid[i] = 1; }
  }
  // casas (carimbos do TilesetHouse: 2 linhas de telhado + parede com porta)
  const house = (x, y, c0, w) => { for (let r = 0; r < 3; r++) for (let k = 0; k < w; k++) setProp(m, x + k, y + r, 'NH:' + (r * 33 + c0 + k), 1); };
  house(22, 5, 12, 4); house(26, 5, 4, 4); house(5, 5, 0, 4); house(40, 4, 16, 3); house(44, 9, 26, 3);
  house(5, 30, 8, 4); house(31, 31, 23, 3); house(15, 4, 19, 4);
  // estações
  const station = (key, x, y, f, f2, f3) => { setProp(m, x, y, f); if (f2) setProp(m, x + 1, y, f2); if (f3) setProp(m, x + 2, y, f3); m.stations.push({ key, x, y }); };
  station('forja', 9, 11, 'i_Anvil', 'fogueira'); m.lights.push({ x: 10, y: 11, r: 50, flick: 1 });
  station('fornalha', 9, 14, 'ND:38'); m.lights.push({ x: 9, y: 14, r: 40, flick: 1 });
  station('serraria', 6, 24, 'NH:293', 'NH:294'); /* mesa inteira com machado (antes meia mesa + placa) */
  station('cozinha', 39, 10, 'NH:361', 'NH:359'); m.lights.push({ x: 39, y: 10, r: 36, flick: 1 });
  station('alquimia', 42, 26, 'ND:28', 'NH:450');
  station('tear', 30, 27, 'NH:609', 'NH:326', 'NH:327'); /* pano + mesa inteira (antes pano + meia mesa) */
  station('curtume', 33, 27, 'NH:514', 'NH:516');
  station('bancada', 18, 27, 'NH:526', 'NH:527'); /* mesa inteira com ferramentas (antes meia mesa + placa) */
  station('joalheria', 27, 24, 'ND:29', 'NN:385'); /* orbe + bloco de cristal (antes um furo escuro) */ m.lights.push({ x: 27, y: 24, r: 28 });
  // decoração
  setProp(m, 25, 18, 'ND:26'); m.lights.push({ x: 25, y: 18, r: 30 });
  setProp(m, 31, 19, 'NH:102'); m.stations.push({ key: 'quadro', x: 31, y: 19 });
  setProp(m, 20, 23, 'NH:447'); setProp(m, 21, 23, 'NH:446');
  [[14, 10], [37, 10], [14, 28], [37, 28], [24, 30], [8, 18]].forEach(([x, y]) => { setProp(m, x, y, 'fogueira'); m.lights.push({ x, y, r: 46, flick: 1 }); });
  for (let x = 11; x <= 20; x++) setProp(m, x, 31, 'NH:176');
  for (let x = 12; x <= 19; x += 2) for (const y of [33, 35]) { m.plots.push({ x, y }); m.ground[idx(m, x, y)] = 'NL:223'; }
  setProp(m, 9, 33, 'NH:447', 1); setProp(m, 9, 35, 'NH:446', 1); setProp(m, 21, 34, 'NH:515', 1); setProp(m, 22, 36, 'NH:511', 1); setProp(m, 23, 33, 'NH:514');
  for (const [k, n] of Object.entries(NPCS)) m.npcs.push({ id: k, x: n.at[0], y: n.at[1] });
  m.exits.push({ d: 'e', to: 'campina', x: W - 2, y: 19, ix: W - 6, iy: 19 });
  m.signs.push({ x: W - 6, y: 17, text: REGIONS.campina.name, sub: REGIONS.campina.sub });
  m.waystone = { x: 46, y: 22 }; setProp(m, 46, 22, 'ND:43'); m.lights.push({ x: 46, y: 22, r: 40 });
  m.nodes.push({ type: 'pesca_lago', x: 43, y: 33, hits: 3, depleted: 0, regrow: 0 }); m.props[idx(m, 43, 33)] = 'ondas';
  borderForest(m, BIOME.vila, 2);
  const npcNear = (x, y) => m.npcs.some(n => Math.abs(n.x - x) < 3 && Math.abs(n.y - y) < 3);
  [[33, 7], [35, 8], [46, 16], [7, 10], [12, 18], [48, 28], [29, 37], [38, 37], [4, 15], [19, 15], [44, 14]].forEach(([x, y]) => { if (treeOk(m, x, y) && !m.path[idx(m, x, y)] && !m.path[idx(m, x + 1, y)] && !npcNear(x, y)) placeTree(m, x, y, pick(['round', 'oak'])); });
  scatterDecor(m, 'vila', rnd);
  m.spawn = { x: 25, y: 21 }; m.name = R.name; m.biome = 'vila';
  return m;
}
function getMap(id) {
  if (!G.maps[id]) G.maps[id] = id === 'vila' ? genVillage() : id === 'mina' ? genMine() : DUNGEONS[id] ? genDungeon(id) : genOutdoor(id);
  return G.maps[id];
}

/* ---------- colisão ---------- */
function solidAt(px, py) {
  const m = G.map, tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
  if (!inb(m, tx, ty)) return true;
  return m.solid[ty * m.w + tx] === 1;
}
function blocked(x, y, r) { return solidAt(x - r, y - r * .7) || solidAt(x + r, y - r * .7) || solidAt(x - r, y) || solidAt(x + r, y); }
/* move por eixo; com slide, contorna quinas (até 7 px) em vez de travar no canto de uma árvore ou casa */
function moveEnt(e, dx, dy, r, fly, slide) {
  const m = G.map, W = m.w * TILE, H = m.h * TILE;
  if (fly) { e.x = clamp(e.x + dx, 20, W - 20); e.y = clamp(e.y + dy, 24, H - 8); return; }
  let bx = false, by = false;
  if (dx) { if (!blocked(e.x + dx, e.y, r)) e.x += dx; else { e.hitWall = 1; bx = true; } }
  if (dy) { if (!blocked(e.x, e.y + dy, r)) e.y += dy; else { e.hitWall = 1; by = true; } }
  if (!slide) return;
  if (bx && Math.abs(dy) < Math.abs(dx) * .5) nudge(e, 'y', dx, r);
  else if (by && Math.abs(dx) < Math.abs(dy) * .5) nudge(e, 'x', dy, r);
}
function nudge(e, axis, d, r) {
  const step = Math.abs(d);
  for (let k = 1; k <= 7; k++) for (const s of [-1, 1]) {
    const ox = axis === 'x' ? s * k : 0, oy = axis === 'y' ? s * k : 0;
    const tx = e.x + ox + (axis === 'y' ? d : 0), ty = e.y + oy + (axis === 'x' ? d : 0);
    if (!blocked(tx, ty, r) && !blocked(e.x + Math.sign(ox) * Math.min(step, k), e.y + Math.sign(oy) * Math.min(step, k), r)) {
      if (axis === 'y') e.y += s * Math.min(step, k); else e.x += s * Math.min(step, k);
      return true;
    }
  }
  return false;
}
function waterAt(x, y) { const m = G.map, tx = Math.floor(x / 16), ty = Math.floor(y / 16); return inb(m, tx, ty) && m.water[ty * m.w + tx] === 1; }
function los(ax, ay, bx, by) { // água não bloqueia a visão (projéteis passam por cima)
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 6);
  for (let i = 1; i < n; i++) { const t = i / n, x = lerp(ax, bx, t), y = lerp(ay, by, t); if (solidAt(x, y) && !waterAt(x, y)) return false; }
  return true;
}
function tileFree(tx, ty) { const m = G.map; return inb(m, tx, ty) && !m.solid[ty * m.w + tx]; }

/* ---------- render do mapa ---------- */
function buildMapLayers(scene, m) {
  const map = scene.make.tilemap({ tileWidth: 16, tileHeight: 16, width: m.w, height: m.h });
  const ts = map.addTilesetImage('atlas', 'atlas', 16, 16, 0, 0);
  const g = map.createBlankLayer('ground', ts, 0, 0), p = map.createBlankLayer('props', ts, 0, 0), o = map.createBlankLayer('over', ts, 0, 0);
  g.setDepth(0); p.setDepth(1); o.setDepth(3e5); // copas e topos ficam por cima dos personagens
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    const i = y * m.w + x;
    if (m.ground[i] !== null) { const t = g.putTileAt(fr(m.ground[i]), x, y); if (m.gtint[i]) t.tint = m.gtint[i]; }
    if (m.props[i]) { const q = p.putTileAt(fr(m.props[i]), x, y); if (m.ptint[i]) q.tint = m.ptint[i]; }
    if (m.over[i]) o.putTileAt(fr(m.over[i]), x, y);
  }
  scene.groundLayer = g; scene.propLayer = p; scene.overLayer = o; scene.ogA = new Map();
  for (const n of m.nodes) if (n.depleted) setNodeTile(n);
  return map;
}
/* grupos da camada de cima: cada árvore ou objeto alto é um grupo; telhados e topos soltos viram um grupo por bloco ligado */
function overGroups(m) {
  if (m.og) return m.og;
  const n = m.w * m.h, g = m.overG || new Int32Array(n); let k = m.ogN || 0;
  for (let i = 0; i < n; i++) if (m.over[i] && !g[i]) {
    k++; g[i] = k; const st = [i];
    while (st.length) { const j = st.pop(), x = j % m.w, y = (j / m.w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) continue; const q = Y * m.w + X; if (m.over[q] && !g[q]) { g[q] = k; st.push(q); } } }
  }
  const cells = {}; for (let i = 0; i < n; i++) if (g[i]) (cells[g[i]] = cells[g[i]] || []).push(i);
  return (m.og = { g, cells });
}
/* copa semitransparente quando o herói passa por trás: a árvore inteira fica a 50%, com transição de 0,15 s (ajuste 10/12/2026, item 2) */
function fadeCanopy(scene, dt = 1 / 60) {
  const o = scene.overLayer; if (!o || !P || !G.map) return;
  const m = G.map, O = overGroups(m), want = new Map();
  const look = (px, py, rx, a) => { const tx = Math.floor(px / 16), ty = Math.floor((py - 8) / 16); for (let y = ty - 1; y <= ty + 1; y++) for (let x = tx - rx; x <= tx + rx; x++) { if (!inb(m, x, y)) continue; const gid = O.g[y * m.w + x]; if (gid && o.getTileAt(x, y)) want.set(gid, Math.min(want.get(gid) || 1, a)); } };
  look(P.x, P.y, 1, .5);
  for (const mb of G.mobs) if (!mb.dead && mb.state !== 'idle' && mb.state !== 'hidden' && mb.dp < 220) look(mb.x, mb.y, 0, .5); // monstro em combate nunca some sob a copa
  const A = scene.ogA = scene.ogA || new Map(), step = dt / .15 * .5;
  for (const gid of want.keys()) if (!A.has(gid)) A.set(gid, 1);
  for (const [gid, a0] of A) {
    const tgt = want.get(gid) || 1, a = a0 < tgt ? Math.min(tgt, a0 + step) : Math.max(tgt, a0 - step);
    for (const i of O.cells[gid] || []) { const t = o.getTileAt(i % m.w, (i / m.w) | 0); if (t) t.alpha = a; }
    if (a >= 1) A.delete(gid); else A.set(gid, a);
  }
}
function setNodeTile(n) {
  const sc = G.scene; if (!sc || !sc.propLayer) return;
  const N = NODES[n.type], A = ART.node[n.type] || {}, m = G.map, put = (f, x, y) => sc.propLayer.putTileAt(fr(f), x, y);
  if (A.tree || n.tree) {
    const T = ART.tree[n.tree || A.tree];
    if (n.depleted) { put('NN:194', n.x, n.y); put('NN:195', n.x + 1, n.y); sc.overLayer.removeTileAt(n.x, n.y - 1); sc.overLayer.removeTileAt(n.x + 1, n.y - 1); }
    else { put(tk(T[2]), n.x, n.y); put(tk(T[3]), n.x + 1, n.y); sc.overLayer.putTileAt(fr(tk(T[0])), n.x, n.y - 1); sc.overLayer.putTileAt(fr(tk(T[1])), n.x + 1, n.y - 1); }
    return; // tocos continuam sólidos
  }
  if (n.depleted) {
    const stub = N.water ? null : A.dep || (N.prof === 'mineracao' ? 'NN:448' : 'NN:245');
    if (stub) put(stub, n.x, n.y).tint = A.tint || 0xffffff; else sc.propLayer.removeTileAt(n.x, n.y);
    m.solid[n.y * m.w + n.x] = 0;
  } else {
    const t = put(A.t || N.spr, n.x, n.y); t.tint = A.t ? A.tint || 0xffffff : N.tint || 0xffffff;
    if (N.solid) m.solid[n.y * m.w + n.x] = 1;
  }
}

/* ---------- dia/noite, luz, clima ---------- */
const DAY = 720;
function dayPhase() { // 0 = dia pleno, 1 = noite
  const t = (G.clock || 0) % DAY;
  if (t < 450) return 0; if (t < 520) return (t - 450) / 70; if (t < 660) return 1; return 1 - (t - 660) / 60;
}
function isNight() { return dayPhase() > .6; }
function setupLight(scene) {
  if (!scene.textures.exists('light')) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); scene.textures.addCanvas('light', c);
  }
  scene.lightImg = scene.make.image({ x: 0, y: 0, key: 'light', add: false });
  scene.darkRT = null;
}
function updateLight(scene) {
  const cam = scene.cameras.main, m = G.map, base = REGIONS[m.id].dark || 0;
  const storm = G.weather.sand && m.biome === 'deserto' ? .16 : 0;
  const night = dayPhase(), a = m.id === 'mina' || m.dg ? base : clamp(base + night * .62 + storm, 0, .82); // mina e masmorras: escuridão fixa, sem dia e noite
  if (a < .02) { if (scene.darkRT) scene.darkRT.setVisible(false); return; }
  const vw = Math.ceil(cam.width / cam.zoom) + 4, vh = Math.ceil(cam.height / cam.zoom) + 4;
  if (!scene.darkRT || scene.darkRT.width !== vw || scene.darkRT.height !== vh) {
    if (scene.darkRT) scene.darkRT.destroy();
    scene.darkRT = scene.add.renderTexture(0, 0, vw, vh).setOrigin(0).setDepth(5e5);
  }
  const rt = scene.darkRT, ox = Math.floor(cam.worldView.x) - 2, oy = Math.floor(cam.worldView.y) - 2;
  rt.setVisible(true).setPosition(ox, oy);
  rt.clear(); rt.fill(m.id === 'mina' || (m.dg && m.biome !== 'vulcao') ? 0x05060c : m.biome === 'vulcao' ? 0x1c0806 : storm && night < .5 ? 0x4a3010 : 0x0b1030, a);
  const L = scene.lightImg, t = scene.time.now / 1000;
  const put = (x, y, r) => { if (x + r < ox || y + r < oy || x - r > ox + vw || y - r > oy + vh) return; L.setScale(r / 32); rt.erase(L, x - ox, y - oy); };
  for (const l of m.lights) { if (l.node && l.node.depleted) continue; const r = l.r * (l.flick ? 1 + Math.sin(t * 9 + l.x) * .05 : 1); put(l.x * 16 + 8, l.y * 16 + 8, r); }
  if (P && P.sprite && G.mode === 'play') put(P.x, P.y - 6, m.id === 'mina' || m.dg ? 78 : 62); // luz do herói (antes nunca aparecia: lia G.P)
  for (const f of G.fires || []) put(f.x, f.y, 60 + Math.sin(t * 10) * 3);
  for (const pr of G.projs || []) if (pr.glow) put(pr.x, pr.y, 26);
  for (const mb of G.mobs || []) if (mb.def.ai === 'wisp' && !mb.dead) put(mb.x, mb.y - 6, 30);
}
/* partículas simples (retângulos) */
G.parts = [];
function burst(x, y, color, n = 6, spd = 50, up = 40, life = .6, size = 2) {
  const sc = G.scene; if (!sc || G.parts.length > 260) return;
  for (let i = 0; i < n; i++) {
    const r = sc.add.rectangle(x, y, size, size, color).setDepth(4e5);
    G.parts.push({ o: r, vx: rand(-1, 1) * spd, vy: -rand(.2, 1) * up, g: 160, t: 0, life: rand(life * .6, life) });
  }
}
function updateParts(dt) {
  for (let i = G.parts.length - 1; i >= 0; i--) {
    const p = G.parts[i]; p.t += dt; p.vy += p.g * dt; p.o.x += p.vx * dt; p.o.y += p.vy * dt; p.o.alpha = 1 - p.t / p.life;
    if (p.t >= p.life) { p.o.destroy(); G.parts.splice(i, 1); }
  }
}
G.weather = { rain: 0, t: 0 };
function updateWeather(scene, dt) {
  const w = G.weather, m = G.map, cam = scene.cameras.main;
  w.t -= dt;
  if (w.t <= 0) {
    w.t = rand(90, 200); w.rain = ['campina', 'bosque', 'pantano'].includes(m.biome) && chance(m.biome === 'pantano' ? .5 : .25) ? 1 : 0;
    const was = w.sand; w.sand = m.biome === 'deserto' && chance(.35) ? 1 : 0; if (w.sand && !was && G.toast) G.toast('Tempestade de areia! A vista fica mais curta.');
  }
  const v = cam.worldView;
  /* gotas por segundo (antes 3 por quadro: no iPhone de 120 Hz o dobro); só chove onde a chuva pode começar (antes continuava na vila e nas ruínas) */
  if (w.rain && ['campina', 'bosque', 'pantano'].includes(m.biome)) {
    w.acc = (w.acc || 0) + dt * 180; const nd = Math.min(6, Math.floor(w.acc)); w.acc -= nd;
    for (let k = 0; k < nd; k++) {
      const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y - 4, 1, 5, 0xbfd8ff).setDepth(4e5).setAlpha(.55);
      G.parts.push({ o: r, vx: -20, vy: 260, g: 0, t: 0, life: v.height / 260 });
    }
  }
  if (m.biome === 'bosque' && isNight() && Math.random() < dt * 4) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y + Math.random() * v.height, 1, 1, 0xfff27a).setDepth(6e5);
    G.parts.push({ o: r, vx: rand(-6, 6), vy: rand(-6, 6), g: 0, t: 0, life: 2.5 });
  }
  if (m.biome === 'mina' && Math.random() < dt * 3) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y + Math.random() * v.height, 1, 1, 0xa09880).setDepth(4e5).setAlpha(.6);
    G.parts.push({ o: r, vx: rand(-3, 3), vy: 4, g: 0, t: 0, life: 3 });
  }
  if (w.sand && m.biome === 'deserto' && G.parts.length < 220) { // tempestade de areia: grãos na horizontal, no máximo 4 por quadro
    w.sacc = (w.sacc || 0) + dt * 55; const nd = Math.min(4, Math.floor(w.sacc)); w.sacc -= nd;
    for (let k = 0; k < nd; k++) { const r = scene.add.rectangle(v.x - 2, v.y + Math.random() * v.height, rand(2, 4), 1, Math.random() < .5 ? 0xe8c890 : 0xd09860).setDepth(4e5).setAlpha(.6); G.parts.push({ o: r, vx: rand(170, 230), vy: rand(-8, 18), g: 0, t: 0, life: v.width / 170 }); }
  }
  if (m.biome === 'vulcao' && Math.random() < dt * 5) { // brasas subindo e cinza caindo
    const ember = Math.random() < .55, r = scene.add.rectangle(v.x + Math.random() * v.width, ember ? v.bottom : v.y, 1, 1, ember ? 0xff8a3a : 0x9a9088).setDepth(4e5).setAlpha(ember ? .9 : .6);
    G.parts.push({ o: r, vx: rand(-8, 8), vy: ember ? -rand(18, 30) : rand(8, 14), g: 0, t: 0, life: v.height / (ember ? 24 : 11) });
  }
  if ((m.biome === 'bosque' || m.biome === 'campina') && Math.random() < dt * .8) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y, 2, 1, m.biome === 'bosque' ? 0x65a556 : 0xe38628).setDepth(4e5);
    G.parts.push({ o: r, vx: rand(-15, 15), vy: 22, g: 0, t: 0, life: v.height / 22 });
  }
}
