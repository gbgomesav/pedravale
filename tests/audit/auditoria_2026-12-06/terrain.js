// Monstro corpo a corpo do outro lado da água: fica preso? Arqueiro mata sem levar dano? + mini-chefe "bate e foge"
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
(async () => {
  const g = await start('arq'); const R = {};
  for (const reg of ['campina', 'bosque', 'pantano']) {
    await g.region(reg);
    R[reg] = await g.ev(async () => {
      for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); } G.mobs = G.mobs.filter(m => !m.dead);
      const M = G.map, W = M.w, H = M.h, wat = (x, y) => x >= 0 && y >= 0 && x < W && y < H && M.water[y * W + x];
      const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !M.water[y * W + x] && !M.solid[y * W + x];
      // procura faixa de água horizontal de 3 a 6 tiles com terra livre dos dois lados
      let spot = null;
      for (let y = 3; y < H - 3 && !spot; y++) for (let x = 3; x < W - 10 && !spot; x++) {
        if (!free(x, y) || !free(x - 1, y)) continue; let k = 1; while (wat(x + k, y)) k++; if (k >= 3 && k <= 9 && free(x + k, y) && free(x + k + 1, y)) {
          // água precisa ser larga na vertical também (ao menos 6 tiles acima e abaixo)
          let ok = true; for (let dy = -3; dy <= 3; dy++) if (!wat(x + 1, y + dy)) { ok = false; break; } if (ok) spot = { x, y, k };
        }
      }
      if (!spot) return 'sem faixa de água adequada';
      P.x = spot.x * 16 + 8 - 16; P.y = spot.y * 16 + 8; P.inv = 0; const hp0 = P.hp = P.st.hp;
      const m = makeMob('javali', 2, (spot.x + spot.k) * 16 + 8 + 16, spot.y * 16 + 8); aggroMob(m);
      let minD = 1e9; let dmg = 0; const oh = hurtPlayer; hurtPlayer = function () { const d = oh.apply(this, arguments); dmg += d || 0; return d; };
      const t0 = G.time; const iv = setInterval(() => { P.mp = P.st.mp; if (!m.dead) { faceTo(m.x, m.y); window.__pv.tryCast('basic'); } }, 150);
      await new Promise(r => { const c = () => { minD = Math.min(minD, m.dp || 1e9); if (m.dead || G.time - t0 > 25) r(); else setTimeout(c, 100); }; c(); });
      clearInterval(iv); hurtPlayer = oh;
      return { spot, waterTiles: spot.k, mobDead: !!m.dead, secs: +(G.time - t0).toFixed(1), minDistPx: Math.round(minD), dmgTaken: Math.round(dmg), mobState: m.state };
    });
    if (typeof R[reg] === 'object') break;
  }
  await g.shot('agua');
  // mini-chefe: bate, foge 21+ tiles, espera, volta
  await g.region('campina');
  R.miniHitRun = await g.ev(async () => {
    const MI = MINIS.campina; const mi = makeMob(MI.base, MI.lvl, P.x + 60, P.y, { mini: MI });
    const hp0 = mi.hp; mi.hp = Math.round(mi.maxhp * .5); P.x = mi.x - 40; P.y = mi.y; P.inv = 999; aggroMob(mi);
    await new Promise(r => setTimeout(r, 600));
    P.x = mi.x - 22 * 16; await new Promise(r => setTimeout(r, 1500)); const st1 = mi.state;
    await new Promise(r => setTimeout(r, 8000));
    return { name: mi.def.name, maxhp: mi.maxhp, hpAfterFlee8s: mi.hp, stateAfterFlee: st1, posture: mi.posture, postureMax: mi.postureMax };
  });
  R.err = await g.ev(() => G.errReport().map(e => e.m));
  console.log(JSON.stringify(R, null, 1)); require('fs').writeFileSync(OUT + 'terrain.json', JSON.stringify(R, null, 1)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
