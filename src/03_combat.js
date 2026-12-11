/* ===== Combate: jogador, habilidades, monstros, chefes ===== */
G.mobs = []; G.projs = []; G.tele = []; G.areas = []; G.floats = []; G.corpses = []; G.fires = []; G.traps = []; G.carcass = [];
const PR = 5; // raio do pé do jogador
const sfx = (k, v) => G.sound && G.sound(k, v);

function floatText(x, y, txt, col, size = 1) { G.floats.push({ x, y, txt: String(txt), col, s: size, t: 0, life: .9, dx: rand(-10, 10) }); }

/* ---------- telegrafias (área vermelha antes do golpe) ---------- */
function tele(kind, o) {
  const g = G.scene.add.graphics().setDepth(3.1e5); // acima das copas (3e5): aviso nunca fica escondido
  const T = Object.assign({ kind, g, t: 0, color: 0xe84537 }, o); G.tele.push(T); return T;
}
function drawTele(T) {
  const g = T.g, f = clamp(T.t / T.life, 0, 1); g.clear();
  const pulse = .2 + .1 * Math.sin(T.t * 20);
  g.fillStyle(T.color, pulse); g.lineStyle(1, T.color, .9);
  if (T.kind === 'circle') { g.fillCircle(T.x, T.y, T.r); g.strokeCircle(T.x, T.y, T.r); g.fillStyle(T.color, .35); g.fillCircle(T.x, T.y, T.r * f); }
  else if (T.kind === 'line') {
    const c = Math.cos(T.a), s = Math.sin(T.a), w = T.w / 2, L = T.len * f;
    const pts = (len) => [{ x: T.x - s * w, y: T.y + c * w }, { x: T.x + c * len - s * w, y: T.y + s * len + c * w }, { x: T.x + c * len + s * w, y: T.y + s * len - c * w }, { x: T.x + s * w, y: T.y - c * w }];
    g.fillPoints(pts(T.len), true); g.strokePoints(pts(T.len), true); g.fillStyle(T.color, .35); g.fillPoints(pts(L), true);
  } else if (T.kind === 'cone') {
    g.slice(T.x, T.y, T.r, T.a - T.arc, T.a + T.arc, false); g.fillPath(); g.beginPath(); g.slice(T.x, T.y, T.r * f, T.a - T.arc, T.a + T.arc, false); g.fillStyle(T.color, .35); g.fillPath();
  } else if (T.kind === 'ring') { const r = T.r0 + (T.r1 - T.r0) * f; g.lineStyle(T.w || 6, T.color, .55); g.strokeCircle(T.x, T.y, r); T.cur = r; }
}
function updateTele(dt) {
  for (let i = G.tele.length - 1; i >= 0; i--) {
    const T = G.tele[i]; T.t += dt; if (T.follow) { T.x = T.follow.x; T.y = T.follow.y; } drawTele(T);
    if (T.tick) T.tick(T, dt);
    if (T.cancel || T.t >= T.life || (T.owner && T.owner.dead)) { T.g.destroy(); G.tele.splice(i, 1); if (!T.cancel && T.t >= T.life && T.done && !(T.owner && T.owner.dead)) T.done(T); }
  }
}
/* ---------- áreas persistentes (nuvens, poças, campos de fogo) ---------- */
function area(o) {
  const g = G.scene.add.graphics().setDepth(3.05e5);
  const A = Object.assign({ g, t: 0, tick: .5, tt: 0 }, o); G.areas.push(A); return A;
}
function updateAreas(dt) {
  for (let i = G.areas.length - 1; i >= 0; i--) {
    const A = G.areas[i]; A.t += dt; A.tt -= dt; if (A.grow) A.r = Math.min(A.rMax || A.r, A.r + A.grow * dt);
    A.g.clear(); A.g.fillStyle(A.color, .28 * (1 - A.t / A.life) + .1); A.g.fillCircle(A.x, A.y, A.r);
    A.g.fillStyle(A.color, .18); A.g.fillCircle(A.x + Math.sin(A.t * 3) * 2, A.y, A.r * .6);
    if (A.snow) { /* Nevasca: flocos caindo e rajadas (quantidade limitada por causa do iPhone) */
      A.sacc = (A.sacc || 0) + dt * (14 + 6 * A.snow);
      while (A.sacc >= 1) { A.sacc--; const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * A.r; burst(A.x + Math.cos(a) * d, A.y + Math.sin(a) * d * .8 - 26, A.snow >= 4 ? 0xfff3c0 : 0xffffff, 1, 18, 0, .45, A.snow >= 3 ? 2 : 1); }
      A.g.lineStyle(1, 0xffffff, .35); A.g.strokeCircle(A.x, A.y, A.r); if (A.snow >= 3) { A.g.lineStyle(1, 0xd8f4ff, .5); A.g.strokeCircle(A.x, A.y, A.r * (.7 + .1 * Math.sin(A.t * 5))); }
    }
    if (A.tt <= 0) {
      A.tt = A.tick;
      if (A.owner === 'm' && !P.dead && Math.hypot(P.x - A.x, P.y - A.y) < A.r + PR) {
        if (A.dmg) hurtPlayer(null, A.dmg, A.dtype || 'mag', { el: A.el, noFlinch: 1 });
        if (A.slow) applyP('slow', A.slow); if (A.poison) applyP('poison', 3, A.poison); if (A.root) applyP('root', A.root); if (A.burn) applyP('burn', 3, A.burn);
      }
      if (A.owner === 'p') for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - A.x, m.y - A.y) < A.r + m.r) {
        hitMob(m, A.mult, A.dtype, A.el, { noCrit: 1, col: A.colTxt, skill: A.skill, slow: A.mslow, noKnock: 1 }); /* área não empurra o monstro para fora dela */
        if (A.skill === 'gelo' && !m.dead && m10('gelo') && Math.random() < .08) soak(m, 1.5); /* Efeito de Mestre da Nevasca */
      }
    }
    if (A.pull) for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.static && Math.hypot(m.x - A.x, m.y - A.y) < A.r + m.r + 16) { const a = Math.atan2(A.y - m.y, A.x - m.x); moveEnt(m, Math.cos(a) * 14 * dt, Math.sin(a) * 14 * dt, Math.min(m.r, 6), m.def.fly); } /* Inferno M10 */
    if (A.t >= A.life) { A.g.destroy(); G.areas.splice(i, 1); }
  }
}

/* ---------- jogador ---------- */
function makePlayerSprite(scene) {
  P.shadow = scene.add.ellipse(P.x, P.y, 11, 4, 0x000000, .3).setDepth(2);
  P.sprite = actor(scene, heroTexture(scene), P.x, P.y).setDepth(P.y); // roupa equipada muda as cores do herói
  P.wpn = scene.add.image(P.x, P.y, { esp: 'w_sword', mag: 'w_wand', arq: 'w_bow' }[P.cls]).setOrigin(.5, .15).setVisible(false);
  P.d4 = 0;
}
function weaponIcon() { const it = P.gear && P.gear.find(g => g.uid === P.eq.arma); return it ? GEAR[it.key].icon : CLASSES[P.cls].basic.icon; }
function applyP(kind, t, v) {
  if (P.dead) return;
  const fx = P.st.fx || {};
  if (kind === 'poison') { if (fx.immPoison) return; const s = P.status.poison || { stacks: 0, t: 0, dps: 0 }; s.stacks = Math.min(5, s.stacks + 1); s.t = 4; s.dps = Math.max(s.dps, v || 2); P.status.poison = s; return; }
  if ((kind === 'slow' || kind === 'freeze') && fx.immSlow) return;
  if (kind === 'burn') { P.status.burn = { t, dps: v || 2 }; return; }
  if ((kind === 'stun' || kind === 'root' || kind === 'silence') && rankOf('inabalavel')) { floatText(P.x, P.y - 26, 'Inabalável', '#feae34', .8); return; }
  P.status[kind] = Math.max(P.status[kind] || 0, t);
}
function hurtPlayer(m, mult, type, o = {}) {
  if (P.dead || P.inv > 0 || G.mode !== 'play') return 0;
  if (P.st.uq.u_coracao && G.time - (P.heartT ?? -99) > 8) { P.heartT = G.time; floatText(P.x, P.y - 22, 'Absorvido', '#9fe2ff'); fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 }); return 0; } // Coração do Golem
  const D = DIFFS[(m && m.diff) || P.diff];
  if (!o.noDodge && Math.random() < P.st.dodge) { floatText(P.x, P.y - 22, 'Esquiva', '#cfe8ff'); return 0; }
  if (m && m.blindT > 0 && Math.random() < .5) { floatText(P.x, P.y - 22, 'Errou', '#e8c890'); return 0; } // cegado pela Cimitarra do Ciclope
  const atk = m ? m.atk * (m.buff > 0 ? 1.3 : 1) * (m.def.night && isNight() ? 1.3 : 1) * (m.weakT > 0 ? .8 : 1) * (rankOf('presenca') && Math.hypot(m.x - P.x, m.y - P.y) < 64 ? 1 - .03 * rankOf('presenca') : 1) : 1;
  let d = (m ? atk * mult : mult) * D.dmg * rand(.9, 1.1);
  d *= type === 'mag' ? 100 / (100 + P.st.res) : 100 / (100 + P.st.def * (P.sbuff.grito > 0 ? 1.3 : 1)); // Grito: +30% de DEF (o texto prometia e não existia)
  if (o.pct) d = P.st.hp * o.pct; else if (o.raw) d = o.raw; // gêiser: % fixa da vida; espinhos: valor devolvido
  if (P.cls === 'esp') { // Guerreiro: linha de frente recebe 15% menos dano; Firmeza: −6% por inimigo colado além do primeiro (até −18%)
    let n = 0; for (const o2 of G.mobs) if (!o2.dead && o2.state !== 'hidden' && Math.hypot(o2.x - P.x, o2.y - P.y) < 40 + o2.r) n++;
    d *= .85 * (1 - .06 * Math.min(3, Math.max(0, n - 1)));
  }
  d = sxHurt(m, d, type); // Guardião, Contragolpe, Sentinela, Talismã do Samurai
  if (P.sbuff.egide > 0) { P.egideAbs = (P.egideAbs || 0) + d * .6; d *= .4; if (m && !m.dead) hitMob(m, 0, 'fis', null, { flat: d * P.sbuff.egideRef, noCrit: 1 }); }
  if (P.st.shield > 0) { const ab = Math.min(P.mp, d * P.st.shield); P.mp -= ab; d -= ab; }
  if (P.cls === 'mag') { // Barreira Arcana: absorve até 25% da vida; volta cheia após 5 s sem levar golpe (ajuste 10/12/2026)
    P.barT = 0; const ab = Math.min(P.barr || 0, d); if (ab > 0) { P.barr -= ab; d -= ab; floatText(P.x + 10, P.y - 30, '(' + Math.round(ab) + ')', '#9fe2ff', .9); }
    if (d < .5) { P.combatT = 0; if (!P.barr) fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 }); return 0; }
  }
  d = Math.max(1, Math.round(d));
  P.hp -= d; P.combatT = 0; G.cancelChannel && G.cancelChannel(); if (P.cls === 'esp' && m && !o.noFlinch) gainRes(2); /* Guerreiro: +2 de Vigor por golpe recebido (ajuste 11/12/2026, item 3) */
  if (P.st.uq.u_cinzas && P.hp > 0 && P.hp < P.st.hp * .3 && G.time - (P.cinzasT ?? -99) > 60) { // Coração do Vulcão
    P.cinzasT = G.time; fxPlay('explo', P.x, P.y - 8, { scale: 2.2 }); ringFx(P.x, P.y, 60, 0xff7a3a, .5); floatText(P.x, P.y - 32, 'Cinzas!', '#ff9a4a'); sfx('boom');
    for (const o2 of G.mobs) if (!o2.dead && Math.hypot(o2.x - P.x, o2.y - P.y) < 60 + o2.r) hitMob(o2, 0, 'mag', 'fogo', { flat: Math.max(P.st.atk, P.st.atkm) * 2.5, col: 0xff8a3a });
  }
  if (P.casting && !o.noFlinch) { const c = P.casting; if (d > P.st.hp * .12 && Math.random() < (P.sbuff.egide > 0 ? .15 : .5)) cancelCast('Interrompido'); else if (c.push < c.T * .5) { const pb = Math.min(.2, c.T * .5 - (c.push || 0)); c.T += pb; c.push = (c.push || 0) + pb; } } // golpe comum atrasa; golpe pesado pode interromper
  floatText(P.x, P.y - 22, '-' + d, '#ff6a5a', 1.1);
  if (m && m.affix && m.affix.vampirico) m.hp = Math.min(m.maxhp, m.hp + d * .3);
  if (m && m.affix && m.affix.gelido) applyP('slow', 1.5);
  if (m && (m.def.poison || (m.affix && m.affix.venenoso))) applyP('poison', 4, m.atk * .12);
  if (m && m.def.burnHit) applyP('burn', 3, m.atk * .15);
  if (!o.noFlinch) { P.sprite.setTintFill(0xff4444); P.flashT = .1; G.shake = Math.max(G.shake, .12); bus.emit('hurt'); }
  sfx('hurt');
  if (P.hp <= 0) killPlayer();
  return d;
}
function killPlayer() {
  if (P.st.uq.u_fenix && G.time - (P.fenixT ?? -999) > 300) { P.fenixT = G.time; P.hp = Math.round(P.st.hp * .3); P.inv = 1.5; G.banner('Filactério Partido', 'Você voltou com 30% da vida'); fxPlay('spirit', P.x, P.y - 10, { scale: 1.5 }); sfx('mastery'); return; }
  P.hp = 0; P.dead = true; P.deadT = 3.2;
  const lost = Math.floor(P.gold * .1); P.gold -= lost; P.lostGold = lost;
  const xl = DIFFS[P.diff].xpLoss; if (xl) { const n = Math.min(P.xp, Math.round(xpNeed(P.lvl) * xl)); P.xp -= n; P.lostXp = n; } else P.lostXp = 0; // Difícil e Pesadelo: cair custa XP
  P.sprite.setAngle(90); sfx('die'); bus.emit('death', lost);
  for (const m of G.mobs) if (!m.dead && m.state !== 'idle') m.state = 'return';
}
function playerAtk(type) {
  let a = type === 'mag' ? P.st.atkm : P.st.atk;
  if (P.sbuff.grito > 0 && type !== 'mag') a *= 1 + P.sbuff.gritoAtk;
  if (type !== 'mag' && inFlag()) a *= 1 + P.flag.buff;
  if (P.sbuff.furia > 0) a *= 1 + P.sbuff.furiaAtk;
  return a;
}
/* dano do jogador num monstro */
function hitMob(m, mult, type, el, o = {}) {
  if (!m || m.dead || m.untargetable) return 0;
  if (m.invuln) { floatText(m.x, m.y - m.h, 'Imune', '#c0cbdc', .8); return 0; }
  let base = o.flat || (type === 'mista' ? playerAtk('fis') * mult + playerAtk('mag') * mult * .5 : playerAtk(type) * mult);
  let crit = !o.noCrit && (o.forceCrit || Math.random() < P.st.crit);
  let d = base * rand(.92, 1.08);
  if (crit) d *= P.st.critDmg + (o.critBonus || 0);
  if (type !== 'mista') d *= type === 'mag' ? 100 / (100 + m.res) : 100 / (100 + m.defv * (1 - (o.pen || 0))); /* pen: Tiro Certeiro ignora metade da DEF */
  else d *= 100 / (100 + (m.defv + m.res) / 2);
  if (el) { // vantagem elemental; Encharcado (Nevasca/Prisão na maestria 10) conta como Água só para o Raio
    const tp = m.soaked > 0 && el === 'raio' ? 'agua' : m.def.tp, f = (ELX[el] || {})[tp] || 1; d *= f;
    if (f !== 1 && !(G.time < (m.elT || 0))) { m.elT = G.time + .5; floatText(m.x, m.y - m.h - 10, f > 1 ? 'Eficaz!' : 'Resiste', f > 1 ? '#ffe45c' : '#9a9aa6', .75); }
    if (el === 'gelo') d *= 1 + .04 * rankOf('coracao'); }
  if (rankOf('predador') && (m.elite || m.def.boss || m.def.mini)) d *= 1 + .05 * rankOf('predador'); /* Predador (ramo Caçador) */
  if (P.cls === 'arq' && m.dp > 96) d *= 1.1 + .03 * Math.max(0, rankOf('olho') - 1); /* passiva Olho de Caçador: +10% a mais de 6 m (+3% por nível) */
  if (o.skill && o.skill !== 'basic') d *= 1 + P.st.skill;
  // mecânicas defensivas
  let note = '';
  if (m.def.physRes && type === 'fis') d *= m.def.physRes;
  if (m.intangible && type === 'fis') { floatText(m.x, m.y - m.h, 'Intangível', '#9fe2ff', .8); return 0; }
  if (m.guard && type !== 'mag' && !o.heavy && m.guardBroken <= 0) {
    const fa = Math.atan2(P.y - m.y, P.x - m.x), diff = Math.abs(Math.atan2(Math.sin(fa - m.face), Math.cos(fa - m.face)));
    if (diff < 1.05) { d *= .15; note = 'Bloqueado'; }
  }
  if (m.guard && o.heavy) { m.guardBroken = 2; note = 'Guarda quebrada'; }
  if (m.postureMax) {
    if (m.posture > 0) { d *= type === 'mag' ? .7 : .35; m.posture -= (o.heavy ? 14 * o.heavy : 5) + (type === 'mag' ? 4 : 0); if (m.posture <= 0) { m.posture = 0; m.broken = m.def.boss ? 4 : 3; m.stun = m.broken; note = 'Postura quebrada!'; sfx('break'); G.shake = .3; } }
    else if (m.broken > 0) d *= m.def.boss ? 2 : 1.6;
  }
  if (m.def.boss) { if (type === 'mag') d *= .85; else if (P.cls === 'esp') d *= 1.25; } // chefes: mago menos dominante, guerreiro mais
  if (m.def.boss || m.def.mini) d *= 1 + (P.st.bossP || 0);
  if (P.st.uq.u_maldicao && (m.slow > 0 || m.root > 0 || m.freeze > 0)) d *= 1.25;
  if (P.st.uq.u_sol && m.hp > m.maxhp * .8) d *= 1.2; // Olho das Dunas
  if (P.st.uq.u_magma && m.dots.some(q => q.fire)) d *= 1.1; // armas do Senhor das Chamas: +10% em quem queima
  d = sxHit(m, d, type, crit, o); // conjuntos novos e únicos das masmorras
  if (m.def.hits) d = 1; // Guaxinim Dourado (evento): cada acerto conta 1
  if (m.shieldHp > 0) { // escudo do Olho Flamejante ou do elite Protetor: absorve antes da vida
    const ab = Math.min(m.shieldHp, d); m.shieldHp -= ab; d -= ab;
    if (d < .5) { floatText(m.x, m.y - m.h, 'Escudo', '#ffe08a', .8); m.flash = .05; m.lastHit = 0; P.combatT = 0; if (m.state === 'idle' || m.state === 'return') aggroMob(m); sfx('hit'); return 1; }
  }
  d = Math.max(1, Math.round(d)); m.hp -= d; m.flash = .08; m.lastHit = 0; P.combatT = 0;
  if (m.minion && G.boss && G.boss !== m && !G.boss.dead && G.boss.home && Math.hypot(m.x - G.boss.home.x, m.y - G.boss.home.y) < 20 * 16) G.boss.lastHit = 0; /* acertar os ajudantes do chefe perto da arena conta como lutar com ele: atrás dos esqueletos do Lich o Guerreiro saía da arena e o Lich voltava com a vida cheia (auditoria 11/12/2026, M1) */
  if (m.encGo) m.encGo = null; // monstro de encontro atingido larga o cavalo de carga, o totem ou o menino e vem atrás de você
  if (m.channel) { m.chDmg = (m.chDmg || 0) + d; if (m.chDmg > m.maxhp / (m.hpx || 1) * .08) { /* chefe: sobre a vida sem o fator de 11/12, para a interrupção continuar possível */ m.channel = 0; m.state = 'chase'; m.cd = 1.5; floatText(m.x, m.y - m.h - 8, 'Interrompido!', '#ffe45c', .9); if (m.chTele) m.chTele.cancel = 1; } }
  floatText(m.x, m.y - m.h, d, crit ? '#ffd25a' : type === 'mag' ? '#b9b2ff' : type === 'mista' ? '#e7b6ff' : '#ffffff', crit ? 1.35 : 1);
  if (note) floatText(m.x, m.y - m.h - 9, note, '#c0cbdc', .8);
  if (P.st.ls > 0) P.hp = Math.min(P.st.hp, P.hp + d * P.st.ls);
  if (o.slow) { m.slow = Math.max(m.slow, o.slow); }
  const U = P.st.uq; // efeitos dos únicos
  if (U.u_gosma && Math.random() < .15) m.slow = Math.max(m.slow, 2);
  if (U.u_teia && Math.random() < .12) m.root = Math.max(m.root, m.def.boss ? .4 : 1.2);
  if (U.u_olho && crit) m.dots.push({ dps: playerAtk('fis') * .15, t: 3, col: '#9be15d' });
  if (U.u_areia && crit) { m.blindT = Math.max(m.blindT || 0, m.def.boss ? 1 : 3); floatText(m.x, m.y - m.h - 8, 'Cego', '#e8c890', .7); }
  if (U.u_magma && Math.random() < .2) m.dots.push({ dps: playerAtk(type === 'mag' ? 'mag' : 'fis') * .2, t: 3, col: '#ff9a4a', fire: 1 });
  sxAfterHit(m, d, type, crit);
  if (m.affix && m.affix.espinhoso && type === 'fis' && !o.flat && !o.arrow && Math.hypot(P.x - m.x, P.y - m.y) < 48 + m.r) { floatText(m.x, m.y - m.h - 8, 'Espinhos', '#c9a26a', .7); hurtPlayer(null, 0, 'fis', { raw: Math.max(1, Math.round(d * .15)), noDodge: 1, noFlinch: 1 }); }
  if (U.u_sismo && o.skill === 'basic' && (P.quakeN = (P.quakeN || 0) + 1) >= 6) { P.quakeN = 0; fxPlay('spike', P.x, P.y - 18, { scale: 1.2, fps: 22 }); for (const o2 of G.mobs) if (o2 !== m && !o2.dead && Math.hypot(o2.x - P.x, o2.y - P.y) < 44 + o2.r) hitMob(o2, .8, 'fis', null, { noKnock: 1 }); }
  if (o.stun) m.stun = Math.max(m.stun, m.def.boss ? o.stun * .35 : o.stun);
  if (o.root) m.root = Math.max(m.root, m.def.boss ? o.root * .3 : o.root);
  if (o.freeze) m.freeze = Math.max(m.freeze, m.def.boss ? o.freeze * .3 : o.freeze);
  if (o.dot) { const dd = Object.assign({}, o.dot); if (el === 'fogo' && rankOf('brasa')) { dd.dps *= 1 + .15 * rankOf('brasa'); dd.t += .5 * rankOf('brasa'); } m.dots.push(dd); } /* Brasa Viva */
  if (o.skill === 'basic' && P.cls === 'arq') gainRes(crit ? 3 : 1.5);
  if (o.arrow && P.st.poisonR && Math.random() < .2 + .06 * P.st.poisonR) m.dots.push({ dps: playerAtk('fis') * .12 * P.st.poisonR, t: 4, col: '#9be15d' });
  const fx = P.st.fx || {}; if (fx.burn && Math.random() < fx.burn) m.dots.push({ dps: playerAtk(type === 'mag' ? 'mag' : 'fis') * .2, t: 3, col: '#ff9a4a' });
  if (!o.noKnock && !m.def.boss && !m.def.static && !m.def.mini && m.postureMax === 0 && !DIFFS[m.diff || P.diff].noKnock) { const a = Math.atan2(m.y - P.y, m.x - P.x); m.kx = Math.cos(a) * (o.heavy ? 90 : 35); m.ky = Math.sin(a) * (o.heavy ? 90 : 35); }
  if (m.state === 'idle' || m.state === 'return' || m.state === 'hidden') aggroMob(m);
  burst(m.x, m.y - m.h * .5, o.col || (type === 'mag' ? 0xb9b2ff : 0xfff1c4), 3, 40, 30, .35);
  sfx(type === 'mag' ? 'hitm' : 'hit');
  if (o.heavy || crit) G.hitstop = Math.max(G.hitstop, crit ? .05 : .04);
  if (m.hp <= 0) { if (o.skill === 'certeiro' && m10('certeiro')) P.cds.certeiro = (P.cds.certeiro || 0) * .5; killMob(m); }
  return d;
}

