// Auditoria rodada 10 — dano por habilidade (rank 5, maestria 1 e 10), alvo único e grupo de 5; dano por recarga
const { start } = require('/home/user/pedravale/tests/audit/lib');
const fs = require('fs'), H = fs.readFileSync(__dirname + '/helpers.js', 'utf8');
async function run(cls, mast) {
  const g = await start(cls, {}); await g.region('campina'); await g.page.addScriptTag({ content: H });
  await g.ev(m => AU.setup(P.cls, m), mast);
  const r = await g.ev(async () => {
    const out = {}; const S = AU.sleep;
    const ids = TREES[P.cls].filter(n => !SK[n.id].passive).map(n => n.id);
    // isola passivas que distorcem (ex.: Olho de Caçador por distância): todos os alvos perto
    for (const id of ids) for (const grp of [1, 5]) {
      AU.clear(); for (const a of G.areas) a.g.destroy(); G.areas.length = 0; G.tele.length = 0; P.cds = {}; P.sbuff = {}; P.flag = null; P.dots = [];
      const ms = []; for (let i = 0; i < grp; i++) { const m = AU.mob('rato', 40 + (i % 3) * 10, (Math.floor(i / 3) - .5) * 12 * (grp > 1 ? 1 : 0)); m.res = 0; m.defv = 0; ms.push(m); }
      P.face = 0; const r0 = Math.random; Math.random = () => .5; // sem crítico, sem variação
      const k = AU.hook(); const t0 = performance.now(); AU.cast(id);
      if (id === 'bandeira' || id === 'grito' || id === 'furia') { // buffs: mede básicos por 4 s
        for (let i = 0; i < 12; i++) { P.cds.basic = 0; tryCast('basic'); await S(330); }
      } else await S(6000);
      k.off(); Math.random = r0;
      const tot = k.hits.reduce((s, h) => s + (h.d || 0), 0);
      out[id + (grp > 1 ? '_x5' : '')] = { dano: Math.round(tot), cd: SK[id].cd, custo: SK[id].cost, porCd: Math.round(tot / SK[id].cd), conj: CAST_T[id] || 0 };
      for (const m of ms) if (!m.dead) despawnMob(m);
    }
    out._atk = Math.round(P.st.atk); out._atkm = Math.round(P.st.atkm);
    out._erros = G.errReport().map(e => e.m);
    return out;
  });
  await g.close(); return r;
}
(async () => {
  for (const cls of ['esp', 'mag', 'arq']) for (const m of [1, 10]) {
    const r = await run(cls, m); console.log(`== ${cls} maestria ${m}  ATK ${r._atk} ATKM ${r._atkm} erros ${JSON.stringify(r._erros)}`);
    for (const [k, v] of Object.entries(r)) if (k[0] !== '_') console.log(k.padEnd(16), JSON.stringify(v));
  }
})().catch(e => { console.error(e); process.exit(1); });
