/* ===== Masmorras (ajuste 10/12/2026, itens 12 e 13) =====
   Instância gerada a cada entrada: 6 salas em sequência (entrada, 3 de combate, 1 de desafio e a do chefe) e 50% de chance
   de uma sala de tesouro escondida. As portas fecham quando o herói entra numa sala e só abrem quando ela é vencida.
   O mapa da instância sai de G.maps ao sair; o save nunca guarda o herói dentro dela (volta para a porta, do lado de fora). */
const DG_CHEST_CD = 15 * 60000; // D5: baú do chefe uma vez a cada 15 min por masmorra
const DUNGEONS = {
  dg_toca: { name: 'Toca dos Guaxinins', lv: [8, 12], from: 'bosque', mouth: 0, theme: 'caverna', boss: 'guaxinim_rei', set: 'larapio', par: 420, dark: .55,
    pools: [['duende', 'rato', 'morcego'], ['toupeira', 'morcego', 'rato'], ['duende', 'toupeira', 'morcego']],
    tip: 'Uma toca cheia de guaxinins ladrões. O rei deles guarda tudo o que roubou da vila.' },
  dg_templo: { name: 'Templo Esquecido', lv: [18, 22], from: 'ruinas', mouth: 0, theme: 'templo', boss: 'samurai_rubro', set: 'guardiao', par: 480, dark: .45,
    pools: [['esq_escudo', 'esq_arco', 'espectro'], ['golem', 'esq_arco', 'espectro'], ['esq_escudo', 'golem', 'esq_arco']],
    tip: 'Um templo tomado por esqueletos. Dois samurais ainda guardam o salão principal.' },
  dg_tengu: { name: 'Ninho do Tengu', lv: [28, 30], from: 'vulcao', mouth: 1, theme: 'vulcao', boss: 'tengu_rubro', set: 'tengu', par: 540, dark: .4,
    pools: [['chama', 'lagarto_magma', 'tengu_menor'], ['fera_brasa', 'tengu_menor', 'dragaozinho'], ['tengu_menor', 'chama', 'fera_brasa']],
    tip: 'No alto da cratera, o Tengu Rubro treina seus discípulos no meio do fogo.' }
};
for (const [id, D] of Object.entries(DUNGEONS)) {
  const types = [...new Set(D.pools.flat())];
  REGIONS[id] = { name: D.name, sub: `Masmorra · nível ${D.lv[0]} a ${D.lv[1]}`, lv: D.lv, w: 78, h: 66, dg: 1, bossDg: D.boss, biome: D.theme, camps: types.map(t => [t, 1, D.lv[0], D.lv[1], 3]), nodes: {}, dark: D.dark };
}
const DG_COL = [[0, -2, 'NT:0', 'over'], [0, -1, 'NT:20', 'over'], [0, 0, 'NT:40']]; // coluna inteira do Templo (base sólida; fuste e topo por cima do herói)
const DG_THEME = {
  caverna: { biome: 'mina', rock: 0x6a6170, floor: (x, y) => { const h = hash2(x, y, 4); return h < .9 ? 'NL:429' : 'NL:' + (430 + Math.min(3, Math.floor((h - .9) * 40))); }, deco: ['ND:14', 'NH:511', 'NN:342', 'ND:15', 'NN:447'], trap: 0xc9a26a },
  templo: { biome: 'templo', rock: 0x9a8f80, floor: (x, y) => 'NL:' + (410 + Math.floor(hash2(x, y, 9) * 4)), deco: ['col', 'NT:41', 'col', 'ND:14'], trap: 0xd8d0ff },
  vulcao: { biome: 'vulcao', rock: 0x5a3a34, ftint: 0xd0a898, floor: () => 'NV:34', /* pedra do pacote é cinza-esverdeada: tom de basalto quente dentro do Ninho */ deco: ['NV:164', 'NV:167', 'NV:261', 'NV:262'], trap: 0xff7a3a }
};

