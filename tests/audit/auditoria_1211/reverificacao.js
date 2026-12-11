// Script da auditoria independente de 11/12/2026 (equilíbrio das classes), copiado para reverificar as correções M1, M2, M3, B1, B2, B5 e a ficha (B7).
// Saída em tests/audit/auditoria_1211/saida (ou PV_OUT).
// Reverificação das correções da auditoria no build 8798 (pedravale2-95be1c46e6, commit 5a16af8)
// uso: NODE_PATH=... node audit_reverif.js [porta=8798]
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = (process.env.PV_OUT || require('path').join(__dirname, 'saida')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
const PORT = process.argv[2] || process.env.PV_PORT || 8798;
const R = {};
const log = (k, v) => { R[k] = v; console.log(k, JSON.stringify(v)); };

async function boot(browser, cls, diff, opt = {}) {
  const ctx = opt.ctx || await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 });
  const page = opt.page || await ctx.newPage(); const logs = [];
  page.on('pageerror', e => logs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') logs.push('console: ' + m.text()); });
  await page.goto(`http://localhost:${PORT}/index.html`);
  await page.waitForFunction(() => window.__pv && window.G && G.mode === 'title', null, { timeout: 90000 });
  if (opt.play !== undefined) {
    await page.click(`[data-play="${opt.play}"]`);
  } else {
    await page.click('[data-new="0"]');
    await page.waitForTimeout(300);
    if (opt.shot) await page.screenshot({ path: OUT + 'escolha_classe_inicial.png' });
    await page.click(`[data-cls="${cls}"]`);
    if (diff) await page.click(`[data-dif="${diff}"]`);
    await page.waitForTimeout(200);
    if (opt.shot) await page.screenshot({ path: OUT + `escolha_classe_${cls}${diff ? '_' + diff : ''}.png` });
    await page.click('[data-start]');
  }
  await page.waitForFunction(() => G.mode === 'play' && G.scene && G.scene.sys.isActive() && window.__pv.P && window.__pv.P.sprite, null, { timeout: 60000 });
  await page.waitForTimeout(400);
  const ev = (f, a) => page.evaluate(f, a);
  const gwait = async sec => { const t0 = await ev(() => G.time); await page.waitForFunction(t => G.time >= t, t0 + sec, { timeout: 120000, polling: 50 }); };
  const region = async id => { await ev(id => G.gotoRegion(id, 'way'), id); await page.waitForFunction(id => !G.changing && G.map && G.map.id === id && window.__pv.P.sprite && window.__pv.P.sprite.active, id, { timeout: 60000 }); await page.waitForTimeout(300); };
  return { ctx, page, logs, ev, gwait, region };
}

const FIND_OPEN = () => {
  for (let r = 0; r < 40; r++) for (let k = 0; k < 64; k++) {
    const x = P.x + Math.cos(k / 64 * 6.283) * r * 16, y = P.y + Math.sin(k / 64 * 6.283) * r * 16; let livre = true;
    for (let dx = -170; dx <= 170 && livre; dx += 4) for (const dy of [-40, -20, 0, 20, 40]) if (blocked(x + dx, y + dy, PR + 1)) { livre = false; break; }
    if (livre) return { x, y };
  }
  return null;
};

