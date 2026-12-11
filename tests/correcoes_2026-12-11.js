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

  R.erros = await ev(() => G.errReport ? G.errReport() : []);
  ok(!R.erros.length, 'erros do jogo: ' + JSON.stringify(R.erros).slice(0, 300));
  console.log(JSON.stringify(R, null, 1));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close(); process.exit(falhas.length ? 1 : 0);
})().catch(e => { console.error('ERRO', e); process.exit(1); });
