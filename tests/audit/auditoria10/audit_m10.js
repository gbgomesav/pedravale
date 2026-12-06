// Auditoria rodada 10 — Efeito de Mestre (maestria 10) das 3 classes: liga/desliga e mede
const { start } = require('/home/user/pedravale/tests/audit/lib');
const fs = require('fs'), H = fs.readFileSync(__dirname + '/helpers.js', 'utf8');
async function run(cls, mastL) {
  const g = await start(cls, {}); await g.region('campina'); await g.page.addScriptTag({ content: H });
  await g.ev(m => AU.setup(P.cls, m), mastL);
  const res = await g.ev(async (cls) => {
    const R = {}, S = AU.sleep;
    const T = async (name, fn) => { try { AU.clear(); P.cds = {}; P.sbuff = {}; P.flag = null; P.casting = null; P.dash = null; G.traps.forEach(t => t.spr && t.spr.destroy()); G.traps.length = 0; R[name] = await fn(); } catch (e) { R[name] = 'ERRO ' + e.message; } await S(100); };
    if (cls === 'esp') {
      await T('investida_stun', async () => { const m = AU.mob('rato', 40, 0); P.face = 0; AU.cast('investida'); await S(350); return +m.stun.toFixed(2); });
      await T('giro_puxa', async () => { const m = AU.mob('rato', 75, 0); const d0 = Math.hypot(m.x - P.x, m.y - P.y); const k = AU.hook(); AU.cast('giro'); k.off(); return { d0: Math.round(d0), d1: Math.round(Math.hypot(m.x - P.x, m.y - P.y)), acertou: k.hits.some(h => h.m === m && h.d > 0) }; });
      await T('grito_weak', async () => { const m = AU.mob('rato', 60, 0); AU.cast('grito'); return +(m.weakT || 0).toFixed(1); });
      await T('sismo_tremor', async () => { const m = AU.mob('lobo', 30, 0); P.face = 0; const r0 = Math.random; Math.random = () => .99; const k = AU.hook(); AU.cast('sismo'); await S(1600); Math.random = r0; k.off(); return k.hits.filter(h => h.sk === 'sismo').map(h => Math.round(h.d)); });
      await T('egide_explode', async () => { const m = AU.mob('rato', 30, 0); AU.cast('egide'); const k = AU.hook(); for (let i = 0; i < 6; i++) { P.inv = 0; P.hp = P.st.hp; P.st.dodge = 0; hurtPlayer(m, 3, 'fis'); } P.inv = 1e9; const a = P.egideAbs; await S(6500); k.off(); return { absorvido: Math.round(a), golpes: k.hits.map(h => (h.sk || 'reflexo') + ':' + Math.round(h.d)) }; });
      await T('furia_estende', async () => { AU.cast('furia'); const f0 = P.sbuff.furia; for (let i = 0; i < 8; i++) { const m = AU.mob('rato', 30, 0); killMob(m); } return { antes: +f0.toFixed(1), depois: +P.sbuff.furia.toFixed(1) }; });
      await T('bandeira_lenta', async () => { const m = AU.mob('lobo', 20, 0); m.spdMul = 1; AU.cast('bandeira'); await S(300); const v = mobSpd(m) / m.def.spd; return { velRel: +v.toFixed(2), atkBuff: +(playerAtk('fis') / P.st.atk).toFixed(2) }; });
    }
    if (cls === 'mag') {
      await T('fogo_explode', async () => { const a = AU.mob('gosma', 40, 0), b = AU.mob('rato', 52, 0); a.dots.push({ dps: 1, t: 3, src: 'fogo' }); const hb = b.hp; killMob(a); await S(300); return Math.round(hb - b.hp); });
      await T('gelo_congela', async () => { const ms = [0, 1, 2, 3, 4, 5].map(i => AU.mob('wisp', 50 + (i % 3) * 8, -8 + Math.floor(i / 3) * 16)); let fr = 0, so = 0; const s0 = window.soak; window.soak = (m, f) => { fr++; return s0(m, f); }; const k = AU.hook(); AU.cast('gelo'); for (let t = 0; t < 60; t++) { await S(100); } k.off(); window.soak = s0; const hits = k.hits.filter(h => h.sk === 'gelo'); return { acertos: hits.length, congelados: fr, soakedAgora: ms.filter(m => m.soaked > 0).length, danoPorAcerto: hits.slice(0, 60).map(h => Math.round(h.d)) }; });
      await T('raio_saltos', async () => { const ms = []; for (let i = 0; i < 9; i++) ms.push(AU.mob('rato', 30 + i * 18, (i % 2) * 10)); const k = AU.hook(); AU.cast('raio'); await S(700); k.off(); return k.hits.filter(h => h.sk === 'raio').length; });
      await T('raio_stun_encharcado', async () => { const m = AU.mob('golem', 40, 0); m.soaked = 4; AU.cast('raio'); await S(700); return +m.stun.toFixed(2); });
      await T('meteoro_chao', async () => { const m = AU.mob('rato', 50, 0); const a0 = G.areas.length; AU.cast('meteoro'); await S(2600); return G.areas.filter(a => a.skill === 'meteoro').length; });
      await T('inferno_puxa', async () => { const c = AU.mob('rato', 50, 0); const m = AU.mob('rato', 50, 40); m.hp = m.maxhp = 1e9; AU.cast('inferno'); await S(1600); const d0 = 40; await S(2500); return { centro: [Math.round(c.x - P.x), Math.round(c.y - P.y)], m: [Math.round(m.x - P.x), Math.round(m.y - P.y)] }; });
      await T('prisao_estilhaca', async () => { const a = AU.mob('rato', 40, 0), b = AU.mob('rato', 52, 6); const hb = b.hp; AU.cast('prisao'); await S(5000); return { danoVizinho: Math.round(hb - b.hp), soakedVizinho: +(b.soaked || 0).toFixed(1) }; });
      await T('tempestade_salta', async () => { const ms = []; for (let i = 0; i < 6; i++) ms.push(AU.mob('rato', 40 + i * 12, (i % 2) * 14)); const k = AU.hook(); AU.cast('tempestade'); await S(4500); k.off(); const h = k.hits.filter(x => x.sk === 'tempestade'); return { acertos: h.length, danoTotal: Math.round(h.reduce((s, x) => s + x.d, 0)) }; });
    }
    if (cls === 'arq') {
      await T('multi_atravessa', async () => { const a = AU.mob('rato', 30, 0), b = AU.mob('rato', 60, 0); P.face = 0; const k = AU.hook(); AU.cast('multi'); await S(900); k.off(); return { a: k.hits.filter(h => h.m === a).length, b: k.hits.filter(h => h.m === b).length }; });
      await T('rolar_fumaca', async () => { AU.cast('rolar'); const m = AU.mob('lobo', 0, 10); await S(200); return { lsF: m.lsF, lsT: +(m.lsT || 0).toFixed(2) }; });
      await T('perfura_cresce', async () => { const ms = [40, 70, 100, 130].map(x => AU.mob('rato', x, 0)); P.face = 0; const r0 = Math.random; Math.random = () => .99; const k = AU.hook(); AU.cast('perfura'); await S(1200); k.off(); Math.random = r0; return k.hits.filter(h => h.sk === 'perfura').map(h => Math.round(h.d)); });
      await T('chuva_stun', async () => { const m = AU.mob('lobo', 50, 0); const k = AU.hook(); AU.cast('chuva'); await S(4200); k.off(); return k.hits.filter(h => h.sk === 'chuva').map(h => h.stun); });
      await T('armadilha_2', async () => { AU.cast('armadilha'); return G.traps.length; });
      await T('arcana_explode', async () => { const m = AU.mob('rato', 60, 0), m2 = AU.mob('rato', 70 + 248, 4); const k = AU.hook(); P.face = 0; AU.cast('arcana'); await S(1800); k.off(); return k.hits.filter(h => h.sk === 'arcana').map(h => (h.m === m ? 'perto' : 'fim') + ':' + Math.round(h.d)); });
      await T('certeiro_recarga', async () => { const m = AU.mob('rato', 60, 0, { hp: 1 }); m.hp = 1; AU.cast('certeiro'); await S(2200); return { cd: +(P.cds.certeiro || 0).toFixed(2), base: +(SK.certeiro.cd * mCd('certeiro')).toFixed(2), morto: !!m.dead }; });
    }
    R.erros = G.errReport().map(e => e.m);
    return R;
  }, cls);
  await g.close(); return res;
}
(async () => {
  for (const cls of ['esp', 'mag', 'arq']) {
    const a = await run(cls, 10), b = await run(cls, 9);
    console.log('== ' + cls); for (const k of Object.keys(a)) console.log(k.padEnd(22), 'M10:', JSON.stringify(a[k]), '| M9:', JSON.stringify(b[k]));
  }
})().catch(e => { console.error(e); process.exit(1); });
