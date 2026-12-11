// Script da auditoria independente de 11/12/2026 (equilíbrio das classes), copiado para reverificar as correções.
// Saída em tests/audit/auditoria_1211/saida (ou PV_OUT).
// Auditoria 11/12 — testes de mecânica e capturas (1 navegador, contextos em sequência)
// uso: NODE_PATH=... node audit_jogo.js [porta=8790]
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = (process.env.PV_OUT || require('path').join(__dirname, 'saida')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
const PORT = process.argv[2] || process.env.PV_PORT || 8790;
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
    /* ===== A) Guerreiro: tela de escolha, ficha, textos, Vigor, Investida, Grito ===== */
    const A = await boot(browser, 'esp', null, { shot: true });
    // ficha teórica sem pontos livres (base + crescimento), níveis 1/10/20/25/30, 3 classes
    log('ficha_sem_pontos', await A.ev(() => {
      const k = { cls: P.cls, lvl: P.lvl, attrs: JSON.parse(JSON.stringify(P.attrs)), eq: JSON.parse(JSON.stringify(P.eq)) }, out = {};
      for (const c of ['esp', 'mag', 'arq']) { out[c] = {}; for (const L of [1, 10, 20, 25, 30]) { Object.assign(P, { cls: c, lvl: L, attrs: { FOR: 0, INT: 0, DES: 0, VIT: 0, ESP: 0 } }); P.eq = {}; calcStats(); const s = P.st; out[c][L] = { hp: Math.round(s.hp), mp: Math.round(s.mp), atk: Math.round(s.atk), atkm: Math.round(s.atkm), def: Math.round(s.def), res: Math.round(s.res), crit: +s.crit.toFixed(4), aspd: +s.aspd.toFixed(4), DES: s.A.DES, dodge: +s.dodge.toFixed(4) }; } }
      Object.assign(P, k); calcStats(); P.hp = P.st.hp; return out;
    }));
    // nível 25 com pontos para as capturas da ficha
    await A.ev(() => { for (let l = 1; l < 25; l++) { P.lvl++; P.points++; P.free += 3; } calcStats(); P.hp = P.st.hp; P.mp = P.st.mp; P.ranks.investida = 1; P.ranks.grito = 1; });
    await A.ev(() => { pTab.char = 'attr'; G.openPanel('char'); }); await A.page.waitForTimeout(400);
    await A.page.screenshot({ path: OUT + 'ficha_esp_atributos.png' });
    // rolar até a passiva
    await A.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = b.scrollHeight; }); await A.page.waitForTimeout(200);
    await A.page.screenshot({ path: OUT + 'ficha_esp_atributos_fim.png' });
    await A.ev(() => { pTab.char = 'tree'; renderPanel(); }); await A.page.waitForTimeout(300);
    for (const id of ['investida', 'grito', 'vigor']) {
      const ok = await A.page.$(`[data-node="${id}"]`); if (ok) { await ok.click(); await A.page.waitForTimeout(250); await A.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = b.scrollHeight; }); await A.page.waitForTimeout(150); await A.page.screenshot({ path: OUT + `hab_esp_${id}.png` }); }
    }
    log('textos_esp', await A.ev(() => ({ investida: SK.investida.desc(1), grito: SK.grito.desc(1), vigor: SK.vigor.desc(1), passiva: CLASSES.esp.passive[1], des: ATTRS.DES[1], cdInv: SK.investida.cd, m10grito: (typeof M10 !== 'undefined' && M10.grito) || null, m10inv: (typeof M10 !== 'undefined' && M10.investida) || null })));
    await A.ev(() => G.closeAll());

    // lugar aberto na Campina
    await A.region('campina'); await A.gwait(.3);
    const spot = await A.ev(FIND_OPEN);
    log('spot', spot);
    const limpa = () => A.ev(() => { for (const m of G.mobs) if (!m.dead && !m.def.boss && Math.hypot(m.x - P.x, m.y - P.y) < 500) despawnMob(m); G.projs.length = 0; });
    await A.ev(s => { P.x = s.x; P.y = s.y; P.face = 0; P.inv = 0; G.ev = null; G.evT = 1e9; }, spot); await limpa();
    const tipo = await A.ev(() => regionTypes().find(t => !MOBS[t].static && MOBS[t].ai !== 'ambush' && !MOBS[t].boss && !MOBS[t].ranged));
    log('tipo_campina', tipo);

    // Vigor por golpe com 1..4 alvos
    const vig = {};
    for (const n of [1, 2, 3, 4]) {
      await A.ev(s => { P.x = s.x; P.y = s.y; P.face = 0; }, spot); await limpa();
      vig[n] = await A.ev(([t, n]) => {
        const ms = []; for (let i = 0; i < n; i++) { const m = makeMob(t, 1, P.x + 14, P.y + (i - 1.5) * 3, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'idle'; ms.push(m); }
        P.cds = {}; P.mp = 0; const ok = tryCast('basic'); const got = P.mp; for (const m of ms) despawnMob(m); return { ok, got };
      }, [tipo, n]);
      await A.gwait(.7);
    }
    log('vigor_por_golpe', vig);

    // Vigor ao apanhar: corpo a corpo, sem tremor, área/veneno, queimadura, imune, esquiva, projétil com dono morto
    await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
    log('vigor_apanhando', await A.ev(t => {
      const m = makeMob(t, 1, P.x + 30, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'idle';
      const keep = { dodge: P.st.dodge, uq: P.st.uq }; P.st.dodge = 0; P.st.uq = Object.assign({}, P.st.uq, { u_coracao: 0 });
      const r = {};
      P.inv = 0; P.mp = 0; hurtPlayer(m, 1, 'fis'); r.corpo = P.mp;
      P.mp = 0; hurtPlayer(m, 1, 'mag'); r.magia = P.mp;
      P.mp = 0; hurtPlayer(m, .45, 'mag', { noFlinch: 1 }); r.semTremor = P.mp;
      P.mp = 0; hurtPlayer(null, 5, 'mag', { noFlinch: 1 }); r.area = P.mp;
      P.mp = 0; hurtPlayer(null, 0, 'mag', { pct: .05 }); r.geiserSemDono = P.mp;
      P.mp = 0; P.inv = 1; hurtPlayer(m, 1, 'fis'); r.imune = P.mp; P.inv = 0;
      P.mp = 0; P.st.dodge = 1; hurtPlayer(m, 1, 'fis'); r.esquiva = P.mp; P.st.dodge = 0;
      P.mp = 0; const hp0 = P.hp; for (let i = 0; i < 30; i++) hurtPlayer(m, .01, 'fis'); r.trintaGolpesFracos = P.mp; r.vidaPerdida30 = Math.round(hp0 - P.hp);
      P.st.dodge = keep.dodge; P.st.uq = keep.uq; despawnMob(m); calcStats(); P.hp = P.st.hp; return r;
    }, tipo));

    // Vigor apanhando de 6 gosmas comuns do nível 1 por 8 s, sem atacar (Guerreiro nível 25, regeneração de Vigor zerada)
    await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
    await A.ev(t => { window.__ms = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, m = makeMob(t, 1, P.x + Math.cos(a) * 16, P.y + Math.sin(a) * 12, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'chase'; __ms.push(m); } P.mp = 0; window.__hp0 = P.hp; window.__mpr = P.st.mpr; P.st.mpr = 0; G.atkHeld = false; }, tipo);
    await A.gwait(8);
    log('farm_vigor_8s', await A.ev(() => { const r = { vigor: Math.round(P.mp), vigorMax: Math.round(P.st.mp), vidaPerdida: Math.round(__hp0 - P.hp), vida: Math.round(P.hp) }; P.st.mpr = __mpr; for (const m of __ms) despawnMob(m); calcStats(); P.hp = P.st.hp; return r; }));

    // Investida: campo aberto (sem alvo), com alvo a 115 px, borda do mapa
    await A.ev(s => { P.x = s.x; P.y = s.y; P.face = 0; P.status = {}; }, spot); await limpa();
    const inv = {};
    for (const caso of ['livre', 'alvo115']) {
      await A.ev(([s, caso, t]) => { P.x = s.x - 60; P.y = s.y; P.face = 0; P.cds = {}; P.mp = P.st.mp; P.status = {}; window.__x0 = P.x; window.__y0 = P.y; if (caso === 'alvo115') { const m = makeMob(t, 1, P.x + 115, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'idle'; window.__alvo = m; } window.__ok = tryCast('investida'); window.__inv = P.inv; }, [spot, caso, tipo]);
      await A.gwait(.8);
      inv[caso] = await A.ev(() => { const r = { ok: __ok, inv: +(__inv || 0).toFixed(2), anda: Math.round(Math.hypot(P.x - __x0, P.y - __y0)) }; if (window.__alvo) { r.alvoAcertado = __alvo.hp < 1e6; despawnMob(__alvo); window.__alvo = null; } return r; });
      await A.gwait(4.2);
    }
    // borda do mapa (oeste): o herói fica dentro do mapa
    inv.borda = await A.ev(() => {
      const M = G.map; let best = null;
      for (let ty = 2; ty < M.h - 2 && !best; ty++) { const x = 1 * 16 + 8 + 6, y = ty * 16 + 8; if (!blocked(x, y, PR + 1) && !blocked(x + 40, y, PR + 1)) best = { x: x + 20, y }; }
      return best;
    });
    if (inv.borda) {
      await A.ev(b => { P.x = b.x; P.y = b.y; P.face = Math.PI; P.cds = {}; P.mp = P.st.mp; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 200) despawnMob(m); window.__x0 = P.x; tryCast('investida'); }, inv.borda);
      await A.gwait(.8);
      Object.assign(inv.borda, await A.ev(() => ({ xFim: Math.round(P.x), mapa: G.map.id, dentro: P.x >= 0 && P.x <= G.map.w * 16, bloqueado: blocked(P.x, P.y, PR) })));
    }
    log('investida_campina', inv);

    // Investida contra parede na Mina e nas Ruínas (8 direções, vários lugares)
    for (const reg of ['mina', 'ruinas']) {
      await A.region(reg); await A.gwait(.3);
      await A.ev(() => { P.inv = 1e9; for (const m of G.mobs) if (!m.def.boss) despawnMob(m); });
      const casos = await A.ev(() => {
        const out = []; const M = G.map;
        for (let tries = 0; tries < 4000 && out.length < 16; tries++) {
          const x = rand(40, M.w * 16 - 40), y = rand(40, M.h * 16 - 40); if (blocked(x, y, PR + 2)) continue;
          const a = Math.floor(rand(0, 8)) * Math.PI / 4; let dw = null;
          for (let d = 4; d <= 100; d += 2) { if (blocked(x + Math.cos(a) * d, y + Math.sin(a) * d, PR)) { dw = d; break; } }
          if (dw !== null && dw > 10) out.push({ x, y, a, dw });
        }
        return out;
      });
      const res = [];
      for (const c of casos) {
        if (await A.ev(() => G.map.id) !== reg) { await A.region(reg); await A.gwait(.3); await A.ev(() => { P.inv = 1e9; for (const m of G.mobs) if (!m.def.boss) despawnMob(m); }); } // a Investida anterior entrou numa saída do mapa (troca de mapa, não parede)
        await A.ev(c => { P.x = c.x; P.y = c.y; P.face = c.a; P.cds = {}; P.mp = P.st.mp; P.status = {}; P.dash = null; window.__c = c; P.dash = { t: .37, a: c.a, speed: 300, hit: new Set(), mult: 1, heavy: 2 }; }, c);
        await A.gwait(.6);
        res.push(await A.ev(() => { const c = __c; const ex = P.x, ey = P.y; let cruzou = false; const L = Math.hypot(ex - c.x, ey - c.y); for (let s = 0; s <= L; s += 1) { const px = c.x + (ex - c.x) * s / (L || 1), py = c.y + (ey - c.y) * s / (L || 1); if (solidAt(px, py)) { cruzou = true; break; } } return { dw: c.dw, anda: Math.round(L), cruzou, dentroDaParede: blocked(P.x, P.y, PR - 1), mapa: G.map.id }; }));
      }
      { const ok = res.filter(r => r.mapa === reg); log('investida_parede_' + reg, { n: ok.length, saiuDoMapa: res.length - ok.length, cruzou: ok.filter(r => r.cruzou).length, dentro: ok.filter(r => r.dentroDaParede).length, passouDoMuro: ok.filter(r => r.anda > r.dw + 6).length, casos: res.slice(0, 16) }); }
    }
    await A.ev(() => { P.inv = 0; });

    // Grito: mini-chefe, chefe, fixo, atirador (tiros em 3 s), monstro enraizado, ajudante do chefe
    await A.region('campina'); await A.gwait(.3);
    await A.ev(s => { P.x = s.x; P.y = s.y; P.face = 0; P.inv = 1e9; }, spot); await limpa();
    log('grito_excecoes', await A.ev(t => {
      G.paused = true; const ms = {};
      ms.mini = makeMob(MINIS.campina.base, MINIS.campina.lvl, P.x + 70, P.y, { mini: MINIS.campina, camp: null });
      ms.chefe = makeMob('rei_gosma', 6, P.x - 70, P.y, { camp: null });
      ms.fixo = makeMob('ninho', 5, P.x, P.y + 60, { camp: null });
      ms.comum = makeMob(t, 1, P.x, P.y - 60, { camp: null });
      ms.sapoAjudante = makeMob('sapo', 18, P.x + 50, P.y + 40, { minion: 1, camp: null });
      for (const m of Object.values(ms)) { m.state = m.def.static ? 'chase' : 'idle'; }
      CAST.grito(1); const r = {}; for (const [k, m] of Object.entries(ms)) { r[k] = { taunt: m.tauntT || 0, state: m.state }; despawnMob(m); } G.paused = false; return r;
    }, tipo));
    // atirador: quantos tiros em 3 s com e sem Grito
    const arqT = await A.ev(() => Object.keys(MOBS).find(k => MOBS[k].ai === 'archer' && !MOBS[k].boss));
    const tiros = {};
    for (const caso of ['semGrito', 'comGrito']) {
      await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
      await A.ev(([at, caso]) => {
        window.__shots = 0; if (!window.__shootOrig) { window.__shootOrig = shoot; } shoot = function (o) { if (o && o.src === window.__arq) __shots++; return __shootOrig.apply(this, arguments); };
        const a = makeMob(at, 5, P.x + 100, P.y + 4, { camp: null }); a.maxhp = a.hp = 1e6; a.state = 'chase'; a.cd = 0; window.__arq = a; if (caso === 'comGrito') CAST.grito(1);
      }, [arqT, caso]);
      await A.gwait(3);
      tiros[caso] = await A.ev(() => { const r = { tiros: __shots, dist: Math.round(Math.hypot(__arq.x - P.x, __arq.y - P.y)) }; despawnMob(__arq); shoot = __shootOrig; return r; });
    }
    log('grito_atirador_3s', { tipo: arqT, ...tiros });
    // enraizado: anda provocado?
    const raiz = {};
    for (const caso of ['semGrito', 'comGrito']) {
      await A.ev(s => { P.x = s.x; P.y = s.y; }, spot); await limpa();
      await A.ev(([t, caso]) => { const m = makeMob(t, 1, P.x + 90, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'chase'; m.root = 5; window.__rz = m; window.__rx = m.x; if (caso === 'comGrito') CAST.grito(1); }, [tipo, caso]);
      await A.gwait(1.5);
      raiz[caso] = await A.ev(() => { const r = { andou: Math.round(Math.hypot(__rz.x - __rx, 0)), raizRestante: +__rz.root.toFixed(1) }; despawnMob(__rz); return r; });
    }
    log('grito_enraizado_1_5s', raiz);
    // atrás de parede (sem linha de visão) — procura um lugar com parede entre herói e monstro
    await A.ev(() => { P.inv = 0; });
    log('erros_A', await A.ev(() => G.errReport().map(e => e.m)));
    log('logs_A', A.logs.slice(0, 10));
    await A.ctx.close();
    console.log('t', Math.round((Date.now() - t0) / 1000));

    /* ===== B) Mago: ficha, Fluxo, save antigo sem balV (nível 25, pontos em INT/ESP) ===== */
    const B = await boot(browser, 'mag', null, {});
    await B.ev(() => { for (let l = 1; l < 25; l++) { P.lvl++; P.points++; P.free += 3; } P.attrs.INT += 40; P.attrs.ESP += 32; P.free = 0; calcStats(); P.hp = P.st.hp; P.mp = P.st.mp; });
    await B.ev(() => { pTab.char = 'attr'; G.openPanel('char'); }); await B.page.waitForTimeout(400);
    await B.page.screenshot({ path: OUT + 'ficha_mag_atributos.png' });
    await B.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = b.scrollHeight; }); await B.page.waitForTimeout(200);
    await B.page.screenshot({ path: OUT + 'ficha_mag_atributos_fim.png' });
    await B.ev(() => { pTab.char = 'tree'; renderPanel(); }); await B.page.waitForTimeout(300);
    const fl = await B.page.$('[data-node="fluxo"]'); if (fl) { await fl.click(); await B.page.waitForTimeout(250); await B.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = b.scrollHeight; }); await B.page.screenshot({ path: OUT + 'hab_mag_fluxo.png' }); }
    await B.ev(() => G.closeAll());
    const magNow = await B.ev(() => ({ hp: Math.round(P.st.hp), mp: Math.round(P.st.mp), atkm: Math.round(P.st.atkm), res: Math.round(P.st.res), def: Math.round(P.st.def), A: P.st.A }));
    log('mago25_pontos_INT40_ESP32', magNow);
    // grava como save antigo (sem balV) e recarrega
    await B.ev(() => { const o = serialize(); delete o.balV; o.savedAt = Date.now(); store.set(SKEY(P.slot), JSON.stringify(o)); store.set('pedravale2_last', String(P.slot)); window.__slot = P.slot; });
    const slot = await B.ev(() => __slot);
    const page2 = B.page; const toasts = [];
    const B2 = await boot(browser, 'mag', null, { ctx: B.ctx, page: page2, play: slot });
    const tA = Date.now();
    while (Date.now() - tA < 7000) { const ts = await B2.ev(() => [...document.querySelectorAll('#toast .t')].map(d => d.textContent)); for (const t of ts) if (!toasts.includes(t)) { toasts.push(t); if (t.startsWith('Novidade')) await page2.screenshot({ path: OUT + 'aviso_novidade.png' }); } await page2.waitForTimeout(250); }
    const after = await B2.ev(() => ({ balV: P.balV, hp: Math.round(P.st.hp), lvl: P.lvl, A: P.st.A }));
    log('save_antigo_1a_carga', { toasts, after });
    await B2.ev(() => G.save(true));
    const saved = await B2.ev(() => { try { return JSON.parse(store.get(SKEY(P.slot))).balV; } catch (e) { return 'erro'; } });
    const B3 = await boot(browser, 'mag', null, { ctx: B.ctx, page: page2, play: slot });
    const toasts2 = []; const tB = Date.now();
    while (Date.now() - tB < 6500) { const ts = await B3.ev(() => [...document.querySelectorAll('#toast .t')].map(d => d.textContent)); for (const t of ts) if (!toasts2.includes(t)) toasts2.push(t); await page2.waitForTimeout(250); }
    log('save_antigo_2a_carga', { balVgravado: saved, toasts: toasts2 });
    log('erros_B', await B3.ev(() => G.errReport().map(e => e.m)));
    log('logs_B', B.logs.concat(B2.logs, B3.logs).slice(0, 10));
    await B.ctx.close();
    console.log('t', Math.round((Date.now() - t0) / 1000));

    /* ===== C) Arqueiro: ficha nível 30; Pesadelo: vida dos chefes e mini-chefes ===== */
    const C = await boot(browser, 'arq', 'pesadelo', { shot: true });
    await C.ev(() => { for (let l = 1; l < 30; l++) { P.lvl++; P.points++; P.free += 3; } P.attrs.DES += 70; P.free = 17; calcStats(); P.hp = P.st.hp; });
    await C.ev(() => { pTab.char = 'attr'; G.openPanel('char'); }); await C.page.waitForTimeout(400);
    await C.page.screenshot({ path: OUT + 'ficha_arq_atributos.png' });
    await C.ev(() => { const b = document.getElementById('pBody'); b.scrollTop = b.scrollHeight; }); await C.page.waitForTimeout(200);
    await C.page.screenshot({ path: OUT + 'ficha_arq_atributos_fim.png' });
    await C.ev(() => G.closeAll());
    log('arq30_DES70_pesadelo', await C.ev(() => ({ crit: +P.st.crit.toFixed(3), aspd: +P.st.aspd.toFixed(3), atk: Math.round(P.st.atk), DES: P.st.A.DES })));
    log('vida_chefes_pesadelo', await C.ev(() => {
      const out = {}; for (const t of Object.keys(BOSS_LVL)) { const s = mobStats(t, BOSS_LVL[t], null), b = mobStats(t, BOSS_LVL[t], null, 1); out[t] = { hpx: BOSS_HPX[t], vida: s.maxhp, semFator: b.maxhp, atk: Math.round(s.atk) }; }
      for (const [reg, MI] of Object.entries(MINIS)) { const m = makeMob(MI.base, MI.lvl, P.x + 300, P.y + 300, { mini: MI, camp: null }); out['mini_' + reg] = { vida: m.maxhp, hpx: m.hpx }; despawnMob(m); }
      return out;
    }));
    log('erros_C', await C.ev(() => G.errReport().map(e => e.m)));
    log('logs_C', C.logs.slice(0, 10));
    await C.ctx.close();
  } catch (e) { console.error('ERRO', e); R.erro = String(e && e.stack || e); }
  fs.writeFileSync(OUT + 'audit_jogo_result.json', JSON.stringify(R, null, 1));
  console.log('fim', Math.round((Date.now() - t0) / 1000), 's');
  await browser.close();
})();