/* ---------- habilidades ---------- */
/* alvo automático: perto, de preferência à frente e com linha de visão (não mira atrás de paredes) */
function nearestMob(range, from = P, skip) {
  let best = null, bs = 1e9; const aim = from === P ? aimDir() : null, v = from === P && G.scene ? G.scene.cameras.main.worldView : null;
  const fis = from === P && P.cls !== 'mag'; // Guerreiro e Arqueiro: golpe físico não fere monstro intangível (Espectro)
  for (const m of G.mobs) {
    if (m.dead || m.untargetable || m.hidden || (skip && skip.has(m))) continue;
    if (v && (m.x < v.x + 4 || m.x > v.right - 4 || m.y < v.y + 8 || m.y > v.bottom + 4)) continue; // só alvos visíveis na tela
    const d = Math.hypot(m.x - from.x, m.y - from.y) - m.r; if (d > range) continue;
    let sc = d;
    if (aim !== null) { const a = Math.atan2(m.y - from.y, m.x - from.x); sc += 34 * (1 - Math.cos(a - aim)); }
    if (!los(from.x, from.y - 6, m.x, m.y - 6)) sc += 400;
    if (m.def.ai === 'totem') sc -= 30;
    if (fis && m.intangible) sc += 1e5; // só mira nele se não houver outro alvo (decisão P4, 11/12/2026)
    if (sc < bs) { bs = sc; best = m; }
  }
  return best;
}
function aimDir() { const v = moveVec(); return v.m > .25 ? Math.atan2(v.y, v.x) : P.face; }
function faceTo(x, y) { P.face = Math.atan2(y - P.y, x - P.x); P.faceT = .5; }
const fwd = () => ({ x: Math.cos(P.face), y: Math.sin(P.face) });
/* projéteis: o.fx usa uma folha animada do Ninja Adventure; o.icon, um quadro do atlas */
const PFX = { p_fire: Math.PI / 2, p_energy: Math.PI / 2, p_bigenergy: Math.PI / 2, p_icespike: 0, p_arrow: 0, p_plant: 0, p_shuriken: 0 };
function shoot(o) {
  if (o.owner === 'm' && G.projs.length >= 40 && G.projs.reduce((n, q) => n + (q.owner === 'm' ? 1 : 0), 0) >= 40) return null; // no máximo 40 projéteis de monstro na tela
  const sc = G.scene; let spr;
  if (o.fx) { const k = 'fx_' + o.fx; spr = sc.add.sprite(o.x, o.y, k, 0).setScale(o.scale || 1).setDepth(4e5); if (NAJ.actors[k].n > 1) spr.play(k + '_loop'); o.rot = 1; o.rotOff = PFX[o.fx] || 0; }
  else spr = sc.add.sprite(o.x, o.y, 'atlas', fr(o.icon)).setScale(o.scale || .7).setDepth(4e5);
  const pr = Object.assign({ sprite: spr, dist: 0, hit: new Set(), r: 5 }, o); pr.vx = Math.cos(o.a); pr.vy = Math.sin(o.a);
  const mid = o.owner === 'p' && (o.skill || (o.opts && o.opts.skill)); // maestria: projétil maior (visual) e, nas habilidades, acerto e explosão maiores
  if (mid) { const t = mTier(mid); pr.mid = mid; spr.setScale(spr.scaleX * mVis(mid)); if (mid !== 'basic') { pr.r *= mArea(mid); if (pr.aoe) pr.aoe *= mArea(mid); } if (t >= 2 && !pr.trail) pr.trail = o.tint || (o.fx === 'p_fire' ? 0xffb050 : 0xe8f0ff); if (t >= 3) pr.glow = 1; }
  if (o.rot) spr.setRotation(o.a + (o.rotOff || 0)); if (o.tint) spr.setTint(o.tint);
  G.projs.push(pr); return pr;
}
function explode(pr) {
  for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - pr.x, m.y - pr.y) < pr.aoe + m.r) hitMob(m, pr.mult, pr.dtype, pr.el, Object.assign({ skill: pr.skill }, pr.opts));
  ringFx(pr.x, pr.y, pr.aoe, pr.aoeCol || 0xff8a3a); fxPlay('explo', pr.x, pr.y - 8, { scale: pr.aoe / 26 }); if (pr.mid) mFlair(pr.mid, pr.x, pr.y, pr.aoe, pr.aoeCol || 0xff8a3a); G.shake = Math.max(G.shake, .15); sfx('boom');
}
function ringFx(x, y, r, col, life = .35) {
  const g = G.scene.add.graphics().setDepth(4e5); let t = 0;
  G.fx.push({ g, upd: dt => { t += dt; const f = t / life; g.clear(); g.lineStyle(2, col, 1 - f); g.strokeCircle(x, y, r * (.3 + .7 * f)); return t < life; } });
}
G.fx = [];
function updateFxList(dt) { for (let i = G.fx.length - 1; i >= 0; i--) if (!G.fx[i].upd(dt)) { if (G.fx[i].g) G.fx[i].g.destroy(); G.fx.splice(i, 1); } }
function mastery(id) { return P.mast[id] || (P.mast[id] = { l: 1, x: 0 }); }
const mDmg = id => 1 + .05 * (mastery(id).l - 1), mCd = id => 1 - .025 * (mastery(id).l - 1);
/* maestria também muda área e visual (ajuste 6/12/2026, item 11): área +4% por nível; estágios 4 Aprimorada, 7 Avançada, 10 Mestra */
const mArea = id => 1 + .04 * (mastery(id).l - 1);
const mTier = id => { const l = mastery(id).l; return l >= 10 ? 3 : l >= 7 ? 2 : l >= 4 ? 1 : 0; };
const mVis = id => [1, 1.15, 1.3, 1.45][mTier(id)];
const M_TIER = ['', 'Aprimorado', 'Avançado', 'Mestre']; // "visual Aprimorado"
const M_AREA = new Set(['giro', 'sismo', 'fogo', 'gelo', 'raio', 'meteoro', 'chuva', 'inferno', 'multi', 'perfura', 'arcana', 'tempestade', 'bandeira']); // habilidades cuja área/acerto cresce com a maestria
function mFlair(id, x, y, r, col) { const t = mTier(id); if (t >= 1) burst(x, y, col, 3 + 3 * t, 40, 30, .5, 2); if (t >= 2) ringFx(x, y, r * 1.12, col, .45); if (t >= 3) { ringFx(x, y, r * 1.25, 0xffd75e, .6); burst(x, y - 4, 0xffd75e, 8, 55, 45, .7, 2); } }
function skillCost(id) { return Math.round(SK[id].cost * (1 - .02 * (mastery(id).l - 1))); }
const CAST = {
  basic() {
    const b = CLASSES[P.cls].basic, rg = b.range * P.st.range;
    const t = nearestMob(b.kind === 'melee' ? rg + 14 : rg);
    if (t) faceTo(t.x, t.y - 4);
    const mult = b.mult * mDmg('basic');
    if (b.kind === 'melee') {
      const f = fwd(); let n = 0;
      for (const m of G.mobs) {
        if (m.dead || m.hidden) continue; const dx = m.x - P.x, dy = (m.y - 4) - (P.y - 4), d = Math.hypot(dx, dy);
        if (d > rg + m.r) continue; if (d > 6 && (dx * f.x + dy * f.y) / d < .25) continue; if (hitMob(m, mult, 'fis', null, { skill: 'basic' })) n++;
      }
      if (n) { gainRes(4 + Math.min(2, n - 1)); /* Vigor: +4 por golpe (antes 2) e +1 por inimigo extra, até +2 (ajuste 11/12/2026, item 3) */ P.hp = Math.min(P.st.hp, P.hp + P.st.hp * (.006 + (P.st.uq.muralha ? .004 : 0))); } // sustento do corpo a corpo: 0,6% da vida por golpe que acerta
      P.atkAnim = .25; P.atkKind = 'swing'; sfx('swing'); slashFx(); return true;
    }
    const crit = P.cls === 'arq' && P.nextCrit > 0; const o = { arrow: P.cls === 'arq', forceCrit: crit, critBonus: crit ? P.critBonus : 0, skill: 'basic' }; if (crit) P.nextCrit = 0;
    const bolt = b.kind === 'bolt';
    shoot({ x: P.x + Math.cos(P.face) * 6, y: P.y - 8 + Math.sin(P.face) * 4, a: P.face, speed: b.speed, range: rg + 20, owner: 'p', fx: bolt ? 'p_energy' : 'p_arrow', scale: bolt ? .75 : 1, mult, dtype: b.dmg, el: b.el, target: t, homing: t ? 9 : 0, opts: o, glow: bolt, tint: bolt ? 0xd8c8ff : 0, onHit: bolt ? null : 'arrow' });
    P.atkAnim = .25; P.atkKind = 'cast'; sfx(bolt ? 'cast' : 'bow'); return true;
  },
  investida(r) { const t = nearestMob(120); if (t) faceTo(t.x, t.y); P.dash = { t: .37, a: P.face, speed: 300, hit: new Set(), mult: SK.investida.mult(r) * mDmg('investida'), heavy: 2 }; P.inv = .43; /* 7 m (111 px), como diz o texto; antes 0,26 s = 4,9 m (ajuste 11/12/2026, item 3) */ P.atkAnim = .3; P.atkKind = 'swing'; fxPlay('smoke', P.x, P.y - 6, { scale: .7 * mVis('investida') }); mFlair('investida', P.x, P.y, 20, 0xe8d6a8); sfx('dash'); return true; },
  giro(r) { const mult = SK.giro.mult(r) * mDmg('giro'), A = mArea('giro'); if (m10('giro')) pullTo(P.x, P.y, 70 * A, 22); for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 38 * A + m.r) hitMob(m, mult, 'fis', null, { skill: 'giro' }); P.spin = .4; fxPlay('circ', P.x, P.y - 7, { scale: 2.4 * A, fps: 16, tint: mTier('giro') >= 3 ? 0xffe9a0 : undefined }); mFlair('giro', P.x, P.y, 38 * A, 0xe8d6a8); sfx('swing'); return true; },
  grito(r) { P.sbuff.grito = 8; P.sbuff.gritoAtk = SK.grito.buff(r); P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .15); tauntAround(128); if (m10('grito')) for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 80 + m.r) { m.weakT = 6; floatText(m.x, m.y - m.h - 6, '−ATK', '#feae34', .7); } ringFx(P.x, P.y - 4, 60 * mVis('grito'), 0xfeae34, .6); mFlair('grito', P.x, P.y, 60, 0xfeae34); fxPlay('boost', P.x, P.y - 10, { follow: P, dy: -10, tint: 0xffc070 }); sfx('shout'); return true; },
  sismo(r) {
    const t = nearestMob(60); if (t) faceTo(t.x, t.y); const f = fwd(), cx = P.x + f.x * 32, cy = P.y + f.y * 32, mult = SK.sismo.mult(r) * mDmg('sismo'), A = mArea('sismo');
    for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 40 * A + m.r) hitMob(m, mult, 'fis', null, { stun: SK.sismo.stun(r), heavy: 3, skill: 'sismo', col: 0xc9a26a });
    fxPlay('spike', cx, cy - 18, { scale: 1.3 * A, fps: 22 }); ringFx(cx, cy, 44 * A, 0xc9a26a, .45); mFlair('sismo', cx, cy, 40 * A, 0xc9a26a); G.shake = .45 + .1 * mTier('sismo'); P.atkAnim = .35; P.atkKind = 'slam'; sfx('boom');
    if (m10('sismo')) tele('circle', { x: cx, y: cy, r: 40 * A, life: 1, color: 0xc9a26a, done: () => { for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 40 * A + m.r) hitMob(m, mult * .5, 'fis', null, { heavy: 1, skill: 'sismo', col: 0xc9a26a, noKnock: 1 }); fxPlay('spike', cx, cy - 18, { scale: 1.1 * A, fps: 22 }); G.shake = .3; sfx('boom'); } });
    return true;
  },
  fogo(r) { const t = nearestMob(170 * P.st.range); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x + Math.cos(P.face) * 6, y: P.y - 8, a: P.face, speed: 170, range: 180, owner: 'p', fx: 'p_fire', scale: 1, mult: SK.fogo.mult(r) * mDmg('fogo'), dtype: 'mag', el: 'fogo', target: t, homing: t ? 6 : 0, aoe: 30, glow: 1, skill: 'fogo', trail: 0xffb050, opts: { dot: { dps: playerAtk('mag') * .25, t: 3, col: '#ff9a4a', src: 'fogo' } } }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('fire'); return true; },
  gelo(r) { // Nevasca (ajuste 6/12/2026, item 10): área de 4 s no inimigo mais próximo; dano a cada 0,5 s e lentidão enquanto estiver dentro (+1,5 s)
    const t = nearestMob(150 * P.st.range), f = fwd(), cx = t ? t.x : P.x + f.x * 48, cy = t ? t.y : P.y + f.y * 48; faceTo(cx, cy);
    const R = 52 * mArea('gelo'), tier = mTier('gelo');
    area({ x: cx, y: cy, r: R, life: 4 + (rankOf('coracao') ? 1 : 0), color: tier >= 3 ? 0xd8f4ff : 0x9fe2ff, owner: 'p', mult: SK.gelo.mult(r) * mDmg('gelo'), dtype: 'mag', el: 'gelo', skill: 'gelo', colTxt: 0x9fe2ff, mslow: SK.gelo.slow(r), snow: 1 + tier, tt: .15 });
    fxPlay('ice', cx, cy - 8, { scale: 1.6 * mArea('gelo'), fps: 18, alpha: .8 }); mFlair('gelo', cx, cy, R, 0x9fe2ff); sfx('ice'); P.atkAnim = .3; P.atkKind = 'cast'; return true;
  },
  raio(r) {
    let cur = nearestMob(150 * P.st.range); if (!cur) { G.toast('Nenhum inimigo ao alcance'); return false; }
    faceTo(cur.x, cur.y); const hit = new Set(); let mult = SK.raio.mult(r) * mDmg('raio'), from = { x: P.x, y: P.y - 10 };
    const tier = mTier('raio');
    const M = m10('raio'); for (let j = 0; j <= SK.raio.jumps(r) + (M ? 2 : 0) && cur; j++) { hit.add(cur); boltFx(from.x, from.y, cur.x, cur.y - cur.h * .6); if (tier >= 2) boltFx(from.x, from.y + 2, cur.x, cur.y - cur.h * .6 + 2); fxPlay('thunder', cur.x, cur.y - cur.h * .6 - 6, { scale: 1.2 * mVis('raio') }); if (tier >= 3) burst(cur.x, cur.y - cur.h * .6, 0xffd75e, 4, 40, 30, .4, 2); hitMob(cur, mult, 'mag', 'raio', { skill: 'raio', col: 0xffe45c, stun: M && cur.soaked > 0 ? .4 : 0 }); from = { x: cur.x, y: cur.y - cur.h * .6 }; mult *= .9; cur = nearestMob(70 * mArea('raio'), cur, hit); }
    P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true;
  },
  meteoro(r) {
    const t = nearestMob(180); const cx = t ? t.x : P.x + Math.cos(P.face) * 80, cy = t ? t.y : P.y + Math.sin(P.face) * 80; faceTo(cx, cy);
    const mult = SK.meteoro.mult(r) * mDmg('meteoro'), A = mArea('meteoro');
    const T = tele('circle', { x: cx, y: cy, r: 46 * A, life: .9, color: 0xff8a3a });
    const rock = G.scene.add.sprite(cx + 60, cy - 160, 'fx_p_fire', 0).setScale(2.6 * mVis('meteoro')).setDepth(5e5 + 1).play('fx_p_fire_loop'); rock.setRotation(Math.atan2(160, -60) + Math.PI / 2);
    G.fx.push({ g: rock, upd: dt => { rock.x += (cx - rock.x) * dt * 6; rock.y += (cy - rock.y) * dt * 6; if (Math.random() < .6) burst(rock.x, rock.y, 0xffa040, 1, 10, 10, .3, 2); return T.t < .88; } });
    T.done = () => { for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 46 * A + m.r) hitMob(m, mult, 'mag', 'fogo', { heavy: 2, skill: 'meteoro', dot: { dps: playerAtk('mag') * .3, t: 3, col: '#ff9a4a' }, col: 0xff6a2a }); fxPlay('explo', cx, cy - 14, { scale: 2.4 * A }); mFlair('meteoro', cx, cy, 46 * A, 0xff8a3a); fxPlay('flam', cx - 18, cy - 6); fxPlay('flam', cx + 16, cy - 4); G.shake = .5; sfx('boom');  if (P.st.uq.brasa || m10('meteoro')) area({ x: cx, y: cy, r: 40, life: 3, color: 0xff6a2a, owner: 'p', mult: .25, dtype: 'mag', el: 'fogo', skill: 'meteoro', colTxt: 0xff8a3a, mult: (P.st.uq.brasa ? .25 : 0) + (m10('meteoro') ? .3 * mDmg('meteoro') : 0) }); };
    P.atkAnim = .4; P.atkKind = 'cast'; sfx('cast'); return true;
  },
  multi(r) { const t = nearestMob(180 * P.st.range); if (t) faceTo(t.x, t.y - 4); const n = SK.multi.n(r), sp = .9, mult = SK.multi.mult(r) * mDmg('multi'); for (let i = 0; i < n; i++) { const a = P.face - sp / 2 + sp * i / (n - 1); shoot({ x: P.x, y: P.y - 8, a, speed: 290, range: 170 * P.st.range, owner: 'p', fx: 'p_arrow', mult, dtype: 'fis', opts: { arrow: 1, skill: 'multi' }, onHit: 'arrow', pierce: m10('multi') ? 1 : 0, pierceN: m10('multi') ? 1 : undefined }); } P.atkAnim = .3; P.atkKind = 'cast'; sfx('bow'); return true; },
  rolar(r) { let d = moveVec(); let a = d.m > .1 ? Math.atan2(d.y, d.x) : P.face + Math.PI; if (m10('rolar')) smokeCloud(P.x, P.y); P.dash = { t: .28, a, speed: 260, roll: 1 }; P.inv = .38; P.nextCrit = 4; P.critBonus = SK.rolar.bonus(r); fxPlay('smoke', P.x, P.y - 6, { scale: .7 * mVis('rolar') }); mFlair('rolar', P.x, P.y, 18, 0x9be15d); sfx('dash'); return true; },
  perfura(r) { const t = nearestMob(260 * P.st.range); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 420, range: 300, owner: 'p', fx: 'p_arrow', scale: 1.5, mult: SK.perfura.mult(r) * mDmg('perfura'), dtype: 'fis', pierce: 1, r: 8, growHit: m10('perfura') ? .15 : 0, opts: { arrow: 1, heavy: 1, skill: 'perfura' }, tint: 0xfff09a, trail: 0xfff09a }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true; },
  chuva(r) {
    const t = nearestMob(190); const cx = t ? t.x : P.x + Math.cos(P.face) * 80, cy = t ? t.y : P.y + Math.sin(P.face) * 80; faceTo(cx, cy);
    const mult = SK.chuva.mult(r) * mDmg('chuva'), A = mArea('chuva'); let k = 0;
    tele('circle', { x: cx, y: cy, r: 44 * A, life: 3.1, color: mTier('chuva') >= 3 ? 0xffd75e : 0xfff0a0, tick: (T, dt) => { T.acc = (T.acc || 0) + dt; if (T.acc > .5) { T.acc = 0; k++; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 44 * A + m.r) hitMob(m, mult, 'fis', null, { arrow: 1, skill: 'chuva', noKnock: 1, stun: k === 6 && m10('chuva') ? .8 : 0 }); for (let i = 0; i < 5 + mTier('chuva'); i++) fallArrow(cx + rand(-38, 38) * A, cy + rand(-28, 28) * A); sfx('arrowRain'); } } }); mFlair('chuva', cx, cy, 44 * A, 0xfff0a0);
    P.atkAnim = .3; P.atkKind = 'cast'; return true;
  },
  egide(r) { P.sbuff.egide = 3 + .5 * r; P.egideOn = 1; P.egideAbs = 0; P.sbuff.egideRef = .15 + .05 * r; fxPlay('shieldfx', P.x, P.y - 8, { scale: 1.6, follow: P, dy: -8, fps: 12 }); sfx('shield'); mFlair('egide', P.x, P.y, 22, 0x9fd0ff); return true; },
  furia(r) { P.sbuff.furia = 8; P.furiaExt = 0; P.sbuff.furiaAtk = .3 + .05 * r; fxPlay('aura', P.x, P.y - 8, { scale: 1.5 * mVis('furia'), follow: P, dy: -8, tint: 0xff6a6a }); mFlair('furia', P.x, P.y, 24, 0xff6a6a); sfx('shout'); return true; },
  inferno(r) { const t = nearestMob(140); const cx = t ? t.x : P.x, cy = t ? t.y : P.y; mFlair('inferno', cx, cy, 48 * mArea('inferno'), 0xff6a2a); area({ x: cx, y: cy, r: 48 * mArea('inferno'), life: 5, color: 0xff6a2a, owner: 'p', mult: SK.inferno.mult(r) * mDmg('inferno'), dtype: 'mag', el: 'fogo', skill: 'inferno', colTxt: 0xff8a3a, flames: 1, pull: m10('inferno') }); G.fires.push({ x: cx, y: cy, t: 5, inferno: 1 }); sfx('fire'); P.atkAnim = .3; P.atkKind = 'cast'; return true; },
  prisao(r) { const t = nearestMob(150); if (!t) { G.toast('Nenhum inimigo ao alcance'); return false; } faceTo(t.x, t.y); hitMob(t, SK.prisao.mult(r) * mDmg('prisao'), 'mag', 'gelo', { freeze: 2.5 + .2 * r, skill: 'prisao', col: 0x9fe2ff }); fxPlay('ice', t.x, t.y - 10, { scale: 1.4 * mVis('prisao') }); mFlair('prisao', t.x, t.y, 16, 0x9fe2ff); sfx('ice'); P.atkAnim = .3; P.atkKind = 'cast';
    if (m10('prisao')) { const mult = SK.prisao.mult(r) * mDmg('prisao') * .8; later(Math.max(.5, t.def.boss ? .75 : t.freeze), () => { const x = t.x, y = t.y; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 32 + m.r) { hitMob(m, mult, 'mag', 'gelo', { skill: 'prisao', col: 0x9fe2ff, noKnock: 1 }); m.soaked = 4; } fxPlay('ice', x, y - 10, { scale: 1.8 }); ringFx(x, y, 32, 0x9fe2ff, .4); sfx('ice'); }); }
    return true; },
  armadilha(r) { if (m10('armadilha')) { const f = fwd(), sx = -f.y * 14, sy = f.x * 14; placeTrap(r, P.x + f.x * 14 + sx, P.y + f.y * 14 + sy); placeTrap(r, P.x + f.x * 14 - sx, P.y + f.y * 14 - sy); sfx('trap'); return true; } const f = fwd(); const tr = { x: P.x + f.x * 14, y: P.y + f.y * 14, mult: SK.armadilha.mult(r) * mDmg('armadilha'), t: 30, spr: G.scene.add.sprite(P.x + f.x * 14, P.y + f.y * 14, 'atlas', fr('ND:16')).setDepth(2).setScale(.8 * mVis('armadilha')) }; G.traps.push(tr); mFlair('armadilha', tr.x, tr.y, 14, 0xe8d6a8); sfx('trap'); return true; },
  arcana(r) { const t = nearestMob(240); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 380, range: 260, owner: 'p', fx: 'p_arrow', scale: 1.5, mult: SK.arcana.mult(r) * mDmg('arcana'), dtype: 'mista', el: 'arcano', pierce: 1, r: 8, glow: 1, tint: 0xc8b8ff, trail: 0xc8b8ff, opts: { skill: 'arcana' }, onEnd: m10('arcana') ? pr => { const mult = pr.mult * .5; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - pr.x, m.y - pr.y) < 32 + m.r) hitMob(m, mult, 'mista', 'arcano', { skill: 'arcana', noKnock: 1, col: 0xc8b8ff }); ringFx(pr.x, pr.y, 32, 0xc8b8ff, .4); fxPlay('explo', pr.x, pr.y - 8, { scale: 1.2, tint: 0xc8b8ff }); } : null }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true; },
  tempestade(r) { // Tempestade Arcana (ramo Arcanista, nível 15)
    const t = nearestMob(170 * P.st.range); if (!t) { G.toast('Nenhum inimigo ao alcance'); return false; } faceTo(t.x, t.y);
    const mult = SK.tempestade.mult(r) * mDmg('tempestade'), A = mArea('tempestade'), cx = t.x, cy = t.y, M = m10('tempestade'); let k = 0;
    tele('circle', { x: cx, y: cy, r: 48 * A, life: 3.05, color: 0xffe45c, tick: (T, dt) => { T.acc = (T.acc || 0) + dt; if (T.acc < .6 || k >= 5) return; T.acc = 0; k++;
      const alvo = G.mobs.filter(m => !m.dead && !m.untargetable && Math.hypot(m.x - cx, m.y - cy) < 48 * A + m.r); const c = alvo.length ? alvo[Math.floor(Math.random() * alvo.length)] : null;
      const x = c ? c.x : cx + rand(-30, 30) * A, y = c ? c.y : cy + rand(-24, 24) * A; boltFx(x, y - 90, x, y - 6); fxPlay('thunder', x, y - 12, { scale: 1.3 * mVis('tempestade') }); sfx('zap');
      for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 22 * A + m.r) { hitMob(m, mult, 'mag', 'raio', { skill: 'tempestade', col: 0xffe45c, noKnock: 1 }); if (M && Math.random() < .2) { const o = nearestMob(70, m, new Set([m])); if (o) { boltFx(m.x, m.y - m.h * .6, o.x, o.y - o.h * .6); hitMob(o, mult * .7, 'mag', 'raio', { skill: 'tempestade', col: 0xffe45c, noKnock: 1 }); } } } } });
    mFlair('tempestade', cx, cy, 48 * A, 0xffe45c); P.atkAnim = .35; P.atkKind = 'cast'; return true;
  },
  bandeira(r) { // Bandeira de Batalha (ramo Comandante, nível 15)
    const g = G.scene.add.graphics().setDepth(2.5); const R = 48 * mArea('bandeira'); P.flag = { x: P.x, y: P.y, t: 8, r: R, buff: SK.bandeira.buff(r), g };
    const F = P.flag; G.fx.push({ g, upd: () => { if (P.flag !== F) return false; const a = .25 + .1 * Math.sin(G.time * 4); g.clear(); g.fillStyle(0xfeae34, .08); g.fillCircle(F.x, F.y, F.r); g.lineStyle(1, 0xfeae34, a + .3); g.strokeCircle(F.x, F.y, F.r); g.lineStyle(2, 0x5a3a1a, 1); g.lineBetween(F.x, F.y, F.x, F.y - 22); g.fillStyle(0xd23a2a, 1); g.fillTriangle(F.x, F.y - 22, F.x + 12, F.y - 18, F.x, F.y - 14); return true; } });
    ringFx(P.x, P.y, R, 0xfeae34, .5); mFlair('bandeira', P.x, P.y, R, 0xfeae34); sfx('shout'); P.atkAnim = .3; P.atkKind = 'slam'; return true;
  },
  certeiro(r) { // Tiro Certeiro (ramo Atirador, nível 15)
    const t = nearestMob(280 * P.st.range); if (t) faceTo(t.x, t.y - 4);
    shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 480, range: 320, owner: 'p', fx: 'p_arrow', scale: 1.8, mult: SK.certeiro.mult(r) * mDmg('certeiro'), dtype: 'fis', target: t, homing: t ? 10 : 0, r: 7, opts: { arrow: 1, heavy: 2, pen: .5, skill: 'certeiro' }, tint: 0xffd25a, trail: 0xffd25a, glow: 1 });
    G.shake = .2; P.atkAnim = .3; P.atkKind = 'cast'; sfx('bow'); return true;
  }
};
/* recurso por golpe: Vigor (guerreiro) e Foco (arqueiro) vêm de acertar, não do tempo */
function gainRes(n) { if (P.cls === 'mag') return; P.mp = Math.min(P.st.mp, P.mp + n); }
function fallArrow(x, y) {
  const s = G.scene.add.sprite(x + 10, y - 60, 'fx_p_arrow', 0).setDepth(4e5).setRotation(Math.atan2(60, -10)); let t = 0;
  G.fx.push({ g: s, upd: dt => { t += dt; s.x = lerp(x + 10, x, t / .2); s.y = lerp(y - 60, y, t / .2); if (t >= .2) burst(x, y, 0xe8d6a8, 2, 15, 10, .25, 1); return t < .2; } });
}
function slashFx() {
  const a = P.face, t = mTier('basic'), s = fxPlay('slash', P.x + Math.cos(a) * 12, P.y - 7 + Math.sin(a) * 9, { rot: a, scale: .9 * mVis('basic'), fps: 22, tint: t >= 3 ? 0xffe9a0 : t >= 2 ? 0xfff6d8 : undefined }); /* maestria: golpe maior e mais claro */
  if (s && Math.cos(a) < 0) s.setFlipY(true);
}
function boltFx(x0, y0, x1, y1) {
  const g = G.scene.add.graphics().setDepth(4e5); let t = 0; const pts = [];
  for (let k = 0; k <= 6; k++) pts.push({ x: lerp(x0, x1, k / 6) + (k % 6 ? rand(-5, 5) : 0), y: lerp(y0, y1, k / 6) + (k % 6 ? rand(-5, 5) : 0) });
  G.fx.push({ g, upd: dt => { t += dt; g.clear(); g.lineStyle(3, 0xfff6a0, .5 * (1 - t / .25)); g.strokePoints(pts); g.lineStyle(1, 0xffffff, 1 - t / .25); g.strokePoints(pts); return t < .25; } });
}
function tryCast(id) {
  if (G.mode !== 'play' || G.paused || P.dead || G.changing) return false;
  if (P.dash) { if (!P.buf || id !== 'basic') P.buf = { id, t: .35 }; return false; } // guarda o comando e solta ao fim da esquiva
  if (P.status.stun > 0 || P.status.freeze > 0) return false;
  if ((P.cds[id] || 0) > 0) return false;
  let cost = 0, r = 1;
  if (id !== 'basic') {
    if (P.status.silence > 0) { floatText(P.x, P.y - 26, 'Silenciado', '#c0cbdc'); return false; }
    r = rankOf(id);
    if (!r) { G.toast(`Aprenda ${SK[id].name} na Árvore de Habilidades`); return false; }
    cost = skillCost(id); if (P.mp < cost) { floatText(P.x, P.y - 26, 'Sem ' + CLASSES[P.cls].res.toLowerCase(), '#7fb0ff'); return false; }
  }
  G.cancelChannel && G.cancelChannel();
  if (P.casting) return false;
  const ct = castTime(id);
  if (ct > 0) { // conjuração: barra e círculo; termina e só então gasta a energia e lança
    if (id === 'raio' || id === 'prisao') { if (!nearestMob(150 * P.st.range)) { G.toast('Nenhum inimigo ao alcance'); return false; } }
    P.casting = { id, r, t: 0, T: ct, cost }; P.atkAnim = 0;
    P.castFx = fxPlay('circle', P.x, P.y - 2, { follow: P, dy: -2, depth: 1.5, fps: 10, alpha: .85 }); if (P.castFx) P.castFx.play({ key: 'fx_circle_loop', repeat: -1 });
    sfx('cast', .4); return true;
  }
  return fireCast(id, r, cost);
}
/* tempo de conjuração por complexidade; cada ponto de DES reduz 1% (até −45%) */
const CAST_T = { fogo: .6, gelo: .8, raio: .3, meteoro: 1.6, inferno: 1.2, prisao: .8, arcana: .5, sismo: .5, chuva: .6, multi: .25, perfura: .4, tempestade: 1, certeiro: 1.2 };
function castTime(id) { const b = CAST_T[id] || 0; return b ? b * Math.max(.55, 1 - (P.st.A.DES || 0) * .01) * (P.cls === 'mag' ? .85 : 1) * (P.st.uq.sx_ten2 ? .92 : 1) : 0; } // mago conjura 15% mais rápido
function fireCast(id, r, cost) {
  if (CAST[id](r) === false) return false;
  P.mp -= cost;
  const aspd = P.st.aspd * (P.sbuff.furia > 0 ? 1.2 : 1);
  P.cds[id] = id === 'basic' ? CLASSES[P.cls].basic.cd / aspd * mCd('basic') : SK[id].cd * mCd(id) * (1 - Math.min(.4, P.st.cdr || 0)); (P.cdMax = P.cdMax || {})[id] = P.cds[id]; // a barra do botão usa a recarga real
  gainMastery(id, 1);
  if (id === 'basic') sxBasic(); // Tengu (5) e Tempestade de Fogo
  return true;
}
function cancelCast(why) {
  const c = P.casting; if (!c) return; P.casting = null; if (P.castFx) { P.castFx.destroy(); P.castFx = null; }
  if (why) { floatText(P.x, P.y - 28, why, '#ffe45c', .9); P.cds[c.id] = Math.max(P.cds[c.id] || 0, .5); }
}
function updateCast(dt, moved) {
  const c = P.casting; if (!c) return;
  if (P.status.stun > 0 || P.status.freeze > 0 || P.status.silence > 0) return cancelCast('Interrompido');
  c.t += dt;
  if (c.t >= c.T) { P.casting = null; if (P.castFx) { P.castFx.destroy(); P.castFx = null; } if (P.mp < c.cost) { floatText(P.x, P.y - 26, 'Sem ' + CLASSES[P.cls].res.toLowerCase(), '#7fb0ff'); return; } fireCast(c.id, c.r, c.cost); }
}
function dodge() {
  if (G.mode !== 'play' || G.paused || P.dead || P.dash || P.status.stun > 0) return;
  let spare = false; if (P.dodgeCd > 0) { if (!(P.st.uq.sx_ten3 && P.dodge2)) return; spare = true; } // Tengu (3): segunda carga
  cancelCast();
  const d = moveVec(); const a = d.m > .1 ? Math.atan2(d.y, d.x) : P.face + Math.PI;
  P.dash = { t: .22, a, speed: 240, roll: 1 }; P.inv = .3; P.status.root = 0;
  if (P.st.uq.sombra) { P.nextCrit = 2; P.critBonus = Math.max(P.critBonus || 0, .2); } // conjunto de couro completo
  const leve = P.ranks.leve || 0; if (spare) { P.dodge2 = 0; P.dodge2T = 0; } else P.dodgeCd = P.dodgeMax = sxDodgeCd(3.2 * (1 - .05 * leve) * (1 - .06 * rankOf('vento'))); sfx('dash');
  sxOnDodge(a);
}
function moveVec() {
  let x = G.joy.x, y = G.joy.y; const k = G.keys;
  const kx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), ky = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
  if (kx || ky) { const l = Math.hypot(kx, ky); x = kx / l; y = ky / l; }
  const m = Math.min(1, Math.hypot(x, y)); return { x, y, m };
}
/* regeneração: vida só fora de combate (exceto a passiva do Guerreiro); energia por tempo no ritmo de P.st.mpr
   (1/s no mago, 0,5/s nos outros, +0,25/s a cada 10 de INT) — sem recarga extra fora de combate, nem na vila (ajuste 6/12/2026) */
