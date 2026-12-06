const { start } = require('./lib');
(async () => {
  const g = await start('mag', {});
  await g.ev(() => { const P = window.__pv.P; P.lvl = 25; calcStats(); P.hp = P.st.hp = 1e9; });
  await g.region('ruinas');
  const r0 = await g.ev(() => { const b = G.boss; const P = window.__pv.P; P.x = b.x + 60; P.y = b.y; P.st.hp = P.hp = 1e9; return { boss: !!b, hp: b.hp, max: b.maxhp, x: b.x, y: b.y }; });
  await g.gwait(1);
  await g.ev(() => { const b = G.boss; b.hp = b.maxhp * .6; });
  await g.gwait(1);
  const r1 = await g.ev(() => { const b = G.boss; return { invuln: b.invuln, phase: b.phase, state: b.state, phyl: (b.phyl || []).map(f => ({ x: Math.round(f.x), y: Math.round(f.y), dead: f.dead, hp: f.hp, state: f.state, inMobs: G.mobs.includes(f), vis: f.sprite.visible, act: f.sprite.active, blocked: blocked(f.x, f.y, 4) })) }; });
  await g.shot('lich_fase2');
  // destrói os filactérios
  await g.ev(() => { for (const f of G.boss.phyl) window.__pv.hitMob(f, 9999, 'mag'); });
  await g.gwait(1);
  const r2 = await g.ev(() => { const b = G.boss; return { invuln: b.invuln, phylDone: b.phylDone, dead: b.phyl.map(f => f.dead) }; });
  console.log(JSON.stringify({ r0, r1, r2, erros: g.logs.filter(l => !l.includes('GL Driver')) }));
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
