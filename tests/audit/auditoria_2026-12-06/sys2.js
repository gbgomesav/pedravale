// Auditoria: Nevasca (empurrão x área), maestria (área/visual/FPS), rastreador de missões, capturas
const { start } = require('../lib');
const OUT = require('path').join(__dirname, 'saida') + '/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const R = {};
  // tela de escolha de classe (paisagem e retrato)
  {
    const { chromium } = require('playwright');
    for (const [nm, vp] of [['escolha_paisagem', { width: 844, height: 390 }], ['escolha_retrato', { width: 390, height: 844 }]]) {
      const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await (await b.newContext({ viewport: vp })).newPage();
      await p.goto('http://localhost:8790/index.html'); await p.waitForFunction(() => window.G && G.mode === 'title', null, { timeout: 60000 });
      await p.click('[data-new="0"]'); await p.click('[data-cls="esp"]'); await sleep(400); await p.screenshot({ path: OUT + nm + '.png' });
      R[nm] = await p.evaluate(() => document.querySelector('[data-cls="esp"]').innerText.replace(/\s+/g, ' ').slice(0, 200));
      await b.close();
    }
  }
  const g = await start('mag');
  await g.region('campina');
  const clear = () => g.ev(() => { for (const m of G.mobs) if (!m.def.boss) { m.dead = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); } G.mobs = G.mobs.filter(m => !m.dead); });
  await clear();
  // Nevasca com monstros parados (root): conta ticks com e sem empurrão
  for (const mode of ['normal', 'semEmpurrao']) {
    R['nev_' + mode] = await g.ev(async (mode) => {
      P.inv = 999; P.ranks.gelo = 1; P.mp = P.st.mp; P.cds = {};
      const ms = []; for (let i = 0; i < 3; i++) { const m = makeMob('gosma', 1, P.x + 70 + i * 10, P.y + (i - 1) * 12); m.maxhp = m.hp = 1e6; m.atk = 0; m.root = 99; ms.push(m); }
      const hits = [0, 0, 0]; const oH = hitMob; hitMob = function (m, mult, type, el, o = {}) { if (o.skill === 'gelo') { const i = ms.indexOf(m); if (i >= 0) hits[i]++; if (mode !== 'normal') o.noKnock = 1; } return oH.call(this, m, mult, type, el, o); };
      const p0 = ms.map(m => [m.x, m.y]);
      CAST.gelo(1); const A = G.areas[G.areas.length - 1]; const c = [A.x, A.y];
      await new Promise(r => setTimeout(r, 5000)); hitMob = oH;
      const moved = ms.map((m, i) => Math.round(Math.hypot(m.x - p0[i][0], m.y - p0[i][1])));
      const fromCenter = ms.map(m => Math.round(Math.hypot(m.x - c[0], m.y - c[1])));
      for (const m of ms) { m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); } G.mobs = G.mobs.filter(m => !ms.includes(m));
      return { hits, movedPx: moved, distFromCenterPx: fromCenter, areaR: A.r };
    }, mode);
  }
  // maestria: banner ao chegar a 4; painel mostra área
  R.mastBanner = await g.ev(() => { const shown = []; const ob = G.banner; G.banner = (a, b) => { shown.push(a + ' | ' + b); return ob.call(G, a, b); }; P.mast.fogo = { l: 3, x: 0 }; gainMastery('fogo', mNeed(3)); P.mast.fogo = { l: 6, x: 0 }; gainMastery('fogo', mNeed(6)); P.mast.fogo = { l: 9, x: 0 }; gainMastery('fogo', mNeed(9)); G.banner = ob; return shown; });
  R.mastPanel = await g.ev(() => { pTab.node = 'gelo'; P.mast.gelo = { l: 7, x: 0 }; G.openPanel('char'); const tb = document.querySelector('[data-tab="tree"],[data-ctab="tree"]'); if (tb) tb.click(); const t = (document.getElementById('pBody').innerText.match(/Maestria 7[^\n]*/) || [''])[0]; return t; });
  await g.shot('x'); await g.ev(() => G.closeAll());
  // capturas Nevasca maestria 1 x 10
  for (const L of [1, 10]) {
    await g.ev((L) => { P.inv = 999; P.mast.gelo = { l: L, x: 0 }; P.cds = {}; P.mp = P.st.mp; const m = makeMob('gosma', 1, P.x + 60, P.y); m.maxhp = m.hp = 1e6; m.atk = 0; m.root = 99; window.__m = m; CAST.gelo(1); }, L);
    await sleep(1500); await g.page.screenshot({ path: OUT + 'nevasca_m' + L + '.png' });
    R['nevR_m' + L] = await g.ev(() => { const A = G.areas[G.areas.length - 1]; const m = window.__m; m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); G.mobs = G.mobs.filter(x => x !== m); return A && A.r; });
    await sleep(3500);
  }
  // FPS: 12 monstros, spam de magias com maestria 1 e 10
  for (const L of [1, 10]) {
    await clear();
    R['fps_m' + L] = await g.ev(async (L) => {
      for (const id of ['basic', 'fogo', 'gelo', 'raio', 'meteoro', 'inferno', 'prisao']) P.mast[id] = { l: L, x: 0 };
      for (const id of ['fogo', 'gelo', 'raio', 'meteoro']) P.ranks[id] = 5;
      const ms = []; for (let i = 0; i < 12; i++) { const m = makeMob('gosma', 1, P.x + 40 + (i % 4) * 14, P.y - 30 + Math.floor(i / 4) * 20); m.maxhp = m.hp = 1e7; m.atk = 0; m.root = 999; ms.push(m); }
      let frames = 0, minDt = 0; const t0 = performance.now(); let last = t0; let worst = 0;
      const iv = setInterval(() => { P.mp = P.st.mp; P.inv = 99; P.cds = {}; P.casting = null; for (const id of ['fogo', 'gelo', 'raio', 'meteoro']) CAST[id](5); }, 600);
      await new Promise(res => { const f = () => { const n = performance.now(); worst = Math.max(worst, n - last); last = n; frames++; if (n - t0 < 8000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      clearInterval(iv);
      const r = { fps: +(frames / 8).toFixed(1), worstFrameMs: Math.round(worst), areas: G.areas.length, objs: G.scene.children.list.length };
      for (const m of ms) { m.dead = 1; m.sprite.destroy(); m.shadow.destroy(); } G.mobs = G.mobs.filter(m => !ms.includes(m));
      return r;
    }, L);
    if (L === 10) await g.page.screenshot({ path: OUT + 'spam_m10.png' });
  }
  // Rastreador de missões
  await g.region('vila'); await clear();
  R.tracker = {};
  await g.ev(() => { P.inv = 0; acceptQuest('c1_chegada'); P.quests.active.c1_chegada && (P.quests.active.c1_chegada.p = [1, 1]); });
  // forçar: completa c1_chegada e aceita c1_gosmas
  await g.ev(() => { delete P.quests.active.c1_chegada; (P.quests.done = P.quests.done || {}); if (Array.isArray(P.quests.done)) P.quests.done.push('c1_chegada'); else P.quests.done.c1_chegada = 1; acceptQuest('c1_gosmas'); renderTracker(); });
  await sleep(800);
  R.tracker.closed = await g.ev(() => ({ btn: document.getElementById('trBtn').innerText, btnHidden: document.getElementById('trBtn').hidden, listHidden: document.getElementById('trList').hidden, rect: document.getElementById('tracker').getBoundingClientRect().toJSON() }));
  await g.page.screenshot({ path: OUT + 'tracker_fechado.png' });
  await g.page.click('#trBtn'); await sleep(700);
  R.tracker.open = await g.ev(() => ({ listHidden: document.getElementById('trList').hidden, list: document.getElementById('trList').innerText, rect: document.getElementById('tracker').getBoundingClientRect().toJSON() }));
  await g.page.screenshot({ path: OUT + 'tracker_aberto.png' });
  await g.page.keyboard.press('KeyL'); await sleep(700);
  R.tracker.afterL = await g.ev(() => document.getElementById('trList').hidden);
  await g.ev(() => questProgress('kill', 'gosma', 1)); await sleep(900);
  R.tracker.flash = await g.ev(() => ({ hidden: document.getElementById('trFlash').hidden, txt: document.getElementById('trFlash').innerText }));
  await g.page.screenshot({ path: OUT + 'tracker_aviso.png' });
  await sleep(3200);
  R.tracker.flashAfter3s = await g.ev(() => document.getElementById('trFlash').hidden);
  await g.ev(() => questProgress('kill', 'gosma', 7)); await sleep(900);
  R.tracker.flashDone = await g.ev(() => ({ txt: document.getElementById('trFlash').innerText, ready: document.getElementById('trBtn').className }));
  // J ainda ataca? (tecla J = ataque)
  // retrato
  await g.page.setViewportSize({ width: 390, height: 844 }); await sleep(1200); await g.page.screenshot({ path: OUT + 'retrato_jogo.png' });
  await g.page.click('#trBtn').catch(() => {}); await sleep(600); await g.page.screenshot({ path: OUT + 'retrato_tracker_aberto.png' });
  R.tracker.portraitRect = await g.ev(() => ({ tr: document.getElementById('tracker').getBoundingClientRect().toJSON(), joy: document.getElementById('joy').getBoundingClientRect().toJSON() }));
  await g.page.setViewportSize({ width: 844, height: 390 }); await sleep(800);
  // estações da vila
  R.stations = await g.ev(() => G.map.stations.map(s => s.key + '@' + s.x + ',' + s.y));
  for (const [k, x, y] of [['bancada', 18, 27], ['serraria', 6, 24], ['tear', 30, 27], ['joalheria', 27, 24]]) {
    await g.ev(([x, y]) => { P.x = x * 16 + 16; P.y = y * 16 + 40; }, [x, y]); await sleep(700); await g.page.screenshot({ path: OUT + 'estacao_' + k + '.png' });
  }
  // erva-doce na campina
  await g.region('campina');
  R.erva = await g.ev(() => { const n = G.map.nodes.filter(n => n.type === 'erva_doce'); if (n[0]) { P.x = n[0].x * 16 + 8; P.y = n[0].y * 16 + 30; } return { count: n.length, first: n[0] && [n[0].x, n[0].y] }; });
  await sleep(2500); await g.page.screenshot({ path: OUT + 'erva_doce.png' });
  R.err = await g.ev(() => G.errReport().map(e => e.m)); R.logs = g.logs.filter(l => !/GPU stall|AudioContext/.test(l)).slice(0, 10);
  await g.close();
  require('fs').writeFileSync(OUT + 'sys2.json', JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error('FAIL', e); process.exit(1); });
