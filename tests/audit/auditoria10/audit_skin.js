// Auditoria rodada 10 — esfolar: tipos, elite/mini, tempo por nível, profissão, farm de couro
const { start } = require('/home/user/pedravale/tests/audit/lib');
const D = __dirname + '/shots/';
(async () => {
  const g = await start('esp', { touch: true }); await g.region('campina');
  const R = await g.ev(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms)); const out = {};
    for (const m of G.mobs) if (!m.dead) despawnMob(m); P.inv = 1e9;
    const skinOne = async (c) => { P.x = c.x + 8; P.y = c.y + 4; G.inter = findInteract(); const lab = interactLabel(G.inter); const before = JSON.stringify(P.bag); const t0 = performance.now(); interact(G.inter); const dur = G.channel && G.channel.dur; await sleep(dur * 1000 + 300); return { lab: lab && lab.text, dur: dur && +dur.toFixed(2), bag: before !== JSON.stringify(P.bag) }; };
    // 1) cada animal + elite + mini
    const tipos = {};
    for (const t of Object.keys(HIDE)) { const m = makeMob(t, 10, P.x + 20, P.y); const p0 = prof('esfolar').x; killMob(m); const c = G.carcass[G.carcass.length - 1]; tipos[t] = { corpo: !!c, n: c && c.n, profNoAbate: prof('esfolar').x !== p0 }; if (c) { const b0 = Object.assign({}, P.bag); const s = await skinOne(c); tipos[t].rotulo = s.lab; tipos[t].dur = s.dur; tipos[t].ganhou = Object.keys(P.bag).filter(k => (P.bag[k] || 0) > (b0[k] || 0)).map(k => k + '+' + (P.bag[k] - (b0[k] || 0))); } }
    out.tipos = tipos;
    const e = makeMob('javali', 5, P.x + 20, P.y, { elite: { rapido: 1 } }); killMob(e); out.elite_n = G.carcass[G.carcass.length - 1].n;
    const mi = makeMob('javali', 6, P.x + 20, P.y, { mini: MINIS.campina }); killMob(mi); const cm = G.carcass[G.carcass.length - 1]; out.mini = { n: cm.n, rotulo: interactLabel({ kind: 'carcass', c: cm }).text };
    const lc = makeMob('lobo', 10, P.x + 20, P.y, { minion: 1 }); const nC = G.carcass.length; killMob(lc); out.minionSemCorpo = G.carcass.length === nC;
    // não-animal (gosma) não deixa corpo
    const go = makeMob('gosma', 3, P.x + 20, P.y); const nG = G.carcass.length; killMob(go); out.gosmaSemCorpo = G.carcass.length === nG;
    // 2) tempo por nível
    const durs = {}; for (const l of [1, 10, 20]) { prof('esfolar').l = l; const m = makeMob('rato', 3, P.x + 20, P.y); killMob(m); const c = G.carcass[G.carcass.length - 1]; P.x = c.x + 8; P.y = c.y + 4; interact(findInteract()); durs[l] = +G.channel.dur.toFixed(2); G.cancelChannel('silent'); } out.durPorNivel = durs;
    // 3) rendimento médio por corpo de javali (nível 1, 10, 20) — sorteio direto
    const rend = {}; for (const l of [1, 10, 20]) { prof('esfolar').l = l; let couro = 0, presa = 0; const N = 400; for (let i = 0; i < N; i++) { const c = { type: 'javali', x: P.x, y: P.y, n: 1, t: 30, spr: null }; G.carcass.push(c); const b0 = P.bag.couro_cru || 0, p0 = P.bag.presa || 0; finishSkin(c); couro += (P.bag.couro_cru || 0) - b0; presa += (P.bag.presa || 0) - p0; } rend[l] = { couroPorCorpo: +(couro / N).toFixed(2), presaPorCorpo: +(presa / N).toFixed(2) }; } out.rendimento = rend;
    // 4) antes: chance de couro no abate (regra antiga) para comparação: 1 sorteio entre drops embaralhados
    const old = t => { let n = 0; const N = 20000, d = MOBS[t].drops; for (let i = 0; i < N; i++) for (const [id, ch, a, b] of [...d].sort(() => Math.random() - .5)) if (Math.random() < Math.min(.85, ch * .45)) { if (id === HIDE[t][0]) n++; break; } return +(n / N).toFixed(2); };
    out.couroAntesPorAbate = { rato: old('rato'), javali: old('javali'), lobo: old('lobo'), croc: old('croc') };
    // 5) dez corpos no máximo, o que está sendo esfolado pode sumir?
    for (const c of [...G.carcass]) removeCarcass(c); prof('esfolar').l = 1;
    const first = makeMob('rato', 3, P.x + 20, P.y); killMob(first); const c0 = G.carcass[0]; P.x = c0.x + 8; P.y = c0.y + 4; interact(findInteract());
    for (let i = 0; i < 10; i++) { const m = makeMob('rato', 3, P.x + 200, P.y); killMob(m); }
    await sleep(1800); out.esfolandoSumiu = { canal: !!G.channel, c0done: !!c0.done };
    out.erros = G.errReport().map(e => e.m);
    return out;
  });
  console.log(JSON.stringify(R, null, 1));
  // captura do botão "Esfolar"
  await g.ev(() => { for (const c of [...G.carcass]) removeCarcass(c); const m = makeMob('javali', 3, P.x + 14, P.y); killMob(m); });
  await g.wait(600); await g.page.screenshot({ path: D + 'esfolar_botao.png' });
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
