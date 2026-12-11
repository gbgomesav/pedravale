// Correções de 11/12/2026, antes de publicar as fases B–D: gema do mini-chefe, preço da loja de Marcas,
// monstros de encontro (raio de proteção, dano no objeto, não desistem, fogem quando perdidos),
// lugar dos braseiros na mina e mapa-múndi inteiro na tela do celular deitado.
// uso: node tests/correcoes_2026-12-11.js [classe]   (servidor do docs/ na porta 8790)
const { start } = require('./audit/lib.js');
(async () => {
  const cls = process.argv[2] || 'esp';
  const A = await start(cls); const { ev, region, gwait, page } = A; const falhas = [], R = {};
  const ok = (c, msg) => { if (!c) falhas.push(msg); };
  await ev(() => { window.__pv.gainXP(2e5); calcStats(); P.hp = P.st.hp; P.inv = 1e9; G.ev = null; G.evT = 1e9; });

  /* 1) mini-chefe: peça de equipamento + 1 gema (um comentário tinha engolido a gema desde a fase B) */
  await region('campina'); await gwait(.5);
  R.mini = await ev(() => {
    const gems = () => Object.entries(P.bag).filter(([k]) => ITEMS[k] && ITEMS[k].gem).reduce((a, [, n]) => a + n, 0);
    const g0 = gems(), e0 = P.gear.length, MI = MINIS.campina, m = makeMob(MI.base, MI.lvl, P.x + 40, P.y, { mini: MI }); m.camp = null;
    killMob(m); return { gemas: gems() - g0, pecas: P.gear.length - e0 };
  });
  ok(R.mini.gemas === 1 && R.mini.pecas >= 1, 'mini-chefe sem gema ou sem peça: ' + JSON.stringify(R.mini));

  /* 2) loja de Marcas: o preço vem da tabela, não do botão */
  R.loja = await ev(() => { P.marks = 100; markBuy('gema_rubi_0', 1, false); const a = 100 - P.marks; P.marks = 100; markBuy('gema_rubi_1', 1, false); return [a, 100 - P.marks]; });
  ok(R.loja[0] === 20 && R.loja[1] === 55, 'loja de Marcas cobrou ' + JSON.stringify(R.loja));

  /* 3) monstro de encontro: herói longe → ataca o objeto (3 por golpe); herói a menos de 96 px → luta com o herói */
  R.enc = await ev(() => {
    const O = { x: P.x + 200, y: P.y, hp: 100, maxhp: 100, name: 'Teste' }, t = regionTypes()[0];
    const m = makeMob(t, P.lvl, O.x + 12, O.y, { camp: null, minion: 1 }); m.state = 'chase'; m.encId = 'tst'; m.encGo = O;
    window.__tst = { O, m }; return t;
  });
  await gwait(4);
  R.dano = await ev(() => ({ hp: __tst.O.hp, min: __tst.O.minHp }));
  ok(R.dano.hp < 100 && (100 - R.dano.hp) % 2 === 0, 'dano no objeto devia ser 2 por golpe: ' + JSON.stringify(R.dano));
  await ev(() => { const m = __tst.m; P.x = m.x - 80; P.y = m.y; });
  await gwait(.6); const h0 = await ev(() => __tst.O.hp); await gwait(3);
  R.protege = { antes: h0, depois: await ev(() => __tst.O.hp), alvo: await ev(() => __tst.m.state) };
  ok(R.protege.depois === R.protege.antes, 'herói a 80 px não protegeu o objeto: ' + JSON.stringify(R.protege));
  await ev(() => { const O = __tst.O; P.x = O.x - 110; P.y = O.y; }); // herói a 110 px do objeto (o Mago luta de longe): também protege
  await gwait(.6); const h1 = await ev(() => __tst.O.hp); await gwait(3);
  R.protegeObjeto = { antes: h1, depois: await ev(() => __tst.O.hp) };
  ok(R.protegeObjeto.depois === R.protegeObjeto.antes, 'herói a 110 px do objeto não protegeu: ' + JSON.stringify(R.protegeObjeto));
  /* baú da masmorra: XP limitado ao nível da masmorra (nível 29 na Toca, que é 8–12) */
  R.bauXp = await ev(() => {
    const lv0 = P.lvl, oX = gainXP; let ganho = 0; P.lvl = 29; G.dg = { id: 'dg_toca', heroic: false, got: [] };
    gainXP = n => { ganho += n; };
    try { dgOpenChest({ big: 1, x: 0, y: 0 }); } catch (e) { ganho = 'ERRO ' + e.message; }
    gainXP = oX; G.dg = null; P.lvl = lv0; return { ganho, esperado: Math.round(xpNeed(12) * .12), antes: Math.round(xpNeed(29) * .12) };
  });
  await ev(() => G.closeAll && G.closeAll());
  ok(R.bauXp.ganho === R.bauXp.esperado, 'XP do baú da Toca no nível 29 devia ser o do nível 12: ' + JSON.stringify(R.bauXp));
  R.medalhas = await ev(() => [encMedal('defesa', 75.02, 75, false), encMedal('defesa', 75.02, 75, true), encMedal('escolta', 80, 75, false), encMedal('escolta', 120, 75, false), encMedal('caravana', 60.02, 60, false)]);
  ok(JSON.stringify(R.medalhas) === '[3,2,2,1,3]', 'medalhas erradas (defesa/caravana devem dar Ouro no tempo fixo): ' + JSON.stringify(R.medalhas));
  R.acerto = await ev(() => { hitMob(__tst.m, .01, 'fis', null, { flat: 1 }); return __tst.m.encGo === null; });
  ok(R.acerto, 'monstro atingido não largou o objeto');

  /* 4) não desiste da perseguição (a escolta travava) e foge quando fica perdido longe */
  await ev(() => { const m = __tst.m; P.x = m.x - 400; P.y = m.y; m.state = 'chase'; });
  await gwait(.6);
  R.naoDesistiu = await ev(() => __tst.m.state);
  ok(R.naoDesistiu !== 'idle', 'monstro de encontro desistiu a 25 ladrilhos: ' + R.naoDesistiu);
  R.foge = await ev(() => { const m = __tst.m; for (let i = 0; i < 6 && !m.dead; i++) { m.lastHit = 10; m.x = P.x + 300; m.y = P.y; encStray('tst', 2); } return m.dead; });
  ok(R.foge, 'monstro perdido longe não fugiu');

  /* 5) braseiros na mina: começam sempre (antes às vezes não achavam lugar) */
  await ev(() => { delete P.quests.done.s_bruno3; P.quests.active.s_bruno3 = { p: questDef('s_bruno3').obj.map(() => 0), diff: P.diff }; });
  await region('mina'); await gwait(.6);
  R.braseiros = await ev(() => {
    let n = 0; G.ev = null;
    for (let k = 0; k < 15; k++) { const of = encOffers().find(o => o.k === 'ativar'); if (!of) return 'sem oferta'; encStart(of); if (G.enc) { n++; encClear(G.enc.id, true); encEnd(false); } }
    return n;
  });
  ok(R.braseiros === 15, 'braseiros começaram ' + R.braseiros + ' de 15 vezes');

  /* 6) mapa-múndi inteiro na tela (844×390) */
  await region('vila'); await gwait(.6);
  await ev(() => { pTab.map = 'mundo'; G.openPanel('map'); }); await page.waitForTimeout(500);
  R.mundo = await page.evaluate(() => { const b = document.querySelector('.world').getBoundingClientRect(); return { topo: Math.round(b.top), fundo: Math.round(b.bottom), largura: Math.round(b.width), tela: innerHeight }; });
  ok(R.mundo.fundo <= R.mundo.tela - 4, 'mapa-múndi cortado embaixo: ' + JSON.stringify(R.mundo));
  await A.shot('cr_mundo');

  /* 7) achados da auditoria de 11/12 */
  // B3: letreiros em fila (o segundo espera o primeiro; repetido é ignorado)
  R.letreiro = await ev(() => { G.banQ = []; G.banCur = ''; G.banner('Primeiro', 'a'); G.banner('Segundo', 'b'); G.banner('Segundo', 'b'); return { agora: document.getElementById('bannerHost').textContent, fila: G.banQ.length }; });
  await page.waitForTimeout(1900);
  R.letreiro.depois = await ev(() => document.getElementById('bannerHost').textContent);
  ok(/Primeiro/.test(R.letreiro.agora) && R.letreiro.fila === 1 && /Segundo/.test(R.letreiro.depois), 'letreiros em fila: ' + JSON.stringify(R.letreiro));
  // M5: com a barra de encontro (ou de chefe) na tela, 1 aviso só
  R.avisos = await ev(() => { const e = document.getElementById('toast'), eb = document.getElementById('encbar'), h = eb.hidden; eb.hidden = false; G.toast('aviso A'); G.toast('aviso B'); G.toast('aviso C'); const n1 = e.children.length; eb.hidden = h; G.toast('aviso D'); return { comBarra: n1, semBarra: e.children.length, linha: getComputedStyle(document.getElementById('encN')).whiteSpace }; });
  ok(R.avisos.comBarra === 1 && R.avisos.semBarra === 2 && R.avisos.linha === 'nowrap', 'avisos com barra de encontro: ' + JSON.stringify(R.avisos));
  R.aud = await ev(() => {
    const out = {}, msgs = [], t0 = G.toast; G.toast = (m, ...a) => { msgs.push(String(m)); return t0(m, ...a); };
    try {
      // M2: a divisão do Senhor das Chamas não vira "vulnerável!" nem enfurece
      const m = makeMob('senhor_chamas', 29, P.x + 140, P.y, { camp: null }); flameSplit(m); updateMob(m, .016); // 1 quadro basta: o defeito aparecia logo no primeiro (na vila o chefe tenta voltar para casa e reinicia a luta)
      out.divisao = { invuln: m.invuln, enraged: !!m.enraged, vuln: msgs.some(s => /vulnerável/.test(s)) };
      flameMerge(m, null); despawnMob(m); if (G.boss === m) G.boss = null;
      // B1: contrato pago uma vez só (toque duplo)
      const c = { id: 'tstc', t: 'kill', n: 1, prog: 1, stars: 1, rep: 0, items: {}, diff: P.diff }; P.contracts.active.push(c);
      const g0 = P.gold; claimContract(c, false); const g1 = P.gold; claimContract(c, false); out.contrato = { primeiro: g1 - g0, segundo: P.gold - g1 };
      // M1: quadro de caçadas na virada do dia
      const B = P.bounty, hoje = dayKey();
      B.day = '2000-01-01'; B.list = [{ id: 'hX', reg: 'campina', type: 'gosma', lvl: 5, name: 'Teste, o Velho', st: 'killed' }, { id: 'hY', reg: 'campina', type: 'gosma', lvl: 5, name: 'Outro', st: 'active' }];
      huntRefresh(); out.virada = { dia: B.day === hoje, guardou: B.list.some(h => h.id === 'hX' && h.st === 'killed'), n: B.list.length };
      const h0 = B.list.find(h => h.id !== 'hX'); h0.st = 'killed'; huntClaim(h0.id); // entrega um alvo de hoje, adianta e volta o relógio
      B.day = '2999-01-01'; huntRefresh(); out.relogio = { dia: B.day === hoje, pago: (B.list.find(h => h.id === h0.id) || {}).st, n: B.list.length, ids: B.list.map(h => h.id + ':' + h.st).join(' ') };
      B.day = ''; B.list = []; huntRefresh(); out.novo = B.list.length;
      // A1 e A2: gemas e únicos do baú da masmorra
      const gems = () => Object.entries(P.bag).filter(([k]) => ITEMS[k] && ITEMS[k].gem).reduce((a, [, n]) => a + n, 0);
      const uniq = () => P.gear.filter(x => GEAR[x.key] && GEAR[x.key].unique).length, frag = () => P.bag.fragmento_reliquia || 0;
      const lv0 = P.lvl, oX = gainXP; gainXP = () => {};
      const run = (lvl, heroic, n, big) => { let g = 0, u = 0, f = 0, nota = 0; P.lvl = lvl; for (let i = 0; i < n; i++) { G.dg = { id: 'dg_toca', heroic, got: [] }; dgRec('dg_toca').lastS = 0; const a = gems(), b = uniq(), d = frag(); dgOpenChest({ big, x: 0, y: 0 }); g += gems() - a; u += uniq() - b; f += frag() - d; if (G.dg.got.some(s => /fácil/.test(s))) nota++; } G.dg = null; return { g, u, f, nota }; };
      try { out.facil = run(29, false, 20, 1); out.normal = run(10, false, 40, 1); out.heroico = run(10, true, 40, 1); out.escondido = run(10, false, 40, 0); out.escondidoFacil = run(29, false, 10, 0); }
      finally { gainXP = oX; P.lvl = lv0; G.dg = null; }
    } finally { G.toast = t0; }
    return out;
  });
  const A1 = R.aud;
  ok(A1.divisao.invuln === 1 && !A1.divisao.enraged && !A1.divisao.vuln, 'divisão do Senhor das Chamas: ' + JSON.stringify(A1.divisao));
  ok(A1.contrato.primeiro > 0 && A1.contrato.segundo === 0, 'contrato pago duas vezes: ' + JSON.stringify(A1.contrato));
  ok(A1.virada.dia && A1.virada.guardou && A1.virada.n === 4 && A1.relogio.dia && A1.relogio.pago === 'done' && A1.relogio.n === 4 && A1.novo === 3, 'quadro de caçadas: ' + JSON.stringify({ v: A1.virada, r: A1.relogio, n: A1.novo }));
  ok(A1.facil.g === 0 && A1.facil.u === 0 && A1.facil.nota === 20, 'baú fácil deu gema/único: ' + JSON.stringify(A1.facil));
  ok(A1.normal.g >= 8 && A1.normal.g <= 32, 'gemas do baú Normal fora de ~50%: ' + JSON.stringify(A1.normal));
  ok(A1.heroico.g >= 40 && A1.heroico.g <= 80, 'gemas do baú Heroico fora de 1 + 50%: ' + JSON.stringify(A1.heroico));
  ok(A1.escondido.g <= 22 && A1.escondido.f >= 18, 'baú escondido: gema devia ser 25% (senão fragmento): ' + JSON.stringify(A1.escondido));
  ok(A1.escondidoFacil.g === 0 && A1.escondidoFacil.f === 10, 'baú escondido fácil deu gema: ' + JSON.stringify(A1.escondidoFacil));
  R.nomes = await ev(() => [WNAMES.arq[2], GEAR.amu_lupino && GEAR.amu_lupino.name, Object.values(GEAR).some(g => g.name === 'Arco do Caçador'), Object.values(GEAR).some(g => g.name === 'Arco de Caça')]);
  ok(R.nomes[1] === 'Amuleto da Alcateia' && !R.nomes[2] && R.nomes[3], 'nomes novos: ' + JSON.stringify(R.nomes));

  R.erros = await ev(() => G.errReport ? G.errReport() : []);
  ok(!R.erros.length, 'erros do jogo: ' + JSON.stringify(R.erros).slice(0, 300));
  console.log(JSON.stringify(R, null, 1));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close(); process.exit(falhas.length ? 1 : 0);
})().catch(e => { console.error('ERRO', e); process.exit(1); });
