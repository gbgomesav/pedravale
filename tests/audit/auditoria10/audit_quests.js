// Auditoria rodada 10 — contratos (NaN/undefined), minimapa (verde/amarelo), "Entregar missão" no mapa grande
const { start } = require('/home/user/pedravale/tests/audit/lib');
const D = __dirname + '/shots/';
(async () => {
  const g = await start('arq', {}); await g.wait(1500);
  const r = await g.ev(() => {
    const out = {};
    P.lvl = 18; P.rep = 800; P.known = Object.keys(DISHES).slice(0, 4); calcStats();
    const all = []; for (let i = 0; i < 60; i++) all.push(genContract(1, (i % 5) + 1, i % 7 === 0));
    // contrato de save antigo: campos xp/gold, sem estrelas, sem mult
    all.push({ id: 'old1', t: 'kill', target: 'rato', n: 10, prog: 10, label: 'Derrote rato (antigo)', xp: 100, gold: 50 });
    all.push({ id: 'old2', t: 'cook', target: P.known[0], prog: 0, label: 'Prepare (antigo sem n)' });
    out.tipos = [...new Set(all.map(c => c.t))];
    P.contracts.active = all; P.daily.list = all.slice(0, 3);
    pTab.q = undefined; G.openPanel('quests'); const t1 = document.getElementById('pBody').innerText;
    G.closeAll(); G.openPanel('contracts'); const t2 = document.getElementById('pBody').innerText; G.closeAll();
    out.questsNaN = (t1.match(/[^\n]*(NaN|undefined)[^\n]*/g) || []).slice(0, 5);
    out.contractsNaN = (t2.match(/[^\n]*(NaN|undefined)[^\n]*/g) || []).slice(0, 5);
    P.contracts.active = []; P.daily.list = [];
    return out;
  });
  console.log(JSON.stringify(r));
  // minimapa: NPC com missão pronta
  const mm = await g.ev(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const npc = G.map.npcs.find(n => npcMark(n.id) === '!');
    const pix = (wx, wy) => { const c = document.getElementById('mini'), x = c.getContext('2d'), k = c.width / 44, X = Math.round((wx / 16 - P.x / 16 + 22) * k), Y = Math.round((wy / 16 - P.y / 16 + 22) * k); return [...x.getImageData(X, Y, 1, 1).data].slice(0, 3); };
    P.x = npc.x * 16 + 40; P.y = npc.y * 16 + 20; await sleep(400);
    const amarelo = pix(npc.x * 16, npc.y * 16);
    // aceita e conclui a primeira missão dessa NPC
    const q = QUESTS.find(q => q.giver === npc.id && questAvailable(q)); acceptQuest(q.id); const a = P.quests.active[q.id]; q.obj.forEach((o, i) => a.p[i] = o.n);
    const samples = []; for (let i = 0; i < 12; i++) { await sleep(130); samples.push(pix(npc.x * 16, npc.y * 16).join(',')); }
    return { npc: npc.id, quest: q.id, mark: npcMark(npc.id), amarelo, verdePisca: samples, canvasW: document.getElementById('mini').width, cssW: document.getElementById('mini').getBoundingClientRect().width };
  });
  console.log(JSON.stringify(mm));
  await g.page.screenshot({ path: D + 'minimapa_verde.png', clip: { x: 730, y: 50, width: 114, height: 110 } });
  await g.region('campina');
  await g.ev(() => G.openPanel('map')); await g.wait(300);
  const lab = await g.ev(() => document.getElementById('pBody').innerText.includes('Entregar missão'));
  await g.page.screenshot({ path: D + 'mapa_entregar.png' });
  console.log('etiqueta Entregar missão no mapa:', lab, 'erros', JSON.stringify(await g.ev(() => G.errReport().map(e => e.m))));
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
