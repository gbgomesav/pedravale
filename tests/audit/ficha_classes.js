// ficha teórica das 3 classes por nível (pontos gastos pelo robô, equipamento comum +0 do nível)
// uso: node ficha_classes.js   (PWA servido em 8790 ou PV_PORT). "basicDps" = dano por segundo do ataque básico, antes da defesa do monstro.
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
(async () => {
  for (const cls of ['esp', 'mag', 'arq']) {
    const g = await start(cls, {});
    await g.page.addScriptTag({ content: BOT });
    const rows = await g.ev(() => {
      const out = [];
      for (const L of [1, 5, 10, 15, 20, 25, 30]) {
        while (P.lvl < L) { P.lvl++; P.points++; P.free += 3; }
        AUTO.spend(); AUTO.gearUp(); const s = P.st, b = CLASSES[P.cls].basic;
        const atk = b.dmg === 'mag' ? s.atkm : s.atk, cd = b.cd / s.aspd, critF = 1 + Math.min(1, s.crit) * (s.critDmg - 1), far = P.cls === 'arq' ? 1.1 : 1;
        out.push({ L, hp: s.hp, def: Math.round(s.def), res: Math.round(s.res), atk: Math.round(atk), crit: +s.crit.toFixed(2), aspd: +s.aspd.toFixed(2), dodge: +s.dodge.toFixed(3), basicDps: Math.round(atk * b.mult / cd * critF * far), mp: s.mp, mpr: +s.mpr.toFixed(2), A: Object.fromEntries(Object.entries(s.A).map(([k, v]) => [k, Math.round(v)])) });
      }
      return out;
    });
    for (const r of rows) console.log(cls, JSON.stringify(r));
    await g.close();
  }
})().catch(e => { console.error('FAIL', e); process.exit(1); });
