// Capturas dos painéis novos em 844x390: Profissões, Habilidades (maestria), Forja > Aprimorar, Herói (passiva)
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const g = await start('mag'); const R = {};
  await g.ev(() => { P.prof.lenhador = { l: 12, x: 0 }; P.prof.forja = { l: 7, x: 0 }; P.mast.gelo = { l: 7, x: 3 }; P.ranks.gelo = 2; P.gold = 5000; P.bag.madeira = 99; });
  await g.ev(() => G.openPanel('char')); await sleep(500);
  R.tabs = await g.ev(() => [...document.querySelectorAll('#panel [data-tab], #panel .tabs button')].map(b => b.outerHTML.slice(0, 120)));
  await g.shot('p_char');
  await g.page.screenshot({ path: OUT + 'p_char.png' });
  const clickTab = async txt => { const ok = await g.ev(t => { const b = [...document.querySelectorAll('#panel button')].find(x => x.innerText.trim().startsWith(t)); if (b) { b.click(); return true; } return false; }, txt); await sleep(500); return ok; };
  R.profTab = await clickTab('Profiss'); await g.page.screenshot({ path: OUT + 'p_prof.png' });
  R.profTxt = await g.ev(() => document.getElementById('pBody').innerText.slice(0, 900));
  R.treeTab = await clickTab('Habilidades') || await clickTab('Árvore');
  await g.ev(() => { const n = document.querySelector('[data-node="gelo"]'); if (n) n.click(); }); await sleep(400);
  await g.page.screenshot({ path: OUT + 'p_tree.png' });
  R.treeTxt = await g.ev(() => (document.getElementById('pBody').innerText.match(/Maestria[^\n]*/g) || []).slice(0, 3));
  await g.ev(() => G.closeAll());
  await g.ev(() => { const w = P.gear.find(o => GEAR[o.key].slot === 'arma'); w.plus = 7; w.perks = ['vamp','fogo']; G.openPanel('station', 'forja'); }).catch(() => {});
  await sleep(400); R.upTab = await clickTab('Aprimorar'); await g.page.screenshot({ path: OUT + 'p_forja_up.png' });
  R.upTxt = await g.ev(() => document.getElementById('pBody') ? document.getElementById('pBody').innerText.slice(0, 700) : '');
  R.err = await g.ev(() => G.errReport().map(e => e.m));
  console.log(JSON.stringify(R, null, 1)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
