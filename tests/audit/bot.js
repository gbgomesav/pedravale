// robô de jogo injetado na página: anda com G.joy, ataca com G.atkHeld e usa habilidades por tryCast
// v2: fica parado enquanto conjura (como um jogador faria), salvo perigo
window.BOT = {
  on: false, opts: {}, stats: null, iv: null,
  start(opts = {}) {
    this.opts = Object.assign({ radius: 260, dodge: true, avoid: true, skills: null, potAt: .35, focus: null, minRange: 14, keep: 0, tank: window.TANK !== undefined ? window.TANK : (P.cls === 'esp' ? 1 : 0) }, opts);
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
  // tank (só Guerreiro, vida ≥ 40%): 1 = não foge do golpe de corpo a corpo (cone) de monstro comum; foge de projéteis, áreas, chefe e mini-chefe.
  // 2 = idem e também fica dentro de nuvens/poças de monstro comum com vida > 50% (caça). É o jeito natural de jogar com quem aguenta pancada.
  inTele() {
    const tk = this.opts && this.opts.tank && P.cls === 'esp' && P.hp >= P.st.hp * .4 ? this.opts.tank : 0;
    this.escNeed = null; // quanto falta andar (px) e quanto tempo resta (s) para sair do aviso: decide se rola (lutas de chefe)
    // Lutas de chefe (window.DODGE_PROJ, revisto em 11/12/2026): a fuga soma todos os perigos redondos por perto (círculos de aviso, poças,
    // lugar do pouso de um salto) e sai para o chão livre, como um jogador atento. O robô antigo fugia do primeiro perigo que achava,
    // muitas vezes para dentro de outra poça (Mãe-Aranha e Bruxa-Mãe: o veneno das poças era a maior parte do dano).
    // Na caça (sem DODGE_PROJ) continua como no estudo de 11/12, para as medições seguirem comparáveis.
    const B = !!window.DODGE_PROJ;
    let rx = 0, ry = 0, hit = 0, need = 0, left = 9; const zonas = [];
    const perigo = (cx, cy, R, l, own) => { // perigo redondo de raio R (já com a folga): empurra para longe, mais forte quando o herói está dentro
      const dx = P.x - cx, dy = P.y - cy, d = Math.hypot(dx, dy);
      if (d < R + 110) zonas.push([cx, cy, R]);
      if (d >= R + 24) return;
      if (d < R) { hit = 1; need = Math.max(need, R - d); left = Math.min(left, l); }
      let a; // círculo centrado no próprio herói (pulo do Rei Gosma): foge de quem atacou (ou do alvo); antes saía sempre "para leste"
      if (d < 1) { const o = own && own.x !== undefined ? own : this.target; a = o ? Math.atan2(P.y - o.y, P.x - o.x) : Math.random() * 6.28; } else a = Math.atan2(dy, dx);
      const w = (R + 24 - d) * (d < R ? 2 : 1); rx += Math.cos(a) * w; ry += Math.sin(a) * w;
    };
    for (const T of G.tele) {
      const tl = T.life ? T.life - T.t : 9;
      if (T.owner && (T.owner === P || T.owner === 'p')) continue;
      if (T.color === 0xfff0a0) continue;
      if (T.color === 0xff8a3a && !T.owner && T.r === 46) continue;
      if (tk && T.kind === 'cone' && T.owner && T.owner.def && !T.owner.def.boss && !T.owner.def.mini) continue;
      const dx = P.x - T.x, dy = P.y - T.y, d = Math.hypot(dx, dy);
      if (T.kind === 'circle') {
        if (B) { perigo(T.x, T.y, T.r + 6, tl, T.owner); continue; }
        if (d < T.r + 6) { this.escNeed = { need: T.r + 6 - d, left: tl }; return Math.atan2(dy, dx); }
      }
      if (T.kind === 'cone' && d < T.r + 6) { const a = Math.atan2(dy, dx), da = Math.abs(Math.atan2(Math.sin(a - T.a), Math.cos(a - T.a))); if (da < T.arc + .3) { this.escNeed = { need: d * Math.sin(Math.min(1.57, T.arc + .3 - da)) + 4, left: tl }; return T.a + Math.PI / 2 * (da > 0 ? 1 : -1); } }
      if (T.kind === 'line') { const c = Math.cos(T.a), s = Math.sin(T.a), along = dx * c + dy * s, perp = -dx * s + dy * c; if (along > -6 && along < T.len + 6 && Math.abs(perp) < T.w / 2 + 8) { this.escNeed = { need: T.w / 2 + 8 - Math.abs(perp), left: tl }; return T.a + Math.PI / 2 * (perp >= 0 ? 1 : -1); } }
    }
    if (B) {
      // salto em andamento de chefe ou mini-chefe (Rei Gosma): o aviso some quando o salto começa, mas o pouso ainda machuca;
      // um jogador atento vê o monstro no ar e não volta para o lugar do pouso (o robô antigo voltava). Gosmas comuns ficam de fora:
      // fugindo do pouso de cada uma, o robô se afastava sem parar e saía da arena (registro de 11/12).
      for (const m of G.mobs) { if (m.dead || m.state !== 'hop' || m.tx === undefined || !(m.def && (m.def.boss || m.def.mini))) continue; perigo(m.tx, m.ty, (m.def && m.def.boss ? 40 : 14 + (m.r || 6)) + 6, m.t, m); }
      for (const A of G.areas || []) { if (A.owner !== 'm' || !(A.dmg || A.burn || A.poison)) continue; if (tk >= 2 && P.hp > P.st.hp * .5) continue; perigo(A.x, A.y, A.r + 8, 9, null); }
      if (!hit) return null;
      this.escNeed = { need, left };
      const H = window.TGT && !TGT.dead && TGT.home; // longe da casa do chefe: a fuga puxa de volta para a arena
      if (H) { const hx = H.x - P.x, hy = H.y - P.y, dh = Math.hypot(hx, hy); if (dh > 150) { const w = (dh - 150) * .6; rx += hx / dh * w; ry += hy / dh * w; } }
      const a0 = Math.atan2(ry, rx);
      // procura o chão livre mais perto, como um jogador olhando a tela: 16 direções, passos de 8 px até 96 px, sem atravessar parede;
      // empate: a direção mais parecida com a soma dos empurrões. Longe da arena, pesa voltar para perto da casa do chefe.
      // (Antes, só a soma dos empurrões: entre duas poças de lava do Senhor das Chamas o Mago ficou 3 s parado dentro da lava e caiu.)
      const Hc = H || null; let best = null;
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8, c = Math.cos(a), s = Math.sin(a); let free = -1, fx = 0, fy = 0;
        for (let k = 1; k <= 12; k++) { const x = P.x + c * 8 * k, y = P.y + s * 8 * k; if (typeof blocked === 'function' && blocked(x, y, 4)) break; if (!zonas.some(z => Math.hypot(x - z[0], y - z[1]) < z[2] + 2)) { free = 8 * k; fx = x; fy = y; break; } }
        if (free < 0) continue;
        let sc = free - 6 * Math.cos(a - a0); if (Hc) sc += Math.max(0, Math.hypot(fx - Hc.x, fy - Hc.y) - 150) * .5;
        if (!best || sc < best.s) best = { a, s: sc };
      }
      if (best) return best.a;
      for (const k of [0, .5, -.5, 1, -1, 1.5, -1.5]) { const a = a0 + k; if (typeof blocked !== 'function' || !blocked(P.x + Math.cos(a) * 12, P.y + Math.sin(a) * 12, 4)) return a; } // sem chão livre por perto: gira até sair da parede
      return a0;
    }
    // poças e campos de monstro (lava, veneno, fogo no chão): sai delas como um jogador faria
    for (const A of G.areas || []) { if (A.owner !== 'm' || !(A.dmg || A.burn || A.poison)) continue; if (tk >= 2 && P.hp > P.st.hp * .5) continue; const dx = P.x - A.x, dy = P.y - A.y; if (Math.hypot(dx, dy) < A.r + 8) return Math.atan2(dy, dx); }
    return null;
  },
  tick() { this.tick0(); this.stay(); this.proj(); this.ring(); this.gap(); },
  // Lutas de chefe: não sai da arena. O chefe reinicia (volta com a vida cheia) com o herói a mais de 15 ladrilhos da casa dele e 6 s sem acertá-lo;
  // o registro de 11/12 (PV_TRACE) mostrou o Mago perseguindo as gosmas do Rei Gosma até 20 ladrilhos e o Arqueiro os esqueletos do Lich.
  // Um jogador vê o anel da arena e volta. Vale em qualquer situação (alvo atrás de parede, sem alvo, conjurando), menos fugindo de um aviso.
  stay() {
    if (!window.DODGE_PROJ || !window.TGT || TGT.dead || !TGT.home || !this.on || !P || P.dead || G.mode !== 'play' || G.paused || this.esc != null) return;
    const H = TGT.home, hx = P.x - H.x, hy = P.y - H.y, dh = Math.hypot(hx, hy);
    if (!(dh > 200 || (dh > 160 && G.joy.x * hx + G.joy.y * hy > 0))) return;
    const a = typeof bfs === 'function' && !los(P.x, P.y - 6, H.x, H.y - 6) ? this.navTo(H.x, H.y) : Math.atan2(-hy, -hx);
    G.joy.x = Math.cos(a); G.joy.y = Math.sin(a);
  },
  // Projéteis de monstro (só com window.DODGE_PROJ, ligado nas lutas de chefe): dá um passo para o lado quando um projétil vai
  // acertar em menos de 0,45 s, como um jogador atento. Não faz isso se já está fugindo de um aviso no chão.
  proj() {
    if (!window.DODGE_PROJ || !this.on || !this.opts.dodge || G.mode !== 'play' || G.paused || G.changing || !P || P.dead || P.dash || this.esc != null) return;
    let best = null, bt = 1e9;
    for (const pr of G.projs) {
      if (pr.owner !== 'm' || !(pr.vx || pr.vy)) continue;
      const rx = P.x - pr.x, ry = P.y - 6 - pr.y, along = rx * pr.vx + ry * pr.vy, perp = pr.vx * ry - pr.vy * rx;
      if (along <= 0 || along > pr.speed * .45 || along > pr.range - pr.dist + 10 || Math.abs(perp) > (pr.r || 4) + 12) continue;
      if (along / pr.speed < bt) { bt = along / pr.speed; best = { pr, s: perp >= 0 ? 1 : -1 }; }
    }
    if (!best) return;
    G.joy.x = -best.pr.vy * best.s; G.joy.y = best.pr.vx * best.s; G.atkHeld = false; this.stats.projDodge = (this.stats.projDodge || 0) + 1;
  },
  // Anéis que se abrem do chefe (Golem, Lich, Ciclope, Senhor das Chamas): rola através do anel quando ele está a ~25 px,
  // como um jogador faria (a rolagem dá 0,3 s de invulnerabilidade). Antes o robô não olhava anéis e levava todos.
  // window.NO_RING = 1 desliga (para comparar com o robô antigo).
  ring() {
    if (window.NO_RING || !this.on || !this.opts.dodge || G.mode !== 'play' || G.paused || G.changing || !P || P.dead || P.dash || P.inv > 0) return;
    for (const T of G.tele) {
      if (T.kind !== 'ring' || !T.cur || (T.owner && (T.owner === P || T.owner === 'p'))) continue;
      const d = Math.hypot(P.x - T.x, P.y - T.y), gap = d - T.cur;
      if (gap > 0 && gap < 26) { const a = Math.atan2(T.y - P.y, T.x - P.x); G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); dodge(); if (P.dash && P.dash.roll) { this.stats.dodges++; this.stats.rings = (this.stats.rings || 0) + 1; return; } }
      // sem rolagem disponível (lutas de chefe): corre para fora do anel, como um jogador; o anel do Senhor das Chamas abre a 73 px/s e o herói anda a 72,
      // então quem foge cedo chega ao fim do alcance (r1) antes de ser pego. Nos anéis rápidos (Ciclope, 93 px/s) só adia o golpe até a rolagem voltar.
      // sem passar de 220 px da casa do chefe (o chefe reinicia a 240): a fuga sem limite levou o Arqueiro a 279 px no Lich e o chefe reiniciou;
      // com limite de 190 px o Arqueiro deixou de escapar do anel do Senhor das Chamas (dano do anel 135 → 1112) e caiu
      // se reto para fora sai da arena, vai na direção (de 16) que mais afasta do centro do anel sem passar dos 220 px: de lado, a 150 px do centro, 1,5 s bastam para passar dos 170
      if (window.DODGE_PROJ && gap > 0 && gap < 70 && T.r1 && d < T.r1 + 8) {
        const H = window.TGT && TGT.home; let a = Math.atan2(P.y - T.y, P.x - T.x), ok = !H || Math.hypot(P.x + Math.cos(a) * 36 - H.x, P.y + Math.sin(a) * 36 - H.y) < 220;
        if (!ok) { let bv = d + 2; for (let k = 0; k < 16; k++) { const b = k * Math.PI / 8, x = P.x + Math.cos(b) * 36, y = P.y + Math.sin(b) * 36; if (Math.hypot(x - H.x, y - H.y) >= 220 || blocked(x, y, 4)) continue; const v = Math.hypot(x - T.x, y - T.y); if (v > bv) { bv = v; a = b; ok = true; } } }
        if (ok) { G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); G.atkHeld = false; this.stats.ringRun = (this.stats.ringRun || 0) + 1; return; }
      }
    }
  },
  // Investida só para chegar perto (como um jogador faria): usa quando a distância até o alvo ≈ o quanto ela anda de fato.
  // O robô aprende esse comprimento medindo cada Investida (o maior visto, para batidas em parede não contarem);
  // antes da 1ª medida usa 78 px, que reproduz a janela 45–105 px do estudo de 11/12 (Investida de 4,9 m).
  // Sem isso, com a Investida de 7 m o robô atravessava o chefe e voltava (26 Investidas no Ciclope) e faltava Vigor.
  gap() {
    if (P && P.dash && P.dash.mult && !this.dash0) this.dash0 = [P.x, P.y];
    if (this.dash0 && !(P && P.dash && P.dash.mult)) { const L = Math.hypot(P.x - this.dash0[0], P.y - this.dash0[1]); this.dash0 = null; if (L > 20) this.dashLen = Math.max(this.dashLen || 0, L); }
    if (!this.opts.tank || P.cls !== 'esp' || !this.on || G.paused || G.mode !== 'play' || !P || P.casting || P.dash || P.dead) return;
    const t = this.target; if (!t || t.dead) return; const d = Math.hypot(t.x - P.x, t.y - P.y), L = this.dashLen || 78;
    // luta de chefe: não usa a Investida num alvo fora da arena (o Guerreiro saía a 240–260 px atrás dos esqueletos do Lich e o chefe reiniciava 4 vezes)
    if (window.DODGE_PROJ && window.TGT && TGT.home && Math.hypot(t.x - TGT.home.x, t.y - TGT.home.y) > 185) return;
    if (d > Math.max(L - 33, 32 + t.r) && d < L + 27 && rankOf('investida') && !(P.cds.investida > 0) && P.mp >= skillCost('investida') && los(P.x, P.y - 6, t.x, t.y - 6) && tryCast('investida')) this.stats.casts.investida = (this.stats.casts.investida || 0) + 1;
  },
  tick0() {
    if (!this.on || G.mode !== 'play' || G.paused || G.changing || !P || P.dead) { G.joy.x = G.joy.y = 0; G.atkHeld = false; return; }
    const S = this.stats, o = this.opts;
    if (P.hp < this.lastHp - .5) S.dmgTaken += this.lastHp - P.hp;
    this.lastHp = P.hp; S.hpMin = Math.min(S.hpMin, P.hp);
    if (P.hp < P.st.hp * o.potAt && (G.potCd || 0) <= 0) { const pid = has('pocao_maior') ? 'pocao_maior' : 'pocao_vida'; if (has(pid)) { usePotion(pid); S.pots++; } }
    let t = null, bd = 1e9;
    this.ign = this.ign || new Map();
    for (const m of G.mobs) { if (m.dead || m.untargetable || m.state === 'hidden') continue; if (o.focus && !o.focus(m)) continue; if ((this.ign.get(m) || 0) > G.time) continue; let d = Math.hypot(m.x - P.x, m.y - P.y); if (!los(P.x, P.y - 6, m.x, m.y - 6)) d = window.DODGE_PROJ && m === window.TGT ? Math.min(d + 300, o.radius - 1) : d + 300; if (d < o.radius && d < bd) { bd = d; t = m; } } // chefe atrás de parede continua sendo o alvo (o robô contorna pelo caminho a pé); antes ficava parado sem alvo e o chefe reiniciava
    if (t) bd = Math.hypot(t.x - P.x, t.y - P.y);
    // alvo sem progresso por 7 s (inalcançável): ignora por 25 s
    if (t && t === this.target && !(window.DODGE_PROJ && t === window.TGT)) { if (t.hp < this.tHp - .5) { this.tHp = t.hp; this.tT = G.time; } else if (G.time - this.tT > 7) { this.ign.set(t, G.time + 25); this.target = null; return; } } // o chefe da luta medida nunca é ignorado (ele cura, volta para casa, fica intangível; um jogador não desiste dele)
    else if (t) { this.tHp = t.hp; this.tT = G.time; }
    this.target = t;
    const esc = o.avoid ? this.inTele() : null; this.esc = esc;
    if (esc !== null) {
      // caça: rola em metade das fugas (como no estudo de 11/12). Lutas de chefe (window.DODGE_PROJ): rola só quando andando não daria tempo
      // de sair do aviso, como um jogador atento; assim a rolagem sobra para os anéis (BOT.ring). Antes: 27 rolagens e só 3 nos anéis do Senhor das Chamas.
      const N = this.escNeed, roll = window.DODGE_PROJ ? !!(N && N.need / Math.max(30, P.st.spd) > N.left - .08) : Math.random() < .5;
      if (o.dodge && P.dodgeCd <= 0 && roll) { G.joy.x = Math.cos(esc); G.joy.y = Math.sin(esc); dodge(); S.dodges++; }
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
    if (cls === 'esp') { if (bd > rng + t.r) { G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); } else if (window.DODGE_PROJ && t.phylOf) { G.joy.x = Math.cos(a) * .3; G.joy.y = Math.sin(a) * .3; } else { G.joy.x = G.joy.y = 0; } }
    // filactério do Lich: o Guerreiro segura o direcional na direção dele, como um jogador, para o golpe automático não ir no esqueleto do lado
    // (o alvo automático prefere quem está na direção do movimento; parado, o golpe seguia no último esqueleto e o Lich ficou 85 s invulnerável)
    else { if (bd > rng + 25) { G.joy.x = Math.cos(a); G.joy.y = Math.sin(a); } else if (bd < rng - 35) { G.joy.x = -Math.cos(a); G.joy.y = -Math.sin(a); } else { G.joy.x = G.joy.y = 0; } }
    // lutas de chefe: Mago e Arqueiro não pisam numa poça só para acertar a distância (atacam de até 170 px); ficam onde estão
    if (window.DODGE_PROJ && cls !== 'esp' && (G.joy.x || G.joy.y)) { const nx = P.x + G.joy.x * 16, ny = P.y + G.joy.y * 16; if ((G.areas || []).some(A => A.owner === 'm' && (A.dmg || A.burn || A.poison) && Math.hypot(nx - A.x, ny - A.y) < A.r + 8)) G.joy.x = G.joy.y = 0; }
    const inRange = cls === 'esp' ? bd < 30 + t.r : bd < 170;
    G.atkHeld = inRange;
    let sk = o.skills || (window.AUTO ? AUTO.skills() : null);
    // lutas de chefe: usa primeiro a magia do elemento que o chefe sente mais (Senhor das Chamas: Nevasca antes do Meteoro), como um jogador atento;
    // antes o Mago do robô abria com Meteoro e Inferno de fogo, que dão metade do dano no Senhor das Chamas (tipo Fogo). Na caça a ordem fica a da lista.
    if (sk && window.DODGE_PROJ && typeof ELX !== 'undefined' && typeof SK !== 'undefined') { const tp = t.def && t.def.tp, mx = id => ((ELX[(SK[id] || {}).el] || {})[tp] || 1); sk = sk.map((id, i) => [id, i]).sort((a, b) => mx(b[0]) - mx(a[0]) || a[1] - b[1]).map(x => x[0]); }
    if (inRange && sk) for (const id of sk) {
      if (!(P.ranks[id] > 0)) continue;
      if ((P.cds[id] || 0) > 0) continue;
      if (P.mp < skillCost(id)) { S.noRes++; continue; }
      if (id === 'giro' && bd > 36) continue; if (id === 'gelo' && bd > (window.DODGE_PROJ ? 150 * P.st.range : 50)) continue; /* Nevasca: desde 6/12 cai no inimigo mais próximo a até 150 px; a regra de 50 px é da versão antiga (na caça fica como no estudo de 11/12) */ if (id === 'grito' && P.sbuff.grito > 0) continue;
      if (id === 'rolar') continue;
      if (id === 'investida' && o.tank && cls === 'esp') continue; // no modo tanque a Investida é só para chegar perto (gap)
      if (tryCast(id)) { S.casts[id] = (S.casts[id] || 0) + 1; break; }
    }
  }
};
// progressão automática (estudo de 11/12/2026): gasta TODOS os pontos de habilidade e atributo (builds completas até o nível 30,
// com a habilidade-chave do nível 15: Fúria, Inferno e Tiro Certeiro) e equipa o equipamento comum (+0) do nível.
// window.AUTO_ATTRS (antes de carregar este arquivo) troca a distribuição dos pontos livres, ex.: { mag: ['INT', 'INT', 'VIT'] }.
window.AUTO = {
  order: {
    esp: ['investida', 'giro', 'grito', 'ferro', 'giro', 'giro', 'sangue', 'sismo', 'sismo', 'giro', 'sismo', 'giro', 'sismo', 'sismo', 'furia', 'afiada', 'afiada', 'afiada', 'furia', 'furia', 'investida', 'investida', 'ferro', 'ferro', 'sangue', 'grito', 'grito', 'afiada', 'furia', 'vigor', 'vigor', 'vigor'],
    mag: ['fogo', 'raio', 'gelo', 'mente', 'fogo', 'fogo', 'brasa', 'meteoro', 'meteoro', 'fogo', 'meteoro', 'fogo', 'meteoro', 'meteoro', 'inferno', 'raio', 'raio', 'foco', 'foco', 'foco', 'inferno', 'inferno', 'raio', 'raio', 'brasa', 'brasa', 'mente', 'foco', 'foco', 'inferno', 'fluxo', 'fluxo'],
    arq: ['multi', 'perfura', 'rolar', 'aguia', 'multi', 'multi', 'perfura', 'chuva', 'chuva', 'multi', 'chuva', 'multi', 'chuva', 'chuva', 'certeiro', 'perfura', 'perfura', 'perfura', 'aguia', 'aguia', 'certeiro', 'certeiro', 'veneno', 'veneno', 'leve', 'aguia', 'aguia', 'veneno', 'certeiro', 'certeiro', 'olho', 'olho']
  },
  attrs: Object.assign({ esp: ['FOR', 'FOR', 'VIT'], mag: ['INT', 'INT', 'ESP'], arq: ['DES', 'DES', 'VIT'] }, window.AUTO_ATTRS || {}),
  skills() { return { esp: ['grito', 'furia', 'sismo', 'giro', 'investida'], mag: ['meteoro', 'inferno', 'raio', 'fogo', 'gelo'], arq: ['chuva', 'certeiro', 'perfura', 'multi'] }[P.cls]; },
  spend() {
    for (let guard = 0; P.points > 0 && guard < 100; guard++) { // antes parava em 20 pontos por chamada e a lista tinha só 11
      const cnt = {}; let done = false;
      for (const id of AUTO.order[P.cls]) { cnt[id] = (cnt[id] || 0) + 1; if ((P.ranks[id] || 0) < cnt[id]) { const n = TREES[P.cls].find(x => x.id === id); if (n && canLearn(n) === true) { if (window.learnSkill) learnSkill(id); else { P.ranks[id] = (P.ranks[id] || 0) + 1; P.points--; } done = true; break; } } }
      if (!done) break;
    }
    const A = AUTO.attrs[P.cls]; let i = 0; while (P.free > 0) { P.attrs[A[i++ % 3]]++; P.free--; }
    calcStats(); renderActions();
  },
  gearUp() { // melhor arma, cabeça, corpo e pés comuns (+0) permitidos no nível; sem peças de conjunto nem únicos
    const best = {};
    for (const [k, d] of Object.entries(GEAR)) if (!/^(sx_|u_)/.test(k) && !d.fx && d.lvl <= P.lvl && (!d.cls || d.cls === P.cls) && ['arma', 'cabeca', 'corpo', 'pes'].includes(d.slot) && (!best[d.slot] || GEAR[best[d.slot]].lvl < d.lvl)) best[d.slot] = k;
    for (const k of Object.values(best)) { const cur = itemByUid(P.eq[GEAR[k].slot]); if (!cur || cur.key !== k) equip(giveGear(k, 0).uid); }
    calcStats();
  }
};
window.GEAR_UP = () => AUTO.gearUp();
