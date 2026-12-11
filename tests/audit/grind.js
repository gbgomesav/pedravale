// caça "natural" a partir do nível N (padrão 1): o robô gasta todos os pontos, equipa o comum (+0) do nível e volta à região se cair
// uso: node grind.js cls diff região segundosDeJogo [nível] [nívelAlvo] [poções]
// env: PV_TANK=0|1|2 (Guerreiro; padrão 2 na caça, 0 = foge de todo aviso como antes), PV_GEAR=0 (sem equipar),
//      PV_ATTRS=INT,INT,VIT (distribuição dos pontos livres)
//      PV_PATCH=arquivo.js (experimento: código carregado na página antes da medição, sem mexer no jogo)
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'esp', diff = 'normal', reg = 'campina', secs = '300', L0 = '1', TL = '99', pots = '0'] = process.argv.slice(2);
const TANK = process.env.PV_TANK !== undefined ? +process.env.PV_TANK : (cls === 'esp' ? 2 : 0), GEARON = process.env.PV_GEAR !== '0';
(async () => {
  const g = await start(cls, { diff: diff === 'normal' ? null : diff });
  if (process.env.PV_ATTRS) await g.ev(([c, a]) => { window.AUTO_ATTRS = { [c]: a.split(',') }; }, [cls, process.env.PV_ATTRS]);
  await g.page.addScriptTag({ content: BOT });
  if (process.env.PV_PATCH) await g.page.addScriptTag({ content: fs.readFileSync(process.env.PV_PATCH, 'utf8') });
  await g.ev(([L0, pots, gear]) => {
    window.GEARON = gear;
    if (L0 > 1) { for (let l = 1; l < L0; l++) { P.lvl++; P.points++; P.free += 3; } }
    if (pots) P.bag.pocao_vida = (P.bag.pocao_vida || 0) + pots;
    AUTO.spend(); if (GEARON) AUTO.gearUp(); P.hp = P.st.hp; P.mp = P.st.mp;
    window.REC = { lv: [], kills: 0, killXp: 0, otherXp: 0, items: 0, gear: 0, hitsPerKill: [], hitsBasic: [], dmgIn: [], deaths: 0, byType: {}, goldStart: P.gold, xpLostDeath: 0, ttk: [] };
    bus.on('level', l => { REC.lv.push([l, +(G.time - REC.t0).toFixed(1), REC.kills]); AUTO.spend(); if (GEARON) AUTO.gearUp(); });
    bus.on('death', () => { (REC.deathLog = REC.deathLog || []).push(REC.lastHits || []); REC.lastHits = []; REC.deaths++; REC.xpLostDeath += P.lostXp || 0; });
    const oHit = hitMob; hitMob = function (m, mult, type, el, o = {}) { if (m && !m.dead) { m._h = (m._h || 0) + 1; if (o.skill === 'basic') m._hb = (m._hb || 0) + 1; if (!m._t0) m._t0 = G.time; } const d = oHit.apply(this, arguments); if (REC.t0) { REC.dmgOut = (REC.dmgOut || 0) + (d || 0); const k = o.skill || 'outro'; REC.bySk = REC.bySk || {}; REC.bySk[k] = (REC.bySk[k] || 0) + (d || 0); } return d; };
    const oKill = killMob; killMob = function (m) { if (m.dead) return; const bs = () => Object.values(P.bag).reduce((a, b) => a + b, 0); const b0 = bs(), g0 = P.gear.length; REC._inKill = 1; oKill.apply(this, arguments); REC._inKill = 0; if (!m.minion) { REC.kills++; REC.items += bs() - b0; REC.gear += P.gear.length - g0; REC.hitsPerKill.push(m._h || 0); REC.hitsBasic.push(m._hb || 0); REC.ttk.push(+(G.time - (m._t0 || G.time)).toFixed(2)); REC.byType[m.type] = (REC.byType[m.type] || 0) + 1; } };
    const oX = gainXP; gainXP = function (n, src) { if (src) REC.killXp += n; else REC.otherXp += n; return oX.apply(this, arguments); };
    const oH = hurtPlayer; hurtPlayer = function () { const d = oH.apply(this, arguments); if (d) { REC.dmgIn.push(d); const mm = arguments[0]; REC.lastHits = (REC.lastHits || []).concat([[+(G.time - (REC.t0 || 0)).toFixed(1), mm && mm.type || '?', d, Math.round(P.hp), mm ? Math.round(Math.hypot(mm.x - P.x, mm.y - P.y)) : -1]]).slice(-6); const n = G.mobs.filter(m => !m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 40 + m.r).length; REC.crowd = REC.crowd || {}; REC.crowd[n] = (REC.crowd[n] || 0) + d; } return d; };
  }, [+L0, +pots, GEARON]);
  await g.region(reg, 'way');
  await g.ev(tank => { REC.t0 = G.time; REC.hp = P.st.hp; BOT.start({ radius: 2500, focus: m => !m.def.boss && !m.def.mini, tank }); REC.mv = 0; REC.atk = 0; REC.cast = 0; REC.idle = 0; REC.cb = 0; setInterval(() => { if (!BOT.on) return; if (P.casting) REC.cast++; else if (G.atkHeld) REC.atk++; else if (G.joy.x || G.joy.y) REC.mv++; else REC.idle++; if (P.combatT < 3) REC.cb++; }, 100); }, TANK);
  const T = +secs; let lastLog = 0, rt0 = Date.now();
  for (let i = 0; ; i++) {
    await g.wait(1000);
    const s = await g.ev(([reg]) => { if (!P.dead && G.map.id !== reg && !G.changing) G.gotoRegion(reg, 'way'); return { t: G.time - REC.t0, lvl: P.lvl, map: G.map.id }; }, [reg]);
    if (s.t - lastLog > 60) { lastLog = s.t; const p = await g.ev(() => ({ t: Math.round(G.time - REC.t0), lvl: P.lvl, xp: P.xp, need: xpNeed(P.lvl), kills: REC.kills, deaths: REC.deaths, hp: Math.round(P.hp) + '/' + P.st.hp, pots: P.bag.pocao_vida || 0 })); console.log('..', JSON.stringify(p)); }
    if (s.t > T || s.lvl >= +TL) break;
    if (Date.now() - rt0 > 1000 * 60 * 15) { console.log('real-time cap'); break; }
  }
  const r = await g.ev(() => {
    const s = BOT.stop(), avg = a => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2) : 0, med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
    const TT = REC.mv + REC.atk + REC.cast + REC.idle || 1, pc = v => Math.round(100 * v / TT);
    return { gameSec: +(G.time - REC.t0).toFixed(0), lvl: P.lvl, xpInLvl: P.xp + '/' + xpNeed(P.lvl), lvTimes: REC.lv, kills: REC.kills, killsPerMin: +(REC.kills / ((G.time - REC.t0) / 60)).toFixed(1), killXp: REC.killXp, otherXp: REC.otherXp, xpPerMin: Math.round(REC.killXp / ((G.time - REC.t0) / 60)),
      hitsPerKillAvg: avg(REC.hitsPerKill), hitsPerKillMed: med(REC.hitsPerKill), basicHitsMed: med(REC.hitsBasic), ttkMed: med(REC.ttk), itemsPerKill: +(REC.items / Math.max(1, REC.kills)).toFixed(2), gearDrops: REC.gear,
      dmgTaken: Math.round(s.dmgTaken), hitsIn: REC.dmgIn.length, avgHitIn: avg(REC.dmgIn), maxHitIn: Math.max(0, ...REC.dmgIn), hpMax: P.st.hp, deaths: REC.deaths, xpLostDeath: REC.xpLostDeath, pots: s.pots, potsLeft: P.bag.pocao_vida || 0, gold: P.gold - REC.goldStart,
      crowdDmg: REC.crowd || {}, deathLog: REC.deathLog || [], casts: s.casts, noRes: s.noRes, dps: Math.round((REC.dmgOut || 0) / (G.time - REC.t0)),
      bySk: Object.fromEntries(Object.entries(REC.bySk || {}).map(([k, v]) => [k, Math.round(100 * v / (REC.dmgOut || 1))])),
      tFrac: { andando: pc(REC.mv), atacando: pc(REC.atk), conjurando: pc(REC.cast), parado: pc(REC.idle), emCombate: pc(REC.cb) },
      st: { hp: P.st.hp, def: Math.round(P.st.def), res: Math.round(P.st.res), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), crit: +P.st.crit.toFixed(2), aspd: +P.st.aspd.toFixed(2), mp: P.st.mp, mpr: +P.st.mpr.toFixed(2), dodge: +P.st.dodge.toFixed(2) },
      ranks: P.ranks, pts: P.points, eq: Object.values(P.eq).map(u => { const it = itemByUid(u); return it ? it.key : null; }), byType: REC.byType, err: s.err, errs: G.errReport().map(e => e.m) };
  });
  console.log('RESULT', cls, diff, reg, 'L' + L0, JSON.stringify(r));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
