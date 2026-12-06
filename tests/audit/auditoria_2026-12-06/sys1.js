// Auditoria: números dos sistemas novos (regen, aprimoramento, perks, passivas, monstros sem limite)
// uso: node sys1.js   (servidor em PV_PORT ou 8790)
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
(async () => {
  const R = {};
  // ---------- MAGO ----------
  let g = await start('mag');
  R.mag_mpr = await g.ev(() => { const o = {}; for (const I of [9, 10, 20, 40, 125]) { const s = P.attr.INT; P.attr.INT = I; calcStats(); o['INT' + attrTotal().INT] = +P.st.mpr.toFixed(3); P.attr.INT = s; } calcStats(); return o; }).catch(e => 'ERR ' + e.message);
  R.mag_attr = await g.ev(() => ({ attr: P.attr, tot: attrTotal(), mpr: P.st.mpr, mp: P.st.mp }));
  // regen medida: vila e campina, fora de combate, 10 s de jogo
  for (const reg of ['vila', 'campina']) {
    if (reg !== 'vila') await g.region(reg);
    await g.ev(() => { P.mp = 0; P.combatT = 99; for (const m of G.mobs) { m.state = 'idle'; } });
    const t0 = await g.ev(() => ({ t: G.time, mp: P.mp }));
    await g.gwait(10);
    const t1 = await g.ev(() => ({ t: G.time, mp: P.mp, out: P.combatT }));
    R['mag_regen_' + reg] = { perSec: +((t1.mp - t0.mp) / (t1.t - t0.t)).toFixed(3), dt: +(t1.t - t0.t).toFixed(1) };
  }
  // painel Herói: texto da regeneração e passiva
  R.mag_panel = await g.ev(() => { G.openPanel('char'); const t = document.getElementById('pBody').innerText; G.closeAll(); return (t.match(/Regenera[^\n]*\n?[^\n]*/) || [''])[0] + ' | ' + (t.match(/Passiva de classe[^\n]*/) || [''])[0]; });
  // ---------- aprimoramento: Monte Carlo ----------
  R.up = await g.ev(() => {
    const out = { chance: [], gold: [], measured: [], dropAfterFail: [] };
    const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); out.weapon = GEAR[w.key].name + ' tier ' + GEAR[w.key].tier + ' st ' + JSON.stringify(w.st);
    const mat = GEAR[w.key].mat || 'lingote_cobre';
    for (let n = 0; n < 10; n++) {
      w.plus = n; w.perks = []; w.perkPending = 0; const u = upgradeCost(w); out.chance.push(+(u.chance * 100).toFixed(1)); out.gold.push(u.gold);
      let ok = 0, drop = 0, same = 0; const N = 1500;
      for (let i = 0; i < N; i++) { w.plus = n; w.perkPending = 0; w.perks = [1, 2, 3].slice(0, Math.floor(n / 3)).map(() => 'vamp'); P.gold = 1e7; P.bag[mat] = 999; upgrade(w.uid); if (w.plus === n + 1) ok++; else if (w.plus === n - 1) drop++; else if (w.plus === n) same++; }
      out.measured.push(+(ok / N * 100).toFixed(1)); out.dropAfterFail.push(`${drop}/${N - ok}`);
    }
    // ATKM do cajado: 0, +5, +10
    const base = P.st.atkm; const at = {}; for (const p of [0, 1, 5, 10]) { w.plus = p; w.perks = []; w.perkPending = 0; calcStats(); at['+' + p] = +(P.st.atkm).toFixed(1); }
    out.atkm = at; out.gs10 = (w.plus = 10, gearStats(w)); w.plus = 0; calcStats();
    return out;
  }).catch(e => 'ERR ' + e.message);
  // custo médio em ouro até +10 (simulado com a regra real, sem pedra, Ferreiro nível 1)
  R.upAvgGold = await g.ev(() => {
    const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); const mat = GEAR[w.key].mat || 'lingote_cobre'; let tot = 0, tries = 0; const RUNS = 300;
    for (let r = 0; r < RUNS; r++) { w.plus = 0; w.perks = []; w.perkPending = 0; let guard = 0; while (w.plus < 10 && guard++ < 5000) { if (w.perkPending) { w.perks.push('vamp'); w.perkPending = 0; } P.gold = 1e7; P.bag[mat] = 999; const g0 = P.gold; upgrade(w.uid); tot += g0 - P.gold; tries++; } }
    w.plus = 0; w.perks = []; w.perkPending = 0; calcStats(); P.gold = 0; return { avgGold: Math.round(tot / RUNS), avgTries: Math.round(tries / RUNS) };
  }).catch(e => 'ERR ' + e.message);
  // perks: item +9 com 3 bônus cai para +8 e volta
  R.perks = await g.ev(() => {
    const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); const mat = GEAR[w.key].mat || 'lingote_cobre';
    w.plus = 9; w.perks = ['vamp', 'fogo', Object.keys(PERKS)[2]]; w.perkPending = 0;
    const s9 = gearStats(w); w.plus = 8; const s8 = gearStats(w);
    // tentar subir de +8 -> +9 até conseguir
    let n = 0; while (w.plus < 9 && n++ < 500) { P.gold = 1e7; P.bag[mat] = 999; upgrade(w.uid); if (w.perkPending) break; }
    const r = { s9, s8, after: w.plus, pending: w.perkPending, perks: w.perks.slice() }; w.plus = 0; w.perks = []; w.perkPending = 0; calcStats(); return r;
  }).catch(e => 'ERR ' + e.message);
  // pedra de proteção em +1 e em +8
  R.pedra = await g.ev(() => {
    const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); const mat = GEAR[w.key].mat || 'lingote_cobre'; const o = {};
    for (const n of [0, 7]) { let ok = 0, used = 0; for (let i = 0; i < 200; i++) { w.plus = n; w.perks = n >= 6 ? ['vamp', 'fogo'] : []; w.perkPending = 0; P.bag.pedra_protecao = 5; P.gold = 1e7; P.bag[mat] = 999; upgrade(w.uid, true); used += 5 - P.bag.pedra_protecao; if (w.plus === n + 1) ok++; } o['+' + n] = { ok, used }; }
    w.plus = 0; w.perks = []; calcStats(); return o;
  }).catch(e => 'ERR ' + e.message);
  // Ferreiro 20: chance
  R.forja20 = await g.ev(() => { const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); P.prof.forja = { l: 20, x: 0 }; const o = []; for (let n = 0; n < 10; n++) { w.plus = n; o.push(+(upgradeCost(w).chance * 100).toFixed(1)); } w.plus = 0; P.prof.forja = { l: 1, x: 0 }; return o; });
  // ---------- Nevasca ----------
  R.nevasca = await g.ev(async () => {
    P.ranks.gelo = 1; P.mp = P.st.mp; P.cds = {};
    const ms = []; for (let i = 0; i < 3; i++) { const m = makeMob('javali', 1, P.x + 60 + i * 12, P.y + (i - 1) * 14); m.maxhp = m.hp = 1e6; m.atk = 0; m.def = Object.assign({}, m.def, { spd: m.def.spd }); ms.push(m); }
    const hits = ms.map(() => 0); const oH = hitMob; window.__hits = []; hitMob = function (m, mult, type, el, o = {}) { if (o.skill === 'gelo') { const i = ms.indexOf(m); if (i >= 0) hits[i]++; window.__hits.push([+(G.time).toFixed(2), +mult.toFixed(3), o.slow]); } return oH.apply(this, arguments); };
    const t0 = G.time; const ok = CAST.gelo(1); const A = G.areas[G.areas.length - 1];
    const info = { ok, r: A && A.r, life: A && A.life, tick: A && A.tick, mult: A && A.mult, mslow: A && A.mslow };
    await new Promise(r => setTimeout(r, 6500));
    hitMob = oH; info.hits = hits; info.span = window.__hits.length ? +(window.__hits[window.__hits.length - 1][0] - window.__hits[0][0]).toFixed(2) : 0; info.slowNow = ms.map(m => +m.slow.toFixed(2));
    info.spdSlowFactor = +(mobSpd(Object.assign({}, ms[0], { slow: 1 })) / mobSpd(Object.assign({}, ms[0], { slow: 0 }))).toFixed(2);
    for (const m of ms) { m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); } G.mobs = G.mobs.filter(m => !ms.includes(m));
    return info;
  }).catch(e => 'ERR ' + e.message);
  R.mag_err = await g.ev(() => G.errReport().map(e => e.m)); R.mag_logs = g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 10);
  await g.close();

  // ---------- GUERREIRO ----------
  g = await start('esp');
  await g.region('campina');
  R.esp_regen = await g.ev(async () => {
    P.hp = P.st.hp * .3; const h0 = P.hp, t0 = G.time; for (let i = 0; i < 20; i++) { P.combatT = 0; await new Promise(r => setTimeout(r, 250)); }
    return { hpMax: P.st.hp, perSec: +((P.hp - h0) / (G.time - t0)).toFixed(3), expected: +(P.st.hp * .004).toFixed(3), mpr: P.st.mpr };
  });
  // monstro sem limite: puxar um lobo 25 tiles
  R.leash = await g.ev(async () => {
    for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); }
    G.mobs = G.mobs.filter(m => !m.dead);
    P.inv = 9999; const x0 = P.x, y0 = P.y;
    const m = makeMob('lobo', 3, P.x + 40, P.y); m.atk = 0; m.hp = Math.round(m.maxhp * .5); aggroMob(m);
    const log = []; const hp0 = m.hp; const home0 = { ...m.home };
    // herói "foge" teleportando 1 tile por vez em linha reta, em espaço livre se possível (ignora colisão)
    for (let i = 0; i < 60; i++) { P.x += 8; P.inv = 9999; P.hp = P.st.hp; await new Promise(r => setTimeout(r, 120)); if (i % 10 === 0) log.push([Math.round(m.dp / 16), m.state, Math.round(m.hp)]); }
    const mid = { dpTiles: +(m.dp / 16).toFixed(1), state: m.state, hp: m.hp, hp0, distFromSpawnTiles: +(Math.hypot(m.x - home0.x, m.y - home0.y) / 16).toFixed(1) };
    // agora foge de vez (teleporte 30 tiles)
    P.x += 30 * 16; await new Promise(r => setTimeout(r, 2500));
    const after = { dpTiles: +(m.dp / 16).toFixed(1), state: m.state, hp: m.hp, homeMoved: Math.round(Math.hypot(m.home.x - home0.x, m.home.y - home0.y) / 16) };
    await new Promise(r => setTimeout(r, 5000)); after.hpAfter5s = m.hp;
    P.x = x0; P.y = y0; P.inv = 0;
    return { log, mid, after };
  }).catch(e => 'ERR ' + e.message);
  R.esp_err = await g.ev(() => G.errReport().map(e => e.m)); R.esp_logs = g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 10);
  await g.close();

  // ---------- ARQUEIRO ----------
  g = await start('arq');
  await g.region('campina');
  R.arq_passive = await g.ev(() => {
    for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); } G.mobs = G.mobs.filter(m => !m.dead);
    const m = makeMob('javali', 1, P.x + 40, P.y); m.maxhp = m.hp = 1e9; m.atk = 0; const avg = dp => { let s = 0; for (let i = 0; i < 2000; i++) { m.dp = dp; m.kx = m.ky = 0; s += hitMob(m, 1, 'fis', null, { noCrit: 1, noKnock: 1 }); } return s / 2000; };
    const near = avg(50), at96 = avg(96), far = avg(97), far2 = avg(200); m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); G.mobs = G.mobs.filter(x => x !== m);
    return { near: +near.toFixed(2), at96: +at96.toFixed(2), far97: +far.toFixed(2), far200: +far2.toFixed(2), ratio: +(far2 / near).toFixed(3), mpr: P.st.mpr };
  }).catch(e => 'ERR ' + e.message);
  R.arq_err = await g.ev(() => G.errReport().map(e => e.m)); R.arq_logs = g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 10);
  await g.close();
  require('fs').writeFileSync(OUT + 'sys1.json', JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error('FAIL', e); process.exit(1); });
