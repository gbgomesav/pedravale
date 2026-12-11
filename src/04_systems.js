/* ===== Sistemas: personagem, inventário, coleta, craft, culinária, quests, economia, save ===== */
let P = null;
const MAXL = 30;
const xpNeed = l => Math.round(60 * Math.pow(l, 2.05)); // antes 40·l^1,8: subir de nível ficou ~2 a 3× mais lento
const xpNeedOld = l => Math.round(40 * Math.pow(l, 1.8));
const mNeed = l => Math.round(8 * Math.pow(l, 1.45));
const pNeed = l => Math.round(10 * Math.pow(l, 1.4));
const PROF_MAX = 20;
G.bossDead = {};

function newPlayer(cls, name, diff, slot) {
  return {
    v: 2, slot, cid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: name || CLASSES[cls].name, cls, diff, lvl: 1, xp: 0, gold: 30, attrs: { FOR: 0, INT: 0, DES: 0, VIT: 0, ESP: 0 }, free: 0, points: 1,
    ranks: { [CLASSES[cls].cp]: 1 }, mast: {}, spec: null, specOK: 0, treeV: 2, bar: [], resetFree: 1, bag: { pocao_vida: 3, pocao_energia: 1 }, gear: [{ uid: 1, key: `w0_${cls}`, q: 0, st: Object.assign({}, GEAR[`w0_${cls}`].st), aff: [], plus: 0 }],
    eq: { arma: 1 }, uidN: 2, tools: { machado: 1, picareta: 1, foice: 1, vara: 0 }, prof: {}, buffs: {}, known: ['espetinho', 'cha_ervas', 'suco_frutas'],
    quests: { active: {}, done: {} }, contracts: { offers: [], active: [], refresh: 0, done: 0 }, daily: { date: '', list: [], streak: 0 }, rep: 0,
    best: {}, plots: [], ways: { vila: 1 }, visited: { vila: 1 }, region: 'vila', pos: null, stats: { kills: 0, elites: 0, crafts: 0, deaths: 0 }, play: 0, clock: 60, slots: {}, dg: {}, col: {},
    marks: 0, marksDay: { d: '', n: 0 }, bounty: { day: '', list: [], kills: 0 }, achv: {}, pend: [], encDone: {}, evWins: 0, title: '', balV: 1 // Fase D; balV: aviso do equilíbrio de 11/12/2026 já visto (saves antigos não têm)
  };
}
function itemDef(key) { const [id, q] = key.split('|'); const it = ITEMS[id]; return it ? Object.assign({ q: +q || 0 }, it) : null; }
function itemName(key) { const d = itemDef(key); if (!d) return key; return d.cat === 'dish' && d.q ? `${d.name} (${FOODQ[d.q][0]})` : d.name; }
function has(id, n = 1) { return (P.bag[id] || 0) >= n; }
/* materiais juntados no ajuste de 10/12/2026 (item 7): saves e recompensas antigas viram o novo */
const MERGED = { presa_lobo: 'presa', ectoplasma: 'essencia_sombria' };
function addItem(id, n = 1, quiet) {
  id = MERGED[id] || id;
  if (n <= 0) return; P.bag[id] = (P.bag[id] || 0) + n;
  if (!quiet) G.loot(id, n);
  bus.emit('gain', { id, n });
}
function takeItem(id, n = 1) { if (!has(id, n)) return false; P.bag[id] -= n; if (P.bag[id] <= 0) delete P.bag[id]; return true; }
function hasMats(cost, mult = 1) { return Object.entries(cost).every(([k, v]) => has(k, v * mult)); }
function payMats(cost, mult = 1) { for (const [k, v] of Object.entries(cost)) takeItem(k, v * mult); }
const itemByUid = u => P.gear.find(g => g.uid === u);

