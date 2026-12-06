// luta com o Rei Gosma (campina) com cada classe no nível 6, robô com esquiva e poções
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const cls = process.argv[2] || 'esp', lvl = +(process.argv[3] || 6), diff = process.argv[4] || 'normal', dodge = process.argv[5] !== 'nododge';
const SET = {
  esp: { ranks: { investida: 2, giro: 2, grito: 1, ferro: 1 }, attrs: { FOR: 3 * (lvl - 1) - Math.floor((lvl - 1) * 1.4), VIT: Math.floor((lvl - 1) * 1.4) }, skills: ['grito', 'giro', 'investida', 'sismo'] },
  mag: { ranks: { fogo: 2, gelo: 1, raio: 2, mente: 1 }, attrs: { INT: 2 * (lvl - 1), ESP: (lvl - 1) }, skills: ['raio', 'fogo', 'gelo', 'meteoro'] },
  arq: { ranks: { multi: 2, rolar: 1, perfura: 2, aguia: 1 }, attrs: { DES: 2 * (lvl - 1), VIT: (lvl - 1) }, skills: ['perfura', 'multi', 'chuva'] }
}[cls];
(async () => {
  const g = await start(cls, { diff });
  await g.ev(([lvl, S]) => { P.lvl = lvl; P.ranks = S.ranks; for (const k in S.attrs) P.attrs[k] = S.attrs[k]; P.bag.pocao_vida = 5; P.bag.pocao_energia = 3; calcStats(); P.hp = P.st.hp; P.mp = P.st.mp; renderActions(); }, [lvl, SET]);
  await g.region('campina', 'way');
  await g.page.addScriptTag({ content: BOT });
  // teleporta para perto da arena e mata os monstros comuns perto dela para isolar o chefe
  const info = await g.ev(() => { const A = G.map.arena, ax = A.x * 16 + 8, ay = A.y * 16 + 8; for (const m of G.mobs) if (!m.def.boss && Math.hypot(m.x - ax, m.y - ay) < 400) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } P.x = ax - 120; P.y = ay; if (blocked(P.x, P.y, 5)) { P.x = ax - 60; } G.scene.camX = P.x; G.scene.camY = P.y; return { ax, ay, boss: G.boss && G.boss.maxhp, st: { hp: P.st.hp, mp: P.st.mp, atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def) } }; });
  console.log(cls, 'lvl', lvl, diff, JSON.stringify(info));
  await g.ev(([sk, dodge]) => BOT.start({ skills: sk, radius: 400, dodge, avoid: dodge, focus: m => m.def.boss || Math.hypot(m.x - P.x, m.y - P.y) < 40 }), [SET.skills, dodge]);
  const t0 = Date.now(); let shots = 0;
  let res;
  for (let i = 0; i < 400; i++) {
    await g.wait(500);
    const s = await g.ev(() => ({ t: G.time - BOT.stats.t0, bhp: G.boss ? Math.round(G.boss.hp) : -1, bdead: !G.boss || G.boss.dead, ph: G.boss && G.boss.phase, dead: P.dead, deaths: BOT.stats.deaths, hp: Math.round(P.hp), mp: Math.round(P.mp), map: G.map.id, mobs: G.mobs.filter(m => !m.dead).length }));
    if (i % 4 === 0) console.log(JSON.stringify(s));
    if ((i === 10 || i === 30 || i === 60) && shots < 3) { await g.shot(`boss_${cls}_${lvl}_${diff}_${i}`); shots++; }
    if (s.bdead || s.deaths > 0 || s.map !== 'campina' || s.t > 240) { res = s; break; }
  }
  const st = await g.ev(() => { const s = BOT.stop(); return Object.assign({}, s, { mpLog: s.mpLog.filter((_, i) => i % 5 === 0), hpLog: s.hpLog.filter((_, i) => i % 5 === 0), dur: +(G.time - s.t0).toFixed(1), errs: G.errReport() }); });
  console.log('RESULT', cls, lvl, diff, JSON.stringify(res), JSON.stringify(st));
  console.log(g.logs.filter(l => !l.includes('GL Driver')).slice(0, 10));
  await g.close();
})();