/* ---------- gerador ---------- */
function genDungeon(id) {
  const D = DUNGEONS[id], T = DG_THEME[D.theme], S = G.dg && G.dg.id === id ? G.dg : { seed: 7, heroic: 0 }, rnd = mulberry(S.seed || 7);
  const CW = 26, CH = 22, W = CW * 3, H = CH * 3, m = newMap(id, W, H), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  m.dg = id; m.name = D.name; m.biome = T.biome;
  // caminho de 6 células vizinhas sem repetir
  let path = null;
  for (let tries = 0; tries < 300 && !path; tries++) {
    const p = [[ri(0, 2), ri(0, 2)]];
    while (p.length < 6) {
      const [cx, cy] = p[p.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < 3 && y < 3 && !p.some(q => q[0] === x && q[1] === y));
      if (!nb.length) break; p.push(nb[Math.floor(rnd() * nb.length)]);
    }
    if (p.length === 6) path = p;
  }
  const kinds = ['start', 'fight', 'fight', 'trap', 'fight', 'boss'];
  const rooms = path.map(([cx, cy], i) => {
    const k = kinds[i], w = k === 'boss' ? 19 : k === 'start' ? 11 : ri(13, 17), h = k === 'boss' ? 15 : k === 'start' ? 9 : ri(10, 13);
    return { i, k, cx, cy, w, h, x: cx * CW + ((CW - w) >> 1) + ri(-1, 1), y: cy * CH + ((CH - h) >> 1) + ri(-1, 1), state: k === 'start' ? 'done' : 'idle', doors: [], mobs: [], pool: i };
  });
  const open = new Uint8Array(W * H), O = (x, y) => { if (x > 1 && y > 1 && x < W - 2 && y < H - 2) open[y * W + x] = 1; };
  const fill = r => { for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) O(x, y); };
  const corr = (a, b, wid) => { // corredor em L passando pela borda entre as duas células
    const ax = a.x + (a.w >> 1), ay = a.y + (a.h >> 1), bx = b.x + (b.w >> 1), by = b.y + (b.h >> 1), hw = wid >> 1;
    const seg = (x0, y0, x1, y1) => { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) for (let k = -hw; k <= hw; k++) { if (x0 === x1) O(x + k, y); else O(x, y + k); } };
    if (a.cy === b.cy) { const mx = Math.max(a.cx, b.cx) * CW; seg(ax, ay, mx, ay); seg(mx, ay, mx, by); seg(mx, by, bx, by); }
    else { const my = Math.max(a.cy, b.cy) * CH; seg(ax, ay, ax, my); seg(ax, my, bx, my); seg(bx, my, bx, by); }
  };
  rooms.forEach(fill);
  for (let i = 0; i < 5; i++) corr(rooms[i], rooms[i + 1], 3);
  if (rnd() < .5) { // sala de tesouro escondida: corredor estreito saindo de uma sala do meio
    const cand = [];
    for (let cy = 0; cy < 3; cy++) for (let cx = 0; cx < 3; cx++) if (!path.some(p => p[0] === cx && p[1] === cy)) for (const r of rooms) if (r.i >= 1 && r.i <= 4 && Math.abs(r.cx - cx) + Math.abs(r.cy - cy) === 1) cand.push([cx, cy, r]);
    if (cand.length) { const [cx, cy, par] = cand[Math.floor(rnd() * cand.length)], t = { i: 6, k: 'treasure', cx, cy, w: 7, h: 6, state: 'done', doors: [], mobs: [] }; t.x = cx * CW + ((CW - 7) >> 1); t.y = cy * CH + ((CH - 6) >> 1); rooms.push(t); fill(t); corr(par, t, 1); }
  }
  // portas: corredor que encosta na borda de fora de cada sala
  for (const r of rooms) {
    if (r.k === 'start' || r.k === 'treasure') continue;
    for (let y = r.y - 1; y <= r.y + r.h; y++) for (let x = r.x - 1; x <= r.x + r.w; x++) {
      const edge = x === r.x - 1 || x === r.x + r.w || y === r.y - 1 || y === r.y + r.h; if (edge && open[y * W + x]) r.doors.push([x, y]);
    }
  }
  // lava (só no Ninho): poça pequena num canto das salas de combate
  const lava = new Uint8Array(W * H);
  if (D.theme === 'vulcao') for (const r of rooms) if (r.k === 'fight' && rnd() < .8) {
    const lw = ri(2, 3), lh = 2, lx = rnd() < .5 ? r.x + 2 : r.x + r.w - 2 - lw, ly = rnd() < .5 ? r.y + 2 : r.y + r.h - 2 - lh;
    for (let y = ly; y < ly + lh; y++) for (let x = lx; x < lx + lw; x++) lava[y * W + x] = 1;
  }
  // chão e paredes (mesmo desenho da Mina: face do penhasco logo acima do chão e topo de rocha com borda)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (open[i]) {
      m.ground[i] = T.floor(x, y); if (T.ftint) m.gtint[i] = T.ftint;
      if (lava[i] && ATLAS.auto.lava) { m.ground[i] = blobTile('lava', lava, W, H, x, y); m.gtint[i] = 0; m.water[i] = 1; m.solid[i] = 1; if (hash2(x, y, 5) < .35) m.lights.push({ x, y, r: 28, flick: 1 }); }
    } else {
      const b1 = y + 1 < H && open[(y + 1) * W + x], b2 = y + 2 < H && open[(y + 2) * W + x];
      m.ground[i] = b1 ? 'NR:45' : b2 ? 'NR:25' : null; m.solid[i] = 1;
    }
  }
  if (ATLAS.auto.rock) {
    const rock = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) rock[i] = !open[i] && m.ground[i] === null ? 1 : 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (rock[i]) { m.ground[i] = blobTile('rock', rock, W, H, x, y); m.gtint[i] = T.rock; } }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (m.ground[i] === 'NR:45' || m.ground[i] === 'NR:25') m.gtint[i] = T.rock; }
  const st = rooms[0], cx0 = st.x + (st.w >> 1), cy0 = st.y + (st.h >> 1);
  // escada de saída na sala inicial
  m.dgOut = { x: cx0, y: st.y }; setProp(m, cx0, st.y, 'NE:198', 1); m.lights.push({ x: cx0, y: st.y + 1, r: 56 });
  m.spawn = { x: cx0, y: cy0 + 1 };
  // tochas nas salas
  for (const r of rooms) {
    const pts = r.k === 'treasure' ? [[r.x, r.y]] : [[r.x, r.y], [r.x + r.w - 1, r.y], [r.x, r.y + r.h - 1], [r.x + r.w - 1, r.y + r.h - 1]];
    for (const [x, y] of pts) { if (m.props[y * W + x] || r.doors.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 1)) continue; setProp(m, x, y, 'fogueira', 1); m.lights.push({ x, y, r: 54, flick: 1 }); }
  }
  // decoração solta (longe das portas e do centro)
  for (const r of rooms) {
    if (r.k === 'boss' || r.k === 'start' || r.k === 'treasure') continue;
    for (let k = 0, tries = 0; k < 3 && tries < 40; tries++) {
      const x = r.x + 2 + Math.floor(rnd() * (r.w - 4)), y = r.y + 2 + Math.floor(rnd() * (r.h - 4)), i = y * W + x;
      if (m.solid[i] || m.props[i] || Math.abs(x - (r.x + r.w / 2)) < 3 && Math.abs(y - (r.y + r.h / 2)) < 3 || r.doors.some(([dx, dy]) => Math.hypot(dx - x, dy - y) < 3)) continue;
      const dk = T.deco[Math.floor(rnd() * T.deco.length)];
      if (dk === 'col') { if (r.k === 'trap' || y - 2 < r.y || m.props[i - W] || m.props[i - 2 * W] || m.over[i - W] || m.over[i - 2 * W]) continue; placeTall(m, x, y, DG_COL, 1); }
      else setProp(m, x, y, dk, 1);
      k++;
    }
  }
  // sala de desafio: 3 alavancas e espinhos decorativos no chão
  m.levers = []; m.chests = [];
  for (const r of rooms) if (r.k === 'trap') {
    const ly = r.y + 1, xs = [r.x + 2, r.x + (r.w >> 1), r.x + r.w - 3];
    xs.forEach((x, j) => { const y = j === 1 ? r.y + r.h - 2 : ly; setProp(m, x, y, 'ND:27', 1); m.levers.push({ x, y, on: 0, room: r.i }); });
    r.levers = m.levers.filter(L => L.room === r.i);
    if (D.theme === 'templo') { // colunas que atiram dardos, encostadas nas paredes da esquerda e da direita
      r.shooters = [];
      for (let y = r.y + 3; y < r.y + r.h - 1; y += 3) for (const x of [r.x, r.x + r.w - 1]) { // a coluna ocupa 3 ladrilhos: de 3 em 3 para não encavalar
        const i = y * W + x; if (m.props[i] || m.solid[i] || r.doors.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 2) || m.levers.some(L => Math.abs(L.x - x) + Math.abs(L.y - y) <= 1)) continue;
        placeTall(m, x, y, DG_COL, 1); r.shooters.push({ x, y, side: x === r.x ? 1 : -1 });
      }
    }
    for (let k = 0; k < 8; k++) { const x = r.x + 1 + Math.floor(rnd() * (r.w - 2)), y = r.y + 1 + Math.floor(rnd() * (r.h - 2)), i = y * W + x; if (!m.props[i] && !m.solid[i]) setProp(m, x, y, 'ND:16', 0); }
  }
  for (const r of rooms) if (r.k === 'treasure') { const x = r.x + (r.w >> 1), y = r.y + (r.h >> 1); setProp(m, x, y, 'NE:19', 1); m.chests.push({ x, y, big: 0, open: 0 }); }
  const B = rooms.find(r => r.k === 'boss'); m.arena = { x: B.x + (B.w >> 1), y: B.y + (B.h >> 1), r: Math.min(B.w, B.h) / 2 };
  m.rooms = rooms; m.camps = []; m.exits = [];
  return m;
}

