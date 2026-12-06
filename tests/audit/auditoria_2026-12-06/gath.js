// lenhador: anda até a árvore mais próxima e corta, por N s de jogo; mede madeira/h e ouro/h vendendo a 25%
const { start } = require('../lib');
const [reg = 'vila', secs = '120', PROFK0 = 'mineracao', PLV0 = '20'] = process.argv.slice(2);
(async () => {
  const g = await start('esp');
  if (reg !== 'vila') await g.region(reg, 'way');
  await g.ev(([PROFK, PLV]) => { window.PROFK = PROFK; P.tools.machado = 3; P.tools.picareta = 3; P.tools.foice = 3; P.prof[PROFK] = { l: +PLV, x: 0 }; window.CH = { t0: G.time, w0: Object.assign({}, P.bag), trees: 0, stuck: 0 };
    CH.iv = setInterval(() => { try { P.inv = 99; P.hp = P.st.hp; for (const m of G.mobs) if (!m.def.boss) m.atk = 0;
      if (G.paused || G.changing || P.dead) return; if (G.channel) { G.joy.x = G.joy.y = 0; return; }
      const o = findInteract(); if (o && o.kind === 'node' && NODES[o.n.type].prof === PROFK && !o.n.depleted) { G.joy.x = G.joy.y = 0; interact(o); return; }
      let best = null, bd = 1e9; for (const n of G.map.nodes) { if (n.depleted || NODES[n.type].prof !== PROFK || (CH.bad && CH.bad.has(n))) continue; const d = Math.hypot(n.x * 16 + 16 - P.x, n.y * 16 + 14 - P.y); if (d < bd) { bd = d; best = n; } }
      if (!best) return; if (CH.tgt !== best) { CH.tgt = best; CH.tt = G.time; } if (G.time - CH.tt > 8) { (CH.bad = CH.bad || new Set()).add(best); CH.tgt = null; return; }
      const a = Math.atan2(best.y * 16 + 22 - P.y, best.x * 16 + 16 - P.x); G.joy.x = Math.cos(a); G.joy.y = Math.sin(a);
    } catch (e) { CH.err = String(e); } }, 50); }, [PROFK0, PLV0]);
  for (;;) { await g.wait(2000); const t = await g.ev(() => G.time - CH.t0); if (t > +secs) break; }
  const r = await g.ev(() => { clearInterval(CH.iv); G.joy.x = G.joy.y = 0; const dt = G.time - CH.t0; const got = {}; let gold = 0; for (const k of Object.keys(P.bag)) { const d = (P.bag[k] || 0) - (CH.w0[k] || 0); if (d > 0) { got[k] = d; gold += d * Math.max(0, Math.floor(ITEMS[k.split('|')[0]].value * SELL)); } } return { sec: Math.round(dt), got, sellGold: gold, goldPerHour: Math.round(gold / dt * 3600), lvl: prof(window.PROFK).l, err: CH.err }; });
  console.log('RESULT chop', reg, JSON.stringify(r));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
