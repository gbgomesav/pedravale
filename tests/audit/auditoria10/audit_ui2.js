// capturas limpas: árvore em 667×375 (sem avisos), Bestiário e barra do chefe
const { start } = require('/home/user/pedravale/tests/audit/lib');
const D = __dirname + '/shots/';
(async () => {
  const g = await start('esp', { vp: { width: 667, height: 375 }, touch: true });
  await g.ev(() => { P.lvl = 20; P.points = 12; for (const id of ['investida', 'ferro', 'sismo', 'giro', 'sangue', 'afiada', 'furia']) learnSkill(id); for (const n of TREES.esp) if (!SK[n.id].passive) P.mast[n.id] = { l: 10, x: 0 }; P.best = { rato: 12, javali: 3, gosma: 40 }; });
  await g.wait(5000);
  await g.ev(() => { document.querySelectorAll('#banner,#toast,.toast,#zoneT').forEach(e => e.style.display = 'none'); pTab.char = 'tree'; pTab.node = 'furia'; G.openPanel('char'); });
  for (const [n, y] of [['a', 0], ['b', 260], ['c', 520], ['d', 99999]]) { await g.ev(y => document.getElementById('pBody').scrollTop = y, y); await g.wait(150); await g.page.screenshot({ path: D + `arvore667_${n}.png` }); }
  await g.ev(() => { pTab.char = 'best'; G.openPanel('char'); }); await g.wait(300); await g.page.screenshot({ path: D + 'bestiario.png' });
  await g.ev(() => G.closeAll());
  await g.region('campina');
  await g.ev(() => { const b = G.boss; P.x = b.x - 80; P.y = b.y; P.inv = 1e9; b.state = 'chase'; });
  await g.wait(1500); await g.page.screenshot({ path: D + 'barra_chefe.png' });
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