/* ---------- entrada no mundo (boca de caverna fixa na região) ---------- */
const DG_MOUTH = [[84, 85, 86, 96, 97, 98, 108, 109, 110], [87, 88, 89, 99, 100, 101, 111, 112, 113]];
function placeDungeonMouth(m) {
  const id = Object.keys(DUNGEONS).find(k => DUNGEONS[k].from === m.id); if (!id || !ATLAS.offsets.NX) return;
  const W = m.w, H = m.h, ws = m.waystone || m.spawn; if (!ws) return;
  // só onde o herói chega andando a partir da pedra-guia
  const reach = new Uint8Array(W * H), q = [[ws.x, ws.y + 1]];
  while (q.length) { const [x, y] = q.pop(); if (!inb(m, x, y)) continue; const i = y * W + x; if (reach[i] || m.solid[i]) continue; reach[i] = 1; q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const occ = new Uint8Array(W * H); for (const n of m.nodes) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (inb(m, n.x + dx, n.y + dy)) occ[(n.y + dy) * W + n.x + dx] = 1;
  let best = null;
  for (let y = 4; y < H - 6; y++) for (let x = 3; x < W - 6; x++) {
    const d = Math.hypot(x + 1 - ws.x, y - ws.y); if (d < 12 || d > 34) continue;
    if (m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 8) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < m.arena.r + 6)) continue;
    let ok = true;
    for (let yy = y - 3; yy <= y + 3 && ok; yy++) for (let xx = x - 1; xx <= x + 3 && ok; xx++) { const i = yy * W + xx; if (!inb(m, xx, yy) || m.solid[i] || m.water[i] || m.props[i] || m.over[i] || occ[i] || m.path[i] && yy <= y) ok = false; }
    if (!ok || !reach[(y + 2) * W + x + 1]) continue;
    const sc = Math.abs(d - 20) + hash2(x, y, 3) * 4; if (!best || sc < best.sc) best = { x, y, sc };
  }
  if (!best) return;
  const t = DG_MOUTH[DUNGEONS[id].mouth], { x, y } = best;
  placeTall(m, x, y, [[0, -2, 'NX:' + t[0], 'over'], [1, -2, 'NX:' + t[1], 'over'], [2, -2, 'NX:' + t[2], 'over'], [0, -1, 'NX:' + t[3]], [1, -1, 'NX:' + t[4]], [2, -1, 'NX:' + t[5]], [0, 0, 'NX:' + t[6]], [1, 0, 'NX:' + t[7]], [2, 0, 'NX:' + t[8]]], 1);
  m.dgIn = { id, x: x + 1, y }; m.lights.push({ x: x + 1, y: y + 1, r: 40 });
}

