// Fase A do ajuste de 10/12/2026: ícones novos, materiais juntados, Bolsa (Serve para, excedente, inferiores, cadeado), avisos
const { start } = require('./audit/lib.js');
(async () => {
  const A = await start('esp'); const { ev } = A; const falhas = [];
  const r = await ev(() => {
    const out = {}, f = [];
    // 1) ícones: todo equipamento e gema tem desenho; tiers diferentes nunca dividem o mesmo ícone
    const byIcon = {};
    for (const [k, g] of Object.entries(GEAR)) { if (!iconURL(g.icon)) f.push('sem ícone: ' + k); (byIcon[g.icon] = byIcon[g.icon] || []).push(k); }
    for (const [ic, ks] of Object.entries(byIcon)) { const tiers = new Set(ks.map(k => GEAR[k].tier + '|' + GEAR[k].slot)); if (tiers.size > 1) f.push('ícone repetido entre tiers: ' + ic + ' ' + ks.join(',')); }
    for (const id of Object.keys(ITEMS)) if (ITEMS[id].cat === 'gem' && !iconURL(ITEMS[id].icon)) f.push('gema sem ícone ' + id);
    const gemIcons = new Set(Object.values(ITEMS).filter(d => d.cat === 'gem').map(d => d.icon)); out.gemIcons = gemIcons.size;
    // 2) nomes novos
    out.nomes = [GEAR.w1_mag.name, GEAR.w2_mag.name, GEAR.w1_arq.name, GEAR.w2_arq.name, GEAR.anel_gosma.name, GEAR.u_rei_gosma_esp.name, GEAR.u_rei_gosma_arq.name];
    if (out.nomes.some(n => /Gosma|Esporento|Lupino|Elástico|Gelatinosa|Arco de Cobre/.test(n) && n !== 'Cetro do Rei Gosma')) f.push('nome antigo ainda aparece: ' + out.nomes.join(', '));
    // 3) Serve para: todo material tem uso (fora relíquias especiais)
    const semUso = Object.keys(ITEMS).filter(k => ITEMS[k].cat === 'mat' && !matUses(k).length); out.semUso = semUso;
    if (semUso.filter(k => !['pedra_protecao', 'fragmento_reliquia'].includes(k)).length) f.push('material sem uso: ' + semUso.join(','));
    if (ITEMS.presa_lobo || ITEMS.ectoplasma) f.push('item antigo ainda existe');
    // 4) cadeado e desmontar inferiores
    const P = window.__pv.P; P.lvl = 20;
    const give = (k, q) => window.__pv.giveGear(k, q);
    const a = give('w1_esp', 0), b = give('w1_esp', 0), c = give('placas_cabeca_1', 0), d = give('w2_esp', 1), e = give('u_rei_gosma_acc', 3), h = give('w0_esp', 2);
    b.lock = 1; d.plus = 1; // trancado e aprimorado
    const inf = inferiorGear().map(it => it.uid);
    out.inf = inf.length;
    if (!inf.includes(a.uid)) f.push('peça comum antiga não entrou em inferiores');
    for (const [nm, it] of [['trancada', b], ['conjunto', c], ['aprimorada', d], ['única', e], ['excelente', h]]) if (inf.includes(it.uid)) f.push('inferiores pegou peça ' + nm);
    salvageMany(inferiorGear()); salvage(b.uid);
    if (!itemByUid(b.uid)) f.push('peça trancada foi desmontada'); if (itemByUid(a.uid)) f.push('peça inferior não foi desmontada');
    // 5) vender excedente: guarda 20, respeita o limite do dia
    P.sellDay = null; window.__pv.addItem('cobre', 100, 1); window.__pv.addItem('coroa_gosma', 50, 1); const g0 = P.gold, s = surplusPlan(); sellSurplus(s);
    out.excedente = { vendeu: s.n, ouro: P.gold - g0, cobre: P.bag.cobre, coroa: P.bag.coroa_gosma, teto: sellCap() };
    if (P.bag.cobre < 20) f.push('vender excedente deixou menos de 20'); if (P.bag.coroa_gosma !== 50) f.push('vendeu relíquia de chefe'); if (P.gold - g0 > sellCap()) f.push('passou do limite diário');
    // 6) avisos: no máximo 2 na tela, o repetido não duplica
    G.toast('a'); G.toast('b'); G.toast('c'); G.toast('c'); out.avisos = document.getElementById('toast').children.length; if (out.avisos !== 2) f.push('avisos na tela: ' + out.avisos);
    out.f = f; return out;
  });
  falhas.push(...r.f);
  // 7) save antigo com Presa de Lobo e Ectoplasma vira Presa e Essência Sombria
  const conv = await ev(() => { const o = serialize(); o.bag = { presa_lobo: 3, presa: 2, ectoplasma: 4, essencia_sombria: 1 }; G.startGame(o); const P = window.__pv.P; return { presa: P.bag.presa, ess: P.bag.essencia_sombria, velhos: !!(P.bag.presa_lobo || P.bag.ectoplasma) }; });
  await A.wait(1200);
  if (conv.presa !== 5 || conv.ess !== 5 || conv.velhos) falhas.push('conversão do save: ' + JSON.stringify(conv));
  const errs = await ev(() => G.errReport());
  console.log(JSON.stringify({ ...r, f: undefined, conv, errs }, null, 1));
  if (errs.length) falhas.push('erros: ' + JSON.stringify(errs));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO CERTO');
  await A.close(); process.exit(falhas.length ? 1 : 0);
})();
