const { start } = require('/home/user/pedravale/tests/audit/lib');
const D = __dirname + '/shots/';
(async () => {
  const g = await start('mag', {}); await g.wait(4000);
  await g.ev(() => { pTab.char = 'tree'; G.openPanel('char'); document.querySelector('[data-resettree]').scrollIntoView(); });
  await g.wait(300); const b = await g.page.$('[data-resettree]'); await b.screenshot({ path: D + 'fi_botao_redefinir.png' });
  const r = await g.ev(() => { const o = {}; for (const sel of ['button', 'input', 'textarea', 'select', '.node .nm', '#pBody p', '.toast']) { const e = document.querySelector(sel); o[sel] = e ? getComputedStyle(e).fontVariantLigatures : null; } const fi = [...document.querySelectorAll('button')].filter(b => /fi|fl/.test(b.textContent)).map(b => b.textContent.trim().slice(0, 40)); return { o, fi }; });
  console.log(JSON.stringify(r));
  await g.close();
})();
