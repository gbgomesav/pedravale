const { chromium } = require('playwright');
const OUT = require('path').join(__dirname, 'shots') + '/'; require('fs').mkdirSync(OUT, { recursive: true });
async function start(cls = 'esp', o = {}) {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: o.vp || { width: 844, height: 390 }, deviceScaleFactor: 1, hasTouch: !!o.touch });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') logs.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', e => logs.push('pageerror: ' + e.message));
  await page.goto(`http://localhost:${process.env.PV_PORT || 8790}/index.html`);
  await page.waitForFunction(() => window.__pv && window.G && G.mode === 'title', null, { timeout: 60000 });
  await page.evaluate(() => { try { localStorage.removeItem('pedravale2_err'); } catch (e) { } });
  await page.click('[data-new="0"]');
  await page.click(`[data-cls="${cls}"]`);
  if (o.diff) await page.click(`[data-dif="${o.diff}"]`);
  await page.click('[data-start]');
  await page.waitForFunction(() => G.mode === 'play' && G.scene && G.scene.sys.isActive() && window.__pv.P && window.__pv.P.sprite, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  const api = {
    browser, page, logs,
    ev: (fn, arg) => page.evaluate(fn, arg),
    wait: ms => page.waitForTimeout(ms),
    shot: async name => { await page.screenshot({ path: OUT + name + '.png' }); return OUT + name + '.png'; },
    // espera até G.time avançar dt segundos de jogo
    gwait: async (sec, maxMs = 120000) => { const t0 = await page.evaluate(() => G.time); await page.waitForFunction(t => G.time >= t, t0 + sec, { timeout: maxMs, polling: 50 }); },
    region: async (id, how = 'way') => {
      await page.evaluate(([id, how]) => G.gotoRegion(id, how), [id, how]);
      await page.waitForFunction(id => !G.changing && G.map && G.map.id === id && window.__pv.P.sprite && window.__pv.P.sprite.active, id, { timeout: 30000 });
      await page.waitForTimeout(300);
    },
    fps: async () => page.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else r(n / ((performance.now() - t0) / 1000)); }; requestAnimationFrame(f); })),
    close: () => browser.close()
  };
  return api;
}
module.exports = { start, OUT };
