// robô de jogo injetado na página: anda com G.joy, ataca com G.atkHeld e usa habilidades por tryCast
// v2: fica parado enquanto conjura (como um jogador faria), salvo perigo
window.BOT = {
  on: false, opts: {}, stats: null, iv: null,
  start(opts = {}) {
    this.opts = Object.assign({ radius: 260, dodge: true, avoid: true, skills: null, potAt: .35, focus: null, minRange: 14, keep: 0 }, opts);
    this.stats = { t0: G.time, casts: {}, castStart: {}, castCancel: 0, dmgTaken: 0, hpMin: P.hp, deaths: 0, kills: 0, pots: 0, dodges: 0, noRes: 0, stuckT: 0, lastPos: [P.x, P.y] };
    const S = this.stats;
    if (!this.hooked) {
      this.hooked = 1;
      bus.on('kill', () => { if (BOT.on) BOT.stats.kills++; });
      bus.on('death', () => { if (BOT.on) BOT.stats.deaths++; });
    }
    this.lastHp = P.hp; this.on = true; clearInterval(this.iv);
    this.iv = setInterval(() => { try { this.tick(); } catch (e) { S.err = String(e && e.stack || e); } }, 33);
  },
  navTo(tx, ty) { // caminho a pé (ladrilhos) até (tx, ty): direção do próximo passo
    const M = G.map, gx = Math.floor(tx / 16), gy = Math.floor((ty - 4) / 16), k = gx + ',' + gy;
    if (!this.nav || this.nav.k !== k || this.nav.map !== M || G.time - this.nav.t > .8) this.nav = { k, map: M, t: G.time, D: bfs(gx, gy) };
    const D = this.nav.D, i = Math.floor((P.y - 4) / 16) * M.w + Math.floor(P.x / 16); let best = -1, bd = D[i] >= 0 ? D[i] : 1e9;
    for (const j of [i - 1, i + 1, i - M.w, i + M.w]) if (j >= 0 && j < D.length && D[j] >= 0 && D[j] < bd) { bd = D[j]; best = j; }
    if (best < 0) return Math.atan2(ty - P.y, tx - P.x);
    return Math.atan2(Math.floor(best / M.w) * 16 + 12 - P.y, (best % M.w) * 16 + 8 - P.x);
  },
  stop() { this.on = false; clearInterval(this.iv); G.joy.x = G.joy.y = 0; G.atkHeld = false; return this.stats; },
  inTele() {
    for (const T of G.tele) {
      if (T.owner && (T.owner === P || T.owner === 'p')) continue;
      if (T.color === 0xfff0a0) continue;
      if (T.color === 0xff8a3a && !T.owner && T.r === 46) continue;
      const dx = P.x - T.x, dy = P.y - T.y, d = Math.hypot(dx, dy);
      if (T.kind === 'circle' && d < T.r + 6) return Math.atan2(dy, dx);
      if (T.kind === 'cone' && d < T.r + 6) { const a = Math.atan2(dy, dx), da = Math.abs(Math.atan2(Math.sin(a - T.a), Math.cos(a - T.a))); if (da < T.arc + .3) return T.a + Math.PI / 2 * (da > 0 ? 1 : -1); }
      if (T.kind === 'line') { const c = Math.cos(T.a), s = Math.sin(T.a), along = dx * c + dy * s, perp = -dx * s + dy * c; if (along > -6 && along < T.len + 6 && Math.abs(perp) < T.w / 2 + 8) return T.a + Math.PI / 2 * (perp >= 0 ? 1 : -1); }
    }
    // poças e campos de monstro (lava, veneno, fogo no chão): sai delas como um jogador faria
    for (const A of G.areas || []) { if (A.owner !== 'm' || !(A.dmg || A.burn || A.poison)) continue; const dx = P.x - A.x, dy = P.y - A.y; if (Math.hypot(dx, dy) < A.r + 8) return Math.atan2(dy, dx); }
    return null;
  },
  tick() {
    if (!this.on || G.mode !== 'play' || G.paused || G.changing || !P || P.dead) { G.joy.x = G.joy.y = 0; G.atkHeld = false; return; }
    const S = this.stats, o = this.opts;
    if (P.hp < this.lastHp - .5) S.dmgTaken += this.lastHp - P.hp;
    this.lastHp = P.hp; S.hpMin = Math.min(S.hpMin, P.hp);
    if (P.hp < P.st.hp * o.potAt && (G.potCd || 0) <= 0) { const pid = has('pocao_maior') ? 'pocao_maior' : 'pocao_vida'; if (has(pid)) { usePotion(pid); S.pots++; } }
    let t = null, bd = 1e9;
    this.ign = this.ign || new Map();
    for (const m of G.mobs) { if (m.dead || m.untargetable || m.state === 'hidden') continue; if (o.focus && !o.focus(m)) continue; if ((this.ign.get(m) || 0) > G.time) continue; let d = Math.hypot(m.x - P.x, m.y - P.y); if (!los(P.x, P.y - 6, m.x, m.y - 6)) d += 300; if (d < o.radius && d < bd) { bd = d; t = m; } }
    if (t) bd = Math.hypot(t.x - P.x, t.y - P.y);
    // alvo sem progresso por 7 s (inalcançável): ignora por 25 s
    if (t && t === this.target) { if (t.hp < this.tHp - .5) { this.tHp = t.hp; this.tT = G.time; } else if (G.time - this.tT > 7) { this.ign.set(t, G.time + 25); this.target = null; return; } }
    else if (t) { this.tHp = t.hp; this.tT = G.time; }
    this.target = t;
    const esc = o.avoid ? this.inTele() : null;
    if (esc !== null) {
      if (o.dodge && P.dodgeCd <= 0 && Math.random() < .5) { G.joy.x = Math.cos(esc); G.joy.y = Math.sin(esc); dodge(); S.dodges++; }
      G.joy.x = Math.cos(esc); G.joy.y = Math.sin(esc); G.atkHeld = false; return;
    }
    if (!t) { // sem alvo: fica parado, ou anda até o ponto de opts.idle() (ex.: seguir o mercador da escolta, voltar ao totem)
      const g = o.idle && o.idle(); G.atkHeld = false;
      if (!g || Math.hypot(g.x - P.x, g.y - P.y) < (g.r || 30)) { G.joy.x = G.joy.y = 0; return; }
      if (this.unstick > 0) { this.unstick -= .033; G.joy.x = Math.cos(this.ua); G.joy.y = Math.sin(this.ua); return; }
      this.chk = (this.chk || 0) + .033;
      if (this.chk > 1) { this.chk = 0; const mv = Math.hypot(P.x - S.lastPos[0], P.y - S.lastPos[1]); S.lastPos = [P.x, P.y]; if (mv < 3) { S.stuckT++; this.unstick = .6; this.ua = Math.atan2(g.y - P.y, g.x - P.x) + (Math.random() < .5 ? 1.6 : -1.6); return; } }
      const a = Math.atan2(g.y - P.y, g.x - P.x); G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); return;
    }
    if (P.casting) { G.joy.x = G.joy.y = 0; G.atkHeld = false; return; }
    if (this.unstick > 0) { this.unstick -= .033; G.joy.x = Math.cos(this.ua); G.joy.y = Math.sin(this.ua); G.atkHeld = true; return; }
    this.chk = (this.chk || 0) + .033;
    if (this.chk > 1) { this.chk = 0; const mv = Math.hypot(P.x - S.lastPos[0], P.y - S.lastPos[1]); S.lastPos = [P.x, P.y]; if (mv < 3 && (G.joy.x || G.joy.y)) { S.stuckT++; this.unstick = .6; this.ua = Math.atan2(t.y - P.y, t.x - P.x) + (Math.random() < .5 ? 1.6 : -1.6); return; } }
    const cls = P.cls, rng = cls === 'esp' ? o.minRange : (o.keep || 90);
    if (typeof bfs === 'function' && !los(P.x, P.y - 6, t.x, t.y - 6) && bd > 30 + t.r) { const na = this.navTo(t.x, t.y); G.joy.x = Math.cos(na); G.joy.y = Math.sin(na); G.atkHeld = false; return; } // sem linha de visão: contorna a parede pelo caminho a pé
    const a = Math.atan2(t.y - P.y, t.x - P.x);
    if (cls === 'esp') { if (bd > rng + t.r) { G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); } else { G.joy.x = G.joy.y = 0; } }
    else { if (bd > rng + 25) { G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); } else if (bd < rng - 35) { G.joy.x = -Math.cos(a); G.joy.y = -Math.sin(a); } else { G.joy.x = G.joy.y = 0; } }
    const inRange = cls === 'esp' ? bd < 30 + t.r : bd < 170;
    G.atkHeld = inRange;
    const sk = o.skills || (window.AUTO ? AUTO.skills() : null);
    if (inRange && sk) for (const id of sk) {
      if (!(P.ranks[id] > 0)) continue;
      if ((P.cds[id] || 0) > 0) continue;
      if (P.mp < skillCost(id)) { S.noRes++; continue; }
      if (id === 'giro' && bd > 36) continue; if (id === 'gelo' && bd > 50) continue; if (id === 'grito' && P.sbuff.grito > 0) continue;
      if (id === 'rolar') continue;
      if (tryCast(id)) { S.casts[id] = (S.casts[id] || 0) + 1; break; }
    }
  }
};
// progressão automática: gasta pontos de habilidade e atributo ao subir de nível
window.AUTO = {
  order: { esp: ['investida', 'ferro', 'giro', 'grito', 'investida', 'giro', 'sangue', 'sismo', 'giro', 'investida', 'sismo'], mag: typeof SK !== 'undefined' && SK.brasa ? ['fogo', 'raio', 'mente', 'gelo', 'fogo', 'raio', 'brasa', 'meteoro', 'fogo', 'raio', 'meteoro'] : ['fogo', 'mente', 'raio', 'gelo', 'fogo', 'raio', 'foco', 'meteoro', 'fogo', 'raio', 'meteoro'], arq: ['multi', 'aguia', 'perfura', 'rolar', 'multi', 'perfura', 'leve', 'chuva', 'multi', 'perfura', 'chuva'] },
  attrs: { esp: ['FOR', 'FOR', 'VIT'], mag: ['INT', 'INT', 'ESP'], arq: ['DES', 'DES', 'VIT'] },
  skills() { return { esp: ['grito', 'sismo', 'giro', 'investida'], mag: ['meteoro', 'raio', 'fogo', 'gelo'], arq: ['chuva', 'perfura', 'multi'] }[P.cls]; },
  spend() {
    let guard = 0;
    while (P.points > 0 && guard++ < 20) {
      const learned = AUTO.order[P.cls].filter(() => true); let done = false;
      // conta quantas vezes cada id já apareceu
      const cnt = {}; for (const id of AUTO.order[P.cls]) { cnt[id] = (cnt[id] || 0) + 1; if ((P.ranks[id] || 0) < cnt[id]) { const n = TREES[P.cls].find(x => x.id === id); if (n && canLearn(n) === true) { if (window.learnSkill) learnSkill(id); else { P.ranks[id] = (P.ranks[id] || 0) + 1; P.points--; } done = true; break; } } }
      if (!done) break;
    }
    const A = AUTO.attrs[P.cls]; let i = 0; while (P.free > 0) { P.attrs[A[i++ % 3]]++; P.free--; }
    calcStats(); renderActions();
  }
};
