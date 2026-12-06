const { start } = require('./lib');
(async () => {
  const g = await start('mag');
  await g.region('campina', 'way');
  await g.ev(() => { P.lvl = 10; P.ranks = { fogo: 1, gelo: 1, raio: 1, meteoro: 1 }; calcStats(); P.mp = P.st.mp; for (const m of G.mobs) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } window.D = makeMob('golem', 20, P.x + 60, P.y); D.maxhp = D.hp = 1e7; D.state = 'idle'; D.atk = 0; });
  const r = {};
  // 1) andar durante a conjuração
  for (const id of ['fogo', 'gelo', 'meteoro', 'raio']) {
    await g.ev(id => { P.cds = {}; P.mp = P.st.mp; P.casting = null; tryCast(id); G.joy.x = 1; G.joy.y = 0; window.MP0 = P.mp; }, id);
    await g.wait(2200);
    r['move_' + id] = await g.ev(() => { G.joy.x = 0; const res = { stillCasting: !!P.casting, mpSpent: Math.round(MP0 - P.mp), cd: +(P.cds[Object.keys(P.cds)[0]] || 0).toFixed(2) }; return res; });
  }
  // 2) dano durante a conjuração: taxa de interrupção, mana gasta?
  r.interrupt = await g.ev(() => { let n = 0, inter = 0, spent = 0; for (let i = 0; i < 300; i++) { P.cds = {}; P.casting = null; P.mp = P.st.mp; P.hp = P.st.hp; P.inv = 0; tryCast('meteoro'); const mp = P.mp; hurtPlayer(D, .01, 'fis', { noDodge: 1 }); n++; if (!P.casting) inter++; spent += mp - P.mp; } P.casting = null; return { trials: n, interrupted: inter, rate: +(inter / n).toFixed(2), mpSpentOnInterrupt: spent }; });
  // 3) 4 golpes durante 1,5 s de meteoro: chance de completar
  r.meteoroUnder4Hits = await g.ev(() => { let ok = 0; for (let i = 0; i < 500; i++) { P.cds = {}; P.casting = null; P.mp = P.st.mp; P.inv = 0; tryCast('meteoro'); for (let k = 0; k < 4; k++) { P.hp = P.st.hp; P.inv = 0; hurtPlayer(D, .01, 'fis', { noDodge: 1 }); } if (P.casting) ok++; } P.casting = null; return +(ok / 500).toFixed(2); });
  // 4) básico durante conjuração e trocar de magia
  r.basicWhileCasting = await g.ev(() => { P.cds = {}; P.mp = P.st.mp; tryCast('meteoro'); const a = tryCast('basic'); const b = tryCast('fogo'); const res = { basic: a, otherSpell: b }; P.casting = null; return res; });
  // 5) trocar de mapa durante a conjuração
  await g.ev(() => { P.cds = {}; P.mp = P.st.mp; tryCast('meteoro'); });
  await g.region('vila', 'way'); await g.wait(1500);
  r.afterMapChange = await g.ev(() => ({ casting: P.casting ? P.casting.id : null, errs: G.errReport().map(e => e.m) }));
  console.log(JSON.stringify(r, null, 1)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