/* ---------- atributos e estatísticas ---------- */
function attrTotal() {
  const c = CLASSES[P.cls], A = {};
  for (const k of Object.keys(ATTRS)) A[k] = c.base[k] + (c.grow[k] || 0) * (P.lvl - 1) + (P.attrs[k] || 0);
  return A;
}
function gearStats(it) {
  const g = GEAR[it.key], pl = it.plus || 0, k = 1 + .12 * pl, out = {}, add = (s, v) => { out[s] = (out[s] || 0) + v; };
  for (const [s, v] of Object.entries(g.sx ? sxStats(it) : it.st)) add(s, v * k); // peça de conjunto novo: acompanha o nível
  if (g.slot === 'arma' && pl) add(it.st.atkm ? 'atkm' : 'atk', UP_FLAT[Math.min(5, g.tier || 0)] * pl); /* armas: valor fixo por nível (ajuste 6/12/2026) */
  for (const a of it.aff || []) add(a.k, a.v);
  for (const [s, v] of Object.entries(gemStats(it))) add(s, v);
  (it.perks || []).forEach((p, i) => { if (pl >= 3 * (i + 1)) for (const [s, v] of Object.entries(PERKS[p].st)) add(s, v); }); /* bônus do +3/+6/+9 só vale enquanto o item tiver esse nível */
  return out;
}
function calcStats() {
  const c = CLASSES[P.cls], L = P.lvl, R = id => P.ranks[id] || 0, A = attrTotal(), g = {};
  for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; for (const [k, v] of Object.entries(gearStats(it))) g[k] = (g[k] || 0) + v; }
  const uq = {}; for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (it && GEAR[it.key].fx) uq[GEAR[it.key].fx] = 1; }
  const sets = setInfo(); P.sets = sets;
  for (const S of Object.values(sets)) { const F = SET_FAM[S.fam]; const bon = Object.assign({}, S.n >= 2 ? F.b2(S.tier) : {}, S.n >= 3 ? F.b3(S.tier) : {}); for (const [k, v] of Object.entries(bon)) { if (k === 'setPerk') uq[v] = 1; else g[k] = (g[k] || 0) + v; } }
  sxApply(g, uq); // conjuntos de 5 peças e sinergias (ajuste 10/12/2026, item 14)
  for (const k of Object.keys(ATTRS)) A[k] += g[k] || 0;
  const fx = {};
  for (const sl of ['food', 'drink']) { const b = P.buffs[sl]; if (!b || b.t <= 0) continue; const d = DISHES[b.id], mul = FOODQ[b.q || 0][1]; for (const [k, v] of Object.entries(d.fx)) fx[k] = (fx[k] || 0) + (typeof v === 'number' && v < 1 && !k.startsWith('imm') ? v * mul : v); }
  if (fx.allP) for (const k of Object.keys(A)) A[k] *= 1 + fx.allP;
  const st = {
    hp: 60 + A.VIT * 12 + (L - 1) * 8 + (g.hp || 0), mp: 30 + A.INT * 4 + A.ESP * 3 + (L - 1) * 3 + (g.mp || 0),
    atk: Object.entries(c.atkW).reduce((s, [k, w]) => s + A[k] * w, 0) + (g.atk || 0), atkm: A.INT * 2.2 + A.ESP * .6 + (g.atkm || 0),
    def: A.VIT * .8 + A.FOR * .2 + (g.def || 0), res: A.ESP * 1.2 + A.INT * .2 + (g.res || 0),
    crit: .05 + A.DES * .0025 + (g.crit || 0), critDmg: 1.5, aspd: 1 + A.DES * .003, /* DES: +0,25% de crítico e +0,3% de velocidade por ponto (antes 0,4% e 0,6%; ajuste 11/12/2026, item 1) */ spd: 72 * (1 + (g.spd || 0)), mpr: (P.cls === 'mag' ? 1 : .5) + .25 * Math.floor(A.INT / 10) + (g.mpr || 0),
    dodge: A.DES * .002 + (g.dodge || 0), range: 1, ls: g.ls || 0, shield: 0, skill: g.skill || 0, poisonR: 0, cdr: g.cdr || 0, bossP: g.bossP || 0, uq, A, fx
  };
  st.aspd += g.aspd || 0; st.critDmg += g.critDmg || 0; if (g.burn) fx.burn = (fx.burn || 0) + g.burn;
  st.def *= 1 + (g.defP || 0); st.hp *= 1 + (g.hpP || 0); st.mp *= 1 + (g.mpP || 0); st.atkm *= 1 + (g.atkmP || 0); st.spd *= 1 + (g.spdP || 0);
  st.hp *= 1 + .08 * R('ferro'); st.def += 3 * R('ferro'); st.ls += .02 * R('sangue'); st.crit += .03 * R('afiada'); st.critDmg += .1 * R('afiada');
  st.mpr *= 1 + .25 * R('mente'); if (P.cls === 'mag') st.mpr *= 1.3 + .05 * Math.max(0, R('fluxo') - 1); /* passiva Fluxo Arcano (sobe com pontos) */ st.mp += 10 * R('mente'); st.skill += .06 * R('foco'); st.shield = .08 * R('escudo');
  st.crit += .04 * R('aguia'); st.range += .08 * R('aguia'); st.spd *= 1 + .05 * R('leve'); st.dodge += .03 * R('leve'); st.poisonR = R('veneno');
  st.spd *= 1 + .03 * R('vento'); st.hp *= 1 + .03 * R('inabalavel'); if (P.cls === 'esp') st.hp *= 1.2; /* Guerreiro: +20% de vida (ajuste 10/12/2026) */ /* ramos (ajuste 6/12/2026): as antigas especializações viraram nós da árvore */
  st.atk *= 1 + (fx.atkP || 0); st.atkm *= 1 + (fx.atkmP || 0); st.def *= 1 + (fx.defP || 0); st.res *= 1 + (fx.resP || 0); st.hp *= 1 + (fx.hpP || 0); st.spd *= 1 + (fx.spdP || 0); st.mpr *= 1 + (fx.mprP || 0); st.crit += fx.crit || 0;
  st.hp = Math.round(st.hp); st.mp = Math.round(st.mp);
  P.st = st;
  if (P.hp !== undefined) { P.hp = Math.min(P.hp, st.hp); P.mp = Math.min(P.mp, st.mp); }
}
/* rank da habilidade; a passiva de classe começa no 1 */
const rankOf = id => P.ranks[id] || 0;
/* aprende 1 nível; ativas novas entram sozinhas no primeiro botão livre */
function learnSkill(id) {
  const n = TREES[P.cls].find(o => o.id === id); if (!n || canLearn(n) !== true) return false;
  P.ranks[id] = rankOf(id) + 1; P.points--;
  if (!SK[id].passive) { P.bar = P.bar || []; if (!P.bar.includes(id)) { let i = 0; while (i < 5 && P.bar[i]) i++; if (i < 5) P.bar[i] = id; } }
  calcStats(); renderActions(); sfx('mastery'); G.save(true); return true;
}
/* põe a habilidade no botão i (troca de lugar se já estava em outro) */
function setBar(id, i) { P.bar = P.bar || []; const j = P.bar.indexOf(id); if (j >= 0) P.bar[j] = P.bar[i] || null; P.bar[i] = id; renderActions(); G.save(true); }
/* redefinir: devolve todos os pontos de habilidade (a passiva de classe volta ao 1) */
const resetCost = () => P.resetFree ? 0 : 60 * P.lvl;
function resetTree() {
  const c = resetCost(); if (P.gold < c) return G.toast('Ouro insuficiente.');
  P.gold -= c; P.resetFree = 0; let n = 0; const cp = CLASSES[P.cls].cp;
  for (const [k, v] of Object.entries(P.ranks)) n += k === cp ? Math.max(0, v - 1) : v;
  P.ranks = { [cp]: 1 }; P.points += n; P.bar = []; calcStats(); renderActions(); G.toast(`Habilidades redefinidas: ${n} pontos devolvidos.`); G.save(true);
}
/* save antigo (árvore de 7 nós + especialização): devolve todos os pontos uma vez */
function migrateTree(v) { // v = treeV do save cru (antes de completar com os valores novos)
  if (v === 2) return;
  P.points = P.lvl + (P.quests.done.s_spec ? 2 : 0); P.ranks = { [CLASSES[P.cls].cp]: 1 }; P.spec = null; P.specOK = 0; P.bar = []; P.treeV = 2; P.resetFree = 1;
  setTimeout(() => G.banner('Árvore de habilidades nova!', `Três ramos por classe. Seus ${P.points} pontos foram devolvidos.`), 1500);
}
function gainXP(n, src) {
  if (P.lvl >= MAXL) return;
  P.xp += n;
  while (P.lvl < MAXL && P.xp >= xpNeed(P.lvl)) {
    P.xp -= xpNeed(P.lvl); P.lvl++; P.points++; P.free += 3;
    calcStats(); P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .3); P.mp = Math.min(P.st.mp, P.mp + P.st.mp * .3); // antes: cura total a cada nível
    G.banner(`Nível ${P.lvl}`, '+3 pontos de atributo e +1 ponto de habilidade'); sfx('lvl');
    burst(P.x, P.y - 8, 0xfeae34, 24, 60, 90, .9); ringFx(P.x, P.y - 4, 50, 0xfeae34, .7);
    bus.emit('level', P.lvl); G.save(true);
  }
  if (P.lvl >= MAXL) P.xp = 0;
}
function gainMastery(id, n) { const m = mastery(id); if (m.l >= 10) return; m.x += n; while (m.l < 10 && m.x >= mNeed(m.l)) { m.x -= mNeed(m.l); m.l++; const nm = id === 'basic' ? CLASSES[P.cls].basic.name : SK[id].name; if ([4, 7, 10].includes(m.l)) G.banner(`${nm} · Maestria ${m.l}`, `Visual ${M_TIER[mTier(id)]}${M_AREA.has(id) ? ' e área maior' : ''}`); else G.toast(`${nm}: Maestria ${m.l}`); sfx('mastery'); bus.emit('mastery', m.l); } }
function prof(k) { return P.prof[k] || (P.prof[k] = { l: 1, x: 0 }); }
function gainProf(k, n) {
  const p = prof(k); if (p.l >= PROF_MAX) return; const fx = P.st.fx || {}; p.x += n * (1 + (fx.profX || 0));
  while (p.l < PROF_MAX && p.x >= pNeed(p.l)) { p.x -= pNeed(p.l); p.l++; const ms = (PROF_MS[k] || {})[p.l]; if (ms) G.banner(`${PROFS[k]} ${p.l}`, `Novo bônus: ${ms}`); else G.toast(`${PROFS[k]} subiu para o nível ${p.l}: ${profBonusTxt(k)}`); sfx('mastery'); }
}
/* resumo do bônus contínuo de cada profissão (aparece no aviso e no painel) */
function profBonusTxt(k) {
  const l = prof(k).l;
  if (['lenhador', 'mineracao', 'coleta', 'pesca'].includes(k)) return `velocidade +${4 * (l - 1)}%, chance de item extra ${Math.min(100, 3 * l)}%`;
  if (k === 'esfolar') return `chance de material extra ${5 + 2 * l}%`;
  if (k === 'forja') return `qualidade melhor e +${(.5 * (l - 1)).toFixed(1).replace('.', ',')}% de chance de aprimoramento`;
  if (k === 'culinaria') return `qualidade melhor e pratos duram +${3 * l}%`;
  return '';
}

/* ---------- canalização (coletar, voltar à vila etc.) ---------- */
G.channel = null;
function startChannel(o) { G.channel = Object.assign({ t: 0 }, o); }
G.cancelChannel = function (why) { if (!G.channel) return; if (why === 'move' && G.channel.noMove === false) return; G.channel = null; if (why !== 'silent') G.toast('Cancelado'); };
function updateChannel(dt) { const c = G.channel; if (!c) return; c.t += dt; if (c.t >= c.dur) { G.channel = null; c.done(); } }

