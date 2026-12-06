// Auditoria: economia do aprimoramento (Ferreiro fixo), ouro de contratos, velocidade de coleta por nível de profissão,
// nível de Ferreiro por tentativas, ícones que não existem no atlas
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
(async () => {
  const R = {};
  const g = await start('mag');
  await g.ev(() => { G.save = () => {}; G.toast = () => {}; window.sfx = () => {}; });
  R.upEcon = await g.ev(() => {
    const out = {};
    const mk = key => { const it = giveGear(key, 0); return it; };
    const weapons = Object.keys(GEAR).filter(k => GEAR[k].slot === 'arma' && GEAR[k].cls === 'mag' && !GEAR[k].unique).sort((a, b) => GEAR[a].tier - GEAR[b].tier);
    const pickT = t => weapons.find(k => GEAR[k].tier === t);
    for (const t of [0, 3, 5]) for (const fl of [1, 20]) {
      const key = pickT(t); if (!key) continue; const w = mk(key); const mat = GEAR[key].mat || 'lingote_cobre';
      const RUNS = 400; const tgt = { 5: 0, 7: 0, 10: 0 }, tries = { 5: 0, 7: 0, 10: 0 }, mats = { 10: 0 };
      for (let r = 0; r < RUNS; r++) {
        w.plus = 0; w.perks = []; w.perkPending = 0; let gold = 0, n = 0, m = 0; const seen = {};
        while (w.plus < 10 && n < 20000) { if (w.perkPending) { w.perks.push('vamp'); w.perkPending = 0; } P.prof.forja = { l: fl, x: 0 }; P.gold = 1e9; P.bag[mat] = 1e6; const u = upgradeCost(w); upgrade(w.uid); gold += u.gold; m += Object.values(u.cost)[0]; n++; for (const k of [5, 7, 10]) if (!seen[k] && w.plus >= k) { seen[k] = 1; tgt[k] += gold; tries[k] += n; } }
        mats[10] += m;
      }
      out[`tier${t}_ferreiro${fl}`] = { item: GEAR[key].name, goldTo5: Math.round(tgt[5] / RUNS), goldTo7: Math.round(tgt[7] / RUNS), goldTo10: Math.round(tgt[10] / RUNS), triesTo10: Math.round(tries[10] / RUNS), matTo10: Math.round(mats[10] / RUNS) + ' ' + mat };
    }
    // Ferreiro: quantas tentativas de aprimoramento para chegar ao 20
    let sum = 0; for (let l = 1; l < PROF_MAX; l++) sum += pNeed(l); out.forjaXpTo20 = sum; out.attemptsTo20 = Math.ceil(sum / 4);
    return out;
  }).catch(e => 'ERR ' + e.message);
  // ouro médio de contratos por nível (função real)
  R.contracts = await g.ev(() => { const o = []; for (const [L, rep] of [[5, 20], [10, 100], [15, 200], [20, 400], [25, 700]]) { P.lvl = L; P.rep = rep; calcStats(); let gold = 0; const N = 1000; for (let i = 0; i < N; i++) gold += genContract().gold; o.push({ L, avgGold: Math.round(gold / N) }); } P.lvl = 1; P.rep = 0; calcStats(); return o; }).catch(e => 'ERR ' + e.message);
  R.questGoldTotal = await g.ev(() => QUESTS.reduce((s, q) => s + ((q.rew && q.rew.gold) || 0), 0));
  // velocidade de coleta/extra: fórmula em gather() com nível 1 e 20
  R.gatherDur = await g.ev(() => {
    const o = {}; const oc = startChannel; let last = null; window.startChannel = startChannel = c => { last = c.dur; };
    for (const type of ['arvore', 'pedra', 'erva_doce']) { const n = { type, x: 0, y: 0, hits: 3 }; const N = NODES[type]; P.tools[N.tool] = Math.max(P.tools[N.tool] || 0, N.tier || 1); for (const l of [1, 5, 20]) { P.prof[N.prof] = { l, x: 0 }; gather(n); o[type + '_L' + l] = +(last || 0).toFixed(3); } P.prof[N.prof] = { l: 1, x: 0 }; }
    startChannel = oc; return o;
  }).catch(e => 'ERR ' + e.message);
  // ícones inexistentes
  R.badIcons = await g.ev(() => {
    const bad = []; const blank = fr('__nao_existe__');
    const chk = (k, ic) => { try { const f = fr(ic); if (f === undefined || f === null || f === blank) bad.push(k + '=' + ic); } catch (e) { bad.push(k + '=' + ic + ' (erro)'); } };
    for (const [k, v] of Object.entries(ITEMS)) if (v.icon) chk('item:' + k, v.icon);
    for (const [k, v] of Object.entries(GEAR)) if (v.icon) chk('gear:' + k, v.icon);
    for (const [k, v] of Object.entries(SK)) if (v.icon) chk('sk:' + k, v.icon);
    for (const [k, v] of Object.entries(ART.node)) { if (v.t) chk('node:' + k, v.t); if (v.dep) chk('nodedep:' + k, v.dep); }
    return { blank, n: bad.length, bad: bad.slice(0, 30) };
  }).catch(e => 'ERR ' + e.message);
  R.err = await g.ev(() => G.errReport().map(e => e.m));
  await g.close();
  require('fs').writeFileSync(OUT + 'sys3.json', JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error('FAIL', e); process.exit(1); });
