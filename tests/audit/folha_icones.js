const { start } = require('./lib');
const S = require('path').join(__dirname, 'shots') + '/';
(async () => {
  const a = await start('esp');
  const n = await a.ev(() => {
    const list = [];
    for (const [k, it] of Object.entries(ITEMS)) if (!k.includes('|')) list.push([it.name, it.icon]);
    for (const [k, g] of Object.entries(GEAR)) list.push([g.name, g.icon]);
    for (const [k, s] of Object.entries(SK)) list.push(['HAB ' + s.name, s.icon]);
    for (const [k, N] of Object.entries(NODES)) list.push(['NÓ ' + N.name, (ART.node[k] && ART.node[k].t) || N.spr]);
    const d = document.createElement('div'); d.id = 'icsheet'; d.style.cssText = 'position:fixed;inset:0;z-index:999;background:#3c5a3c;display:grid;grid-template-columns:repeat(10,1fr);gap:2px;overflow:auto;font:11px sans-serif;color:#fff;padding:4px';
    for (const [nm, ic] of list) { let u = ''; try { u = iconURL(ic); } catch (e) { u = ''; } d.insertAdjacentHTML('beforeend', `<div style="display:flex;align-items:center;gap:3px;height:36px"><img src="${u}" style="width:32px;height:32px;image-rendering:pixelated;background:#2a3a2a">${nm.slice(0, 22)}</div>`); }
    document.body.appendChild(d); return list.length;
  });
  console.log('itens', n);
  await a.page.setViewportSize({ width: 1400, height: 3200 }); await a.wait(800);
  await a.page.screenshot({ path: S + 'icons.png', fullPage: false });
  await a.close();
})();