/* ---------- interação contextual ---------- */
function findInteract() {
  const m = G.map, tx = P.x / 16, ty = (P.y - 4) / 16; let best = null, bd = 1.9;
  const consider = (o, x, y, r = 1.9) => { const d = Math.hypot(x + .5 - tx, y + .5 - ty); if (d < Math.min(bd, r)) { bd = d; best = o; } };
  for (const n of m.nodes) if (!n.depleted && !n.fake && !NODES[n.type].fake) consider({ kind: 'node', n }, n.x + (n.w ? .5 : 0), n.y, NODES[n.type].water ? 2.2 : n.w ? 2.1 : 1.9);
  for (const s of m.stations) consider({ kind: 'station', s }, s.x, s.y, 2);
  for (const n of m.npcs) consider({ kind: 'npc', id: n.id }, n.x, n.y - .3, 1.8);
  m.plots.forEach((p, i) => consider({ kind: 'plot', i }, p.x, p.y, 1.4));
  if (m.waystone) consider({ kind: 'way' }, m.waystone.x, m.waystone.y, 1.9);
  if (m.dgIn) consider({ kind: 'dgin', id: m.dgIn.id }, m.dgIn.x, m.dgIn.y, 2.3);
  if (m.dgOut) consider({ kind: 'dgout' }, m.dgOut.x, m.dgOut.y, 2);
  if (m.dgOut2) consider({ kind: 'dgout' }, m.dgOut2.x, m.dgOut2.y, 2);
  for (const Lv of m.levers || []) if (!Lv.on) consider({ kind: 'lever', L: Lv }, Lv.x, Lv.y, 1.9);
  for (const c of m.chests || []) if (!c.open) consider({ kind: 'chest', c }, c.x, c.y, 2);
  for (const f of G.fires) consider({ kind: 'fire', f }, f.x / 16 - .5, f.y / 16 - .5, 1.8);
  for (const c of G.carcass) if (!c.done) consider({ kind: 'carcass', c }, c.x / 16 - .5, c.y / 16 - .5, 1.8);
  for (const o of advInts()) consider({ kind: 'enc', o }, o.x / 16 - .5, o.y / 16 - .5, 1.9); // missões com mecânica: começar, acender braseiro
  return best;
}
function interactLabel(o) {
  if (!o) return null;
  if (o.kind === 'node') { const N = NODES[o.n.type], T = TOOLS[N.tool]; return T ? { icon: T.icon, text: N.name } : null; }
  if (o.kind === 'station') return o.s.key === 'quadro' ? { icon: 'NH:102', text: 'Quadro de Contratos' } : { icon: 'i_Anvil', text: STATIONS[o.s.key].name };
  if (o.kind === 'npc') return { icon: NPCS[o.id].spr, text: NPCS[o.id].name };
  if (o.kind === 'plot') return { icon: 'i_Seed1', text: 'Canteiro' };
  if (o.kind === 'way') return { icon: 'ND:43', text: 'Pedra-guia' };
  if (o.kind === 'dgin') return { icon: 'NE:19', text: DUNGEONS[o.id].name };
  if (o.kind === 'dgout') return { icon: 'NE:198', text: 'Sair da masmorra' };
  if (o.kind === 'lever') return { icon: 'ND:27', text: 'Acender lanterna' };
  if (o.kind === 'chest') return { icon: 'NE:19', text: 'Abrir baú' };
  if (o.kind === 'fire') return { icon: 'fogueira', text: 'Fogueira' };
  if (o.kind === 'carcass') return { icon: ITEMS[HIDE[o.c.type][0]].icon, text: 'Esfolar ' + (o.c.name || MOBS[o.c.type].name) };
  if (o.kind === 'enc') return { icon: o.o.icon, text: o.o.text };
}
function interact(o) {
  if (!o || P.dead) return;
  if (o.kind === 'node') return gather(o.n);
  if (o.kind === 'station') return o.s.key === 'quadro' ? G.openPanel('contracts') : G.openPanel('station', o.s.key);
  if (o.kind === 'npc') return G.talk(o.id);
  if (o.kind === 'plot') return G.openPanel('plot', o.i);
  if (o.kind === 'way') { if (!P.ways[G.map.id]) { P.ways[G.map.id] = 1; G.toast('Pedra-guia ativada. Use o Mapa para viajar.'); sfx('mastery'); G.save(true); } return G.openPanel('map'); }
  if (o.kind === 'fire') return G.openPanel('station', 'fogueira');
  if (o.kind === 'dgin') return G.openPanel('dungeon', o.id);
  if (o.kind === 'dgout') return dgExit();
  if (o.kind === 'lever') return dgPull(o.L);
  if (o.kind === 'chest') return dgOpenChest(o.c);
  if (o.kind === 'carcass') return skin(o.c);
  if (o.kind === 'enc') return o.o.fn();
}
/* Esfolar: 1,5 s no corpo (4% mais rápido por nível), sem ferramenta */
function skin(c) {
  if (c.done) return; const p = prof('esfolar'); faceTo(c.x, c.y);
  startChannel({ dur: 1.5 / (1 + .04 * (p.l - 1)), label: 'Esfolando…', icon: ITEMS[HIDE[c.type][0]].icon, carcass: c, done: () => finishSkin(c) }); sfx('pluck');
}
function finishSkin(c) {
  if (c.done) { G.toast('O corpo sumiu.'); return; } c.done = 1;
  const p = prof('esfolar'), [main, extra] = HIDE[c.type], ch = .05 + .02 * p.l, nx = p.l >= 20 ? 2 : 1; let n = c.n;
  if (Math.random() < ch) n += nx;
  addItem(main, n); const got = [`${ITEMS[main].name} ×${n}`];
  if (extra && p.l >= 10 && Math.random() < ch) { addItem(extra, nx); got.push(`${ITEMS[extra].name} ×${nx}`); }
  gainProf('esfolar', 3 + (c.n > 1 ? 2 : 0)); G.toast(got.join(' · '));
  burst(c.x, c.y - 4, 0xb07a52, 8, 40, 40, .5); sfx('pop'); removeCarcass(c);
}
function gather(n) {
  const N = NODES[n.type], T = TOOLS[N.tool];
  if (!T || n.fake || N.fake) return;
  if ((P.tools[N.tool] || 0) < N.tier) { G.toast(P.tools[N.tool] ? `Precisa de ${T.name} ${T.tiers[N.tier - 1]} para ${N.name}` : `Você precisa de uma ${T.name}. ${N.tool === 'vara' ? 'Fale com o Pescador Zé na vila.' : ''}`); sfx('error'); return; }
  const p = prof(N.prof), fx = P.st.fx || {};
  const dur = (N.water ? 2.6 : N.prof === 'coleta' ? 1.1 : 1.6) / (1 + .04 * (p.l - 1) + (N.prof === 'pesca' && p.l >= 5 ? .15 : 0) + (fx.gatherS || 0) + .15 * (P.tools[N.tool] - N.tier));
  faceTo(n.x * 16 + (n.w ? 16 : 8), n.y * 16 + 8);
  startChannel({ dur, label: N.name, icon: T.icon, done: () => finishGather(n) });
  sfx(N.prof === 'lenhador' ? 'chop' : N.prof === 'mineracao' ? 'mine' : N.water ? 'splash' : 'pluck');
}
function finishGather(n) {
  if (n.depleted) return;
  const N = NODES[n.type], p = prof(N.prof), fx = P.st.fx || {};
  let q = randi(N.n[0], N.n[1]); if (Math.random() < .03 * p.l + (fx.gatherX || 0)) q++;
  if (p.l >= 20) q++; /* marco 20: +1 sempre */
  addItem(N.item, q); bus.emit('gather', { id: N.item, n: q });
  const rareM = (p.l >= 5 && N.prof !== 'pesca' ? 1.25 : 1) * (N.prof === 'pesca' && p.l >= 15 ? 2 : 1);
  if (N.rare && Math.random() < N.rare[1] * (1 + .05 * p.l) * rareM) { if (GEAR[N.rare[0]]) giveGear(N.rare[0], 0); else addItem(N.rare[0], 1); G.toast('Achado raro!'); sfx('rare'); }
  gainProf(N.prof, 2 + N.tier);
  if (N.prof === 'mineracao' && Math.random() < (.015 + .01 * N.tier) * (p.l >= 10 ? 1.5 : 1)) { const gm = randomGem(0); addItem(gm, 1); G.toast(`Gema encontrada: ${ITEMS[gm].name}!`); sfx('rare'); }
  burst(n.x * 16 + (n.w ? 16 : 8), n.y * 16 + 6, N.prof === 'lenhador' ? 0x8a5a30 : N.prof === 'mineracao' ? 0x8b9bb4 : N.water ? 0x9fe2ff : 0x65a556, 8, 40, 40, .5);
  if (!(N.prof === 'lenhador' && p.l >= 15 && Math.random() < .1)) n.hits--; /* lenhador 15: 10% de não gastar o corte */
  const bonusHit = (N.prof === 'lenhador' && p.l >= 10) || (N.prof === 'mineracao' && p.l >= 15) || (N.prof === 'pesca' && p.l >= 10);
  if (n.hits <= 0 && bonusHit && !n.bonus) { n.hits = 1; n.bonus = 1; } /* marco: o nó aguenta +1 */
  if (n.hits <= 0) { n.depleted = 1; n.bonus = 0; n.regrow = G.time + N.regrow * (G.map.id === 'vila' ? .4 : 1) * (N.prof === 'coleta' && p.l >= 15 ? .75 : 1); setNodeTile(n); }
  sfx('pop');
}
/* brilho leve nas plantas de coleta perto do herói, para diferenciar de decoração (ajuste 6/12/2026, item 8) */
function glintNodes() {
  for (const n of G.map.nodes) {
    const N = NODES[n.type]; if (!N || N.prof !== 'coleta' || n.depleted || n.fake) continue;
    const x = n.x * 16 + 8, y = n.y * 16 + 6; if (Math.abs(x - P.x) > 220 || Math.abs(y - P.y) > 130 || Math.random() > .45) continue;
    burst(x + rand(-4, 4), y - 4, 0xfff6b0, 2, 8, 14, .7, 1);
  }
}
function updateNodes() { for (const n of G.map.nodes) if (n.depleted && n.regrow && G.time > n.regrow && n.type !== 'toco') { if (Math.hypot(n.x * 16 - P.x, n.y * 16 - P.y) < 20) continue; n.depleted = 0; n.hits = NODES[n.type].hits || 1; n.regrow = 0; setNodeTile(n); } }

