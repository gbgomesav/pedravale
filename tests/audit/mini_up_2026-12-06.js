// Confere: mini-chefe nunca desiste da perseguição; monstro comum desiste; aprimoramento só cai a partir do +8.
const { start } = require('./lib');
(async () => {
  const g = await start('esp', {});
  await g.region('campina');
  const r = await g.ev(() => {
    const P = window.__pv.P;
    P.hp = P.maxhp = 1e9; // não morrer durante o teste
    const mk = (mini) => { const m = window.__pv.makeMob('javali', 6, P.x + 30, P.y, mini ? { mini: MINIS.campina } : {}); m.camp = null; m.state = 'chase'; return m; };
    return { ok: 1, _a: (window._mini = mk(1)) && 1, _b: (window._comum = mk(0)) && 1 };
  });
  // leva o herói para longe (>20 tiles) e trava ali
  await g.ev(() => { const P = window.__pv.P; P.x += 30 * 16; window._px = P.x; window._py = P.y; });
  await g.gwait(1.5);
  const s1 = await g.ev(() => ({ mini: window._mini.state, comum: window._comum.state, dm: Math.round(window._mini.dp / 16), dc: Math.round(window._comum.dp / 16) }));
  await g.gwait(6);
  const s2 = await g.ev(() => ({ mini: window._mini.state, comum: window._comum.state, dm: Math.round(window._mini.dp / 16), hpMini: window._mini.hp === window._mini.maxhp }));
  // aprimoramento: força falha
  const up = await g.ev(() => {
    const P = window.__pv.P; P.gold = 1e7; const out = {};
    const item = itemByUid(P.eq.arma);
    const orig = Math.random; Math.random = () => 0.9999;
    for (const n of [6, 7, 8, 9]) { item.plus = n; const c = upgradeCost(item); for (const k in c.cost) addItem(k, c.cost[k]); upgrade(item.uid); out['tentou+' + (n + 1)] = 'ficou +' + item.plus; }
    Math.random = orig; return { out, UP_DROP };
  });
  console.log(JSON.stringify({ s1, s2, up, erros: g.logs }));
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
