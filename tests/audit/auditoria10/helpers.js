// funções injetadas na página para os testes de auditoria
window.AU = {
  setup(cls, mast = 10) {
    P.lvl = 30; P.points = 0; for (const n of TREES[P.cls]) P.ranks[n.id] = 5;
    for (const n of TREES[P.cls]) if (!SK[n.id].passive) P.mast[n.id] = { l: mast, x: 0 };
    calcStats(); P.mp = P.st.mp; P.inv = 1e9;
    for (const m of G.mobs) if (!m.dead) despawnMob(m);
  },
  mob(t, dx, dy, o = {}) { const m = makeMob(t, o.lvl || 20, P.x + dx, P.y + dy, o); m.maxhp = m.hp = o.hp || 1e7; m.spdMul = 1e-6; m.state = 'idle'; m.cd = 999; return m; },
  clear() { for (const m of G.mobs) if (!m.dead) despawnMob(m); G.mobs = []; },
  cast(id) { P.cds[id] = 0; P.casting = null; P.mp = 1e6; P.dash = null; const ok = tryCast(id); return ok; },
  sleep: ms => new Promise(r => setTimeout(r, ms)),
  hook() { const hits = []; const h0 = window.hitMob; window.hitMob = function (m, mult, type, el, o = {}) { const before = m.hp; const d = h0.apply(this, arguments); hits.push({ m, sk: o.skill, d: d || 0, mult, el, stun: o.stun || 0 }); return d; }; return { hits, off: () => { window.hitMob = h0; } }; }
};
