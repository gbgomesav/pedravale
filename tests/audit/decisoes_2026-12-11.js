// Conferência das decisões aceitas pelo dono em 11/12/2026 (P1, P2, P3, P4, D6 e, depois, P6), direto no jogo.
// uso: PV_PORT=8790 node decisoes_2026-12-11.js   (imprime OK/FALHA por item e grava capturas em shots/)
const { start } = require('./lib');
const res = []; const ok = (k, cond, info) => { res.push([k, !!cond, info]); console.log((cond ? 'OK    ' : 'FALHA ') + k + (info !== undefined ? ' · ' + JSON.stringify(info) : '')); };
const god = () => { P.inv = 1e6; P.hp = P.st.hp; for (const k of Object.keys(P.status || {})) delete P.status[k]; };
async function lvl(g, L) { await g.ev(L => { for (let l = 1; l < L; l++) { P.lvl++; P.points++; P.free += 3; } calcStats(); P.hp = P.st.hp; }, L); }
async function arena(g, reg, dx = 110) { // herói perto do chefe, comuns em volta removidos
  await g.region(reg, 'way');
  await g.ev(dx => { const A = G.map.arena, ax = A.x * 16 + 8, ay = A.y * 16 + 8; for (const m of G.mobs) if (!m.def.boss && Math.hypot(m.x - ax, m.y - ay) < 400) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } P.x = ax - dx; P.y = ay; if (blocked(P.x, P.y, 5)) P.x = ax - 60; G.scene.camX = P.x; G.scene.camY = P.y; }, dx);
  await g.ev(god);
}
(async () => {
  /* ---------- P1: Mãe-Aranha (aviso de 0,8 s antes das poças; vida ×4,0) ---------- */
  {
    const g = await start('esp'); await lvl(g, 12); await arena(g, 'bosque', 70);
    const hp = await g.ev(() => ({ hpx: G.boss.hpx, maxhp: G.boss.maxhp, conta: mobStats('mae_aranha', G.boss.lvl).maxhp, base: mobStats('mae_aranha', G.boss.lvl, null, 1).maxhp }));
    ok('P1 vida da Mãe-Aranha ×4,0', hp.hpx === 4 && hp.maxhp === hp.conta && Math.abs(hp.maxhp / hp.base - 4) < .01, hp);
    // registra cada criação de aviso e de poça a partir daqui
    await g.ev(() => { window.REG = []; const oT = tele, oA = area; tele = function (k, o) { const T = oT.apply(this, arguments); if (o && o.r === 22 && o.color === 0x9be15d) REG.push(['aviso', +G.time.toFixed(2), o.life]); return T; }; area = function (o) { const A = oA.apply(this, arguments); if (o && o.r === 22 && o.color === 0x9be15d) REG.push(['poça', +G.time.toFixed(2)]); return A; }; G.boss.state = 'chase'; G.boss.poolT = .01; });
    for (let i = 0; i < 30; i++) { await g.wait(100); await g.ev(god); }
    const reg = await g.ev(() => REG);
    const av = reg.filter(r => r[0] === 'aviso'), po = reg.filter(r => r[0] === 'poça');
    ok('P1 duas poças avisadas com 0,8 s', av.length >= 2 && av.every(r => r[2] === .8) && po.length >= 2 && po[0][1] - av[0][1] >= .75, reg.slice(0, 6));
    await g.close();
  }
  /* ---------- P2: Senhor das Chamas (fase 2: cone de 3 bolas e lava a cada 12 s) ---------- */
  {
    const g = await start('esp'); await lvl(g, 30); await arena(g, 'vulcao', 105);
    await g.ev(() => { const m = G.boss; m.hp = m.maxhp * .5; m.state = 'chase'; m.cd = 0; window.CONE = []; window.LAVA = []; const oS = shoot; shoot = function (o) { const r = oS.apply(this, arguments); if (o && o.src === G.boss && o.fx === 'p_fire') CONE.push(+G.time.toFixed(2)); return r; }; const oT = tele; tele = function (k, o) { const T = oT.apply(this, arguments); if (k === 'cone' && o.owner === G.boss) CONE.push('arco ' + o.arc); if (k === 'circle' && o.r === 14 && o.color === 0xff5a2a) LAVA.push(+G.time.toFixed(2)); return T; }; });
    for (let i = 0; i < 160; i++) { await g.wait(100); await g.ev(() => { P.inv = 1e6; P.hp = P.st.hp; for (const k of Object.keys(P.status || {})) delete P.status[k]; const m = G.boss; if (m.hp < m.maxhp * .4) m.hp = m.maxhp * .5; if (m.split) m.split = null; }); }
    const r = await g.ev(() => ({ cone: CONE, lava: LAVA, ph: G.boss.phase }));
    // agrupa as bolas por disparo (mesmo instante)
    const shots = {}; for (const c of r.cone) if (typeof c === 'number') shots[c] = (shots[c] || 0) + 1;
    const ns = Object.values(shots), arcs = r.cone.filter(c => typeof c === 'string');
    ok('P2 cone com 3 bolas na fase 2', r.ph >= 1 && ns.length >= 1 && ns.every(n => n === 3) && arcs.every(a => a === 'arco 0.34'), { fase: r.ph + 1, bolasPorDisparo: ns, avisos: arcs.slice(0, 3) });
    const lv = []; for (let i = 0; i < r.lava.length; i += 2) lv.push(r.lava[i]); const gaps = lv.slice(1).map((t, i) => +(t - lv[i]).toFixed(1));
    ok('P2 lava a cada 12 s', gaps.length >= 1 && gaps.every(x => x >= 11.8 && x <= 12.4), { lava: r.lava, intervalos: gaps });
    const st = await g.ev(() => ({ defv: G.boss.defv, res: G.boss.res, dado: MOBS.senhor_chamas.def }));
    ok('P6 Senhor das Chamas com defesa física 50 e resistência mágica 24', st.defv === 50 && st.res === 24 && st.dado === 50, st);
    await g.close();
  }
  /* ---------- P3: Rei Gosma (círculo do pouso visível até o impacto) ---------- */
  {
    const g = await start('esp'); await lvl(g, 6); await arena(g, 'campina', 80);
    await g.ev(() => { window.HOP = []; const o = AI.boss_gosma; AI.boss_gosma = function (m, dt) { const st0 = m.state; o.apply(this, arguments); if (m.state === 'wind' && st0 !== 'wind') window.TK = m.tk; if (window.TK && (st0 === 'hop' || m.state === 'hop')) HOP.push([st0, m.state, G.tele.includes(window.TK) && !window.TK.cancel]); }; G.boss.state = 'chase'; G.boss.cd = 0; });
    for (let i = 0; i < 25; i++) { await g.wait(100); await g.ev(god); }
    const h = await g.ev(() => HOP);
    const during = h.filter(x => x[0] === 'hop' && x[1] === 'hop'), land = h.find(x => x[0] === 'hop' && x[1] !== 'hop');
    ok('P3 círculo presente durante todo o pulo', during.length >= 5 && during.every(x => x[2]), { quadros: during.length, comCirculo: during.filter(x => x[2]).length });
    ok('P3 círculo some no impacto', land && land[2] === false, land);
    await g.close();
  }
  /* ---------- P4: mira ignora o Espectro intangível (Guerreiro e Arqueiro); Mago igual ---------- */
  for (const cls of ['arq', 'esp', 'mag']) {
    const g = await start(cls); await lvl(g, 21); await g.region('ruinas', 'way');
    const r = await g.ev(() => {
      for (const m of G.mobs) if (Math.hypot(m.x - P.x, m.y - P.y) < 500) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); }
      const free = (dx, dy) => { for (let k = 0; k < 40; k++) { const x = P.x + dx * (1 + k * .05), y = P.y + dy; if (!blocked(x, y, 6)) return [x, y]; } return [P.x + dx, P.y + dy]; };
      const [ex, ey] = free(36, 0), [ox, oy] = free(70, 10);
      const e = makeMob('espectro', 21, ex, ey), o = makeMob('esq_arco', 21, ox, oy);
      for (const m of [e, o]) { m.state = 'idle'; m.stun = 999; }
      e.intangible = true; e.phT = 999; P.face = 0;
      const a = nearestMob(200); o.dead = true; const b = nearestMob(200); e.intangible = false; const c = nearestMob(200);
      e.dead = true;
      return { comOutro: a && a.type, sozinho: b && b.type, tangivel: c && c.type };
    });
    if (cls === 'mag') ok('P4 Mago continua mirando no mais perto', r.comOutro === 'espectro' && r.sozinho === 'espectro', r);
    else ok(`P4 ${cls === 'arq' ? 'Arqueiro' : 'Guerreiro'} pula o Espectro intangível`, r.comOutro === 'esq_arco' && r.sozinho === 'espectro' && r.tangivel === 'espectro', r);
    await g.close();
  }
  /* ---------- D6: nível recomendado nas missões e contratos de chefe ---------- */
  {
    const g = await start('mag'); await lvl(g, 9);
    await g.ev(() => { for (const q of QUESTS) { if (q.id === 'c2_mae') break; if (q.ch && q.ch <= 2) P.quests.done[q.id] = 1; } G.save && G.save(true); });
    await g.ev(() => G.talk('vera')); await g.wait(400);
    const dlg = await g.ev(() => document.querySelector('#dialog .drew') ? document.querySelector('#dialog .drew').textContent : '');
    await g.shot('d6_dialogo');
    ok('D6 diálogo da missão mostra o nível recomendado', /Nível recomendado: 12/.test(dlg) && /você está no 9/.test(dlg), dlg);
    await g.ev(() => { document.querySelector('[data-acceptq="c2_mae"]').click(); }); await g.wait(300);
    await g.ev(() => { G.closeAll(); P.contracts.offers.unshift({ id: 'teste1', t: 'cboss', target: 'lich', n: 1, prog: 0, stars: 5, label: `Derrote ${MOBS.lich.name}`, ...starReward(5, 4, 1, 'ruinas') }); G.openPanel('quests'); }); await g.wait(300);
    const pq = await g.ev(() => $('pBody').textContent); await g.shot('d6_missoes');
    ok('D6 painel de missões mostra a etiqueta', /Nível recomendado 12/.test(pq), pq.slice(0, 160));
    await g.ev(() => { G.closeAll(); G.openPanel('contracts'); }); await g.wait(300);
    const pc = await g.ev(() => $('pBody').textContent); await g.shot('d6_contratos');
    ok('D6 contrato de chefe mostra o nível recomendado', /Derrote Lich das Ruínas ×1 Nível recomendado 25/.test(pc.replace(/\s+/g, ' ')), (pc.match(/Derrote Lich[^D]{0,60}/) || [''])[0]);
    const errs = g.logs.filter(l => /pageerror|TypeError|ReferenceError/.test(l)); ok('D6 sem erros na página', !errs.length, errs.slice(0, 3));
    await g.close();
  }
  const bad = res.filter(r => !r[1]); console.log(`\nRESUMO ${res.length - bad.length}/${res.length} OK` + (bad.length ? ' · falhas: ' + bad.map(b => b[0]).join('; ') : ''));
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error('ERRO', e); process.exit(2); });
