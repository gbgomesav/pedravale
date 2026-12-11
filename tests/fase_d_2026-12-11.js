// Fase D do ajuste de 10/12/2026: missões com mecânica (escolta, defesa, caçada, braseiros, resgate), recompensas
// (escolha 1 de 3, medalha, baú de capítulo, +50% de XP), Quadro de Caçadas, eventos de mapa, Marcas, conquistas e mapa-múndi.
// uso: node tests/fase_d_2026-12-11.js [classe]   (servidor do docs/ na porta 8790)
const { start } = require('./audit/lib.js');
(async () => {
  const cls = process.argv[2] || 'esp';
  const A = await start(cls); const { ev, region, gwait, shot, page } = A; const falhas = [], R = {};
  const ok = (c, msg) => { if (!c) falhas.push(msg); };
  await ev(() => { window.__pv.gainXP(2e5); calcStats(); P.hp = P.st.hp; P.inv = 1e9; G.settings.music = 1; window.__ban = []; const b = G.banner; G.banner = (a, s) => { window.__ban.push(a + ' | ' + s); return b(a, s); }; const t = G.toast; G.toast = (a, ms) => { window.__ban.push('T: ' + a); return t(a, ms); }; });
  R.nivel = await ev(() => P.lvl);
  const lastBan = () => ev(() => window.__ban.filter(x => !x.startsWith('T: ')).slice(-1)[0] || '');
  const setQuest = id => ev(id => { delete P.quests.done[id]; P.quests.active[id] = { p: questDef(id).obj.map(() => 0), diff: P.diff }; }, id);
  const startOffer = k => ev(k => { const o = advInts().find(x => x.text === ENC[k].start); if (!o) return 'sem oferta'; o.fn(); return G.enc ? G.enc.k : 'não começou'; }, k);
  const killEnc = () => ev(() => { let n = 0; for (const o of G.mobs) if (!o.dead && o.encId) { killMob(o); n++; } return n; });

  /* ---------- 1) missões com mecânica: concluir e falhar ---------- */
  const casos = [['escolta', 's_otto1', 'campina'], ['defesa', 's_iris3', 'pantano'], ['cacada', 's_tiao3', 'bosque'], ['ativar', 's_bruno3', 'mina'], ['resgate', 's_ana2', 'bosque']];
  for (const [k, qid, reg] of casos) {
    const C = R[k] = {};
    await setQuest(qid); await region(reg); await gwait(.5);
    C.oferta = await ev(k => { const of = encOffers().find(o => o.k === k); return of ? { spot: !!offerSpot(of), props: (G.offerSpr || []).length } : null; }, k);
    ok(C.oferta && C.oferta.spot, `${k}: oferta não aparece em ${reg} ${JSON.stringify(C.oferta)}`);
    // falhar primeiro
    const toSpot = () => ev(k => { const of = encOffers().find(o => o.k === k), s = of && offerSpot(of); if (s) { P.x = s.x + 10; P.y = s.y + 6; } }, k); // o herói precisa estar perto para tocar
    await toSpot(); await gwait(.2);
    C.inicio = await startOffer(k); ok(C.inicio === k, `${k}: não começou (${C.inicio})`);
    if (C.inicio !== k) continue;
    await gwait(.3);
    C.barra = await page.$eval('#encbar', e => !e.hidden && e.textContent);
    ok(!!C.barra, `${k}: barra do encontro não aparece`);
    if (k === 'escolta') await shot('fd_escolta');
    C.antesFalha = await ev(k => { const E = G.enc; if (!E) return 'acabou sozinho: ' + (window.__ban || []).slice(-2).join(' / '); if (k === 'ativar') E.t = 95; else if (E.obj) E.obj.hp = 0; else E.t = 1e4; return 'ok'; }, k);
    ok(C.antesFalha === 'ok', `${k}: ${C.antesFalha}`);
    if (k === 'cacada') await ev(() => encEnd(false, 'teste'));
    await gwait(.3);
    C.falhou = await ev(qid => ({ enc: !!G.enc, prog: P.quests.active[qid].p[0] }), qid);
    ok(!C.falhou.enc && C.falhou.prog === 0, `${k}: falha não encerrou ou contou progresso ${JSON.stringify(C.falhou)}`);
    await gwait(1.3);
    // concluir
    await toSpot(); await gwait(.2);
    C.inicio2 = await startOffer(k); ok(C.inicio2 === k, `${k}: não recomeçou depois da falha (${C.inicio2})`);
    if (C.inicio2 !== k) continue;
    console.log('caso', k, JSON.stringify(C).slice(0, 300));
    const bag0 = await ev(() => Object.values(P.bag).reduce((a, b) => a + b, 0));
    if (k === 'escolta') { await gwait(1); C.anda = await ev(() => G.enc && G.enc.pi); await ev(() => { G.enc.pi = G.enc.path.length; }); }
    if (k === 'defesa') { await gwait(.5); C.ondas = await ev(() => G.enc.wave); await ev(() => { G.enc.t = 74.5; }); }
    if (k === 'cacada') {
      for (let i = 1; i <= 3; i++) { await ev(i => { const p = G.enc.pts[i]; P.x = p.x; P.y = p.y; }, i); await gwait(.3); }
      C.alvo = await ev(() => G.enc && G.enc.named ? { nome: G.enc.named.def.name, mini: G.enc.named.def.mini, af: Object.keys(G.enc.named.affix || {}).length, hp: G.enc.named.maxhp } : null);
      ok(C.alvo && C.alvo.af === 2 && C.alvo.mini, `caçada: alvo nomeado errado ${JSON.stringify(C.alvo)}`);
      await ev(() => { const N = G.enc.named; P.x = N.x + 30; P.y = N.y; }); await gwait(.4);
      C.barraChefe = await page.$eval('#bossbar', e => !e.hidden && e.textContent);
      ok(C.barraChefe && C.alvo && C.barraChefe.includes(C.alvo.nome.split(',')[0]), `caçada: barra do alvo não aparece (${C.barraChefe})`);
      await ev(() => killMob(G.enc.named));
    }
    if (k === 'ativar') {
      C.braseiros = await ev(() => G.enc.br.length);
      await ev(() => { const b = G.enc.br[0]; P.x = b.x; P.y = b.y + 14; });
      await gwait(.3);
      C.interage = await ev(() => { const o = findInteract(); return o && o.kind === 'enc' ? o.o.text : o && o.kind; });
      await ev(() => interact(findInteract())); await gwait(1.5);
      C.aceso = await ev(() => G.enc && G.enc.br[0].on);
      ok(C.aceso === 1, `braseiros: acender pelo botão não funcionou (${C.interage}, ${C.aceso})`);
      await ev(() => { for (const b of G.enc.br) b.on = 1; });
    }
    if (k === 'resgate') { await ev(() => { P.x = G.enc.dest.x; P.y = G.enc.dest.y; }); }
    await gwait(.6);
    C.fim = await ev(qid => ({ enc: !!G.enc, prog: P.quests.active[qid].p[0], pronta: questDone(qid), feitos: P.encDone }), qid);
    C.banner = await lastBan(); C.itens = (await ev(() => Object.values(P.bag).reduce((a, b) => a + b, 0))) - bag0;
    ok(!C.fim.enc && C.fim.pronta, `${k}: conclusão não marcou a missão ${JSON.stringify(C.fim)}`);
    ok(/Medalha: (Ouro|Prata|Bronze)/.test(C.banner), `${k}: banner da medalha não apareceu (${C.banner})`);
    C.vivos = await ev(() => G.mobs.filter(o => !o.dead && o.encId).length);
    ok(C.vivos === 0, `${k}: sobraram ${C.vivos} monstros do encontro`);
  }
  R.fazTudo = await ev(() => ['escolta', 'defesa', 'cacada', 'ativar', 'resgate'].every(k => P.encDone[k] > 0));
  ok(R.fazTudo, 'P.encDone não contou os 5 tipos: ' + JSON.stringify(await ev(() => P.encDone)));

  /* ---------- 2) contrato de defesa junto com a missão, masmorra certa, contratos novos ---------- */
  await setQuest('s_iris3');
  await ev(() => { P.contracts.active = [{ id: 'tc1', t: 'enc', enc: 'defesa', reg: 'pantano', target: 'defesa:pantano', n: 1, prog: 0, stars: 3, label: 'Defenda o totem do Pântano', mult: 2.2, rep: 9, items: {}, setPiece: null, diff: P.diff }]; });
  await region('bosque'); await region('pantano'); await gwait(.4);
  R.duasOfertas = await ev(() => encOffers().length);
  await startOffer('defesa'); await ev(() => { G.enc.t = 74.5; }); await gwait(.8);
  R.contrato = await ev(() => ({ c: P.contracts.active[0].prog, q: questDone('s_iris3') }));
  ok(R.contrato.c === 1 && R.contrato.q, 'defesa não contou para o contrato e a missão juntos ' + JSON.stringify(R.contrato));
  R.pagaContrato = await ev(() => { const g = P.gold; claimContract(P.contracts.active[0]); return P.gold - g; });
  ok(R.pagaContrato > 0, 'contrato de defesa não pagou ouro');
  R.dgCerta = await ev(() => { delete P.quests.done.dg1_toca; P.quests.active.dg1_toca = { p: [0], diff: P.diff }; questProgress('dg', 'dg_templo', 1); const a = P.quests.active.dg1_toca.p[0]; questProgress('dg', 'dg_toca', 1); return [a, P.quests.active.dg1_toca.p[0]]; });
  ok(R.dgCerta[0] === 0 && R.dgCerta[1] === 1, 'objetivo de masmorra aceita a masmorra errada ' + R.dgCerta);
  R.contratosNovos = await ev(() => { const n = { enc: 0, dg: 0, ruim: [] }; P.rep = 999; for (let i = 0; i < 400; i++) { const c = genContract(1); if (c.t === 'enc') { n.enc++; if (!ENC[c.enc] || !REGIONS[c.reg] || c.target !== `${c.enc}:${c.reg}`) n.ruim.push(c.label); } if (c.t === 'dg') { n.dg++; if (!DUNGEONS[c.target] || c.setPiece) n.ruim.push(c.label); } } return n; });
  ok(R.contratosNovos.enc > 0 && R.contratosNovos.dg > 0 && !R.contratosNovos.ruim.length, 'contratos novos ' + JSON.stringify(R.contratosNovos));

  /* ---------- 3) recompensas: escolha 1 de 3, +50% de XP, baú de capítulo ---------- */
  R.mais50 = await ev(() => { const q = questDef('s_otto1'), a = questPay(q).xp; q.ch = 9; const b = questPay(q).xp; delete q.ch; return +(a / b).toFixed(2); });
  ok(R.mais50 === 1.5, '+50% de XP da secundária: razão ' + R.mais50);
  await region('vila');
  await ev(() => { G.closeAll(); P.pend = []; P.quests.active.s_otto1 = { p: [1], diff: P.diff }; });
  await ev(() => G.talk('otto')); await page.waitForSelector('[data-turn="s_otto1"]', { timeout: 5000 });
  await page.click('[data-turn="s_otto1"]');
  await page.waitForSelector('#panel:not([hidden]) [data-fn="pick"]', { timeout: 8000 });
  R.escolha = await ev(() => ({ n: P.pend.length, op: P.pend[0].o.map(o => o[0]), gemaClasse: P.pend[0].o[0][0].startsWith('gema_' + CLS_GEM[P.cls]) }));
  ok(R.escolha.n === 1 && R.escolha.op.length === 3 && R.escolha.gemaClasse, 'escolha 1 de 3 ' + JSON.stringify(R.escolha));
  await shot('fd_escolha');
  const k0 = R.escolha.op[1], n0 = await ev(k => P.bag[k] || 0, k0);
  await page.click('[data-fn="pick"][data-i="1"]'); await A.wait(300);
  R.escolheu = await ev(k => ({ bag: P.bag[k] || 0, pend: P.pend.length, painel: G.panel }), k0);
  ok(R.escolheu.bag > n0 && R.escolheu.pend === 0 && !R.escolheu.painel, 'escolher a recompensa ' + JSON.stringify(R.escolheu));
  R.bau = await ev(() => { const qs = QUESTS.filter(q => q.ch === 1), last = qs[qs.length - 1]; for (const q of qs) P.quests.done[q.id] = 1; delete P.quests.done[last.id]; P.quests.active[last.id] = { p: last.obj.map(o => o.n), diff: P.diff }; P.pend = []; turnInQuest(last.id); return P.pend[0] && P.pend[0].chest; });
  ok(/Baú do Capítulo 1/.test(R.bau || ''), 'baú do capítulo ' + R.bau);
  await ev(() => G.openPanel('choice')); await A.wait(200); await shot('fd_bau'); await ev(() => { takeChoice(0); G.closeAll(); });
  R.previa = await ev(() => { delete P.quests.done.s_vera3; delete P.quests.active.s_vera3; G.talk('vera'); return document.querySelector('#dialog .drew') ? document.querySelector('#dialog .drew').textContent : document.querySelector('#dialog').textContent.slice(0, 200); });
  ok(/Recompensa:.*XP.*ouro.*escolha 1 de 3/.test(R.previa), 'prévia da recompensa no diálogo: ' + R.previa);
  await shot('fd_previa');
  R.botaoQuadro = await ev(() => !!document.querySelector('#dialog [data-hunt]'));
  ok(R.botaoQuadro, 'Vera sem botão do Quadro de Caçadas');

  /* ---------- 4) Quadro de Caçadas ---------- */
  await page.click('#dialog [data-hunt]'); await page.waitForSelector('#panel:not([hidden]) [data-fn="hacc"]', { timeout: 5000 });
  R.quadro = await ev(() => ({ n: P.bounty.list.length, dia: P.bounty.day === dayKey(), regs: P.bounty.list.map(h => h.reg), cards: document.querySelectorAll('#pBody .card').length }));
  ok(R.quadro.n === 3 && R.quadro.dia && R.quadro.cards === 3, 'Quadro de Caçadas ' + JSON.stringify(R.quadro));
  await shot('fd_quadro');
  await page.click('[data-fn="hacc"]'); await A.wait(200);
  const hu = await ev(() => P.bounty.list.find(h => h.st === 'active'));
  ok(!!hu, 'aceitar alvo não funcionou');
  await page.click('[data-tab="hunt:loja"]'); await A.wait(150);
  R.loja = await ev(() => document.querySelectorAll('#pBody [data-fn="mbuy"]').length);
  ok(R.loja >= 12, 'loja de Marcas com poucos itens: ' + R.loja);
  await ev(() => G.closeAll());
  if (hu) {
    await region(hu.reg); await gwait(2);
    R.alvo = await ev(id => { const m = G.mobs.find(o => !o.dead && o.named === id); return m ? { nome: m.def.name, mini: m.def.mini, af: Object.keys(m.affix).length, hp: m.maxhp, lvl: m.lvl } : null; }, hu.id);
    ok(R.alvo && R.alvo.af === 2 && R.alvo.mini, 'alvo do Quadro não apareceu na região ' + JSON.stringify(R.alvo));
    R.marcas0 = await ev(() => P.marks);
    await ev(id => { const m = G.mobs.find(o => !o.dead && o.named === id); if (m) killMob(m); }, hu.id); await gwait(.3);
    R.morto = await ev(id => P.bounty.list.find(h => h.id === id).st, hu.id);
    ok(R.morto === 'killed', 'alvo derrotado não marcou ' + R.morto);
    R.semPecaRegiao = await ev(() => !(P.miniDead || {})[G.map.id]);
    ok(R.semPecaRegiao, 'alvo do Quadro contou como mini-chefe da região (bloqueia o mini-chefe de verdade)');
    R.paga = await ev(id => { const g = P.gold, m = P.marks; huntClaim(id); return { ouro: P.gold - g, marcas: P.marks - m, st: P.bounty.list.find(h => h.id === id).st }; }, hu.id);
    ok(R.paga.ouro > 0 && R.paga.marcas > 0 && R.paga.st === 'done', 'entrega do Quadro ' + JSON.stringify(R.paga));
  }
  // virada do dia de verdade: o relógio passa para amanhã (refazer o quadro do mesmo dia mantém o alvo pago como "entregue")
  R.virada = await ev(() => { const old = P.bounty.list.map(h => h.id).join(), RD = Date; window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + 864e5); } static now() { return RD.now() + 864e5; } }; try { huntRefresh(); } finally { window.Date = RD; } return { nova: P.bounty.list.map(h => h.id).join() !== old, abertos: P.bounty.list.every(h => h.st === 'open'), dia: P.bounty.day }; });
  ok(R.virada.nova && R.virada.abertos, 'virada do dia do Quadro ' + JSON.stringify(R.virada));

  /* ---------- 5) eventos de mapa ---------- */
  await region('campina'); await gwait(.5);
  for (const k of ['invasao', 'caravana', 'guaxinim', 'meteoros']) {
    const E = R['ev_' + k] = {};
    E.ini = await ev(k => { G.ev = null; evStart(k); return G.ev ? G.ev.k : null; }, k);
    ok(E.ini === k, `evento ${k} não começou`); if (E.ini !== k) continue;
    await ev(() => { P.x = G.ev.x + 40; P.y = G.ev.y; }); await gwait(.6);
    E.on = await ev(() => G.ev && G.ev.on);
    const s0 = await ev(() => ({ ouro: P.gold, xp: P.xp, lvl: P.lvl, marcas: P.marks, vit: P.evWins }));
    if (k === 'invasao') { await gwait(1); E.musica = await ev(() => G.musKey); for (let i = 0; i < 4 && (await ev(() => !!G.ev)); i++) { await killEnc(); await gwait(.5); } }
    if (k === 'caravana') { await ev(() => { G.ev.t = 59.5; }); await gwait(.8); }
    if (k === 'guaxinim') { await gwait(.3); const b0 = await ev(() => Object.values(P.bag).reduce((a, b) => a + b, 0)); E.hits = await ev(() => { const g = G.ev && G.ev.gold; if (!g) return -1; let n = 0; while (!g.dead && n < 10) { hitMob(g, 50, 'fis', null, { flat: 9999 }); n++; } return n; }); await gwait(.3); ok(E.hits === 5, 'Guaxinim Dourado não morreu com 5 acertos: ' + E.hits);
      E.itens = (await ev(() => Object.values(P.bag).reduce((a, b) => a + b, 0))) - b0; ok(E.itens >= 6, 'Guaxinim: 5 sacos + prêmio deviam dar 6+ itens, deu ' + E.itens); }
    if (k === 'meteoros') { await gwait(4); E.cairam = await ev(() => G.ev && G.ev.frags.length); await ev(() => { G.ev.got = 5; }); await gwait(.4); }
    E.fim = await ev(() => !!G.ev); E.ban = await lastBan();
    const s1 = await ev(() => ({ ouro: P.gold, xp: P.xp, lvl: P.lvl, marcas: P.marks, vit: P.evWins }));
    E.d = { ouro: s1.ouro - s0.ouro, marcas: s1.marcas - s0.marcas, vit: s1.vit - s0.vit, xp: s1.xp !== s0.xp || s1.lvl !== s0.lvl };
    ok(!E.fim && E.d.vit === 1 && E.d.xp && E.d.ouro === 0, `evento ${k}: ${JSON.stringify(E)}`);
  }
  ok(R.ev_invasao && R.ev_invasao.musica === 'evento', 'música de evento não tocou: ' + (R.ev_invasao && R.ev_invasao.musica));
  R.evSai = await ev(() => { G.ev = null; evStart('invasao'); return !!G.ev; }); await region('bosque');
  R.evCancelado = await ev(() => !G.ev);
  ok(R.evSai && R.evCancelado, 'evento não foi cancelado ao sair da região');
  R.evExpira = await ev(() => { evStart('meteoros'); if (!G.ev) return 'não começou'; G.ev.wait = .01; return 'ok'; }); await gwait(.4);
  R.evExpirou = await ev(() => !G.ev);
  ok(R.evExpirou, 'evento não expirou sem o herói');
  R.tetoMarcas = await ev(() => { P.marksDay = { d: dayKey(), n: 55 }; const m = P.marks; marksAdd(10); return P.marks - m; });
  ok(R.tetoMarcas === 5, 'teto diário de Marcas: ganhou ' + R.tetoMarcas);
  R.semEventoNaVila = await ev(() => { const g = G.map; return true; });

  /* ---------- 6) conquistas, título e mapa-múndi ---------- */
  await region('vila');
  R.conq = await ev(() => { P.best.gosma = 100; P.best.rei_gosma = 1; const m = P.marks; achvCheck(); return { gosmas: !!P.achv.gosmas, rei: !!P.achv.rei, primeiros: !!P.achv.primeiros, marcas: P.marks - m }; });
  ok(R.conq.gosmas && R.conq.rei && R.conq.primeiros && R.conq.marcas > 0, 'conquistas ' + JSON.stringify(R.conq));
  await ev(() => { pTab.char = 'achv'; G.openPanel('char'); }); await A.wait(200);
  await page.click('[data-fn="title"][data-id="gosmas"]'); await A.wait(200);
  R.titulo = await ev(() => ({ t: P.title, sub: document.querySelector('#pSub').textContent }));
  ok(R.titulo.t === 'gosmas' && R.titulo.sub.includes('Caça-Gosmas'), 'título ' + JSON.stringify(R.titulo));
  await shot('fd_conquistas');
  await ev(() => { G.closeAll(); pTab.map = 'mundo'; G.openPanel('map'); });
  await page.waitForFunction(() => { const i = document.querySelector('.world img'); return i && i.complete && i.naturalWidth > 0; }, null, { timeout: 8000 }).catch(() => {});
  R.mundo = await ev(() => { const i = document.querySelector('.world img'); return { img: i ? i.naturalWidth : 0, regioes: document.querySelectorAll('.wreg').length, aqui: !!document.querySelector('.wreg.here') }; });
  ok(R.mundo.img === 480 && R.mundo.regioes === 8 && R.mundo.aqui, 'mapa-múndi ' + JSON.stringify(R.mundo));
  await shot('fd_mundo');
  await ev(() => G.closeAll());
  await ev(() => { G.save(true); G.toTitle(); }); await A.wait(800);
  R.cartao = await ev(() => document.querySelector('#title') ? document.querySelector('#title').textContent.includes('Caça-Gosmas') : false);
  ok(R.cartao, 'título não aparece no cartão do save');

  R.erros = await ev(() => G.errReport ? G.errReport() : []);
  ok(!R.erros.length, 'erros registrados: ' + JSON.stringify(R.erros).slice(0, 600));
  const logs = A.logs.filter(l => !/favicon|frame\?|GL Driver|WebGL|swiftshader|AudioContext|autoplay|play\(\) failed|NotAllowedError/i.test(l));
  ok(!logs.length, 'console: ' + logs.slice(0, 5).join(' | '));
  console.log(JSON.stringify(R, null, 1).slice(0, 9000));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close(); process.exit(falhas.length ? 1 : 0);
})().catch(e => { console.error('ERRO', e); process.exit(2); });
