// Auditoria rodada 10 — interface: painel de Habilidades em 844×390 e 667×375, HUD com 5 botões, contratos, minimapa
const { start, OUT } = require('/home/user/pedravale/tests/audit/lib');
const fs = require('fs'), D = __dirname + '/shots/'; fs.mkdirSync(D, { recursive: true });
(async () => {
  for (const [cls, vp] of [['mag', { width: 844, height: 390 }], ['esp', { width: 667, height: 375 }], ['arq', { width: 844, height: 390 }]]) {
    const g = await start(cls, { vp, touch: true });
    const info = await g.ev(() => {
      for (let i = 0; i < 20; i++) gainXP(xpNeed(P.lvl)); G.closeAll && G.closeAll();
      const tr = TREES[P.cls]; for (const n of tr) if (n.r < 2) { learnSkill(n.id); learnSkill(n.id); }
      const key = tr.find(n => n.key && !SK[n.id].passive) || tr.find(n => n.key); learnSkill(tr.find(n => n.b === key.b && n.r === 2).id); learnSkill(key.id);
      for (const n of tr) if (!SK[n.id].passive) P.mast[n.id] = { l: 10, x: 0 };
      pTab.char = 'tree'; pTab.node = key.id; G.openPanel('char');
      const panel = document.getElementById('panel'), body = document.getElementById('pBody');
      const over = []; for (const el of document.querySelectorAll('#pBody .node')) { const r = el.getBoundingClientRect(); for (const el2 of document.querySelectorAll('#pBody .node')) if (el2 !== el) { const r2 = el2.getBoundingClientRect(); if (r.left < r2.right && r2.left < r.right && r.top < r2.bottom && r2.top < r.bottom) over.push(el.dataset.node + '×' + el2.dataset.node); } }
      const nm = [...document.querySelectorAll('#pBody .node .nm')].map(e => { const r = e.getBoundingClientRect(); return [e.textContent, Math.round(r.width), Math.round(r.height)]; });
      const tree = document.querySelector('#pBody .tree').getBoundingClientRect(), det = document.querySelector('#pBody .detail').getBoundingClientRect();
      return { lvl: P.lvl, pts: P.points, bar: P.bar.slice(), ranks: P.ranks, sobreposicao: over, nomes: nm, tree: [Math.round(tree.width), Math.round(tree.height)], detail: [Math.round(det.left), Math.round(det.top), Math.round(det.width), Math.round(det.height)], scrollH: body.scrollHeight, clientH: body.clientHeight, vw: innerWidth, vh: innerHeight };
    });
    console.log(cls, JSON.stringify(info));
    await g.wait(400); await g.page.screenshot({ path: D + `arvore_${cls}_${vp.width}_topo.png` });
    await g.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = 420; }); await g.wait(200); await g.page.screenshot({ path: D + `arvore_${cls}_${vp.width}_meio.png` });
    await g.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = 99999; }); await g.wait(200); await g.page.screenshot({ path: D + `arvore_${cls}_${vp.width}_fim.png` });
    await g.ev(() => G.closeAll()); await g.wait(300); await g.page.screenshot({ path: D + `hud_${cls}_${vp.width}.png` });
    const hud = await g.ev(() => [...document.querySelectorAll('#touch button, #touch .sk, [data-act]')].map(b => { const r = b.getBoundingClientRect(); return [b.dataset.act || b.id || b.className, Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }).filter(x => x[3] > 0));
    console.log(cls, 'hud', JSON.stringify(hud));
    console.log(cls, 'erros', JSON.stringify(await g.ev(() => G.errReport().map(e => e.m))), g.logs.slice(0, 5));
    await g.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
