/* ===== Conjuntos de 5 peças que se combinam (ajuste 10/12/2026, item 14) =====
   Cabeça, corpo, pés, anel e amuleto, para qualquer classe. Os atributos acompanham o nível do herói (D8): 90% de uma peça
   forjada do mesmo nível da família da classe (placas, couro ou tecido); anel e amuleto dão o atributo principal da classe.
   Bônus com 2, 3 e 5 peças; 2 ou mais peças de cada um de dois conjuntos formam uma sinergia. */
const SETX = {
  larapio: { name: 'Larápio', lvl: 10, src: 'baú do chefe da Toca dos Guaxinins', look: ['couro', 2], mat: 'lingote_ferro',
    pieces: { cabeca: ['Máscara do Larápio', 'MaskRaccoon'], corpo: ['Poncho do Larápio', 'PonchoDark'], pes: ['Sapatilhas do Larápio', 'ShoesNinjaYellow'], anel: ['Anel do Larápio', 'RingShurikenCopper'], amuleto: ['Broche do Larápio', 'PinCopper'] },
    b2: { spdP: .06 }, b3: { fx: 'sx_lar3' }, b5: { fx: 'sx_lar5' },
    t2: '+6% de velocidade', t3: '+10% de chance de 1 material a mais por abate', t5: 'Esquiva recarrega 30% mais rápido; depois de esquivar, +20% de dano por 2 s' },
  cacador: { name: 'Caçador', lvl: 15, src: 'alvos do Quadro de Caçadas', look: ['couro', 3], mat: 'lingote_prata',
    pieces: { cabeca: ['Capuz do Caçador', 'HoodNinjaGreen'], corpo: ['Capa do Caçador', 'CapeGreen'], pes: ['Botas do Caçador', 'Boots'], anel: ['Anel do Caçador', 'RingSpikeIron'], amuleto: ['Broche do Caçador', 'PinIron'] },
    b2: { fx: 'sx_cac2' }, b3: { crit: .05 }, b5: { fx: 'sx_cac5' },
    t2: '+8% de dano em elites, mini-chefes e chefes', t3: '+5% de crítico', t5: 'Marca o alvo: +15% de dano de todos os seus golpes nele por 5 s (a cada 8 s)' },
  guardiao: { name: 'Guardião', lvl: 20, src: 'baú do chefe do Templo Esquecido', look: ['placas', 3], mat: 'lingote_runico',
    pieces: { cabeca: ['Elmo do Guardião', 'HelmetSamuraiBlue'], corpo: ['Armadura do Guardião', 'ArmorSamuraiBlue'], pes: ['Grevas do Guardião', 'BootsIron~azul'], anel: ['Anel do Guardião', 'RingJewelIron'], amuleto: ['Pingente do Guardião', 'PendantBlue'] },
    b2: { defP: .1 }, b3: { fx: 'sx_gua3' }, b5: { fx: 'sx_gua5' },
    t2: '+10% de DEF', t3: 'A cada 6 s, o próximo golpe recebido vem pela metade', t5: 'Ao bloquear assim, devolve 50% do dano a quem bateu' },
  dunas: { name: 'Dunas', lvl: 26, src: 'Rex das Dunas, Ciclope das Areias e Forja (Olho do Ciclope)', look: ['tecido', 1], mat: 'lingote_ouro', craft: 'olho_ciclope',
    pieces: { cabeca: ['Turbante das Dunas', 'TurbanWhite'], corpo: ['Túnica das Dunas', 'TunicYellow'], pes: ['Botas das Dunas', 'BootsLeather~areia'], anel: ['Anel das Dunas', 'RingSkullGold'], amuleto: ['Broche das Dunas', 'PinGold'] },
    b2: { crit: .05 }, b3: { critDmg: .15 }, b5: { fx: 'sx_dun5' },
    t2: '+5% de crítico', t3: '+15% de dano crítico', t5: 'Ao esquivar, deixa uma miragem que atrai os monstros por 2 s' },
  brasa: { name: 'Brasa', lvl: 28, src: 'Dragão Jovem, Senhor das Chamas e Forja (Coração de Brasa)', look: ['placas', 1], mat: 'obsidiana', craft: 'coracao_brasa',
    pieces: { cabeca: ['Elmo de Brasa', 'HelmetSamuraiRed'], corpo: ['Armadura de Brasa', 'ArmorSamuraiRed'], pes: ['Sapatos de Brasa', 'ShoesNinjaRed'], anel: ['Anel de Brasa', 'RingSpikeIron_fogo'], amuleto: ['Amuleto de Brasa', 'EarringPearlRed'] },
    b2: { fx: 'sx_bra2' }, b3: { fx: 'sx_bra3' }, b5: { fx: 'sx_bra5' },
    t2: '+8% de dano', t3: 'Golpes têm 25% de chance de queimar', t5: 'Monstros que morrem queimando explodem' },
  tengu: { name: 'Tengu', lvl: 30, src: 'baú do chefe do Ninho do Tengu', look: ['couro', 4], mat: 'lingote_ouro',
    pieces: { cabeca: ['Capuz do Tengu', 'HoodNinjaRed'], corpo: ['Armadura do Tengu', 'ArmorSamuraiBlack'], pes: ['Botas do Tengu', 'Boots~fogo'], anel: ['Anel do Tengu', 'RingShurikenDark'], amuleto: ['Broche do Tengu', 'PinDark'] },
    b2: { aspd: .08, fx: 'sx_ten2' }, b3: { fx: 'sx_ten3' }, b5: { fx: 'sx_ten5' },
    t2: '+8% de velocidade de ataque e de conjuração', t3: '2 cargas de esquiva', t5: 'A cada 10 s, o próximo ataque solta um tornado' }
};
const SYNERGY = [
  { a: 'larapio', b: 'cacador', fx: 'sy_rastreador', name: 'Rastreador', t: '+15% de chance de material extra e +10% de dano em elites' },
  { a: 'cacador', b: 'guardiao', fx: 'sy_sentinela', name: 'Sentinela', t: 'Parado por 1 s: +15% de DEF e recupera 1% da vida por segundo' },
  { a: 'larapio', b: 'guardiao', fx: 'sy_contra', name: 'Contragolpe', t: 'Depois de esquivar, o próximo golpe recebido em 2 s vem pela metade' },
  { a: 'dunas', b: 'brasa', fx: 'sy_vidro', name: 'Vidro Fundido', t: 'Críticos queimam e deixam o chão em chamas por 2 s' },
  { a: 'brasa', b: 'tengu', fx: 'sy_tempestade', name: 'Tempestade de Fogo', t: 'O tornado do Tengu pega fogo; sem as 5 peças do Tengu, solta 1 tornado a cada 12 s' },
  { a: 'dunas', b: 'tengu', fx: 'sy_vendaval', name: 'Vendaval', t: 'Esquivar dispara 3 lâminas de vento' }
];
const SX_SLOTS = ['cabeca', 'corpo', 'pes', 'anel', 'amuleto'], SX_W = { cabeca: .3, corpo: .5, pes: .2 }, SX_FAM = { esp: 'placas', arq: 'couro', mag: 'tecido' };
function sxTierF(L) { // patamar fracionário pelo nível (TIERLV = [1, 3, 8, 14, 20, 25]); do 25 em diante, patamar 5
  for (let t = 5; t >= 1; t--) if (L >= TIERLV[t]) return t === 5 ? 5 : t + (L - TIERLV[t]) / (TIERLV[t + 1] - TIERLV[t]);
  return 1;
}
function sxBase(slot, L, cls) { // atributos-base (qualidade Comum) de uma peça de conjunto para o nível L e a classe
  if (slot === 'anel' || slot === 'amuleto') { const k = cls === 'mag' ? 'atkm' : 'atk'; return slot === 'anel' ? { [k]: Math.round(.9 * (2 + .5 * L)), crit: .01 } : { [k]: Math.round(.9 * (1 + .35 * L)), hp: Math.round(.9 * 3.5 * L) }; }
  const A = ARMOR[SX_FAM[cls] || 'placas'], w = SX_W[slot], tf = sxTierF(L), t0 = Math.floor(tf), t1 = Math.min(5, t0 + 1), f = tf - t0, s0 = A.st(t0, w), s1 = A.st(t1, w), out = {};
  for (const k of Object.keys(s0)) { const v = .9 * (s0[k] + ((s1[k] || 0) - s0[k]) * f); if (v) out[k] = k === 'crit' || k === 'spd' ? +v.toFixed(3) : Math.round(v); }
  return out;
}
function sxStats(it) { // usado por gearStats: a peça acompanha o nível e a classe do herói (nunca abaixo do nível do conjunto)
  const g = GEAR[it.key], b = sxBase(g.slot, Math.max(g.lvl, P.lvl), P.cls), q = QUALITY[it.q || 0][1], out = {};
  for (const [k, v] of Object.entries(b)) out[k] = k === 'crit' || k === 'spd' ? +(v * q).toFixed(3) : Math.round(v * q);
  return out;
}
for (const [id, S] of Object.entries(SETX)) {
  const tier = [5, 4, 3, 2, 1].find(t => S.lvl >= TIERLV[t]) || 1;
  for (const slot of SX_SLOTS) {
    const [name, icon] = S.pieces[slot], key = `sx_${id}_${slot}`;
    GEAR[key] = { name, icon: 'eq:' + icon, slot, tier, lvl: S.lvl, st: sxBase(slot, S.lvl, 'esp'), gold: Math.round(WGOLD[tier] * (slot === 'corpo' ? .7 : .5)), mat: S.mat, sx: id };
    if (S.craft) rec(key, 'forja', key, { [S.craft]: 2, [S.mat]: 3 }, { gold: WGOLD[tier], lvl: S.lvl, gear: 1, sx: 1 }); // os materiais dos chefes novos viram peças à escolha
  }
}
/* peça de conjunto: sem repetir até ter as 5 (conta o que já foi achado, em P.col) */
function setDropFor(id, q = 1) {
  const S = SETX[id]; if (!S) return null; const got = (P.col[id] = P.col[id] || {}), miss = SX_SLOTS.filter(s => !got[s]), slot = pick(miss.length ? miss : SX_SLOTS);
  const it = giveGear(`sx_${id}_${slot}`, clamp(q + (chance(.25) ? 1 : 0), 0, 3)); G.banner('Peça de conjunto!', `${GEAR[it.key].name} (${S.name})`); sfx('rare'); return it;
}
function sxInfo() { // conjuntos novos equipados: { larapio: 3, ... }
  const out = {}; for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; const g = GEAR[it.key]; if (g && g.sx) out[g.sx] = (out[g.sx] || 0) + 1; } return out;
}
function sxApply(g, uq) { // chamado por calcStats: soma os bônus e liga os efeitos (uq)
  const sx = sxInfo(); P.sxs = sx;
  for (const [id, n] of Object.entries(sx)) { const S = SETX[id]; for (const [need, bon] of [[2, S.b2], [3, S.b3], [5, S.b5]]) if (n >= need) for (const [k, v] of Object.entries(bon)) { if (k === 'fx') uq[v] = 1; else g[k] = (g[k] || 0) + v; } }
  for (const Y of SYNERGY) if ((sx[Y.a] || 0) >= 2 && (sx[Y.b] || 0) >= 2) { uq[Y.fx] = 1; if (P.col && !(P.col._syn || {})[Y.fx]) { (P.col._syn = P.col._syn || {})[Y.fx] = 1; setTimeout(() => G.banner && G.banner('Sinergia descoberta!', `${Y.name}: ${Y.t}`), 300); } }
}
bus.on('gear', it => { const g = GEAR[it.key]; if (!g || !g.sx || !P || !P.col) return; const c = (P.col[g.sx] = P.col[g.sx] || {}); c[g.slot] = (c[g.slot] || 0) + 1; });