(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const t0 = Date.now();
  try {
    const A = await boot(browser, 'esp', null);
    log('versao', await A.ev(async () => { try { const t = await (await fetch('sw.js')).text(); return (t.match(/VERSION = '([^']+)'/) || [])[1]; } catch (e) { return String(e); } }));
    // textos (B1, B5)
    await A.ev(() => { for (let l = 1; l < 25; l++) { P.lvl++; P.points++; P.free += 3; } calcStats(); P.hp = P.st.hp; P.mp = P.st.mp; P.ranks.investida = 1; P.ranks.grito = 1; });
    log('texto_grito', await A.ev(() => SK.grito.desc(1)));
    await A.ev(() => { pTab.char = 'attr'; G.openPanel('char'); }); await A.page.waitForTimeout(400);
    log('ficha_regen_esp', await A.ev(() => { const b = document.getElementById('pBody'); const t = b ? b.innerText.split('\n').filter(l => /Regenera/.test(l) || /por acerto/.test(l)) : null; const el = [...document.querySelectorAll('#pBody dt')].find(d => /Regenera/.test(d.textContent)); if (el) el.scrollIntoView({ block: 'center' }); return { linhas: t, dd: el && el.nextElementSibling ? el.nextElementSibling.textContent : null }; }));
    await A.page.waitForTimeout(200); await A.page.screenshot({ path: OUT + 'reverif_ficha_esp_regen.png' });
    await A.ev(() => G.closeAll());
    // Grito
    await A.region('campina'); await A.gwait(.3);
    const spot = await A.ev(FIND_OPEN);
    await A.ev(s => { P.x = s.x; P.y = s.y; P.face = 0; P.inv = 1e9; }, spot);
    const limpa = () => A.ev(() => { for (const m of G.mobs) if (!m.dead && !m.def.boss && Math.hypot(m.x - P.x, m.y - P.y) < 500) despawnMob(m); G.projs.length = 0; });
    await limpa();
    const tipo = await A.ev(() => regionTypes().find(t => !MOBS[t].static && MOBS[t].ai !== 'ambush' && !MOBS[t].boss && MOBS[t].rng <= 40));
    log('tipo_corpo_a_corpo', tipo);
    log('grito_excecoes', await A.ev(t => {
      G.paused = true; const ms = {};
      ms.mini = makeMob(MINIS.campina.base, MINIS.campina.lvl, P.x + 70, P.y, { mini: MINIS.campina, camp: null });
      ms.chefe = makeMob('rei_gosma', 6, P.x - 70, P.y, { camp: null });
      ms.fixo = makeMob('ninho', 5, P.x, P.y + 60, { camp: null });
      ms.comum = makeMob(t, 1, P.x, P.y - 60, { camp: null });
      ms.sapoAjudante = makeMob('sapo', 18, P.x + 50, P.y + 40, { minion: 1, camp: null });
      for (const m of Object.values(ms)) { m.state = m.def.static ? 'chase' : 'idle'; }
      P.cds = {}; CAST.grito(1); const r = {}; for (const [k, m] of Object.entries(ms)) { r[k] = { taunt: m.tauntT || 0, state: m.state }; despawnMob(m); } G.paused = false; return r;
    }, tipo));
    // corpo a corpo provocado continua vindo (distância em 1,5 s)
    const vem = {};
    for (const caso of ['semGrito', 'comGrito']) {
      await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
      await A.ev(([t, caso]) => { const m = makeMob(t, 1, P.x + 110, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'idle'; window.__cm = m; if (caso === 'comGrito') { P.cds = {}; CAST.grito(1); } }, [tipo, caso]);
      await A.gwait(1.5);
      vem[caso] = await A.ev(() => { const r = { dist: Math.round(Math.hypot(__cm.x - P.x, __cm.y - P.y)), estado: __cm.state, taunt: +(__cm.tauntT || 0).toFixed(1) }; despawnMob(__cm); return r; });
    }
    log('grito_corpo_a_corpo_1_5s', vem);
    // atirador: tiros em 3 s
    const arqT = await A.ev(() => Object.keys(MOBS).find(k => MOBS[k].ai === 'archer' && !MOBS[k].boss));
    const tiros = {};
    for (const caso of ['semGrito', 'comGrito']) {
      await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
      await A.ev(([at, caso]) => {
        window.__shots = 0; if (!window.__shootOrig) { window.__shootOrig = shoot; } shoot = function (o) { if (o && o.src === window.__arq) __shots++; return __shootOrig.apply(this, arguments); };
        const a = makeMob(at, 5, P.x + 100, P.y + 4, { camp: null }); a.maxhp = a.hp = 1e6; a.state = 'chase'; a.cd = 0; window.__arq = a; if (caso === 'comGrito') { P.cds = {}; CAST.grito(1); }
      }, [arqT, caso]);
      await A.gwait(3);
      tiros[caso] = await A.ev(() => { const r = { tiros: __shots, dist: Math.round(Math.hypot(__arq.x - P.x, __arq.y - P.y)), taunt: +(__arq.tauntT || 0).toFixed(1) }; despawnMob(__arq); shoot = __shootOrig; return r; });
    }
    log('grito_atirador_3s', { tipo: arqT, ...tiros });
    // enraizado
    const raiz = {};
    for (const caso of ['semGrito', 'comGrito']) {
      await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
      await A.ev(([t, caso]) => { const m = makeMob(t, 1, P.x + 90, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'chase'; m.root = 5; window.__rz = m; window.__rx = m.x; if (caso === 'comGrito') { P.cds = {}; CAST.grito(1); } }, [tipo, caso]);
      await A.gwait(1.5);
      raiz[caso] = await A.ev(() => { const r = { andou: Math.round(Math.hypot(__rz.x - __rx, 0)), raizRestante: +__rz.root.toFixed(1) }; despawnMob(__rz); return r; });
    }
    log('grito_enraizado_1_5s', raiz);
    await A.ev(() => { P.inv = 0; });
    // M1: ajudante do Lich perto/longe da casa
    await A.region('ruinas'); await A.gwait(.3);
    log('m1_ajudante_lich', await A.ev(() => {
      const b = G.boss; if (!b) return { semChefe: 1 };
      const h = b.home || { x: b.x, y: b.y }, out = { chefe: b.type };
      for (const [k, d] of [['ajudante_5_ladrilhos', 5 * 16], ['ajudante_25_ladrilhos', 25 * 16]]) {
        b.lastHit = 10; const s = makeMob('esq_arco', 25, h.x + d, h.y, { minion: 1, camp: null }); s.maxhp = s.hp = 1e6;
        hitMob(s, 1, 'fis'); out[k] = +b.lastHit.toFixed(2); despawnMob(s);
      }
      b.lastHit = 10; const c = makeMob('esq_arco', 25, h.x + 80, h.y, { camp: null }); c.maxhp = c.hp = 1e6; hitMob(c, 1, 'fis'); out.comum_5_ladrilhos = +b.lastHit.toFixed(2); despawnMob(c);
      b.lastHit = 99; return out;
    }));
    // B2: tiro da Bruxa-Mãe na linha avisada; bruxa comum continua mirando no herói
    await A.region('pantano'); await A.gwait(.3);
    log('b2_tiro', await A.ev(() => {
      const out = {}; const rec = []; const orig = shoot; shoot = function (o) { if (o && o.src) rec.push([o.src.type, +o.a.toFixed(3)]); return orig.apply(this, arguments); };
      try {
        const b = G.boss; P.inv = 1e9;
        if (b && b.type === 'bruxa_mae') { P.x = b.x; P.y = b.y - 60; b.state = 'wind'; b.t = .001; b.wa = 0; AI.healer(b, .016); b.state = 'chase'; }
        const w = makeMob('bruxa', 18, P.x + 200, P.y + 200, { camp: null }); w.state = 'wind'; w.t = .001; w.wa = 0; const hx = P.x, hy = P.y; AI.healer(w, .016);
        out.miraHeroiBruxaComum = +Math.atan2(hy - w.y, hx - w.x).toFixed(3); despawnMob(w);
        out.miraHeroiBruxaMae = b ? +Math.atan2(P.y - b.y, P.x - b.x).toFixed(3) : null;
      } finally { shoot = orig; P.inv = 0; }
      out.tiros = rec; out.linhaAvisada = 0; return out;
    }));
    // vida dos chefes no Normal
    log('vida_chefes_normal', await A.ev(() => Object.fromEntries(Object.keys(BOSS_LVL).map(t => [t, { hpx: BOSS_HPX[t], vida: mobStats(t, BOSS_LVL[t], null).maxhp }]))));
    log('erros', await A.ev(() => G.errReport().map(e => e.m)));
    log('logs', A.logs.slice(0, 10));
    await A.ctx.close();
  } catch (e) { console.error('ERRO', e); R.erro = String(e && e.stack || e); }
  fs.writeFileSync(OUT + 'audit_reverif_result.json', JSON.stringify(R, null, 1));
  console.log('FIM', Math.round((Date.now() - t0) / 1000), 's');
  await browser.close();
})();
