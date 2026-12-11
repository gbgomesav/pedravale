// Script da auditoria independente de 11/12/2026 (equilíbrio das classes), copiado para reverificar as correções.
// Saída em tests/audit/auditoria_1211/saida (ou PV_OUT).
// Save antigo sem balV: aviso único e vida do Mago (o autosave do pagehide é bloqueado antes de recarregar)
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = (process.env.PV_OUT || require('path').join(__dirname, 'saida')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
const PORT = process.argv[2] || 8790;
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); const logs = []; page.on('pageerror', e => logs.push(e.message));
  const R = {};
  const toTitle = async () => { await page.goto(`http://localhost:${PORT}/index.html`); await page.waitForFunction(() => window.__pv && window.G && G.mode === 'title', null, { timeout: 90000 }); };
  const waitPlay = () => page.waitForFunction(() => G.mode === 'play' && window.__pv.P && window.__pv.P.sprite, null, { timeout: 60000 });
  const watch = async ms => { const seen = []; const t = Date.now(); while (Date.now() - t < ms) { const ts = await page.evaluate(() => [...document.querySelectorAll('#toast .t')].map(d => d.textContent)); for (const x of ts) if (!seen.includes(x)) { seen.push(x); if (x.startsWith('Novidade')) await page.screenshot({ path: OUT + 'aviso_novidade.png' }); } await page.waitForTimeout(200); } return seen; };
  await toTitle();
  await page.click('[data-new="0"]'); await page.click('[data-cls="mag"]'); await page.click('[data-start]'); await waitPlay(); await page.waitForTimeout(500);
  // Mago nível 25 com pontos em INT/ESP, gravado como save antigo (sem balV); bloqueia o autosave antes de recarregar
  R.antes = await page.evaluate(() => {
    for (let l = 1; l < 25; l++) { P.lvl++; P.points++; P.free += 3; } P.attrs.INT += 40; P.attrs.ESP += 32; P.free = 0; calcStats();
    const o = serialize(); delete o.balV; o.savedAt = Date.now(); store.set(SKEY(P.slot), JSON.stringify(o)); store.set('pedravale2_last', String(P.slot));
    G.mode = 'bloqueado'; // G.save só grava em 'play'
    return { slot: P.slot, temBalV: 'balV' in JSON.parse(store.get(SKEY(P.slot))) };
  });
  await toTitle();
  R.noDisco = await page.evaluate(s => 'balV' in JSON.parse(store.get(SKEY(s))), R.antes.slot);
  await page.click(`[data-play="${R.antes.slot}"]`); await waitPlay();
  R.carga1 = { toasts: await watch(7000), P: await page.evaluate(() => ({ balV: P.balV, hp: Math.round(P.st.hp), lvl: P.lvl, VIT: P.st.A.VIT, ESP: P.st.A.ESP })) };
  await page.evaluate(() => G.save(true));
  R.gravouBalV = await page.evaluate(() => JSON.parse(store.get(SKEY(P.slot))).balV);
  await toTitle(); await page.click(`[data-play="${R.antes.slot}"]`); await waitPlay();
  R.carga2 = { toasts: await watch(6500) };
  R.erros = await page.evaluate(() => G.errReport().map(e => e.m)); R.logs = logs;
  console.log(JSON.stringify(R, null, 1)); fs.writeFileSync(OUT + 'audit_save_result.json', JSON.stringify(R, null, 1));
  await browser.close();
})().catch(e => { console.error('ERRO', e); process.exit(1); });