function regenTick(dt) {
  const fx = P.st.fx || {}, D = DIFFS[P.diff], vila = G.map.id === 'vila';
  const nearFire = G.fires.some(f => !f.inferno && Math.hypot(f.x - P.x, f.y - P.y) < 34) || G.map.lights.some(l => l.flick && Math.hypot(l.x * 16 + 8 - P.x, l.y * 16 + 8 - P.y) < 36);
  P.mp = Math.min(P.st.mp, P.mp + P.st.mpr * dt);
  let hp = fx.regen || 0;
  if (P.cls === 'esp') hp += .006 + .001 * Math.max(0, rankOf('vigor') - 1); /* passiva Vigor de Batalha: 0,6% (+0,1% por nível) da vida por segundo, mesmo em combate */
  if (P.cls === 'mag') { P.barT = (P.barT || 0) + dt; if (P.barT >= 5) P.barr = P.st.hp * .25; } /* Barreira Arcana volta cheia após 5 s sem levar golpe */
  if (inFlag()) hp += .01; /* Bandeira de Batalha */
  if (P.combatT > 8) hp += (vila ? .06 : nearFire ? .035 : .01) * (D.regen || 1);
  P.hp = Math.min(P.st.hp, P.hp + P.st.hp * hp * dt);
}
function updatePlayer(dt) {
  if (P.dead) { P.deadT -= dt; if (P.deadT <= 0) G.respawn(); return; }
  for (const k in P.cds) P.cds[k] = Math.max(0, P.cds[k] - dt);
  P.inv -= dt; P.nextCrit -= dt; P.combatT += dt; P.faceT -= dt; P.atkAnim -= dt; P.spin -= dt; P.dodgeCd -= dt; P.flashT -= dt;
  for (const k of ['grito', 'egide', 'furia']) if (P.sbuff[k] > 0) P.sbuff[k] -= dt;
  if (P.egideOn && !(P.sbuff.egide > 0)) { P.egideOn = 0; if (m10('egide') && P.egideAbs > 0) { const v = P.egideAbs * .5; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 48 + m.r) hitMob(m, 0, 'fis', null, { flat: v, noCrit: 1, skill: 'egide', col: 0x9fd0ff }); ringFx(P.x, P.y - 4, 48, 0x9fd0ff, .5); fxPlay('explo', P.x, P.y - 8, { scale: 1.6, tint: 0x9fd0ff }); sfx('boom'); } P.egideAbs = 0; }
  if (P.flag) { P.flag.t -= dt; if (m10('bandeira')) for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.flag.x, m.y - P.flag.y) < P.flag.r + m.r) { m.lsT = .3; m.lsF = .7; } if (P.flag.t <= 0) P.flag = null; }
  if (P.sbuff.furia > 0) P.hp = Math.max(P.st.hp * .1, P.hp - P.st.hp * .02 * dt);
  // status
  const S = P.status;
  for (const k of ['slow', 'root', 'stun', 'silence', 'freeze']) if (S[k] > 0) S[k] -= dt;
  if (S.poison) { S.poison.t -= dt; P.hp -= S.poison.dps * S.poison.stacks * dt * .5; if (S.poison.t <= 0) S.poison = null; }
  if (S.burn) { S.burn.t -= dt; P.hp -= S.burn.dps * dt; if (S.burn.t <= 0) S.burn = null; }
  if (P.hp <= 0) { killPlayer(); return; }
  regenTick(dt);
  // movimento
  let moving = false;
  if (P.dash) {
    const d = P.dash; d.t -= dt; const s = d.speed * dt; P.hitWall = 0; moveEnt(P, Math.cos(d.a) * s, Math.sin(d.a) * s, PR, false, true); P.face = d.a;
    if (d.mult) for (const m of G.mobs) if (!m.dead && !d.hit.has(m) && Math.hypot(m.x - P.x, m.y - P.y) < 14 + m.r) { d.hit.add(m); hitMob(m, d.mult, 'fis', null, { heavy: d.heavy, skill: 'investida', stun: m10('investida') ? 1 : 0 }); }
    if (d.t <= 0 || (P.hitWall && !d.roll)) P.dash = null; moving = true;
  } else if (!(S.stun > 0) && !(S.freeze > 0) && !(S.root > 0)) {
    const v = moveVec();
    if (v.m > .12) {
      const spd = P.st.spd * (S.slow > 0 ? .55 : 1) * clamp(.25 + (v.m - .12) * 1.5, .25, 1) * (P.casting ? .7 : 1), l = Math.hypot(v.x, v.y);
      moveEnt(P, v.x / l * spd * dt, v.y / l * spd * dt, PR, false, true);
      if (P.faceT <= 0) P.face = Math.atan2(v.y, v.x); moving = true;
      if (G.channel) G.cancelChannel('move');
      P.stepT = (P.stepT || 0) - dt; if (P.stepT <= 0) { P.stepT = .3; sfx('step', .25); }
    }
  }
  updateCast(dt, moving && moveVec().m > .5);
  P.stillT = moving || P.casting ? 0 : (P.stillT || 0) + dt; // Sentinela: parado por 1 s
  if (P.pull && rankOf('inabalavel')) P.pull = null; /* Inabalável: não é puxado nem empurrado */
  if (P.pull) { const pl = P.pull; pl.t -= dt; moveEnt(P, (pl.x - P.x) * dt * 7, (pl.y - P.y) * dt * 7, PR); if (pl.t <= 0) P.pull = null; }
  if (P.buf && !P.dash) { const b = P.buf; P.buf = null; if ((b.t -= dt) > 0) tryCast(b.id); } else if (P.buf) P.buf.t -= dt;
  if (G.atkHeld) tryCast('basic');
  // sprite: 4 direções do Ninja Adventure; posição sem arredondar (a câmera alinha o pixel)
  const sp = P.sprite, atk = P.atkAnim > .06, roll = P.dash && P.dash.roll;
  P.d4 = dirOf(P.face, atk ? null : P.d4);
  if (P.spin > 0) P.d4 = [0, 3, 1, 2][Math.floor(P.spin * 18) % 4];
  if (P.casting) { const t = nearestMob(170); if (t) { P.face = Math.atan2(t.y - P.y, t.x - P.x); P.d4 = dirOf(P.face); } }
  animate(sp, P.d4, moving && !P.casting, roll ? 'jump' : atk || P.spin > 0 || P.casting ? 'atk' : null);
  sp.setPosition(snap(P.x), snap(P.y)).setDepth(P.y).setAngle(0);
  if (P.flashT <= 0) { if (P.inv > 0 && !P.dash) sp.setAlpha(.5 + .5 * Math.sin(G.time * 40)); else sp.setAlpha(roll ? .75 : 1); if (P.sbuff.egide > 0) sp.setTint(0x9fe2ff); else if (P.sbuff.furia > 0) sp.setTint(0xff9a9a); else sp.clearTint(); }
  // arma só aparece durante o golpe, apontada para o alvo
  const w = P.wpn;
  if (atk && !roll) {
    const f = clamp(1 - P.atkAnim / .3, 0, 1); let a = P.face;
    if (P.atkKind === 'swing') a = P.face + (-1.3 + 2.6 * f) * (Math.cos(P.face) < -.2 ? -1 : 1);
    else if (P.atkKind === 'slam') a = P.face - 1.6 + 1.6 * Math.min(1, f * 1.6);
    const reach = P.cls === 'esp' ? 4 : 6;
    w.setVisible(true).setPosition(P.x + Math.cos(a) * reach, P.y - 7 + Math.sin(a) * reach * .7).setRotation(a - Math.PI / 2).setDepth(P.y + (Math.sin(a) < -.3 ? -.5 : .5));
  } else w.setVisible(false);
  P.shadow.setPosition(snap(P.x), snap(P.y)); P.shadow.setDepth(2);
  if (P.sbuff.grito > 0 && Math.random() < dt * 10) burst(P.x + rand(-5, 5), P.y - 2, 0xfeae34, 1, 5, 30, .5, 1);
  if (S.poison && Math.random() < dt * 6) burst(P.x + rand(-4, 4), P.y - 10, 0x9be15d, 1, 5, 20, .5, 1);
  if (S.burn && Math.random() < dt * 8) burst(P.x + rand(-4, 4), P.y - 10, 0xff8a3a, 1, 5, 25, .5, 1);
}
/* ---------- monstros ---------- */
const BOSS_RESPAWN = 600000, BOSS_HP = 3.5; // chefe volta em 10 min (antes 4); vida ×3,5 (morriam em segundos)
/* vida própria de cada chefe de região, sobre o ×3,5 (ajuste 11/12/2026, item 5: lutas de 1,5 a 4 min no Normal com equipamento comum).
   Mini-chefes e caçadas continuam com o teto calculado sem este fator; chefes de masmorra não entram na tabela */
