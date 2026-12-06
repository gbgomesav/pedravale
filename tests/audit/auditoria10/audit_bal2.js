// Auditoria rodada 10 — habilidade-chave nova vs antigas, alvo real (DEF/RES reais), rank 5, maestria 1, média de 3 lançamentos
const { start } = require('/home/user/pedravale/tests/audit/lib');
const fs = require('fs'), H = fs.readFileSync(__dirname + '/helpers.js', 'utf8');
const SET = { esp: [['sismo', 'investida', 'giro'], 20], mag: [['fogo', 'gelo', 'raio', 'meteoro', 'inferno', 'prisao', 'tempestade'], 70], arq: [['multi', 'perfura', 'chuva', 'arcana', 'certeiro'], 90] };
(async () => {
  for (const cls of ['esp', 'mag', 'arq']) for (const alvo of ['necro', 'golem', 'croc']) {
    const g = await start(cls, {}); await g.region('ruinas'); await g.page.addScriptTag({ content: H });
    const r = await g.ev(async ([ids, dist, alvo]) => {
      AU.setup(P.cls, 1); P.lvl = 25; for (const k in P.attrs) P.attrs[k] = 0; calcStats(); const S = AU.sleep, out = {};
      for (const id of ids) { let tot = 0; for (let rep = 0; rep < 3; rep++) {
        AU.clear(); for (const a of G.areas) a.g.destroy(); G.areas.length = 0; G.tele.length = 0; P.cds = {}; P.flag = null;
        const m = makeMob(alvo, 25, P.x + dist, P.y); m.maxhp = m.hp = 1e7; m.spdMul = 1e-6; m.state = 'idle'; m.cd = 999; m.postureMax = 0; m.posture = 0; P.face = 0;
        const k = AU.hook(); AU.cast(id); await S(5200); k.off(); tot += k.hits.filter(h => h.m === m).reduce((s, h) => s + h.d, 0) + 0; } out[id] = { porLanc: Math.round(tot / 3), porSegRecarga: +(tot / 3 / SK[id].cd).toFixed(1), cd: SK[id].cd, custo: SK[id].cost }; }
      out._def = [Math.round(makeMob(alvo, 25, -999, -999).defv), Math.round(makeMob(alvo, 25, -999, -999).res)];
      return out;
    }, [SET[cls][0], SET[cls][1], alvo]);
    console.log(`== ${cls} vs ${alvo} (DEF/RES ${r._def})`); for (const [k, v] of Object.entries(r)) if (k[0] !== '_') console.log(k.padEnd(12), JSON.stringify(v));
    await g.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
