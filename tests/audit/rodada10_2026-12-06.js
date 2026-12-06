// rodada de 10 itens (6/12/2026): elementos, ramos, efeitos de mestre, esfolar, migração do save
const { start } = require('./lib');
(async () => {
  const out = {}; let ok = true; const chk = (k, v, cond) => { out[k] = v; if (!cond) { ok = false; console.log('FALHOU', k, JSON.stringify(v)); } };
  const g = await start('mag', {});
  // 1) elementos: dano médio por tipo de monstro
  const el = await g.ev(() => {
    const pick = tp => Object.keys(MOBS).find(k => MOBS[k].tp === tp && !MOBS[k].boss && !MOBS[k].static && !MOBS[k].mini);
    const avg = (type, el) => { const m = makeMob(type, 5, P.x + 300, P.y); m.maxhp = m.hp = 1e9; m.res = 0; m.defv = 0; let s = 0; const r0 = Math.random; Math.random = () => .5; for (let i = 0; i < 10; i++) { const h = m.hp; hitMob(m, 1, 'mag', el, { noCrit: 1, noKnock: 1 }); s += h - m.hp; } Math.random = r0; m.dead = 1; m.sprite.setVisible(false); return s / 10; };
    const r = {}; for (const tp of Object.keys(MTYPE)) { const t = pick(tp); if (!t) { r[tp] = null; continue; } r[tp] = { mob: t, neutro: avg(t, null) }; for (const e of ['fogo', 'gelo', 'raio', 'arcano']) r[tp][e] = +(avg(t, e) / r[tp].neutro).toFixed(2); }
    // encharcado: raio contra Pedra vira contra Água
    const tp = pick('pedra'), m = makeMob(tp, 5, P.x + 300, P.y); m.maxhp = m.hp = 1e9; m.res = 0; const r0 = Math.random; Math.random = () => .5; let h = m.hp; hitMob(m, 1, 'mag', 'raio', { noCrit: 1 }); const a = h - m.hp; m.soaked = 4; h = m.hp; hitMob(m, 1, 'mag', 'raio', { noCrit: 1 }); const b = h - m.hp; Math.random = r0; m.dead = 1;
    r.soak = +(b / a).toFixed(2); return r;
  });
  chk('elem_fogo_natureza', el.natureza && el.natureza.fogo, el.natureza && Math.abs(el.natureza.fogo - 1.5) < .04);
  chk('elem_gelo_fogo', el.fogo && el.fogo.gelo, el.fogo && Math.abs(el.fogo.gelo - 1.5) < .04);
  chk('elem_raio_pedra', el.pedra && el.pedra.raio, el.pedra && Math.abs(el.pedra.raio - .5) < .04);
  chk('elem_raio_agua', el.agua && el.agua.raio, el.agua && Math.abs(el.agua.raio - 1.5) < .04);
  chk('elem_arcano_sombra', el.sombra && el.sombra.arcano, el.sombra && Math.abs(el.sombra.arcano - 1.25) < .04);
  chk('elem_fera_neutro', el.fera && [el.fera.fogo, el.fera.gelo, el.fera.raio], el.fera && el.fera.fogo === 1 && el.fera.gelo === 1 && el.fera.raio === 1);
  chk('encharcado_raio_pedra_x3', el.soak, Math.abs(el.soak - 3) < .12);
  // 2) árvore: chave única, redefinir, botões
  const tr = await g.ev(() => {
    for (let l = 1; l < 20; l++) { P.lvl++; P.points++; } const r = {};
    for (const id of ['fogo', 'brasa', 'meteoro', 'inferno', 'raio', 'mente', 'foco']) learnSkill(id);
    r.tempestade = canLearn(TREES.mag.find(n => n.id === 'tempestade')); r.inferno = rankOf('inferno');
    r.cp = learnSkill('fluxo'); r.cpRank = rankOf('fluxo'); r.mpr = P.st.mpr;
    setBar('foco', 0); r.barFoco = P.bar.slice(); setBar('meteoro', 4); r.bar = P.bar.slice();
    const pts = P.points, g0 = P.gold; r.cost1 = resetCost(); resetTree(); r.back = P.points - pts; r.gold1 = g0 - P.gold; r.cost2 = resetCost(); r.ranksAfter = JSON.stringify(P.ranks);
    P.gold = 0; const p2 = P.points; resetTree(); r.semOuro = P.points === p2;
    return r;
  });
  chk('chave_unica', tr.tempestade, typeof tr.tempestade === 'string' && /Só 1/.test(tr.tempestade));
  chk('passiva_com_ponto', [tr.cp, tr.cpRank], tr.cp === true && tr.cpRank === 2);
  chk('botoes', tr.bar, tr.bar.length === 5 && tr.bar[4] === 'meteoro');
  chk('redefinir', tr, tr.cost1 === 0 && tr.back === 8 && tr.gold1 === 0 && tr.cost2 === 60 * 20 && tr.ranksAfter === '{"fluxo":1}' && tr.semOuro);
  // 3) migração de save antigo com especialização
  const mg = await g.ev(() => { P.ranks = { fogo: 3, raio: 2, mente: 1 }; P.spec = 'piromante'; P.points = 1; P.lvl = 16; P.quests.done.s_spec = 1; migrateTree(undefined); return { pts: P.points, ranks: JSON.stringify(P.ranks), v: P.treeV, spec: P.spec }; });
  chk('migracao', mg, mg.pts === 18 && mg.ranks === '{"fluxo":1}' && mg.v === 2 && !mg.spec);
  const mg2 = await g.ev(() => { const p = P.points; migrateTree(2); return P.points === p; });
  chk('migracao_uma_vez', mg2, mg2);
  await g.close();
  // 4) esfolar
  const g2 = await start('esp', {}); await g2.region('campina', 'way');
  const sk = await g2.ev(() => {
    for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); }
    const before = P.bag.couro_cru || 0, px = prof('esfolar').x, pl = prof('esfolar').l; let drops = 0;
    for (let i = 0; i < 30; i++) { const m = makeMob('javali', 3, P.x + 20, P.y); const c0 = P.bag.couro_cru || 0; killMob(m); drops += (P.bag.couro_cru || 0) - c0; }
    return { drops, carcass: G.carcass.length, before, px, pl };
  });
  chk('couro_nao_cai_no_abate', sk.drops, sk.drops === 0);
  chk('corpos_max_10', sk.carcass, sk.carcass === 10);
  const sk2 = await g2.ev(async () => {
    const c = G.carcass[G.carcass.length - 1]; P.x = c.x + 8; P.y = c.y + 4; G.inter = findInteract(); const lab = interactLabel(G.inter);
    await new Promise(r => setTimeout(r, 1500)); G.closeAll && G.closeAll(); const c0 = P.bag.couro_cru || 0, x0 = prof('esfolar').x + 1000 * prof('esfolar').l; interact(G.inter); const dur = G.channel && G.channel.dur;
    await new Promise(r => setTimeout(r, 2200));
    return { lab: lab && lab.text, kind: G.inter && G.inter.kind, dur, got: (P.bag.couro_cru || 0) - c0, profUp: prof('esfolar').x + 1000 * prof('esfolar').l > x0, left: G.carcass.length };
  });
  chk('esfolar', sk2, sk2.kind === 'carcass' && /Esfolar Javali/.test(sk2.lab) && sk2.dur > 1.4 && sk2.got >= 1 && sk2.profUp && sk2.left === 9);
  const sk3 = await g2.ev(async () => { for (const c of G.carcass) c.t = .3; await new Promise(r => setTimeout(r, 800)); return G.carcass.length; });
  chk('corpo_some_30s', sk3, sk3 === 0);
  const er = await g2.ev(() => G.errReport().map(e => e.m)); chk('sem_erros', er, er.length === 0);
  await g2.close();
  console.log(JSON.stringify(out)); console.log(ok ? 'TUDO OK' : 'HÁ FALHAS');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
