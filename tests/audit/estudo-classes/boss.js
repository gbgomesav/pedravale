// luta contra chefe ou mini-chefe com pontos gastos pelo AUTO; uso: node bossfight.js cls diff region lvl boss|mini [pots]
const { start } = require('../lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/../bot.js', 'utf8'), AUTO2 = fs.readFileSync(__dirname + '/auto2.js', 'utf8');
const [cls = 'esp', diff = 'normal', reg = 'campina', L = '6', what = 'boss', pots = '5', gear = ''] = process.argv.slice(2); // gear=1: equipa o melhor equipamento comum (q0, +0) permitido no nível
(async () => {
  const g = await start(cls, { diff: diff === 'normal' ? null : diff });
  await g.page.addScriptTag({ content: BOT });
  if (process.env.PV_ATTRS) await g.ev(a => { window.AUTO_ATTRS = Object.assign({}, AUTO.attrs, { [P.cls]: a.split(',') }); }, process.env.PV_ATTRS);
  await g.page.addScriptTag({ content: AUTO2 });
  if (process.env.PV_TANK) await g.ev(v => { window.TANK = v; }, +process.env.PV_TANK);
  if (gear) await g.ev(() => { window.GEARON = 1; });
  await g.ev(([L, pots]) => { for (let l = 1; l < L; l++) { P.lvl++; P.points++; P.free += 3; } AUTO.spend(); GEAR_UP(); if (0) { const best = {}; for (const [k, d] of Object.entries(GEAR)) if (d.lvl <= P.lvl && (!d.cls || d.cls === P.cls) && ['arma', 'cabeca', 'corpo', 'pes'].includes(d.slot) && (!best[d.slot] || GEAR[best[d.slot]].lvl < d.lvl)) best[d.slot] = k; for (const k of Object.values(best)) equip(giveGear(k, 0).uid); calcStats(); } P.bag.pocao_vida = pots; P.hp = P.st.hp; P.mp = P.st.mp; }, [+L, +pots]);
  await g.region(reg, 'way');
  const info = await g.ev(([what]) => {
    let tgt;
    if (what === 'boss') { const A = G.map.arena, ax = A.x * 16 + 8, ay = A.y * 16 + 8; for (const m of G.mobs) if (!m.def.boss && Math.hypot(m.x - ax, m.y - ay) < 400) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } P.x = ax - 110; P.y = ay; if (blocked(P.x, P.y, 5)) P.x = ax - 60; tgt = G.boss; }
    else { const MI = MINIS[G.map.id]; for (const m of G.mobs) if (Math.hypot(m.x - P.x, m.y - P.y) < 300) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } tgt = makeMob(MI.base, MI.lvl, P.x + 90, P.y, { mini: MI }); tgt.state = 'chase'; }
    window.TGT = tgt; G.scene.camX = P.x; G.scene.camY = P.y;
    return { name: tgt.def.name, lvl: tgt.lvl, hp: tgt.maxhp, atk: Math.round(tgt.atk), P: { lvl: P.lvl, hp: P.st.hp, atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), res: Math.round(P.st.res) } };
  }, [what]);
  console.log(cls, diff, reg, what, JSON.stringify(info));
  await g.ev(() => { window.FR = { uniq: [], frag0: P.bag.fragmento_reliquia || 0, g0: P.gear.length }; window.DM = { out: 0, by: {} }; const oHit = hitMob; hitMob = function (m, mult, type, el, o = {}) { const d = oHit.apply(this, arguments); if (BOT.on && m === TGT) { DM.out += d || 0; const k = o.skill || 'outro'; DM.by[k] = (DM.by[k] || 0) + (d || 0); } return d; }; BOT.start({ radius: 500, focus: m => m === TGT ? !(TGT.phyl && TGT.phyl.some(f => !f.dead)) : ((m.minion && Math.hypot(m.x - TGT.x, m.y - TGT.y) < 280) || Math.hypot(m.x - P.x, m.y - P.y) < 45) }); });
  let res, shots = 0;
  for (let i = 0; i < 600; i++) {
    await g.wait(500);
    const s = await g.ev(() => ({ t: +(G.time - BOT.stats.t0).toFixed(1), bhp: Math.round(TGT.hp), pct: Math.round(100 * TGT.hp / TGT.maxhp), dead: TGT.dead, ph: TGT.phase, deaths: BOT.stats.deaths, hp: Math.round(P.hp), map: G.map.id }));
    if (i % 20 === 0) console.log(JSON.stringify(s));
    if (0) { await g.shot(`${what}_${cls}_${diff}_${reg}_${i}`); shots++; }
    if (s.dead || s.deaths > 0 || s.map !== reg || s.t > 300) { res = s; break; }
  }
  const st = await g.ev(() => { const s = BOT.stop(); return { dur: +(G.time - s.t0).toFixed(1), dmgTaken: Math.round(s.dmgTaken), hpMinPct: Math.round(100 * s.hpMin / P.st.hp), pots: s.pots, deaths: s.deaths, casts: s.casts, dpsBoss: Math.round(DM.out / Math.max(1, G.time - s.t0)), bySk: Object.fromEntries(Object.entries(DM.by).map(([k, v]) => [k, Math.round(100 * v / (DM.out || 1))])), st: { hp: P.st.hp, def: Math.round(P.st.def), res: Math.round(P.st.res), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), crit: +P.st.crit.toFixed(2) }, gear: P.gear.slice(FR.g0).map(x => GEAR[x.key].name), frag: (P.bag.fragmento_reliquia || 0) - FR.frag0, err: s.err, errs: G.errReport().map(e => e.m) }; });
  console.log('RESULT', cls, diff, reg, what, 'L' + L, gear ? 'gear' : '', JSON.stringify(res), JSON.stringify(st));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
