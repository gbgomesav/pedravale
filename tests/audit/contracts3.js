const { start } = require('./lib');
(async () => {
  const g = await start('esp');
  await g.region('campina', 'way');
  const out = await g.ev(() => {
    const r = {}; P.lvl = 6; P.rep = 400; calcStats();
    r.regsAtL6 = regionsForLevel();
    P.contracts = { offers: [], active: [], refresh: Date.now() + 9e5, done: 0 }; refreshContracts();
    let tries = 0, target = null;
    while (tries < 5000 && P.contracts.active.length < 3) {
      const C = P.contracts, b = C.offers.find(c => c.t === 'cboss' && (!target || c.target === target));
      if (b) { target = b.target; acceptContract(b.id); continue; }
      const a = C.offers[0]; acceptContract(a.id); C.active = C.active.filter(x => x.id !== a.id); tries++;
    }
    r.target = target; r.tries = tries; r.active = P.contracts.active.map(c => `${c.stars}★ ${c.label} xp${c.xp} g${c.gold} ${JSON.stringify(c.items)} set:${c.setPiece}`);
    let k = 0; P.daily.list = []; while (P.daily.list.length < 3 && k++ < 5000) { const c = genContract(2, 5); if (c.t === 'cboss' && c.target === target) P.daily.list.push(c); }
    r.dailies = P.daily.list.length;
    const b0 = { gold: P.gold, lvl: P.lvl, gear: P.gear.length };
    const m = makeMob(target, 6, P.x + 200, P.y); killMob(m);
    r.readyActive = P.contracts.active.filter(c => c.prog >= c.n).length; r.readyDaily = P.daily.list.filter(c => c.prog >= c.n).length;
    for (const c of [...P.contracts.active]) claimContract(c); for (const c of P.daily.list) claimContract(c, 1);
    r.fromOneKill = { gold: P.gold - b0.gold, lvl: `${b0.lvl}->${P.lvl}`, gearGained: P.gear.length - b0.gear };
    // double count de drop em missão de coleta
    P.quests.active.c1_espetinho = { p: [0, 0] }; let n = 0; const before = P.bag.carne_javali || 0;
    while ((P.bag.carne_javali || 0) === before && n++ < 200) { const j = makeMob('javali', 3, P.x + 100, P.y); killMob(j); }
    r.carneGot = (P.bag.carne_javali || 0) - before; r.questProgress = P.quests.active.c1_espetinho.p[0];
    return r;
  });
  console.log(JSON.stringify(out, null, 1));
  // timer do mini-chefe ao reentrar
  const t = [];
  for (let i = 0; i < 3; i++) { await g.region(i % 2 ? 'campina' : 'vila', 'way'); if (i % 2) t.push(await g.ev(() => +G.rareT.toFixed(0))); }
  await g.region('campina', 'way'); t.push(await g.ev(() => +G.rareT.toFixed(0)));
  console.log('rareT after reentry', t);
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
