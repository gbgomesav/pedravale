// Auditoria rodada 10 — árvore, chave única, redefinir, botões, migração de save antigo, conjurar andando
const { start } = require('/home/user/pedravale/tests/audit/lib');
(async () => {
  const g = await start('mag', {}); await g.region('campina');
  const R = await g.ev(() => {
    const out = {};
    for (const m of G.mobs) if (!m.dead) despawnMob(m);
    for (let i = 0; i < 29; i++) gainXP(xpNeed(P.lvl)); out.lvl = P.lvl; out.pts = P.points;
    // gastar tudo: soma de nós possíveis
    out.nos = TREES.mag.length; out.maxPontosArvore = TREES.mag.length * 5 - 1 - 5 * 2; // menos a passiva grátis e 2 chaves bloqueadas
    // chave única: aprende inferno, tenta coração (passiva-chave) e tempestade
    for (const id of ['fogo', 'brasa', 'meteoro', 'inferno', 'gelo', 'escudo', 'prisao']) learnSkill(id);
    out.coracao = canLearn(TREES.mag.find(n => n.id === 'coracao')); out.learnCor = learnSkill('coracao');
    // redefinir: 1ª grátis, 2ª cobra 60×nível
    P.gold = 100000; const g0 = P.gold; resetTree(); out.custo1 = g0 - P.gold; out.pontosAposReset = P.points; out.ranks = JSON.stringify(P.ranks);
    const g1 = P.gold; resetTree(); out.custo2 = g1 - P.gold;
    // redefinir sem ouro suficiente
    P.gold = 10; const p0 = P.points; resetTree(); out.semOuro = { gold: P.gold, pts: P.points === p0 };
    // botões: aprende 6 ativas, confere bar e troca
    P.gold = 0; for (const id of ['fogo', 'gelo', 'raio', 'brasa', 'meteoro', 'escudo', 'prisao', 'mente', 'foco', 'tempestade']) learnSkill(id);
    out.bar = P.bar.slice(); setBar('tempestade', 0); out.barTroca = P.bar.slice();
    setBar('prisao', 4); out.barTroca2 = P.bar.slice();
    // botão vazio no meio? setBar para um índice já vazio
    P.bar = ['fogo', null, null, null, null]; setBar('fogo', 3); out.barVazio = P.bar.slice();
    out.erros = G.errReport().map(e => e.m);
    return out;
  });
  console.log(JSON.stringify(R));
  // migração: save antigo cru (sem treeV) passando pelo carregamento real
  const M = await g.ev(() => {
    const raw = JSON.parse(JSON.stringify(serialize()));
    delete raw.treeV; delete raw.resetFree; delete raw.bar; raw.ranks = { fogo: 5, raio: 3, mente: 2, foco: 1 }; raw.spec = 'piromante'; raw.specOK = 1; raw.points = 0; raw.lvl = 22; raw.quests.done.s_spec = 1; raw.slot = 3;
    store.set(SKEY(3), JSON.stringify(raw)); return true;
  });
  await g.ev(() => G.toTitle()); await g.wait(1500);
  await g.ev(() => G.startGame(loadSlot(3)));
  await g.page.waitForFunction(() => G.mode === 'play' && !G.changing && window.__pv.P && window.__pv.P.sprite, null, { timeout: 30000 }); await g.wait(2500);
  const M2 = await g.ev(() => ({ pts: P.points, ranks: P.ranks, treeV: P.treeV, spec: P.spec, resetFree: P.resetFree, custo: resetCost() }));
  console.log('migracao', JSON.stringify(M2));
  // recarrega de novo: não pode devolver outra vez
  await g.ev(() => { learnSkill('fogo'); G.save(true); G.toTitle(); }); await g.wait(1200);
  await g.ev(() => G.startGame(loadSlot(3)));
  await g.page.waitForFunction(() => G.mode === 'play' && !G.changing && window.__pv.P && window.__pv.P.sprite, null, { timeout: 30000 }); await g.wait(1000);
  console.log('recarga', JSON.stringify(await g.ev(() => ({ pts: P.points, ranks: P.ranks, resetFree: P.resetFree }))));
  // conjurar andando: Meteoro com o herói andando para a direita
  const C = await g.ev(async () => {
    for (const m of G.mobs) if (!m.dead) despawnMob(m);
    P.ranks.meteoro = 1; P.mp = 999; P.st.mp = 999; P.inv = 1e9; P.cds = {};
    const m = makeMob('rato', 5, P.x + 70, P.y); m.maxhp = m.hp = 1e7; m.spdMul = 1e-6;
    const x0 = P.x, s0 = performance.now(); G.keys.KeyD = true; let castX = null;
    await new Promise(r => setTimeout(r, 400)); const vA = (P.x - x0) / 0.4;
    const x1 = P.x; const ok = tryCast('meteoro'); const T = P.casting && P.casting.T;
    await new Promise(r => setTimeout(r, 600)); const vB = (P.x - x1) / 0.6; const stillCasting = !!P.casting;
    await new Promise(r => setTimeout(r, 1800)); G.keys.KeyD = false;
    return { ok, T: T && +T.toFixed(2), velAndando: Math.round(vA), velConjurando: Math.round(vB), razao: +(vB / vA).toFixed(2), aindaConjurando: stillCasting, recarga: +(P.cds.meteoro || 0).toFixed(1), danoNoRato: Math.round(m.maxhp - m.hp) };
  });
  console.log('conjurar_andando', JSON.stringify(C));
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
