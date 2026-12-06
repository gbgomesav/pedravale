// sessão de caça: classe, nível, região, segundos de jogo
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'mag', L = '1', reg = 'campina', secs = '90', diff = 'normal'] = process.argv.slice(2); const lvl = +L;
const ranksBy = {
  esp: l => l >= 8 ? { investida: 2, giro: 2, grito: 1, sismo: 1, ferro: 1, sangue: 1 } : l >= 4 ? { investida: 1, giro: 1, grito: 1, ferro: 1 } : { investida: 1 },
  mag: l => l >= 8 ? { fogo: 2, gelo: 1, raio: 2, meteoro: 1, mente: 1, foco: 1 } : l >= 4 ? { fogo: 1, gelo: 1, raio: 1, mente: 1 } : { fogo: 1 },
  arq: l => l >= 8 ? { multi: 2, rolar: 1, perfura: 2, chuva: 1, aguia: 1, leve: 1 } : l >= 4 ? { multi: 1, rolar: 1, perfura: 1, aguia: 1 } : { multi: 1 }
};
const skills = { esp: ['grito', 'sismo', 'giro', 'investida'], mag: ['meteoro', 'raio', 'fogo', 'gelo'], arq: ['chuva', 'perfura', 'multi'] }[cls];
const attrs = { esp: { FOR: .6, VIT: .4 }, mag: { INT: .7, ESP: .3 }, arq: { DES: .7, VIT: .3 } }[cls];
(async () => {
  const g = await start(cls, { diff });
  await g.ev(([lvl, R, A]) => { P.lvl = lvl; P.ranks = R; const f = 3 * (lvl - 1); let left = f; const ks = Object.keys(A); ks.forEach((k, i) => { const n = i === ks.length - 1 ? left : Math.round(f * A[k]); P.attrs[k] = n; left -= n; }); P.bag.pocao_vida = 6; P.bag.pocao_energia = 3; calcStats(); P.hp = P.st.hp; P.mp = P.st.mp; renderActions(); }, [lvl, ranksBy[cls](lvl), attrs]);
  await g.region(reg, 'way');
  await g.page.addScriptTag({ content: BOT });
  const st0 = await g.ev(() => ({ hp: P.st.hp, mp: P.st.mp, mpr: +P.st.mpr.toFixed(2), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), res: Math.round(P.st.res) }));
  await g.ev(sk => { BOT.start({ skills: sk, radius: 2500, focus: m => !m.def.boss }); BOT.zeroT = 0; BOT.zi = setInterval(() => { if (P.mp < 5) BOT.zeroT += .1; }, 100); }, skills);
  let shot = 0;
  const T = +secs;
  for (let i = 0; i < T * 3; i++) {
    await g.wait(500);
    const s = await g.ev(() => ({ t: G.time - BOT.stats.t0, map: G.map.id, dead: P.dead }));
    if ((i === 20 || i === 70) && shot < 2) { await g.shot(`sess_${cls}_${lvl}_${reg}_${i}`); shot++; }
    if (s.t > T || s.map !== reg) break;
  }
  const r = await g.ev(() => { clearInterval(BOT.zi); const s = BOT.stop(); return { dur: +(G.time - s.t0).toFixed(1), kills: s.kills, deaths: s.deaths + P.stats.deaths, dmgTaken: Math.round(s.dmgTaken), hpMinPct: Math.round(100 * s.hpMin / P.st.hp), pots: s.pots, casts: s.casts, noResTicks: s.noRes, lowResSec: +BOT.zeroT.toFixed(1), stuck: s.stuckT, dodges: s.dodges, mpLog: s.mpLog.filter((_, i) => i % 5 === 0), hpLog: s.hpLog.filter((_, i) => i % 5 === 0), lvlNow: P.lvl, errs: G.errReport().map(e => e.m) }; });
  console.log('RESULT', cls, lvl, reg, diff, JSON.stringify(st0), JSON.stringify(r));
  await g.close();
})();
