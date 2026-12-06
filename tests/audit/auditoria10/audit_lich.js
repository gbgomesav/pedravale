// Auditoria rodada 10 — Lich: proteção, reset, preso na volta, DOT durante "Imune"
const { start } = require('/home/user/pedravale/tests/audit/lib');
(async () => {
  for (const diff of [null, 'pesadelo']) {
  const g = await start('mag', { diff });
  await g.ev(() => { P.lvl = 25; calcStats(); });
  await g.region('ruinas');
  const R = {};
  const prep = async () => { await g.ev(() => { const b = G.boss; P.x = b.home.x + 60; P.y = b.home.y; P.st.hp = P.hp = 1e9; P.inv = 1e9; }); await g.gwait(.5); await g.ev(() => { G.boss.hp = G.boss.maxhp * .55; }); await g.gwait(.6); };
  await prep();
  R.fase2 = await g.ev(() => ({ invuln: G.boss.invuln, phyl: (G.boss.phyl || []).length, state: G.boss.state }));
  // C) reset no meio da fase 2: herói sai da arena
  await g.ev(() => { P.x = G.boss.home.x + 16 * 18; });
  await g.gwait(4);
  R.reset = await g.ev(() => { const b = G.boss; return { invuln: b.invuln, phase: b.phase, hp: Math.round(100 * b.hp / b.maxhp), state: b.state, phylVivos: G.mobs.filter(o => !o.dead && o.phylOf === b).length, minionsVivos: G.mobs.filter(o => !o.dead && o.minion && !o.phylOf).length }; });
  // A) filactérios destruídos enquanto ele volta
  await prep();
  await g.ev(() => { const b = G.boss; P.x = b.home.x + 16 * 18; });
  await g.gwait(.3);
  await g.ev(() => { for (const f of G.boss.phyl || []) killMob(f); });
  await g.gwait(.5);
  R.voltandoSemFilact = await g.ev(() => ({ state: G.boss.state, invuln: G.boss.invuln }));
  await g.gwait(4);
  // B) preso na volta
  await prep();
  await g.ev(() => { const b = G.boss; b.state = 'return'; b.spdMul = 1e-9; P.x = b.home.x + 16 * 18; b.x = b.home.x + 40; });
  await g.gwait(4.5);
  R.presoNaVolta = await g.ev(() => { const b = G.boss; b.spdMul = 1; return { state: b.state, emCasa: Math.round(Math.hypot(b.x - b.home.x, b.y - b.home.y)), invuln: b.invuln }; });
  // D) DOT durante Imune
  await prep();
  R.dot = await g.ev(async () => { const b = G.boss; const before = b.hp; b.dots.push({ dps: b.maxhp * .1, t: 3, col: '#ff9a4a' }); await new Promise(r => setTimeout(r, 1600)); return { invuln: b.invuln, perdeuPct: +(100 * (before - b.hp) / b.maxhp).toFixed(1) }; });
  // E) o DOT pode matar o Lich protegido?
  R.dotMata = await g.ev(async () => { const b = G.boss; b.hp = 50; b.dots.push({ dps: 1000, t: 3, col: '#ff9a4a' }); await new Promise(r => setTimeout(r, 1200)); return { invuln: b.invuln, morto: !!b.dead }; });
  R.erros = await g.ev(() => G.errReport().map(e => e.m));
  console.log(diff || 'normal', JSON.stringify(R));
  await g.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
