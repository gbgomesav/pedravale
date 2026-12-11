// Robô que joga de verdade uma escolta ou uma defesa (ajuste 10/12/2026, item 15) e mede tempo, medalha,
// menor vida do cavalo de carga / totem, quedas, poções, golpes recebidos e XP.
// uso: node tests/audit/encontro_bot.js classe tipo nivel [dificuldade] [poções]
//   tipo: escolta (Otto, Campina), escolta2 (Otto, Deserto), defesa (Íris, Pântano)
// O herói recebe o melhor equipamento comum permitido no nível (como no robô de masmorra). Servidor do docs/ na porta 8790.
// Entre as emboscadas o robô segue o mercador; na defesa volta para perto do totem quando não há monstro do encontro vivo.
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'esp', tipo = 'escolta', L = '5', diff = 'normal', pots = '5'] = process.argv.slice(2);
const CASOS = { escolta: ['s_otto1', 'campina'], escolta2: ['s_otto2', 'deserto'], defesa: ['s_iris3', 'pantano'] };
(async () => {
  const [qid, reg] = CASOS[tipo], k = tipo.replace(/\d$/, '');
  const g = await start(cls, { diff: diff === 'normal' ? null : diff });
  const { ev, page } = g;
  await page.addScriptTag({ content: BOT });
  await ev(([L, pots]) => {
    for (let l = 1; l < L; l++) { P.lvl++; P.points++; P.free += 3; } AUTO.spend();
    const best = {};
    for (const [k, d] of Object.entries(GEAR)) if (!/^(sx_|u_)/.test(k) && !d.fx && d.lvl <= P.lvl && (!d.cls || d.cls === P.cls) && ['arma', 'cabeca', 'corpo', 'pes'].includes(d.slot) && (!best[d.slot] || GEAR[best[d.slot]].lvl < d.lvl)) best[d.slot] = k;
    for (const k of Object.values(best)) equip(giveGear(k, 0).uid);
    calcStats(); P.bag.pocao_vida = pots; P.hp = P.st.hp; P.mp = P.st.mp;
    window.XPSUM = 0; const g0 = gainXP; gainXP = (n, ...a) => { window.XPSUM += n; return g0(n, ...a); };
    window.ENCLOG = null; const e0 = encEnd;
    encEnd = (ok, why) => { const E = G.enc; if (E) window.ENCLOG = { ok, why: why || '', t: Math.round(E.t), par: E.par, minObj: E.obj ? Math.round(E.obj.minHp ?? 100) : null, minHero: Math.round((E.minHero ?? 1) * 100) }; return e0(ok, why); };
    window.__ban = []; const b = G.banner; G.banner = (a, s) => { window.__ban.push(a + ' | ' + s); return b(a, s); };
    window.DANO = []; const l0 = encLure; encLure = (m, dt) => { const O = m.encGo, h0 = O && O.hp, r = l0(m, dt); if (O && O.hp < h0 && window.DANO.length < 60) window.DANO.push({ t: Math.round(G.enc ? G.enc.t : -1), tipo: m.type, elite: !!m.elite, st: m.state, dMob: Math.round(m.dp), dHeroiObj: Math.round(Math.hypot(P.x - O.x, P.y - O.y)), hp: O.hp }); return r; }; // quem bate no objeto e onde o herói estava
  }, [+L, +pots]);
  await ev(id => { delete P.quests.done[id]; P.quests.active[id] = { p: questDef(id).obj.map(() => 0), diff: P.diff }; }, qid);
  await g.region(reg, 'way'); await g.gwait(.6);
  const spot = await ev(k => { const of = encOffers().find(o => o.k === k), s = of && offerSpot(of); if (s) { P.x = s.x + 10; P.y = s.y + 6; } return s; }, k);
  if (!spot) { console.log('FALHA: oferta não apareceu em', reg); await g.close(); process.exit(1); }
  await g.gwait(.3);
  const ini = await ev(k => { const o = advInts().find(x => x.text === ENC[k].start); if (!o) return 'sem oferta'; o.fn(); return G.enc ? G.enc.k : 'não começou'; }, k);
  if (ini !== k) { console.log('FALHA: o encontro não começou:', ini); await g.close(); process.exit(1); }
  const plano = await ev(() => ({ par: G.enc.par, caminho: G.enc.path ? G.enc.path.length : 0, P: { lvl: P.lvl, hp: Math.round(P.st.hp), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), spd: Math.round(P.st.spd) } }));
  console.log('PLANO', cls, tipo, reg, diff, 'L' + L, JSON.stringify(plano));
  const guarda = (process.env.ESTRATEGIA || (tipo === 'defesa' ? 'guarda' : 'caca')) === 'guarda'; // guarda: luta perto do totem (como um jogador faria); caca: corre atrás de cada monstro
  console.log('ESTRATEGIA', guarda ? 'guarda' : 'caca');
  await ev(g => BOT.start({
    radius: 420, potAt: .35,
    focus: m => { const E = G.enc, near = m.state !== 'idle' && m.state !== 'return' && Math.hypot(m.x - P.x, m.y - P.y) < 90; if (!E || m.encId !== E.id) return near; if (!g || !E.obj) return true; return near || Math.hypot(m.x - E.obj.x, m.y - E.obj.y) < 120; },
    idle: () => { const E = G.enc; if (!E) return null; return E.k === 'escolta' ? { x: E.npc.x, y: E.npc.y + 4, r: 36 } : { x: E.obj.x, y: E.obj.y + 14, r: 30 }; }
  }), guarda);
  let fim = null;
  for (let n = 0; n < 1400; n++) { // até ~11 min de jogo
    await g.gwait(.5);
    const s = await ev(() => ({ t: G.enc ? Math.round(G.enc.t) : null, enc: !!G.enc, dead: P.dead, hp: Math.round(P.hp / P.st.hp * 100), obj: G.enc && G.enc.obj ? Math.round(G.enc.obj.hp) : null, vivos: G.enc ? encAlive(G.enc.id) : 0, pi: G.enc && G.enc.path ? `${G.enc.pi}/${G.enc.path.length}` : null, onda: G.enc && G.enc.wave, mapa: G.map.id }));
    if (n % 20 === 0) console.log('t', s.t, 'herói', s.hp + '%', 'objeto', s.obj, 'vivos', s.vivos, s.pi || ('onda ' + s.onda));
    if (s.dead || !s.enc) { fim = s; break; }
  }
  const st = await ev(() => BOT.stop());
  const R = await ev(() => ({ log: window.ENCLOG, banner: window.__ban.filter(x => /Medalha/.test(x)).slice(-1)[0] || '', xp: Math.round(window.XPSUM), quedas: P.stats.deaths || 0, encDone: P.encDone }));
  const med = (R.banner.match(/Medalha: (\w+)/) || [])[1] || (fim && fim.dead ? 'caiu' : 'nenhuma');
  const out = { classe: cls, tipo, nivel: +L, dif: diff, ok: !!(R.log && R.log.ok), medalha: med, tempo: R.log ? R.log.t : null, par: plano.par, menorObjeto: R.log ? R.log.minObj : null, menorHeroi: R.log ? R.log.minHero : null, caiu: !!(fim && fim.dead), pocoes: st.pots, dano: Math.round(st.dmgTaken), abates: st.kills, xp: R.xp, preso: st.stuckT, motivo: R.log ? R.log.why : '' };
  console.log('RESULTADO', JSON.stringify(out));
  if (process.env.DIAG) console.log('DANO_NO_OBJETO', JSON.stringify(await ev(() => window.DANO)));
  const errs = await ev(() => G.errReport ? G.errReport() : []); if (st.err) console.log('ERRO DO ROBÔ', st.err);
  if (errs.length || g.logs.some(l => l.startsWith('pageerror'))) console.log('ERROS', JSON.stringify(errs).slice(0, 600), g.logs.filter(l => l.startsWith('pageerror')).slice(0, 3).join(' | '));
  await g.close();
})().catch(e => { console.error('ERRO', e); process.exit(1); });