/* ---------- efeitos em combate ---------- */
const sxBurning = m => m.dots.some(q => q.fire || q.src === 'fogo' || q.src === 'inferno');
function sxHit(m, d, type, crit, o) { // dano do herói: modificadores dos conjuntos e dos únicos das masmorras
  const U = P.st.uq;
  if (U.sx_cac2 && (m.elite || m.def.boss || m.def.mini)) d *= 1.08;
  if (U.sy_rastreador && m.elite) d *= 1.1;
  if (U.sx_bra2) d *= 1.08;
  if (U.sx_lar5 && G.time < (P.larT || 0)) d *= 1.2;
  if (U.u_furia && P.hp < P.st.hp * .5) d *= 1.15;
  if (U.u_iai && !m.iai) { m.iai = 1; d *= 1.5; floatText(m.x, m.y - m.h - 8, 'Iai!', '#ff8a6a', .8); }
  if (U.sx_cac5) {
    if (G.time >= (P.markReady || 0) && !(m.markUntil > G.time)) { m.markUntil = G.time + 5; P.markReady = G.time + 8; floatText(m.x, m.y - m.h - 8, 'Marcado', '#ffe45c', .8); }
    if (m.markUntil > G.time) d *= 1.15;
  }
  return d;
}
function sxAfterHit(m, d, type, crit) {
  const U = P.st.uq, atk = playerAtk(type === 'mag' ? 'mag' : 'fis');
  if (U.sx_bra3 && Math.random() < .25) m.dots.push({ dps: atk * .18, t: 3, col: '#ff9a4a', fire: 1 });
  if (U.sy_vidro && crit) {
    m.dots.push({ dps: atk * .2, t: 3, col: '#ff9a4a', fire: 1 });
    if (G.time - (P.vidroT ?? -9) > .6) { P.vidroT = G.time; area({ x: m.x, y: m.y, r: 22, life: 2, tick: .5, color: 0xff7a3a, owner: 'p', mult: .25, dtype: type === 'mag' ? 'mag' : 'fis', el: 'fogo', colTxt: 0xff8a3a }); }
  }
}
function sxOnKill(m) { // Brasa (5): quem morre queimando explode
  if (!P.st.uq.sx_bra5 || !sxBurning(m)) return;
  const x = m.x, y = m.y, dmg = Math.max(P.st.atk, P.st.atkm) * .6;
  later(.05, () => { fxPlay('explo', x, y - 8, { scale: 1.3 }); ringFx(x, y, 36, 0xff7a3a); sfx('boom', .4); for (const o of G.mobs) if (!o.dead && Math.hypot(o.x - x, o.y - y) < 36 + o.r) hitMob(o, 0, 'mag', 'fogo', { flat: dmg, noCrit: 1, noKnock: 1, col: 0xff8a3a }); });
}
function sxExtraMat(m, give) { // Larápio (3), Rastreador e Saque do Guaxinim-Rei: 1 material a mais
  const U = P.st.uq, ch = (U.sx_lar3 ? .1 : 0) + (U.sy_rastreador ? .15 : 0) + (U.u_saque ? .1 : 0);
  if (!ch || m.minor || !m.def.drops || !m.def.drops.length || Math.random() >= ch) return;
  const ok = m.def.drops.filter(([id]) => ITEMS[id] && !(HIDE[m.type] && id === HIDE[m.type][0])); if (ok.length) give(pick(ok)[0], 1);
}
function sxHurt(m, d, type) { // dano recebido: Guardião, Contragolpe, Sentinela e o Talismã do Samurai
  const U = P.st.uq;
  if (U.u_kabuto && m && (m.def.boss || m.def.mini)) d *= .85;
  if (U.sy_sentinela && (P.stillT || 0) >= 1 && type !== 'mag') d *= (100 + P.st.def) / (100 + P.st.def * 1.15);
  if (U.sy_contra && G.time < (P.contraT || 0)) { P.contraT = 0; d *= .5; floatText(P.x, P.y - 30, 'Contragolpe', '#9fe2ff', .8); }
  if (U.sx_gua3 && G.time >= (P.guaT || 0)) {
    P.guaT = G.time + 6; const blk = d * .5; d -= blk; floatText(P.x, P.y - 30, 'Bloqueio', '#c0d8ff', .85); fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 });
    if (U.sx_gua5 && m && !m.dead) hitMob(m, 0, 'fis', null, { flat: blk, noCrit: 1, noKnock: 1, col: 0x9fe2ff });
  }
  return d;
}
function sxDodgeCd(c) { const U = P.st.uq; return c * (U.sx_lar5 ? .7 : 1) * (U.u_vento ? .6 : 1); }
function sxOnDodge(a) {
  const U = P.st.uq;
  if (U.sx_lar5) P.larT = G.time + 2.2;
  if (U.sy_contra) P.contraT = G.time + 2;
  if (U.sx_dun5) sxMirage();
  if (U.sy_vendaval) { const atk = playerAtk(P.cls === 'mag' ? 'mag' : 'fis'); for (const da of [-.35, 0, .35]) shoot({ x: P.x, y: P.y - 6, a: P.face + da, speed: 230, range: 130, owner: 'p', fx: 'p_shuriken', scale: .9, tint: 0xd8f0ff, mult: 0, dtype: P.cls === 'mag' ? 'mag' : 'fis', pierce: 1, opts: { flat: atk * .5, noKnock: 1 } }); }
}
function sxMirage() { // Dunas (5): cópia do herói que atrai os monstros comuns por 2 s
  if (G.decoy && G.decoy.spr) G.decoy.spr.destroy();
  const s = G.scene.add.sprite(P.x, P.y, P.sprite.texture.key, P.sprite.frame.name).setOrigin(P.sprite.originX, P.sprite.originY).setScale(P.sprite.scaleX).setAlpha(.55).setTint(0xffe2a0).setDepth(P.y);
  G.decoy = { x: P.x, y: P.y, t: 2, spr: s }; burst(P.x, P.y - 8, 0xffe2a0, 10, 40, 30);
}
function sxLure(m, dt) { // monstro comum perto da miragem vai até ela e não ataca
  const D = G.decoy; if (!D || m.def.boss || m.def.mini || m.def.static || (m.state !== 'chase' && m.state !== 'wind')) return false;
  if (Math.hypot(m.x - D.x, m.y - D.y) > 150) return false;
  if (m.state === 'wind') cancelWind(m);
  moveMob(m, D.x, D.y, mobSpd(m), dt, 10); return true;
}
function sxTick(dt) { // por quadro: miragem, Sentinela e cargas de esquiva do Tengu
  const D = G.decoy; if (D) { D.t -= dt; if (D.spr) D.spr.setAlpha(.25 + .3 * Math.max(0, D.t / 2)); if (D.t <= 0) { if (D.spr) D.spr.destroy(); G.decoy = null; } }
  if (!P || P.dead) return; const U = P.st.uq;
  if (U.sy_sentinela) { if ((P.stillT || 0) >= 1 && P.hp < P.st.hp) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .01 * dt); }
  if (U.sx_ten3 && !P.dodge2 && P.dodgeCd <= 0) { P.dodge2T = (P.dodge2T || 0) + dt; if (P.dodge2T >= (P.dodgeMax || 3.2)) { P.dodge2 = 1; P.dodge2T = 0; } }
}
function sxBasic() { // Tengu (5) ou Tempestade de Fogo: o próximo ataque solta um tornado
  const U = P.st.uq, cd = U.sx_ten5 ? 10 : U.sy_tempestade ? 12 : 0; if (!cd || G.time < (P.tenT || 0)) return;
  P.tenT = G.time + cd; const fire = !!U.sy_tempestade, atk = playerAtk(P.cls === 'mag' ? 'mag' : 'fis');
  const pr = shoot({ x: P.x, y: P.y - 6, a: P.face, speed: 95, range: 190, owner: 'p', fx: 'p_energy', scale: 1.6, tint: fire ? 0xff9a4a : 0xd8f0ff, mult: 0, dtype: P.cls === 'mag' ? 'mag' : 'fis', el: fire ? 'fogo' : null, pierce: 1, opts: Object.assign({ flat: atk * 1.2, noKnock: 1 }, fire ? { dot: { dps: atk * .2, t: 3, col: '#ff9a4a', fire: 1 } } : {}) });
  if (pr) { pr.trail = fire ? 0xff7a3a : 0xd8f0ff; pr.glow = 1; } floatText(P.x, P.y - 28, fire ? 'Tornado de fogo!' : 'Tornado!', fire ? '#ff9a4a' : '#d8f0ff', .9); sfx('dash', .5);
}