/* ---------- equipamentos ---------- */
function rollQuality(profK) {
  const f = prof(profK).l, w = [60 - 3 * f, 28 + 1.5 * f, 10 + f, 2 + .5 * f], tot = w.reduce((a, b) => a + b, 0);
  let x = Math.random() * tot, q = 0; for (; q < 3; q++) { if (x < w[q]) break; x -= w[q]; } return q;
}
function qualityOdds(profK) { const f = prof(profK).l, w = [60 - 3 * f, 28 + 1.5 * f, 10 + f, 2 + .5 * f], t = w.reduce((a, b) => a + b, 0); return w.map(v => v / t); }
const AFF_CLS = { esp: ['FOR', 'VIT', 'crit', 'ls', 'hp'], mag: ['INT', 'ESP', 'mpr', 'hp', 'VIT'], arq: ['DES', 'VIT', 'crit', 'spd', 'ls'] }; // afixos úteis para a classe
const AFF_POOL = [['FOR', 1], ['INT', 1], ['DES', 1], ['VIT', 1], ['ESP', 1], ['crit', .01], ['spd', .015], ['ls', .008], ['mpr', .2], ['hp', 10]];
function giveGear(key, q = 0) {
  const g = GEAR[key], st = {};
  for (const [k, v] of Object.entries(g.st)) st[k] = k === 'crit' || k === 'spd' || k === 'mpr' ? +(v * QUALITY[q][1]).toFixed(3) : Math.round(v * QUALITY[q][1]);
  const aff = [];
  const pool = AFF_POOL.filter(([k]) => (AFF_CLS[g.cls || P.cls] || []).includes(k));
  for (let i = 0; i < (q >= 3 ? 2 : q >= 2 ? 1 : 0); i++) { const [k, b] = pick(pool.length ? pool : AFF_POOL); const v = b * (1 + g.tier); aff.push({ k, v: b < 1 ? +v.toFixed(3) : Math.round(v) }); }
  const it = { uid: P.uidN++, key, q, st, aff, plus: 0, gems: [] }; P.gear.push(it);
  bus.emit('gear', it); return it;
}
function equip(uid) {
  const it = itemByUid(uid), g = GEAR[it.key];
  if (g.cls && g.cls !== P.cls) return G.toast(`Só ${CLASSES[g.cls].name} pode usar.`);
  if (P.lvl < g.lvl) return G.toast(`Requer nível ${g.lvl}.`);
  P.eq[g.slot] = uid; calcStats(); refreshHero(); sfx('equip'); bus.emit('equip', it); G.save(true);
}
function upgradeCost(it) {
  const g = GEAR[it.key], mat = g.mat || 'lingote_cobre', n = (it.plus || 0) + 1;
  const q = g.unique ? Math.ceil(n / 2) : ITEMS[mat] && ITEMS[mat].value > 100 ? Math.ceil(n / 3) : n * 2;
  return { cost: { [mat]: q }, gold: Math.round(n * 24 * (g.tier + 1) * (n > 5 ? 1.8 : 1)), chance: Math.min(1, (UP_CHANCE[n - 1] || 0) + .005 * (prof('forja').l - 1)) }; /* Ferreiro: +0,5% por nível acima do 1 */
}
/* toda tentativa pode falhar (gasta material e ouro); do +8 em diante a falha derruba 1 nível. Pedra de Proteção garante. */
function upgrade(uid, protect) {
  const it = itemByUid(uid); if (!it || (it.plus || 0) >= UP_MAX) return;
  if (it.perkPending) return G.toast('Escolha antes o bônus deste marco.');
  const u = upgradeCost(it); if (!hasMats(u.cost) || P.gold < u.gold) return G.toast('Faltam materiais ou ouro.');
  if (u.chance >= 1) protect = false;
  if (protect && !takeItem('pedra_protecao')) return G.toast('Sem Pedra de Proteção.');
  payMats(u.cost); P.gold -= u.gold; gainProf('forja', 4);
  if (!protect && Math.random() > u.chance) {
    sfx('break');
    if ((it.plus || 0) + 1 >= UP_DROP) { it.plus--; calcStats(); G.toast(`Falhou! ${GEAR[it.key].name} caiu para +${it.plus}.`); }
    else G.toast(`Falhou! ${GEAR[it.key].name} continua +${it.plus || 0}.`);
    G.save(true); return;
  }
  it.plus = (it.plus || 0) + 1;
  if (GEAR[it.key].slot === 'arma' && [3, 6, 9].includes(it.plus) && (it.perks || []).length < it.plus / 3) { it.perkPending = it.plus; G.toast('Marco atingido: escolha um bônus para a arma.'); }
  calcStats(); sfx('anvil'); G.toast(`${GEAR[it.key].name} +${it.plus}`); G.save(true);
}
function choosePerk(uid, p) { const it = itemByUid(uid); if (!it || !it.perkPending || !perkChoices(it, it.perkPending).includes(p)) return; (it.perks = it.perks || []).push(p); it.perkPending = 0; calcStats(); sfx('mastery'); G.toast(`${PERKS[p].name}: ${PERKS[p].desc}`); G.save(true); }
/* joalheria */
function socketGem(uid, gem) {
  const it = itemByUid(uid), n = socketCount(it); it.gems = it.gems || [];
  const free = [...Array(n).keys()].find(i => !it.gems[i]); if (free === undefined) return G.toast('Sem encaixe livre.');
  if (!takeItem(gem)) return; it.gems[free] = gem; calcStats(); sfx('equip'); G.toast(`${ITEMS[gem].name} encaixado.`); G.save(true);
}
const UNSOCKET_GOLD = [20, 60, 150];
function unsocketGem(uid, i, keep) {
  const it = itemByUid(uid), gem = it && it.gems && it.gems[i]; if (!gem) return;
  if (keep) { const c = UNSOCKET_GOLD[ITEMS[gem].gt]; if (P.gold < c) return G.toast(`Precisa de ${c} de ouro.`); P.gold -= c; addItem(gem, 1, 1); }
  it.gems[i] = null; calcStats(); sfx(keep ? 'pop' : 'break'); G.toast(keep ? 'Gema retirada.' : 'Gema quebrada.'); G.save(true);
}
function combineGems(type, t) { const id = gemId(type, t); if (t >= 2 || !has(id, 3)) return; const c = [15, 45][t]; if (P.gold < c) return G.toast(`Precisa de ${c} de ouro.`); takeItem(id, 3); P.gold -= c; addItem(gemId(type, t + 1), 1); sfx('craft'); G.save(true); }
function randomGem(t = 0) { return gemId(pick(Object.keys(GEMS)), t); }
function salvage(uid, quiet) {
  const it = itemByUid(uid), g = it && GEAR[it.key]; if (!it || it.lock || Object.values(P.eq).includes(uid)) return;
  const back = []; for (const gm of it.gems || []) if (gm) { addItem(gm, 1, 1); back.push(ITEMS[gm].name); } for (const [k, v] of Object.entries(g.cost || {})) { const n = Math.floor(v * .4); if (n > 0) { addItem(k, n, 1); back.push(`${ITEMS[k].name} ×${n}`); } }
  P.gear = P.gear.filter(x => x !== it); if (!quiet) { G.toast(back.length ? 'Recuperou ' + back.join(', ') : 'Item desmontado'); sfx('pop'); }
  return back;
}
/* peças guardadas que já não servem: Comum/Bom, 5+ níveis abaixo; nunca conjunto, único, aprimorado ou trancado (ajuste 10/12/2026, item 7) */
function inferiorGear() {
  const eq = Object.values(P.eq);
  return P.gear.filter(it => { const g = GEAR[it.key]; return g && g.cost && !eq.includes(it.uid) && !it.lock && !(it.plus > 0) && !g.set && !g.unique && !g.uset && (it.q || 0) <= 1 && g.lvl <= P.lvl - 5; });
}
function salvageMany(list) {
  const got = {}; for (const it of list) { const g = GEAR[it.key]; for (const [k, v] of Object.entries(g.cost || {})) { const n = Math.floor(v * .4); if (n > 0) got[k] = (got[k] || 0) + n; } salvage(it.uid, 1); }
  const txt = Object.entries(got).map(([k, n]) => `${ITEMS[k].name} ×${n}`).join(', ');
  G.toast(`${list.length} peça(s) desmontada(s).${txt ? ' Recuperou ' + txt : ''}`, 4000); sfx('pop'); G.save(true);
}
/* vender excedente: guarda 20 de cada material, vende o resto dentro do limite do dia */
const KEEP = 20;
function surplusPlan() {
  let room = sellRoom(), n = 0, gold = 0; const sell = [];
  const ks = Object.keys(P.bag).filter(k => { const d = ITEMS[k]; return d && (d.cat === 'mat' || d.cat === 'ing') && !BOSS_SAFE.includes(k) && P.bag[k] > KEEP; }).sort((a, b) => ITEMS[a].value - ITEMS[b].value);
  for (const k of ks) { const v = Math.floor(ITEMS[k].value * SELL); if (v < 1) continue; const q = Math.min(P.bag[k] - KEEP, Math.floor(room / v)); if (q < 1) continue; sell.push([k, q, v]); n += q; gold += q * v; room -= q * v; }
  return { n, gold, sell };
}
const BOSS_SAFE = ['coroa_gosma', 'glandula', 'coracao_golem', 'olho_mae', 'filacterio', 'essencia_antiga', 'fragmento_reliquia', 'pedra_protecao', 'olho_ciclope', 'coracao_brasa'];
function sellSurplus(s) { for (const [k, q, v] of s.sell) if (takeItem(k, q)) paySell(q * v); sfx('coins'); G.toast(`Vendeu ${s.n} materiais: +${s.gold} de ouro.`); G.save(true); }
function gearValue(it) { const g = GEAR[it.key]; return Math.round(((g.gold || 10) + g.tier * 20 + it.q * 30 + (it.plus || 0) * 40) * SELL); }
const SELL = .25; // venda dá 25% do valor (ouro vem das missões)
/* limite diário de ouro da loja (ajuste 6/12/2026, achado C1 da auditoria: vender minério dava até 43 mil de ouro/h) */
const sellCap = () => 100 + 20 * P.lvl;
function sellRoom() { const d = new Date().toDateString(); if (!P.sellDay || P.sellDay.d !== d) P.sellDay = { d, g: 0 }; return Math.max(0, sellCap() - P.sellDay.g); }
function paySell(g) { sellRoom(); P.sellDay.g += g; P.gold += g; }