const BOSS_HPX = { rei_gosma: 4.4, mae_aranha: 4.0 /* ×3,2 até a decisão P1 (11/12/2026): com o aviso nas poças a luta ficaria abaixo de 1 min */, golem_antigo: 4.5, bruxa_mae: 3.8, lich: 3.5, ciclope_areias: 1.9, senhor_chamas: 1.2 };
/* hierarquia de força (ajuste 6/12/2026, item 10): comum < elite < mini-chefe < chefe.
   Antes o ataque do chefe não crescia com o nível (Lich 36 contra esqueleto comum 75) e o mini-chefe das Ruínas tinha 3,3× a vida do Lich. */
const BOSS_LVL = { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25, ciclope_areias: 28, senhor_chamas: 30 };
const commonAtk = (t, lvl) => { const k = lvl - 1; return MOBS[t].atk * (1 + .22 * k) * (1 + .3 * clamp((6 - k) / 6, 0, 1)); };
/* ataque do monstro comum mais forte da região, no nível dado */
function refAtk(reg, lvl) { const R = REGIONS[reg]; let a = 0; for (const c of R.camps) for (const t of [c[0], c[5]]) if (t && !MOBS[t].static) a = Math.max(a, commonAtk(t, lvl)); return a; }
const bossRegion = t => (MOBS[t] && MOBS[t].reg) || Object.keys(REGIONS).find(k => REGIONS[k].boss === t || REGIONS[k].bossDg === t); // chefes de masmorra: região da instância
function mobStats(type, lvl, elite, base) { // base: vida do chefe sem o fator BOSS_HPX (teto dos mini-chefes e das caçadas)
  const d = MOBS[type], D = DIFFS[P.diff], k = lvl - 1;
  const boss = d.boss;
  return {
    maxhp: Math.round((boss ? d.hp * BOSS_HP * (base ? 1 : BOSS_HPX[type] || 1) : d.hp * (1.5 + .9 * clamp((8 - k) / 8, 0, 1)) * (1 + .4 * k)) * D.hp * (elite ? 2.6 : 1) * (d.rare ? 1 + .25 * k : 1)),
    atk: (boss ? Math.max(d.atk, 1.25 * refAtk(bossRegion(type), BOSS_LVL[type] || lvl)) : commonAtk(type, lvl)) * (elite ? 1.15 : 1), // chefe: 1,25× o comum mais forte da região; elite ×1,15 (era 1,35)
    defv: (boss ? d.def : d.def * (1 + .15 * k)) * (elite && elite.blindado ? 1.6 : 1),
    res: (boss ? d.res : d.res * (1 + .15 * k)) * (elite && elite.blindado ? 1.6 : 1),
    xp: Math.round((6 + 3 * lvl) * d.xp * (elite ? 3 : 1)),
    gold: (1 + .6 * lvl) * d.gold * (elite ? 3 : 1)
  };
}
function makeMob(type, lvl, x, y, o = {}) {
  let def = MOBS[type]; const sc = G.scene;
  if (o.mini) def = Object.assign({}, def, { name: o.mini.name, rare: 1, mini: 1, scale: o.mini.scale, enrage: 1 }, o.mini.ai ? { ai: o.mini.ai } : {}, o.mini.fan ? { fan: o.mini.fan } : {}); // mini-chefe: versão nomeada e mais forte
  let elite = null;
  if (o.elite || (!def.boss && !def.rare && !def.static && !o.minion && chance(.05 * DIFFS[P.diff].elite))) {
    const keys = Object.keys(AFFIX); elite = {}; elite[pick(keys)] = 1; if (P.diff === 'pesadelo' || chance(.3)) elite[pick(keys)] = 1;
  }
  const s = mobStats(type, lvl, elite), mdiff = P.diff;
  if (o.mini) { // mini-chefe: no máximo 40% da vida do chefe da região; ataque 1,2× o comum mais forte
    const reg = Object.keys(MINIS).find(k => MINIS[k] === o.mini), B = REGIONS[reg].boss;
    s.maxhp = Math.round(Math.min(s.maxhp * o.mini.hp, .4 * mobStats(B, BOSS_LVL[B], null, 1).maxhp)); s.atk = 1.2 * refAtk(reg, lvl); /* 1,2 e não 1,15: com 1,15 o mini das Ruínas ficava abaixo do elite (86 × 87) */ s.xp *= 5; }
  const scale = (def.scale || 1) * (elite ? 1.3 : 1) * (o.scale || 1);
  const m = Object.assign({ type, def, lvl, x, y, hpx: def.boss && !o.mini ? BOSS_HPX[type] || 1 : 1, home: { x, y }, state: def.ai === 'ambush' ? 'hidden' : def.static ? 'chase' : 'idle', t: 0, cd: rand(0, 1), wt: rand(.5, 3), face: 0, slow: 0, stun: 0, root: 0, freeze: 0, dots: [], dotT: .5, flash: 0, kx: 0, ky: 0,
    r: 6 * scale, h: 14 * scale, scale, elite, affix: elite, camp: o.camp, minion: o.minion, buff: 0, lastHit: 99, guard: def.ai === 'shield', guardBroken: 0, postureMax: def.posture ? def.posture * (def.boss ? 1 : 1 + .1 * (lvl - 1)) : 0, phase: 0, anim: rand(0, 6) }, s);
  if (elite && elite.rapido) m.spdMul = 1.5;
  m.hp = m.maxhp; m.posture = m.postureMax;
  m.shadow = sc.add.ellipse(x, y, 10 * scale, 4 * scale, elite ? 0xfeae34 : 0x000000, elite ? .45 : .28).setDepth(2);
  m.akey = (o.mini && o.mini.art) || ART.mob[type]; m.diff = mdiff;
  m.sscale = Math.max(1, Math.round((def.scale || 1) * (o.scale || 1) * (ART.mobScale[type] || 1))); // escala inteira: pixels do mesmo tamanho
  m.sprite = (m.akey ? actor(sc, m.akey, x, y) : sc.add.sprite(x, y, 'atlas', fr(def.spr)).setOrigin(.5, 1)).setScale(m.sscale).setDepth(y);
  m.sscale0 = m.sscale;
  m.baseTint = ART.mobTint[type] || 0; if (m.baseTint) m.sprite.setTint(m.baseTint);
  m.d4 = 0;
  if (def.crown) m.crown = sc.add.sprite(x, y, 'atlas', fr('coroa')).setOrigin(.5, 1).setDepth(y + 1);
  if (m.state === 'hidden') { m.sprite.setTexture('atlas', fr(ART.node.toco.t)); m.untargetable = 1; m.shadow.setVisible(false); }
  if (def.night && !isNight()) { m.sprite.setAlpha(.7); }
  G.mobs.push(m);
  return m;
}
function aggroMob(m) {
  if (m.state === 'hidden') { revealAmbush(m); return; }
  m.state = 'chase';
  if (m.camp) for (const o of G.mobs) if (o !== m && !o.dead && o.camp === m.camp && o.state === 'idle' && Math.hypot(o.x - m.x, o.y - m.y) < 80) o.state = 'chase';
}
function revealAmbush(m) { m.state = 'chase'; m.untargetable = 0; m.sprite.setTexture(m.akey, 0); m.sprite.amode = ''; m.shadow.setVisible(true); fxPlay('plant', m.x, m.y - 10); m.cd = .4; floatText(m.x, m.y - 20, 'Emboscada!', '#ffb547'); sfx('roar'); if (m.node) G.map.solid[m.node.y * G.map.w + m.node.x] = 0; } // antes zerava 'fake' e o nó virava interagível sem ferramenta (exceção a cada quadro)
/* chefe que reseta recomeça a luta do zero: fase 1, sem proteção, sem filactérios nem invocações */
function resetBossFight(m) {
  if (m.onReset) m.onReset();
  m.phase = 0; m.invuln = 0; m.phylDone = 0; m.phyl = null; m.enraged = 0; m.sumT = undefined; m.ringT = undefined;
  for (const o of G.mobs) if (!o.dead && o.minion && o !== m) despawnMob(o);
}
/* some sem dar recompensa (invocações e filactérios de uma luta que reiniciou) */
function freeMobGfx(o) { for (const k of ['sprite', 'shadow', 'crown', 'bar', 'auraG']) if (o[k] && o[k].destroy) o[k].destroy(); if (o.rider) { o.rider.destroy(); o.rider = null; } }
function despawnMob(o) { o.dead = true; o.hp = 0; freeMobGfx(o); if (o.camp) o.camp.alive = o.camp.alive.filter(q => q !== o); }
/* some sem recompensa, mas o acampamento repõe (caveira que explodiu) */
function vanishMob(o) { const c = o.camp; despawnMob(o); if (c && !o.minion) c.queue.push(G.time + rand(8, 14)); }
/* chama n lacaios em volta (sem saque, 30% do XP) */
function summonAround(m, type, n, lvl, r = 30) {
  const out = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < 8; k++) {
    const x = m.x + rand(-r, r), y = m.y + rand(-r * .7, r * .7);
    if (MOBS[type].fly || !blocked(x, y, 5)) { const s = makeMob(type, lvl, x, y, { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); out.push(s); burst(x, y - 6, 0xffe08a, 6, 30, 30); break; }
  }
  return out;
}
function killMob(m) {
  if (m.dead) return;
  m.dead = true; m.hp = 0;
  burst(m.x, m.y - m.h * .5, m.elite ? 0xfeae34 : 0xffe08a, m.def.boss ? 40 : 6, 70, 60, .7);
  fxPlay('smoke', m.x, m.y - m.h * .45, { scale: Math.max(1, Math.round(m.sscale)), depth: m.y - 1 });
  if (HIDE[m.type] && !m.minion) dropCarcass(m);
  freeMobGfx(m);
  if (m10('fogo') && m.dots.some(d => d.src === 'fogo')) { const x = m.x, y = m.y, r = 32 * mArea('fogo'); later(.05, () => { for (const o of G.mobs) if (!o.dead && o !== m && Math.hypot(o.x - x, o.y - y) < r + o.r) hitMob(o, SK.fogo.mult(Math.max(1, rankOf('fogo'))) * .6 * mDmg('fogo'), 'mag', 'fogo', { skill: 'fogo', noKnock: 1, col: 0xff8a3a }); fxPlay('explo', x, y - 8, { scale: r / 26 }); ringFx(x, y, r, 0xff8a3a, .4); }); }
  sxOnKill(m); // Brasa (5): explode se morrer queimando
  if (P.sbuff.furia > 0 && m10('furia') && (P.furiaExt || 0) < 4) { P.sbuff.furia += 1; P.furiaExt = (P.furiaExt || 0) + 1; }
  if (m.stolen) { P.gold += m.stolen; floatText(m.x, m.y - 16, `+${m.stolen} ouro recuperado`, '#fee761'); }
  if (m.def.split && !m.noSplit) for (let i = 0; i < m.def.split; i++) { // divisão: Gosma Grande vira gosmas; Larva Ígnea vira 2 larvas que não se dividem de novo (20% do XP, metade da vida)
    const into = m.def.splitInto || 'gosma', same = into === m.type, c = makeMob(into, Math.max(1, m.lvl - 1), m.x + rand(-10, 10), m.y + rand(-8, 8), { minion: 1, camp: null, scale: same ? .7 : 1 });
    c.state = 'chase'; c.xp = Math.round(c.xp * (same ? .2 : .4)); if (same) { c.noSplit = 1; c.maxhp = c.hp = Math.max(1, Math.round(c.maxhp * .5)); c.baseTint = 0xffd0a0; }
  }
  if (m.affix && m.affix.explosivo) { const x = m.x, y = m.y; tele('circle', { x, y, r: 30, life: 1, color: 0xfeae34, done: () => { if (Math.hypot(P.x - x, P.y - y) < 32) hurtPlayer(null, m.atk * 1.8, 'fis'); ringFx(x, y, 32, 0xfeae34); sfx('boom'); } }); }
  if (['esq_escudo', 'esq_arco'].includes(m.type)) G.corpses.push({ type: m.type, lvl: m.lvl, x: m.x, y: m.y, t: 14, camp: m.camp });
  if (m.camp) { m.camp.alive = m.camp.alive.filter(o => o !== m); if (!m.minion) m.camp.queue.push(G.time + rand(8, 14) / (P.diff === 'pesadelo' ? 1.3 : 1)); }
  if (m.node) { m.node.depleted = 1; m.node.regrow = G.time + 120; setNodeTile(m.node); }
  if (m.def.boss) G.bossDead[m.type] = Date.now();
  if (!m.minion || m.def.boss) bus.emit('kill', m); else bus.emit('kill', Object.assign(m, { xp: m.xp, minor: 1 }));
  sfx(m.def.boss ? 'bossDie' : 'kill');
}
function moveMob(m, tx, ty, spd, dt, stop = 0) {
  const dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy);
  if (d <= stop) return true;
  const s = Math.min(spd * dt, d - stop); m.hitWall = 0;
  moveEnt(m, dx / d * s, dy / d * s, Math.min(m.r, 6), m.def.fly);
  if (m.hitWall && !m.def.fly) { // contorna obstáculo
    const a = Math.atan2(dy, dx) + (m.side || (m.side = chance(.5) ? 1 : -1)) * 1.2; moveEnt(m, Math.cos(a) * s, Math.sin(a) * s, Math.min(m.r, 6));
  }
  m.moving = true; m.ma = Math.atan2(dy, dx); return false;
}
/* sem linha de visão: segue o caminho a pé até o herói (mapa de distâncias a partir do herói, refeito a cada 0,5 s e usado por todos) */
function heroDist() {
  const tx = Math.floor(P.x / 16), ty = Math.floor((P.y - 4) / 16), H = G.hd;
  if (!H || H.map !== G.map || ((H.tx !== tx || H.ty !== ty) && G.time - H.t > .5)) G.hd = { map: G.map, tx, ty, t: G.time, D: bfs(tx, ty) };
  return G.hd.D;
}
function navMob(m, spd, dt, stop) {
  if (m.def.fly) return moveMob(m, P.x, P.y, spd, dt, stop);
  const M = G.map, D = heroDist(), i = Math.floor((m.y - 4) / 16) * M.w + Math.floor(m.x / 16);
  let best = -1, bd = D[i] >= 0 ? D[i] : 1e9;
  for (const j of [i - 1, i + 1, i - M.w, i + M.w]) if (j >= 0 && j < D.length && D[j] >= 0 && D[j] < bd) { bd = D[j]; best = j; }
  if (best < 0) return moveMob(m, P.x, P.y, spd, dt, stop);
  moveMob(m, (best % M.w) * 16 + 8, Math.floor(best / M.w) * 16 + 12, spd, dt, 0); return false;
}
function mobSpd(m) { return m.def.spd * (m.slow > 0 ? (rankOf('coracao') ? .35 : .5) : 1) * (m.lsT > 0 ? m.lsF : 1) * (m.weakT > 0 ? 1 : 1) * (m.spdMul || 1) * (m.buff > 0 ? 1.3 : 1) * (m.enraged ? 1.3 : 1); }
function cancelWind(m) {
  m.state = 'chase'; m.cd = Math.max(m.cd, m.def.cd * .8); m.lungeNext = 0;
  if (m.tk) { m.tk.cancel = 1; m.tk = null; } if (m.chTele) { m.chTele.cancel = 1; m.chTele = null; } m.channel = 0; if (m.beam) endBeam(m); m.breathW = 0;
  floatText(m.x, m.y - m.h - 8, 'Interrompido!', '#ffe45c', .8);
}
function windup(m, life, kind, o) { life *= DIFFS[m.diff || P.diff].wind || 1; m.state = 'wind'; m.t = life; m.windLife = life; m.tk = tele(kind, Object.assign({ x: m.x, y: m.y, life, owner: m }, o)); return m.tk; }
/* acerto = os pés do herói (círculo de raio PR) tocam a forma desenhada na telegrafia */
function inCone(x, y, a, arc, r) { const d = Math.hypot(P.x - x, P.y - y); if (d > r + PR) return false; if (d < PR + 2) return true; const da = Math.abs(Math.atan2(Math.sin(Math.atan2(P.y - y, P.x - x) - a), Math.cos(Math.atan2(P.y - y, P.x - x) - a))); return da < arc + Math.asin(Math.min(1, PR / d)); }
function inLine(x, y, a, len, w) { const dx = P.x - x, dy = P.y - y, along = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return along > -PR && along < len + PR && perp < w / 2 + PR; }
const MELEE = (m, dt, reach = m.def.rng + m.r + 6) => {
  if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (m.enraged ? .75 : 1); if (inCone(m.x, m.y - 2, m.wa, 1.05, reach + 6)) hurtPlayer(m, 1, m.def.dmg || 'fis'); m.lunge = .15; } return; }
  if (m.dp > reach - 2) { moveMob(m, P.x, P.y, mobSpd(m), dt, reach - 4); return; }
  if (m.cd <= 0 && G.tokens < (DIFFS[m.diff || P.diff].tok || 3)) { G.tokens++; m.wa = m.ap; windup(m, m.def.wind, 'cone', { a: m.ap, arc: 1.05, r: reach + 6, x: m.x, y: m.y - 2 }); }
};
const AI = {
  melee: (m, dt) => MELEE(m, dt),
  hopper(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'hop'; m.t = .35; m.hx = m.tx; m.hy = m.ty; m.hfrom = { x: m.x, y: m.y }; } return; }
    if (m.state === 'hop') {
      m.t -= dt; const f = 1 - m.t / .35; m.x = lerp(m.hfrom.x, m.hx, f); m.y = lerp(m.hfrom.y, m.hy, f); m.zoff = Math.sin(f * Math.PI) * 10;
      if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.x, P.y - m.y) < 14 + m.r) hurtPlayer(m, 1, 'fis'); burst(m.x, m.y, 0x69ffd4, 4, 30, 10, .3); if (solidAt(m.x, m.y)) { m.x = m.hfrom.x; m.y = m.hfrom.y; } }
      return;
    }
    if (m.cd <= 0) { const d = Math.min(m.dp, 30), a = m.ap; m.tx = m.x + Math.cos(a) * d; m.ty = m.y + Math.sin(a) * d; if (blocked(m.tx, m.ty, 5)) { m.cd = .5; return; } windup(m, m.def.wind, 'circle', { x: m.tx, y: m.ty, r: 12 + m.r }); }
  },
  charge(m, dt) {
    if (m.state === 'dash') {
      m.t -= dt; m.hitWall = 0; const s = 210 * dt * (m.enraged ? 1.15 : 1);
      moveEnt(m, Math.cos(m.ca) * s, Math.sin(m.ca) * s, 6); burst(m.x, m.y, 0xc9a26a, 1, 10, 5, .3);
      if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.6, 'fis'); const a = m.ca; P.pull = { x: P.x + Math.cos(a) * 30, y: P.y + Math.sin(a) * 30, t: .2 }; }
      if (m.hitWall) { m.stun = 2.2; m.state = 'chase'; m.cd = 2.5; floatText(m.x, m.y - m.h, 'Atordoado!', '#ffe45c'); G.shake = .2; sfx('break'); }
      else if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; }
      return;
    }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .75; m.hitP = 0; } return; }
    if (m.cd <= 0 && m.dp < 110 && m.dp > 26 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.ca = m.ap; windup(m, .7, 'line', { a: m.ca, len: 158, w: 2 * (m.r + 8) }); return; }
    MELEE(m, dt);
  },
  swarm(m, dt) {
    m.orb = (m.orb || rand(0, 6)) + dt * 2.2;
    if (m.state === 'dive') { m.t -= dt; moveMob(m, m.tx, m.ty, mobSpd(m) * 2.2, dt); if (Math.hypot(P.x - m.x, P.y - m.y) < 10) { hurtPlayer(m, 1, 'fis'); m.state = 'chase'; m.cd = m.def.cd; } else if (m.t <= 0) { m.state = 'chase'; m.cd = .6; } return; }
    const ox = P.x + Math.cos(m.orb) * 30, oy = P.y - 6 + Math.sin(m.orb) * 22; moveMob(m, ox, oy, mobSpd(m), dt);
    if (m.cd <= 0 && m.dp < 50) { m.state = 'dive'; m.t = .5; m.tx = P.x; m.ty = P.y - 4; floatText(m.x, m.y - 14, '!', '#ff6a5a', .8); }
  },
  nest(m, dt) {
    m.spawnT = (m.spawnT || 2) - dt;
    if (m.spawnT <= 0) { m.spawnT = 6; const kids = G.mobs.filter(o => !o.dead && o.parent === m).length; if (kids < 4 && Math.hypot(P.x - m.x, P.y - m.y) < 180) { const v = makeMob('vespa', m.lvl, m.x + rand(-8, 8), m.y - 6, { minion: 1 }); v.parent = m; v.state = 'chase'; v.xp = Math.round(v.xp * .5); burst(m.x, m.y - 10, 0xfeae34, 4, 30, 30); } }
  },
  pack(m, dt) {
    if (m.state === 'howl') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1; for (const o of G.mobs) if (!o.dead && (o.type === 'lobo' || o.type === 'lobo_alfa') && Math.hypot(o.x - m.x, o.y - m.y) < 130) { o.buff = 8; burst(o.x, o.y - 10, 0xfeae34, 5, 20, 30); } floatText(m.x, m.y - m.h, 'Uivo!', '#ffb547'); sfx('howl'); } return; }
    if (m.def.alpha && !m.howled && m.hp < m.maxhp * .8) { m.howled = 1; m.state = 'howl'; m.t = 1.5; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: m.x, y: m.y, r: 40, life: 1.5, color: 0xfeae34, follow: m, owner: m }); return; }
    if (m.state !== 'wind' && m.dp < 60 && !m.def.alpha) { m.circ = (m.circ || rand(0, 6)) + dt * (m.side || 1); if (m.cd > .3) { moveMob(m, P.x + Math.cos(m.circ) * 34, P.y + Math.sin(m.circ) * 26, mobSpd(m), dt); return; } }
    MELEE(m, dt);
  },
  spore(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 110, range: 120, owner: 'm', fx: 'p_plant', tint: 0xe0a0ff, src: m, mult: 1, dtype: 'mag', onEnd: pr => area({ x: pr.x, y: pr.y, r: 22, life: 4, color: 0xd176d0, owner: 'm', slow: 1.2, dmg: m.atk * .25, tick: .6 }) }); } return; }
    if (m.dp < 50) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > m.def.rng) moveMob(m, P.x, P.y, mobSpd(m), dt, m.def.rng - 10);
    else if (m.cd <= 0) windup(m, m.def.wind, 'line', { a: m.ap, len: Math.min(m.dp, 110), w: 8, color: 0xd176d0 });
  },
  spider(m, dt) {
    if (m.state === 'web') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = 1; shoot({ x: m.x, y: m.y - 6, a: m.wa, speed: 150, range: 120, owner: 'm', icon: 'teia', scale: .7, src: m, mult: .4, dtype: 'fis', onHitP: () => { applyP('root', 1.6); floatText(P.x, P.y - 24, 'Preso!', '#e4edf9'); } }); } return; }
    if (!(m.webCd > 0) && m.dp < 110 && m.dp > 30) { m.webCd = 6; m.state = 'web'; m.t = .5; m.wa = m.ap; m.tk = tele('line', { x: m.x, y: m.y, a: m.wa, len: 110, w: 8, life: .5, color: 0xe4edf9, owner: m }); return; }
    m.webCd = (m.webCd || 0) - dt; MELEE(m, dt);
  },
  ambush(m, dt) {
    if (m.state === 'hidden') { if (m.dp < 22 && !P.dead) revealAmbush(m); return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 26) { hurtPlayer(m, 1.2, 'fis'); applyP('root', 1.5); floatText(P.x, P.y - 24, 'Raízes!', '#9be15d'); } burst(m.tx, m.ty, 0x763b36, 12, 60, 30); } return; }
    if (m.dp > 26) moveMob(m, P.x, P.y, mobSpd(m), dt, 20); else if (m.cd <= 0) { m.tx = P.x; m.ty = P.y; windup(m, .8, 'circle', { x: P.x, y: P.y, r: 24, color: 0x9be15d }); }
  },
  thief(m, dt) {
    if (m.state === 'flee') {
      m.t -= dt; moveMob(m, m.tx, m.ty, Math.min(mobSpd(m), P.st.spd * .92), dt); // dá para alcançar
      if (m.t <= 0) { floatText(m.x, m.y - 14, 'Fugiu!', '#ff6a5a'); G.toast(`O guaxinim fugiu com ${m.stolen} de ouro.`); m.stolen = 0; m.dead = true; freeMobGfx(m); if (m.camp) { m.camp.alive = m.camp.alive.filter(o => o !== m); m.camp.queue.push(G.time + 20); } }
      return;
    }
    if (m.dp > 14) { moveMob(m, P.x, P.y, mobSpd(m), dt, 10); return; }
    if (m.cd <= 0 && P.inv <= 0) {
      const g = Math.min(P.gold, Math.round(10 + m.lvl * 4 + P.gold * .03)); P.gold -= g; m.stolen = (m.stolen || 0) + g;
      floatText(P.x, P.y - 24, `-${g} ouro`, '#fee761'); hurtPlayer(m, .6, 'fis', { noDodge: 1 }); sfx('coins');
      m.state = 'flee'; m.t = 10; const a = m.ap + Math.PI + rand(-.6, .6); m.tx = clamp(m.x + Math.cos(a) * 400, 40, G.map.w * 16 - 40); m.ty = clamp(m.y + Math.sin(a) * 400, 40, G.map.h * 16 - 40);
    }
  },
  bat(m, dt) {
    m.orb = (m.orb || rand(0, 6)) + dt * 3;
    if (m.state === 'dive') { m.t -= dt; moveMob(m, m.tx, m.ty, mobSpd(m) * 1.8, dt); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < 10) { m.hitP = 1; hurtPlayer(m, 1, 'fis'); } if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; } return; }
    moveMob(m, P.x + Math.cos(m.orb) * 44, P.y - 10 + Math.sin(m.orb * 1.3) * 30, mobSpd(m), dt);
    if (m.cd <= 0 && m.dp < 60) { m.state = 'dive'; m.t = .45; m.hitP = 0; m.tx = P.x + (P.x - m.x) * .5; m.ty = P.y + (P.y - m.y) * .5; }
  },
  posture(m, dt) {
    if (m.posture <= 0 && m.broken > 0) { m.broken -= dt; if (m.broken <= 0) m.posture = m.postureMax; return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 28) hurtPlayer(m, 1.4, 'fis'); ringFx(m.tx, m.ty, 28, 0xa39a8a); burst(m.tx, m.ty, 0x8b9bb4, 12, 60, 40); G.shake = Math.max(G.shake, .25); sfx('boom'); } return; }
    if (m.dp > 30) moveMob(m, P.x, P.y, mobSpd(m), dt, 24); else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 20; m.ty = m.y + Math.sin(a) * 20; windup(m, m.def.wind, 'circle', { x: m.tx, y: m.ty, r: 28 }); }
    if (m.posture < m.postureMax && m.lastHit > 4) m.posture = Math.min(m.postureMax, m.posture + m.postureMax * .2 * dt);
  },
  reflect(m, dt) {
    m.shineT = (m.shineT === undefined ? rand(2, 6) : m.shineT) - dt;
    if (m.shineT <= 0) { m.shine = 2; m.shineT = 7; floatText(m.x, m.y - 16, 'Brilhando', '#e4edf9', .8); }
    if (m.shine > 0) m.shine -= dt;
    AI.hopper(m, dt);
  },
  burrow(m, dt) {
    const dc = m.def.digCol || 0x8a6a40, et = m.def.emergeT || .7;
    if (m.state === 'under') { m.t -= dt; moveMob(m, P.x, P.y, mobSpd(m) * 1.3, dt); if (Math.random() < dt * 12) burst(m.x, m.y, dc, 1, 20, 15, .4); if (m.t <= 0) { m.state = 'emerge'; m.tx = P.x; m.ty = P.y; m.tk = tele('circle', { x: m.tx, y: m.ty, r: 22, life: et, color: 0xc9a26a, owner: m }); m.t = et; } return; }
    if (m.state === 'emerge') { m.t -= dt; if (m.t <= 0) { m.x = m.tx; m.y = m.ty; m.untargetable = 0; m.sprite.setVisible(true); m.shadow.setVisible(true); if (Math.hypot(P.x - m.x, P.y - m.y) < 24) hurtPlayer(m, 1.5, 'fis'); burst(m.x, m.y, dc, 16, 70, 60); m.state = 'chase'; m.cd = 1.2; m.digT = 4; } return; }
    m.digT = (m.digT === undefined ? 2 : m.digT) - dt;
    if (m.digT <= 0 && m.state === 'chase') { m.state = 'under'; m.t = rand(1.8, 2.6); m.untargetable = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); return; }
    MELEE(m, dt);
  },
  pull(m, dt) {
    if (m.state === 'tongue') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (inLine(m.x, m.y, m.wa, 100, 12) && P.inv <= 0) { hurtPlayer(m, .8, 'fis'); P.pull = { x: m.x + Math.cos(m.wa) * 14, y: m.y + Math.sin(m.wa) * 14, t: .35 }; applyP('root', .6); floatText(P.x, P.y - 24, 'Puxado!', '#ff706d'); } } return; }
    if (m.cd <= 0 && m.dp < 95 && m.dp > 28) { m.state = 'tongue'; m.t = .6; m.wa = m.ap; m.tk = tele('line', { x: m.x, y: m.y, a: m.wa, len: 100, w: 12, life: .6, color: 0xff706d, owner: m }); return; }
    MELEE(m, dt);
  },
  healer(m, dt) {
    if (m.state === 'heal') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1.5; if (m.ht && !m.ht.dead) { m.ht.hp = Math.min(m.ht.maxhp, m.ht.hp + m.ht.maxhp * .3); floatText(m.ht.x, m.ht.y - m.ht.h, '+cura', '#7bd389'); burst(m.ht.x, m.ht.y - 8, 0x7bd389, 8, 30, 40); } } return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: m.type === 'bruxa_mae' && m.wa !== undefined ? m.wa : Math.atan2(P.y - m.y, P.x - m.x) /* Bruxa-Mãe, que não recua mais: o tiro sai na linha avisada, senão colada não dava para desviar (auditoria 11/12/2026, B2) */, speed: 130, range: 140, owner: 'm', fx: 'p_energy', tint: 0x9be15d, scale: .7, src: m, mult: 1, dtype: 'mag', glow: 1, onHitP: () => applyP('slow', 2) }); } return; }
    m.healCd = (m.healCd || 3) - dt;
    if (m.healCd <= 0) { const t = G.mobs.filter(o => !o.dead && o !== m && Math.hypot(o.x - m.x, o.y - m.y) < 110 && o.hp < o.maxhp * .8).sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp)[0]; if (t) { m.healCd = 7; m.ht = t; m.state = 'heal'; m.t = 1.3; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: t.x, y: t.y, r: 18, life: 1.3, color: 0x7bd389, follow: t, owner: m }); return; } }
    if (m.dp < 70 && m.type !== 'bruxa_mae') moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt); /* Bruxa-Mãe não recua mais quando o herói chega perto: o Guerreiro não vencia em 4 min (2º passo do item 4, ajuste 11/12/2026); continua se teletransportando */
    else if (m.dp > 110) moveMob(m, P.x, P.y, mobSpd(m), dt, 100);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, m.def.wind, 'line', { a: m.ap, len: 120, w: 8, color: 0x9b4ca3 }); }
  },
  submerge(m, dt) {
    if (m.state === 'sub') { m.t -= dt; moveMob(m, P.x, P.y, mobSpd(m) * 1.2, dt, 30); if (Math.random() < dt * 10) burst(m.x, m.y, 0x9fe2ff, 1, 15, 10, .4); if (m.t <= 0 || m.dp < 34) { m.untargetable = 0; m.sprite.setVisible(true); m.ca = m.ap; m.state = 'wind'; m.t = .45; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 60, w: 2 * (m.r + 8), life: .45, owner: m }); m.lungeNext = 1; } return; }
    if (m.state === 'wind' && m.lungeNext) { m.t -= dt; if (m.t <= 0) { m.lungeNext = 0; m.state = 'dash'; m.t = .25; m.hitP = 0; } return; }
    if (m.state === 'dash') { m.t -= dt; moveEnt(m, Math.cos(m.ca) * 220 * dt, Math.sin(m.ca) * 220 * dt, 6); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.7, 'fis'); } if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; m.subT = 5; } return; }
    m.subT = (m.subT === undefined ? 1.5 : m.subT) - dt;
    if (m.subT <= 0 && m.dp > 40 && m.state === 'chase') { m.state = 'sub'; m.t = 2.2; m.untargetable = 1; m.sprite.setVisible(false); return; }
    MELEE(m, dt);
  },
  wisp(m, dt) {
    m.tpT = (m.tpT === undefined ? 2 : m.tpT) - dt;
    if (m.tpT <= 0) { m.tpT = rand(2.5, 3.5); burst(m.x, m.y - 6, 0x75e3ff, 8, 30, 30); for (let k = 0; k < 8; k++) { const a = rand(0, 6.28), d = rand(50, 80), x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d; if (!solidAt(x, y)) { m.x = x; m.y = y; break; } } burst(m.x, m.y - 6, 0x75e3ff, 8, 30, 30); m.cd = Math.min(m.cd, .5); }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 8, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 140, range: 140, owner: 'm', fx: 'p_icespike', src: m, mult: 1, dtype: 'mag', glow: 1 }); } return; }
    if (m.cd <= 0 && m.dp < 130) windup(m, m.def.wind, 'line', { a: m.ap, len: m.dp, w: 6, color: 0x75e3ff });
  },
  shield(m, dt) {
    if (m.guardBroken > 0) m.guardBroken -= dt;
    const want = m.ap, da = Math.atan2(Math.sin(want - m.face), Math.cos(want - m.face)); m.face += clamp(da, -1.6 * dt, 1.6 * dt);
    MELEE(m, dt);
  },
  archer(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 8, a: m.wa, speed: 200, range: 160, owner: 'm', fx: 'p_arrow', tint: 0xd0d0d0, src: m, mult: 1, dtype: 'fis' }); sfx('bow', .5); } return; }
    if (m.dp < 60) moveMob(m, m.x - Math.cos(m.ap) * 50, m.y - Math.sin(m.ap) * 50, mobSpd(m), dt);
    else if (!los(m.x, m.y - 6, P.x, P.y - 6)) navMob(m, mobSpd(m), dt, 40); // sem linha de visão (atrás de coluna ou parede): vem pelo caminho a pé em vez de ficar preso na parede
    else if (m.dp > 125) moveMob(m, P.x, P.y, mobSpd(m), dt, 110);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .55, 'line', { a: m.wa, len: 150, w: 6 }); }
  },
  phase(m, dt) {
    m.phT = (m.phT === undefined ? rand(1, 3) : m.phT) - dt;
    if (m.phT <= 0) { m.intangible = !m.intangible; m.phT = m.intangible ? 2.5 : 3.2; }
    m.sprite.setAlpha(m.intangible ? .35 : .9);
    MELEE(m, dt);
  },
  /* ---------- comportamentos novos (ajuste 10/12/2026, item 10) ---------- */
  fan(m, dt) { // Leque: mantém distância e atira 1 a 5 projéteis abertos (Cobra, Cuspidor, Dragãozinho)
    const n = m.def.fan || 1, Fx = m.def.fanFx || {};
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (m.enraged ? .75 : 1); for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 8, a: m.wa + (i - (n - 1) / 2) * .26, speed: 150, range: m.def.rng + 40, owner: 'm', fx: Fx.fx || 'p_energy', tint: Fx.tint, scale: Fx.scale || .7, glow: Fx.glow, src: m, mult: n > 1 ? .7 : 1, dtype: m.def.dmg || 'fis' }); sfx(Fx.fx === 'p_fire' ? 'fire' : 'cast', .45); } return; }
    if (m.dp < 55) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (!los(m.x, m.y - 6, P.x, P.y - 6)) navMob(m, mobSpd(m), dt, 40); // sem linha de visão: vem pelo caminho a pé
    else if (m.dp > m.def.rng) moveMob(m, P.x, P.y, mobSpd(m), dt, m.def.rng - 10);
    else if (m.cd <= 0) {
      m.wa = m.ap; const len = Math.min(m.dp + 20, m.def.rng + 30), col = Fx.col || 0xe84537;
      if (n > 1) windup(m, m.def.wind, 'cone', { a: m.wa, arc: (n - 1) / 2 * .26 + .08, r: len, color: col }); else windup(m, m.def.wind, 'line', { a: m.wa, len, w: 8, color: col });
    }
  },
  kamikaze(m, dt) { // Caveira Errante: voa até o herói, acende (aviso de 1 s; 0,8 s no Pesadelo) e explode; derrubá-la antes cancela
    if (m.state === 'fuse') { m.t -= dt; return; }
    if (m.dp > 22) { moveMob(m, P.x, P.y, mobSpd(m), dt, 16); return; }
    const life = m.diff === 'pesadelo' ? .8 : 1, x = m.x, y = m.y; m.state = 'fuse'; m.t = life; m.windLife = life;
    m.tk = tele('circle', { x, y, r: 32, life, color: 0xb070ff, owner: m, done: () => {
      if (Math.hypot(P.x - x, P.y - y) < 32 + PR && P.inv <= 0) hurtPlayer(m, 2, m.def.dmg || 'mag');
      fxPlay('explo', x, y - 8, { scale: 1.3 }); ringFx(x, y, 32, 0xb070ff); G.shake = Math.max(G.shake, .2); sfx('boom', .6); vanishMob(m);
    } });
    floatText(m.x, m.y - m.h - 4, '!', '#ff6a5a', .9); sfx('zap', .4);
  },
  breath(m, dt) { // Lagarto de Magma: para, prepara 1 s e sopra fogo em cone por 1,5 s; o chão fica queimando 3 s
    if (m.state !== 'wind') m.breathW = 0;
    if (m.state === 'wind' && m.breathW) { m.t -= dt; if (m.t <= 0) { m.breathW = 0; m.state = 'blow'; m.t = 1.5; m.tickT = 0; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .5, r: 70, life: 1.5, color: 0xffb050, owner: m }); sfx('fire', .5); } return; }
    if (m.state === 'blow') {
      m.t -= dt; m.tickT -= dt;
      if (Math.random() < dt * 30) { const a = m.wa + rand(-.45, .45), d = rand(10, 66); burst(m.x + Math.cos(a) * d, m.y - 4 + Math.sin(a) * d, Math.random() < .5 ? 0xff7a3a : 0xffd25a, 1, 20, 20, .35, 2); }
      if (m.tickT <= 0) { m.tickT = .3; if (inCone(m.x, m.y - 2, m.wa, .5, 70) && P.inv <= 0) hurtPlayer(m, .45, 'mag', { noFlinch: 1 }); }
      if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; m.tk = null; for (let k = 1; k <= 2; k++) area({ x: m.x + Math.cos(m.wa) * 26 * k, y: m.y + Math.sin(m.wa) * 26 * k, r: 20, life: 3, color: 0xff7a3a, owner: 'm', dmg: m.atk * .2, burn: m.atk * .1, tick: .5 }); }
      return;
    }
    if (m.state !== 'wind' && m.cd <= 0 && m.dp < 64 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.wa = m.ap; windup(m, 1, 'cone', { a: m.wa, arc: .5, r: 70, color: 0xff7a3a, x: m.x, y: m.y - 2 }); m.breathW = 1; return; }
    MELEE(m, dt);
  },
  flame(m, dt) { // Chama Viva: corpo a corpo que queima e deixa rastro de fogo enquanto anda
    MELEE(m, dt);
    if (m.moving && G.areas.length < 30) { m.trailT = (m.trailT || 0) - dt; if (m.trailT <= 0) { m.trailT = .7; area({ x: m.x, y: m.y, r: 8, life: 2.2, color: 0xff7a3a, owner: 'm', burn: m.atk * .08, tick: .5 }); } }
  },
  totem(m, dt) { // Olho Flamejante: fica atrás, dá escudo de 25% da vida aos aliados na aura a cada 6 s e atira bolas de fogo
    m.shT = (m.shT === undefined ? 1 : m.shT) - dt;
    if (m.shT <= 0) { m.shT = 6; let n = 0; for (const o of G.mobs) if (!o.dead && o !== m && !o.def.boss && Math.hypot(o.x - m.x, o.y - m.y) < 90) { o.shieldHp = Math.max(o.shieldHp || 0, Math.round(o.maxhp * .25)); o.shieldT = 6; n++; } if (n) { ringFx(m.x, m.y, 90, 0xffb050, .5); floatText(m.x, m.y - m.h - 6, 'Escudo!', '#ffd98a', .8); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: m.wa, speed: 140, range: 170, owner: 'm', fx: 'p_fire', scale: .7, glow: 1, src: m, mult: 1, dtype: 'mag' }); sfx('fire', .4); } return; }
    if (m.dp < 100) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 150) moveMob(m, P.x, P.y, mobSpd(m), dt, 140);
    else if (m.cd <= 0 && los(m.x, m.y - 6, P.x, P.y - 6)) { m.wa = m.ap; windup(m, m.def.wind, 'line', { a: m.wa, len: Math.min(m.dp + 20, 170), w: 8, color: 0xff7a3a }); }
  },
  rex_mini(m, dt) { // Rex das Dunas: investidas e um rugido em cone que atordoa 1 s
    if (m.state === 'roar') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = 1; if (inCone(m.x, m.y - 2, m.wa, .7, 90) && P.inv <= 0) { hurtPlayer(m, .8, 'fis'); applyP('stun', 1); floatText(P.x, P.y - 26, 'Atordoado!', '#ffe45c'); } fxPlay('boost', m.x, m.y - 14, { scale: 1.5, tint: 0xffd27a }); G.shake = .3; sfx('roar'); } return; }
    if (m.roarAt === undefined) m.roarAt = G.time + 3; // relógio do jogo: o atordoamento da investida na parede não segura o rugido
    if (G.time >= m.roarAt && m.state === 'chase' && m.dp < 90) { m.roarAt = G.time + 9; m.state = 'roar'; m.wa = m.ap; const life = DIFFS[m.diff || P.diff].wind || 1; m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .7, r: 90, life, color: 0xffd27a, owner: m }); return; }
    AI.charge(m, dt);
  },
  dragon_mini(m, dt) { // Dragão Jovem: leque de 5 bolas de fogo e mergulho em linha que queima
    if (m.state === 'diveW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .45; m.hitP = 0; } return; }
    if (m.state === 'dash') { m.t -= dt; moveEnt(m, Math.cos(m.ca) * 260 * dt, Math.sin(m.ca) * 260 * dt, 6, 1); if (Math.random() < dt * 30) burst(m.x, m.y - 6, 0xff7a3a, 1, 20, 10, .4, 2); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.5, 'mag'); } if (m.t <= 0) { m.state = 'chase'; m.cd = 1.2; } return; }
    if (m.diveAt === undefined) m.diveAt = G.time + 4;
    if (G.time >= m.diveAt && m.state === 'chase' && m.dp < 130) { m.diveAt = G.time + 7; m.ca = m.ap; m.state = 'diveW'; const life = .8 * (DIFFS[m.diff || P.diff].wind || 1); m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 117, w: 2 * (m.r + 6), life, color: 0xff7a3a, owner: m }); return; }
    AI.fan(m, dt);
  },
  necro(m, dt) {
    if (m.state === 'raise') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1.5; let n = 0; for (const c of G.corpses) { if (n >= 2 || Math.hypot(c.x - m.x, c.y - m.y) > 120) continue; const s = makeMob(c.type, c.lvl, c.x, c.y, { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); burst(c.x, c.y - 8, 0x9b4ca3, 10, 30, 40); c.t = 0; n++; } if (n) floatText(m.x, m.y - m.h, 'Erguei-vos!', '#d176d0'); } return; }
    m.raiseCd = (m.raiseCd || 3) - dt;
    if (m.raiseCd <= 0 && G.corpses.some(c => Math.hypot(c.x - m.x, c.y - m.y) < 120)) { m.raiseCd = 8; m.state = 'raise'; m.t = 1.6; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: m.x, y: m.y, r: 30, life: 1.6, color: 0x9b4ca3, follow: m, owner: m }); return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 150, range: 160, owner: 'm', fx: 'p_energy', tint: 0xb070ff, scale: .8, src: m, mult: 1, dtype: 'mag', glow: 1 }); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 120) moveMob(m, P.x, P.y, mobSpd(m), dt, 110);
    else if (m.cd <= 0) windup(m, m.def.wind, 'line', { a: m.ap, len: 130, w: 8, color: 0x9b4ca3 });
  }
};
/* ---------- chefes ---------- */
/* troca o desenho do chefe por outra folha (Bruxa-Mãe a pé, Lich em forma espectral) sem recriar o monstro */
function bossMorph(m, key, sscale) {
  const s = m.sprite, a = NAJ.actors[key]; if (!s || !s.active || !a) return;
  s.bpose = null; s.stop(); s.setTexture(key, 0); s.akey = key; s.akind = a.kind; s.amode = ''; s.setFlipX(false);
  if (a.kind === 'boss') s.play(key + '_i'); m.akey = key; m.sscale = sscale; s.setScale(sscale);
}
/* poeira nos passos dos chefes grandes */
function bossDust(m, dt) { if (!m.moving) return; m.dustT = (m.dustT || 0) - dt; if (m.dustT <= 0) { m.dustT = .28; burst(m.x + rand(-6, 6) * m.scale * .5, m.y, 0xa39a8a, 3, 16, 8, .45, 1); } }
function bossPhase(m) { const f = m.hp / m.maxhp; const ph = f < .34 ? 2 : f < .67 ? 1 : 0; if (ph > m.phase) { m.phase = ph; m.onPhase && m.onPhase(ph); floatText(m.x, m.y - m.h - 10, 'Fase ' + (ph + 1), '#feae34', 1.3); G.shake = .4; } return ph; }
function rainCircles(n, r, col, life, dmgMult, fx, spread = 70) { for (let i = 0; i < n; i++) { const x = P.x + rand(-spread, spread), y = P.y + rand(-spread * .7, spread * .7); tele('circle', { x, y, r, life: life + rand(0, .3), color: col, done: () => { if (Math.hypot(P.x - x, P.y - y) < r + PR) { hurtPlayer(G.boss, dmgMult, G.boss ? G.boss.def.dmg || 'fis' : 'fis'); fx && fx(); } burst(x, y, col, 6, 40, 30); } }); } }
Object.assign(AI, {
  boss_gosma(m, dt) {
    const ph = bossPhase(m);
    if (!m.onPhase) m.onPhase = () => { for (let i = 0; i < 4; i++) { const s = makeMob('gosma', 5, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1 }); s.state = 'chase'; } };
    m.rainT = (m.rainT === undefined ? 6 : m.rainT) - dt;
    if (m.rainT <= 0 && m.state === 'chase') { m.rainT = ph === 2 ? 6 : 9; rainCircles(5 + ph * 2, 14, 0x69ffd4, 1.1, .9, () => applyP('slow', 2)); sfx('splash'); }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'hop'; m.t = .5; m.hfrom = { x: m.x, y: m.y }; bossPose(m.sprite, 'jump', 500); } return; }
    if (m.state === 'hop') { m.t -= dt; const f = 1 - m.t / .5; m.x = lerp(m.hfrom.x, m.tx, f); m.y = lerp(m.hfrom.y, m.ty, f); m.zoff = Math.sin(f * Math.PI) * 30; if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = ph === 2 ? 1 : 1.6; if (m.tk) { m.tk.cancel = 1; m.tk = null; } if (Math.hypot(P.x - m.x, P.y - m.y) < 40) hurtPlayer(m, 1.5, 'fis'); ringFx(m.x, m.y, 40, 0x69ffd4); G.shake = .35; burst(m.x, m.y, 0x69ffd4, 16, 80, 40); sfx('boom'); } return; }
    if (m.cd <= 0) { m.tx = P.x; m.ty = P.y; const T = windup(m, ph === 2 ? .7 : .95, 'circle', { x: m.tx, y: m.ty, r: 40 }); T.life += .5; T.tick = T => { if (m.state === 'hop' && T.life - T.t < .05) T.life = T.t + .05; }; } // o círculo fica até o pouso; antes sumia no começo do pulo, 0,5 s antes do impacto (decisão P3, 11/12/2026)
    else moveMob(m, P.x, P.y, mobSpd(m) * .6, dt, 30);
  },
  boss_aranha(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    m.sumT = (m.sumT === undefined ? 8 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = ph ? 11 : 15; for (let i = 0; i < 2 + ph; i++) { const s = makeMob('aranha', 10, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1, scale: .75 }); s.state = 'chase'; } floatText(m.x, m.y - m.h, 'Filhotes!', '#d176d0'); }
    m.poolT = (m.poolT === undefined ? 5 : m.poolT) - dt;
    if (m.poolT <= 0) { m.poolT = 7; rainCircles(3 + ph, 20, 0x9be15d, 1, .5, null, 60); for (let i = 0; i < 2; i++) { const x = P.x + rand(-40, 40), y = P.y + rand(-30, 30); tele('circle', { x, y, r: 22, life: .8, color: 0x9be15d, owner: m, done: () => area({ x, y, r: 22, life: 6, color: 0x9be15d, owner: 'm', poison: m.atk * .15, dmg: m.atk * .15 }) }); } } // poças de veneno com aviso de 0,8 s; antes surgiam embaixo do herói sem aviso e eram 68% a 95% do dano que o Mago recebia (decisão P1, 11/12/2026)
    if (m.state === 'web') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; const n = ph ? 5 : 3; for (let i = 0; i < n; i++) { const a = m.wa + (i - (n - 1) / 2) * .28; shoot({ x: m.x, y: m.y - 10, a, speed: 160, range: 170, owner: 'm', icon: 'teia', scale: .8, src: m, mult: .6, dtype: 'fis', onHitP: () => { applyP('root', 1.5); } }); } } return; }
    if (m.cd <= 0 && m.dp > 30) { m.state = 'web'; m.t = .6; m.wa = m.ap; m.tk = tele('cone', { x: m.x, y: m.y, a: m.wa, arc: ph ? .7 : .45, r: 150, life: .6, color: 0xe4edf9, owner: m }); return; }
    MELEE(m, dt, 34);
  },
  boss_golem(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    if (m.posture <= 0 && m.broken > 0) { m.broken -= dt; if (m.broken <= 0) m.posture = m.postureMax; return; }
    m.rockT = (m.rockT === undefined ? 5 : m.rockT) - dt;
    if (m.rockT <= 0) { m.rockT = ph ? 5 : 8; rainCircles(6 + ph * 3, 16, 0xa39a8a, 1.2, 1.2, null, 90); floatText(m.x, m.y - m.h, 'Desabamento!', '#c0cbdc'); }
    if (ph >= 1) { m.waveT = (m.waveT === undefined ? 4 : m.waveT) - dt; if (m.waveT <= 0) { m.waveT = ph === 2 ? 6 : 9; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 180, w: 8, life: 2.2, color: 0xfeae34, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 7 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.3, 'fis'); } } }); sfx('boom'); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 42) hurtPlayer(m, 1.6, 'fis'); ringFx(m.tx, m.ty, 42, 0xa39a8a); G.shake = .4; burst(m.tx, m.ty, 0x8b9bb4, 18, 80, 60); sfx('boom'); } return; }
    if (m.dp > 40) moveMob(m, P.x, P.y, mobSpd(m), dt, 34); else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 26; m.ty = m.y + Math.sin(a) * 26; windup(m, .9, 'circle', { x: m.tx, y: m.ty, r: 42 }); }
    if (m.posture < m.postureMax && m.lastHit > 5) m.posture = Math.min(m.postureMax, m.posture + 30 * dt);
  },
  boss_bruxa(m, dt) {
    const ph = bossPhase(m), A = G.map.arena;
    if (!m.onReset) m.onReset = () => { if (m.dismount) { m.dismount = 0; bossMorph(m, 'giantfrog', m.sscale0); } };
    if (!m.dismount && !m.rider && G.scene) { m.rider = actor(G.scene, 'shaman', m.x, m.y); m.rider.setScale(1); }
    if (m.rider && m.hp < m.maxhp * .5) { // o sapo cai
      const s = m.sprite, f = G.scene.add.sprite(s.x, s.y, 'giantfrog', 0).setOrigin(.5, 1).setScale(m.sscale).setDepth(m.y - 1).setFlipX(s.flipX).setTint(0x8a8a8a);
      G.scene.tweens.add({ targets: f, alpha: 0, y: f.y + 4, duration: 1100, onComplete: () => f.destroy() });
      fxPlay('smoke', m.x, m.y - 14, { scale: 2, depth: m.y + 1 }); burst(m.x, m.y - 8, 0x7bd389, 18, 70, 50);
      m.rider.destroy(); m.rider = null; m.dismount = 1; bossMorph(m, 'shaman', 2); m.tpT = 1.2;
      floatText(m.x, m.y - 34, 'O sapo caiu! A bruxa luta a pé.', '#7bd389', 1.3); sfx('roar'); G.shake = .3;
    }
    m.tpT = (m.tpT === undefined ? 5 : m.tpT) - dt;
    if (m.tpT <= 0) { m.tpT = (ph === 2 ? 4 : 6) * (m.dismount ? .75 : 1); burst(m.x, m.y - 10, 0x9b4ca3, 14, 50, 40); const a = rand(0, 6.28); m.x = A.x * 16 + 8 + Math.cos(a) * 80; m.y = A.y * 16 + 8 + Math.sin(a) * 60; burst(m.x, m.y - 10, 0x9b4ca3, 14, 50, 40); sfx('zap'); }
    m.sumT = (m.sumT === undefined ? 6 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = 14; for (let i = 0; i < 2 + (ph === 2 ? 1 : 0); i++) { const s = makeMob('sapo', 18, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1 }); s.state = 'chase'; } floatText(m.x, m.y - m.h, 'Venham, meus filhos!', '#7bd389'); }
    m.rainT = (m.rainT === undefined ? 3 : m.rainT) - dt;
    if (m.rainT <= 0) { m.rainT = ph ? 5 : 7; for (let i = 0; i < 3 + ph * 2; i++) { const x = P.x + rand(-70, 70), y = P.y + rand(-50, 50); tele('circle', { x, y, r: 20, life: 1.2, color: 0x9be15d, done: () => area({ x, y, r: 20, life: 5, color: 0x9be15d, owner: 'm', poison: m.atk * .12, dmg: m.atk * .2 }) }); } }
    if (m.selfHealCd === undefined) m.selfHealCd = 10; m.selfHealCd -= dt; /* recarga própria: antes dividia m.healCd com AI.healer, que descontava de novo no mesmo quadro (curava a cada ~6 s em vez de 12; ajuste 11/12/2026, item 4) */
    if (m.selfHealCd <= 0 && G.mobs.some(o => !o.dead && o.type === 'sapo')) { m.selfHealCd = 12; m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .04); floatText(m.x, m.y - m.h, '+cura', '#7bd389'); }
    AI.healer(m, dt);
  },
  boss_lich(m, dt) {
    const ph = bossPhase(m);
    if (!m.onReset) m.onReset = () => { if (m.spirit) { m.spirit = 0; m.crownOff = 0; bossMorph(m, 'sorcerer', m.sscale0); } };
    if (ph === 2 && !m.spirit && NAJ.actors.b_spirit) { m.spirit = 1; fxPlay('smoke', m.x, m.y - 14, { scale: 2, depth: m.y + 1 }); burst(m.x, m.y - 14, 0xb070ff, 22, 80, 60); bossMorph(m, 'b_spirit', 1); m.crownOff = 44; floatText(m.x, m.y - 50, 'Forma espectral!', '#d176d0', 1.3); sfx('roar'); G.shake = .35; }
    if (!m.onPhase) m.onPhase = p => { if (p === 1 && !m.phylDone) { m.invuln = 1; m.phyl = []; for (let k = 0; k < 2; k++) { const a = k * Math.PI + .6, x = m.home.x + Math.cos(a) * 80, y = m.home.y + Math.sin(a) * 50; const f = makeMob('ninho', 22, x, y, { minion: 1 }); f.def = Object.assign({}, MOBS.ninho, { name: 'Filactério', spr: 'filacterio', ai: 'static_x', drops: [] }); f.sprite.setFrame(fr('filacterio')); f.sscale = 1.6; f.maxhp = f.hp = Math.round(500 * DIFFS[P.diff].hp); f.phylOf = m; m.phyl.push(f); } G.toast('O Lich está protegido! Destrua os dois filactérios.'); } };
    m.sumT = (m.sumT === undefined ? 7 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = ph ? 12 : 16; for (let i = 0; i < 3; i++) { const s = makeMob(pick(['esq_escudo', 'esq_arco']), 22, m.x + rand(-50, 50), m.y + rand(-30, 30), { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); } floatText(m.x, m.y - m.h, 'Levantem-se!', '#d176d0'); }
    if (ph === 2) { m.ringT = (m.ringT === undefined ? 3 : m.ringT) - dt; if (m.ringT <= 0) { m.ringT = 6; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 200, w: 10, life: 2.4, color: 0x9b4ca3, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 8 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.4, 'mag'); applyP('silence', 2); } } }); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (ph ? .75 : 1); const n = ph ? 5 : 3; for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 14, a: m.wa + (i - (n - 1) / 2) * .22, speed: 150, range: 200, owner: 'm', fx: 'p_energy', tint: 0xb070ff, scale: .9, src: m, mult: .8, dtype: 'mag', glow: 1 }); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 140) moveMob(m, P.x, P.y, mobSpd(m), dt, 120);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .7, 'cone', { a: m.wa, arc: .5, r: 160, color: 0x9b4ca3 }); }
  },
  /* ---------- chefes novos (ajuste 10/12/2026, item 11) ---------- */
  boss_ciclope(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { endBeam(m); m.beamT = undefined; m.serpT = undefined; m.whirlT = undefined; };
    if (m.beam) { updateBeam(m, dt); return; }
    m.beamT = (m.beamT === undefined ? 4 : m.beamT) - dt; // raio do olho (duplo na fase 3)
    if (m.beamT <= 0 && m.state === 'chase') { m.beamT = ph === 2 ? 9 : 11; startBeam(m, ph === 2); return; }
    if (ph >= 1) { m.serpT = (m.serpT === undefined ? 1 : m.serpT) - dt; if (m.serpT <= 0) { m.serpT = 20; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'serpente').length; if (alive < 3) { summonAround(m, 'serpente', 3 - alive, 26, 50); let si = 0; for (const o of G.mobs) if (!o.dead && o.minion && o.type === 'serpente' && o.digT === undefined) o.digT = 2 + 1.6 * si++; /* uma de cada vez: antes as 3 emergiam juntas sob o herói */ floatText(m.x, m.y - m.h, 'Serpentes!', '#e8c890'); sfx('roar'); } } }
    if (ph === 2) { m.whirlT = (m.whirlT === undefined ? 2 : m.whirlT) - dt; if (m.whirlT <= 0) { m.whirlT = 9; spawnWhirls(m, 3); } }
    if (m.state === 'wind') { // pisão: área no chão e depois uma onda em anel
      m.t -= dt;
      if (m.t <= 0) {
        m.state = 'chase'; m.cd = m.def.cd * (ph ? .8 : 1); const x = m.tx, y = m.ty;
        if (Math.hypot(P.x - x, P.y - y) < 46 + PR && P.inv <= 0) { hurtPlayer(m, 1.5, 'fis'); const a = Math.atan2(P.y - y, P.x - x); P.pull = { x: P.x + Math.cos(a) * 34, y: P.y + Math.sin(a) * 34, t: .2 }; }
        let hit = 0; tele('ring', { x, y, r0: 46, r1: 130, w: 6, life: .9, color: 0xe8c890, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 6 && P.inv <= 0) { hit = 1; hurtPlayer(m, .7, 'fis'); } } });
        ringFx(x, y, 46, 0xe8c890); burst(x, y, 0xe8c890, 18, 80, 40); G.shake = .4; sfx('boom');
      }
      return;
    }
    if (m.dp > 44) moveMob(m, P.x, P.y, mobSpd(m), dt, 36);
    else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 18; m.ty = m.y + Math.sin(a) * 18; windup(m, .9, 'circle', { x: m.tx, y: m.ty, r: 46, color: 0xe8c890 }); }
  },
  boss_chamas(m, dt) {
    const ph = bossPhase(m);
    if (!m.onReset) m.onReset = () => { flameMerge(m, null); m.splitT = undefined; m.lavaT = undefined; m.chT = undefined; m.metT = undefined; m.ringT = undefined; for (const A of G.areas) if (A.lavaOf === m) A.life = 0; };
    if (m.split) { updateSplit(m, dt); return; }
    m.metT = (m.metT === undefined ? 3 : m.metT) - dt; // chuva de meteoros
    if (m.metT <= 0 && m.state === 'chase') { m.metT = ph ? 6 : 8; rainCircles(5 + ph * 2, 18, 0xff7a3a, 1.1, 1, null, 80); floatText(m.x, m.y - m.h, 'Meteoros!', '#ff9a4a'); sfx('fire', .6); }
    m.ringT = (m.ringT === undefined ? 6 : m.ringT) - dt; // onda de fogo em anel
    if (m.ringT <= 0 && m.state === 'chase') { m.ringT = ph === 2 ? 7 : 10; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 170, w: 8, life: 2.2, color: 0xff7a3a, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 7 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.2, 'mag'); } } }); sfx('boom', .6); }
    if (ph >= 1) { // fase 2: poças de lava que crescem e 2 Chamas Vivas
      m.lavaT = (m.lavaT === undefined ? 1 : m.lavaT) - dt;
      if (m.lavaT <= 0) { m.lavaT = 12; /* antes 9 s (decisão P2, 11/12/2026) */ for (let i = 0; i < 2; i++) { const x = P.x + rand(-50, 50), y = P.y + rand(-40, 40); tele('circle', { x, y, r: 14, life: 1, color: 0xff5a2a, done: () => { const A = area({ x, y, r: 10, rMax: 34, grow: 5, life: 12, color: 0xff5a2a, owner: 'm', dmg: m.atk * .25, burn: m.atk * .1, tick: .5 }); A.lavaOf = m; } }); } }
      m.chT = (m.chT === undefined ? 2 : m.chT) - dt;
      if (m.chT <= 0) { m.chT = 18; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'chama' && !o.fragOf).length; if (alive < 2) { summonAround(m, 'chama', 2 - alive, 28, 50); floatText(m.x, m.y - m.h, 'Chamas, a mim!', '#ff9a4a'); } }
    }
    if (ph === 2) { m.splitT = (m.splitT === undefined ? 2 : m.splitT) - dt; if (m.splitT <= 0 && m.state === 'chase') { m.splitT = 30; flameSplit(m); return; } } // fase 3: divisão
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (ph ? .8 : 1); const n = 3; /* 3 bolas em todas as fases; nas fases 2 e 3 eram 5 e o Mago caía em 4 de 7 lutas (decisão P2, 11/12/2026) */ for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 20, a: m.wa + (i - (n - 1) / 2) * .24, speed: 150, range: 210, owner: 'm', fx: 'p_fire', scale: .9, glow: 1, src: m, mult: .8, dtype: 'mag' }); sfx('fire', .6); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 140) moveMob(m, P.x, P.y, mobSpd(m), dt, 120);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .7, 'cone', { a: m.wa, arc: .34 /* aviso do cone de 3 bolas */, r: 170, color: 0xff7a3a }); }
  },
  static_x() { }
});
/* raio do olho do Ciclope: aviso que já gira devagar (1,1 s × preparação da dificuldade), depois 1,4 s de raio ativo girando; fase 3 = dois raios opostos */
function startBeam(m, dbl) {
  const warn = 1.1 * (DIFFS[m.diff || P.diff].wind || 1), dir = chance(.5) ? 1 : -1;
  m.state = 'beam'; m.beam = { t: 0, warn, act: 1.4, base: m.ap, rot: (dbl ? .75 : .55) * dir, tickT: 0, tks: [] };
  for (const off of dbl ? [0, Math.PI] : [0]) m.beam.tks.push(tele('line', { x: m.x, y: m.y - 20, a: m.ap + off, len: 190, w: 14, life: warn + 1.4, color: 0xff5a3a, owner: m, off }));
  floatText(m.x, m.y - m.h - 8, 'Olho!', '#ff9a4a', 1); sfx('zap', .6);
}
function updateBeam(m, dt) {
  const B = m.beam; B.t += dt; const a = B.base + B.rot * B.t, on = B.t >= B.warn;
  if (B.tks.some(T => !G.tele.includes(T))) { endBeam(m); return; } // aviso sumiu (cancelado ou chefe resetou)
  for (const T of B.tks) { T.a = a + T.off; T.x = m.x; T.y = m.y - 20; if (on) T.color = 0xffd25a; }
  if (on) {
    B.tickT -= dt; if (B.tickT <= 0) { B.tickT = .25; if (P.inv <= 0 && B.tks.some(T => inLine(m.x, m.y - 20, T.a, 190, 14))) hurtPlayer(m, .45, 'mag', { noFlinch: 1 }); }
    if (Math.random() < dt * 24) for (const T of B.tks) { const d = rand(20, 190); burst(m.x + Math.cos(T.a) * d, m.y - 20 + Math.sin(T.a) * d, 0xffd25a, 1, 15, 10, .3, 2); }
  }
  if (B.t >= B.warn + B.act) endBeam(m);
}
function endBeam(m) { if (!m.beam) return; for (const T of m.beam.tks) T.cancel = 1; m.beam = null; if (m.state === 'beam') { m.state = 'chase'; m.cd = Math.max(m.cd, .8); } }
/* redemoinhos de areia (fase 3 do Ciclope): andam pela arena por 7 s; quem encosta é empurrado e leva dano leve */
function spawnWhirls(m, n, o = {}) { // o: col, txt (Tengu Rubro usa tornados claros)
  const A = G.map.arena; if (!A || !G.scene) return; const cx = A.x * 16 + 8, cy = A.y * 16 + 8, R = (A.r - 1) * 16;
  for (let i = 0; i < n; i++) {
    const g = G.scene.add.graphics().setDepth(3.05e5), w = { x: cx + rand(-90, 90), y: cy + rand(-70, 70), a: rand(0, 6.28), t: 0, hitT: 0 };
    G.fx.push({ g, upd: dt => {
      if (m.dead || m.state === 'return' || m.state === 'idle') return false;
      w.t += dt; w.a += rand(-1.5, 1.5) * dt; const tx = P.x - w.x, ty = P.y - w.y, td = Math.hypot(tx, ty) || 1;
      w.x += (Math.cos(w.a) * 30 + tx / td * 14) * dt; w.y += (Math.sin(w.a) * 22 + ty / td * 10) * dt;
      const dx = w.x - cx, dy = w.y - cy, dd = Math.hypot(dx, dy); if (dd > R) { w.x = cx + dx / dd * R; w.y = cy + dy / dd * R; w.a += Math.PI; }
      g.clear(); for (let k = 0; k < 3; k++) { g.lineStyle(2, o.col || 0xe8c890, .6 - k * .15); g.strokeEllipse(w.x, w.y - 6 - k * 7, 22 - k * 5 + Math.sin(w.t * 12 + k) * 2, 8 - k * 1.5); }
      w.hitT -= dt;
      if (w.hitT <= 0 && !P.dead && P.inv <= 0 && Math.hypot(P.x - w.x, P.y - w.y) < 16 + PR) { w.hitT = 1; hurtPlayer(m, .35, 'fis', { noFlinch: 1 }); const a = Math.atan2(P.y - w.y, P.x - w.x) + .8; P.pull = { x: P.x + Math.cos(a) * 40, y: P.y + Math.sin(a) * 40, t: .3 }; }
      if (Math.random() < dt * 10) burst(w.x + rand(-8, 8), w.y - rand(0, 20), o.col || 0xe8c890, 1, 20, 15, .4, 1);
      return w.t < 7;
    } });
  }
  floatText(m.x, m.y - m.h, o.txt || 'Tempestade de areia!', o.tcol || '#e8c890'); sfx('zap', .5);
}
/* fase 3 do Senhor das Chamas: vira 3 Fragmentos das Chamas (2,5% da vida dele cada). Apagar os 3 em 12 s tira 12% da vida dele e o atordoa 3 s;
   se sobrar algum, ele se recompõe com +20% da vida. Enquanto isso ele fica invisível e imune */
