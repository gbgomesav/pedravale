// Fase A da rodada de 10 ajustes: Lich não fica imune, conjurar andando, contratos sem NaN, minimapa verde.
const { start } = require('./lib');
(async () => {
  const out = {};
  const g = await start('mag', {});
  await g.ev(() => { P.lvl = 25; P.ranks.meteoro = 1; calcStats(); P.hp = P.st.hp = 1e9; P.mp = P.st.mp = 1e4; });
  // 6: contratos
  await g.ev(() => { refreshContracts(true); for (const c of P.contracts.offers.slice(0, 3)) acceptContract(c.id); G.openPanel('quests'); });
  await g.wait(300);
  out.contratos = await g.ev(() => { const t = document.getElementById('pBody').innerText; return { nan: /NaN|undefined/.test(t), linhas: t.split('\n').filter(l => l.includes('XP ·')).slice(0, 3) }; });
  await g.ev(() => G.closeAll());
  // 2: Meteoro andando
  await g.region('campina');
  out.meteoro = await g.ev(() => new Promise(res => {
    const m = window.__pv.makeMob('javali', 1, P.x + 80, P.y, {}); m.maxhp = m.hp = 1e6;
    const hp0 = m.hp; P.cds.meteoro = 0; const ok = window.__pv.tryCast('meteoro');
    const y0 = P.y; G.keys.KeyS = true;
    setTimeout(() => { G.keys.KeyS = false; res({ iniciou: ok, andou: Math.round(P.y - y0), aindaConjurando: !!P.casting, lancou: (P.cds.meteoro || 0) > 0, mastery: P.mast.meteoro && P.mast.meteoro.x }); }, 3000);
  }));
  // 9: Lich
  await g.region('ruinas');
  const lich = async (cena) => g.ev(async cena => {
    const b = G.boss; P.x = b.home.x + 60; P.y = b.home.y; P.hp = 1e9;
    const wait = s => new Promise(r => { const t0 = G.time; const k = setInterval(() => { if (G.time - t0 >= s) { clearInterval(k); r(); } }, 50); });
    await wait(.5); b.hp = b.maxhp * .6; await wait(.8);
    const r = { protegido: b.invuln, filacterios: (b.phyl || []).length };
    if (cena === 'volta') { b.state = 'return'; for (const f of b.phyl) window.__pv.hitMob(f, 1e6, 'mag'); await wait(.3); r.durante = b.invuln; }
    if (cena === 'preso') { b.state = 'return'; b.x = b.home.x + 100; b.y = b.home.y + 40; const sm = moveMob; window.moveMob = () => false; await wait(4); r.posTravado = Math.round(Math.hypot(b.x - b.home.x, b.y - b.home.y)); r.estado = b.state; r.fase = b.phase; r.invulnAposReset = b.invuln; r.filactAposReset = G.mobs.filter(o => !o.dead && o.phylOf).length; }
    if (cena === 'some') { for (const f of b.phyl) despawnMob(f); await wait(.3); }
    await wait(.5); r.depois = b.invuln; return r;
  }, cena);
  out.lich_volta = await lich('volta');
  await g.region('vila'); await g.region('ruinas');
  out.lich_some = await lich('some');
  await g.region('vila'); await g.region('ruinas');
  out.lich_preso = await lich('preso');
  // 7: minimapa verde no NPC com missão pronta
  await g.region('vila');
  out.mini = await g.ev(() => { const id = Object.keys(P.quests.active)[0] || 'c1_chegada'; if (!P.quests.active[id]) acceptQuest && acceptQuest(id); const q = questDef(id); const a = P.quests.active[id]; q.obj.forEach((o, i) => a.p[i] = o.n); return { id, pronto: questDone(id), marca: npcMark(q.giver) }; });
  await g.wait(800); await g.shot('faseA_mini');
  out.erros = g.logs.filter(l => !l.includes('GL Driver'));
  console.log(JSON.stringify(out, null, 1));
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