/* ---------- regras da instância ---------- */
G.dg = null;
const dgRec = id => (P.dg[id] = P.dg[id] || { n: 0, h: 0, last: 0, lastS: 0, best: 0, medal: 0, seen: 0 });
const dgLeft = (id, k = 'last') => Math.max(0, DG_CHEST_CD - (Date.now() - (dgRec(id)[k] || 0)));
const dgLvl = () => { const D = DUNGEONS[G.dg.id]; return clamp(P.lvl, D.lv[0], D.lv[1]) + (G.dg.heroic ? 2 : 0); };
function dgBuff(mb) { // Heroico: +2 níveis (no dgLvl), vida ×1,4, dano ×1,25 e elites com 2 afixos
  if (!G.dg || !G.dg.heroic) return mb;
  mb.maxhp = mb.hp = Math.round(mb.maxhp * 1.4); mb.atk *= 1.25;
  if (mb.elite && Object.keys(mb.elite).length < 2) { const ks = Object.keys(AFFIX).filter(k => !mb.elite[k] && k !== 'blindado' && k !== 'rapido'); mb.elite[pick(ks)] = 1; }
  return mb;
}
function dgEnter(id, heroic) {
  if (G.changing || !P || P.dead || !G.map || G.map.dg) return;
  if (heroic && !dgRec(id).n) return G.toast('Vença o modo Normal primeiro.');
  G.dg = { id, heroic: heroic ? 1 : 0, seed: (Date.now() % 2147483000) + 1, t0: null, falls: 0, hits: 0, got: [], done: 0 };
  delete G.maps[id]; G.closeAll(); G.gotoRegion(id, 'dg');
}
function dgLeave() {
  if (!G.dg || G.changing) return; const id = G.dg.id, D = DUNGEONS[id];
  G.dg = null; if (G.panel) G.closeAll();
  G.gotoRegion(D.from, 'dgout'); delete G.maps[id];
}
function dgExit() { // escada da sala inicial: sair sem terminar perde o progresso (pede confirmação com um segundo toque)
  if (!G.dg) return;
  if (!G.dg.done && G.time - (G.dg.askT ?? -9) > 3) { G.dg.askT = G.time; G.toast('Sair agora perde o progresso desta masmorra. Toque de novo para sair.', 3000); return; }
  dgLeave();
}
function dgInside(o, r, pad = 0) { const tx = o.x / 16, ty = (o.y - 4) / 16; return tx > r.x - pad && tx < r.x + r.w + pad && ty > r.y - pad && ty < r.y + r.h + pad; }
function dgDoors(r, close) {
  const m = G.map, sc = G.scene;
  for (const [x, y] of r.doors) {
    const i = y * m.w + x;
    if (close) { m.solid[i] = 1; m.props[i] = 'NE:181'; if (sc && sc.propLayer) sc.propLayer.putTileAt(fr('NE:181'), x, y); }
    else { m.solid[i] = 0; m.props[i] = null; if (sc && sc.propLayer) sc.propLayer.removeTileAt(x, y); }
  }
}
function dgSpot(r, minD = 56) {
  for (let k = 0; k < 40; k++) {
    const x = (r.x + 1.5 + Math.random() * (r.w - 3)) * 16, y = (r.y + 1.5 + Math.random() * (r.h - 3)) * 16;
    if (!blocked(x, y, 6) && Math.hypot(x - P.x, y - P.y) > minD) return { x, y };
  }
  return { x: (r.x + r.w / 2) * 16, y: (r.y + r.h / 2) * 16 };
}
function dgWave(r) {
  const D = DUNGEONS[G.dg.id], pool = D.pools[r.pool % D.pools.length], last = r.wave === r.waves - 1, n = (G.dg.heroic ? 4 : 3) + (r.wave > 0 ? 1 : 0);
  for (let k = 0; k < n; k++) {
    const t = pool[(k + r.wave) % pool.length], p = dgSpot(r), mb = makeMob(t, dgLvl(), p.x, p.y, last && k === 0 ? { elite: 1, camp: null } : { camp: null });
    dgBuff(mb); mb.state = MOBS[t].ai === 'ambush' ? mb.state : 'chase'; mb.dgR = r.i; r.mobs.push(mb); fxPlay('smoke', p.x, p.y - 8, { scale: 1.2 }); burst(p.x, p.y - 6, 0xb9b2ff, 8, 40, 30);
  }
  sfx('roar', .4);
}
function dgStart(r) {
  r.state = 'active'; r.mobs = []; dgDoors(r, true); G.shake = .15; sfx('break', .6);
  if (r.k === 'fight') { r.wave = 0; r.waves = 3; /* robô 11/12: com 2 ondas a masmorra acabava em 1,5 a 5 min */ r.next = 0; dgWave(r); G.toast(`As portas se fecharam! Vença ${r.waves} ondas.`, 2200); }
  else if (r.k === 'trap') { r.timer = 60; r.trapT = 1.4; for (const L of r.levers) dgLever(L, 0); G.toast(r.shooters ? 'Desafio: acenda as 3 lanternas em 60 s. Cuidado com os dardos das colunas!' : 'Desafio: acenda as 3 lanternas em 60 s. Cuidado com as armadilhas!', 3200); }
  else if (r.k === 'boss') {
    const D = DUNGEONS[G.dg.id], cx = (r.x + r.w / 2) * 16, cy = (r.y + r.h / 2) * 16, b = makeMob(D.boss, dgLvl() + 1, cx, cy, { camp: null });
    dgBuff(b); b.state = 'chase'; b.dgR = r.i; r.mobs.push(b); G.boss = b;
    G.music(MOBS[D.boss].music || 'boss'); G.banner(MOBS[D.boss].name, G.dg.heroic ? 'Chefe da masmorra · Heroico' : 'Chefe da masmorra');
  }
}
function dgClear(r) {
  r.state = 'done'; dgDoors(r, false); sfx('mastery'); G.shake = .1;
  if (r.k !== 'boss') { G.toast('Sala vencida! As portas se abriram.', 2000); return; }
  const b = r.mobs.find(o => o.def.boss && !o.def.partner); if (b) dgGiveBack(b);
  dgBossDone(r);
}
function dgTrap(r) {
  const T = DG_THEME[DUNGEONS[G.dg.id].theme], life = (G.dg.heroic ? .85 : 1) * (DIFFS[P.diff].wind || 1), kind = Math.random();
  if (kind < .45) { // espinhos que sobem sob o herói
    const x = P.x + rand(-10, 10), y = P.y + rand(-8, 8);
    tele('circle', { x, y, r: 20, life, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && Math.hypot(P.x - x, P.y - y) < 20 + PR) hurtPlayer(null, 0, 'fis', { pct: .08, noDodge: 1 }); fxPlay('spike', x, y - 8, { scale: 1.2 }); burst(x, y, 0xd0d0d0, 8, 50, 40); sfx('hit', .4); } });
  } else if (kind < .8 && r.shooters && r.shooters.length) { // Templo: a coluna na altura do herói atira um dardo de parede a parede
    const near = [...r.shooters].sort((a, b) => Math.abs(a.y * 16 + 8 - P.y) - Math.abs(b.y * 16 + 8 - P.y)).slice(0, 2), S = pick(near);
    const a = S.side > 0 ? 0 : Math.PI, x0 = S.side > 0 ? (S.x + 1) * 16 : S.x * 16, y0 = S.y * 16 + 8, len = (r.w - 1) * 16;
    burst(x0, y0 - 10, T.trap, 5, 30, 20, .5);
    tele('line', { x: x0, y: y0, a, len, w: 12, life: life * 1.1, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && inLine(x0, y0, a, len, 12)) hurtPlayer(null, 0, 'fis', { pct: .1, noDodge: 1 }); for (let k = 0; k < 6; k++) burst(x0 + Math.cos(a) * len * k / 6, y0, T.trap, 2, 40, 10, .4); sfx('zap', .35); } });
  } else if (kind < .8) { // dardos em linha atravessando a sala
    const hor = Math.random() < .5, x0 = hor ? r.x * 16 : P.x + rand(-6, 6), y0 = hor ? P.y + rand(-6, 6) : r.y * 16, a = hor ? 0 : Math.PI / 2, len = (hor ? r.w : r.h) * 16;
    tele('line', { x: x0, y: y0, a, len, w: 12, life: life * 1.1, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && inLine(x0, y0, a, len, 12)) hurtPlayer(null, 0, 'fis', { pct: .1, noDodge: 1 }); for (let k = 0; k < 6; k++) burst(x0 + Math.cos(a) * len * k / 6, y0 + Math.sin(a) * len * k / 6, T.trap, 2, 40, 10, .4); sfx('zap', .35); } });
  } else { // lâminas de fogo em cruz
    const x = P.x + rand(-30, 30), y = P.y + rand(-24, 24), L = 70;
    for (const a of [0, Math.PI / 2]) tele('line', { x: x - Math.cos(a) * L, y: y - Math.sin(a) * L, a, len: L * 2, w: 12, life, color: 0xff7a3a, done: () => { if (!P.dead && P.inv <= 0 && inLine(x - Math.cos(a) * L, y - Math.sin(a) * L, a, L * 2, 12)) { if (hurtPlayer(null, 0, 'mag', { pct: .07, noDodge: 1 })) applyP('burn', 2, P.st.hp * .01); } fxPlay('flam', x, y - 10, { scale: 1 }); } });
  }
}
function dgLever(L, on) {
  L.on = on; const sc = G.scene, f = on ? 'ND:26' : 'ND:27'; G.map.props[L.y * G.map.w + L.x] = f; if (sc && sc.propLayer) sc.propLayer.putTileAt(fr(f), L.x, L.y);
}
function dgPull(L) {
  const r = G.map.rooms[L.room]; if (L.on) return;
  if (!r || r.state !== 'active') { G.toast('A lanterna não acende agora.'); return; }
  dgLever(L, 1); sfx('mastery', .5); burst(L.x * 16 + 8, L.y * 16, 0x9fe2ff, 10, 40, 40);
  const n = r.levers.filter(q => q.on).length; floatText(L.x * 16 + 8, L.y * 16 - 8, `Lanterna ${n}/3`, '#9fe2ff');
}
function dgTick(dt) {
  const m = G.map; if (!m || G.mode !== 'play' || !P) return;
  if (!m.dg) { // fora: aviso ao encontrar a entrada
    if (m.dgIn && !P.dead) { const R = dgRec(m.dgIn.id); if (!R.seen && Math.hypot(P.x - (m.dgIn.x * 16 + 8), P.y - m.dgIn.y * 16) < 7 * 16) { R.seen = 1; const D = DUNGEONS[m.dgIn.id]; G.banner('Masmorra encontrada', `${D.name} · nível ${D.lv[0]} a ${D.lv[1]}`); sfx('rare'); } }
    return;
  }
  const D = G.dg; if (!D || D.id !== m.dg || P.dead) return;
  if (D.t0 === null) D.t0 = G.time;
  for (const r of m.rooms) if (r.state === 'idle' && r.k !== 'start' && r.k !== 'treasure' && dgInside(P, r, -.6)) dgStart(r);
  for (const r of m.rooms) {
    if (r.state !== 'active') continue;
    if (r.k === 'trap') {
      r.timer -= dt; r.trapT -= dt;
      if (r.trapT <= 0) { r.trapT = G.dg.heroic ? 1.1 : 1.5; dgTrap(r); }
      if (r.levers.every(L => L.on)) dgClear(r);
      else if (r.timer <= 0) { r.timer = 60; for (const L of r.levers) dgLever(L, 0); G.toast('As lanternas se apagaram! Mais 60 s.', 2400); sfx('break'); }
      continue;
    }
    // monstro preso fora da sala por 6 s some (voadores podem passar por cima das paredes)
    for (const o of r.mobs) if (!o.dead && !o.def.boss) { if (dgInside(o, r, 2)) o.outT = 0; else if ((o.outT = (o.outT || 0) + dt) > 6) despawnMob(o); }
    const alive = r.mobs.some(o => !o.dead) || G.mobs.some(o => !o.dead && o.minion && dgInside(o, r));
    if (r.k === 'fight') {
      if (r.next > 0) { r.next -= dt; if (r.next <= 0) dgWave(r); continue; }
      if (!alive) { r.wave++; if (r.wave >= r.waves) dgClear(r); else { r.next = 1.4; G.toast(`Onda ${r.wave + 1} de ${r.waves}!`, 1600); } }
    } else if (r.k === 'boss' && G.boss && G.boss.dead && r.mobs.some(o => !o.dead && o.def.boss)) { G.boss = r.mobs.find(o => !o.dead && o.def.boss);
    } else if (r.k === 'boss' && !r.mobs.some(o => !o.dead && o.def.boss)) { for (const o of G.mobs) if (!o.dead && o.minion) despawnMob(o); dgClear(r); }
  }
}
bus.on('hurt', () => { if (G.dg && G.map && G.map.dg) G.dg.hits++; });
function dgRespawn() { // cair: volta para a sala inicial com a vida cheia; salas vencidas continuam abertas; a sala em andamento recomeça
  const m = G.map, st = m.rooms[0];
  $('dead').hidden = true; P.dead = false; P.hp = P.st.hp; P.mp = P.st.mp; P.status = {}; P.stats.deaths++; P.inv = 1.5; G.dg.falls++;
  if (P.sprite) { P.sprite.setAngle(0); P.sprite.clearTint(); }
  for (const r of m.rooms) if (r.state === 'active') {
    for (const o of r.mobs) if (!o.dead) { if (o.def.boss && !o.def.partner) dgGiveBack(o); despawnMob(o); }
    r.mobs = []; dgDoors(r, false); r.state = 'idle';
    if (r.k === 'trap') for (const L of r.levers) dgLever(L, 0);
    if (r.k === 'boss') { G.boss = null; G.music(m.id); }
  }
  for (const o of G.mobs) if (!o.dead && o.minion) despawnMob(o);
  for (const T of G.tele) T.cancel = 1; for (const A of G.areas) A.life = 0;
  P.x = (st.x + st.w / 2) * 16; P.y = (st.y + st.h / 2 + 1) * 16; if (G.scene) { G.scene.camX = P.x; G.scene.camY = P.y - 8; }
  G.toast(`Você caiu e acordou na entrada da masmorra. Perdeu ${P.lostGold || 0} de ouro${P.lostXp ? ` e ${fmt(P.lostXp)} de XP` : ''}. Salas vencidas continuam abertas.`, 3600);
}
function dgMedal(t, falls, par) { return falls === 0 && t <= par ? 3 : falls <= 1 && t <= par * 1.5 ? 2 : 1; }
const DG_MEDAL = ['', 'Bronze', 'Prata', 'Ouro'];
function dgBossDone(r) {
  const D = DUNGEONS[G.dg.id], R = dgRec(G.dg.id), t = Math.round(G.time - (G.dg.t0 ?? G.time)), med = dgMedal(t, G.dg.falls, D.par);
  Object.assign(G.dg, { done: 1, t, medal: med });
  if (G.dg.heroic) R.h++; else R.n++;
  R.medal = Math.max(R.medal || 0, med); if (!R.best || t < R.best) R.best = t;
  questProgress('dg', G.dg.id, 1); if (G.dg.heroic) questProgress('dgh', G.dg.id, 1);
  const x = r.x + (r.w >> 1), y = r.y + (r.h >> 1);
  if (dgLeft(G.dg.id) <= 0) {
    const c = { x, y, big: 1, open: 0 }; G.map.chests.push(c); G.map.solid[y * G.map.w + x] = 1; G.map.props[y * G.map.w + x] = 'NE:19';
    if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr('NE:19'), x, y);
    burst(x * 16 + 8, y * 16, 0xfeae34, 20, 60, 60); G.toast('Um baú apareceu no centro da sala!', 2600);
  } else { G.dg.noChest = 1; G.toast(`O baú do chefe já foi aberto há pouco. Volta em ${Math.ceil(dgLeft(G.dg.id) / 60000)} min.`, 3200); later(1.5, () => { if (G.dg && G.dg.done) G.openPanel('dgend'); }); }
  const ex = [[x + 3, y], [x - 3, y], [x, y + 3], [x, y - 3]].find(([a, b]) => !G.map.solid[b * G.map.w + a] && !G.map.props[b * G.map.w + a]);
  if (ex) { G.map.dgOut2 = { x: ex[0], y: ex[1] }; setProp(G.map, ex[0], ex[1], 'NE:198', 1); if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr('NE:198'), ex[0], ex[1]); G.map.lights.push({ x: ex[0], y: ex[1], r: 40 }); }
  G.music(G.map.id); G.save(true);
}
function dgMats(n) { // materiais das criaturas da masmorra
  const D = DUNGEONS[G.dg.id], ids = [...new Set(D.pools.flat().flatMap(t => MOBS[t].drops.map(d => d[0])))].filter(id => ITEMS[id] && ITEMS[id].cat !== 'dish');
  const out = {}; for (let k = 0; k < n && ids.length; k++) { const id = pick(ids); out[id] = (out[id] || 0) + 1; } return out;
}
function dgOpenChest(c) {
  if (c.open || !G.dg) return; const D = DUNGEONS[G.dg.id], R = dgRec(G.dg.id), got = G.dg.got, give = (id, n) => { addItem(id, n, 1); got.push(`${ITEMS[id].name} ×${n}`); };
  if (!c.big && dgLeft(G.dg.id, 'lastS') > 0) { c.open = 1; G.toast(`O baú está vazio. Volta a ter tesouro em ${Math.ceil(dgLeft(G.dg.id, 'lastS') / 60000)} min.`); dgChestTile(c); return; }
  c.open = 1; dgChestTile(c); sfx('rare'); burst(c.x * 16 + 8, c.y * 16, 0xfeae34, 24, 70, 70);
  if (c.big) {
    R.last = Date.now(); const H = G.dg.heroic, easy = P.lvl > dgLvl() + 4; // A1 (auditoria 11/12): masmorra muito abaixo do seu nível, sem risco, não dá gema nem único
    const piece = typeof setDropFor === 'function' ? setDropFor(D.set, H ? 2 : 1) : null; if (piece) got.push(`<b>${GEAR[piece.key].name}</b>`);
    if (!easy) { if (H || chance(.5)) give(randomGem(H && chance(.5) ? 1 : 0), 1); if (H && chance(.5)) give(randomGem(0), 1); } // A2: Normal 50% de 1 gema; Heroico 1 gema + 50% de outra (meta do item 16: no máximo ~+30% de gemas por hora)
    for (const [id, n] of Object.entries(dgMats(randi(3, 5)))) give(id, n);
    give('fragmento_reliquia', H ? 4 : 2);
    if (easy) got.push('<i>Masmorra fácil para o seu nível: sem gema e sem único.</i>');
    else if (chance(.25)) { const k = chance(.7) ? `u_${D.boss}_${P.cls}` : `u_${D.boss}_acc`; giveGear(k, 3); got.push(`<b>${GEAR[k].name}</b>`); G.banner('Equipamento único!', GEAR[k].name); }
    const xp = Math.round(xpNeed(Math.min(P.lvl, dgLvl())) * (H ? .18 : .12)); /* robô 11/12: com 20% o XP/min passava de 2,5× o da caça; nível limitado ao da masmorra (auditoria 11/12: nível 29 na Toca ganhava 7.166 de XP em 75 s) */ gainXP(xp); got.push(`${fmt(xp)} de XP`);
    later(2.7, () => { if (G.dg && !P.dead) G.openPanel('dgend'); }); // depois do letreiro da peça (2,6 s), para não cobrir o painel
  } else {
    R.lastS = Date.now(); for (const [id, n] of Object.entries(dgMats(randi(2, 3)))) give(id, n); if (P.lvl <= dgLvl() + 4 && chance(.25)) give(randomGem(0), 1); else give('fragmento_reliquia', 1); // A2: gema só em 25% (antes sempre)
    G.toast('Tesouro escondido! ' + got.slice(-3).join(' · '), 3000);
  }
  G.bagPulse(); G.save(true);
}
function dgChestTile(c) { const f = c.open ? 'NE:7' : 'NE:19', m = G.map; m.props[c.y * m.w + c.x] = f; if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr(f), c.x, c.y); }

