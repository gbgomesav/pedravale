// ligadura "fi": DOM (painel) e canvas (texto flutuante / placa de nome)
const { start } = require('/home/user/pedravale/tests/audit/lib');
const D = __dirname + '/shots/';
(async () => {
  const g = await start('esp', {});
  await g.wait(4000);
  await g.ev(() => { P.lvl = 20; P.points = 0; P.ranks.giro = 1; P.ranks.sangue = 1; P.ranks.afiada = 1; calcStats(); pTab.char = 'tree'; pTab.node = 'afiada'; G.openPanel('char'); const n = document.querySelector('[data-node="afiada"]'); n.scrollIntoView(); document.querySelectorAll('.toast,#toast,#banner').forEach(e => e.style.display = 'none'); });
  await g.wait(400);
  const el = await g.page.$('[data-node="afiada"]'); await el.screenshot({ path: D + 'fi_dom_no.png' });
  const det = await g.page.$('#pBody .detail h4'); await det.screenshot({ path: D + 'fi_dom_titulo.png' });
  const lig = await g.ev(() => getComputedStyle(document.querySelector('[data-node="afiada"] .nm')).fontVariantLigatures);
  console.log('font-variant-ligatures no nó:', lig);
  await g.ev(() => G.closeAll());
  // canvas: texto flutuante e aviso do Lich
  await g.ev(() => { floatText(P.x, P.y - 30, 'filactérios Afiada undefined', '#ffffff', 1.4); G.banner('Lich protegido', 'Destrua os filactérios'); G.toast('Destrua os filactérios (fi)'); });
  await g.wait(250); await g.page.screenshot({ path: D + 'fi_canvas.png' });
  await g.close();
})().catch(e => { console.error(e); process.exit(1); });
