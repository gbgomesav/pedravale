// FPS realista: 12 monstros parados, habilidades usadas assim que saem da recarga (mana reposta), maestria 1 x 10
// uso: node fps2.js [cls]
const { start } = require('../lib');
const cls = process.argv[2] || 'mag';
(async () => {
  const g = await start(cls); await g.region('campina'); const R = { cls };
  await g.ev(() => { for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); } G.mobs = G.mobs.filter(m => !m.dead); });
  R.idle = +(await g.fps()).toFixed(1);
  for (const L of [1, 10]) {
    R['m' + L] = await g.ev(async (L) => {
      const sl = CLASSES[P.cls].slots; for (const id of [...sl, 'basic']) P.mast[id] = { l: L, x: 0 }; for (const id of sl) P.ranks[id] = 5;
      const ms = []; for (let i = 0; i < 12; i++) { const m = makeMob('gosma', 1, P.x + 40 + (i % 4) * 14, P.y - 30 + Math.floor(i / 4) * 20); m.maxhp = m.hp = 1e7; m.atk = 0; m.root = 999; ms.push(m); }
      const iv = setInterval(() => { P.mp = P.st.mp; P.inv = 99; P.hp = P.st.hp; for (const id of sl) if (!(P.cds[id] > 0) && !P.casting) { window.__pv.tryCast(id); break; } if (!P.casting) window.__pv.tryCast('basic'); }, 100);
      let frames = 0, worst = 0; const t0 = performance.now(); let last = t0; const dts = [];
      await new Promise(res => { const f = () => { const n = performance.now(); dts.push(n - last); worst = Math.max(worst, n - last); last = n; frames++; if (n - t0 < 10000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      clearInterval(iv); dts.sort((a, b) => a - b);
      const r = { fps: +(frames / 10).toFixed(1), p95ms: Math.round(dts[Math.floor(dts.length * .95)]), worstMs: Math.round(worst), objs: G.scene.children.list.length };
      for (const m of ms) { m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); } G.mobs = G.mobs.filter(m => !ms.includes(m));
      await new Promise(r => setTimeout(r, 2500)); return r;
    }, L);
  }
  R.err = await g.ev(() => G.errReport().map(e => e.m));
  console.log('RESULT', JSON.stringify(R)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