/* ---------- Guaxinim-Rei: rouba 1 poção por luta e devolve quando apanha ou morre ---------- */
function dgSteal(m) {
  if (m.stoleOnce || P.dead) return; const id = ['pocao_maior', 'pocao_vida'].find(k => has(k)); if (!id) return;
  takeItem(id); m.potStolen = id; m.stoleOnce = 1; m.stealHp = m.hp; m.state = 'flee'; m.t = 2.4;
  floatText(P.x, P.y - 26, 'Poção roubada!', '#ff8a3a'); G.toast('O Guaxinim-Rei roubou uma poção! Acerte-o para recuperar.', 2600); sfx('pop');
}
function dgGiveBack(m) { if (!m || !m.potStolen) return; addItem(m.potStolen, 1, 1); floatText(m.x, m.y - m.h, 'Poção recuperada!', '#7bd389'); m.potStolen = null; }
const dgWind = m => DIFFS[m.diff || P.diff].wind || 1;
function dgDash(m, dt, spd, mult, col) {
  m.t -= dt; m.hitWall = 0; moveEnt(m, Math.cos(m.ca) * spd * dt, Math.sin(m.ca) * spd * dt, 6); if (Math.random() < dt * 30) burst(m.x, m.y, col, 1, 12, 6, .35);
  if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; if (hurtPlayer(m, mult, 'fis')) { const a = m.ca; P.pull = { x: P.x + Math.cos(a) * 30, y: P.y + Math.sin(a) * 30, t: .2 }; return 'hit'; } }
  if (m.t <= 0 || m.hitWall) { m.state = 'chase'; m.cd = 1; m.hitWall = 0; return 'end'; }
  return '';
}
Object.assign(AI, {
  boss_guaxinim(m, dt) { // pula no herói, investe e rouba 1 poção; fase 2: chama capangas e joga bombas
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { dgGiveBack(m); m.jumpT = m.bombT = m.henchT = undefined; m.stoleOnce = 0; };
    if (m.potStolen && m.hp < m.stealHp - 1) dgGiveBack(m);
    if (m.state === 'flee') { m.t -= dt; moveMob(m, m.x - Math.cos(m.ap) * 80, m.y - Math.sin(m.ap) * 80, mobSpd(m) * 1.6, dt); if (m.t <= 0) { m.state = 'chase'; m.cd = .8; } return; }
    if (m.state === 'jumpW') { m.t -= dt; if (m.t <= 0) { m.state = 'jump'; m.t = .45; m.hfrom = { x: m.x, y: m.y }; bossPose(m.sprite, 'jump', 450); } return; }
    if (m.state === 'jump') {
      m.t -= dt; const f = clamp(1 - m.t / .45, 0, 1); m.x = lerp(m.hfrom.x, m.tx, f); m.y = lerp(m.hfrom.y, m.ty, f); m.zoff = Math.sin(f * Math.PI) * 26;
      if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = 1; if (blocked(m.x, m.y, 6)) { m.x = m.hfrom.x; m.y = m.hfrom.y; } if (Math.hypot(P.x - m.x, P.y - m.y) < 34 + PR && P.inv <= 0 && hurtPlayer(m, 1.2, 'fis')) dgSteal(m); ringFx(m.x, m.y, 34, 0xc9a26a); burst(m.x, m.y, 0xc9a26a, 14, 60, 30); G.shake = .3; sfx('boom'); }
      return;
    }
    if (m.state === 'chW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .55; m.hitP = 0; bossPose(m.sprite, 'charge', 550); } return; }
    if (m.state === 'dash') { if (dgDash(m, dt, 250, 1.3, 0xc9a26a) === 'hit') dgSteal(m); return; }
    if (ph >= 1) {
      m.henchT = (m.henchT === undefined ? 1 : m.henchT) - dt;
      if (m.henchT <= 0) { m.henchT = 18; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'duende').length; if (alive < 3) { summonAround(m, 'duende', Math.min(2, 3 - alive), Math.max(1, m.lvl - 2), 40); floatText(m.x, m.y - m.h, 'Capangas!', '#e8c890'); sfx('roar'); } }
      m.bombT = (m.bombT === undefined ? 3 : m.bombT) - dt;
      if (m.bombT <= 0) { m.bombT = ph === 2 ? 4.5 : 6; rainCircles(ph === 2 ? 4 : 3, 22, 0xff8a3a, .9 * dgWind(m), 1, null, 70); floatText(m.x, m.y - m.h, 'Bombas!', '#ff8a3a'); sfx('zap', .4); }
    }
    m.jumpT = (m.jumpT === undefined ? 3 : m.jumpT) - dt;
    if (m.jumpT <= 0 && m.state === 'chase') { m.jumpT = ph === 2 ? 5 : 7; m.tx = P.x; m.ty = P.y; const life = .9 * dgWind(m); m.state = 'jumpW'; m.t = life; m.windLife = life; m.tk = tele('circle', { x: m.tx, y: m.ty, r: 34, life, color: 0xc9a26a, owner: m }); return; }
    if (m.state === 'chase' && m.cd <= 0 && m.dp > 56 && m.dp < 170 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.ca = m.ap; const life = .7 * dgWind(m); m.state = 'chW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 138, w: 2 * (m.r + 6), life, color: 0xe8c890, owner: m }); return; }
    MELEE(m, dt);
  },
  boss_samurai(m, dt) { // combo de 3 golpes em leque e investida longa; fase 3 do Rubro: entra o Samurai Azul com metade da vida que resta
    const part = m.def.partner, ph = part ? 0 : bossPhase(m), col = part ? 0x5fb3ff : 0xff5a4a; bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { m.comboN = 0; m.dashT = undefined; };
    if (m.state === 'combo') {
      m.t -= dt;
      if (m.t <= 0) {
        if (inCone(m.x, m.y - 2, m.wa, .9, 56) && P.inv <= 0) hurtPlayer(m, .75, 'fis');
        bossPose(m.sprite, 'atk', 260); fxPlay('slash', m.x + Math.cos(m.wa) * 22, m.y - 10 + Math.sin(m.wa) * 16, { scale: 1.3, rot: m.wa }); sfx('swing', .5);
        if (--m.comboN > 0) { m.wa = m.ap; const life = .42 * dgWind(m); m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .9, r: 56, life, color: col, owner: m }); }
        else { m.state = 'chase'; m.cd = m.def.cd; }
      }
      return;
    }
    if (m.state === 'chW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .62; m.hitP = 0; bossPose(m.sprite, 'ch', 620); } return; }
    if (m.state === 'dash') { dgDash(m, dt, 320, 1.4, col); return; }
    if (!part && ph === 2 && !m.partnerOn) {
      m.partnerOn = 1; const p = { x: m.x + 50, y: m.y }; if (blocked(p.x, p.y, 8)) p.x = m.x - 50;
      const b = makeMob('samurai_azul', m.lvl, p.x, p.y, { camp: null }); dgBuff(b); const half = Math.round(m.hp / 2); b.maxhp = b.hp = half; m.hp -= half; b.state = 'chase'; b.dgR = m.dgR;
      const R = G.map.rooms && G.map.rooms[m.dgR]; if (R) R.mobs.push(b);
      fxPlay('smoke', p.x, p.y - 10, { scale: 2 }); G.banner('Samurai Azul', 'Os dois lutam juntos: a vida que resta foi dividida'); sfx('roar');
    }
    m.dashT = (m.dashT === undefined ? (part ? 3 : 5) : m.dashT) - dt;
    if (m.dashT <= 0 && m.state === 'chase' && m.dp > 60 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.dashT = part ? 6 : ph ? 6 : 8; m.ca = m.ap; const life = .7 * dgWind(m); m.state = 'chW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 198, w: 2 * (m.r + 6), life, color: col, owner: m }); return; }
    if (m.dp > 46) { moveMob(m, P.x, P.y, mobSpd(m), dt, 40); return; }
    if (m.cd <= 0) { m.comboN = 3; m.wa = m.ap; m.state = 'combo'; const life = .6 * dgWind(m); m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .9, r: 56, life, color: col, owner: m }); }
  },
  boss_tengu(m, dt) { // mergulho em linha e leque de penas; fase 2: transforma-se e solta tornados; fase 3: 2 clones de ilusão
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { m.diveT = m.tornT = m.cloneT = undefined; m.trans = 0; m.spdMul = 1; m.baseTint = 0; if (m.sprite) m.sprite.clearTint(); for (const o of G.mobs) if (!o.dead && o.type === 'tengu_clone') despawnMob(o); };
    if (ph >= 1 && !m.trans) { m.trans = 1; m.state = 'trans'; m.t = 1.2; m.shieldHp = 1e9; m.shieldT = 1.25; if (m.tk) { m.tk.cancel = 1; m.tk = null; } bossPose(m.sprite, 'trans', 1200); G.banner('Tengu Rubro', 'Forma desperta'); G.shake = .4; sfx('roar'); return; }
    if (m.state === 'trans') { m.t -= dt; if (m.t <= 0) { m.shieldHp = 0; m.shieldT = 0; m.state = 'chase'; m.spdMul = 1.15; m.baseTint = 0xffb4a0; m.sprite.setTint(0xffb4a0); } return; }
    if (m.state === 'diveW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .5; m.hitP = 0; bossPose(m.sprite, 'atk', 500); } return; }
    if (m.state === 'dash') { dgDash(m, dt, 300, 1.5, 0xff7a3a); return; }
    if (ph >= 1) { m.tornT = (m.tornT === undefined ? 2 : m.tornT) - dt; if (m.tornT <= 0) { m.tornT = 10; spawnWhirls(m, ph === 2 ? 3 : 2, { col: 0xd8f0ff, txt: 'Tornados!', tcol: '#d8f0ff' }); } }
    if (ph === 2) {
      m.cloneT = (m.cloneT === undefined ? 1 : m.cloneT) - dt;
      if (m.cloneT <= 0) {
        m.cloneT = 16; const n = 2 - G.mobs.filter(o => !o.dead && o.type === 'tengu_clone').length;
        for (let k = 0; k < n; k++) { const a = k * Math.PI + rand(-.5, .5), x = m.x + Math.cos(a) * 50, y = m.y + Math.sin(a) * 36; if (blocked(x, y, 8)) continue; const c = makeMob('tengu_clone', m.lvl, x, y, { minion: 1, camp: null }); c.maxhp = c.hp = Math.max(60, Math.round(m.maxhp * .025)); c.atk = m.atk * .5; c.state = 'chase'; c.xp = 0; c.sprite.setAlpha(.6); c.life = 14; fxPlay('smoke', x, y - 12, { scale: 1.6 }); }
        if (n > 0) { floatText(m.x, m.y - m.h, 'Ilusões!', '#ffb4a0'); sfx('zap', .5); }
      }
    }
    m.diveT = (m.diveT === undefined ? 4 : m.diveT) - dt;
    if (m.diveT <= 0 && m.state === 'chase' && m.dp > 40 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.diveT = ph ? 6 : 8; m.ca = m.ap; const life = .8 * dgWind(m); m.state = 'diveW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 150, w: 2 * (m.r + 6), life, color: 0xff7a3a, owner: m }); return; }
    AI.fan(m, dt);
  },
  clone(m, dt) { // ilusão do Tengu: some sozinha depois de 14 s
    m.life = (m.life || 14) - dt; if (m.life <= 0) { fxPlay('smoke', m.x, m.y - 12, { scale: 1.4 }); despawnMob(m); return; }
    AI.fan(m, dt);
  }
});