/* ---------- craft ---------- */
function canCraft(r, mult = 1) { return P.lvl >= r.lvl && hasMats(r.cost, mult) && P.gold >= r.gold * mult; }
function craft(id, mult = 1) {
  const r = RECIPES[id]; if (!r || !canCraft(r, mult)) return G.toast('Faltam materiais, ouro ou nível.');
  payMats(r.cost, mult); P.gold -= r.gold * mult; P.stats.crafts += mult;
  if (r.gear) { const q = rollQuality('forja'); const it = giveGear(r.out, q); gainProf('forja', 4 + 3 * GEAR[r.out].tier); if (q >= 2) G.banner(QUALITY[q][0] + '!', GEAR[r.out].name); else G.toast(`Forjou ${GEAR[r.out].name} (${QUALITY[q][0]})`); bus.emit('craftgear', it); if (!P.eq[GEAR[r.out].slot]) equip(it.uid); }
  else if (r.tool) { P.tools[r.tool] = Math.max(P.tools[r.tool] || 0, r.tier); G.banner('Ferramenta nova', `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}`); gainProf('forja', 6); }
  else { addItem(r.out, r.qty * mult, 1); G.toast(`Produziu ${ITEMS[r.out].name} ×${r.qty * mult}`); gainProf('forja', 1 * mult); }
  bus.emit('craft', { id: r.out, n: r.qty * mult }); sfx(r.station === 'forja' ? 'anvil' : 'craft'); G.save(true);
}

/* ---------- culinária ---------- */
function canCookDish(k, mult = 1) { return hasMats(DISHES[k].ing, mult); }
function cookDish(k, bonusQ = 0) {
  const d = DISHES[k]; if (!canCookDish(k)) return G.toast('Faltam ingredientes.');
  payMats(d.ing); const c = prof('culinaria').l, w = [55 - 2 * c, 30 + c, 12 + .7 * c, 3 + .3 * c], tot = w.reduce((a, b) => a + b, 0);
  let x = Math.random() * tot, q = 0; for (; q < 3; q++) { if (x < w[q]) break; x -= w[q]; }
  q = Math.min(3, q + bonusQ);
  addItem(`${k}|${q}`, 1, 1); gainProf('culinaria', 3 + Object.keys(d.ing).length);
  G.toast(`Preparou ${d.name} (${FOODQ[q][0]})`); sfx('cook'); bus.emit('cook', { id: k, n: 1 }); G.save(true);
}
function experiment(types) {
  const set = [...new Set(types)].sort().join(',');
  const found = Object.keys(DISHES).find(k => k !== 'gororoba' && Object.keys(DISHES[k].ing).sort().join(',') === set);
  if (found) {
    const isNew = !P.known.includes(found);
    if (isNew) { P.known.push(found); G.banner('Receita descoberta!', DISHES[found].name); bus.emit('discover', { id: found, n: 1 }); sfx('lvl'); }
    if (canCookDish(found)) cookDish(found); else G.toast(isNew ? 'Receita anotada. Junte as quantidades certas para cozinhar.' : 'Faltam quantidades para esta receita.');
  } else {
    if (!types.every(t => has(t))) return G.toast('Faltam ingredientes.');
    types.forEach(t => takeItem(t)); addItem('gororoba|0', 1, 1); G.toast('Saiu… Gororoba.'); sfx('error'); gainProf('culinaria', 1);
  }
  G.save(true);
}
function eat(key) {
  const d = itemDef(key); if (!d || d.cat !== 'dish') return;
  const D = DISHES[d.dish]; if (!takeItem(key)) return;
  P.buffs[D.slot] = { id: d.dish, q: d.q, t: D.dur * FOODQ[d.q][2] * (1 + .03 * prof('culinaria').l) }; /* culinária: +3% de duração por nível */
  calcStats(); G.toast(`${D.name}: ${D.txt}`); sfx('eat'); burst(P.x, P.y - 10, 0xfeae34, 8, 30, 40);
}
function updateBuffs(dt) {
  let ch = false;
  for (const sl of ['food', 'drink']) { const b = P.buffs[sl]; if (b && b.t > 0) { b.t -= dt; if (b.t <= 0) { delete P.buffs[sl]; ch = true; G.toast(`O efeito de ${DISHES[b.id].name} acabou.`); } } }
  if (ch) calcStats();
}
const POT_CD = 12; // recarga compartilhada das poções (antes 1,5 s)
function usePotion(id) {
  if (P.dead) return; if ((G.potCd || 0) > 0) return;
  if (!has(id)) return G.toast(`Sem ${ITEMS[id].name}. Faça na alquimia ou compre na loja.`);
  const it = ITEMS[id]; if (P.st.uq.u_bolsa && Math.random() < .3) floatText(P.x, P.y - 30, 'Poção poupada!', '#7bd389', .85); else takeItem(id); G.potCd = POT_CD; // Anel do Rei Guaxinim
  if (it.heal) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * it.heal * (P.st.uq.u_calice ? 1.5 : 1));
  if (it.mana) P.mp = Math.min(P.st.mp, P.mp + P.st.mp * it.mana);
  if (it.cure) { P.status.poison = null; P.status.burn = null; P.status.slow = 0; P.status.root = 0; P.status.freeze = 0; }
  fxPlay('boost', P.x, P.y - 10, { follow: P, dy: -10, tint: it.heal ? 0xff9a8a : 0x9ab8ff }); sfx('potion');
}
function placeFire() {
  if (!takeItem('kit_fogueira')) return G.toast('Sem kit de fogueira.');
  G.fires.push({ x: P.x + Math.cos(P.face) * 14, y: P.y + Math.sin(P.face) * 10, t: 150, spr: G.scene.add.sprite(P.x + Math.cos(P.face) * 14, P.y + Math.sin(P.face) * 10, 'atlas', fr('fogueira')).setOrigin(.5, 1).setDepth(P.y) });
  G.toast('Fogueira acesa por 2 minutos e meio. Toque nela para cozinhar.'); sfx('fire');
}

