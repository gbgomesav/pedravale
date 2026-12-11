// Equilíbrio das classes de 11/12/2026 (ajustes/2026-12-11-equilibrio-classes.md): Destreza, crescimento do Mago, Vigor do Guerreiro,
// Investida de 7 m, cura da Bruxa-Mãe e o fim do recuo dela, vida própria de cada chefe (mini-chefes, caçadas e masmorras sem o fator),
// Grito que provoca, o Senhor das Chamas que não reinicia ao se recompor, aviso único de novidade nos saves antigos e a ficha no celular.
// uso: node tests/equilibrio_2026-12-11.js   (servidor do docs/ na porta 8790 ou PV_PORT; roda com o Guerreiro)
const { start } = require('./audit/lib.js');
(async () => {
  const A = await start('esp'); const { ev, region, gwait } = A; const falhas = [], R = {};
  const ok = (c, msg) => { if (!c) falhas.push(msg); };
  await ev(() => { window.__pv.gainXP(2e5); calcStats(); P.hp = P.st.hp; P.inv = 1e9; G.ev = null; G.evT = 1e9; });

  /* 1) textos e números fixos */
  R.textos = await ev(() => ({ cd: SK.investida.cd, inv: SK.investida.desc(1).includes('7 m'), grito: SK.grito.desc(1).includes('Provoca por 3 s os monstros comuns a até 8 m'),
    passiva: CLASSES.esp.passive[1].includes('Vigor: +4 por golpe') && SK.vigor.desc(1).includes('Vigor: +4 por golpe'), des: ATTRS.DES[1].includes('0,25%') && ATTRS.DES[1].includes('0,3%'),
    grow: JSON.stringify(CLASSES.mag.grow) }));
  ok(R.textos.cd === 4 && R.textos.inv && R.textos.grito && R.textos.passiva && R.textos.des, 'textos/recarga: ' + JSON.stringify(R.textos));
  ok(R.textos.grow === '{"INT":1,"VIT":1}', 'Mago não cresce INT+VIT: ' + R.textos.grow);

  /* 2) Destreza: +0,25% de crítico, +0,3% de velocidade e +0,2% de esquiva por ponto (10 pontos) */
  R.des = await ev(() => { calcStats(); const a = { c: P.st.crit, s: P.st.aspd, d: P.st.dodge }; P.attrs.DES += 10; calcStats(); const r = { crit: +(P.st.crit - a.c).toFixed(4), vel: +(P.st.aspd - a.s).toFixed(4), esq: +(P.st.dodge - a.d).toFixed(4) }; P.attrs.DES -= 10; calcStats(); return r; });
  ok(R.des.crit === .025 && R.des.vel === .03 && R.des.esq === .02, 'Destreza: ' + JSON.stringify(R.des));

  /* 3) Mago no nível 25 sem pontos: INT 33, VIT 28, ESP 6 (antes VIT 4 e ESP 30) */
  R.mago = await ev(() => { const k = { cls: P.cls, lvl: P.lvl, attrs: P.attrs }; Object.assign(P, { cls: 'mag', lvl: 25, attrs: { FOR: 0, INT: 0, DES: 0, VIT: 0, ESP: 0 } }); const a = attrTotal(); Object.assign(P, k); calcStats(); return { INT: a.INT, VIT: a.VIT, ESP: a.ESP }; });
  ok(R.mago.INT === 33 && R.mago.VIT === 28 && R.mago.ESP === 6, 'atributos do Mago no nível 25: ' + JSON.stringify(R.mago));

  /* lugar aberto na Campina: 210 px livres à esquerda e 130 px à direita */
  await region('campina'); await gwait(.3);
  const spot = await ev(() => {
    for (let r = 0; r < 40; r++) for (let k = 0; k < 64; k++) { const x = P.x + Math.cos(k / 64 * 6.283) * r * 16, y = P.y + Math.sin(k / 64 * 6.283) * r * 16; let livre = true; for (let d = -210; d <= 130 && livre; d += 4) for (const dy of [-8, 0, 8]) if (blocked(x + d, y + dy, PR + 1)) { livre = false; break; } if (livre) return { x, y }; }
    return null;
  });
  ok(!!spot, 'sem lugar aberto na Campina para o teste');
  const limpa = () => ev(() => { for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 420) despawnMob(m); });
  const tipo = await ev(() => regionTypes().find(t => !MOBS[t].static && MOBS[t].ai !== 'ambush' && !MOBS[t].boss));

  /* 4) Vigor: +4 por golpe que acerta, +2 por golpe recebido (não em dano contínuo sem tremor) */
  if (spot) {
    await ev(s => { P.x = s.x; P.y = s.y; P.face = 0; }, spot); await limpa();
    R.vigor = await ev(t => {
      const m = makeMob(t, 1, P.x + 14, P.y, { camp: null }); m.maxhp = m.hp = 1e6; m.state = 'chase';
      P.cds = {}; P.mp = 0; tryCast('basic'); const acerto = P.mp;
      const inv = P.inv, dg = P.st.dodge; P.inv = 0; P.st.dodge = 0; P.st.uq = Object.assign({}, P.st.uq, { u_coracao: 0 });
      P.mp = 0; P.hp = P.st.hp; hurtPlayer(m, 1, 'fis'); const apanhou = P.mp;
      P.mp = 0; P.hp = P.st.hp; hurtPlayer(m, 1, 'fis', { noFlinch: 1 }); const continuo = P.mp;
      P.inv = inv; P.st.dodge = dg; calcStats(); P.hp = P.st.hp; despawnMob(m);
      return { acerto, apanhou, continuo };
    }, tipo);
    ok(R.vigor.acerto === 4 && R.vigor.apanhou === 2 && R.vigor.continuo === 0, 'Vigor: ' + JSON.stringify(R.vigor));

    /* 5) Investida: 7 m (112 px ±10%), imunidade 0,43 s; para na parede sem entrar nela */
    await ev(s => { P.x = s.x; P.y = s.y; P.face = 0; P.cds = {}; P.mp = P.st.mp; P.ranks.investida = Math.max(1, P.ranks.investida || 0); P.status = {}; }, spot); await limpa();
    R.investida = await ev(() => { const x0 = P.x, y0 = P.y; P.inv = 0; tryCast('investida'); return { x0, y0, inv: +P.inv.toFixed(2), dash: !!P.dash }; });
    await gwait(.8);
    R.investida.anda = await ev(r => Math.round(Math.hypot(P.x - r.x0, P.y - r.y0)), R.investida);
    ok(R.investida.dash && R.investida.inv === .43 && R.investida.anda >= 100 && R.investida.anda <= 124, 'Investida: ' + JSON.stringify(R.investida));
    R.parede = await ev(() => {
      for (let r = 0; r < 50; r++) for (let k = 0; k < 64; k++) { const x = P.x + Math.cos(k / 64 * 6.283) * r * 16, y = P.y + Math.sin(k / 64 * 6.283) * r * 16; let ok2 = !blocked(x, y, PR + 1); for (let d = 4; d <= 28 && ok2; d += 4) if (blocked(x + d, y, PR + 1)) ok2 = false; if (ok2 && blocked(x + 44, y, PR)) return { x, y }; }
      return null;
    });
    if (R.parede) {
      await ev(p => { P.x = p.x; P.y = p.y; P.face = 0; P.cds = {}; P.mp = P.st.mp; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 150) despawnMob(m); tryCast('investida'); }, R.parede);
      await gwait(.8);
      Object.assign(R.parede, await ev(p => ({ anda: Math.round(P.x - p.x), dentro: blocked(P.x, P.y, PR) }), R.parede));
      ok(R.parede.anda < 44 && !R.parede.dentro, 'Investida atravessou a parede: ' + JSON.stringify(R.parede));
    } else falhas.push('sem parede para testar a Investida');

    /* 6) Grito provoca: parado a 100 px acorda e vem; parado a 200 px fica; atirador provocado continua atirando (auditoria M2);
          enraizado não anda (auditoria M3) */
    await ev(s => { P.x = s.x; P.y = s.y; P.face = 0; }, spot); await limpa();
    R.grito = await ev(t => {
      G.paused = true;
      const perto = makeMob(t, 1, P.x + 100, P.y, { camp: null }), longe = makeMob(t, 1, P.x - 200, P.y, { camp: null });
      const at = Object.keys(MOBS).find(k => MOBS[k].ai === 'archer' && !MOBS[k].boss), arq = makeMob(at, 5, P.x + 96, P.y + 6, { camp: null });
      for (const m of [perto, longe]) { m.state = 'idle'; m.maxhp = m.hp = 1e6; } arq.state = 'chase'; arq.maxhp = arq.hp = 1e6;
      const raiz = makeMob(t, 1, P.x, P.y + 100, { camp: null }); raiz.state = 'chase'; raiz.maxhp = raiz.hp = 1e6; raiz.root = 5;
      window.__tiros = 0; window.__shoot0 = shoot; shoot = function (o) { if (o && o.src === arq) __tiros++; return __shoot0.apply(this, arguments); };
      CAST.grito(1); window.__g = { perto, longe, arq, raiz }; window.__raiz0 = { x: raiz.x, y: raiz.y };
      const r = { perto: perto.state, tauntPerto: perto.tauntT, longe: longe.state, tauntLonge: longe.tauntT || 0, arq: Math.round(Math.hypot(arq.x - P.x, arq.y - P.y)) };
      G.paused = false; return r;
    }, tipo);
    await gwait(1.5);
    R.grito.raizAndou = await ev(() => Math.round(Math.hypot(__g.raiz.x - __raiz0.x, __g.raiz.y - __raiz0.y)));
    await gwait(1.5);
    R.grito.arqTiros = await ev(() => __tiros);
    R.grito.pertoDepois = await ev(() => Math.round(Math.hypot(__g.perto.x - P.x, __g.perto.y - P.y)));
    await ev(() => { shoot = __shoot0; for (const m of Object.values(__g)) despawnMob(m); });
    ok(R.grito.perto === 'chase' && R.grito.tauntPerto === 3 && R.grito.longe === 'idle' && !R.grito.tauntLonge, 'Grito não provocou certo: ' + JSON.stringify(R.grito));
    ok(R.grito.pertoDepois <= 40, 'monstro provocado não veio: ' + JSON.stringify(R.grito));
    ok(R.grito.arqTiros >= 1, 'atirador provocado parou de atirar: ' + JSON.stringify(R.grito));
    ok(R.grito.raizAndou <= 3, 'monstro enraizado andou com o Grito: ' + JSON.stringify(R.grito));

    /* bruxa comum continua recuando quando o herói chega perto (lugar aberto: 210 px livres a oeste); a Bruxa-Mãe, no 8b, não */
    R.recuoComum = await ev(s => {
      G.paused = true; P.x = s.x; P.y = s.y; const b = makeMob('bruxa', 18, P.x - 40, P.y, { camp: null }); b.state = 'chase'; b.cd = 99; b.healCd = 99; b.hp = b.maxhp;
      const d0 = Math.hypot(P.x - b.x, P.y - b.y);
      for (let i = 0; i < 30; i++) { b.dp = Math.hypot(P.x - b.x, P.y - b.y); b.ap = Math.atan2(P.y - b.y, P.x - b.x); AI[b.def.ai](b, 1 / 30); }
      const r = Math.round(Math.hypot(P.x - b.x, P.y - b.y) - d0); despawnMob(b); G.tele.length = 0; G.paused = false; return r;
    }, spot);
  }

  /* 7) vida dos chefes: fator próprio só nos chefes de região; mini-chefes e fragmentos usam a vida sem o fator */
  R.vida = await ev(() => {
    const D = DIFFS[P.diff].hp, out = { chefes: [], minis: [], masmorra: null, frag: null };
    for (const t of Object.keys(BOSS_LVL)) { const s = mobStats(t, BOSS_LVL[t], null), b = mobStats(t, BOSS_LVL[t], null, 1); out.chefes.push([t, BOSS_HPX[t], s.maxhp === Math.round(MOBS[t].hp * 3.5 * BOSS_HPX[t] * D), b.maxhp === Math.round(MOBS[t].hp * 3.5 * D)]); }
    for (const [reg, MI] of Object.entries(MINIS)) { const B = REGIONS[reg].boss, m = makeMob(MI.base, MI.lvl, P.x + 60, P.y, { mini: MI, camp: null }); out.minis.push([reg, m.maxhp <= Math.round(.4 * mobStats(B, BOSS_LVL[B], null, 1).maxhp) + 1]); despawnMob(m); }
    out.masmorra = mobStats('tengu_rubro', 29, null).maxhp === Math.round(MOBS.tengu_rubro.hp * 3.5 * D);
    G.paused = true; const sc = makeMob('senhor_chamas', 30, P.x + 60, P.y, { camp: null }); flameSplit(sc);
    const base = mobStats('senhor_chamas', 30, null, 1).maxhp; out.frag = { hp: sc.split.frags[0].maxhp, esperado: Math.max(50, Math.round(base * .025)), hpx: sc.hpx };
    for (const f of sc.split.frags) despawnMob(f); sc.split = null; despawnMob(sc); G.paused = false;
    return out;
  });
  ok(R.vida.chefes.every(c => c[2] && c[3]), 'vida dos chefes: ' + JSON.stringify(R.vida.chefes));
  ok(R.vida.minis.every(c => c[1]), 'teto dos mini-chefes: ' + JSON.stringify(R.vida.minis));
  ok(R.vida.masmorra, 'chefe de masmorra mudou de vida');
  ok(R.vida.frag.hp === R.vida.frag.esperado, 'fragmento das Chamas: ' + JSON.stringify(R.vida.frag));

  /* 8) Bruxa-Mãe: com sapo vivo, cura a si mesma 5 ± 1 vezes em 60 s. Antes, com os sapos de vida cheia (caso comum na luta),
        curava ~10 vezes (a recarga era descontada 2× por quadro); com sapo ferido, a cura dos sapos roubava a recarga dela */
  await region('pantano'); await gwait(.3);
  R.bruxa = await ev(() => {
    const m = G.boss; if (!m) return null;
    G.paused = true; const hp0 = m.hp, out = {};
    for (const caso of ['sapoCheio', 'sapoFerido']) {
      m.hp = Math.round(m.maxhp * .6); m.selfHealCd = undefined; m.healCd = undefined; m.state = 'chase';
      const sapo = makeMob('sapo', 18, m.x + 20, m.y, { minion: 1, camp: null }); sapo.maxhp = 1e6; sapo.hp = caso === 'sapoCheio' ? 1e6 : 5e5;
      let curas = 0, sapos = 0, last = m.hp, prev = m.state;
      for (let i = 0; i < 1800; i++) {
        sapo.x = m.x + 20; sapo.y = m.y; sapo.hp = caso === 'sapoCheio' ? 1e6 : Math.min(sapo.hp, 5e5);
        m.dp = Math.hypot(P.x - m.x, P.y - m.y); m.ap = Math.atan2(P.y - m.y, P.x - m.x);
        AI.boss_bruxa(m, 1 / 30);
        if (m.hp > last + 1) curas++; last = m.hp;
        if (m.state === 'heal' && prev !== 'heal') sapos++; prev = m.state;
      }
      for (const o of G.mobs) if (!o.dead && o.minion) despawnMob(o);
      out[caso] = { curas, sapos };
    }
    m.hp = hp0; m.state = 'idle'; G.tele.length = 0; G.areas && (G.areas.length = 0); G.paused = false;
    return out;
  });
  ok(R.bruxa && Object.values(R.bruxa).every(c => c.curas >= 4 && c.curas <= 6) && R.bruxa.sapoFerido.sapos <= 8, 'curas da Bruxa-Mãe em 60 s: ' + JSON.stringify(R.bruxa));

  /* 8b) Bruxa-Mãe não recua quando o herói chega perto (2º passo do item 4); a bruxa comum continua recuando */
  R.recuo = await ev(() => {
    const m = G.boss; if (!m) return null;
    G.paused = true; const x0 = m.x, y0 = m.y, st0 = m.state, out = {};
    const prova = (mob) => { mob.state = 'chase'; mob.cd = 99; mob.tpT = 99; mob.sumT = 99; mob.selfHealCd = 99; mob.healCd = 99; mob.hp = mob.maxhp;
      P.x = mob.x + 40; P.y = mob.y; const d0 = Math.hypot(P.x - mob.x, P.y - mob.y);
      for (let i = 0; i < 30; i++) { mob.dp = Math.hypot(P.x - mob.x, P.y - mob.y); mob.ap = Math.atan2(P.y - mob.y, P.x - mob.x); AI[mob.def.ai](mob, 1 / 30); }
      return Math.round(Math.hypot(P.x - mob.x, P.y - mob.y) - d0); };
    out.mae = prova(m); m.x = x0; m.y = y0; m.state = st0;
    G.tele.length = 0; G.paused = false; return out;
  });
  ok(R.recuo && R.recuo.mae <= 2, 'Bruxa-Mãe recuou (px que se afastou em 1 s): ' + JSON.stringify(R.recuo));
  ok(R.recuoComum >= 10, 'bruxa comum parou de recuar (px em 1 s, lugar aberto da Campina): ' + R.recuoComum);

  /* 8c) Senhor das Chamas: os 12 s dividido (imune e invisível) não contam como "sem acertá-lo". Antes, ao se recompor com o herói
        a mais de 15 ladrilhos da casa, voltava na hora com a vida cheia; agora só reinicia se o herói continuar fora 6 s depois */
  await region('vulcao'); await gwait(.3);
  R.divisao = await ev(() => {
    const m = G.boss; if (!m) return null;
    G.paused = true; m.state = 'chase'; m.hp = Math.round(m.maxhp * .3); flameSplit(m);
    P.x = m.home.x + 250; P.y = m.home.y; m.lastHit = 13; flameMerge(m, false);
    const out = { lastHit: m.lastHit, hp: Math.round(m.hp / m.maxhp * 100) };
    updateMob(m, 1 / 30); out.logo = m.state;
    let t = 0; while (m.state !== 'return' && t < 10) { P.x = m.home.x + 250; P.y = m.home.y; updateMob(m, 1 / 30); t += 1 / 30; }
    out.reinicioS = +t.toFixed(1);
    for (const o of G.mobs) if (!o.dead && o !== m && (o.minion || o.fragOf)) despawnMob(o);
    m.state = 'idle'; m.hp = m.maxhp; G.tele.length = 0; G.areas && (G.areas.length = 0); G.paused = false;
    return out;
  });
  ok(R.divisao && R.divisao.lastHit === 0 && R.divisao.logo !== 'return' && R.divisao.reinicioS >= 5.9 && R.divisao.reinicioS <= 6.5, 'Senhor das Chamas depois da divisão: ' + JSON.stringify(R.divisao));

  /* 8d) acertar um ajudante do chefe perto da arena conta como lutar com ele (auditoria M1); longe da arena, não */
  await region('ruinas'); await gwait(.3);
  R.ajudante = await ev(() => {
    const b = G.boss; if (!b) return null;
    G.paused = true; const out = {};
    const perto = makeMob('esq_arco', 25, b.home.x + 60, b.home.y, { minion: 1, camp: null }), longe = makeMob('esq_arco', 25, b.home.x + 400, b.home.y, { minion: 1, camp: null });
    for (const m of [perto, longe]) m.maxhp = m.hp = 1e6;
    b.lastHit = 5; hitMob(perto, 1, 'fis'); out.perto = +b.lastHit.toFixed(2);
    b.lastHit = 5; hitMob(longe, 1, 'fis'); out.longe = +b.lastHit.toFixed(2);
    despawnMob(perto); despawnMob(longe); b.lastHit = 99; G.paused = false; return out;
  });
  ok(R.ajudante && R.ajudante.perto === 0 && R.ajudante.longe === 5, 'ajudante do chefe e a volta do chefe: ' + JSON.stringify(R.ajudante));

  /* 8e) tiro da Bruxa-Mãe sai na linha avisada, mesmo que o herói ande de lado (auditoria B2) */
  await region('pantano'); await gwait(.3);
  R.tiroBruxa = await ev(() => {
    const m = G.boss; if (!m) return null;
    G.paused = true; const x0 = m.x, y0 = m.y; m.state = 'chase'; m.cd = 0; m.tpT = 99; m.sumT = 99; m.rainT = 99; m.selfHealCd = 99; m.healCd = 99; m.hp = m.maxhp;
    P.x = m.x + 90; P.y = m.y; const n0 = G.projs.length; let ang = null, aviso = null;
    for (let i = 0; i < 90 && ang === null; i++) {
      m.dp = Math.hypot(P.x - m.x, P.y - m.y); m.ap = Math.atan2(P.y - m.y, P.x - m.x); AI.boss_bruxa(m, 1 / 30);
      if (m.state === 'wind' && aviso === null) { aviso = m.ap; P.y = m.y + 60; } // ângulo do aviso (linha no chão); depois o herói anda de lado
      const q = G.projs.slice(n0).find(q => q.src === m); if (q) ang = Math.atan2(q.vy, q.vx);
    }
    for (const q of G.projs.slice(n0)) { q.sprite && q.sprite.destroy(); } G.projs.length = n0;
    m.x = x0; m.y = y0; m.state = 'idle'; G.tele.length = 0; G.paused = false;
    return { aviso: aviso === null ? null : +aviso.toFixed(2), tiro: ang === null ? null : +ang.toFixed(2) };
  });
  ok(R.tiroBruxa && R.tiroBruxa.aviso !== null && R.tiroBruxa.tiro !== null && Math.abs(R.tiroBruxa.tiro - R.tiroBruxa.aviso) < .05, 'tiro da Bruxa-Mãe fora da linha avisada: ' + JSON.stringify(R.tiroBruxa));

  /* 9) aviso único: save sem balV mostra a novidade uma vez; save novo não mostra */
  R.aviso = await ev(async () => {
    const t0 = G.toast, vistos = []; G.toast = (m, ms) => { vistos.push(String(m)); return t0(m, ms); };
    const d = JSON.parse(JSON.stringify(P)); delete d.balV; G.startGame(d);
    await new Promise(r => setTimeout(r, 4800)); const antigo = vistos.filter(v => v.startsWith('Novidade')).length, bal = P.balV;
    vistos.length = 0; G.startGame(JSON.parse(JSON.stringify(P)));
    await new Promise(r => setTimeout(r, 4800)); const novo = vistos.filter(v => v.startsWith('Novidade')).length;
    G.toast = t0; return { antigo, bal, novo };
  });
  ok(R.aviso.antigo === 1 && R.aviso.bal === 1 && R.aviso.novo === 0, 'aviso de novidade: ' + JSON.stringify(R.aviso));

  /* 10) ficha no celular (844×390): o valor da regeneração cabe numa linha e a explicação do Vigor fica na nota (auditoria 11/12/2026, B7) */
  R.ficha = await ev(async () => {
    pTab.char = 'attr'; G.openPanel('char'); await new Promise(r => setTimeout(r, 300));
    const dt = [...document.querySelectorAll('#pBody dt')].find(d => /Regenera/.test(d.textContent)), dd = dt && dt.nextElementSibling;
    const rg = document.createRange(); if (dd) rg.selectNodeContents(dd);
    const linhas = dd ? new Set([...rg.getClientRects()].map(r => Math.round(r.top))).size : -1, folga = dd ? Math.round(dd.getBoundingClientRect().left - dt.getBoundingClientRect().right) : -1;
    const nota = [...document.querySelectorAll('#pBody p.note')].map(p => p.innerText).find(t => /ATK/.test(t)) || '';
    G.closeAll(); return { valor: dd ? dd.textContent : null, linhas, folga, nota: nota.includes('+4 a cada golpe que acerta e +2 a cada golpe recebido') };
  });
  ok(R.ficha.linhas === 1 && R.ficha.folga >= 4 && R.ficha.nota, 'ficha: regeneração quebrando ou sem explicação: ' + JSON.stringify(R.ficha));

  R.erros = await ev(() => G.errReport().map(e => e.m)); ok(!R.erros.length, 'erros no jogo: ' + R.erros.join(' | '));
  console.log(JSON.stringify(R, null, 1));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close(); process.exit(falhas.length ? 1 : 0);
})().catch(e => { console.error('ERRO', e); process.exit(1); });
