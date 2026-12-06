const { start } = require('./lib');
(async () => {
  const g = await start('esp');
  const r = await g.ev(() => {
    const out = [];
    for (const [L, rep] of [[3, 0], [5, 20], [8, 60], [12, 160], [16, 260], [20, 400], [25, 700]]) {
      P.lvl = L; P.rep = rep; calcStats(); let gold = 0, xp = 0, n = 0, boss = 0, mini = 0, st = 0; const N = 2000;
      for (let i = 0; i < N; i++) { const c = genContract(); gold += c.gold; xp += c.xp / xpNeed(L); st += c.stars; if (c.t === 'cboss') boss++; if (c.t === 'cmini') mini++; }
      out.push({ L, rep, maxStars: maxStars(), avgStars: +(st / N).toFixed(2), avgGold: Math.round(gold / N), avgLvlFrac: +(xp / N).toFixed(3), bossPct: Math.round(100 * boss / N), miniPct: Math.round(100 * mini / N) });
    }
    // custos de referência
    const ref = { potion: 20, weaponGold: WGOLD, upgradeTo10ExpT3: 7639, respecL20: 800, banquete: 400 };
    // total de XP até 30
    let tot = 0; const cum = {}; for (let l = 1; l < 30; l++) { tot += xpNeed(l); if ([5, 10, 15, 20, 25, 29].includes(l)) cum[l + 1] = tot; }
    let totOld = 0; for (let l = 1; l < 30; l++) totOld += xpNeedOld(l);
    return { out, ref, cumXpToLevel: cum, totalNew: tot, totalOld: totOld };
  });
  console.log(JSON.stringify(r, null, 1)); await g.close();
})();