function flameSplit(m) {
  const A = G.map.arena, cx = A ? A.x * 16 + 8 : m.x, cy = A ? A.y * 16 + 8 : m.y;
  m.split = { t: 12, frags: [], sec: 12 }; m.invuln = 1; m.untargetable = 1; m.state = 'split'; if (m.tk) { m.tk.cancel = 1; m.tk = null; }
  fxPlay('explo', m.x, m.y - 16, { scale: 2.5 }); burst(m.x, m.y - 16, 0xff7a3a, 24, 90, 60); G.shake = .4; sfx('boom');
  for (let k = 0; k < 3; k++) {
    const a = k / 3 * Math.PI * 2 + rand(-.3, .3); let x = cx + Math.cos(a) * 70, y = cy + Math.sin(a) * 50; if (blocked(x, y, 5)) { x = cx; y = cy; }
    const f = makeMob('chama', 30, x, y, { minion: 1 });
    f.def = Object.assign({}, f.def, { name: 'Fragmento das Chamas', drops: [] }); f.maxhp = f.hp = Math.max(50, Math.round(m.maxhp / (m.hpx || 1) * .025)); /* sobre a vida sem o fator de 11/12: as 3 chamas em 12 s continuam possíveis */ f.state = 'chase'; f.xp = 0; f.fragOf = m; f.baseTint = 0xffd25a;
    m.split.frags.push(f);
  }
  G.toast('O Senhor das Chamas se dividiu! Apague as 3 chamas em 12 s.', 3000);
}
function updateSplit(m, dt) {
  const S = m.split; S.t -= dt;
  if (S.frags.every(f => f.dead)) { flameMerge(m, true); return; }
  if (S.t <= 0) { flameMerge(m, false); return; }
  if (Math.ceil(S.t) < S.sec) { S.sec = Math.ceil(S.t); if (S.sec <= 5) floatText(P.x, P.y - 34, S.sec + ' s', '#ffd25a', .9); }
}
function flameMerge(m, ok) {
  const S = m.split; if (!S) return; m.split = null; m.invuln = 0; m.untargetable = 0; m.state = 'chase'; m.cd = 1.5; m.lastHit = 0; /* os 12 s dividido e imune não contam como "sem acertá-lo" (antes, ao se recompor, reiniciava com a vida cheia se o herói estivesse fora da arena; 11/12/2026) */
  for (const f of S.frags) if (!f.dead) despawnMob(f);
  if (ok === null) return; // luta reiniciada
  fxPlay('explo', m.x, m.y - 16, { scale: 2 }); burst(m.x, m.y - 16, 0xffd25a, 20, 80, 60);
  if (ok) { const dmg = Math.round(m.maxhp * .12); floatText(m.x, m.y - m.h - 10, 'Apagado! −' + dmg, '#9fe2ff', 1.2); if (m.hp <= dmg) { killMob(m); return; } m.hp -= dmg; m.stun = 3; sfx('break'); }
  else { m.hp = Math.min(m.maxhp, m.hp + Math.round(m.maxhp * .2)); floatText(m.x, m.y - m.h - 10, 'Recomposto! +20%', '#ff6a5a', 1.2); sfx('roar'); G.shake = .4; }
}
/* afixos de elite novos (ajuste 10/12/2026, item 10) */
function affixTick(m, dt) {
  const A = m.affix;
  if (A.protetor) { m.protT = (m.protT === undefined ? 2 : m.protT) - dt; if (m.protT <= 0) { m.protT = 8; for (const o of G.mobs) if (!o.dead && !o.def.boss && Math.hypot(o.x - m.x, o.y - m.y) < 90) { o.shieldHp = Math.max(o.shieldHp || 0, Math.round(o.maxhp * .15)); o.shieldT = 6; } ringFx(m.x, m.y, 90, 0xffd98a, .5); floatText(m.x, m.y - m.h - 6, 'Proteção!', '#ffd98a', .8); } }
  if (A.teleportador && m.state === 'chase' && !m.def.static) { m.tpT2 = (m.tpT2 === undefined ? 3 : m.tpT2) - dt; if (m.tpT2 <= 0 && m.dp < 160) { m.tpT2 = 6; let x = 0, y = 0, livre = false; for (const da of [0, .7, -.7, 1.4, -1.4]) { const a = P.face + Math.PI + da; x = P.x + Math.cos(a) * 26; y = P.y + Math.sin(a) * 20; if (m.def.fly || !blocked(x, y, 5)) { livre = true; break; } } if (!livre) m.tpT2 = 1.5; else { burst(m.x, m.y - 8, 0xd176d0, 10, 40, 30); m.x = x; m.y = y; burst(x, y - 8, 0xd176d0, 10, 40, 30); m.cd = Math.max(m.cd, .6); floatText(x, y - m.h - 6, 'Atrás de você!', '#d176d0', .8); sfx('zap', .4); } } }
  if (A.invocador && !m.summoned && m.hp < m.maxhp * .5 && !['ambush', 'thief', 'nest', 'totem'].includes(m.def.ai)) { m.summoned = 1; summonAround(m, m.type, 2, Math.max(1, m.lvl - 2), 30); floatText(m.x, m.y - m.h - 6, 'Invocação!', '#b9b2ff', .9); }
}
/* gêiseres da Cratera (ajuste 10/12/2026, item 9): perto do herói a cada 4 a 7 s; aviso de 1 s (0,8 s no Pesadelo), depois coluna de fogo:
   12% da vida e queimadura. Nunca a menos de 6 ladrilhos de uma saída, 4 da chegada, 4 da pedra-guia ou dentro da arena (+4) */
