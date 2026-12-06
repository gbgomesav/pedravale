// três contratos 5★ do mesmo chefe + diárias: um abate completa todos? e mini-chefe ao reentrar no mapa
const { start } = require('./lib');
(async () => {
  const g = await start('esp');
  await g.region('bosque', 'way');
  const out = await g.ev(() => {
    const r = {}; P.lvl = 12; P.rep = 400; calcStats();
    P.contracts = { offers: [], active: [], refresh: Date.now() + 9e5, done: 0 }; refreshContracts();
    let tries = 0;
    while (tries < 5000 && P.contracts.active.length < 3) {
      const C = P.contracts, b = C.offers.find(c => c.t === 'cboss' && c.target === 'mae_aranha');
      if (b) { acceptContract(b.id); continue; }
      const a = C.offers[0]; acceptContract(a.id); C.active = C.active.filter(x => x.id !== a.id); tries++;
    }
    r.tries = tries; r.active = P.contracts.active.map(c => `${c.stars}★ ${c.label} xp${c.xp} g${c.gold} ${JSON.stringify(c.items)} set:${c.setPiece}`);
    // diárias: força 3 diárias de chefe para ver se também contam
    let k = 0; P.daily.list = []; while (P.daily.list.length < 3 && k++ < 5000) { const c = genContract(2, 5); if (c.t === 'cboss' && c.target === 'mae_aranha') P.daily.list.push(c); }
    const b0 = { gold: P.gold, lvl: P.lvl, xp: P.xp, gear: P.gear.length };
    const m = makeMob('mae_aranha', 12, P.x + 200, P.y); killMob(m);
    r.readyActive = P.contracts.active.filter(c => c.prog >= c.n).length; r.readyDaily = P.daily.list.filter(c => c.prog >= c.n).length;
    for (const c of [...P.contracts.active]) claimContract(c); for (const c of P.daily.list) claimContract(c, 1);
    r.fromOneKill = { gold: P.gold - b0.gold, lvl: `${b0.lvl}->${P.lvl}`, gearGained: P.gear.length - b0.gear, streak: P.daily.streak };
    return r;
  });
  console.log(JSON.stringify(out, null, 1));
  // mini-chefe: força o timer, mata, sai e volta, mede quando reaparece
  const mini = { spawnsAfterReenter: [] };
  for (let rep = 0; rep < 2; rep++) {
    await g.region('campina', 'way');
    const t0 = await g.ev(() => G.time);
    let seen = null;
    for (let i = 0; i < 200; i++) {
      await g.wait(1000);
      const s = await g.ev(() => { const m = G.mobs.find(o => !o.dead && o.def.mini); return { t: G.time, mini: !!m, rareT: +G.rareT.toFixed(0) }; });
      if (s.mini) { seen = +(s.t - t0).toFixed(0); break; }
    }
    const kill = await g.ev(() => { const m = G.mobs.find(o => !o.dead && o.def.mini); if (!m) return null; const ng = P.gear.length; const b = { ...P.bag }; killMob(m); return { maxhp: m.maxhp, gear: P.gear.slice(ng).map(x => GEAR[x.key].name + ' q' + x.q), bagDiff: Object.keys(P.bag).filter(k => (P.bag[k] || 0) !== (b[k] || 0)) }; });
    mini.spawnsAfterReenter.push({ seenAfterSec: seen, kill });
  }
  console.log(JSON.stringify(mini, null, 1));
  console.log('errs', JSON.stringify(await g.ev(() => G.errReport())));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