/* ---------- painéis: entrada e fim ---------- */
function pDungeon() {
  const id = pArg, D = DUNGEONS[id], R = dgRec(id), left = dgLeft(id), mm = Math.ceil(left / 60000), lv = P.lvl < D.lv[0] - 2 ? `<span class="dn">Recomendado a partir do nível ${D.lv[0]}.</span>` : '';
  const S = typeof SETX !== 'undefined' && SETX[D.set];
  head(D.name, `Masmorra · nível ${D.lv[0]} a ${D.lv[1]}`);
  $('pBody').innerHTML = `<div class="card"><div class="cb"><p>${esc(D.tip)}</p>${lv ? `<p class="note">${lv}</p>` : ''}
    <div class="meta">6 salas: entrada, 3 de combate (as portas fecham até vencer), 1 desafio e o chefe <b>${esc(MOBS[D.boss].name)}</b>. Às vezes há um tesouro escondido.</div>
    <div class="meta">Se cair, volta para a entrada com a vida cheia; as salas vencidas continuam abertas.</div>
    <h4>Baú do chefe</h4><div class="meta">${S ? `1 peça do conjunto ${esc(S.name)} · ` : ''}1 gema (2 no Heroico) · 3 a 5 materiais · Fragmentos de Relíquia · 25% de chance do único do chefe · XP de conclusão</div>
    <div class="meta"><b>${left > 0 ? `Baú volta em ${mm} min (pode entrar mesmo assim: os monstros dão XP)` : 'Baú disponível'}</b></div>
    <div class="meta">Vitórias: Normal ${R.n} · Heroico ${R.h}${R.best ? ` · melhor tempo ${Math.floor(R.best / 60)}:${String(R.best % 60).padStart(2, '0')}` : ''}${R.medal ? ` · medalha ${DG_MEDAL[R.medal]}` : ''}</div>
    <div class="row">${btn('Entrar · Normal', `data-fn="dgin" data-id="${id}" data-h="0"`)}${btn(R.n ? 'Entrar · Heroico' : 'Heroico (vença o Normal)', `data-fn="dgin" data-id="${id}" data-h="1"`, 'ghost', !R.n)}</div>
    <p class="note">Heroico: monstros 2 níveis acima, vida ×1,4, dano ×1,25, 1 monstro a mais por onda e elites com 2 afixos; baú com mais gemas e fragmentos.</p></div></div>`;
}
function pDgEnd() {
  const D = G.dg, M = DUNGEONS[D.id];
  head(M.name, D.heroic ? 'Heroico · concluída' : 'Normal · concluída');
  const mm = `${Math.floor(D.t / 60)}:${String(D.t % 60).padStart(2, '0')}`;
  $('pBody').innerHTML = `<div class="card"><div class="cb"><h4>Masmorra vencida! Medalha: ${DG_MEDAL[D.medal]}</h4>
    <dl class="stats"><div><dt>Tempo</dt><dd>${mm}</dd></div><div><dt>Quedas</dt><dd>${D.falls}</dd></div><div><dt>Golpes levados</dt><dd>${D.hits}</dd></div></dl>
    <p class="note">Ouro: sem quedas e até ${Math.round(M.par / 60)} min · Prata: até 1 queda e ${Math.round(M.par * 1.5 / 60)} min · Bronze: concluir.</p>
    <h4>Recompensas</h4><div class="meta">${D.got.length ? D.got.join(' · ') : D.noChest ? 'O baú do chefe já tinha sido aberto há pouco (volta a cada 15 min).' : 'Abra o baú no centro da sala.'}</div>
    <div class="row">${btn('Sair da masmorra', 'data-fn="dgout"')}${btn('Ficar mais um pouco', 'data-fn="close"', 'ghost')}</div></div></div>`;
}
const DGFN = {
  dgin: d => dgEnter(d.id, d.h === '1'),
  dgout: () => dgLeave(),
  close: () => G.closeAll()
};