/* ---------- quests ---------- */
function questDef(id) { return QUESTS.find(q => q.id === id); }
function questAvailable(q) { if (P.quests.done[q.id] || P.quests.active[q.id]) return false; if (q.req && !q.req.every(r => P.quests.done[r])) return false; return true; }
function questsFor(npc) {
  const av = QUESTS.filter(q => q.giver === npc && questAvailable(q));
  const act = Object.keys(P.quests.active).map(questDef).filter(q => q && (q.giver === npc || q.obj.some(o => o.t === 'talk' && o.npc === npc)));
  return { av, act };
}
/* dificuldade que vale para a recompensa: a menor entre a de quando aceitou e a de agora (trocar para Pesadelo na vila antes de entregar pagava +78%) */
function payDiff(d0) { const A = DIFFS[d0] || DIFFS[P.diff], B = DIFFS[P.diff]; return { xp: Math.min(A.xp, B.xp), gold: Math.min(A.gold, B.gold) }; }
/* recompensa da missão: a mesma conta no painel e na entrega */
function questPay(q, a) { const r = q.rew, D = payDiff(a && a.diff), ql = Math.max(1, q.lvl || P.lvl); return { xp: Math.round((r.xp || 0) * xpNeed(ql) / xpNeedOld(ql) * questStarMul(q) * (1 + (D.xp - 1) * .5) * (q.ch ? 1 : 1.5)), /* secundária: +50% de XP na primeira (e única) conclusão (Fase D, item 16) */ gold: Math.round((r.gold || 0) * questStarMul(q) * (1 + (D.gold - 1) * .5)) }; }
function questDone(id) { const q = questDef(id), a = P.quests.active[id]; return q && a && q.obj.every((o, i) => a.p[i] >= o.n); }
function acceptQuest(id) {
  const q = questDef(id); if (q.lvl && P.lvl < q.lvl) return G.toast(`Requer nível ${q.lvl}.`);
  P.quests.active[id] = { p: q.obj.map(o => o.t === 'reach' && P.visited[o.region] ? o.n : 0), diff: P.diff };
  if (q.giveTool) { P.tools[q.giveTool[0]] = Math.max(P.tools[q.giveTool[0]] || 0, q.giveTool[1]); G.toast(`Recebeu ${TOOLS[q.giveTool[0]].name}.`); }
  if (q.giveItems) for (const [k, v] of Object.entries(q.giveItems)) addItem(k, v);
  G.toast(`Missão aceita: ${q.title}`); sfx('quest'); G.save(true);
}
function turnInQuest(id) {
  const q = questDef(id); if (!questDone(id)) return;
  const { xp, gold } = questPay(q, P.quests.active[id]);
  delete P.quests.active[id]; P.quests.done[id] = 1;
  const r = q.rew;
  P.gold += gold; if (r.items) for (const [k, v] of Object.entries(r.items)) addItem(k, v); if (r.rep) P.rep += r.rep; else P.rep += 5;
  if (r.pts) { P.points += r.pts; G.toast(`+${r.pts} pontos de habilidade! Abra a Árvore.`); }
  G.banner('Missão concluída', `${q.title} · +${fmt(xp)} XP · +${fmt(gold)} ouro`); sfx('questDone');
  gainXP(xp); advTurnIn(q); G.save(true); // escolha 1 de 3 e baú de capítulo
}
function questProgress(type, key, n = 1, extra) {
  for (const [id, a] of Object.entries(P.quests.active)) {
    const q = questDef(id); if (!q) continue;
    q.obj.forEach((o, i) => {
      if (a.p[i] >= o.n) return;
      let ok = false;
      if (o.t === type) {
        if (type === 'kill') ok = o.mob === key || o.mob === 'any';
        else if (type === 'gather' || type === 'craft') ok = o.item === key;
        else if (type === 'cook') ok = o.dish === key; else if (type === 'reach') ok = o.region === key; else if (type === 'talk') ok = o.npc === key;
        else if (type === 'enc') ok = o.k + ':' + o.region === key; else if (type === 'dg' || type === 'dgh') ok = !o.dg || o.dg === key; // Fase D: tipo e região do encontro; masmorra certa
        else ok = true;
      }
      if (ok) { a.p[i] = Math.min(o.n, a.p[i] + n); if (a.p[i] >= o.n) { G.toast(`${q.title}: objetivo concluído`); sfx('tick'); } }
    });
  }
  for (const c of P.contracts.active) {
    if (c.prog >= c.n) continue;
    if (c.t === type && (c.t === 'elite' || c.target === key)) { c.prog = Math.min(c.n, c.prog + n); if (c.prog >= c.n) { G.toast(`Contrato pronto: volte ao quadro. (${c.label})`); sfx('tick'); } }
  }
  for (const c of P.daily.list) {
    if (c.claimed || c.prog >= c.n) continue;
    if (c.t === type && (c.t === 'elite' || c.target === key)) { c.prog = Math.min(c.n, c.prog + n); if (c.prog >= c.n) { G.toast(`Diária pronta: volte ao quadro.`); sfx('tick'); } }
  }
}
/* contratos */
function regionsForLevel() { return Object.keys(REGIONS).filter(k => k !== 'vila' && !REGIONS[k].dg && REGIONS[k].lv[0] <= P.lvl + 2).sort((a, b) => REGIONS[b].lv[0] - REGIONS[a].lv[0]).slice(0, 2); }
/* estrelas: 1 a 5. Mais estrelas = mais quantidade, região mais alta, alvos especiais e condição "sem cair"; recompensa cresce bem mais */
const STAR_MUL = [0, 1, 1.6, 2.4, 3.5, 5];
const maxStars = () => Math.min(5, 2 + repLevel());
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
function questStars(q) { const L = q.lvl || 1; let s = 1 + (L >= 5) + (L >= 11) + (L >= 17); if (q.obj.some(o => o.t === 'kill' && MOBS[o.mob] && MOBS[o.mob].boss)) s++; if (q.obj.length >= 3 || q.obj.some(o => o.t === 'elite' || (o.n || 0) >= 12)) s++; return clamp(s, 1, 5); }
const questStarMul = q => [1, 1, 1.15, 1.3, 1.5, 1.8][questStars(q)];
function genContract(mult = 1, st, daily) { const c = genContract0(mult, st, daily); c.diff = P.diff; return c; }
function genContract0(mult = 1, st, daily) {
  st = st || randi(1, maxStars());
  const regs = regionsForLevel(), regId = regs.length ? (st >= 3 ? regs[0] : pick(regs)) : 'campina', reg = REGIONS[regId];
  const bReg = st >= 5 && !daily ? regs.find(k => REGIONS[k].boss && P.lvl >= REGIONS[k].lv[0]) : null; // chefe só da região que o herói já alcançou (Fase B: Ciclope e Senhor das Chamas não aparecem antes do nível deles)
  if (bReg) { const B = REGIONS[bReg].boss; return { id: Math.random().toString(36).slice(2, 8), t: 'cboss', target: B, n: 1, prog: 0, stars: 5, label: `Derrote ${MOBS[B].name}`, ...starReward(5, 4, mult, bReg) }; }
  if (st >= 4 && MINIS[regId] && !daily && chance(.5)) return { id: Math.random().toString(36).slice(2, 8), t: 'cmini', target: regId, n: 1, prog: 0, stars: 4, label: `Derrote o mini-chefe ${MINIS[regId].name}`, ...starReward(4, 4, mult, regId) };
  const ac = advContract(st, mult, daily, regId); if (ac) return ac; // Fase D: defesa, caçada e "conclua a masmorra"
  const tpl = pick(CONTRACTS), n = Math.max(1, Math.round(randi(tpl.n[0], tpl.n[1]) * [.6, .8, 1, 1.25, 1.5][st - 1]));
  let target = null, label = '';
  if (tpl.t === 'kill') { const sp = pick(reg.camps); target = sp[0]; label = tpl.label(MOBS[target].name.toLowerCase()); }
  else if (tpl.t === 'gather') { const nk = pick(Object.keys(reg.nodes).filter(k => NODES[k].item && NODES[k].tier <= (P.tools[NODES[k].tool] || 0))); if (!nk) return genContract(mult, st, daily); target = NODES[nk].item; label = tpl.label(ITEMS[target].name.toLowerCase()); }
  else if (tpl.t === 'craft') { const ok = Object.values(RECIPES).filter(r => !r.gear && !r.tool && r.lvl <= P.lvl && ['serraria', 'fornalha', 'tear', 'curtume', 'alquimia'].includes(r.station)); const r = pick(ok); target = r.out; label = tpl.label(ITEMS[target].name.toLowerCase()); }
  else if (tpl.t === 'cook') { target = pick(P.known.filter(k => k !== 'gororoba')); label = tpl.label(DISHES[target].name); }
  else label = tpl.label();
  const c = { id: Math.random().toString(36).slice(2, 8), t: tpl.t, target, n: tpl.t === 'cook' ? Math.min(n, 2) : n, prog: 0, label, stars: st, ...starReward(st, n, mult, regId) };
  if (st >= 4 && chance(.5)) { c.nodeath = 1; c.label += ' sem cair'; }
  return c;
}
/* recompensa em ouro e XP calculada na hora (nível atual e dificuldade); itens sorteados ao gerar */
function contractPay(c) { const D = payDiff(c.diff), M = STAR_MUL[c.stars || 1] * (c.mult || 1) * (c.nodeath ? 1.2 : 1), n = c.n; return { xp: Math.round(xpNeed(P.lvl) * (.06 + .012 * n) * M * (1 + (D.xp - 1) * .5)), gold: Math.round((15 + 6 * P.lvl) * (1 + n / 10) * M * (1 + (D.gold - 1) * .5)) }; }
function starReward(st, n, mult, regId) {
  const M = STAR_MUL[st] * mult, items = {};
  if (st === 3 && chance(.4)) items[randomGem(0)] = 1;
  if (st >= 4) { items[randomGem(st === 5 ? 1 : 0)] = 1; if (chance(.3)) items.pedra_protecao = 1; }
  return { mult, rep: Math.round(3 * st * mult), items, setPiece: st === 5 ? regId : null };
}
function refreshContracts(force) {
  const C = P.contracts, now = Date.now();
  if (force || now > C.refresh) { C.offers = [genContract(), genContract(), genContract()]; C.refresh = now + 15 * 60000; }
  const today = new Date().toISOString().slice(0, 10);
  if (P.daily.date !== today) {
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    if (P.daily.date !== y || !P.daily.list.every(c => c.claimed)) P.daily.streak = P.daily.date === y && P.daily.list.every(c => c.claimed) ? P.daily.streak : 0;
    P.daily.date = today; P.daily.list = [genContract(2, 0, 1), genContract(2, 0, 1), genContract(2, 0, 1)];
  }
}
function acceptContract(id) {
  const C = P.contracts; if (C.active.length >= 3) return G.toast('Máximo de 3 contratos ativos.');
  const i = C.offers.findIndex(c => c.id === id); if (i < 0) return; const c = C.offers[i];
  if ((c.t === 'cboss' || c.t === 'cmini') && C.active.some(o => o.t === c.t)) return G.toast(c.t === 'cboss' ? 'Só um contrato de chefe por vez.' : 'Só um contrato de mini-chefe por vez.');
  c.diff = P.diff; C.active.push(c); C.offers.splice(i, 1); sfx('quest'); // a vaga só é reposta no próximo ciclo de 15 min
}
function dropContract(id) { const C = P.contracts; if (!C.active.some(c => c.id === id)) return; C.active = C.active.filter(c => c.id !== id); P.rep = Math.max(0, P.rep - 5); G.toast('Contrato abandonado: −5 de reputação.'); }
function claimContract(c, daily) {
  if (c.prog < c.n || c.paid || (daily && c.claimed)) return; c.paid = 1; /* toque duplo pagava duas vezes (auditoria 11/12, B1) */ const pay = contractPay(c); c.xp = pay.xp; c.gold = pay.gold; P.gold += c.gold; P.rep += c.rep; gainXP(c.xp);
  for (const [k, v] of Object.entries(c.items || {})) addItem(k, v);
  if (c.setPiece) { const it = giveGear(setPieceFor(c.setPiece), 3); G.toast(`Recompensa: ${GEAR[it.key].name}`); }
  if (daily) { c.claimed = 1; if (P.daily.list.every(x => x.claimed)) { P.daily.streak++; const b = 50 * Math.min(7, P.daily.streak); /* teto de 7 dias (350): sem teto dava 1.500 no dia 30 */ P.gold += b; G.banner('Diárias completas!', `Sequência de ${P.daily.streak} dia(s): +${b} ouro`); } }
  else { P.contracts.active = P.contracts.active.filter(x => x !== c); P.contracts.done++; questProgress('contract', null, 1); }
  G.toast(`Contrato concluído: +${fmt(c.xp)} XP, +${c.gold} ouro`); sfx('questDone'); G.save(true);
}
function repLevel() { let l = 0; REP.forEach((r, i) => { if (P.rep >= r[0]) l = i; }); return l; }
function discount() { return [0, .05, .1, .15, .2][repLevel()]; }