/* ---------- telas: Coleção (aba da Bolsa) e detalhe da peça ---------- */
function sxCardInfo(g) {
  const S = SETX[g.sx], n = (P.sxs || {})[g.sx] || 0;
  return `<div class="meta set">Conjunto ${esc(S.name)} (${n}/5 equipada${n === 1 ? '' : 's'}) · <b>2:</b> ${esc(S.t2)} · <b>3:</b> ${esc(S.t3)} · <b>5:</b> ${esc(S.t5)}</div><div class="meta">Qualquer classe. Os atributos acompanham o seu nível.</div>`;
}
function sxCollection() {
  const C = P.col || {}, syn = C._syn || {};
  let h = '<p class="note">Conjuntos de 5 peças (cabeça, corpo, pés, anel e amuleto) para qualquer classe; os atributos acompanham o seu nível. Use 2 ou mais peças de cada um de dois conjuntos para descobrir uma sinergia.</p><div class="cards">';
  for (const [id, S] of Object.entries(SETX)) {
    const got = C[id] || {}, n = SX_SLOTS.filter(s => got[s]).length, eq = (P.sxs || {})[id] || 0;
    h += `<div class="card"><div class="cb"><h4>${esc(S.name)} <span class="tag">${n}/5</span>${eq ? ` <span class="tag ok">${eq} em uso</span>` : ''}</h4><div class="meta">Nível ${S.lvl} · ${esc(S.src)}</div>`
      + `<div class="chips">${SX_SLOTS.map(s => got[s] ? `<span class="chip">${ic('eq:' + S.pieces[s][1])}${esc(S.pieces[s][0])}</span>` : '<span class="chip miss">???</span>').join('')}</div>`
      + `<div class="meta"><b>2 peças:</b> ${esc(S.t2)}</div><div class="meta"><b>3 peças:</b> ${esc(S.t3)}</div><div class="meta"><b>5 peças:</b> ${esc(S.t5)}</div></div></div>`;
  }
  h += '</div><h3>Sinergias</h3><div class="cards">';
  for (const Y of SYNERGY) h += `<div class="card"><div class="cb"><h4>${syn[Y.fx] ? esc(Y.name) : '???'}</h4><div class="meta">${syn[Y.fx] ? esc(Y.t) : `Dica: 2 peças de ${esc(SETX[Y.a].name)} + 2 de ${esc(SETX[Y.b].name)}.`}</div></div></div>`;
  return h + '</div>';
}