function updateHazards(dt) {
  const m = G.map; if (!m || m.biome !== 'vulcao' || m.dg || !P || P.dead || G.mode !== 'play' || !G.scene) return;
  G.geyT = (G.geyT === undefined ? 3 : G.geyT) - dt; if (G.geyT > 0) return; G.geyT = rand(4, 7);
  for (let k = 0; k < 10; k++) {
    const x = P.x + rand(-70, 70), y = P.y + rand(-50, 50), tx = Math.floor(x / 16), ty = Math.floor(y / 16);
    if (!inb(m, tx, ty) || m.solid[ty * m.w + tx]) continue;
    if (m.exits.some(e => Math.hypot(e.x - tx, e.y - ty) < 6 || Math.hypot(e.ix - tx, e.iy - ty) < 4)) continue;
    if (m.waystone && Math.hypot(m.waystone.x - tx, m.waystone.y - ty) < 4) continue;
    if (m.arena && Math.hypot(m.arena.x - tx, m.arena.y - ty) < m.arena.r + 4) continue;
    const life = P.diff === 'pesadelo' ? .8 : 1;
    tele('circle', { x, y, r: 16, life, color: 0xff5a2a, done: () => {
      fxPlay('flam', x, y - 12, { scale: 1.3 }); burst(x, y - 10, 0xff7a3a, 14, 50, 90, .7, 2); sfx('fire', .5);
      if (!P.dead && P.inv <= 0 && Math.hypot(P.x - x, P.y - y) < 16 + PR) { if (hurtPlayer(null, 0, 'mag', { pct: .12 })) applyP('burn', 3, P.st.hp * .01); }
    } });
    return;
  }
}