/* ---------- horta ---------- */
function plotState(i) { const p = P.plots[i]; if (!p) return { empty: 1 }; const C = CROPS[p.seed], el = (Date.now() - p.t0) / 1000, T = C.time / (profMs('coleta', 10) ? 1.2 : 1); return { p, C, f: clamp(el / T, 0, 1), left: Math.max(0, T - el) }; }
function plant(i, seed) { if (!takeItem(seed)) return; P.plots[i] = { seed, t0: Date.now() }; sfx('pluck'); G.drawPlots && G.drawPlots(); G.save(true); }
function harvest(i) {
  const s = plotState(i); if (s.empty || s.f < 1) return;
  const n = randi(...s.C.yield) + (Math.random() < .02 * prof('coleta').l ? 1 : 0); addItem(s.C.crop, n); if (chance(.35)) addItem(s.p.seed, 1);
  P.plots[i] = null; gainProf('coleta', 4); questProgress('harvest', null, 1); sfx('pop'); G.drawPlots && G.drawPlots(); G.save(true);
}

/* ---------- eventos ---------- */
G.streak = { n: 0, t: 0 };
bus.on('kill', m => {
  if (G.mode !== 'play') return;
  const D = DIFFS[m.diff || P.diff], fx = P.st.fx || {}, diff = P.lvl - m.lvl; // dificuldade do momento em que o monstro nasceu
  const f = diff > 2 ? Math.max(.05, 1 - (diff - 2) * .3) : diff < -3 ? 1.25 : 1; // monstro fraco quase não dá XP
  G.streak.n = G.streak.t > 0 ? G.streak.n + 1 : 1; G.streak.t = 6;
  const sm = 1 + Math.min(.15, (G.streak.n - 1) * .01);
  const xp = Math.max(1, Math.round(m.xp * (D.killXp || 1) * (m.minor ? .25 : 1) * f * (1 + (fx.xpP || 0)) * sm * (isNight() && G.bloodMoon ? 1.5 : 1)));
  const got = []; // monstros não dão ouro: ouro vem das missões
  const give = (id, n) => { addItem(id, n, 1); got.push(`${ITEMS[id].name} ×${n}`); }; // addItem já avisa as missões
  // comuns: no máximo 1 material por abate (elite: 2 sorteios); nada de equipamento
  if (!m.minor) for (let r = 0; r < (m.elite || m.def.mini ? 2 : 1); r++) {
    for (const [id, ch] of [...m.def.drops].sort(() => Math.random() - .5)) if (!(HIDE[m.type] && id === HIDE[m.type][0]) && Math.random() < Math.min(.85, ch * .45 * D.drop)) { give(id, 1); break; } /* couro só esfolando */
  }
  sxExtraMat(m, give); // Larápio (3), Rastreador, Saque do Guaxinim-Rei
  if (m.elite) { P.stats.elites++; questProgress('elite', null, 1); if (chance(.08 * D.drop)) give(randomGem(0), 1); }
  if (m.def.mini && !m.named) { // mini-chefe: peça de conjunto da região + gema (alvos nomeados do Quadro têm prêmio próprio)
    const sxm = { deserto: 'dunas', vulcao: 'brasa' }[G.map.id], it = sxm && chance(.6) ? setDropFor(sxm, randi(1, 2)) : giveGear(setPieceFor(G.map.id), randi(2, 3)); got.push(`<b>${GEAR[it.key].name}</b>`); /* Rex das Dunas e Dragão Jovem: 60% peça de conjunto novo */ give(randomGem(chance(.25) ? 1 : 0), 1); if (chance(.25)) give('pedra_protecao', 1);
    questProgress('cmini', G.map.id, 1); P.miniDead = P.miniDead || {}; P.miniDead[G.map.id] = Date.now();
  }
  if (m.def.boss && m.def.dgBoss) questProgress('cboss', m.type, 1); // chefe de masmorra: o prêmio vem do baú
  else if (m.def.boss) { // chefe: 25% de chance do equipamento único; sempre Fragmentos de Relíquia
    const sxb = { ciclope_areias: 'dunas', senhor_chamas: 'brasa' }[m.type]; if (sxb && chance(.35)) { const it = setDropFor(sxb, 2); if (it) got.push(`<b>${GEAR[it.key].name}</b>`); }
    if (chance(.25)) { const k = chance(.7) ? `u_${m.type}_${P.cls}` : `u_${m.type}_acc`; const it = giveGear(k, 3); got.push(`<b>${GEAR[k].name}</b>`); G.banner('Equipamento único!', GEAR[k].name); sfx('rare'); }
    give('fragmento_reliquia', randi(1, 2) + (P.diff === 'pesadelo' ? 1 : 0)); questProgress('cboss', m.type, 1);
  }
  if (P.cls === 'esp' && !P.dead) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .02); // guerreiro: 2% da vida por abate
  if (P.st.uq.u_coroa && !P.dead) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .03); if (P.st.uq.u_almas) P.mp = Math.min(P.st.mp, P.mp + P.st.mp * .06);
  P.stats.kills++; P.best[m.type] = (P.best[m.type] || 0) + 1;
  const bk = P.best[m.type]; if (bk === 10) { gainXP(m.xp * 2); G.toast(`Bestiário: ${m.def.name} (10 abates) +XP`); } if (bk === 30) { gainXP(m.xp * 5); G.toast(`Bestiário: ${m.def.name} completo! +XP`); }
  G.xpPop(xp); // só o XP sobe da cabeça do herói (o histórico de abates saiu)
  for (const g of got) if (g.includes('<b>')) G.pop(g.replace(/<[^>]+>/g, ''), '#feae34'); // equipamento aparece; material só pisca a Bolsa
  if (got.length) G.bagPulse();
  questProgress('kill', m.type, 1);
  gainXP(xp, m);
});
bus.on('gain', e => questProgress('gather', e.id, e.n));
bus.on('craft', e => questProgress('craft', e.id, e.n));
bus.on('craftgear', () => questProgress('craftgear', null, 1));
bus.on('cook', e => questProgress('cook', e.id, e.n));
bus.on('discover', () => questProgress('discover', null, 1));

