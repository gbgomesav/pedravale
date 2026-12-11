// luta contra o chefe da região (ou o mini-chefe) com o robô: todos os pontos gastos e equipamento comum (+0) do nível
// uso: node bossfight.js cls diff região nível boss|mini [poções=5] [equipar=1]
// env: PV_TANK=0|1|2 (Guerreiro; padrão 1), PV_ATTRS=INT,INT,VIT, PV_CAP=segundos de jogo (padrão 480), PV_SHOTS=1 (2 capturas)
// O robô ataca também os filactérios do Lich e os ajudantes perto do chefe (sapos, fragmentos), como um jogador.
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'esp', diff = 'normal', reg = 'campina', L = '6', what = 'boss', pots = '5', gear = '1'] = process.argv.slice(2);
const TANK = process.env.PV_TANK !== undefined ? +process.env.PV_TANK : (cls === 'esp' ? 1 : 0), CAP = +(process.env.PV_CAP || 480);
(async () => {
  const g = await start(cls, { diff: diff === 'normal' ? null : diff });
  if (process.env.PV_ATTRS) await g.ev(([c, a]) => { window.AUTO_ATTRS = { [c]: a.split(',') }; }, [cls, process.env.PV_ATTRS]);
  await g.page.addScriptTag({ content: BOT });
  await g.ev(([L, pots, gear]) => { for (let l = 1; l < L; l++) { P.lvl++; P.points++; P.free += 3; } AUTO.spend(); if (gear) AUTO.gearUp(); P.bag.pocao_vida = pots; P.hp = P.st.hp; P.mp = P.st.mp; }, [+L, +pots, gear !== '0']);
  await g.region(reg, 'way');
  const info = await g.ev(([what]) => {
    let tgt;
    if (what === 'boss') { const A = G.map.arena, ax = A.x * 16 + 8, ay = A.y * 16 + 8; for (const m of G.mobs) if (!m.def.boss && Math.hypot(m.x - ax, m.y - ay) < 400) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } P.x = ax - 110; P.y = ay; if (blocked(P.x, P.y, 5)) P.x = ax - 60; tgt = G.boss; }
    else { const MI = MINIS[G.map.id]; for (const m of G.mobs) if (Math.hypot(m.x - P.x, m.y - P.y) < 300) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } tgt = makeMob(MI.base, MI.lvl, P.x + 90, P.y, { mini: MI }); tgt.state = 'chase'; }
    window.TGT = tgt; G.scene.camX = P.x; G.scene.camY = P.y;
    return { name: tgt.def.name, lvl: tgt.lvl, hp: tgt.maxhp, atk: Math.round(tgt.atk), P: { lvl: P.lvl, hp: P.st.hp, atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), res: Math.round(P.st.res) } };
  }, [what]);
  console.log(cls, diff, reg, what, JSON.stringify(info));
  await g.ev(tank => {
    window.FR = { frag0: P.bag.fragmento_reliquia || 0, g0: P.gear.length }; window.DM = { out: 0, by: {}, stunS: 0, n: 0 };
    const oHit = hitMob; hitMob = function (m, mult, type, el, o = {}) { const d = oHit.apply(this, arguments); if (BOT.on && m === TGT) { DM.out += d || 0; const k = o.skill || 'outro'; DM.by[k] = (DM.by[k] || 0) + (d || 0); } return d; };
    setInterval(() => { if (!BOT.on || TGT.dead) return; DM.n++; if (TGT.stun > 0 || TGT.freeze > 0) DM.stunS++; }, 100); // fração da luta com o chefe atordoado ou congelado
    const near = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) < r;
    BOT.start({ radius: 500, tank, focus: m => m === TGT ? !(TGT.phyl && TGT.phyl.some(f => !f.dead)) : ((m.minion && near(m, TGT, 280)) || near(m, P, 45)) });
  }, TANK);
  let res, shots = 0; const rt0 = Date.now();
  for (let i = 0; ; i++) {
    await g.wait(500);
    const s = await g.ev(() => ({ t: +(G.time - BOT.stats.t0).toFixed(1), bhp: Math.round(TGT.hp), pct: Math.round(100 * TGT.hp / TGT.maxhp), dead: TGT.dead, ph: TGT.phase, deaths: BOT.stats.deaths, hp: Math.round(P.hp), map: G.map.id }));
    if (i % 40 === 0) console.log(JSON.stringify(s));
    if (process.env.PV_SHOTS && (i === 12 || i === 50) && shots < 2) { await g.shot(`${what}_${cls}_${diff}_${reg}_${i}`); shots++; }
    if (s.dead || s.deaths > 0 || s.map !== reg || s.t > CAP) { res = s; break; }
    if (Date.now() - rt0 > 1000 * 60 * 20) { console.log('real-time cap'); res = s; break; }
  }
  const st = await g.ev(() => { const s = BOT.stop(); return { dur: +(G.time - s.t0).toFixed(1), dmgTaken: Math.round(s.dmgTaken), hpMinPct: Math.round(100 * s.hpMin / P.st.hp), pots: s.pots, deaths: s.deaths, casts: s.casts, dpsBoss: Math.round(DM.out / Math.max(1, G.time - s.t0)), stunPct: Math.round(100 * DM.stunS / Math.max(1, DM.n)), bySk: Object.fromEntries(Object.entries(DM.by).map(([k, v]) => [k, Math.round(100 * v / (DM.out || 1))])), st: { hp: P.st.hp, def: Math.round(P.st.def), res: Math.round(P.st.res), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), crit: +P.st.crit.toFixed(2) }, gear: P.gear.slice(FR.g0).map(x => GEAR[x.key].name), frag: (P.bag.fragmento_reliquia || 0) - FR.frag0, err: s.err, errs: G.errReport().map(e => e.m) }; });
  console.log('RESULT', cls, diff, reg, what, 'L' + L, gear !== '0' ? 'gear' : '', JSON.stringify(res), JSON.stringify(st));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
