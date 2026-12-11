/* ===== Aventuras (ajuste 10/12/2026, Fase D: itens 15 a 18) =====
   Missões com mecânica nova (escolta, defesa, caçada, braseiros e resgate), recompensas (escolha 1 de 3, medalha e baú de capítulo),
   Quadro de Caçadas, eventos de mapa, Marcas de Caçador, conquistas com títulos e mapa-múndi.
   Tudo que acontece no mapa (G.enc, G.ev) é só da sessão: sair da região, cair ou carregar o save recomeça o objetivo. */

/* ---------- utilidades ---------- */
const dayKey = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }; // meia-noite do aparelho
const ADV_REG = ['campina', 'bosque', 'mina', 'pantano', 'ruinas', 'deserto', 'vulcao'];
const REG_DE = { campina: 'da Campina', bosque: 'do Bosque', mina: 'da Mina', pantano: 'do Pântano', ruinas: 'das Ruínas', deserto: 'do Deserto', vulcao: 'da Cratera' };
const REG_MAT = { campina: ['lingote_cobre', 3], bosque: ['lingote_cobre', 5], mina: ['lingote_ferro', 3], pantano: ['lingote_prata', 2], ruinas: ['lingote_runico', 2], deserto: ['lingote_ouro', 2], vulcao: ['obsidiana', 3] };
const CLS_GEM = { esp: 'rubi', arq: 'topazio', mag: 'ametista' };
const MARK_CAP = 60; // Marcas por dia vindas de eventos e caçadas (conquistas não contam)
function regForLvl(L) { let r = 'campina'; for (const k of ADV_REG) if (REGIONS[k].lv[0] <= L) r = k; return r; }
const advTier = L => L >= 16 ? 1 : 0;
const combatMap = () => !!(G.map && ADV_REG.includes(G.map.id) && !G.map.dg);
function advInit() { // chamado ao carregar o personagem: campos novos com valor padrão (inclusive os de dentro)
  if (typeof P.marks !== 'number') P.marks = 0;
  if (!P.marksDay || typeof P.marksDay.n !== 'number') P.marksDay = { d: '', n: 0 };
  P.bounty = Object.assign({ day: '', list: [], kills: 0 }, P.bounty || {}); if (!Array.isArray(P.bounty.list)) P.bounty.list = [];
  if (!P.achv || typeof P.achv !== 'object') P.achv = {}; if (!Array.isArray(P.pend)) P.pend = []; if (!P.encDone || typeof P.encDone !== 'object') P.encDone = {};
  P.evWins = P.evWins || 0; if (typeof P.title !== 'string') P.title = '';
  G.enc = null; G.ev = null; G.evT = rand(480, 720); G.evLast = ''; G.achvT = 4; G.named = null;
}
function marksAdd(n, capped = true) {
  if (capped) { const d = dayKey(); if (P.marksDay.d !== d) P.marksDay = { d, n: 0 }; n = Math.max(0, Math.min(n, MARK_CAP - P.marksDay.n)); P.marksDay.n += n; }
  if (n > 0) { P.marks += n; G.pop(`+${n} Marcas de Caçador`, '#9fe2ff'); }
  return n;
}
const giveList = (list, got) => { for (const [k, n] of list) { addItem(k, n, 1); if (got) got.push(`${ITEMS[k].name} ×${n}`); } };

/* ---------- item 16: escolha 1 de 3, medalhas e baú de capítulo ---------- */
function choiceOpts(L, reg) {
  const t = advTier(L), [mk, mn] = REG_MAT[reg] || REG_MAT.campina, cg = gemId(CLS_GEM[P.cls] || 'rubi', t);
  let other = randomGem(t); for (let i = 0; i < 6 && other === cg; i++) other = randomGem(t);
  const rest = [[L < 8 ? 'pocao_vida' : 'pocao_maior', L < 8 ? 5 : 3], ['pedra_protecao', 1], [mk, mn], [other, 1]].sort(() => Math.random() - .5);
  return [[cg, 1, 'útil para a sua classe'], rest[0], rest[1]];
}
function pendChoice(title, L, reg) { P.pend.push({ t: title, o: choiceOpts(L, reg) }); }
function takeChoice(i) {
  const c = P.pend[0]; if (!c || !c.o[i]) return; const [k, n] = c.o[i]; addItem(k, n, 1); P.pend.shift();
  G.toast(`Recompensa: ${ITEMS[k].name} ×${n}`); sfx('coins'); G.save(true);
  if (!P.pend.length) G.closeAll();
}
function chapterChest(ch) { // fechou o capítulo: 2 gemas, 1 Pedra de Proteção e Fragmentos (aparece no topo da escolha 1 de 3)
  const t = ch >= 4 ? 1 : 0, got = []; giveList([[randomGem(t), 1], [randomGem(t), 1], ['pedra_protecao', 1], ['fragmento_reliquia', ch >= 5 ? 3 : 2]], got);
  sfx('rare'); return `Baú do Capítulo ${ch}: ${got.join(' · ')}`;
}
/* entrega de missão: chamado por turnInQuest */
function advTurnIn(q) {
  let chest = '';
  if (q.ch) { const left = QUESTS.some(o => o.ch === q.ch && !P.quests.done[o.id]); if (!left) chest = chapterChest(q.ch); }
  pendChoice(q.title, q.lvl || P.lvl, regForLvl(q.lvl || P.lvl)); if (chest) P.pend[P.pend.length - 1].chest = chest;
}
/* prévia da recompensa: no diálogo antes de aceitar e no painel de missões (a mesma conta da entrega) */
/* nível recomendado das lutas de chefe: o nível do próprio chefe (BOSS_LVL). Só informa; a missão continua liberada no nível dela
   (decisão D6, 11/12/2026: no nível da missão o Mago caía na Mãe-Aranha e no Lich, e a Bruxa-Mãe passava de 4 min) */
function bossRecLvl(q) { const o = q && q.obj && q.obj.find(o => o.t === 'kill' && BOSS_LVL[o.mob]); return o ? BOSS_LVL[o.mob] : 0; }
const contractRecLvl = c => c && c.t === 'cboss' ? BOSS_LVL[c.target] || 0 : 0;
const recTag = L => L ? ` <span class="tag${P.lvl >= L ? ' ok' : ''}">Nível recomendado ${L}</span>` : '';
function questRewTxt(q, a) { const p = questPay(q, a || { diff: P.diff }); return `${fmt(p.xp)} XP · ${fmt(p.gold)} ouro · escolha 1 de 3`; }
function questRewHtml(q) {
  const r = q.rew, it = Object.entries(r.items || {}).map(([k, n]) => `${esc(ITEMS[k].name)} ×${n}`), last = q.ch && !QUESTS.some(o => o.ch === q.ch && o.id !== q.id && !P.quests.done[o.id]);
  return `<div class="drew"><b>Recompensa:</b> ${questRewTxt(q)}${it.length ? ' · ' + it.join(' · ') : ''}${r.pts ? ` · ${r.pts} pontos de habilidade` : ''}${q.ch ? '' : ' <span class="ok">(inclui +50% de XP da primeira vez)</span>'}${last ? ' · <span class="ok">fecha o capítulo: baú com gemas</span>' : ''}${(L => L ? `<br><b>Nível recomendado:</b> ${L}${P.lvl < L ? ` <span class="low">(você está no ${P.lvl})</span>` : ''}` : '')(bossRecLvl(q))}</div>`;
}
function medalPay(med, reg, got) { // prata: +1 material da região; ouro: +1 material e +1 gema (o ouro, a moeda, não muda)
  if (med >= 2) giveList([[(REG_MAT[reg] || REG_MAT.campina)[0], 1]], got);
  if (med >= 3) giveList([[randomGem(advTier(P.lvl)), 1]], got);
}

