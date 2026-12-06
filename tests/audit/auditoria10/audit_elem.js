// Auditoria rodada 10 — elementos: matriz completa, Encharcado e interações
const { start } = require('/home/user/pedravale/tests/audit/lib');
(async () => {
  const g = await start('mag', {});
  const r = await g.ev(() => {
    const out = {};
    const mk = (t, o = {}) => { const m = makeMob(t, 10, P.x + 40, P.y, o); m.maxhp = m.hp = 1e9; m.res = 0; m.defv = 0; m.spdMul = 1e-6; return m; };
    const dmg = (m, el, soaked) => { const r0 = Math.random; Math.random = () => .5; m.soaked = soaked ? 4 : 0; let s = 0; for (let i = 0; i < 4; i++) { const h = m.hp; hitMob(m, 1, 'mag', el, { noCrit: 1, noKnock: 1 }); s += h - m.hp; } Math.random = r0; return s / 4; };
    // matriz: todo tipo de MOB (não só 1 por tipo) para conferir que nenhum monstro ficou sem tipo
    const semTipo = Object.keys(MOBS).filter(k => !MOBS[k].tp || !MTYPE[MOBS[k].tp]);
    out.semTipo = semTipo;
    out.tipos = {}; for (const k of Object.keys(MOBS)) (out.tipos[MOBS[k].tp] = out.tipos[MOBS[k].tp] || []).push(k);
    const mat = {}; const enc = {};
    for (const tp of Object.keys(MTYPE)) {
      const t = Object.keys(MOBS).find(k => MOBS[k].tp === tp && !MOBS[k].boss && !MOBS[k].static);
      const m = mk(t); const n = dmg(m, null); mat[tp] = {}; enc[tp] = {};
      for (const el of ['fogo', 'gelo', 'raio', 'arcano']) { mat[tp][el] = +(dmg(m, el) / n).toFixed(2); enc[tp][el] = +(dmg(m, el, 1) / n).toFixed(2); }
      despawnMob(m);
    }
    out.matriz = mat; out.encharcado = enc;
    // Encharcado no chefe (Lich): arcano perde o ×1,25
    const L = makeMob('lich', 25, P.x + 60, P.y); L.maxhp = L.hp = 1e9; L.spdMul = 1e-6; L.invuln = 0; L.res = 0; L.defv = 0;
    const a0 = dmg(L, 'arcano'), a1 = dmg(L, 'arcano', 1); out.lich_arcano_encharcado = +(a1 / a0).toFixed(2); despawnMob(L);
    // spam do texto Eficaz!: quantos textos em 1 s de acertos a cada 0,1 s
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  // texto "Eficaz!"/"Resiste": conta floats em 2 s com 20 acertos
  const t = await g.ev(async () => {
    const m = makeMob('gosma', 10, P.x + 40, P.y); m.maxhp = m.hp = 1e9; m.spdMul = 1e-6;
    let n = 0; const f0 = floatText; window.floatText = (x, y, s, ...a) => { if (s === 'Eficaz!' || s === 'Resiste') n++; return f0(x, y, s, ...a); };
    for (let i = 0; i < 20; i++) { hitMob(m, 1, 'mag', 'fogo', {}); await new Promise(r => setTimeout(r, 100)); }
    window.floatText = f0; despawnMob(m); return n;
  });
  console.log('eficaz_textos_em_2s', t);
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
