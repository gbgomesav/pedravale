// ficha teórica por classe e nível (builds do AUTO2, equipamento comum do nível)
const { start } = require('../lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/../bot.js', 'utf8'), AUTO2 = fs.readFileSync(__dirname + '/auto2.js', 'utf8');
(async () => {
  for (const cls of ['esp', 'mag', 'arq']) {
    const g = await start(cls, {});
    await g.page.addScriptTag({ content: BOT });
    if (process.env.PV_ATTRS && cls === 'mag') await g.ev(a => { window.AUTO_ATTRS = Object.assign({}, AUTO.attrs, { mag: a.split(',') }); }, process.env.PV_ATTRS);
    await g.page.addScriptTag({ content: AUTO2 });
    const rows = await g.ev(() => {
      const out = [];
      for (const L of [1, 5, 10, 15, 20, 25, 30]) {
        while (P.lvl < L) { P.lvl++; P.points++; P.free += 3; }
        AUTO.spend(); GEAR_UP(); const s = P.st, b = CLASSES[P.cls].basic;
        const atk = b.dmg === 'mag' ? s.atkm : s.atk, cd = b.cd / s.aspd, critF = 1 + Math.min(1, s.crit) * (s.critDmg - 1);
        const far = P.cls === 'arq' ? 1.1 : 1;
        const basicDps = atk * b.mult / cd * critF * far;
        const physEhp = s.hp * (100 + s.def) / 100 / (P.cls === 'esp' ? .85 : 1) * (P.cls === 'mag' ? 1.25 : 1) / (1 - s.dodge);
        const magEhp = s.hp * (100 + s.res) / 100 / (P.cls === 'esp' ? .85 : 1) * (P.cls === 'mag' ? 1.25 : 1) / (1 - s.dodge);
        out.push({ L, hp: s.hp, def: Math.round(s.def), res: Math.round(s.res), atk: Math.round(atk), crit: +s.crit.toFixed(2), aspd: +s.aspd.toFixed(2), dodge: +s.dodge.toFixed(3), basicDps: Math.round(basicDps), ehpF: Math.round(physEhp), ehpM: Math.round(magEhp), mp: s.mp, mpr: +s.mpr.toFixed(2), A: s.A });
      }
      return out;
    });
    for (const r of rows) console.log(cls, JSON.stringify(r));
    await g.close();
  }
})().catch(e => { console.error('FAIL', e); process.exit(1); });