/* ---------- caminhos e lugares livres no mapa (em ladrilhos) ---------- */
const walkT = (m, i) => !m.solid[i] && !m.water[i];
function bfs(tx, ty) { // distância a pé (em ladrilhos) a partir de (tx, ty); -1 = não dá para chegar
  const m = G.map, n = m.w * m.h, D = new Int16Array(n).fill(-1), q = new Int32Array(n); let h = 0, t = 0; const s = ty * m.w + tx;
  if (!inb(m, tx, ty)) return D; D[s] = 0; q[t++] = s;
  while (h < t) { const i = q[h++], x = i % m.w, y = (i - x) / m.w;
    if (x > 0 && D[i - 1] < 0 && walkT(m, i - 1)) { D[i - 1] = D[i] + 1; q[t++] = i - 1; }
    if (x < m.w - 1 && D[i + 1] < 0 && walkT(m, i + 1)) { D[i + 1] = D[i] + 1; q[t++] = i + 1; }
    if (y > 0 && D[i - m.w] < 0 && walkT(m, i - m.w)) { D[i - m.w] = D[i] + 1; q[t++] = i - m.w; }
    if (y < m.h - 1 && D[i + m.w] < 0 && walkT(m, i + m.w)) { D[i + m.w] = D[i] + 1; q[t++] = i + m.w; } }
  return D;
}
function pathTo(D, tx, ty) { // de (tx, ty) de volta à origem do bfs: lista de pontos (centro dos ladrilhos), da origem ao destino
  const m = G.map, out = []; let i = ty * m.w + tx; if (D[i] < 0) return out;
  while (D[i] > 0) { out.push(i); const x = i % m.w; const nb = [x > 0 ? i - 1 : -1, x < m.w - 1 ? i + 1 : -1, i - m.w, i + m.w].filter(j => j >= 0 && j < D.length && D[j] === D[i] - 1); i = nb[0]; if (i === undefined) break; }
  out.push(i); return out.reverse().map(j => ({ x: (j % m.w) * 16 + 8, y: Math.floor(j / m.w) * 16 + 10 }));
}
function areaFree(tx, ty, r = 1) { const m = G.map; for (let y = ty - r; y <= ty + r; y++) for (let x = tx - r; x <= tx + r; x++) { if (!inb(m, x, y)) return false; const i = y * m.w + x; if (!walkT(m, i) || m.props[i]) return false; } return true; }
const nearExit = (tx, ty, d = 8) => G.map.exits.some(e => Math.hypot(e.x - tx, e.y - ty) < d) || (G.map.dgIn && Math.hypot(G.map.dgIn.x - tx, G.map.dgIn.y - ty) < 5) || (G.map.arena && Math.hypot(G.map.arena.x - tx, G.map.arena.y - ty) < G.map.arena.r + 6);
const heroT = () => ({ x: Math.floor(P.x / 16), y: Math.floor((P.y - 4) / 16) });
/* lugar sorteado: alcançável do herói, com área livre, longe das saídas; dmin/dmax a pé a partir de (ox, oy) */
function pickSpot(D, dmin, dmax, o = {}) { // olha todos os ladrilhos na faixa de distância (em ordem sorteada) antes de desistir
  const m = G.map, rnd = o.rnd || Math.random, r = o.r === undefined ? 1 : o.r, c = [];
  for (let i = 0; i < D.length; i++) if (D[i] >= dmin && D[i] <= dmax) c.push(i);
  for (let k = c.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)), t = c[k]; c[k] = c[j]; c[j] = t; }
  for (const i of c) {
    const x = i % m.w, y = (i - x) / m.w;
    if (x < 3 || y < 3 || x > m.w - 4 || y > m.h - 4 || !areaFree(x, y, r) || nearExit(x, y, o.exit || 8)) continue;
    if (o.away && o.away.some(p => Math.hypot(p.x - x, p.y - y) < (o.awayD || 6))) continue;
    return { x, y };
  }
  return null;
}
/* gerador fixo por região e tipo: o ponto de partida da missão não muda enquanto você está na região */
function seedRnd(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return mulberry(h >>> 0); }

/* ---------- monstros de encontro ---------- */
function regionTypes() { // tipos dos acampamentos da região (sem estáticos nem emboscadas)
  const out = []; for (const c of G.map.camps) for (const t of [c.spec[0], c.spec[5]]) if (t && MOBS[t] && !MOBS[t].static && MOBS[t].ai !== 'ambush' && !MOBS[t].boss && !out.includes(t)) out.push(t);
  return out.length ? out : ['gosma'];
}
const encLvl = () => { const R = REGIONS[G.map.id]; return clamp(P.lvl + randi(-1, 0), R.lv[0], R.lv[1] + 1); };
function encSpawn(cx, cy, n, o = {}) { // n monstros da região entre 6 e 9 ladrilhos de (cx, cy) em px; o.go = alvo que eles atacam
  const out = [], types = regionTypes();
  for (let i = 0; i < n; i++) for (let k = 0; k < 14; k++) {
    const a = rand(0, Math.PI * 2), d = rand(o.dmin || 90, o.dmax || 140), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, t = o.type || pick(types);
    if (!MOBS[t].fly && (blocked(x, y, 6) || waterAt(x, y))) continue;
    const mb = makeMob(t, o.lvl || encLvl(), x, y, { camp: null, elite: o.elite && i === 0 }); mb.state = 'chase'; mb.encId = o.id; if (o.go) mb.encGo = o.go;
    burst(x, y - 6, 0xffe08a, 6, 30, 30); out.push(mb); break;
  }
  return out;
}
function encClear(id, flee) { for (const mb of G.mobs) if (!mb.dead && mb.encId === id) { if (flee) { fxPlay('smoke', mb.x, mb.y - 8); despawnMob(mb); } else { mb.encId = null; mb.encGo = null; } } }
const encAlive = id => G.mobs.filter(mb => !mb.dead && mb.encId === id).length;
/* monstro do encontro perdido longe do herói (sem levar golpe e sem atacar o cavalo/totem): foge depois de 10 s, para a missão não travar */
function encStray(id, dt) {
  for (const mb of G.mobs) if (!mb.dead && mb.encId === id) {
    mb.strayC = (mb.strayC || 0) + dt; if (mb.strayC < 2) continue; mb.strayC = 0;
    const O = mb.encGo, lost = mb.lastHit > 6 && Math.hypot(mb.x - P.x, mb.y - P.y) > 220 && !(O && Math.hypot(mb.x - O.x, mb.y - O.y) < 40);
    mb.strayT = lost ? (mb.strayT || 0) + 2 : 0;
    if (mb.strayT >= 10) { fxPlay('smoke', mb.x, mb.y - 8); floatText(mb.x, mb.y - 16, 'Fugiu!', '#c0cbdc', .9); despawnMob(mb); }
  }
}
function encNearest(id, label) { // seta para o monstro do encontro mais perto, se estiver fora da tela
  let b = null, bd = 1e9; for (const mb of G.mobs) if (!mb.dead && mb.encId === id) { const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < bd) { bd = d; b = mb; } }
  return b && bd > 150 ? { x: b.x, y: b.y, label } : null;
}
/* chamado por updateMob: monstro de encontro vai atrás do cavalo de carga, do totem ou da criança quando o herói não está perto dele */
function encLure(m, dt) {
  const O = m.encGo; if (!O || O.dead || m.state === 'wind' || m.state === 'hidden' || m.state === 'return') return false;
  if (m.dp < 96 || P.dead || Math.hypot(P.x - O.x, P.y - O.y) < 128) return false; // herói perto do monstro ou do cavalo/totem/menino: luta normal (robô 11/12: o Mago luta a ~115 px e o cavalo morria)
  if (m.state === 'idle') m.state = 'chase';
  const d = Math.hypot(O.x - m.x, O.y - m.y);
  if (d > 16 + m.r) { moveMob(m, O.x, O.y, mobSpd(m), dt, 12); return true; }
  m.encCd = (m.encCd || 0) - dt; m.ma = Math.atan2(O.y - m.y, O.x - m.x);
  if (m.encCd <= 0) { m.encCd = 1.2; O.hp = Math.max(0, O.hp - (m.elite ? 4 : 2)); /* robô 11/12: com 3 o Mago perdia a escolta do deserto (nv 25) lutando com monstros comuns */ O.minHp = Math.min(O.minHp ?? 100, O.hp); O.hitT = .25; burst(O.x, O.y - 10, 0xff6a5a, 5, 40, 30); if (!O.warnT || G.time > O.warnT) { O.warnT = G.time + 4; floatText(O.x, O.y - 26, `${O.name} sob ataque!`, '#ff8a7a', .9); } }
  return true;
}
/* pessoas e objetos do encontro (sprites do pacote, sem colisão: andam pelo caminho calculado) */
function encActor(key, x, y) { const s = actor(G.scene, key, x, y).setDepth(y); animate(s, 0, false); const sh = G.scene.add.ellipse(x, y, 10, 4, 0, .28).setDepth(2); return { s, sh, x, y, d: 0 }; }
function actorTo(a, tx, ty, spd, dt) {
  const dx = tx - a.x, dy = ty - a.y, d = Math.hypot(dx, dy);
  if (d < .5) { animate(a.s, a.d, false); return true; }
  const st = Math.min(d, spd * dt); a.x += dx / d * st; a.y += dy / d * st; a.d = dirOf(Math.atan2(dy, dx), a.d); animate(a.s, a.d, true); actorSync(a); return d - st < .5;
}
function actorSync(a) { a.s.setPosition(snap(a.x), snap(a.y)).setDepth(a.y); a.sh.setPosition(snap(a.x), snap(a.y)); }
function actorKill(a) { if (!a) return; for (const k of ['s', 'sh', 'cart']) if (a[k] && a[k].destroy) a[k].destroy(); }
function propSpr(key, x, y, sc = 1) { return G.scene.add.sprite(x, y, 'atlas', fr(key)).setOrigin(.5, 1).setScale(sc).setDepth(y); }
function horseSpr(x, y) { const s = actor(G.scene, 'horse', x, y).setDepth(y); animate(s, 3, false); return s; } // cavalo de carga do mercador (escolta e caravana)

