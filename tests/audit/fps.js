const { start } = require('./lib');
(async () => { const g = await start('esp'); await g.region('campina'); const t0 = await g.ev(() => G.time); const r0 = Date.now(); await g.wait(10000); const t1 = await g.ev(() => G.time); console.log('fps', await g.fps(), 'gameRate', ((t1 - t0) / ((Date.now() - r0) / 1000)).toFixed(2)); await g.close(); })();