function updateMob(m, dt) {
  if (m.dead) return;
  m.dp = Math.hypot(P.x - m.x, P.y - m.y); m.ap = Math.atan2(P.y - m.y, P.x - m.x);
  const far = m.dp > 420; m.sprite.setVisible(!far && !(m.untargetable && m.state !== 'hidden'));
  if (far && m.state === 'idle') return;
  m.anim += dt; m.moving = false; m.flash -= dt; m.lastHit += dt; m.cd -= dt; if (m.buff > 0) m.buff -= dt;
  if (m.dots.length && (m.invuln || m.def.hits)) m.dots = []; /* protegido: queimadura e veneno não passam (nem no Guaxinim Dourado, que conta acertos) */
  if (m.dots.length) { m.dotT -= dt; if (m.dotT <= 0) { m.dotT = .5; let tot = 0, col = '#ff9a4a'; for (const d of m.dots) { tot += d.dps * .5; d.t -= .5; col = d.col; } m.dots = m.dots.filter(d => d.t > 0); tot = Math.max(1, Math.round(tot)); m.hp -= tot; floatText(m.x, m.y - m.h * .8, tot, col, .8); if (m.hp <= 0) { killMob(m); return; } } }
  if (m.affix && m.affix.regenerante && m.lastHit > 3) m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .02 * dt);
  /* proteção do Lich: conferida a cada quadro, em qualquer estado (antes só dentro da IA, e o chefe podia ficar "Imune" para sempre) */
  if (m.invuln && !m.split && (!m.phyl || m.phyl.every(f => f.dead))) { // !m.split: na divisão do Senhor das Chamas a proteção é da própria divisão (auditoria 11/12, M2)
    m.invuln = 0; m.phylDone = 1; m.enraged = 1; G.toast(`${m.def.name}: vulnerável!`); G.shake = .5; }
  if (m.def.enrage && !m.enraged && m.hp < m.maxhp * .3) { m.enraged = 1; floatText(m.x, m.y - m.h - 6, 'Fúria!', '#ff6a5a', .9); }
  if (m.kx || m.ky) { moveEnt(m, m.kx * dt, m.ky * dt, Math.min(m.r, 6), m.def.fly); m.kx *= Math.pow(.02, dt); m.ky *= Math.pow(.02, dt); if (Math.abs(m.kx) + Math.abs(m.ky) < 3) m.kx = m.ky = 0; }
  if (m.slow > 0) m.slow -= dt; if (m.tauntT > 0) m.tauntT -= dt; if (m.lsT > 0) m.lsT -= dt; if (m.soaked > 0) m.soaked -= dt; if (m.weakT > 0) m.weakT -= dt; if (m.root > 0) m.root -= dt; if (m.guardBroken > 0 && m.def.ai !== 'shield') m.guardBroken -= dt;
  if (m.shieldT > 0) { m.shieldT -= dt; if (m.shieldT <= 0) m.shieldHp = 0; } if (m.blindT > 0) m.blindT -= dt;
  const disabled = m.stun > 0 || m.freeze > 0;
  if ((disabled || m.root > 0) && m.state === 'wind' && !m.def.static) cancelWind(m); // controle no meio da preparação cancela o golpe
  else if (disabled && ['roar', 'diveW', 'blow', 'fuse', 'beam'].includes(m.state)) cancelWind(m); // rugido, mergulho, sopro, pavio da caveira e raio do olho também
  if (m.affix && !disabled && m.state !== 'idle' && m.state !== 'return' && m.state !== 'hidden' && !P.dead) affixTick(m, dt);
  if (m.stun > 0) m.stun -= dt; if (m.freeze > 0) m.freeze -= dt;
  if (!disabled) {
    const safe = P.dead || G.map.id === 'vila';
    const dh = Math.hypot(m.x - m.home.x, m.y - m.home.y);
    const leash = m.def.boss && m.lastHit > 6 && Math.hypot(P.x - m.home.x, P.y - m.home.y) > 15 * 16; // chefe só reinicia se o herói sair da arena e ficar 6 s sem acertá-lo (antes o arqueiro que recuava atirando fazia o chefe voltar com a vida cheia)
    /* comuns e elites: sem limite de distância e sem cura (ajuste 6/12/2026, item 6). Se o herói fugir para além de 20 tiles, o monstro para onde está, com a vida que tem, e passa a vagar ali.
       Mini-chefe nunca desiste da perseguição (decisão do dono, 6/12/2026) */
    if (!m.def.boss && !m.def.mini && !m.encId && m.state === 'chase' && !safe && m.dp > 20 * 16) { /* monstro de encontro não desiste (senão a escolta travava esperando por ele) */ m.state = 'idle'; m.channel = 0; m.home = { x: m.x, y: m.y }; m.wp = null; m.wt = rand(2, 5); }
    if (m.state === 'idle') {
      m.wt -= dt; if (m.wt <= 0) { m.wp = { x: m.home.x + rand(-30, 30), y: m.home.y + rand(-24, 24) }; m.wt = rand(2, 5); }
      if (m.wp && !m.def.static && moveMob(m, m.wp.x, m.wp.y, mobSpd(m) * .35, dt, 2)) m.wp = null;
      if (!safe && m.dp < m.def.aggro * (m.elite ? 1.3 : 1) && (m.def.boss || m.dp < 40 || los(m.x, m.y - 4, P.x, P.y - 4))) aggroMob(m);
    } else if (m.state === 'return') {
      m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .4 * dt); m.dots = [];
      /* preso na volta (parede ou decoração no caminho) por 3 s: vai direto para casa */
      if (!(dh < (m.retBest || 1e9) - 2)) m.retT = (m.retT || 0) + dt; else { m.retBest = dh; m.retT = 0; }
      if (m.retT > 3) { m.x = m.home.x; m.y = m.home.y; }
      if (m.retT > 3 || moveMob(m, m.home.x, m.home.y, mobSpd(m) * 1.4, dt, 3) || m.def.fly && dh < 4) { m.state = 'idle'; m.hp = m.maxhp; m.posture = m.postureMax; m.retT = 0; m.retBest = 0; if (m.def.boss) resetBossFight(m); }
    } else if (m.state !== 'hidden' && (safe || (leash && m.state === 'chase'))) { m.state = 'return'; m.channel = 0; }
    else if (m.tauntT > 0 && m.state === 'chase' && !(m.root > 0) && m.def.rng <= 40 && m.dp > 22 + m.r) moveMob(m, P.x, P.y, mobSpd(m) * 1.15, dt, 18 + m.r); /* provocado pelo Grito: o de corpo a corpo vem até o Guerreiro. Atirador continua atirando e enraizado não anda (auditoria 11/12/2026, M2 e M3) */
    else if ((G.decoy && sxLure(m, dt)) || (m.encGo && encLure(m, dt))) { /* miragem do conjunto Dunas; monstros de encontro atacam o cavalo de carga, o totem ou o menino */ }
    else if (!(m.root > 0) || m.def.static) (AI[m.def.ai] || AI.melee)(m, dt);
    if (m.def.boss && G.map.arena && m.state !== 'return') { const R = (G.map.arena.r + .5) * 16, ax = m.x - m.home.x, ay = m.y - m.home.y, ad = Math.hypot(ax, ay); if (ad > R) { m.x = m.home.x + ax / ad * R; m.y = m.home.y + ay / ad * R; } }
  }
  if (m.dead || !m.sprite.active) return; // morreu ou fugiu durante a própria IA (ladrão, reflexo da Égide)
  if (m.state === 'wind' && m.tk && !m.tk.follow && (m.tk.kind === 'cone' || m.tk.kind === 'line')) { m.tk.x = m.x; m.tk.y = m.y - (m.tk.kind === 'cone' ? 2 : 0); } // círculos miram um ponto fixo
  // sprite: animação em 4 direções; voadores flutuam, o resto não pula mais a cada passo
  const s = m.sprite, hover = m.def.fly ? Math.sin(m.anim * 6) * 2 + 4 : 0;
  s.setPosition(snap(m.x), snap(m.y - hover - (m.zoff || 0))).setDepth(m.y);
  if (m.state !== 'hidden' && s.akey) {
    const engaged = m.state === 'chase' || m.state === 'wind' || m.state === 'howl';
    const a = m.state === 'wind' || (engaged && !m.moving) ? m.ap : m.moving ? m.ma : null;
    if (a !== null && a !== undefined) m.d4 = dirOf(a, m.state === 'wind' ? null : m.d4);
    animate(s, m.d4, m.moving || m.state === 'dash' || m.state === 'dive');
  }
  const winding = (m.state === 'wind' || m.state === 'fuse' || m.state === 'roar' || m.state === 'diveW') && m.windLife;
  if (winding) { const f = clamp(1 - m.t / m.windLife, 0, 1); s.setScale(m.sscale * (1 + f * .1), m.sscale * (1 - f * .06)); } else s.setScale(m.sscale);
  if (m.flash > 0) s.setTintFill(0xffffff);
  else if (m.freeze > 0) s.setTint(0x9fe2ff); else if (m.stun > 0) s.setTint(0xfff09a); else if (winding && Math.sin(m.anim * (m.state === 'fuse' ? 40 : 30)) > 0) s.setTint(0xff8a8a);
  else if (m.shine > 0) { if (Math.sin(m.anim * 20) > 0) s.setTintFill(0xe4edf9); else s.clearTint(); }
  else if (m.shieldHp > 0) s.setTint(0xffe08a);
  else if (m.enraged) s.setTint(0xff9a9a); else if (m.slow > 0) s.setTint(0xa8d8ff); else if (m.buff > 0) s.setTint(0xffd27a); else if (m.elite && Math.sin(m.anim * 5) > .55) s.setTint(0xffe28a); else if (m.baseTint) s.setTint(m.baseTint); else s.clearTint();
  if (m.state !== 'hidden') { m.shadow.setPosition(snap(m.x), snap(m.y)); m.shadow.setVisible(s.visible); }
  if (m.crown) m.crown.setPosition(s.x, s.y - (m.crownOff ? m.crownOff : (ART.crownY[m.type] || 14) * m.sscale) + 2).setDepth(m.y + 1).setVisible(s.visible);
  if (m.rider) { const r = m.rider; r.setPosition(s.x + (s.flipX ? 2 : -2), s.y - 24 * m.sscale - (m.zoff || 0) * 0).setDepth(m.y + 1).setVisible(s.visible); animate(r, s.flipX ? 3 : 2, false); if (m.flash > 0) r.setTintFill(0xffffff); else r.clearTint(); }
  if (m.def.night) s.setAlpha(m.intangible ? .35 : isNight() ? 1 : .75);
  if (m.def.ai === 'totem' && G.scene) { // aura visível do Olho Flamejante
    if (!m.auraG) m.auraG = G.scene.add.graphics().setDepth(2.5);
    const g = m.auraG; g.clear(); if (s.visible) { g.lineStyle(1, 0xd8401a, .75 + .2 * Math.sin(m.anim * 4)); g.strokeCircle(m.x, m.y, 90); g.fillStyle(0xff7a2a, .1); /* mais forte: no deserto a aura laranja sumia na areia (auditoria 11/12, B6) */ g.fillCircle(m.x, m.y, 90); }
  }
  if (!m.def.static && m.dp < 170 && m.state !== 'idle' && m.state !== 'return' && m.state !== 'hidden') P.combatT = 0; // perseguido também é combate
}
/* água bloqueia o chão, mas projéteis passam por cima dela */
function overOnly(x, y) { return waterAt(x, y); }
function updateProjs(dt) {
  for (let i = G.projs.length - 1; i >= 0; i--) {
    const pr = G.projs[i];
    if (pr.target && !pr.target.dead && !pr.target.untargetable && pr.homing) { // curva mais fechada quanto mais perto: não fica orbitando o alvo
      const tx = pr.target.x - pr.x, ty = pr.target.y - pr.target.h * .4 - pr.y, td = Math.hypot(tx, ty), want = Math.atan2(ty, tx);
      const da = Math.atan2(Math.sin(want - pr.a), Math.cos(want - pr.a)), turn = pr.homing * (1 + 50 / Math.max(td, 8)) * dt;
      pr.a += td < 18 ? da : clamp(da, -turn, turn); pr.vx = Math.cos(pr.a); pr.vy = Math.sin(pr.a); if (pr.rot) pr.sprite.setRotation(pr.a + (pr.rotOff || 0));
    }
    const st = pr.speed * dt; pr.x += pr.vx * st; pr.y += pr.vy * st; pr.dist += st;
    pr.sprite.setPosition(pr.x, pr.y); if (!pr.rot) pr.sprite.angle += 6;
    if (pr.trail && Math.random() < .5) burst(pr.x, pr.y, pr.trail, 1, 10, 10, .3, 1);
    let done = false;
    if (pr.owner === 'p') {
      for (const m of G.mobs) {
        if (m.dead || pr.hit.has(m) || m.untargetable) continue;
        if (Math.hypot(m.x - pr.x, (m.y - m.h * .4) - pr.y) < m.r + pr.r + 3) {
          pr.hit.add(m);
          if (m.shine > 0 && pr.dtype === 'mag') { floatText(m.x, m.y - m.h, 'Refletido!', '#e4edf9'); shoot({ x: pr.x, y: pr.y, a: pr.a + Math.PI, speed: pr.speed, range: 160, owner: 'm', icon: pr.icon, fx: pr.fx, scale: pr.sprite.scaleX, src: m, mult: 1, dtype: 'mag', tint: 0xff8a8a }); done = true; break; }
          if (pr.aoe) { explode(pr); done = true; break; }
          hitMob(m, pr.mult * (pr.growHit ? 1 + pr.growHit * (pr.hit.size - 1) : 1), pr.dtype, pr.el, Object.assign({ skill: pr.skill }, pr.opts));
          if (!pr.pierce || (pr.pierceN !== undefined && --pr.pierceN < 0)) { done = true; break; }
        }
      }
    } else if (!P.dead && Math.hypot(P.x - pr.x, P.y - 6 - pr.y) < pr.r + 5) {
      if (P.inv <= 0) { hurtPlayer(pr.src && !pr.src.dead ? pr.src : null, pr.src && !pr.src.dead ? pr.mult : (pr.src ? pr.src.atk : 10), pr.dtype); pr.onHitP && pr.onHitP(); }
      done = true;
    }
    if (!done && (pr.dist > pr.range || pr.dist > 10 && solidAt(pr.x, pr.y + 7) && !overOnly(pr.x, pr.y + 7))) { if (pr.aoe) explode(pr); else if (pr.owner === 'p') burst(pr.x, pr.y, 0xe8d6a8, 3, 30, 20, .3, 1); done = true; }
    if (done) { pr.onEnd && pr.onEnd(pr); pr.sprite.destroy(); G.projs.splice(i, 1); }
  }
}
function updateTraps(dt) {
  for (let i = G.traps.length - 1; i >= 0; i--) {
    const t = G.traps[i]; t.t -= dt; let fired = false;
    for (const m of G.mobs) if (!m.dead && !m.def.fly && Math.hypot(m.x - t.x, m.y - t.y) < 10 + m.r) { hitMob(m, t.mult, 'fis', null, { root: 3, skill: 'armadilha', heavy: 1 }); fired = true; burst(t.x, t.y, 0xc0cbdc, 10, 40, 30); sfx('trap'); break; }
    if (fired || t.t <= 0) { t.spr.destroy(); G.traps.splice(i, 1); }
  }
  for (let i = G.corpses.length - 1; i >= 0; i--) { G.corpses[i].t -= dt; if (G.corpses[i].t <= 0) G.corpses.splice(i, 1); }
  for (let i = G.carcass.length - 1; i >= 0; i--) { const c = G.carcass[i]; c.t -= dt; if (c.t < 5) c.spr.setAlpha(Math.max(0, c.t / 5) * .9); if (c.t <= 0) removeCarcass(c); }
  for (let i = G.fires.length - 1; i >= 0; i--) { G.fires[i].t -= dt; if (G.fires[i].t <= 0) G.fires.splice(i, 1); }
}
function separateMobs() {
  const act = G.mobs.filter(m => !m.dead && m.state !== 'idle' && m.state !== 'hidden' && !m.def.static && !m.untargetable);
  for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) {
    const a = act[i], b = act[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), mn = (a.r + b.r) * .8;
    if (d < mn && d > .01) { const k = (mn - d) / 2 / d; if (!a.def.boss) moveEnt(a, -dx * k, -dy * k, 5, a.def.fly); if (!b.def.boss) moveEnt(b, dx * k, dy * k, 5, b.def.fly); }
  }
}

