// Flecha Arcana M10: explosão no fim do caminho
const { start } = require('/home/user/pedravale/tests/audit/lib');
const fs = require('fs'), H = fs.readFileSync(__dirname + '/helpers.js', 'utf8');
(async () => { for (const L of [10, 9]) {
  const g = await start('arq', {}); await g.region('campina'); await g.page.addScriptTag({ content: H });
  const r = await g.ev(async L => { AU.setup('arq', L); AU.clear(); const a = AU.mob('rato', 60, 0), b = AU.mob('rato', 60 + 205, 22); let end = null; const s0 = window.shoot; window.shoot = o => { const pr = s0(o); const oe = pr.onEnd; if (oe) pr.onEnd = p => { end = [Math.round(p.x - P.x), Math.round(p.y - P.y)]; oe(p); }; return pr; }; const k = AU.hook(); P.face = 0; AU.cast('arcana'); await AU.sleep(1800); k.off(); window.shoot = s0; return { fim: end, hits: k.hits.filter(h => h.sk === 'arcana').map(h => (h.m === a ? 'a' : 'b') + ':' + Math.round(h.d)) }; }, L);
  console.log('M' + L, JSON.stringify(r)); await g.close(); } })();