/* ---------- item 15: encontros das missões (escolta, defesa, caçada, braseiros, resgate) ---------- */
const ENC = {
  escolta: { name: 'Escolta', par: 150, start: 'Escoltar o cavalo de carga', icon: 'face:noble' },
  defesa: { name: 'Defesa', par: 75, start: 'Começar a defesa', icon: 'ND:28' },
  cacada: { name: 'Caçada', par: 120, start: 'Seguir o rastro', icon: 'face:hunter' },
  ativar: { name: 'Braseiros', par: 90, start: 'Despertar os braseiros', icon: 'ND:31' },
  resgate: { name: 'Resgate', par: 150, start: 'Levar de volta', icon: 'face:child' }
};
const NICK = ['Cicatriz', 'Garra-Fria', 'Olho-Torto', 'Rabo-Curto', 'Uivo-Velho', 'Pé-de-Pedra', 'Bafo-Quente', 'Mancha', 'Espinho', 'Trovão', 'Sombra', 'Presa-Torta', 'Casco-Duro', 'Rasga-Couro', 'Fome-Negra', 'Zarolho', 'Dentuço'];
const namedName = (reg, rnd = Math.random) => `${NICK[Math.floor(rnd() * NICK.length)]}, o terror ${REG_DE[reg] || ''}`.trim();
/* ofertas da região atual: objetivos 'enc' de missões ativas e contratos de defesa/caçada */
function encOffers() {
  const out = [], reg = G.map.id; if (!combatMap()) return out;
  for (const [id, a] of Object.entries(P.quests.active)) { const q = questDef(id); if (!q) continue; q.obj.forEach((o, i) => { if (o.t === 'enc' && o.region === reg && a.p[i] < o.n) out.push({ k: o.k, key: `q:${id}:${i}`, src: { q: id, i }, label: o.label, lvl: q.lvl || P.lvl }); }); }
  for (const c of [...P.contracts.active, ...P.daily.list]) if (c.t === 'enc' && c.reg === reg && c.prog < c.n && !c.claimed) out.push({ k: c.enc, key: `c:${c.id}`, src: { c: c.id }, label: c.label, lvl: P.lvl });
  return out;
}
/* lugar de partida de cada oferta (fixo enquanto o mapa estiver carregado) */
function offerSpot(of) {
  const m = G.map, key = `${m.id}:${of.k}`; G.encSpots = G.encSpots || {}; if (G.encSpots[key] !== undefined) return G.encSpots[key];
  const rnd = seedRnd(key + (P.cid || '')), e = m.exits[0] || { ix: m.spawn.x, iy: m.spawn.y };
  const D = bfs(e.ix, e.iy); let s = null;
  if (of.k === 'escolta') s = pickSpot(D, 5, 12, { rnd, exit: 4 });
  else if (of.k === 'resgate') s = pickSpot(D, 34, 80, { rnd, r: 0 }) || pickSpot(D, 20, 999, { rnd, r: 0 });
  else s = pickSpot(D, 18, 60, { rnd, r: of.k === 'defesa' ? 2 : 1 }) || pickSpot(D, 10, 999, { rnd });
  return (G.encSpots[key] = s ? { x: s.x * 16 + 8, y: s.y * 16 + 12, tx: s.x, ty: s.y } : null);
}
/* objetos parados no mapa enquanto a oferta espera (mercador e cavalo de carga, totem, pedra rúnica, criança) */
function offerProps() {
  for (const o of G.offerSpr || []) actorKill(o); G.offerSpr = [];
  if (!combatMap() || G.enc) return;
  for (const of of encOffers()) {
    const s = offerSpot(of); if (!s) continue;
    if (of.k === 'escolta') { const a = encActor('noble', s.x, s.y); a.cart = horseSpr(s.x - 18, s.y + 1); G.offerSpr.push(a); }
    else if (of.k === 'defesa') G.offerSpr.push({ s: propSpr('ND:28', s.x, s.y + 4, 2) });
    else if (of.k === 'ativar') G.offerSpr.push({ s: propSpr('ND:27', s.x, s.y + 4, 2) });
    else if (of.k === 'resgate') { const a = encActor('child', s.x, s.y); G.offerSpr.push(a); }
  }
}
function encStart(of) {
  if (G.enc || G.ev) return G.toast('Termine o que está acontecendo antes.');
  const s = offerSpot(of); if (!s) return;
  for (const o of G.offerSpr || []) actorKill(o); G.offerSpr = [];
  const E = G.enc = { id: 'e' + Math.random().toString(36).slice(2, 7), k: of.k, of, src: of.src, t: 0, par: ENC[of.k].par, reg: G.map.id, label: of.label, hp0: P.hp };
  ENC_RUN[of.k].start(E, s); sfx('quest');
}
/* medalha: 3 Ouro, 2 Prata, 1 Bronze. Defesa e caravana têm duração fixa: o tempo não conta (antes nunca davam Ouro, porque o fim vem um instante depois do par) */
function encMedal(k, t, par, low) { const fixed = k === 'defesa' || k === 'caravana'; return (fixed || t <= par) && !low ? 3 : (fixed || t <= par * 1.5) ? 2 : 1; }
function encEnd(ok, why) {
  const E = G.enc; if (!E) return; G.enc = null;
  ENC_RUN[E.k].end && ENC_RUN[E.k].end(E);
  for (const a of [E.npc, E.child]) actorKill(a); for (const s of E.sprs || []) if (s && s.destroy) s.destroy(); if (E.gfx) E.gfx.destroy();
  if (E.named && !E.named.dead && !ok) { /* o alvo nomeado fica no mapa (ainda dá para caçá-lo) */ }
  encClear(E.id, ok);
  if (!ok) { G.toast(why || 'Não deu certo. Fale de novo para tentar outra vez (sem penalidade).', 3500); sfx('close'); later(1, offerProps); return; }
  const prot = E.obj ? E.obj.minHp ?? 100 : null, low = prot !== null ? prot < 50 : (E.minHero || 1) < .25;
  const med = encMedal(E.k, E.t, E.par, low), got = [];
  medalPay(med, E.reg, got);
  if (E.src.q) { const a = P.quests.active[E.src.q], q = questDef(E.src.q); if (a && q) { a.p[E.src.i] = q.obj[E.src.i].n; G.toast(`${q.title}: objetivo concluído! Volte para ${NPCS[q.giver].name}.`, 3500); } }
  questProgress('enc', `${E.k}:${E.reg}`, 1); P.encDone[E.k] = (P.encDone[E.k] || 0) + 1; // contratos e diárias do mesmo tipo e região
  G.banner(`${ENC[E.k].name} concluída! Medalha: ${DG_MEDAL[med]}`, got.length ? got.join(' · ') : `${Math.floor(E.t / 60)}:${String(Math.round(E.t % 60)).padStart(2, '0')}`);
  sfx('questDone'); G.save(true); later(1, offerProps);
}
/* rastro de pegadas brilhando de (x0, y0) até (x1, y1) */
function drawPrints(g, x0, y0, x1, y1, t) {
  const d = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), n = Math.min(7, Math.floor(d / 14));
  for (let i = 1; i <= n; i++) { const f = i / (n + 1), side = i % 2 ? 3 : -3, x = x0 + Math.cos(a) * d * f - Math.sin(a) * side, y = y0 + Math.sin(a) * d * f + Math.cos(a) * side, k = .45 + .4 * Math.sin(t * 4 - i * .7);
    g.fillStyle(0xffe08a, k); g.fillEllipse(x, y, 4, 3); g.fillStyle(0xfff3d6, k * .8); g.fillEllipse(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2, 2); }
}
const ENC_RUN = {
  escolta: {
    start(E, s) {
      const m = G.map, D = bfs(s.tx, s.ty), b = pickSpot(D, 48, 75, { r: 1 }) || pickSpot(D, 30, 999, { r: 0 });
      E.path = b ? pathTo(D, b.x, b.y) : []; if (E.path.length < 8) { G.enc = null; G.toast('O caminho está bloqueado. Tente de novo daqui a pouco.'); return; }
      const sm = []; for (let i = 0; i < E.path.length; i += 2) sm.push(E.path[i]); sm.push(E.path[E.path.length - 1]); E.path = sm;
      E.npc = encActor('noble', s.x, s.y); E.npc.cart = horseSpr(s.x - 18, s.y + 1);
      E.obj = { x: s.x - 18, y: s.y, hp: 100, maxhp: 100, name: 'O cavalo de carga' }; E.pi = 0; E.amb = [.3, .62, .86]; E.ai = 0; E.dest = E.path[E.path.length - 1];
      E.par = Math.round(E.path.length * 2 * 16 / (P.st.spd * .7) + 55);
      G.banner('Escolta', 'Fique perto do mercador. Se ele parar, é emboscada!');
    },
    tick(E, dt) {
      encStray(E.id, dt); const N = E.npc, O = E.obj, alive = encAlive(E.id), dh = Math.hypot(P.x - N.x, P.y - N.y);
      if (O.hp <= 0) return encEnd(false, 'O cavalo de carga fugiu assustado! Fale com o mercador para tentar de novo.');
      if (E.ai < E.amb.length && E.pi / E.path.length >= E.amb[E.ai]) { // emboscada à frente
        const p = E.path[Math.min(E.path.length - 1, E.pi + 4)]; encSpawn(p.x, p.y, 3 + E.ai + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 70, dmax: 110, elite: E.ai === 2 });
        E.ai++; G.toast('Emboscada! Fique perto do cavalo de carga: os monstros vêm atrás de você.', 3000); sfx('roar');
      }
      let moving = false;
      if (!alive && dh < 110) { const p = E.path[E.pi]; if (p && actorTo(N, p.x, p.y, P.st.spd * .7, dt)) E.pi++; moving = true; }
      else { animate(N.s, N.d, false); if (alive === 0 && dh >= 110 && (!E.waitT || G.time > E.waitT)) { E.waitT = G.time + 5; floatText(N.x, N.y - 26, 'Me espere!', '#fff3d6', .9); } }
      const a = DIRA[N.d] ?? 0; O.x = N.x - Math.cos(a) * 18; O.y = N.y - Math.sin(a) * 8 + 1; N.cart.setPosition(snap(O.x), snap(O.y)).setDepth(O.y); animate(N.cart, N.d, moving); // o cavalo vem atrás do mercador
      if (O.hitT > 0) { O.hitT -= dt; N.cart.setTint(0xff8a8a); } else N.cart.clearTint();
      if (E.pi >= E.path.length) return encEnd(true);
      E.hud = { t: 'Escolta', bar: O.hp / O.maxhp, txt: alive ? `Emboscada! ${alive} monstros` : moving ? 'A caminho' : 'Esperando você' };
      E.goal = alive ? encNearest(E.id, 'Emboscada') : { x: E.dest.x, y: E.dest.y, label: 'Destino' };
    }
  },
  defesa: {
    start(E, s) {
      E.obj = { x: s.x, y: s.y + 2, hp: 100, maxhp: 100, name: 'O totem' }; E.sprs = [propSpr('ND:28', s.x, s.y + 4, 2)]; E.dur = 75; E.wave = 0;
      G.banner('Defesa', 'Proteja o totem por 75 segundos (3 ondas). Fique perto dele.');
    },
    tick(E, dt) {
      encStray(E.id, dt); const O = E.obj; if (O.hp <= 0) return encEnd(false, 'O totem quebrou! Toque nele de novo para recomeçar.');
      if (E.wave < 3 && E.t >= E.wave * 25) { encSpawn(O.x, O.y, 3 + E.wave + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 130, dmax: 175, elite: E.wave === 2 }); E.wave++; G.toast(E.wave === 1 ? 'Onda 1 de 3! Fique perto do totem: os monstros vêm atrás de você.' : `Onda ${E.wave} de 3!`, E.wave === 1 ? 3000 : 2000); sfx('roar'); }
      E.sprs[0].setTint(O.hitT > 0 ? 0xff8a8a : 0xffffff); if (O.hitT > 0) O.hitT -= dt;
      if (E.t >= E.dur) return encEnd(true);
      const left = Math.ceil(E.dur - E.t); E.hud = { t: 'Defesa do totem', bar: O.hp / O.maxhp, txt: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} · onda ${E.wave}/3` };
      E.goal = Math.hypot(P.x - O.x, P.y - O.y) > 120 ? { x: O.x, y: O.y, label: 'Totem' } : null;
    }
  },
  cacada: {
    start(E, s) {
      const pts = [{ x: s.tx, y: s.ty }]; let D = bfs(s.tx, s.ty);
      for (let i = 0; i < 4; i++) { const p = pickSpot(D, 9, 15, { r: 0, away: pts, awayD: 7 }) || pickSpot(D, 5, 30, { r: 0 }); if (!p) break; pts.push(p); D = bfs(p.x, p.y); }
      if (pts.length < 5) { G.enc = null; G.toast('O rastro sumiu. Tente de novo daqui a pouco.'); return; }
      E.pts = pts.map(p => ({ x: p.x * 16 + 8, y: p.y * 16 + 10 })); E.ti = 1; E.gfx = G.scene.add.graphics().setDepth(3);
      E.name = namedName(G.map.id); G.banner('Caçada', 'Siga as pegadas que brilham: 3 rastros até a fera.');
    },
    tick(E, dt) {
      const g = E.gfx; g.clear();
      if (E.ti <= 3) {
        const a = E.pts[E.ti - 1], b = E.pts[E.ti]; drawPrints(g, a.x, a.y, b.x, b.y, G.time);
        g.lineStyle(2, 0xffe08a, .5 + .3 * Math.sin(G.time * 5)); g.strokeCircle(b.x, b.y, 10);
        if (Math.hypot(P.x - b.x, P.y - b.y) < 30) { E.ti++; sfx('tick'); if (E.ti <= 3) G.toast(`Rastro ${E.ti - 1} de 3`, 1800);
          else { const p = E.pts[4], T = pick(regionTypes()); E.named = spawnNamed(T, clamp(P.lvl + 1, REGIONS[G.map.id].lv[0], REGIONS[G.map.id].lv[1] + 2), p.x, p.y, E.name); E.named.encId = E.id; E.named.encQuest = 1; G.named = E.named; G.banner(E.name, `${MOBS[T].name} de elite · 2 poderes`); sfx('roar'); } }
        E.goal = { x: b.x, y: b.y, label: `Rastro ${E.ti}/3` }; E.hud = { t: 'Caçada', bar: (E.ti - 1) / 3, txt: `Rastros ${E.ti - 1}/3` };
      } else {
        const N = E.named; if (!N || N.dead) return encEnd(true);
        E.goal = { x: N.x, y: N.y, label: E.name }; E.hud = { t: 'Caçada', bar: N.hp / N.maxhp, txt: E.name };
      }
    }
  },
  ativar: {
    start(E, s) {
      const D = bfs(s.tx, s.ty), n = P.lvl >= 15 ? 4 : 3, pts = [];
      for (let i = 0; i < n; i++) { const aw = [{ x: s.tx, y: s.ty }, ...pts], p = pickSpot(D, 6, 12, { r: 1, away: aw, awayD: 5 }) || pickSpot(D, 5, 16, { r: 0, away: aw, awayD: 4 }); if (p) pts.push(p); } // túnel estreito (mina): aceita lugar de 1 ladrilho
      if (pts.length < 3) { G.enc = null; G.toast('Os braseiros não responderam. Tente de novo daqui a pouco.'); return; }
      E.br = pts.map(p => ({ x: p.x * 16 + 8, y: p.y * 16 + 12, on: 0, spr: propSpr('ND:27', p.x * 16 + 8, p.y * 16 + 16, 2) }));
      E.sprs = [propSpr('ND:26', s.x, s.y + 4, 2), ...E.br.map(b => b.spr)]; E.dur = 90; E.par = 75;
      for (const b of E.br) for (const mb of encSpawn(b.x, b.y, 2, { id: E.id, dmin: 18, dmax: 34 })) { mb.state = 'idle'; mb.home = { x: mb.x, y: mb.y }; }
      G.banner('Braseiros rúnicos', `Acenda os ${E.br.length} braseiros em até 90 segundos.`);
    },
    tick(E, dt) {
      const lit = E.br.filter(b => b.on).length; if (lit === E.br.length) return encEnd(true);
      if (E.t >= E.dur) return encEnd(false, 'Os braseiros se apagaram! Toque na pedra rúnica para recomeçar.');
      const left = Math.ceil(E.dur - E.t), nb = E.br.filter(b => !b.on).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0];
      E.hud = { t: 'Braseiros', bar: lit / E.br.length, txt: `${lit}/${E.br.length} acesos · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` };
      E.goal = nb ? { x: nb.x, y: nb.y, label: 'Braseiro' } : null;
    },
    ints(E) { return E.br.filter(b => !b.on).map(b => ({ x: b.x, y: b.y, icon: 'ND:31', text: 'Acender braseiro', fn: () => startChannel({ dur: 1.2, label: 'Acendendo…', icon: 'ND:31', done: () => { if (!G.enc || b.on) return; b.on = 1; b.spr.setFrame(fr('ND:31')); burst(b.x, b.y - 18, 0xffb547, 14, 50, 40); ringFx(b.x, b.y - 8, 20, 0xffb547); sfx('fire'); } }) })); }
  },
  resgate: {
    start(E, s) {
      E.child = encActor('child', s.x, s.y); E.obj = { x: s.x, y: s.y, hp: 100, maxhp: 100, name: 'O menino' }; E.home = { x: s.x, y: s.y };
      const w = G.map.waystone; E.dest = { x: w.x * 16 + 8, y: w.y * 16 + 20 }; E.amb = 0; E.d0 = Math.hypot(E.dest.x - s.x, E.dest.y - s.y);
      G.banner('Resgate', 'Leve o menino até a pedra-guia. Ele segue você.'); sfx('pop');
    },
    tick(E, dt) {
      const C = E.child, O = E.obj;
      if (O.hp <= 0) return encEnd(false, 'O menino se assustou e fugiu! Ache-o de novo no mesmo lugar.');
      const d = Math.hypot(P.x - C.x, P.y - C.y);
      if (d > 160) { C.x = P.x - Math.cos(P.face) * 14; C.y = P.y - Math.sin(P.face) * 10; actorSync(C); } // nunca se perde do herói
      else if (d > 22) actorTo(C, P.x - Math.cos(P.face) * 12, P.y - Math.sin(P.face) * 8, P.st.spd * 1.05, dt); else animate(C.s, C.d, false);
      O.x = C.x; O.y = C.y; if (O.hitT > 0) { O.hitT -= dt; C.s.setTint(0xff8a8a); } else C.s.clearTint();
      const left = Math.hypot(E.dest.x - C.x, E.dest.y - C.y);
      if (!E.amb && left < E.d0 * .55) { E.amb = 1; encSpawn(C.x, C.y, 3 + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 100, dmax: 140 }); G.toast('Monstros! Fique perto do menino: eles vêm atrás de você.', 3000); sfx('roar'); }
      if (left < 26) return encEnd(true);
      E.hud = { t: 'Resgate', bar: O.hp / O.maxhp, txt: `Pedra-guia a ${Math.round(left / 16)} passos` }; E.goal = { x: E.dest.x, y: E.dest.y, label: 'Pedra-guia' };
    }
  }
};
/* alvo nomeado: elite com 2 poderes e 3× a vida (no máximo 40% da vida do chefe da região); conta como mini-chefe */
function spawnNamed(type, lvl, x, y, name, o = {}) {
  const m = makeMob(type, lvl, x, y, { elite: 1, camp: null }), keys = Object.keys(AFFIX), a = pick(keys); let b = pick(keys); while (b === a) b = pick(keys);
  m.elite = m.affix = { [a]: 1, [b]: 1 }; const s = mobStats(type, lvl, m.elite), B = REGIONS[G.map.id] && REGIONS[G.map.id].boss;
  const cap = B ? .4 * mobStats(B, BOSS_LVL[B], null, 1).maxhp : 1e9;
  m.maxhp = m.hp = Math.round(Math.min(s.maxhp * 3, Math.max(cap, s.maxhp * 1.5))); m.atk = s.atk * 1.1; m.defv = s.defv; m.res = s.res; m.xp = Math.round(s.xp * 2.5); m.spdMul = m.elite.rapido ? 1.5 : 1;
  m.def = Object.assign({}, m.def, { name, mini: 1, enrage: 1 }); m.named = o.hunt || 1; m.camp = null; m.state = o.idle ? 'idle' : 'chase';
  burst(x, y - 8, 0xfeae34, 16, 50, 40); return m;
}

/* ---------- item 17: eventos de mapa (1 a cada 8 a 12 min numa região de combate) ---------- */
const EVENTS = {
  invasao: { name: 'Invasão', sub: 'Monstros montaram acampamento: vença 3 ondas em 90 s.', par: 70 },
  caravana: { name: 'Caravana atacada', sub: 'Defenda o mercador e o cavalo de carga por 60 s.', par: 60 },
  guaxinim: { name: 'Guaxinim Dourado', sub: 'Acerte o guaxinim 5 vezes em 40 s: cada acerto derruba um saco de tesouro.', par: 40 },
  meteoros: { name: 'Chuva de meteoros', sub: 'Recolha 5 fragmentos antes de esfriarem. Fuja dos círculos!', par: 30 }
};
function evCan() { return combatMap() && !G.enc && !G.ev && !P.dead && !G.changing && !(G.boss && !G.boss.dead && G.boss.state !== 'idle' && G.boss.state !== 'return' && G.boss.dp < 320); }
function evStart(kind) {
  const h = heroT(), D = bfs(h.x, h.y), s = pickSpot(D, 12, 26, { r: kind === 'invasao' || kind === 'caravana' ? 2 : 1 });
  if (!s) { G.evT = 60; return; }
  const V = G.ev = { k: kind, id: 'v' + Math.random().toString(36).slice(2, 7), x: s.x * 16 + 8, y: s.y * 16 + 12, tx: s.x, ty: s.y, t: 0, on: 0, wait: 75, reg: G.map.id, sprs: [], got: 0 };
  if (kind === 'invasao') V.sprs.push(propSpr('NH:682', V.x - 18, V.y, 1), propSpr('NH:684', V.x + 18, V.y + 2, 1), propSpr('fogueira', V.x, V.y + 6, 1));
  if (kind === 'caravana') { V.npc = encActor('noble', V.x - 12, V.y); V.npc.cart = horseSpr(V.x + 10, V.y + 1); V.obj = { x: V.x + 10, y: V.y, hp: 100, maxhp: 100, name: 'O cavalo de carga' }; }
  if (kind === 'meteoros') { V.frags = []; V.g = G.scene.add.graphics().setDepth(3); }
  G.evLast = kind; G.banner(`Evento: ${EVENTS[kind].name}`, `${EVENTS[kind].sub} Siga a seta.`); sfx('rare');
}
function evEnd(ok) {
  const V = G.ev; if (!V) return; G.ev = null; G.evT = rand(480, 720);
  for (const s of V.sprs) if (s && s.destroy) s.destroy(); actorKill(V.npc); if (V.g) V.g.destroy(); if (V.gold && !V.gold.dead) despawnMob(V.gold);
  for (const f of V.frags || []) if (f.spr) f.spr.destroy(); for (const b of V.bags || []) if (b.spr) b.spr.destroy();
  encClear(V.id, ok);
  if (!V.on) { G.toast('O evento acabou antes de você chegar.'); return; }
  if (!ok) { G.toast(`${EVENTS[V.k].name}: não deu desta vez.`, 3000); return; }
  const med = Math.max(2, encMedal(V.k, V.t, EVENTS[V.k].par, (V.minHp ?? 100) < 50)), got = [], xp = Math.round(xpNeed(P.lvl) * (V.k === 'invasao' ? .06 : .045));
  giveList([[(REG_MAT[V.reg] || REG_MAT.campina)[0], med >= 3 ? 2 : 1]], got); if (chance(.1)) giveList([[randomGem(advTier(P.lvl)), 1]], got); // gemas: só 10% (meta: no máximo ~+30% de gemas por hora; auditoria 11/12 mediu ~1 gema por guaxinim com 15%)
  const mk = marksAdd(V.k === 'invasao' ? 8 : 6); P.evWins++;
  G.banner(`${EVENTS[V.k].name}: vitória! (${DG_MEDAL[med]})`, `+${fmt(xp)} XP${mk ? ` · +${mk} Marcas` : ''}${got.length ? ' · ' + got.join(' · ') : ''}`); sfx('questDone'); gainXP(xp); G.save(true);
}
const EV_RUN = {
  invasao(V, dt) {
    if (V.wave === undefined) { V.wave = 0; }
    encStray(V.id, dt); const alive = encAlive(V.id);
    if (!alive && V.wave < 3) { encSpawn(V.x, V.y, 4 + V.wave + (P.diff === 'pesadelo' ? 1 : 0), { id: V.id, dmin: 20, dmax: 60, elite: V.wave === 2 }); V.wave++; G.toast(`Onda ${V.wave} de 3!`, 1800); sfx('roar'); }
    else if (!alive && V.wave >= 3) return evEnd(true);
    if (V.t > 90) return evEnd(false);
    const left = Math.ceil(90 - V.t); V.hud = { t: 'Invasão', bar: left / 90, txt: `Onda ${V.wave}/3 · ${alive} monstros · ${left}s` }; // texto curto: a barra fica numa linha só (auditoria 11/12, B7)
  },
  caravana(V, dt) {
    const O = V.obj; if (V.wave === undefined) V.wave = 0;
    if (O.hp <= 0) return evEnd(false);
    if (V.wave < 3 && V.t >= V.wave * 20) { encSpawn(O.x, O.y, 3 + (V.wave === 2) + (P.diff === 'pesadelo' ? 1 : 0), { id: V.id, go: O, dmin: 110, dmax: 160 }); V.wave++; sfx('roar'); }
    V.npc.cart.setTint(O.hitT > 0 ? 0xff8a8a : 0xffffff); if (O.hitT > 0) O.hitT -= dt; V.minHp = O.minHp;
    if (V.t >= 60) return evEnd(true);
    V.hud = { t: 'Caravana', bar: O.hp / O.maxhp, txt: `Aguente mais ${Math.ceil(60 - V.t)} s` };
  },
  guaxinim(V, dt) {
    if (!V.gold) { V.gold = makeMob('guaxinim_dourado', P.lvl, V.x, V.y, { camp: null, minion: 1 }); V.gold.encId = V.id; V.gold.hp = V.gold.maxhp = 5; V.bags = []; G.named = V.gold; }
    const g = V.gold, bag = b => { b.got = 1; if (b.spr) b.spr.destroy(); const [k] = REG_MAT[V.reg] || REG_MAT.campina; const it = chance(.9) ? k : randomGem(0); addItem(it, 1, 1); G.pop(`Saco: +1 ${ITEMS[it].name}`, '#fee761'); sfx('coins'); V.got++; };
    g.dots = []; if (V.hp0 === undefined) V.hp0 = 5;
    while (V.hp0 > Math.max(0, g.hp)) { V.hp0--; const bx = g.x + rand(-8, 8), by = g.y + rand(-4, 6); V.bags.push({ x: bx, y: by, spr: propSpr('i_Bag', bx, by + 2, 1) }); } // cada acerto derruba 1 saco (no máximo 5)
    if (g.dead) { for (const b of V.bags) if (!b.got) bag(b); V.gotIt = 1; return evEnd(true); } // pegou o guaxinim: os sacos que ficaram no chão vêm junto
    for (const b of V.bags) if (!b.got && Math.hypot(P.x - b.x, P.y - b.y) < 16) bag(b);
    if (V.t > 40) { fxPlay('smoke', g.x, g.y - 8); despawnMob(g); G.toast('O Guaxinim Dourado fugiu!'); return evEnd(false); }
    V.hud = { t: 'Guaxinim Dourado', bar: g.hp / 5, txt: `${5 - g.hp}/5 acertos · ${Math.ceil(40 - V.t)} s` };
  },
  meteoros(V, dt) {
    V.mt = (V.mt || 0) - dt;
    if (V.t < 30 && V.mt <= 0) { V.mt = 1.1;
      const near = chance(.35), x = near ? P.x + rand(-30, 30) : V.x + rand(-100, 100), y = near ? P.y + rand(-24, 24) : V.y + rand(-80, 80);
      if (!blocked(x, y, 4)) tele('circle', { x, y, r: 22, life: 1.1, color: 0xff7a3a, done: () => { fxPlay('explo', x, y - 8, { scale: .9 }); ringFx(x, y, 22, 0xff7a3a); sfx('boom', .5); if (Math.hypot(P.x - x, P.y - y) < 24) hurtPlayer(null, 0, 'mag', { pct: .1 }); if (G.ev === V) V.frags.push({ x, y, t: 12, spr: propSpr('brasa', x, y + 4, 1) }); } });
    }
    const g = V.g; g.clear();
    for (const f of V.frags) { if (f.got || f.t <= 0) continue; f.t -= dt; const k = Math.max(0, f.t / 12); f.spr.setAlpha(.4 + .6 * k).setTint(Phaser.Display.Color.GetColor(255, Math.round(120 + 135 * (1 - k)), Math.round(60 + 180 * (1 - k))));
      g.fillStyle(0xff9a3a, .25 * k); g.fillCircle(f.x, f.y, 8 + 3 * Math.sin(G.time * 6));
      if (Math.hypot(P.x - f.x, P.y - f.y) < 16) { f.got = 1; f.spr.destroy(); V.got++; sfx('pluck'); G.pop(`Fragmento ${V.got}/5`, '#ffb547'); }
      else if (f.t <= 0) { f.spr.destroy(); } }
    if (V.got >= 5) { addItem((REG_MAT[V.reg] || REG_MAT.campina)[0], 1, 1); return evEnd(true); }
    if (V.t > 30 && !V.frags.some(f => !f.got && f.t > 0)) return evEnd(false);
    V.hud = { t: 'Chuva de meteoros', bar: V.got / 5, txt: `${V.got}/5 fragmentos${V.t < 30 ? ` · ${Math.ceil(30 - V.t)} s` : ''}` };
  }
};
function evTick(dt) {
  const V = G.ev;
  if (!V) { if (evCan()) { G.evT -= dt; if (G.evT <= 0) evStart(pick(Object.keys(EVENTS).filter(k => k !== G.evLast))); } return; }
  const d = Math.hypot(P.x - V.x, P.y - V.y);
  if (!V.on) { V.wait -= dt; if (d < 140) { V.on = 1; V.t = 0; sfx('roar'); } else if (V.wait <= 0) return evEnd(false); V.goal = { x: V.x, y: V.y, label: EVENTS[V.k].name }; V.hud = { t: EVENTS[V.k].name, bar: V.wait / 75, txt: `Siga a seta · ${Math.ceil(V.wait)} s` }; return; }
  V.t += dt; V.goal = d > 150 ? { x: V.k === 'guaxinim' && V.gold ? V.gold.x : V.x, y: V.k === 'guaxinim' && V.gold ? V.gold.y : V.y, label: EVENTS[V.k].name } : null;
  EV_RUN[V.k](V, dt);
}
/* IA do Guaxinim Dourado: foge do herói e dá voltas; cada acerto conta 1 (vida 5) */
AI.ouro_foge = (m, dt) => {
  const away = Math.atan2(m.y - P.y, m.x - P.x), wob = Math.sin(G.time * 1.7 + m.anim) * 1.1, a = m.dp < 130 ? away + wob : m.wa ?? (m.wa = rand(0, 6.28));
  if (m.dp >= 130 && chance(dt * .5)) m.wa = rand(0, 6.28);
  const spd = (m.dp < 90 ? 1.05 : .7) * P.st.spd; m.hitWall = 0; moveEnt(m, Math.cos(a) * spd * dt, Math.sin(a) * spd * dt, 5); if (m.hitWall) m.wa = a + Math.PI * .7 + rand(-.5, .5);
  m.moving = true; m.ma = a; m.state = 'chase';
};

/* ---------- item 17: Quadro de Caçadas (Caçadora Vera) ---------- */
function huntRefresh() {
  const B = P.bounty, d = dayKey(); if (B.day === d && B.list.length) return;
  // auditoria 11/12 (M1): alvo abatido e ainda não entregue não se perde na virada do dia; alvo já pago não paga de novo se o relógio
  // do aparelho for mexido (o quadro de um dia é sempre o mesmo, então refazê-lo devolvia alvos já entregues como novos)
  const keep = B.list.filter(h => h.st === 'killed'), paid = Array.isArray(B.paid) ? B.paid : (B.paid = []);
  const regs = ADV_REG.filter(k => REGIONS[k].lv[0] <= P.lvl + 2).slice(-3), rnd = seedRnd(d + P.cid), used = keep.map(h => h.name.split(',')[0]);
  B.day = d; B.list = keep.slice();
  for (let i = 0; i < 3; i++) {
    const reg = regs[Math.min(regs.length - 1, i % regs.length)] || 'campina', R = REGIONS[reg], cs = [];
    for (const c of R.camps) for (const t of [c[0], c[5]]) if (t && MOBS[t] && !MOBS[t].static && MOBS[t].ai !== 'ambush' && !cs.includes(t)) cs.push(t);
    const type = cs[Math.floor(rnd() * cs.length)] || 'gosma', lvl = clamp(P.lvl + 1, R.lv[0], R.lv[1] + 2);
    let name = namedName(reg, rnd); for (let k = 0; k < 20 && used.includes(name.split(',')[0]); k++) name = namedName(reg, rnd); used.push(name.split(',')[0]);
    const id = 'h' + i + d.replace(/-/g, ''); if (!keep.some(h => h.id === id)) B.list.push({ id, reg, type, lvl, name, st: paid.includes(id) ? 'done' : 'open' });
  }
}
const huntPay = h => { const L = Math.min(P.lvl, h.lvl); return { xp: Math.round(xpNeed(L) * .12), gold: Math.round((15 + 6 * L) * 3.2), marks: 10 }; }; // pelo nível do alvo (subir de nível antes de entregar não paga mais)
function huntAccept(id) { const h = P.bounty.list.find(x => x.id === id); if (!h || h.st !== 'open') return; h.st = 'active'; G.toast(`Alvo aceito: ${h.name}. Vá até ${REGIONS[h.reg].name}.`, 3000); sfx('quest'); G.save(true); }
function huntClaim(id) {
  const h = P.bounty.list.find(x => x.id === id); if (!h || h.st !== 'killed') return; const p = huntPay(h); h.st = 'done'; P.bounty.paid = (P.bounty.paid || []).concat(h.id).slice(-30);
  P.gold += p.gold; gainXP(p.xp); const mk = marksAdd(p.marks); P.rep += 6;
  G.banner('Caçada entregue!', `${h.name} · +${fmt(p.xp)} XP · +${p.gold} ouro${mk ? ` · +${mk} Marcas` : ''}`); sfx('questDone'); G.save(true);
}
function huntSpawn() { // ao entrar na região de um alvo aceito: ele aparece longe do herói, marcado com seta
  if (!combatMap()) return;
  for (const h of P.bounty.list) {
    if (h.st !== 'active' || h.reg !== G.map.id || P.bounty.day !== dayKey() || G.mobs.some(o => !o.dead && o.named === h.id)) continue;
    const t = heroT(), D = bfs(t.x, t.y), s = pickSpot(D, 22, 70, { r: 1 }) || pickSpot(D, 12, 999, { r: 0 }); if (!s) continue;
    const m = spawnNamed(h.type, h.lvl, s.x * 16 + 8, s.y * 16 + 12, h.name, { hunt: h.id, idle: 1 }); m.home = { x: m.x, y: m.y };
    later(1.5, () => { G.banner('Alvo do Quadro de Caçadas', `${h.name} está nesta região. Siga a seta.`); sfx('rare'); });
  }
}
/* abates: alvos nomeados e o Guaxinim Dourado */
bus.on('kill', m => {
  if (G.mode !== 'play' || !m || !m.named) return;
  if (G.named === m) G.named = null;
  if (typeof m.named === 'string') { const h = P.bounty.list.find(x => x.id === m.named); if (h && h.st === 'active') { h.st = 'killed'; P.bounty.kills++; G.toast(`${h.name} derrotado! Volte à Caçadora Vera para receber.`, 3500); sfx('questDone'); } }
  if ((typeof m.named === 'string' || m.encQuest) && P.lvl >= 13 && chance(.35)) setDropFor('cacador', 1); // peça do conjunto Caçador (nível 15)
});

/* ---------- loja de Marcas (Caçadora Vera): gemas, Pedra de Proteção, receitas raras e poções; nunca equipamento ---------- */
const MARK_SHOP = [['gema_rubi_0', 20], ['gema_safira_0', 20], ['gema_esmeralda_0', 20], ['gema_topazio_0', 20], ['gema_ametista_0', 20],
  ['gema_rubi_1', 55], ['gema_safira_1', 55], ['gema_esmeralda_1', 55], ['gema_topazio_1', 55], ['gema_ametista_1', 55], ['pedra_protecao', 30], ['pocao_maior', 3]]; // teto de 60 Marcas/dia = no máximo 3 gemas simples por dia
const MARK_REC = { mingau_cristal: 20, ensopado_pantano: 25, infusao_lunar: 25, banquete: 45 };
function markBuy(k, _p, rec) { // o preço vem da tabela, não do botão
  const p = rec ? MARK_REC[k] : (MARK_SHOP.find(x => x[0] === k) || [])[1]; if (!p) return;
  if (P.marks < p) return G.toast('Marcas insuficientes.');
  if (rec) { if (P.known.includes(k)) return; P.marks -= p; P.known.push(k); G.toast(`Aprendeu: ${DISHES[k].name}`); sfx('mastery'); }
  else { P.marks -= p; addItem(k, 1, 1); G.toast(`Comprou: ${ITEMS[k].name}`); sfx('coins'); }
  G.save(true);
}

/* ---------- item 18: conquistas com títulos (cada uma dá 2 a 10 Marcas) ---------- */
const kills = t => (P.best || {})[t] || 0;
const ACHV = [
  ['primeiros', 'Primeiros Passos', 'Conclua a primeira missão', 2, () => Object.keys(P.quests.done).length >= 1],
  ['gosmas', 'Caça-Gosmas', 'Derrote 100 gosmas', 4, () => kills('gosma') + kills('gosma_grande') >= 100],
  ['lobos', 'Uivo Calado', 'Derrote 50 lobos', 3, () => kills('lobo') + kills('lobo_alfa') >= 50],
  ['rei', 'Coroa de Gosma', 'Derrote o Rei Gosma', 3, () => kills('rei_gosma') >= 1],
  ['mae', 'Fim da Teia', 'Derrote a Mãe-Aranha', 4, () => kills('mae_aranha') >= 1],
  ['golem', 'Quebra-Pedras', 'Derrote o Golem Ancestral', 5, () => kills('golem_antigo') >= 1],
  ['bruxa', 'Purificador do Brejo', 'Derrote a Bruxa-Mãe', 6, () => kills('bruxa_mae') >= 1],
  ['lich', 'Ruína do Lich', 'Derrote o Lich', 8, () => kills('lich') >= 1],
  ['ciclope', 'Olho por Olho', 'Derrote o Ciclope das Areias', 8, () => kills('ciclope_areias') >= 1],
  ['chamas', 'Domador de Chamas', 'Derrote o Senhor das Chamas', 10, () => kills('senhor_chamas') >= 1],
  ['arqueologo', 'Arqueólogo', 'Vença as 3 masmorras', 10, () => Object.keys(DUNGEONS).every(k => (P.dg[k] || {}).n > 0)],
  ['heroico', 'Heroico', 'Vença uma masmorra no Heroico', 8, () => Object.values(P.dg).some(r => r && r.h > 0)],
  ['ouro', 'Medalha de Ouro', 'Ganhe medalha de ouro numa masmorra', 6, () => Object.values(P.dg).some(r => r && r.medal >= 3)],
  ['sinergia', 'Alquimista de Combate', 'Descubra 3 sinergias de conjunto', 8, () => Object.keys((P.col || {})._syn || {}).length >= 3],
  ['conjunto', 'Colecionador', 'Ache as 5 peças de um conjunto', 6, () => Object.keys(SETX).some(k => SX_SLOTS.every(s => ((P.col || {})[k] || {})[s]))],
  ['elites', 'Caçador de Elites', 'Derrote 50 elites', 5, () => P.stats.elites >= 50],
  ['mil', 'Mil Abates', 'Derrote 1.000 monstros', 6, () => P.stats.kills >= 1000],
  ['ferreiro', 'Mestre Ferreiro', 'Aprimore um equipamento até +6', 5, () => P.gear.some(it => (it.plus || 0) >= 6)],
  ['lapidador', 'Lapidador', 'Tenha 5 gemas encaixadas', 4, () => P.gear.reduce((n, it) => n + (it.gems || []).filter(Boolean).length, 0) >= 5],
  ['chef', 'Chef de Pedravale', 'Conheça 15 receitas', 4, () => P.known.length >= 15],
  ['artesao', 'Mãos de Ouro', 'Produza 200 itens', 4, () => P.stats.crafts >= 200],
  ['heroi', 'Herói de Pedravale', 'Chegue à reputação máxima', 8, () => repLevel() >= 4],
  ['contratos', 'Contratado', 'Conclua 25 contratos', 5, () => P.contracts.done >= 25],
  ['rastreador', 'Rastreador', 'Derrote 10 alvos do Quadro de Caçadas', 6, () => P.bounty.kills >= 10],
  ['defensor', 'Defensor', 'Vença 10 eventos de mapa', 6, () => P.evWins >= 10],
  ['fazdetudo', 'Faz-Tudo', 'Conclua uma missão de cada tipo novo', 8, () => ['escolta', 'defesa', 'cacada', 'ativar', 'resgate'].every(k => P.encDone[k] > 0)],
  ['viajante', 'Pé na Estrada', 'Visite as 7 regiões de combate', 3, () => ADV_REG.every(k => P.visited[k])],
  ['veterano', 'Veterano', 'Chegue ao nível 30', 8, () => P.lvl >= 30],
  ['mestre', 'Mestre de Armas', 'Leve uma habilidade à maestria 10', 6, () => Object.values(P.mast || {}).some(x => x && x.l >= 10)],
  ['fiel', 'Freguês da Vila', 'Complete as diárias 7 dias seguidos', 6, () => P.daily.streak >= 7]
];
const achvName = id => { const a = ACHV.find(x => x[0] === id); return a ? a[1] : ''; };
function achvCheck() {
  if (!P || G.mode !== 'play') return; let n = 0;
  for (const [id, name, , mk, ok] of ACHV) { if (P.achv[id]) continue; let r = false; try { r = ok(); } catch (e) { r = false; }
    if (!r) continue; P.achv[id] = Date.now(); marksAdd(mk, false); n++;
    later(n * 3, () => { G.banner(`Conquista: ${name}`, `+${mk} Marcas de Caçador · novo título disponível`); sfx('mastery'); }); }
  if (n) G.save(true);
}

/* ---------- laço, mapa e desenho ---------- */
function advOnMap() { // novo mapa: encontros e eventos recomeçam; alvos do Quadro aparecem; ofertas ficam marcadas
  if (G.enc) { G.toast('Você saiu da região: o objetivo recomeça do início.', 3000); G.enc = null; }
  if (G.ev) { G.ev = null; G.evT = Math.max(G.evT || 0, 240); }
  G.encSpots = {}; G.offerSpr = []; G.named = null;
  if (G.mode !== 'play' || !P) return;
  huntSpawn(); offerProps(); // a lista do Quadro é feita quando você abre o quadro (no seu nível daquele momento)
}
function advTick(dt) {
  if (!P || P.dead) return;
  const E = G.enc;
  if (E) { E.t += dt; E.minHero = Math.min(E.minHero ?? 1, P.hp / P.st.hp); ENC_RUN[E.k].tick(E, dt); }
  else if ((G.offT = (G.offT || 0) - dt) <= 0) { G.offT = 2; const k = encOffers().map(o => o.key).join('|'); if (k !== G.offK) { G.offK = k; offerProps(); } }
  evTick(dt);
  if ((G.achvT -= dt) <= 0) { G.achvT = 3; achvCheck(); }
  if (G.named && (G.named.dead || !G.mobs.includes(G.named))) G.named = null;
  if (!G.named) { const nm = G.mobs.find(o => !o.dead && o.named && Math.hypot(o.x - P.x, o.y - P.y) < 220); if (nm) G.named = nm; }
}
/* interações: começar a oferta, acender braseiro */
function advInts() {
  const out = [];
  if (G.enc) { const R = ENC_RUN[G.enc.k]; if (R.ints) out.push(...R.ints(G.enc)); return out; }
  for (const of of encOffers()) { const s = offerSpot(of); if (s) out.push({ x: s.x, y: s.y, icon: ENC[of.k].icon, text: ENC[of.k].start, fn: () => encStart(of) }); }
  return out;
}
const advMusic = () => G.ev && G.ev.on && Math.hypot(P.x - G.ev.x, P.y - G.ev.y) < 320 ? 'evento' : null;
/* setas e barra: objetivo fora da tela (seta azul), marcador "!" nas ofertas, barra do encontro/evento */
function advOverlay(x, S, z, label) {
  const goals = [], W = innerWidth, H = innerHeight;
  if (G.enc && G.enc.goal) goals.push(G.enc.goal);
  if (G.ev && G.ev.goal) goals.push(G.ev.goal);
  if (!G.enc) for (const of of encOffers()) { const s = offerSpot(of); if (s) goals.push({ x: s.x, y: s.y - 6, label: ENC[of.k].name, mark: 1 }); }
  for (const m of G.mobs) if (!m.dead && typeof m.named === 'string') goals.push({ x: m.x, y: m.y - m.h, label: m.def.name, hunt: 1 });
  for (const g of goals) {
    const s = S(g.x, g.y);
    if (s.x > 20 && s.x < W - 20 && s.y > 50 && s.y < H - 20) { label(g.mark ? '!' : '▼', s.x, s.y - 16 * z + Math.sin(G.time * 5) * 3, g.hunt ? '#ff9a4a' : '#9fe2ff', g.mark ? 30 : 20); continue; }
    const cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx), px = clamp(s.x, 34, W - 34), py = clamp(s.y, 70, H - 34);
    x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = g.hunt ? '#ff9a4a' : '#5fd3ff'; x.strokeStyle = '#1d1320'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(16, 0); x.lineTo(-8, -11); x.lineTo(-3, 0); x.lineTo(-8, 11); x.closePath(); x.stroke(); x.fill(); x.restore();
    label(g.label, clamp(px - Math.cos(a) * 30, 60, W - 60), clamp(py - Math.sin(a) * 24 + 4, 64, H - 12), g.hunt ? '#ffcf9a' : '#bfefff', 12);
  }
  const hud = G.enc ? G.enc.hud : G.ev ? G.ev.hud : null, eb = $('encbar');
  if (G._encOn !== !!hud) { G._encOn = !!hud; document.body.classList.toggle('encOn', G._encOn); } // telas estreitas: o aviso desce para não cobrir a barra
  if (eb) { eb.hidden = !hud; if (hud) { const t = `${hud.t} · ${hud.txt}`; if (eb.dataset.t !== t) { eb.dataset.t = t; $('encN').textContent = t; } $('encF').style.width = clamp(hud.bar, 0, 1) * 100 + '%'; } }
  for (const O of [G.enc && G.enc.obj, G.ev && G.ev.obj]) if (O && O.hp > 0) { const s = S(O.x, O.y - 34); if (!s.ok) continue; x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - 21, s.y - 1, 42, 7); x.fillStyle = O.hp > 50 ? '#7bd389' : O.hp > 25 ? '#feae34' : '#ff6a5a'; x.fillRect(s.x - 20, s.y, 40 * O.hp / O.maxhp, 5); }
}

/* ---------- contratos novos: defesa, caçada e "conclua a masmorra" ---------- */
function advContract(st, mult, daily, regId) {
  const r = Math.random(), id = Math.random().toString(36).slice(2, 8);
  if (st >= 2 && r < .12) return { id, t: 'enc', enc: 'defesa', reg: regId, target: `defesa:${regId}`, n: 1, prog: 0, stars: st, label: `Defenda o totem ${REG_DE[regId]}`, ...starReward(st, 1, mult * 2.2, regId), mult: mult * 2.2 };
  if (st >= 2 && r < .24) return { id, t: 'enc', enc: 'cacada', reg: regId, target: `cacada:${regId}`, n: 1, prog: 0, stars: st, label: `Siga o rastro e cace a fera ${REG_DE[regId]}`, ...starReward(st, 1, mult * 2.2, regId), mult: mult * 2.2 };
  const dgs = Object.keys(DUNGEONS).filter(k => P.lvl >= DUNGEONS[k].lv[0] - 2 && P.lvl <= DUNGEONS[k].lv[1] + 4);
  if (st >= 3 && !daily && r < .34 && dgs.length) { const k = pick(dgs); return { id, t: 'dg', target: k, n: 1, prog: 0, stars: Math.max(st, 4), label: `Conclua a masmorra ${DUNGEONS[k].name}`, ...starReward(Math.max(st, 4), 1, mult * 3, DUNGEONS[k].from), mult: mult * 3, setPiece: null }; }
  return null;
}

/* ---------- painéis: escolha de recompensa, Quadro de Caçadas, conquistas e mapa-múndi ---------- */
function pChoice() {
  const c = P.pend[0]; if (!c) { G.closeAll(); return; }
  head('Escolha 1 de 3', esc(c.t) + (P.pend.length > 1 ? ` · mais ${P.pend.length - 1} pendente(s)` : ''));
  $('pBody').innerHTML = `${c.chest ? `<div class="chestn">${ic('NE:19', 'big')}<b>${esc(c.chest)}</b></div>` : ''}<p class="note">Missão concluída! XP e ouro já foram pagos. Escolha um prêmio a mais:</p><div class="cards">${c.o.map(([k, n, why], i) => `<div class="card">${ic(ITEMS[k].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[k].name)} ×${n}</h4><div class="meta">${esc(why || ITEMS[k].desc || '')}</div><div class="row">${btn('Escolher', `data-fn="pick" data-i="${i}"`)}</div></div></div>`).join('')}</div>`;
}
function pHunts() {
  huntRefresh(); const t = pTab.hunt || 'alvos';
  head('Quadro de Caçadas', `${ic('i_SilverCoin')} ${P.marks} Marcas`);
  let h = tabs('hunt', [['alvos', 'Alvos de hoje'], ['loja', 'Trocar Marcas']]);
  if (t === 'alvos') {
    h += `<p class="note">3 alvos por dia (trocam à meia-noite). Cada um é um monstro nomeado: elite com 2 poderes e muita vida, que aparece quando você entra na região. Paga XP, ouro e Marcas de Caçador; a partir do nível 13 pode soltar peça do conjunto Caçador. Marcas hoje: ${P.marksDay.d === dayKey() ? P.marksDay.n : 0}/${MARK_CAP}.</p><div class="cards">`;
    for (const x of P.bounty.list) {
      const p = huntPay(x), st = { open: '', active: '<span class="tag">aceito</span>', killed: '<span class="tag ok">derrotado: entregue</span>', done: '<span class="tag ok">entregue</span>' }[x.st];
      const act = x.st === 'open' ? btn('Aceitar', `data-fn="hacc" data-id="${x.id}"`) : x.st === 'killed' ? btn('Entregar', `data-fn="hclaim" data-id="${x.id}"`) : '';
      h += `<div class="card">${ic(MOBS[x.type].ico || MOBS[x.type].spr, 'big')}<div class="cb"><h4>${esc(x.name)} ${st}</h4><div class="meta">${esc(MOBS[x.type].name)} de elite · nível ${x.lvl} · ${esc(REGIONS[x.reg].name)}</div><div class="meta">${fmt(p.xp)} XP · ${p.gold} ouro · ${p.marks} Marcas</div><div class="row">${act}</div></div></div>`;
    }
    h += '</div>';
  } else {
    h += `<p class="note">Marcas vêm do Quadro de Caçadas, dos eventos de mapa (no máximo ${MARK_CAP} por dia) e das conquistas. Não compram equipamento.</p><div class="cards">`;
    for (const [k, p] of MARK_SHOP) h += `<div class="card">${ic(ITEMS[k].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[k].name)}</h4><div class="meta">${esc(ITEMS[k].desc || (ITEMS[k].gem ? 'Gema para encaixe.' : ''))}</div><div class="row">${btn(`${p} Marcas`, `data-fn="mbuy" data-k="${k}" data-p="${p}"`, '', P.marks < p)}</div></div></div>`;
    for (const [k, p] of Object.entries(MARK_REC)) if (DISHES[k] && !P.known.includes(k)) h += `<div class="card">${ic(DISHES[k].icon, 'big')}<div class="cb"><h4>Receita: ${esc(DISHES[k].name)}</h4><div class="meta">${esc(DISHES[k].txt)}</div><div class="row">${btn(`${p} Marcas`, `data-fn="mbuy" data-k="${k}" data-p="${p}" data-rec="1"`, '', P.marks < p)}</div></div></div>`;
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
function achvTab() {
  const n = ACHV.filter(a => P.achv[a[0]]).length;
  let h = `<p class="note">${n} de ${ACHV.length} conquistas. Cada uma dá Marcas de Caçador e um título; o título escolhido aparece aqui e no save da tela inicial.</p><div class="cards">`;
  for (const [id, name, desc, mk] of ACHV) { const ok = P.achv[id], on = P.title === id;
    h += `<div class="card${ok ? '' : ' off'}"><div class="cb"><h4>${ok ? '★' : '☆'} ${esc(name)}${on ? ' <span class="tag ok">título em uso</span>' : ''}</h4><div class="meta">${esc(desc)} · ${mk} Marcas</div>${ok ? `<div class="row">${btn(on ? 'Tirar o título' : 'Usar como título', `data-fn="title" data-id="${on ? '' : id}"`, 'ghost')}</div>` : ''}</div></div>`; }
  return h + '</div>';
}
/* mapa-múndi: imagem montada com o tileset de mapa-múndi do pacote (tools/mundo.py) e marcadores por cima */
const WORLD = { vila: [13, 89], campina: [37, 89], bosque: [37, 67], mina: [13, 67], pantano: [60, 67], ruinas: [60, 45], deserto: [83, 45], vulcao: [83, 23] }; // centro de cada ilha (x) e 70% da altura (y): saída de tools/mundo.py
const WORLD_LINKS = [['vila', 'campina'], ['campina', 'bosque'], ['bosque', 'mina'], ['bosque', 'pantano'], ['pantano', 'ruinas'], ['ruinas', 'deserto'], ['deserto', 'vulcao']];
function worldTab() {
  const here = G.map.dg ? DUNGEONS[G.map.dg].from : G.map.id;
  let h = '<div class="world"><img src="assets/mundo.png" alt="Mapa-múndi"><svg viewBox="0 0 100 100" preserveAspectRatio="none">';
  for (const [a, b] of WORLD_LINKS) { const [x1, y1] = WORLD[a], [x2, y2] = WORLD[b]; h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }
  h += '</svg>';
  for (const [k, [x, y]] of Object.entries(WORLD)) {
    const R = REGIONS[k], on = P.ways[k], seen = P.visited[k], boss = R.boss, bd = boss && kills(boss) > 0;
    const dg = Object.entries(DUNGEONS).find(([, D]) => D.from === k), dr = dg && P.dg[dg[0]];
    h += `<button type="button" class="wreg${k === here ? ' here' : ''}${seen ? '' : ' fog'}" style="left:${x}%;top:${y}%" ${on && k !== here && !G.map.dg ? `data-travel="${k}"` : 'disabled'}><b>${esc(seen ? R.name.split(' ')[0] : '???')}</b>`
      + `<small>${k === 'vila' ? 'segura' : `nv ${R.lv[0]}–${R.lv[1]}`}${k === here ? ' · você' : ''}</small>`
      + `<span class="wmk">${on ? '<i class="w-way" title="Pedra-guia">◆</i>' : ''}${boss ? `<i class="${bd ? 'w-ok' : 'w-boss'}" title="Chefe">${bd ? '✓' : '☠'}</i>` : ''}${dg ? `<i class="${dr && dr.n ? 'w-ok' : 'w-dg'}" title="${esc(DUNGEONS[dg[0]].name)}">${dr && dr.n ? '▣' : '▢'}</i>` : ''}</span></button>`;
  }
  h += '</div><p class="note">Toque numa região com pedra-guia ativada para viajar. ◆ pedra-guia ativada · ☠ chefe ainda vivo · ✓ chefe vencido · ▢ masmorra · ▣ masmorra vencida.</p>'; // instrução embaixo: no celular deitado o mapa cabe inteiro na tela
  const dl = Object.entries(DUNGEONS).map(([k, D]) => { const r = P.dg[k] || {}; return `<div class="obj">${r.n ? '▣' : '▢'} ${esc(D.name)} · ${esc(REGIONS[D.from].name)} · nv ${D.lv[0]}–${D.lv[1]}${r.n ? ` · vitórias ${r.n}${r.medal ? ` · ${DG_MEDAL[r.medal]}` : ''}` : r.seen ? ' · encontrada' : ''}</div>`; }).join('');
  return h + '<h3>Masmorras</h3>' + dl;
}
Object.assign(DGFN, {
  pick: d => { takeChoice(+d.i); if (G.panel) renderPanel(); },
  hacc: d => { huntAccept(d.id); renderPanel(); },
  hclaim: d => { huntClaim(d.id); renderPanel(); },
  mbuy: d => { markBuy(d.k, +d.p, d.rec === '1'); renderPanel(); },
  title: d => { P.title = d.id || ''; G.toast(d.id ? `Título: ${achvName(d.id)}` : 'Sem título.'); G.save(true); renderPanel(); },
  pend: () => G.openPanel('choice')
});