/* ---------- acampamentos e spawn ---------- */
function setupSpawns() {
  const m = G.map; G.mobs.forEach(o => { if (o.sprite) o.sprite.destroy(); if (o.shadow) o.shadow.destroy(); if (o.crown) o.crown.destroy(); });
  G.mobs = []; G.boss = null;
  if (m.id === 'vila') return;
  for (const c of m.camps) {
    c.alive = []; c.queue = [];
    const [type, n, l0, l1, , extra] = c.spec;
    for (let i = 0; i < n; i++) spawnInCamp(c, type, randi(l0, l1));
    if (extra) spawnInCamp(c, extra, randi(l0, l1) + (MOBS[extra].alpha ? 1 : 0));
  }
  for (const n of m.nodes) if (n.type === 'toco' && !n.depleted) makeAmbush(n);
  const R = REGIONS[m.id];
  if (R.boss && m.arena && !(G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] < BOSS_RESPAWN)) {
    const lvl = BOSS_LVL[R.boss];
    G.boss = makeMob(R.boss, lvl, m.arena.x * 16 + 8, m.arena.y * 16 + 8);
  }
  G.rareT = rand(60, 180);
}
function spawnInCamp(c, type, lvl, o = {}) {
  for (let k = 0; k < 12; k++) {
    const x = c.x * 16 + 8 + rand(-28, 28), y = c.y * 16 + 8 + rand(-24, 24);
    if (MOBS[type].fly || !blocked(x, y, 5)) { const m = makeMob(type, lvl, x, y, Object.assign({ camp: c }, o)); c.alive.push(m); return m; }
  }
}
function makeAmbush(n) { const m = makeMob('toco', randi(...REGIONS[G.map.id].lv), n.x * 16 + 8, n.y * 16 + 15, { camp: null }); m.node = n; n.fake = 1; G.scene.propLayer.removeTileAt(n.x, n.y); G.map.solid[n.y * G.map.w + n.x] = 1; m.home = { x: m.x, y: m.y }; }
function updateSpawns(dt) {
  const m = G.map; if (m.id === 'vila') return;
  if (!G.scene) return;
  const cam = G.scene.cameras.main.worldView;
  const offscreen = (x, y) => x < cam.x - 24 || x > cam.right + 24 || y < cam.y - 24 || y > cam.bottom + 24;
  for (const c of m.camps) {
    if (!c.queue.length || c.queue[0] > G.time) continue;
    const cx = c.x * 16 + 8, cy = c.y * 16 + 8;
    if (!offscreen(cx, cy)) { c.queue[0] = G.time + 2; continue; }
    c.queue.shift();
    const [type, , l0, l1, , extra] = c.spec;
    const t = extra && !c.alive.some(o => o.type === extra) && chance(.4) ? extra : type;
    spawnInCamp(c, t, randi(l0, l1));
  }
  for (const n of m.nodes) if (n.type === 'toco' && n.depleted && n.regrow && G.time > n.regrow && offscreen(n.x * 16, n.y * 16)) { n.depleted = 0; n.regrow = 0; makeAmbush(n); }
  const R = REGIONS[m.id];
  const MI = MINIS[m.id];
  if (MI) { // mini-chefe: aparece 1 a 3 min depois de chegar e volta 4 a 6 min depois de derrotado
    G.rareT -= dt;
    if (G.rareT <= 0) {
      G.rareT = rand(240, 360);
      if (!G.mobs.some(o => !o.dead && o.def.mini && !o.named) && Date.now() - ((P.miniDead || {})[m.id] || 0) > 300000) { // 5 min de tempo real após derrotado
        const c = pick(m.camps); if (offscreen(c.x * 16, c.y * 16)) { const r = makeMob(MI.base, MI.lvl, c.x * 16 + 8, c.y * 16 + 8, { mini: MI }); r.camp = null; G.toast(`Mini-chefe à solta: ${MI.name}!`, 3000); sfx('rare'); }
      }
    }
  }
  if (R.boss && !G.boss && m.arena && G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] > BOSS_RESPAWN) {
    const ax = m.arena.x * 16, ay = m.arena.y * 16; if (offscreen(ax, ay)) { const lvl = BOSS_LVL[R.boss]; G.boss = makeMob(R.boss, lvl, ax + 8, ay + 8); }
  }
  if (G.boss && G.boss.dead) G.boss = null;
  if (G.mobs.length > 160) G.mobs = G.mobs.filter(o => !o.dead);
}

/* ---------- ramos e Efeito de Mestre (ajuste 6/12/2026, itens 3 e 4) ---------- */
const m10 = id => mastery(id).l >= 10;
/* executa fn depois de sec segundos de jogo */
function later(sec, fn) { let t = 0; G.fx.push({ upd: dt => { t += dt; if (t >= sec) { fn(); return false; } return true; } }); }
/* congela (chefe só fica lento) e deixa Encharcado: conta como Água por 4 s (Raio ×1,5) */
function soak(m, frz) { if (m.def.boss) m.slow = Math.max(m.slow, 2); else m.freeze = Math.max(m.freeze, frz); m.soaked = 4; floatText(m.x, m.y - m.h - 12, m.def.boss ? 'Encharcado' : 'Congelado!', '#9fe2ff', .8); burst(m.x, m.y - m.h * .5, 0x9fe2ff, 6, 30, 30, .5, 2); }
const inFlag = () => P.flag && Math.hypot(P.x - P.flag.x, P.y - P.flag.y) < P.flag.r;
/* puxa os inimigos (não chefes) a até r px para perto de (x, y) */
/* Grito de Guerra provoca os monstros a até r px com linha de visão: os parados acordam e todos vêm até o Guerreiro por 3 s.
   Chefes, mini-chefes e monstros fixos não são provocados (ajuste 11/12/2026, sugestão extra aprovada) */
function tauntAround(r) { for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.mini && !m.def.static && m.state !== 'hidden' && m.state !== 'return' && Math.hypot(m.x - P.x, m.y - P.y) < r + m.r && los(m.x, m.y - 4, P.x, P.y - 4)) { if (m.state === 'idle') { aggroMob(m); floatText(m.x, m.y - m.h - 6, '!', '#feae34', .7); } m.tauntT = 3; } }
function pullTo(x, y, r, step) { for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.static && Math.hypot(m.x - x, m.y - y) < r + m.r) { const d = Math.hypot(m.x - x, m.y - y), a = Math.atan2(y - m.y, x - m.x), s = Math.min(step, Math.max(0, d - 12)); moveEnt(m, Math.cos(a) * s, Math.sin(a) * s, Math.min(m.r, 6), m.def.fly); } }
/* Rolamento na maestria 10: fumaça de 2 s que deixa os inimigos 40% mais lentos */
function smokeCloud(x, y) { let t = 0; fxPlay('smoke', x, y - 6, { scale: 1.6, alpha: .8 }); G.fx.push({ upd: dt => { t += dt; if (t > .5 && t - dt <= .5) fxPlay('smoke', x, y - 6, { scale: 1.6, alpha: .7 }); for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 36 + m.r) { m.lsT = .3; m.lsF = .6; } return t < 2; } }); }
function placeTrap(r, x, y) { const tr = { x, y, mult: SK.armadilha.mult(r) * mDmg('armadilha'), t: 30, spr: G.scene.add.sprite(x, y, 'atlas', fr('ND:16')).setDepth(2).setScale(.8 * mVis('armadilha')) }; G.traps.push(tr); mFlair('armadilha', x, y, 14, 0xe8d6a8); }
/* corpo do animal para esfolar: 30 s, no máximo 10 no mapa (ajuste 6/12/2026, item 8) */
function dropCarcass(m) {
  const s = m.sprite, spr = G.scene.add.sprite(m.x, m.y - 3, s.texture.key, s.frame.name).setScale(s.scaleX, s.scaleY).setAngle(90).setTint(0x8a7a70).setAlpha(.9).setDepth(m.y - 12);
  G.carcass.push({ type: m.type, name: m.def.name, x: m.x, y: m.y, t: 30, n: m.elite || m.def.mini ? 2 : 1, spr });
  while (G.carcass.length > 10) removeCarcass(G.carcass.find(c => !(G.channel && G.channel.carcass === c)) || G.carcass[0]); /* não tira o que está sendo esfolado */
}
function removeCarcass(c) { const i = G.carcass.indexOf(c); if (i >= 0) G.carcass.splice(i, 1); if (c.spr && c.spr.active) c.spr.destroy(); c.done = 1; }
