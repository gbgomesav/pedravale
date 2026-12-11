// luta contra o chefe da região (ou o mini-chefe) com o robô: todos os pontos gastos e equipamento comum (+0) do nível
// uso: node bossfight.js cls diff região nível boss|mini [poções=5] [equipar=1]
// env: PV_TANK=0|1|2 (Guerreiro; padrão 1), PV_ATTRS=INT,INT,VIT, PV_CAP=segundos de jogo (padrão 480), PV_SHOTS=1 (2 capturas),
//      PV_RING=0 (robô não rola pelos anéis do chefe, como antes de 11/12), PV_PROJ=0 (não desvia de projéteis)
//      PV_PATCH=arquivo.js (experimento: código carregado na página antes da medição, sem mexer no jogo)
//      PV_TRACE=1 (linhas TRACE: reinício do chefe e quando o robô deixa de mirá-lo)
// O robô ataca também os filactérios do Lich e os ajudantes perto do chefe (sapos, fragmentos), como um jogador.
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'esp', diff = 'normal', reg = 'campina', L = '6', what = 'boss', pots = '5', gear = '1'] = process.argv.slice(2);
const TANK = process.env.PV_TANK !== undefined ? +process.env.PV_TANK : (cls === 'esp' ? 1 : 0), CAP = +(process.env.PV_CAP || 480);
(async () => {
  const g = await start(cls, { diff: diff === 'normal' ? null : diff });
  if (process.env.PV_ATTRS) await g.ev(([c, a]) => { window.AUTO_ATTRS = { [c]: a.split(',') }; }, [cls, process.env.PV_ATTRS]);
  await g.page.addScriptTag({ content: BOT });
  if (process.env.PV_PATCH) await g.page.addScriptTag({ content: fs.readFileSync(process.env.PV_PATCH, 'utf8') });
  if (process.env.PV_RING === '0') await g.ev(() => { window.NO_RING = 1; });
  if (process.env.PV_PROJ !== '0') await g.ev(() => { window.DODGE_PROJ = 1; }); // desvia de projéteis (PV_PROJ=0 desliga)
  await g.ev(([L, pots, gear]) => { for (let l = 1; l < L; l++) { P.lvl++; P.points++; P.free += 3; } AUTO.spend(); if (gear) AUTO.gearUp(); P.bag.pocao_vida = pots; P.hp = P.st.hp; P.mp = P.st.mp; }, [+L, +pots, gear !== '0']);
  await g.region(reg, 'way');
  const info = await g.ev(([what]) => {
    let tgt;
    if (what === 'boss') { const A = G.map.arena, ax = A.x * 16 + 8, ay = A.y * 16 + 8; for (const m of G.mobs) if (!m.def.boss && Math.hypot(m.x - ax, m.y - ay) < 400) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } P.x = ax - 110; P.y = ay; if (blocked(P.x, P.y, 5)) P.x = ax - 60; tgt = G.boss; }
    else { const MI = MINIS[G.map.id]; for (const m of G.mobs) if (Math.hypot(m.x - P.x, m.y - P.y) < 300) { m.dead = true; m.sprite.setVisible(false); m.shadow.setVisible(false); } tgt = makeMob(MI.base, MI.lvl, P.x + 90, P.y, { mini: MI }); tgt.state = 'chase'; }
    window.TGT = tgt; G.scene.camX = P.x; G.scene.camY = P.y;
    return { name: tgt.def.name, lvl: tgt.lvl, hp: tgt.maxhp, hpx: tgt.hpx || 1, atk: Math.round(tgt.atk), P: { lvl: P.lvl, hp: P.st.hp, atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), res: Math.round(P.st.res) } };
  }, [what]);
  console.log(cls, diff, reg, what, JSON.stringify(info));
  await g.ev(tank => {
    window.FR = { frag0: P.bag.fragmento_reliquia || 0, g0: P.gear.length }; window.DM = { out: 0, by: {}, stunS: 0, brkS: 0, n: 0 };
    const oHit = hitMob; hitMob = function (m, mult, type, el, o = {}) { const d = oHit.apply(this, arguments); if (BOT.on && m === TGT) { DM.out += d || 0; const k = o.skill || 'outro'; DM.by[k] = (DM.by[k] || 0) + (d || 0); } return d; };
    setInterval(() => { if (!BOT.on || TGT.dead) return; DM.n++; if (TGT.stun > 0 || TGT.freeze > 0) { if (TGT.broken > 0) DM.brkS++; else DM.stunS++; } const S = P.status; if (DM.src && !P.dead) { if (S.burn) DM.src['queimadura (contínuo)'] = (DM.src['queimadura (contínuo)'] || 0) + S.burn.dps * .1; if (S.poison) DM.src['veneno (contínuo)'] = (DM.src['veneno (contínuo)'] || 0) + S.poison.dps * S.poison.stacks * .05; } }, 100); // fração da luta com o chefe atordoado ou congelado (stunPct) e com a postura quebrada (brkPct, mecânica do Golem, à parte)
    // de onde vem o dano: chefe, ajudante (tipo) ou área; função que chamou hurtPlayer; registro dos últimos golpes antes de cair
    DM.src = {}; DM.last = []; const oH = hurtPlayer; hurtPlayer = function (m, mult, type, o = {}) { const hp0 = P.hp, d = oH.apply(this, arguments); if (d && BOT.on) { const fn = ((new Error().stack || '').split('\n')[2] || '').trim().replace(/^at /, '').replace(/ \(.*$/, '').slice(0, 40); const k = (m ? (m === TGT ? 'chefe' : m.type) : 'área') + (o.noFlinch ? '~' : '') + ' ' + fn; DM.src[k] = (DM.src[k] || 0) + d; DM.last = DM.last.concat([[+(G.time - BOT.stats.t0).toFixed(1), k, d, Math.round(hp0)]]).slice(-8); } return d; };
    bus.on('death', () => { if (BOT.on) DM.death = { last: DM.last, burn: P.status.burn ? Math.round(P.status.burn.dps) : 0, poison: P.status.poison ? Math.round(P.status.poison.dps * P.status.poison.stacks) : 0 }; });
    const near = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) < r;
    // com filactérios vivos (Lich invulnerável) o robô vai neles primeiro, como um jogador; antes ia no esqueleto mais perto e o Guerreiro ficava 40 s sem tirar vida do Lich
    // e só neles (antes também no que estivesse a até 45 px: o Guerreiro ficou 85 s preso nos esqueletos de escudo com o Lich invulnerável)
    const phyl = () => TGT.phyl && TGT.phyl.some(f => !f.dead);
    BOT.start({ radius: 500, tank, focus: m => m === TGT ? !phyl() : phyl() ? TGT.phyl.includes(m) : ((m.minion && near(m, TGT, 280) && near(m, TGT.home, 190)) || (near(m, P, 45) && near(m, TGT.home, 200))) });
  }, TANK);
  // PV_TRACE=1: registra quando o chefe desiste da luta e volta para casa (reinício) e quando o robô passa a ignorá-lo, com a distância do herói até a casa do chefe
  if (process.env.PV_TRACE) await g.ev(() => { window.TR = []; let last = ''; setInterval(() => { if (!BOT.on || TGT.dead) return; const ign = BOT.ign && BOT.ign.get(TGT) > G.time, k = (TGT.state === 'return' ? 'volta' : 'luta') + (ign ? '+robô ignora' : ''); if (k !== last) { last = k; TR.push({ t: +(G.time - BOT.stats.t0).toFixed(1), k, dCasa: Math.round(Math.hypot(P.x - TGT.home.x, P.y - TGT.home.y)), dChefe: Math.round(Math.hypot(P.x - TGT.x, P.y - TGT.y)), semAcertar: +(TGT.lastHit || 0).toFixed(1), alvo: BOT.target === TGT ? 'chefe' : BOT.target ? BOT.target.type : null, vida: Math.round(100 * TGT.hp / TGT.maxhp), fuga: BOT.esc != null }); } }, 100); });
  let res, shots = 0; const rt0 = Date.now();
  for (let i = 0; ; i++) {
    await g.wait(500);
    const s = await g.ev(() => ({ t: +(G.time - BOT.stats.t0).toFixed(1), bhp: Math.round(TGT.hp), pct: Math.round(100 * TGT.hp / TGT.maxhp), dead: TGT.dead, ph: TGT.phase, deaths: BOT.stats.deaths, hp: Math.round(P.hp), map: G.map.id }));
    if (i % 40 === 0) console.log(JSON.stringify(s));
    if (process.env.PV_TRACE) for (const e of await g.ev(() => TR.splice(0))) console.log('TRACE', JSON.stringify(e));
    if (process.env.PV_SHOTS && (i === 12 || i === 50) && shots < 2) { await g.shot(`${what}_${cls}_${diff}_${reg}_${i}`); shots++; }
    if (s.dead || s.deaths > 0 || s.map !== reg || s.t > CAP) { res = s; break; }
    if (Date.now() - rt0 > 1000 * 60 * 20) { console.log('real-time cap'); res = s; break; }
  }
  const st = await g.ev(() => { const s = BOT.stop(); return { dur: +(G.time - s.t0).toFixed(1), dmgTaken: Math.round(s.dmgTaken), hpMinPct: Math.round(100 * s.hpMin / P.st.hp), pots: s.pots, deaths: s.deaths, casts: s.casts, rings: s.rings || 0, dodges: s.dodges, projDodge: Math.round((s.projDodge || 0) * .033 * 10) / 10, ringRun: Math.round((s.ringRun || 0) * .033 * 10) / 10, dpsBoss: Math.round(DM.out / Math.max(1, G.time - s.t0)), stunPct: Math.round(100 * DM.stunS / Math.max(1, DM.n)), brkPct: Math.round(100 * DM.brkS / Math.max(1, DM.n)), dmgSrc: Object.fromEntries(Object.entries(DM.src).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([k, v]) => [k, Math.round(v)])), death: DM.death || null, bySk: Object.fromEntries(Object.entries(DM.by).map(([k, v]) => [k, Math.round(100 * v / (DM.out || 1))])), st: { hp: P.st.hp, def: Math.round(P.st.def), res: Math.round(P.st.res), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), crit: +P.st.crit.toFixed(2) }, gear: P.gear.slice(FR.g0).map(x => GEAR[x.key].name), frag: (P.bag.fragmento_reliquia || 0) - FR.frag0, err: s.err, errs: G.errReport().map(e => e.m) }; });
  console.log('RESULT', cls, diff, reg, what, 'L' + L, gear !== '0' ? 'gear' : '', JSON.stringify(res), JSON.stringify(st));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
