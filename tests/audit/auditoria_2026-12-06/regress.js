// Regressão leve: save antigo (sem prof/mast, arma +9 com 3 bônus e +8 com 3 bônus), troca por todos os mapas, morte/renascer
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
(async () => {
  const g = await start('esp'); const R = {};
  R.oldSave = await g.ev(() => {
    const d = serialize(); delete d.prof; delete d.mast; const w = d.gear.find(o => GEAR[o.key].slot === 'arma'); w.plus = 8; w.perks = ['vamp', 'fogo', 'vel']; w.perkPending = 0;
    G.startGame(d); const W = P.gear.find(o => GEAR[o.key].slot === 'arma');
    const s8 = gearStats(W); const r = { prof: prof('lenhador'), mast: mastery('giro'), s8, tracker: !!document.getElementById('trBtn') };
    return r;
  }).catch(e => 'ERR ' + e.message);
  await g.wait(1500);
  R.maps = [];
  for (const reg of ['campina', 'bosque', 'mina', 'pantano', 'ruinas', 'vila']) { const t0 = Date.now(); await g.region(reg); R.maps.push(reg + ':' + (Date.now() - t0) + 'ms'); }
  await g.region('campina');
  R.death = await g.ev(async () => { const m = G.mobs.find(x => !x.dead && !x.def.boss); P.hp = 1; m.atk = 9999; m.x = P.x + 10; m.y = P.y; aggroMob(m); window.__pv.G.p = 0; hurtPlayer(m, 9999, 'fis'); const dead = P.dead; await new Promise(r => setTimeout(r, 5000)); return { dead, nowMap: G.map.id, alive: !P.dead, hp: P.hp + '/' + P.st.hp, mp: Math.round(P.mp) + '/' + P.st.mp }; }).catch(e => 'ERR ' + e.message);
  R.err = await g.ev(() => G.errReport().map(e => e.m)); R.logs = g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 10);
  console.log(JSON.stringify(R, null, 1)); require('fs').writeFileSync(OUT + 'regress.json', JSON.stringify(R, null, 1)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
