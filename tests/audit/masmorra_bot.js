// Robô que joga uma masmorra inteira e mede tempo por sala, quedas, poções, golpes e XP/min (ajuste 10/12/2026, item 12)
// uso: node tests/audit/masmorra_bot.js cls diff masmorra nivel [heroico 0|1] [poções]
// O herói recebe o melhor equipamento comum (forjado, qualidade Comum, +0) permitido no nível, sem peças de conjunto nem únicos.
// Entre as salas o robô é levado direto para dentro da sala seguinte; o tempo de caminhada é estimado pela distância e somado à parte.
const { start } = require('./lib');
const fs = require('fs');
const BOT = fs.readFileSync(__dirname + '/bot.js', 'utf8');
const [cls = 'esp', diff = 'normal', id = 'dg_toca', L = '10', heroic = '0', pots = '5'] = process.argv.slice(2);
(async () => {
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
  }, [+L, +pots]);
  const from = await ev(id => DUNGEONS[id].from, id);
  await g.region(from, 'way');
  if (+heroic) await ev(id => { dgRec(id).n = 1; }, id);
  await ev(([id, h]) => dgEnter(id, +h), [id, heroic]);
  await page.waitForFunction(id => !G.changing && G.map && G.map.id === id && P.sprite && P.sprite.active, id, { timeout: 30000 });
  const plan = await ev(() => {
    const R = G.map.rooms, out = [];
    for (let i = 1; i < R.length; i++) if (R[i].k !== 'treasure') out.push(i);
    let walk = 0; for (let k = 0; k < out.length; k++) { const a = R[k === 0 ? 0 : out[k - 1]], b = R[out[k]]; walk += Math.abs(a.x + a.w / 2 - b.x - b.w / 2) + Math.abs(a.y + a.h / 2 - b.y - b.h / 2); }
    return { rooms: out, walkTiles: Math.round(walk), spd: Math.round(P.st.spd), P: { lvl: P.lvl, hp: Math.round(P.st.hp), atk: Math.round(P.st.atk), atkm: Math.round(P.st.atkm), def: Math.round(P.st.def), res: Math.round(P.st.res) } };
  });
  console.log('PLANO', cls, diff, id, 'L' + L, +heroic ? 'heroico' : 'normal', JSON.stringify(plan));
  const t0 = await ev(() => G.time), x0 = await ev(() => window.XPSUM), log = [];
  const enterRoom = i => ev(i => { // entra pela porta mais próxima da sala anterior, 2 ladrilhos para dentro
    const r = G.map.rooms[i], cx = r.x + r.w / 2, cy = r.y + r.h / 2; let best = null;
    for (const [x, y] of r.doors) { const d = Math.hypot(x - P.x / 16, y - P.y / 16); if (!best || d < best.d) best = { x, y, d }; }
    const dx = best ? Math.sign(Math.round(cx - best.x)) : 0, dy = best ? Math.sign(Math.round(cy - best.y)) : 0;
    const tx = best ? best.x + (Math.abs(cx - best.x) > Math.abs(cy - best.y) ? dx * 2.5 : 0) : cx, ty = best ? best.y + (Math.abs(cx - best.x) > Math.abs(cy - best.y) ? 0 : dy * 2.5) : cy;
    P.x = tx * 16 + 8; P.y = ty * 16 + 10; G.scene.camX = P.x; G.scene.camY = P.y;
  }, i);
  for (const i of plan.rooms) {
    const k = await ev(i => G.map.rooms[i].k, i);
    const s0 = await ev(() => ({ t: G.time, hits: G.dg.hits, falls: G.dg.falls, pots: BOT.stats ? BOT.stats.pots : 0 }));
    let tries = 0, bossInfo = null;
    while (tries++ < 6) {
      await enterRoom(i); await g.gwait(.4);
      if (k === 'trap') {
        await ev(() => BOT.start({ radius: 0, focus: () => false }));
        const lev = await ev(i => G.map.rooms[i].levers.map(L => [L.x, L.y]), i);
        for (const [lx, ly] of lev) {
          const sec = await ev(([lx, ly]) => Math.hypot(lx * 16 + 8 - P.x, (ly + 1) * 16 + 10 - P.y) / P.st.spd, [lx, ly]);
          await g.gwait(Math.max(.3, sec)); // tempo de caminhar até a alavanca, desviando das armadilhas
          if (await ev(() => P.dead)) break;
          await ev(([lx, ly]) => { P.x = lx * 16 + 8; P.y = (ly + 1) * 16 + 10; const o = findInteract(); if (o && o.kind === 'lever') interact(o); }, [lx, ly]);
        }
        await g.gwait(.4); await ev(() => BOT.stop());
      } else {
        if (k === 'boss') bossInfo = await ev(() => G.boss && { type: G.boss.type, lvl: G.boss.lvl, hp: G.boss.maxhp, atk: Math.round(G.boss.atk) });
        await ev(i => BOT.start({ radius: 520, focus: m => m.dgR === i || m.minion || m.def.boss }), i);
        for (let n = 0; n < 2400; n++) {
          await g.wait(250);
          const st = await ev(i => ({ done: G.map.rooms[i].state === 'done', dead: P.dead, t: G.time }), i);
          if (st.done || st.dead) break;
          if (n % 120 === 0 && k === 'boss') console.log('  chefe', JSON.stringify(await ev(() => G.boss && { t: Math.round(G.time), pct: Math.round(100 * G.boss.hp / G.boss.maxhp), ph: G.boss.phase, hp: Math.round(P.hp), st: G.boss.state })));
          if (n % 240 === 239) console.log('  vivos', JSON.stringify(await ev(i => { const r = G.map.rooms[i], W = G.map.w; return G.mobs.filter(o => !o.dead && (o.dgR === i || o.minion)).map(o => { const tx = Math.floor(o.x / 16), ty = Math.floor(o.y / 16); return { t: o.type, st: o.state, hp: Math.round(100 * o.hp / o.maxhp), guard: !!(o.guard && !o.guardBroken), ut: !!o.untargetable, d: Math.round(Math.hypot(o.x - P.x, o.y - P.y)), los: los(P.x, P.y - 6, o.x, o.y - 6), solid: G.map.solid[ty * W + tx], water: G.map.water[ty * W + tx], dentro: dgInside(o, r), fly: !!o.def.fly }; }); }, i)));
          if (st.t - s0.t > 600) break;
        }
        await ev(() => BOT.stop());
      }
      if (await ev(i => G.map.rooms[i].state === 'done', i)) break;
      if (await ev(() => P.dead)) await page.waitForFunction(() => !P.dead, null, { timeout: 20000 });
    }
    const s1 = await ev(() => ({ t: G.time, hits: G.dg.hits, falls: G.dg.falls }));
    const row = { i, k, seg: Math.round(s1.t - s0.t), golpes: s1.hits - s0.hits, quedas: s1.falls - s0.falls, ok: await ev(i => G.map.rooms[i].state === 'done', i) };
    if (bossInfo) row.chefe = bossInfo;
    log.push(row); console.log('SALA', JSON.stringify(row));
    if (!row.ok) break;
  }
  // baú
  await ev(() => { const c = G.map.chests.find(q => q.big); if (c) { P.x = c.x * 16 + 8; P.y = (c.y + 1) * 16 + 10; } });
  await g.gwait(.3); await ev(() => { const c = G.map.chests.find(q => q.big); if (c) dgOpenChest(c); }); // direto: carcaça perto do baú pode ganhar o toque
  await g.wait(400);
  const fim = await ev(([t0, x0]) => ({ seg: Math.round(G.time - t0), xp: Math.round(window.XPSUM - x0), quedas: G.dg ? G.dg.falls : -1, golpes: G.dg ? G.dg.hits : -1, got: G.dg ? G.dg.got : [], pocoes: 5 - (P.bag.pocao_vida || 0), medal: G.dg ? G.dg.medal : 0, lvl: P.lvl }), [t0, x0]);
  const andar = Math.round(plan.walkTiles * 16 / plan.spd);
  fim.andarSeg = andar; fim.totalSeg = fim.seg + andar; fim.xpMin = Math.round(fim.xp / (fim.totalSeg / 60));
  console.log('RESULT', cls, diff, id, 'L' + L, +heroic ? 'heroico' : 'normal', JSON.stringify(fim));
  const errs = await ev(() => G.errReport ? G.errReport() : []); if (errs.length) console.log('ERROS', JSON.stringify(errs).slice(0, 600));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