/* ---------- save ---------- */
const SKEY = s => 'pedravale2_slot_' + s;
const RUNTIME = ['barr', 'barT', 'cdMax', 'dodgeMax', '_bak', 'casting', 'castFx', 'quakeN', 'buf', 'heartT', 'fenixT', 'x', 'y', 'hp', 'mp', 'st', 'cds', 'dash', 'inv', 'status', 'sbuff', 'sprite', 'wpn', 'shadow', 'face', 'faceT', 'atkAnim', 'atkKind', 'spin', 'walk', 'dead', 'deadT', 'nextCrit', 'critBonus', 'combatT', 'dodgeCd', 'pull', 'flashT', 'stepT', 'hitWall', 'lostGold'];
function serialize() { const o = {}; for (const [k, v] of Object.entries(P)) if (!RUNTIME.includes(k)) o[k] = v; o.pos = [Math.round(P.x), Math.round(P.y)]; o.region = G.map ? G.map.id : P.region; if (G.map && G.map.dg) { o.region = DUNGEONS[G.map.dg].from; o.pos = null; o.dgBack = 1; } /* nunca salva dentro da masmorra: ao carregar, o herói aparece na porta, do lado de fora */ o.clock = G.clock; o.bossDead = G.bossDead; o.savedAt = Date.now(); return o; }
G.save = function (silent) {
  if (!P || G.mode !== 'play') return;
  const prev = store.get(SKEY(P.slot)); if (prev) { try { JSON.parse(prev); store.set(SKEY(P.slot) + '_bak', prev); } catch (e) { } } // guarda o último save bom
  const ok = store.set(SKEY(P.slot), JSON.stringify(serialize()));
  cloudPush(P.slot, !silent || G.saveNow); // nuvem do Claude: no máximo a cada 20 s, na hora ao salvar manualmente ou sair
  if (!silent) G.toast(ok ? (CLOUD.state === 'on' ? 'Jogo salvo neste aparelho e na nuvem do Claude.' : 'Jogo salvo neste aparelho.') : 'O navegador bloqueou o salvamento. Use o código de save no Menu.');
};
/* lê o espaço; se o save estiver danificado, usa a cópia de segurança (antes aparecia como "vazio" e "Novo jogo" gravava por cima) */
const okSave = o => o && typeof o === 'object' && CLASSES[o.cls] && o.lvl > 0 ? o : null;
function loadSlot(s) {
  let o = null; try { const j = store.get(SKEY(s)); o = j ? okSave(JSON.parse(j)) : null; } catch (e) { o = null; }
  if (o || !store.get(SKEY(s))) return o;
  try { const b = store.get(SKEY(s) + '_bak'); o = b ? okSave(JSON.parse(b)) : null; } catch (e) { o = null; }
  if (o) o._bak = 1; return o;
}
const slotUsed = s => !!store.get(SKEY(s));
const encodeSave = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const decodeSave = s => JSON.parse(decodeURIComponent(escape(atob(s.trim()))));
/* ---------- save em arquivo: backup no app Arquivos do iPhone (ou Downloads no PC), funciona sem internet ---------- */
const saveFileName = o => {
  const nm = String(o.name || 'heroi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'heroi';
  const d = new Date(o.savedAt || Date.now()), z = n => String(n).padStart(2, '0');
  return `pedravale-${nm}-nv${o.lvl}-${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.json`;
};
/* aceita o arquivo .json do jogo e também o código de save antigo (texto) */
function parseSaveText(txt) {
  const t = String(txt || '').replace(/^\uFEFF/, '').trim(); let o = null;
  try { o = t[0] === '{' ? JSON.parse(t) : decodeSave(t); } catch (e) { o = null; }
  return o && typeof o === 'object' && CLASSES[o.cls] && o.lvl > 0 && Array.isArray(o.gear) ? o : null;
}
/* devolve 'shared' (menu Compartilhar do aparelho), 'cancel' ou 'download' */
async function exportSaveFile(o) {
  const json = JSON.stringify(o), name = saveFileName(o);
  const touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  if (touch && navigator.share && navigator.canShare) {
    for (const [type, nm] of [['application/json', name], ['text/plain', name.replace(/\.json$/, '.txt')]]) {
      let f = null, ok = false; try { f = new File([json], nm, { type }); ok = navigator.canShare({ files: [f] }); } catch (e) { ok = false; }
      if (!ok) continue;
      try { await navigator.share({ files: [f], title: 'Save de Crônicas de Pedravale' }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; G.logErr && G.logErr(e && e.message || e, 'arquivo'); break; }
    }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  return 'download';
}
