// Confere as correções da avaliação MMORPG (10/12/2026) no jogo rodando.
// uso: node correcoes_2026-12-10.js   (servidor em 8790 ou PV_PORT)
const { start } = require('./lib');
(async () => {
  const g = await start('esp'); const R = {};
  R.b2_contrato = await g.ev(() => {
    P.lvl = 20; P.diff = 'facil'; const c = genContract(1, 4); c.prog = c.n; const a = contractPay(c);
    P.diff = 'pesadelo'; const b = contractPay(c); P.diff = 'normal';
    return { facil: a, trocouParaPesadelo: b, ok: a.gold === b.gold && a.xp === b.xp };
  });
  R.b2_missao = await g.ev(() => {
    const q = QUESTS.find(q => q.rew && q.rew.gold > 0); P.diff = 'facil'; P.quests.active[q.id] = { p: q.obj.map(o => o.n), diff: 'facil' };
    const a = questPay(q, P.quests.active[q.id]); P.diff = 'pesadelo'; const b = questPay(q, P.quests.active[q.id]); delete P.quests.active[q.id]; P.diff = 'normal';
    return { a, b, ok: a.gold === b.gold && a.xp === b.xp };
  });
  R.b3_diarias = await g.ev(() => { P.lvl = 13; let bad = 0; for (let i = 0; i < 3000; i++) { const c = genContract(2, 0, 1); if (c.t === 'cboss' || c.t === 'cmini') bad++; } P.lvl = 1; return { chefeOuMini: bad, ok: bad === 0 }; });
  R.b6_hud = await g.ev(() => { G.streak.n = 10; G.streak.t = 5; updateHUD(); const t = document.getElementById('streak').textContent; G.streak.t = 0; return { texto: t, ok: /\+9% XP/.test(t) }; });
  R.b7_painel = await g.ev(() => { const q = QUESTS[0]; P.quests.active[q.id] = { p: q.obj.map(() => 0), diff: P.diff }; G.openPanel('quests'); const html = document.getElementById('pBody').innerHTML; const p = questPay(q, P.quests.active[q.id]); G.closeAll(); delete P.quests.active[q.id]; return { esperado: p, ok: html.includes(fmt(p.xp) + ' XP') && !html.includes('NaN') && !html.includes('undefined') }; });
  R.b9_save = await g.ev(() => {
    G.save(true); G.save(true); const k = SKEY(P.slot); const good = store.get(k);
    store.set(k, '{quebrado'); const o = loadSlot(P.slot); const usado = slotUsed(P.slot);
    store.set(k, good); return { recuperou: !!(o && o._bak), espacoContaComoUsado: usado, ok: !!(o && o._bak) && usado };
  });
  R.b10_mapa = await g.ev(() => { G.bossDead.rei_gosma = Date.now() - 5 * 60000; G.openPanel('map'); const h = document.getElementById('pBody').innerHTML; G.closeAll(); delete G.bossDead.rei_gosma; return { ok: /volta em 5 min/.test(h) }; });
  R.b11_teto = await g.ev(() => { const g0 = P.gold; P.daily.streak = 29; P.daily.list = [{ t: 'kill', n: 1, prog: 1, stars: 1, rep: 1, items: {}, mult: 2 }]; claimContract(P.daily.list[0], 1); const ganho = P.gold - g0 - P.daily.list[0].gold; return { bonus: ganho, ok: ganho === 350 }; });
  R.b12_barra = await g.ev(() => { P.dodgeCd = 0; dodge(); const m = P.dodgeMax; return { dodgeMax: m, ok: m > 0 }; });
  R.b16_receitas = await g.ev(() => { const cons = JSON.stringify([RECIPES, DISHES]); const falt = ['ferrao', 'cera', 'seiva', 'asa', 'cristal_mana', 'coroa_gosma', 'bagre', 'peixe_cego'].filter(k => !cons.includes('"' + k + '"')); return { semUso: falt, ok: !falt.length }; });
  R.b16_panela = await g.ev(() => { P.bag.cera = 1; P.bag.mel = 1; const n0 = P.known.length; experiment(['cera', 'mel']); return { aprendeu: P.known.includes('hidromel'), ok: P.known.includes('hidromel') && P.known.length === n0 + 1 }; });
  R.erros = await g.ev(() => G.errReport ? G.errReport() : null);
  // B17: investida/esquiva não atravessam a saída do mapa
  await g.region('campina');
  await g.ev(() => { const e = G.map.exits[0]; P.x = e.x * 16 + 8; P.y = e.y * 16 + 8; P.dash = { t: 5, a: 0, speed: 0, roll: 1 }; });
  await g.gwait(.3); const durante = await g.ev(() => G.map.id);
  await g.ev(() => { P.dash = null; const e = G.map.exits[0]; P.x = e.x * 16 + 8; P.y = e.y * 16 + 8; });
  await g.wait(2500); const depois = await g.ev(() => G.map.id);
  R.b17_saida = { durante, depois, ok: durante === 'campina' && depois !== 'campina' };
  console.log(JSON.stringify(R, null, 1));
  console.log('FALHAS:', Object.entries(R).filter(([k, v]) => v && v.ok === false).map(([k]) => k).join(', ') || 'nenhuma', '| logs:', g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 5));
  await g.close();
})();
