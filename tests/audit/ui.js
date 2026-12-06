// interface: visual do herói, câmera, diálogo, XP sobre a cabeça, som, aprimorar/joalheria/contratos, árvores da borda
const { start } = require('./lib');
const cls = process.argv[2] || 'esp';
(async () => {
  const g = await start(cls);
  const out = {};
  // diálogo na vila
  await g.ev(() => { const n = G.map.npcs.find(n => n.id === 'lucia'); P.x = n.x * 16 + 8; P.y = n.y * 16 + 30; });
  await g.wait(300);
  await g.ev(() => G.talk('lucia')); await g.wait(250); await g.shot(`dlg_${cls}_typing`);
  out.dialog = await g.ev(() => { const p = document.querySelector('.dtext p'); const cs = getComputedStyle(p); return { font: cs.fontFamily, weight: cs.fontWeight, size: cs.fontSize, loaded: document.fonts.check('700 18px Rounded'), partial: p.textContent.length }; });
  await g.wait(2500); await g.shot(`dlg_${cls}_full`);
  // glifos com acento: largura com Rounded vs fonte de reserva
  out.glyphs = await g.ev(() => { const c = document.createElement('canvas').getContext('2d'); const w = f => { c.font = f; return c.measureText('ãõçéêíóúâÁÇ—★').width; }; return { rounded: w('700 18px Rounded, monospace'), mono: w('700 18px monospace'), roundedSerif: w('700 18px Rounded, serif') }; });
  await g.ev(() => G.closeAll());
  // som
  await g.ev(() => G.openPanel('menu')); await g.wait(300);
  out.soundBefore = await g.ev(() => G.audioStatus());
  await g.page.click('[data-m="sndtest"]'); await g.wait(1200);
  out.soundAfter = await g.ev(() => G.audioStatus());
  out.soundText = await g.ev(() => (document.getElementById('sndSt') || {}).textContent);
  await g.shot(`menu_${cls}`);
  // câmera
  out.cam = await g.ev(() => { const r = []; for (const c of [0, 1, 2]) { G.settings.cam = c; G.scene.fitZoom(); const v = G.scene.cameras.main; r.push({ cam: c, zoom: G.zoom, worldW: Math.round(v.width / v.zoom), worldH: Math.round(v.height / v.zoom) }); } G.settings.cam = 0; G.scene.fitZoom(); return r; });
  await g.ev(() => G.closeAll());
  // árvores: esgota todas e procura saídas novas pela borda
  await g.region('campina', 'way');
  out.trees = await g.ev(() => {
    const m = G.map, W = m.w, H = m.h, reach = () => { const seen = new Uint8Array(W * H), q = []; const sx = Math.floor(P.x / 16), sy = Math.floor(P.y / 16); q.push([sx, sy]); seen[sy * W + sx] = 1; let edge = 0; while (q.length) { const [x, y] = q.pop(); if (x <= 0 || y <= 0 || x >= W - 1 || y >= H - 1) edge++; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const i = yy * W + xx; if (seen[i] || m.solid[i]) continue; seen[i] = 1; q.push([xx, yy]); } } return edge; };
    const trees = m.nodes.filter(n => n.w === 2), border = trees.filter(n => Math.min(n.x, n.y, W - 2 - n.x, H - 1 - n.y) <= 2);
    const e0 = reach(); for (const n of trees) { n.depleted = 1; n.regrow = G.time + 999; setNodeTile(n); } const e1 = reach();
    return { trees: trees.length, borderTrees: border.length, edgeReachBefore: e0, edgeReachAfter: e1, nodeType: [...new Set(trees.map(n => n.type))] };
  });
  await g.wait(400); await g.shot(`trees_cut_${cls}`);
  // XP sobre a cabeça e ausência do histórico
  await g.ev(() => { const m = makeMob('gosma', 1, P.x + 20, P.y); m.state = 'chase'; killMob(m); });
  await g.wait(120); await g.shot(`xp_pop_${cls}`);
  out.xpPop = await g.ev(() => ({ pops: G.pops.map(p => p.txt + '@' + p.life), feedChildren: document.getElementById('feed') ? document.getElementById('feed').children.length : 'sem #feed' }));
  await g.wait(1000); out.xpPopAfter1s = await g.ev(() => G.pops.length);
  // visual do herói por peça
  const fam = { esp: 'placas', mag: 'tecido', arq: 'couro' }[cls];
  out.hero = [];
  await g.ev(() => { P.lvl = 30; calcStats(); });
  for (const combo of [[1, 1, 1], [2, 0, 0], [0, 3, 0], [0, 0, 4], [2, 3, 4], [5, 5, 4], [5, 5, 5]]) {
    const k = await g.ev(([fam, combo]) => { ['cabeca', 'corpo', 'pes'].forEach((s, i) => { delete P.eq[s]; if (combo[i]) { const it = giveGear(`${fam}_${s}_${combo[i]}`, 0); equip(it.uid); } }); refreshHero(); G.closeAll(); return P.sprite.akey; }, [fam, combo]);
    await g.wait(250);
    const box = await g.ev(() => { const cam = G.scene.cameras.main, z = cam.zoom; return { x: (P.x - cam.worldView.x) * z / G.dpr - 40, y: (P.y - cam.worldView.y) * z / G.dpr - 60, w: 80, h: 70 }; });
    await g.page.screenshot({ path: `${require('./lib').OUT}hero_${cls}_${combo.join('')}.png`, clip: { x: Math.max(0, box.x), y: Math.max(0, box.y), width: 80, height: 70 } });
    out.hero.push(combo.join('') + '=' + k);
  }
  // telas: forja aprimorar, joalheria, contratos
  await g.region('vila', 'way');
  await g.ev(() => { P.bag.gema_rubi_0 = 3; P.bag.gema_topazio_1 = 1; P.bag.pedra_protecao = 1; P.gold = 2000; P.bag.lingote_cobre = 40; const w = itemByUid(P.eq.arma); w.plus = 5; P.rep = 400; });
  await g.ev(() => { pTab.forge = 'up'; G.openPanel('station', 'forja'); }); await g.wait(400); await g.shot(`forge_up_${cls}`);
  await g.ev(() => { G.closeAll(); G.openPanel('station', 'joalheria'); }); await g.wait(400); await g.shot(`jewel_${cls}`);
  await g.ev(() => { G.closeAll(); G.openPanel('contracts'); }); await g.wait(400); await g.shot(`contracts_${cls}`);
  out.errs = await g.ev(() => G.errReport().map(e => e.m));
  out.logs = g.logs.filter(l => !/GL Driver|GPU stall|WebGL|swiftshader/i.test(l)).slice(0, 10);
  console.log(JSON.stringify(out, null, 1));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
