// Compara vida e ataque de cada chefe com os monstros comuns, elites e raros da própria região, no nível do chefe.
const { start } = require('./lib');
(async () => {
  const g = await start('esp', {});
  for (const diff of ['normal', 'pesadelo']) {
    const r = await g.ev(diff => {
      P.diff = diff; const out = [];
      const L = { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25 };
      for (const [rid, R] of Object.entries(REGIONS)) {
        if (!R.boss) continue; const lv = L[R.boss], b = mobStats(R.boss, lv, null);
        const types = new Set(R.camps.map(c => c[0]).concat(R.camps.map(c => c[5]).filter(Boolean)));
        let best = null;
        for (const t of types) { const s = mobStats(t, R.lv[1], null), e = mobStats(t, R.lv[1], { rapido: 1 }); out.push({ reg: rid, t, lv: R.lv[1], hp: s.maxhp, atk: Math.round(s.atk), eHp: e.maxhp, eAtk: Math.round(e.atk) }); }
        if (false && R.rare) { const s = mobStats(R.rare, R.lv[1], null); out.push({ reg: rid, t: R.rare + ' (raro)', lv: R.lv[1], hp: s.maxhp, atk: Math.round(s.atk) }); }
        if (MINIS[rid]) { const M = MINIS[rid], m = window.__pv.makeMob(M.base, M.lvl, -999, -999, { mini: M }); out.push({ reg: rid, t: 'MINI ' + M.name, lv: M.lvl, hp: m.maxhp, atk: Math.round(m.atk) }); despawnMob(m); }
        out.push({ reg: rid, t: 'CHEFE ' + R.boss, lv, hp: b.maxhp, atk: Math.round(b.atk) });
      }
      return out;
    }, diff);
    console.log('== ' + diff); for (const o of r) console.log([o.reg, o.t, 'nv' + o.lv, 'vida ' + o.hp, 'atk ' + o.atk, o.eHp ? `elite vida ${o.eHp} atk ${o.eAtk}` : ''].join(' | '));
  }
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
