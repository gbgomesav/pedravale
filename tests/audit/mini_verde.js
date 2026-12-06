const { start } = require('./lib');
(async () => {
  const g = await start('esp', {});
  await g.region('vila');
  const r = await g.ev(() => new Promise(res => {
    const id = 'c1_chegada'; if (!P.quests.active[id]) acceptQuest(id); const q = questDef(id), a = P.quests.active[id]; q.obj.forEach((o, i) => a.p[i] = o.n);
    const n = G.map.npcs.find(o => o.id === q.giver); P.x = n.x * 16 + 40; P.y = n.y * 16 + 30;
    let best = 0; const t0 = Date.now();
    const k = setInterval(() => { const c = document.getElementById('mini'), x = c.getContext('2d'), S = c.width, kk = S / 44; const X = Math.round((n.x - P.x / 16 + 22) * kk), Y = Math.round((n.y - P.y / 16 + 22) * kk); const d = x.getImageData(X, Y, 1, 1).data; if (d[1] > 200 && d[0] < 100) best = 1; if (Date.now() - t0 > 2000) { clearInterval(k); res({ verde: best, cor: Array.from(d) }); } }, 100);
  }));
  console.log(JSON.stringify(r)); await g.close();
})();
