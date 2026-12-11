/* ===== Interface (DOM): HUD, controles, painéis, diálogos, tela inicial ===== */
const $ = id => document.getElementById(id);
G.joy = { x: 0, y: 0, id: null }; G.keys = {}; G.atkHeld = false;
G.settings = Object.assign({ sound: 1, music: 1, nums: 1, btn: 1, cam: 0 }, (() => { try { return JSON.parse(store.get('pedravale2_cfg') || '{}'); } catch (e) { return {}; } })());
const saveCfg = () => store.set('pedravale2_cfg', JSON.stringify(G.settings));
const btn = (label, data, cls = '', dis = false) => `<button type="button" class="b ${cls}" ${data} ${dis ? 'disabled' : ''}>${label}</button>`;
const stName = { atk: 'ATK', atkm: 'ATKM', def: 'DEF', res: 'RES', hp: 'Vida', mp: 'Energia', crit: 'Crítico', spd: 'Veloc.', mpr: 'Regen.', ls: 'Roubo de vida', FOR: 'FOR', INT: 'INT', DES: 'DES', VIT: 'VIT', ESP: 'ESP', dodge: 'Esquiva', skill: 'Dano de habilidade', cdr: 'Recarga', aspd: 'Vel. de ataque', bossP: 'Dano em chefes', critDmg: 'Dano crítico', burn: 'Queimar', mpP: 'Energia', hpP: 'Vida', defP: 'DEF', atkmP: 'ATKM', spdP: 'Veloc.' };
const stFmt = (k, v) => k === 'cdr' ? `${stName[k]} −${Math.round(v * 100)}%` : (['crit', 'spd', 'ls', 'dodge', 'skill', 'aspd', 'bossP', 'critDmg', 'burn', 'mpP', 'hpP', 'defP', 'atkmP', 'spdP'].includes(k) ? `${stName[k]} +${(v * 100).toFixed(v < .1 ? 1 : 0).replace('.', ',')}%` : k === 'mpr' ? `${stName[k]} +${v.toFixed(1).replace('.', ',')}/s` : `${stName[k]} +${Math.round(v)}`);
const stList = st => Object.entries(st).filter(([, v]) => v).map(([k, v]) => stFmt(k, v)).join(' · ');

/* ---------- toasts, banner, feed ---------- */
let toastT = 0;
/* avisos em fila no topo da tela: no máximo 2 ao mesmo tempo; o mesmo texto repetido só renova o tempo (ajuste 10/12/2026, item 2) */
G.toast = (t, ms = 2600) => {
  const e = $('toast'); if (!e) return; t = String(t);
  const bye = d => { clearTimeout(d._t); d.remove(); e.hidden = !e.children.length; };
  for (const c of e.children) if (c.textContent === t) { clearTimeout(c._t); c._t = setTimeout(() => bye(c), ms); return; }
  const d = document.createElement('div'); d.className = 't'; d.textContent = t; e.appendChild(d);
  const eb = $('encbar'), mx = G._bossOn || (eb && !eb.hidden) ? 1 : 2; while (e.children.length > mx) bye(e.firstChild); // com barra de chefe ou de encontro, 1 aviso só (auditoria 11/12, M5: dois avisos desciam até o meio da tela)
  e.hidden = false; d._t = setTimeout(() => bye(d), ms);
};
/* letreiros em fila (auditoria 11/12, B3: o letreiro de nível novo apagava o da vitória): cada um fica no mínimo 1,5 s; repetido é ignorado */
G.banQ = []; G.banCur = '';
const banShow = (a, b) => { $('bannerHost').innerHTML = `<div class="banner"><b>${esc(a)}</b><small>${esc(b || '')}</small></div>`; G.banCur = a + '|' + (b || ''); G.banAt = performance.now(); clearTimeout(G.banTo); G.banTo = setTimeout(banNext, G.banQ.length ? 1500 : 2600); };
const banNext = () => { G.banCur = ''; const n = G.banQ.shift(); if (n) banShow(n[0], n[1]); };
G.banner = (a, b) => {
  const k = a + '|' + (b || ''); if (k === G.banCur || G.banQ.some(x => x[2] === k)) return;
  if (!G.banCur) return banShow(a, b);
  if (G.banQ.length >= 3) G.banQ.shift(); G.banQ.push([a, b, k]);
  clearTimeout(G.banTo); G.banTo = setTimeout(banNext, Math.max(0, G.banAt + 1500 - performance.now()));
};
G.feed = html => { const f = $('feed'), d = document.createElement('div'); d.innerHTML = html; f.prepend(d); while (f.children.length > 3) f.lastChild.remove(); setTimeout(() => d.remove(), 6500); };
/* textos curtos que sobem da cabeça do herói e somem rápido */
G.pops = [];
G.pop = (txt, col = '#fff3d6') => { if (G.pops.length > 4) G.pops.shift(); G.pops.push({ txt, col, t: 0, life: 1.1 }); };
G.xpPop = n => { const last = G.pops.find(p => p.xp && p.t < .6); if (last) { last.n += n; last.t = 0; last.txt = `+${fmt(last.n)} XP`; } else G.pops.push({ xp: 1, n, txt: `+${fmt(n)} XP`, col: '#a8e6ff', t: 0, life: .9 }); };
G.bagPulse = () => { const b = document.querySelector('[data-open="bag"]'); if (!b) return; b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); };
G.loot = (id, n) => { const d = itemDef(id); if (d) { G.pop(`+${n} ${itemName(id)}`); G.bagPulse(); } };

/* ---------- controles de toque ---------- */
function setupControls() {
  const tz = $('touch'), jb = $('joy'), jk = $('knob'); let cam = null;
  tz.addEventListener('pointerdown', e => {
    G.audioUnlock && G.audioUnlock();
    if (G.mode !== 'play') return;
    /* PC: botão esquerdo do mouse ataca (segurar repete), direito esquiva; o joystick fica só para toque */
    if (e.pointerType === 'mouse') { if (G.panel || !$('dialog').hidden) return; if (e.button === 2) dodge(); else if (e.button === 0) { G.atkHeld = true; tryCast('basic'); } return; }
    if (e.clientX < innerWidth * .46 && G.joy.id === null) { G.joy.id = e.pointerId; G.joy.x0 = e.clientX; G.joy.y0 = e.clientY; jb.classList.add('live'); jb.style.left = e.clientX + 'px'; jb.style.top = e.clientY + 'px'; jk.style.transform = ''; }
    tz.setPointerCapture(e.pointerId);
  });
  tz.addEventListener('pointermove', e => {
    if (e.pointerId !== G.joy.id) return;
    let dx = e.clientX - G.joy.x0, dy = e.clientY - G.joy.y0; const l = Math.hypot(dx, dy), R = 48;
    if (l > R) { dx *= R / l; dy *= R / l; } G.joy.x = dx / R; G.joy.y = dy / R; jk.style.transform = `translate(${dx}px,${dy}px)`;
  });
  const end = e => { if (e.pointerId === G.joy.id) { G.joy.id = null; G.joy.x = G.joy.y = 0; jb.classList.remove('live'); jb.style.left = jb.style.top = ''; jk.style.transform = ''; } };
  tz.addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && e.button === 0) G.atkHeld = false; end(e); }); tz.addEventListener('pointercancel', end);
  tz.addEventListener('contextmenu', e => e.preventDefault());
  const hold = (el, down, up) => { el.addEventListener('pointerdown', e => { e.preventDefault(); G.audioUnlock && G.audioUnlock(); down(); }); if (up) ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, up)); };
  hold($('bAtk'), () => { G.atkHeld = true; tryCast('basic'); }, () => G.atkHeld = false);
  document.querySelectorAll('.sk').forEach((b, i) => hold(b, () => { const id = skillSlots()[i]; if (id) tryCast(id); }));
  hold($('bDodge'), dodge);
  hold($('bAct'), () => interact(G.inter));
  hold($('pH'), () => usePotion('pocao_vida')); hold($('pM'), () => usePotion('pocao_energia'));
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => G.openPanel(b.dataset.open)));
  $('trBtn').addEventListener('click', () => G.toggleTracker());
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    G.keys[e.code] = true; if (G.mode !== 'play') return;
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'Escape') { if (G.panel || !$('dialog').hidden) G.closeAll(); else G.openPanel('menu'); return; }
    if (G.panel || !$('dialog').hidden) return;
    if (e.code === 'Space' || e.code === 'KeyJ') { G.atkHeld = true; tryCast('basic'); }
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 }[e.code]; if (n !== undefined) { const id = skillSlots()[n]; if (id) tryCast(id); }
    if (e.code === 'KeyK' || e.code === 'ShiftLeft') dodge();
    if (e.code === 'KeyE' || e.code === 'KeyF') interact(G.inter);
    if (e.code === 'KeyH') usePotion('pocao_vida'); if (e.code === 'KeyG') usePotion('pocao_energia');
    if (e.code === 'KeyB' || e.code === 'KeyI') G.openPanel('bag'); if (e.code === 'KeyC' || e.code === 'KeyT') G.openPanel('char'); if (e.code === 'KeyQ') G.openPanel('quests'); if (e.code === 'KeyM') G.openPanel('map'); if (e.code === 'KeyL') G.toggleTracker();
  });
  addEventListener('keyup', e => { G.keys[e.code] = false; if (e.code === 'Space' || e.code === 'KeyJ') G.atkHeld = false; });
  addEventListener('blur', () => { for (const k in G.keys) G.keys[k] = false; G.atkHeld = false; });
}
/* botões 1–5: o que o jogador escolheu (P.bar); vagas dos 4 primeiros mostram as habilidades iniciais ainda trancadas */
function skillSlots() { const c = CLASSES[P.cls], s = (P.bar || []).slice(0, 5); while (s.length < 5) s.push(null); const pool = c.slots.filter(id => !s.includes(id) && !rankOf(id)); for (let i = 0; i < 4; i++) if (!s[i]) s[i] = pool.shift() || null; return s; }

/* ---------- HUD ---------- */
function renderActions() {
  const c = CLASSES[P.cls];
  $('bAtk').innerHTML = ic(c.basic.icon, 'big') + '<em></em>';
  const slots = skillSlots();
  document.querySelectorAll('.sk').forEach((b, i) => { const id = slots[i]; b.hidden = !id; if (!id) return; b.innerHTML = ic(SK[id].icon) + '<em></em><small></small><span class="lk">' + ic('B:193') + '</span>'; b.title = SK[id].name; b.setAttribute('aria-label', SK[id].name); });
  $('bDodge').innerHTML = ic('botas_couro') + '<small>Esquiva</small>';
  $('pH').innerHTML = ic('i_LifePot') + '<b></b>'; $('pM').innerHTML = ic('i_WaterPot') + '<b></b>';
  $('pcrest').innerHTML = ic(c.sprite, 'big') + '<b id="lvB"></b>'; hudKey = '';
  document.documentElement.style.setProperty('--btn', G.settings.btn);
}
let hudKey = '';
function updateHUD() {
  const k = [Math.ceil(P.hp), Math.floor(P.mp), P.xp, P.lvl, P.points, P.free, P.st.hp, P.st.mp, Math.round(P.barr || 0)].join();
  if (k !== hudKey) {
    hudKey = k;
    $('hpF').style.width = (100 * P.hp / P.st.hp) + '%'; $('hpT').textContent = `${Math.ceil(P.hp)} / ${P.st.hp}`; $('hpB').style.width = (P.cls === 'mag' ? Math.min(100, 100 * (P.barr || 0) / P.st.hp) : 0) + '%';
    $('mpF').style.width = (100 * P.mp / P.st.mp) + '%'; $('mpT').textContent = `${Math.floor(P.mp)} / ${P.st.mp}`;
    $('xpF').style.width = (P.lvl >= MAXL ? 100 : 100 * P.xp / xpNeed(P.lvl)) + '%'; $('lvB').textContent = P.lvl;
    const pts = P.points + P.free; const d = $('dotChar'); d.hidden = !pts; d.textContent = pts;
  }
  /* primeiros minutos: o botão Herói pisca e um aviso ensina a gastar o ponto de habilidade (as habilidades aparecem com cadeado) */
  const learnHint = P.points > 0 && P.lvl <= 3; $('dotChar').parentElement.classList.toggle('pulse', learnHint);
  if (learnHint && !G.ptsHint && (P.play || 0) > 8 && G.map.id !== 'vila') { G.ptsHint = 1; G.toast('Você tem ponto de habilidade: toque em Herói › Árvore e aprenda sua primeira habilidade.'); }
  const b = CLASSES[P.cls].basic; $('bAtk').style.setProperty('--cd', (P.cds.basic || 0) / ((P.cdMax && P.cdMax.basic) || b.cd / P.st.aspd));
  const mlB = 'M' + mastery('basic').l; const emB = $('bAtk').querySelector('em'); if (emB.textContent !== mlB) emB.textContent = mlB;
  const slots = skillSlots();
  document.querySelectorAll('.sk').forEach((el, i) => {
    const id = slots[i]; if (!id) return;
    const r = rankOf(id), cd = P.cds[id] || 0, cost = skillCost(id);
    el.style.setProperty('--cd', r ? cd / ((P.cdMax && P.cdMax[id]) || SK[id].cd * mCd(id)) : 0);
    el.classList.toggle('locked', !r); el.classList.toggle('nomp', !!r && P.mp < cost);
    const em = el.querySelector('em'), ml = r ? 'M' + mastery(id).l : ''; if (em.textContent !== ml) em.textContent = ml;
    const sm = el.querySelector('small'); if (sm.textContent !== String(cost)) sm.textContent = cost;
  });
  $('bDodge').style.setProperty('--cd', Math.max(0, P.dodgeCd) / (P.dodgeMax || 3.2));
  const ph = $('pH').querySelector('b'), pm = $('pM').querySelector('b'); ph.textContent = P.bag.pocao_vida || 0; pm.textContent = P.bag.pocao_energia || 0;
  $('pH').style.setProperty('--cd', Math.max(0, G.potCd || 0) / POT_CD); $('pM').style.setProperty('--cd', Math.max(0, G.potCd || 0) / POT_CD);
  // interação
  const o = G.inter, L = interactLabel(o), ba = $('bAct');
  if (L) { const key = L.icon + L.text; if (ba.dataset.k !== key) { ba.dataset.k = key; ba.innerHTML = ic(L.icon) + `<small>${esc(L.text)}</small>`; } ba.hidden = false; } else ba.hidden = true;
  // buffs
  const bf = [];
  for (const sl of ['food', 'drink']) { const x = P.buffs[sl]; if (x && x.t > 0) bf.push(`<span class="bf" title="${esc(DISHES[x.id].name)}">${ic(DISHES[x.id].icon)}<i>${Math.ceil(x.t / 60)}m</i></span>`); }
  if (P.sbuff.grito > 0) bf.push(`<span class="bf">${ic('T:95')}<i>${Math.ceil(P.sbuff.grito)}</i></span>`);
  if (P.sbuff.egide > 0) bf.push(`<span class="bf">${ic('D:101')}<i>${Math.ceil(P.sbuff.egide)}</i></span>`);
  if (P.sbuff.furia > 0) bf.push(`<span class="bf">${ic('D:107')}<i>${Math.ceil(P.sbuff.furia)}</i></span>`);
  const S = P.status; if (S.poison) bf.push(`<span class="bf bad">${ic('veneno')}<i>×${S.poison.stacks}</i></span>`); if (S.burn) bf.push(`<span class="bf bad">${ic('fogueira')}</span>`); if (S.slow > 0) bf.push(`<span class="bf bad">${ic('cristal_lodo')}<i>lento</i></span>`); if (S.root > 0) bf.push(`<span class="bf bad">${ic('teia')}<i>preso</i></span>`); if (S.silence > 0) bf.push(`<span class="bf bad">${ic('essencia_sombria')}<i>mudo</i></span>`);
  const bh = bf.join(''); if ($('buffs').dataset.h !== bh) { $('buffs').dataset.h = bh; $('buffs').innerHTML = bh; }
  // canalização
  const c = G.channel, ch = $('chan'); if (c) { ch.hidden = false; $('chanT').textContent = c.label; $('chanF').style.width = (100 * c.t / c.dur) + '%'; } else ch.hidden = true;
  // chefe
  const near = o => o && !o.dead && Math.hypot(o.x - P.x, o.y - P.y) < 260, bb = $('bossbar'), bs = near(G.boss) ? G.boss : near(G.named) ? G.named : null; const show = !!bs; // chefe ou alvo nomeado (Quadro de Caçadas, caçada, Guaxinim Dourado)
  if (G._bossOn !== !!show) { G._bossOn = !!show; document.body.classList.toggle('bossOn', G._bossOn); }
  bb.hidden = !show; if (show) { const bt = `${esc(bs.def.name)}${bs.invuln ? ' · protegido' : ''}${bs.soaked > 0 ? ' · encharcado' : ''} <span style="color:${MTYPE[bs.def.tp][1]}">● ${MTYPE[bs.def.tp][0]}</span>`; if ($('bossN').dataset.t !== bt) { $('bossN').dataset.t = bt; $('bossN').innerHTML = bt; } $('bossF').style.width = (100 * bs.hp / bs.maxhp) + '%'; $('bossP').style.width = bs.postureMax ? (100 * bs.posture / bs.postureMax) + '%' : '0%'; }
  // relógio e sequência
  const night = isNight(); $('clock').innerHTML = ic(night ? 'flor_lunar' : 'T:93') + `<span title="${esc(G.map.name)}">${esc(G.map.name.split(' ')[0])}</span>`;
  const sk = $('streak'); if (G.streak.t > 0 && G.streak.n > 2) { sk.hidden = false; sk.textContent = `Sequência ×${G.streak.n}  +${Math.min(15, G.streak.n - 1)}% XP`; } else sk.hidden = true;
}
function renderTracker() {
  const lines = [];
  for (const [id, a] of Object.entries(P.quests.active)) {
    const q = questDef(id); if (!q) continue; const done = questDone(id);
    lines.push(`<div class="tq${done ? ' ok' : ''}"><b>${esc(q.title)}</b>${done ? `<span>Volte para ${esc(NPCS[q.giver].name)}</span>` : q.obj.map((o, i) => a.p[i] < o.n ? `<span>${esc(o.label)} ${a.p[i]}/${o.n}</span>` : '').join('')}</div>`);
    if (lines.length >= 2) break;
  }
  for (const c of P.contracts.active) { if (lines.length >= 3) break; lines.push(`<div class="tq${c.prog >= c.n ? ' ok' : ''}"><b>Contrato</b><span>${esc(c.label)} ${c.prog}/${c.n}</span></div>`); }
  for (const hu of (P.bounty && P.bounty.list) || []) { if (lines.length >= 4) break; if (hu.st === 'active' || hu.st === 'killed') lines.push(`<div class="tq${hu.st === 'killed' ? ' ok' : ''}"><b>Caçada</b><span>${esc(hu.name)} · ${hu.st === 'killed' ? 'volte à Caçadora Vera' : esc(REGIONS[hu.reg].name)}</span></div>`); }
  if (P.pend && P.pend.length && lines.length < 5) lines.push(`<div class="tq ok"><b>Recompensa</b><span>Escolha 1 de 3: abra Missões</span></div>`);
  if (!lines.length) { const av = QUESTS.find(q => questAvailable(q) && (!q.lvl || q.lvl <= P.lvl)); if (av) lines.push(`<div class="tq"><b>Nova missão</b><span>Fale com ${esc(NPCS[av.giver].name)} na vila</span></div>`); }
  /* ajuste 6/12/2026 (item 4): lista recolhível atrás do botão "Missões N"; progresso aparece numa linha por 3 s */
  const n = Object.keys(P.quests.active).length + P.contracts.active.length, ready = Object.keys(P.quests.active).some(id => questDef(id) && questDone(id)) || P.contracts.active.some(c => c.prog >= c.n);
  const b = $('trBtn'), lbl = n ? `Missões ${n}` : 'Missões'; if ($('trN').textContent !== lbl) $('trN').textContent = lbl; b.classList.toggle('ready', ready);
  b.hidden = !lines.length; const L = $('trList'); L.hidden = !G.trOpen || !lines.length;
  const h = lines.join(''); if (L.dataset.h !== h) { L.dataset.h = h; L.innerHTML = h; }
  // aviso rápido quando algo avança
  const prog = {};
  for (const [id, a] of Object.entries(P.quests.active)) { const q = questDef(id); if (!q) continue; q.obj.forEach((o, i) => { prog['q' + id + i] = [a.p[i], o.n, questDone(id) ? `${q.title}: volte para ${NPCS[q.giver].name}` : `${o.label} ${Math.min(a.p[i], o.n)}/${o.n}`, questDone(id)]; }); }
  P.contracts.active.forEach((c, i) => { prog['c' + c.label + i] = [c.prog, c.n, c.prog >= c.n ? `Contrato pronto: ${c.label}` : `${c.label} ${c.prog}/${c.n}`, c.prog >= c.n]; });
  const prev = G.trProg; G.trProg = prog;
  if (prev && !G.trOpen) for (const [k, v] of Object.entries(prog)) if (prev[k] && v[0] > prev[k][0]) {
    const f = $('trFlash'); f.hidden = false; f.textContent = v[2]; f.classList.toggle('ok', v[3]); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; clearTimeout(G.trFT); G.trFT = setTimeout(() => { f.hidden = true; }, 3000); break;
  }
}
G.toggleTracker = () => { G.trOpen = !G.trOpen; $('trFlash').hidden = true; renderTracker(); };

/* ---------- sobreposição: números, barras, nomes ---------- */
const ov = () => $('ov');
let OX = null, ODPR = 1;
function resizeOverlay() { const c = ov(); ODPR = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * ODPR; c.height = innerHeight * ODPR; OX = c.getContext('2d'); }
function drawOverlay(dt) {
  if (!OX) resizeOverlay(); const x = OX; x.setTransform(ODPR, 0, 0, ODPR, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight);
  if (G.mode !== 'play' || !G.scene) return;
  const cam = G.scene.cameras.main, z = cam.zoom / G.dpr, wv = cam.worldView;
  const S = (wx, wy) => ({ x: (wx - wv.x) * z, y: (wy - wv.y) * z, ok: wx > wv.x - 40 && wx < wv.right + 40 && wy > wv.y - 40 && wy < wv.bottom + 60 });
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const font = s => `${Math.round(Math.max(12, s * .85))}px Pixelify, monospace`; // mínimo 12 px na tela do celular
  const label = (t, X, Y, col, s = 16, stroke = '#1d1320') => { t = noLig(t); x.font = font(s); x.lineWidth = 4; x.strokeStyle = stroke; x.strokeText(t, X, Y); x.fillStyle = col; x.fillText(t, X, Y); };
  // NPCs e estações
  const m = G.map;
  for (const n of m.npcs) {
    const s = S(n.x * 16 + 8, n.y * 16); if (!s.ok) continue;
    const mark = npcMark(n.id);
    if (mark) label(mark, s.x, s.y - 20 * z + Math.sin(G.time * 5) * 3, mark === '?' ? '#7bd389' : '#feae34', 30);
    if (Math.hypot(n.x * 16 - P.x, n.y * 16 - P.y) < 70) label(NPCS[n.id].name, s.x, s.y - 2, '#fff3d6', 14);
  }
  for (const st of m.stations) { if (Math.hypot(st.x * 16 - P.x, st.y * 16 - P.y) > 60) continue; const s = S(st.x * 16 + 8, st.y * 16); label(st.key === 'quadro' ? 'Quadro de Contratos' : STATIONS[st.key].name, s.x, s.y - 2, '#feae34', 14); }
  for (const sg of m.signs) { if (Math.hypot(sg.x * 16 - P.x, sg.y * 16 - P.y) > 110) continue; const s = S(sg.x * 16 + 8, sg.y * 16 + 8); label('→ ' + sg.text, s.x, s.y, '#fff3d6', 16); label(sg.sub, s.x, s.y + 16, '#feae34', 13); }
  if (m.plots.length) m.plots.forEach((p, i) => { const st = plotState(i); if (st.empty || Math.hypot(p.x * 16 - P.x, p.y * 16 - P.y) > 90) return; const s = S(p.x * 16 + 8, p.y * 16); label(st.f >= 1 ? 'Pronto!' : `${Math.ceil(st.left / 60)} min`, s.x, s.y, st.f >= 1 ? '#7bd389' : '#fff3d6', 12); });
  // monstros: nome só do mais próximo (e de elites/raros) para não empilhar rótulos sobre o herói
  let near = null, nd = 120; for (const mb of G.mobs) { if (mb.dead || mb.state === 'hidden' || mb === G.boss) continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < nd) { nd = d; near = mb; } }
  let nearE = null, ne = 230; for (const mb of G.mobs) { if (mb.dead || mb.state === 'hidden' || !mb.elite) continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < ne) { ne = d; nearE = mb; } } // só o elite mais próximo ganha nome (vários empilhavam)
  for (const mb of G.mobs) {
    if (mb.dead || !mb.sprite.visible || mb.state === 'hidden') continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d > 230 || mb === G.boss) continue;
    if (!(mb.hp < mb.maxhp || mb.state !== 'idle' || d < 90 || mb.elite || mb.def.rare)) continue;
    const s = S(mb.x, mb.y - mb.h - 3); if (!s.ok) continue;
    const w = Math.max(28, mb.r * 3.4 * z * .55), f = clamp(mb.hp / mb.maxhp, 0, 1);
    x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - w / 2 - 1, s.y - 1, w + 2, 6);
    x.fillStyle = mb.state === 'wind' ? '#feae34' : '#e84537'; x.fillRect(s.x - w / 2, s.y, w * f, 4);
    if (mb.postureMax) { x.fillStyle = '#c0cbdc'; x.fillRect(s.x - w / 2, s.y + 5, w * mb.posture / mb.postureMax, 2); }
    if (mb === near || mb === nearE || mb.def.rare) { const dl = mb.lvl - P.lvl, col = mb.elite || mb.def.rare ? '#feae34' : dl >= 5 ? '#ff6a5a' : dl >= 3 ? '#ffb547' : dl <= -4 ? '#9a9aa6' : '#fff3d6'; const tx = `${mb.def.name} ${mb.lvl}${mb.elite ? ' · ' + Object.keys(mb.elite).map(a => AFFIX[a][0]).join(', ') : ''}`; label(tx, s.x, s.y - 3, col, 13); x.font = font(13); const tw = x.measureText(noLig(tx)).width; x.fillStyle = '#1d1320'; x.fillRect(s.x - tw / 2 - 11, s.y - 12, 8, 8); x.fillStyle = MTYPE[(mb.soaked > 0 ? 'agua' : mb.def.tp)][1]; x.fillRect(s.x - tw / 2 - 10, s.y - 11, 6, 6); }
  }
  // números flutuantes
  if (G.settings.nums) for (let i = G.floats.length - 1; i >= 0; i--) {
    const f = G.floats[i]; f.t += dt; if (f.t > f.life) { G.floats.splice(i, 1); continue; }
    const s = S(f.x + f.dx * f.t, f.y - f.t * 22); if (!s.ok) continue;
    x.globalAlpha = 1 - Math.pow(f.t / f.life, 2); label(f.txt, s.x, s.y, f.col, 18 * f.s * (1 + .3 * Math.max(0, .12 - f.t) / .12)); x.globalAlpha = 1;
  } else G.floats.length = 0;
  // XP e coletas: presos à cabeça do herói, sobem e somem
  const hs = S(P.x, P.y - 24);
  for (let i = G.pops.length - 1; i >= 0; i--) {
    const p = G.pops[i]; p.t += dt; if (p.t > p.life) { G.pops.splice(i, 1); continue; }
    const k = p.t / p.life, row = G.pops.length - 1 - i;
    x.globalAlpha = k < .6 ? 1 : 1 - (k - .6) / .4; label(p.txt, hs.x, hs.y - row * 15 - k * 16, p.col, p.xp ? 20 : 15); x.globalAlpha = 1;
  }
  if (P.casting) { const c = P.casting, s = S(P.x, P.y + 4), w = 40; x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - w / 2 - 1, s.y - 1, w + 2, 7); x.fillStyle = '#b9b2ff'; x.fillRect(s.x - w / 2, s.y, w * Math.min(1, c.t / c.T), 5); label(SK[c.id].name, s.x, s.y + 18, '#e4dcff', 12); }
  offscreenArrows(x, S, wv, z);
  advOverlay(x, S, z, label); // setas e marcas das missões com mecânica, eventos e alvos do Quadro
}
/* setas na borda: inimigos fora da tela que estão atacando o herói */
function offscreenArrows(x, S, wv, z) {
  const W = innerWidth, H = innerHeight;
  for (const m of G.mobs) {
    if (m.dead || m.state === 'idle' || m.state === 'return' || m.state === 'hidden' || m.dp > 320) continue;
    if (m.x > wv.x && m.x < wv.right && m.y > wv.y && m.y < wv.bottom) continue;
    const s = S(m.x, m.y - 6), cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx);
    const px = clamp(s.x, 26, W - 26), py = clamp(s.y, 60, H - 26);
    x.save(); x.translate(px, py); x.rotate(a); x.globalAlpha = m.state === 'wind' ? 1 : .75;
    x.fillStyle = m.state === 'wind' ? '#ff4d3d' : '#feae34'; x.strokeStyle = '#1d1320'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(12, 0); x.lineTo(-7, -8); x.lineTo(-3, 0); x.lineTo(-7, 8); x.closePath(); x.stroke(); x.fill(); x.restore();
  }
}
/* marca da missão sobre o NPC: '?' pronta para entregar, '!' nova, '…' só conversar */
function npcMark(id) { if (id === 'vera' && P.bounty && P.bounty.list.some(h => h.st === 'killed')) return '?'; const q = questsFor(id); return q.act.some(a => questDone(a.id) && (a.giver === id)) ? '?' : q.av.some(a => !a.lvl || a.lvl <= P.lvl) ? '!' : q.act.some(a => a.obj.some((o, i) => o.t === 'talk' && o.npc === id && P.quests.active[a.id].p[i] < o.n)) ? '…' : ''; }
const contractReady = () => P.contracts.active.some(c => c.prog >= c.n) || P.daily.list.some(c => !c.claimed && c.prog >= c.n);
/* minimapa */
let miniBase = null, miniId = null; // guarda o próprio mapa: a masmorra muda a cada entrada e tem o mesmo id
function drawMini() {
  const c = $('mini'), x = c.getContext('2d'), m = G.map, S = c.width;
  if (miniId !== m) {
    miniId = m; miniBase = document.createElement('canvas'); miniBase.width = m.w; miniBase.height = m.h; const b = miniBase.getContext('2d'), img = b.createImageData(m.w, m.h);
    const MC = { mina: { solid: [30, 32, 44], ground: [120, 96, 70], path: [120, 96, 70] }, templo: { solid: [40, 36, 46], ground: [150, 120, 84], path: [150, 120, 84] }, deserto: { solid: [150, 96, 52], ground: [226, 160, 96], path: [244, 210, 150] }, vulcao: { water: [235, 110, 40], solid: [48, 40, 38], ground: [96, 84, 72], path: [120, 100, 80] } }[m.biome] || {};
    for (let i = 0; i < m.w * m.h; i++) { const col = m.water[i] ? MC.water || [70, 140, 200] : m.solid[i] ? MC.solid || (m.id === 'mina' ? [30, 32, 44] : [44, 86, 52]) : m.path[i] ? MC.path || [190, 150, 100] : MC.ground || (m.id === 'mina' ? [120, 96, 70] : [110, 170, 90]); img.data.set([...col, 255], i * 4); }
    b.putImageData(img, 0, 0);
  }
  const k = S / 44, cx = P.x / 16, cy = P.y / 16;
  x.imageSmoothingEnabled = false; x.fillStyle = '#1d1320'; x.fillRect(0, 0, S, S);
  x.drawImage(miniBase, cx - 22, cy - 22, 44, 44, 0, 0, S, S);
  const dot = (wx, wy, col, r = 2) => { const X = (wx / 16 - cx + 22) * k, Y = (wy / 16 - cy + 22) * k; if (X < 0 || Y < 0 || X > S || Y > S) return; x.fillStyle = col; x.fillRect(X - r, Y - r, r * 2, r * 2); };
  for (const e of m.exits) dot(e.x * 16, e.y * 16, '#feae34', 4);
  if (m.waystone) dot(m.waystone.x * 16, m.waystone.y * 16, '#75e3ff', 3);
  if (m.dgIn) dot(m.dgIn.x * 16, m.dgIn.y * 16, '#ff8a3a', 3); if (m.dgOut) dot(m.dgOut.x * 16, m.dgOut.y * 16, '#75e3ff', 3); if (m.dgOut2) dot(m.dgOut2.x * 16, m.dgOut2.y * 16, '#75e3ff', 3);
  for (const Lv of m.levers || []) if (!Lv.on) dot(Lv.x * 16, Lv.y * 16, '#9fe2ff', 2); for (const c of m.chests || []) if (!c.open) dot(c.x * 16, c.y * 16, '#feae34', 3);
  /* missões no minimapa (ajuste 6/12): verde piscando = pronta para entregar; amarelo = missão nova */
  const blink = Math.sin(G.time * 4) > -.3;
  for (const n of m.npcs) { const q = npcMark(n.id); if (q === '?') { if (blink) dot(n.x * 16, n.y * 16, '#3fe06a', 4); } else if (q === '!') dot(n.x * 16, n.y * 16, '#feae34', 3); else dot(n.x * 16, n.y * 16, '#fff3d6', 2); }
  for (const st of m.stations) if (st.key === 'quadro' && contractReady() && blink) dot(st.x * 16, st.y * 16, '#3fe06a', 4);
  for (const mb of G.mobs) if (!mb.dead && mb.state !== 'hidden') dot(mb.x, mb.y, mb.def.boss ? '#ff00ff' : mb.phylOf ? '#b070ff' : mb.elite || mb.def.rare ? '#feae34' : mb.state !== 'idle' ? '#ff4a3a' : '#e8a0a0', mb.def.boss ? 4 : mb.phylOf ? 3 : 2);
  if (m.arena && !G.boss) dot(m.arena.x * 16, m.arena.y * 16, '#9b4ca3', 3);
  x.fillStyle = '#fff'; x.fillRect(S / 2 - 3, S / 2 - 3, 6, 6); x.strokeStyle = '#1d1320'; x.strokeRect(S / 2 - 3, S / 2 - 3, 6, 6);
}

/* ---------- painéis ---------- */
G.panel = null; let pArg = null, pTab = {};
G.openPanel = (k, arg) => {
  if (G.mode !== 'play' || P.dead) return;
  G.cancelChannel('silent'); G.panel = k; pArg = arg; G.paused = true; G.atkHeld = false; G.joy.id = null; G.joy.x = G.joy.y = 0;
  $('dialog').hidden = true; $('panel').hidden = false; document.body.classList.add('pop'); renderPanel(); sfx('open');
};
G.closeAll = () => { document.body.classList.remove('pop'); G.panel = null; $('panel').hidden = true; $('dialog').hidden = true; if (G.mode === 'play') G.paused = false; sfx('close'); renderTracker(); };
function renderPanel() {
  const body = $('pBody'), sc = body.scrollTop;
  const f = { bag: pBag, char: pChar, quests: pQuests, map: pMap, menu: pMenu, station: pStation, contracts: pContracts, shop: pShop, plot: pPlot, dungeon: pDungeon, dgend: pDgEnd, choice: pChoice, hunts: pHunts }[G.panel];
  if (f) f(); body.scrollTop = sc;
}
const tabs = (key, list) => { const cur = pTab[key] || list[0][0]; pTab[key] = cur; return `<div class="tabs">${list.map(([k, l]) => `<button type="button" class="tab${cur === k ? ' on' : ''}" data-tab="${key}:${k}">${l}</button>`).join('')}</div>`; };
const head = (t, sub) => { $('pTitle').textContent = t; $('pSub').innerHTML = sub || `${ic('T:93')} ${fmt(P.gold)}`; };
const matChips = (cost, mult = 1) => Object.entries(cost).map(([k, v]) => { const h = P.bag[k] || 0, n = v * mult; return `<span class="chip${h < n ? ' miss' : ''}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ${h}/${n}</span>`; }).join('');
/* diferença de atributos entre dois itens (verde sobe, vermelho desce) */
const statDiff = (s, cs) => [...new Set([...Object.keys(s), ...Object.keys(cs)])].map(k => { const v = (s[k] || 0) - (cs[k] || 0); if (Math.abs(v) < .001) return ''; return `<span class="${v > 0 ? 'up' : 'dn'}">${v > 0 ? '+' : ''}${['crit', 'spd', 'ls'].includes(k) ? (v * 100).toFixed(1) + '%' : k === 'mpr' ? v.toFixed(1) : Math.round(v)} ${stName[k]}</span>`; }).join(' ');
/* forja: compara a peça (qualidade Comum, sem aprimoramento) com a equipada no mesmo espaço */
const forgeCmp = g => { const cur = itemByUid(P.eq[g.slot]); if (!cur) return '<div class="sts small"><span class="up">Espaço vazio: qualquer peça ajuda</span></div>'; const d = statDiff(g.st, gearStats(cur)); return `<div class="sts small">Comum × equipado: ${d || 'igual'}</div>`; };
function gearCard(it, actions) {
  const g = GEAR[it.key], cur = itemByUid(P.eq[g.slot]); const s = gearStats(it), cs = cur && cur !== it ? gearStats(cur) : null;
  const diff = cs ? statDiff(s, cs) : '';
  const ns = socketCount(it), gems = ns ? `<div class="chips">${[...Array(ns).keys()].map(i => { const gm = it.gems && it.gems[i]; return gm ? `<span class="chip">${ic(ITEMS[gm].icon)}${esc(ITEMS[gm].name)}</span>` : '<span class="chip miss">◇ encaixe livre</span>'; }).join('')}</div>` : '';
  const extra = (g.unique ? `<div class="meta uq">Único de ${esc(MOBS[g.unique].name)}: ${esc(UNIQ_FX[g.fx])}</div>` : '') + (it.perks && it.perks.length ? `<div class="meta">${it.perks.map((p, i) => (it.plus || 0) >= 3 * (i + 1) ? `<b>${PERKS[p].name}</b> ${PERKS[p].desc}` : `<s>${PERKS[p].name}</s> (inativo até +${3 * (i + 1)})`).join(' · ')}</div>` : '') + (g.sx ? sxCardInfo(g) : '') + (g.set ? `<div class="meta set">${esc(setName(g.set))}: 2 peças ${stList(SET_FAM[g.setFam].b2(g.tier))} · 3 peças ${stList(Object.fromEntries(Object.entries(SET_FAM[g.setFam].b3(g.tier)).filter(([k]) => k !== 'setPerk')))}, ${esc(SET_FAM[g.setFam].perk)}</div>` : '');
  return `<div class="card">${ic(g.icon, 'big fr ' + (g.unique ? 'fu' : 'f' + it.q))}<div class="cb"><h4 class="${g.unique ? 'qu' : QUALITY[it.q][2]}">${it.lock ? ic('i_SilverKey', 'lk') : ''}${esc(g.name)}${it.plus ? ' +' + it.plus : ''}</h4><div class="meta">${QUALITY[it.q][0]} · ${SLOTS.find(s => s[0] === g.slot)[1]} · Nv ${g.lvl}${g.cls ? ' · ' + CLASSES[g.cls].name : ''}</div><div class="sts">${stList(s)}</div>${diff ? `<div class="sts small">${diff}</div>` : ''}${gems}${extra}<div class="row">${actions}</div></div></div>`;
}
/* grupos da aba Materiais (ajuste 10/12/2026, item 7) */
const BOSS_MATS = ['coroa_gosma', 'glandula', 'coracao_golem', 'olho_mae', 'filacterio', 'essencia_antiga', 'fragmento_reliquia', 'pedra_protecao', 'olho_ciclope', 'coracao_brasa'];
const MAT_GROUPS = [
  ['Relíquias de chefe e especiais', k => BOSS_MATS.includes(k)],
  ['Ingredientes', k => ITEMS[k].cat === 'ing'],
  ['Minérios e lingotes', k => /^(pedra|cobre|ferro|prata|cristal|runico|ouro|obsidiana)$|^lingote_/.test(k)],
  ['Madeiras e tábuas', k => /^(madeira|carvalho)|^tabua/.test(k)],
  ['Fibras, tecidos e couros', k => /^(algodao|linho|teia|escama|pele_lobo)$|^(tecido_|couro)/.test(k)],
  ['Partes de monstros', () => true]
];
const matGroup = k => (MAT_GROUPS.find(([, t]) => t(k)) || MAT_GROUPS[MAT_GROUPS.length - 1])[0];
/* para que serve cada material: receitas, pratos e aprimoramento */
let USES = null;
function matUses(id) {
  if (!USES) {
    USES = {}; const add = (k, txt) => { const l = USES[k] = USES[k] || []; if (!l.includes(txt)) l.push(txt); };
    for (const r of Object.values(RECIPES)) { const nm = r.gear ? GEAR[r.out].name : r.tool ? `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}` : ITEMS[r.out] ? ITEMS[r.out].name : r.out; for (const k of Object.keys(r.cost)) add(k, `${nm} (${STATIONS[r.station] ? STATIONS[r.station].name : r.station})`); }
    for (const d of Object.values(DISHES)) for (const k of Object.keys(d.ing)) add(k, `${d.name} (Cozinha)`);
    for (const g of Object.values(GEAR)) if (g.mat) add(g.mat, g.unique ? 'aprimorar equipamentos únicos (Forja)' : 'aprimorar equipamentos (Forja)');
    add('pedra_protecao', 'garantir um aprimoramento sem risco (Forja)');
  }
  return USES[id] || [];
}
function pBag() {
  head('Bolsa', `${ic('T:93')} ${fmt(P.gold)} · ${ic('i_SilverCoin')} ${P.marks || 0} Marcas`); const t = pTab.bag || 'eq';
  let h = tabs('bag', [['eq', 'Equipamento'], ['it', 'Itens'], ['mat', 'Materiais'], ['col', 'Coleção']]);
  if (t === 'eq') {
    h += '<div class="grid2"><section><h3>Equipado</h3><div class="slots">';
    for (const [s, l] of SLOTS) { const it = itemByUid(P.eq[s]); h += `<button type="button" class="slot" data-uneq="${s}">${it ? ic(GEAR[it.key].icon, 'fr ' + (GEAR[it.key].unique ? 'fu' : 'f' + it.q)) : '<span class="ico empty"></span>'}<span><i>${l}</i><b class="${it ? QUALITY[it.q][2] : ''}">${it ? esc(GEAR[it.key].name) + (it.plus ? ' +' + it.plus : '') : 'Vazio'}</b><small>${it ? stList(gearStats(it)) : 'Forje na vila'}</small></span></button>`; }
    h += `</div><p class="note">Toque num item equipado para removê-lo. A arma não pode ficar vazia.</p><h3>Ferramentas</h3><div class="chips">${Object.entries(TOOLS).map(([k, T]) => `<span class="chip">${ic(T.icon)}${P.tools[k] ? `${T.name} ${T.tiers[P.tools[k] - 1]}` : `${T.name}: não tem`}</span>`).join('')}</div></section><section><h3>Guardados (${P.gear.filter(g => !Object.values(P.eq).includes(g.uid)).length})</h3><div class="cards">`;
    const free = P.gear.filter(g => !Object.values(P.eq).includes(g.uid)).sort((a, b) => GEAR[b.key].tier - GEAR[a.key].tier);
    if (!free.length) h += '<p class="note">Nada guardado. Forje equipamentos na vila ou derrote elites e chefes.</p>';
    const inf = inferiorGear(); if (inf.length) h += `<div class="row">${btn(`Desmontar inferiores (${inf.length})`, 'data-salvinf="1"', 'ghost')}<span class="note">Comum ou Bom, 5+ níveis abaixo do seu. Nunca mexe em conjunto, único, aprimorado ou trancado.</span></div>`;
    for (const it of free) { const g = GEAR[it.key], ok = (!g.cls || g.cls === P.cls) && P.lvl >= g.lvl; h += gearCard(it, btn('Equipar', `data-eq="${it.uid}"`, '', !ok) + (g.cost && !it.lock ? btn('Desmontar', `data-salv="${it.uid}"`, 'ghost') : '') + btn(it.lock ? 'Destrancar' : 'Trancar', `data-lock="${it.uid}"`, 'ghost sm')); }
    h += '</div></section></div>';
  } else if (t === 'col') { h += sxCollection();
  } else if (t === 'it') {
    const keys = Object.keys(P.bag).filter(k => { const d = itemDef(k); return d && ['pot', 'dish', 'misc', 'seed'].includes(d.cat); });
    h += '<div class="cards">';
    if (!keys.length) h += '<p class="note">Sem itens usáveis. Poções vêm da alquimia ou da loja; pratos, da cozinha.</p>';
    for (const k of keys) { const d = itemDef(k); const act = d.cat === 'pot' ? btn('Usar', `data-use="${k}"`) : d.cat === 'dish' ? btn('Comer', `data-eat="${k}"`) : k === 'kit_fogueira' ? btn('Acender aqui', 'data-fire="1"') : ''; h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(itemName(k))} ×${P.bag[k]}</h4><div class="meta">${esc(d.desc || (d.cat === 'dish' ? DISHES[d.dish].txt + ` · ${Math.round(DISHES[d.dish].dur * FOODQ[d.q][2] / 60)} min${d.q ? ` · efeito ×${FOODQ[d.q][1]}` : ''}` : d.cat === 'seed' ? 'Plante nos canteiros da Fazendeira Ana.' : ''))}</div><div class="row">${act}</div></div></div>`; }
    h += '</div>';
  } else {
    const mats = Object.keys(P.bag).filter(k => { const d = itemDef(k); return d && (d.cat === 'mat' || d.cat === 'ing'); }).sort((a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name));
    if (!mats.length) h += '<p class="note">Colete recursos e derrote monstros.</p>';
    const sel = pTab.mat && P.bag[pTab.mat] ? pTab.mat : null;
    if (sel) { const d = ITEMS[sel], v = Math.floor(d.value * SELL), u = matUses(sel); h += `<div class="card matd">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} ×${P.bag[sel]}</h4><div class="meta"><b>Serve para:</b> ${u.length ? esc(u.slice(0, 6).join(' · ')) + (u.length > 6 ? ` e mais ${u.length - 6}` : '') : 'vender na loja'}</div>${d.desc ? `<div class="meta">${esc(d.desc)}</div>` : ''}<div class="row">${v >= 1 ? btn(`Vender 1 (${v})`, `data-sell="${sel}" data-v="${v}"`) + btn(`Vender tudo (${v * P.bag[sel]})`, `data-sellall="${sel}" data-v="${v}"`, 'ghost') : ''}${btn('Fechar', 'data-mat=""', 'ghost sm')}</div><p class="note">A loja paga 25% e compra até ${sellCap()} de ouro por dia (hoje ainda ${sellRoom()}).</p></div></div>`; }
    for (const [gn, test] of MAT_GROUPS) {
      const ks = mats.filter(k => matGroup(k) === gn); if (!ks.length) continue;
      h += `<h3 class="mgrp">${gn}</h3><div class="chips mats">${ks.map(k => `<button type="button" class="chip${k === sel ? ' on' : ''}" data-mat="${k}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ×${P.bag[k]}</button>`).join('')}</div>`;
    }
  }
  $('pBody').innerHTML = h;
}
function pChar() {
  head(P.name, `${CLASSES[P.cls].name} · Nv ${P.lvl} · ${DIFFS[P.diff].name}${P.title ? ` · <span class="ttl">${esc(achvName(P.title))}</span>` : ''}`); const t = pTab.char || 'attr';
  let h = tabs('char', [['attr', `Atributos${P.free ? ` (${P.free})` : ''}`], ['tree', `Habilidades${P.points ? ` (${P.points})` : ''}`], ['prof', 'Profissões'], ['best', 'Bestiário'], ['achv', 'Conquistas']]);
  if (t === 'attr') {
    const A = P.st.A, S = P.st;
    h += `<div class="grid2"><section><h3>Atributos · ${P.free} ponto(s) livre(s)</h3><div class="attrs">`;
    for (const [k, [n, d]] of Object.entries(ATTRS)) h += `<div class="attr"><b>${k}</b><span><i>${n}</i><small>${d}</small></span><em>${Math.round(A[k])}</em>${btn('+1', `data-attr="${k}"`, 'sm', !P.free)}${btn('+5', `data-attr5="${k}"`, 'sm ghost', P.free < 5)}</div>`;
    const cost = 40 * P.lvl;
    h += `</div><div class="row">${btn(`Redistribuir (${cost} ouro)`, 'data-respec="1"', 'ghost', P.gold < cost)}</div></section><section><h3>Combate</h3><dl class="stats">
      <div><dt>Vida</dt><dd>${S.hp}</dd></div><div><dt>${CLASSES[P.cls].res}</dt><dd>${S.mp}</dd></div>
      <div><dt>ATK (físico)</dt><dd>${Math.round(S.atk)}</dd></div><div><dt>ATKM (mágico)</dt><dd>${Math.round(S.atkm)}</dd></div>
      <div><dt>DEF (física)</dt><dd>${Math.round(S.def)}</dd></div><div><dt>RES (mágica)</dt><dd>${Math.round(S.res)}</dd></div>
      <div><dt>Crítico</dt><dd>${(S.crit * 100).toFixed(1)}%</dd></div><div><dt>Dano crítico</dt><dd>${Math.round(S.critDmg * 100)}%</dd></div>
      <div><dt>Vel. de ataque</dt><dd>${S.aspd.toFixed(2)}×</dd></div><div><dt>Movimento</dt><dd>${(S.spd / 16).toFixed(1)} m/s</dd></div>
      <div><dt>Esquiva</dt><dd>${(S.dodge * 100).toFixed(1)}%</dd></div><div><dt>Regeneração de ${CLASSES[P.cls].res.toLowerCase()}</dt><dd>${S.mpr.toFixed(2).replace('.', ',') + '/s' + (P.cls === 'mag' ? '' : ' +')}</dd></div>
      ${S.ls ? `<div><dt>Roubo de vida</dt><dd>${(S.ls * 100).toFixed(0)}%</dd></div>` : ''}<div><dt>XP</dt><dd>${fmt(P.xp)} / ${fmt(xpNeed(P.lvl))}</dd></div>
    </dl><p class="note">Dano físico usa ATK e é reduzido pela DEF do alvo. Dano mágico usa ATKM e é reduzido pela RES. ${P.cls === 'mag' ? 'Suas magias usam ATKM.' : 'Seus ataques usam ATK.'}${P.cls === 'esp' ? ' <b>Vigor (+):</b> além do valor por segundo, +4 a cada golpe que acerta e +2 a cada golpe recebido.' : P.cls === 'arq' ? ' <b>Foco (+):</b> além do valor por segundo, +1,5 a cada tiro básico que acerta (3 no crítico).' : ''}</p><p class="note"><b>Passiva de classe — ${esc(CLASSES[P.cls].passive[0])} (nível ${rankOf(CLASSES[P.cls].cp)}/${MAXR}):</b> ${esc(SK[CLASSES[P.cls].cp].desc(rankOf(CLASSES[P.cls].cp)))}</p></section></div>`;
  } else if (t === 'tree') {
    const tr = TREES[P.cls], C = CLASSES[P.cls]; let sel = pTab.node; if (!sel || !SK[sel] || !tr.some(o => o.id === sel)) sel = tr[0].id;
    const X = b => 26 + b * 30, Y = r => 42 + (r + 1) * 88 + (r >= 0 ? 36 : 0);
    let lines = ''; for (const n of tr) { const qs = n.req || (n.r === 0 ? [C.cp] : []); for (const q of qs) { const a = tr.find(o => o.id === q), on = rankOf(q) > 0 && rankOf(n.id) > 0; lines += `<line x1="${X(a.b)}%" y1="${Y(a.r)}" x2="${X(n.b)}%" y2="${Y(n.r)}" stroke="${on ? '#feae34' : '#a08a72'}" stroke-width="3" ${n.r === 0 ? 'stroke-dasharray="4 5"' : ''}/>`; } }
    h += `<div class="treewrap"><div class="tree" style="height:${Y(3) + 52}px"><svg class="lines">${lines}</svg>`;
    C.branches.forEach((nm, b) => h += `<span class="branch" style="left:${X(b)}%;top:${Y(0) - 62}px">${esc(nm)}</span>`);
    ['Nv 1', 'Nv 4', 'Nv 8', 'Nv 15'].forEach((l, i) => h += `<span class="tier" style="top:${Y(i) - 8}px">${l}</span>`);
    for (const n of tr) { const s = SK[n.id], r = rankOf(n.id), av = canLearn(n) === true; h += `<button type="button" class="node${s.passive ? ' pas' : ''}${n.key ? ' key' : ''}${r ? ' has' : ''}${av ? ' av' : ''}${sel === n.id ? ' sel' : ''}" data-node="${n.id}" style="left:${X(n.b)}%;top:${Y(n.r)}px"><span class="ring">${ic(s.icon)}</span><span class="nm">${esc(s.name)}</span><span class="rk">${r}/${MAXR}${!s.passive && r ? ' · M' + mastery(n.id).l : ''}</span></button>`; }
    h += '</div>';
    const n = tr.find(o => o.id === sel), s = SK[sel], r = rankOf(sel), can = canLearn(n);
    h += `<div class="detail"><span class="kind">${n.cp ? 'Passiva de classe' : s.passive ? 'Passiva' : `Ativa · ${s.cost} ${C.res.toLowerCase()} · recarga ${s.cd} s${CAST_T[sel] ? ` · conjuração ${castTime(sel).toFixed(2).replace('.', ',')} s (dá para andar)` : ''}${s.dmg ? ' · ' + (s.dmg === 'mag' ? 'dano mágico' : s.dmg === 'mista' ? 'dano misto' : 'dano físico') : ''}`}${n.key ? ' · habilidade-chave (só 1 por personagem)' : ''}</span><h4>${esc(s.name)}</h4><p>${esc(s.desc(Math.max(1, r)))}</p>${s.el && elText(s.el) ? `<p class="note" style="color:${EL[s.el][1]}">Elemento ${esc(EL[s.el][0])}: ${esc(elText(s.el))}.</p>` : ''}${r && r < MAXR ? `<p class="nx">Próximo nível: ${esc(s.desc(r + 1))}</p>` : ''}`;
    if (!s.passive) { const m = mastery(sel); h += `<div class="mbar">Maestria ${m.l}/10 · ${m.l > 1 ? `+${(m.l - 1) * 5}% de dano, +${(m.l - 1) * 4}% de área, −${((m.l - 1) * 2.5).toFixed(1).replace('.', ',')}% de recarga` : 'sem bônus ainda'}${mTier(sel) ? ` · visual ${M_TIER[mTier(sel)]}` : ''}<div class="bar"><i style="width:${m.l >= 10 ? 100 : 100 * m.x / mNeed(m.l)}%"></i></div>${m.l < 10 ? `Use mais ${mNeed(m.l) - m.x}× para subir` : 'Maestria máxima'}</div>`;
      if (M10[sel]) h += `<p class="note"${m.l >= 10 ? ' style="color:#2c6e3f"' : ''}><b>Efeito de Mestre (maestria 10):</b> ${esc(M10[sel])}${m.l >= 10 ? ' — ativo' : ''}.</p>`; }
    h += btn(r ? 'Melhorar (1 ponto)' : 'Aprender (1 ponto)', `data-learn="${sel}"`, '', can !== true) + (can !== true ? `<p class="note">${esc(can)}</p>` : '');
    if (!s.passive && r) { const bar = P.bar || []; h += `<div class="row">Botão: ${[0, 1, 2, 3, 4].map(i => btn(String(i + 1), `data-bar="${sel}|${i}"`, bar[i] === sel ? 'ok' : '', bar[i] === sel)).join('')}</div>`; }
    const bm = mastery('basic'); h += `<div class="mbar">${esc(C.basic.name)} (ataque básico) · Maestria ${bm.l}/10<div class="bar"><i style="width:${bm.l >= 10 ? 100 : 100 * bm.x / mNeed(bm.l)}%"></i></div></div></div></div>`;
    const rc = resetCost(); h += `<div class="row">${btn(`Redefinir habilidades (${rc ? fmt(rc) + ' de ouro' : 'grátis desta vez'})`, 'data-resettree="1"', '', P.gold < rc)}<span class="note">Devolve todos os pontos de habilidade. Pontos livres: ${P.points}.</span></div>`;
  } else if (t === 'achv') {
    h += achvTab();
  } else if (t === 'prof') {
    h += '<div class="cards">';
    for (const [k, n] of Object.entries(PROFS)) { const p = prof(k); h += `<div class="card"><div class="cb"><h4>${n} · nível ${p.l}/${PROF_MAX}</h4><div class="bar"><i style="width:${p.l >= PROF_MAX ? 100 : 100 * p.x / pNeed(p.l)}%"></i></div><div class="meta">${{ lenhador: 'Corte árvores com o machado.', mineracao: 'Quebre rochas e veios com a picareta.', coleta: 'Colha plantas com a foice e cuide da horta.', pesca: 'Pesque onde a água ondula.', esfolar: 'Esfole o corpo de rato, javali, toupeira, lobos e crocodilo para tirar couro, pele e escama (só sobe esfolando).', forja: 'Sobe ao forjar e reforçar; melhora a qualidade dos equipamentos.', culinaria: 'Sobe ao cozinhar; melhora a qualidade dos pratos.' }[k]}</div><div class="meta"><b>Agora:</b> ${profBonusTxt(k)}.</div>${Object.entries(PROF_MS[k] || {}).map(([l, t]) => `<div class="meta${p.l >= +l ? ' ms-ok' : ''}">Nível ${l}: ${esc(t)}${p.l >= +l ? ' (ativo)' : ''}</div>`).join('')}</div></div>`; }
    h += '</div>';
  } else {
    h += '<div class="cards">';
    for (const [k, d] of Object.entries(MOBS)) {
      const n = P.best[k] || 0; if (!n) { h += `<div class="card unk"><span class="ico big empty"></span><div class="cb"><h4>???</h4><div class="meta">Ainda não derrotado.</div></div></div>`; continue; }
      h += `<div class="card">${ic(d.ico || d.spr, 'big')}<div class="cb"><h4>${esc(d.name)} · ${n} abate(s)</h4><div class="meta">${esc(d.tip || '')}</div><div class="sts"><b style="color:${MTYPE[d.tp][1]}">● ${MTYPE[d.tp][0]}</b>${typeText(d.tp) ? ' · ' + typeText(d.tp) : ''}</div>${n >= 10 ? `<div class="sts">DEF ${d.def} · RES ${d.res}${d.dmg === 'mag' ? ' · ataca com magia' : ''}</div>` : '<div class="sts small">10 abates revelam DEF e RES.</div>'}${n >= 30 ? `<div class="chips">${d.drops.filter(([i]) => !(HIDE[k] && i === HIDE[k][0])).map(([i]) => `<span class="chip">${ic(ITEMS[i].icon)}${esc(ITEMS[i].name)}</span>`).join('')}</div>` : '<div class="sts small">30 abates revelam os drops.</div>'}${HIDE[k] ? `<div class="sts small">Esfolar o corpo: ${esc(ITEMS[HIDE[k][0]].name)}</div>` : ''}</div></div>`;
    }
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
function canLearn(n) {
  const r = P.ranks[n.id] || 0; if (r >= MAXR) return 'Nível máximo.'; if (P.lvl < n.lvl) return `Requer personagem nível ${n.lvl}.`;
  if (n.req) { const ok = n.any ? n.req.some(q => (P.ranks[q] || 0) > 0) : n.req.every(q => (P.ranks[q] || 0) > 0); if (!ok) return `Requer ${n.req.map(q => SK[q].name).join(n.any ? ' ou ' : ' e ')}.`; }
  if (n.key && !(P.ranks[n.id] > 0) && TREES[P.cls].some(o => o.key && o.id !== n.id && (P.ranks[o.id] || 0) > 0)) return 'Só 1 habilidade-chave (nível 15) por personagem. Use "Redefinir habilidades" para trocar.';
  if (P.points < 1) return 'Sem pontos. Suba de nível.'; return true;
}
function pQuests() {
  head('Missões', `Reputação: ${REP[repLevel()][1]} (${P.rep})`);
  let h = P.pend && P.pend.length ? `<div class="row">${btn(`Escolher recompensa (${P.pend.length})`, 'data-fn="pend"')}</div>` : '';
  const act = Object.keys(P.quests.active);
  h += '<h3>Em andamento</h3>' + (act.length ? '' : '<p class="note">Nenhuma missão ativa. Procure NPCs com "!" na vila.</p>');
  for (const id of act) { const q = questDef(id), a = P.quests.active[id]; h += `<div class="card">${ic(NPCS[q.giver].spr, 'big')}<div class="cb"><h4><span class="stars">${stars(questStars(q))}</span> ${esc(q.title)}${q.ch ? ` <span class="tag">Cap. ${q.ch}</span>` : ''}${recTag(bossRecLvl(q))}</h4><div class="meta">${esc(NPCS[q.giver].name)} · ${questRewTxt(q, a)}</div>${q.obj.map((o, i) => `<div class="obj${a.p[i] >= o.n ? ' ok' : ''}">${a.p[i] >= o.n ? '✔' : '•'} ${esc(o.label)} ${a.p[i]}/${o.n}</div>`).join('')}<div class="sts small">Recompensa: ${(qp => `${fmt(qp.xp)} XP · ${fmt(qp.gold)} ouro`)(questPay(q, a))}${q.rew.items ? ' · itens' : ''}</div></div></div>`; }
  h += '<h3>Contratos ativos</h3>' + (P.contracts.active.length ? P.contracts.active.map(c => { const p = contractPay(c); return `<div class="obj${c.prog >= c.n ? ' ok' : ''}">• ${esc(c.label)} ${c.prog}/${c.n} · ${fmt(p.xp)} XP · ${p.gold} ouro${recTag(contractRecLvl(c))}</div>`; }).join('') : '<p class="note">Pegue contratos no quadro do Guarda Rui.</p>');
  const avail = QUESTS.filter(q => questAvailable(q));
  h += '<h3>Disponíveis</h3>' + (avail.length ? avail.map(q => `<div class="obj">${q.lvl && q.lvl > P.lvl ? '🔒' : '!'} ${esc(q.title)} · ${esc(NPCS[q.giver].name)}${q.lvl && q.lvl > P.lvl ? ` (nível ${q.lvl})` : ''}${recTag(bossRecLvl(q))}</div>`).join('') : '<p class="note">Nada novo por enquanto.</p>');
  h += `<h3>Concluídas: ${Object.keys(P.quests.done).length} de ${QUESTS.length}</h3>`;
  $('pBody').innerHTML = h;
}
function pMap() {
  const t = pTab.map || 'ways'; head('Mapa', t === 'mundo' ? 'Mundo de Pedravale' : 'Pedras-guia');
  let h = tabs('map', [['ways', 'Pedras-guia'], ['mundo', 'Mundo']]);
  if (t === 'mundo') { $('pBody').innerHTML = h + worldTab(); return; }
  h += '<p class="note">Toque numa pedra-guia ativada para viajar. Ative pedras-guia tocando nelas em cada região.</p><div class="cards">';
  for (const [k, R] of Object.entries(REGIONS)) {
    if (R.dg) continue; // masmorras não têm pedra-guia
    const on = P.ways[k], here = G.map.id === k;
    h += `<div class="card"><div class="cb"><h4>${esc(R.name)}${here ? ' <span class="tag">você está aqui</span>' : ''}${k === 'vila' && !here && (Object.keys(P.quests.active).some(id => questDef(id) && questDone(id)) || contractReady()) ? ' <span class="tag ok">Entregar missão</span>' : ''}</h4><div class="meta">${esc(R.sub)}${R.boss ? ' · chefe: ' + MOBS[R.boss].name + (G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] < BOSS_RESPAWN ? ` (derrotado, volta em ${Math.max(1, Math.ceil((BOSS_RESPAWN - (Date.now() - G.bossDead[R.boss])) / 60000))} min)` : '') : ''}</div><div class="sts small">Saídas: ${Object.entries(EXITS[k]).map(([d, to]) => ({ n: 'norte', s: 'sul', e: 'leste', w: 'oeste' }[d] + ' → ' + REGIONS[to].name)).join(' · ')}</div><div class="row">${btn(on ? 'Viajar' : 'Pedra-guia não ativada', `data-travel="${k}"`, '', !on || here)}</div></div></div>`;
  }
  h += '</div>'; $('pBody').innerHTML = h;
}
function pMenu() {
  head('Menu', `${esc(P.name)} · espaço ${P.slot + 1}`);
  const D = DIFFS[P.diff];
  $('pBody').innerHTML = `<div class="grid2"><section><h3>Jogo</h3><div class="row">${btn('Salvar agora', 'data-m="save"')}${G.map && G.map.dg ? btn(G.dg && G.dg.done ? 'Sair da masmorra' : 'Sair da masmorra (perde o progresso)', 'data-fn="dgout"') : btn('Voltar à vila (3 s)', 'data-m="recall"')}${btn('Tela inicial', 'data-m="title"', 'ghost')}</div>
    <h3>Dificuldade · ${D.name}</h3><div class="row">${Object.entries(DIFFS).map(([k, d]) => btn(d.name, `data-diff="${k}"`, k === P.diff ? '' : 'ghost', G.map.id !== 'vila')).join('')}</div><p class="note">${esc(D.desc)} ${G.map.id === 'vila' ? 'Pode trocar aqui na vila.' : 'Só dá para trocar na vila.'}</p>
    <h3>Opções</h3><div class="row">${btn('Som: ' + (G.settings.sound ? 'ligado' : 'desligado'), 'data-m="sound"', 'ghost')}${btn('Música: ' + (G.settings.music ? 'ligada' : 'desligada'), 'data-m="music"', 'ghost')}${btn('Câmera: ' + ['perto', 'média', 'longe'][G.settings.cam || 0] + ' (zoom ' + G.zoom + '×)', 'data-m="cam"', 'ghost')}${btn('Números de dano: ' + (G.settings.nums ? 'sim' : 'não'), 'data-m="nums"', 'ghost')}${btn('Botões: ' + ({ .85: 'pequenos', 1: 'médios', 1.15: 'grandes' }[G.settings.btn] || 'médios'), 'data-m="btn"', 'ghost')}</div>
    <p class="note">Controles no teclado: WASD andar · Espaço atacar · 1–5 habilidades · Shift esquivar · E interagir · H/G poções · B bolsa · C personagem · Q missões · M mapa.</p></section>
    <section><h3>Backup do save</h3><p class="note">Guarda uma cópia do personagem num arquivo. No iPhone, toque em "Salvar em Arquivos" e use sempre a mesma pasta (por exemplo, iCloud Drive › Pedravale). Para voltar a ele, use "Carregar jogo" na tela inicial.</p><div class="row">${btn('Salvar em arquivo', 'data-m="file"')}<span class="note" id="fileMsg"></span></div>
    <h3>Código de save</h3><p class="note">Alternativa: copie o código para levar o personagem para outro aparelho.</p><textarea id="exTxt" readonly>${encodeSave(serialize())}</textarea><div class="row">${btn('Copiar código', 'data-m="copy"')}<span class="note" id="copyMsg"></span></div>
    <h3>Estatísticas</h3><dl class="stats"><div><dt>Monstros derrotados</dt><dd>${fmt(P.stats.kills)}</dd></div><div><dt>Elites</dt><dd>${P.stats.elites}</dd></div><div><dt>Itens produzidos</dt><dd>${fmt(P.stats.crafts)}</dd></div><div><dt>Tempo de jogo</dt><dd>${Math.floor(P.play / 3600)}h ${Math.floor(P.play / 60) % 60}min</dd></div></dl>
    <h3>Salvamento</h3><p class="note" id="cloudMenu">${esc(CLOUD.label())}</p>
    <h3>Som</h3><p class="note" id="sndSt">${esc(G.audioStatus())}</p><div class="row">${btn('Testar som', 'data-m="sndtest"', 'ghost')}</div><p class="note">No iPhone, se continuar mudo, confira o volume de mídia e a chave de silencioso.</p>
    <h3>Relatório de erros</h3><p class="note">${(() => { const L = G.errReport(); return L.length ? `${L.length} registro(s). O último: ${esc(L[L.length - 1].m)}` : 'Nenhum erro registrado.'; })()}</p><div class="row">${btn('Copiar relatório', 'data-m="errcopy"', 'ghost')}${btn('Limpar', 'data-m="errclr"', 'ghost')}<span class="note" id="errMsg"></span></div>
    <p class="note">Arte do mundo, personagens, efeitos e músicas: pacote Ninja Adventure, de Pixel-boy e AAA (pixel-boy.itch.io, CC0). Fontes, ícones e sons: Kenney (kenney.nl, CC0). Motor: Phaser (MIT).</p></section></div>`;
}
function pStation() {
  const key = pArg, isFire = key === 'fogueira', S = isFire ? { name: 'Fogueira' } : STATIONS[key];
  head(S.name);
  let h = '';
  if (key === 'cozinha' || isFire) {
    const t = isFire ? 'rec' : (pTab.cook || 'rec');
    if (!isFire) h += tabs('cook', [['rec', 'Receitas conhecidas'], ['pan', 'Panela (experimentar)']]);
    if (t === 'rec') {
      const c = prof('culinaria').l; h += `<p class="note">Culinária nível ${c}. Comer dá um bônus por tempo: 1 comida e 1 bebida ativas. Cozinhar com capricho tenta subir a qualidade.${isFire ? ' Na fogueira só saem pratos simples.' : ''}</p><div class="cards">`;
      for (const k of P.known) { const d = DISHES[k]; if (k === 'gororoba') continue; if (isFire && !d.simple && Object.keys(d.ing).length > 2) continue; const ok = canCookDish(k); h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} <span class="tag">${d.slot === 'food' ? 'comida' : 'bebida'}</span></h4><div class="meta">${esc(d.txt)} · ${Math.round(d.dur / 60)} min</div><div class="chips">${Object.entries(d.ing).map(([i, n]) => `<span class="chip${(P.bag[i] || 0) < n ? ' miss' : ''}">${ic(ITEMS[i].icon)}${esc(ITEMS[i].name)} ${P.bag[i] || 0}/${n}</span>`).join('')}</div><div class="row">${btn('Cozinhar', `data-cook="${k}"`, '', !ok)}${btn('Com capricho', `data-cookmg="${k}"`, 'ghost', !ok)}</div></div></div>`; }
      h += '</div>';
    } else {
      const ings = Object.keys(P.bag).filter(k => ITEMS[k] && (ITEMS[k].cat === 'ing' || ['po_osso', 'cristal_lodo', 'cera', 'seiva'].includes(k)));
      G.pan = G.pan || [];
      h += `<p class="note">Escolha de 1 a 6 ingredientes diferentes e cozinhe. Se a combinação existir, você descobre a receita. Se não, sai gororoba.</p><div class="chips pan">${G.pan.map(k => `<button type="button" class="chip on" data-panrm="${k}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ✕</button>`).join('') || '<span class="note">Panela vazia.</span>'}</div><div class="row">${btn('Cozinhar na panela', 'data-pango="1"', '', !G.pan.length)}${btn('Esvaziar', 'data-panclr="1"', 'ghost', !G.pan.length)}</div><h3>Seus ingredientes</h3><div class="chips">${ings.map(k => `<button type="button" class="chip" data-panadd="${k}" ${G.pan.includes(k) || G.pan.length >= 6 ? 'disabled' : ''}>${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ×${P.bag[k]}</button>`).join('') || '<span class="note">Sem ingredientes. Carnes, peixes, ervas, frutas, cogumelos; farinha, leite, ovos e sal na loja.</span>'}</div><p class="note">Receitas descobertas: ${P.known.length - 0} de ${Object.keys(DISHES).length - 1}.</p>`;
    }
    $('pBody').innerHTML = h; return;
  }
  const t = key === 'forja' ? (pTab.forge || 'craft') : 'craft';
  if (key === 'forja') h += tabs('forge', [['craft', 'Forjar'], ['up', 'Aprimorar']]);
  if (key === 'joalheria') { $('pBody').innerHTML = pJewel(); return; }
  if (key === 'forja' || key === 'bancada') { const o = qualityOdds('forja'); h += `<div class="forgebar"><b>Ferreiro nível ${prof('forja').l}</b><span>${QUALITY.map((q, i) => `<i class="${q[2]}">${q[0]} ${Math.round(o[i] * 100)}%</i>`).join(' ')}</span></div>`; }
  if (t === 'up') {
    h += `<p class="note">Cada + soma 12% aos atributos (armas: também ATK/ATKM fixo). Falhar gasta material e ouro; do +8 em diante o item cai 1 nível. Pedra de Proteção garante. Ferreiro aumenta a chance. Armas: bônus à escolha em +3, +6 e +9. Você tem ${P.bag.pedra_protecao || 0} Pedra(s) de Proteção.</p><div class="cards">`;
    for (const it of P.gear.filter(o => !GEAR[o.key].cls || GEAR[o.key].cls === P.cls)) {
      const u = upgradeCost(it), ok = hasMats(u.cost) && P.gold >= u.gold, lvl = it.plus || 0;
      let act;
      if (it.perkPending) act = `<span class="note">Escolha o bônus do +${it.perkPending}:</span>` + perkChoices(it, it.perkPending).map(p => btn(`${PERKS[p].name} (${PERKS[p].desc})`, `data-perk="${it.uid}" data-p="${p}"`)).join('');
      else if (lvl >= UP_MAX) act = '<span class="note">Máximo</span>';
      else act = `<span class="chips">${matChips(u.cost)}<span class="chip${P.gold < u.gold ? ' miss' : ''}">${ic('T:93')}${u.gold}</span><span class="chip">${Math.round(u.chance * 100)}% de sucesso</span>${lvl + 1 >= UP_DROP && u.chance < 1 ? `<span class="chip miss">se falhar, cai para +${lvl - 1}</span>` : ''}</span>${btn(`Aprimorar para +${lvl + 1}`, `data-up="${it.uid}"`, '', !ok)}${u.chance < 1 ? btn('Com Pedra de Proteção', `data-upp="${it.uid}"`, 'ghost', !ok || !P.bag.pedra_protecao) : ''}`;
      h += gearCard(it, act);
    }
    h += '</div>'; $('pBody').innerHTML = h; return;
  }
  const list = Object.values(RECIPES).filter(r => r.station === key && (!r.gear || !GEAR[r.out].cls || GEAR[r.out].cls === P.cls) && (!r.tool || (P.tools[r.tool] || 0) < r.tier));
  const cats = key === 'forja' || key === 'bancada' ? [['all', 'Tudo'], ['arma', 'Armas'], ['armor', 'Armaduras'], ['acc', 'Acessórios'], ['tool', 'Ferramentas']] : null;
  if (cats) h += tabs('fcat', cats);
  const cat = pTab.fcat || 'all';
  h += '<div class="cards">';
  for (const r of list.sort((a, b) => a.lvl - b.lvl)) {
    if (cats && cat !== 'all') { const g = GEAR[r.out]; const c = r.tool || r.out === 'kit_fogueira' ? 'tool' : g ? (g.slot === 'arma' ? 'arma' : ['anel', 'amuleto'].includes(g.slot) ? 'acc' : 'armor') : 'tool'; if (c !== cat) continue; }
    const g = GEAR[r.out], it = ITEMS[r.out], name = g ? g.name : r.tool ? `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}` : it.name, icon = g ? g.icon : r.tool ? TOOLS[r.tool].icon : it.icon;
    const ok = canCraft(r), proc = !r.gear && !r.tool;
    h += `<div class="card">${ic(icon, 'big')}<div class="cb"><h4>${esc(name)}${r.qty > 1 ? ' ×' + r.qty : ''}</h4><div class="meta">Requer nível ${r.lvl}${P.lvl < r.lvl ? ` <span class="dn">(você é ${P.lvl})</span>` : ''}${g ? ' · ' + stList(g.st) : it && it.desc ? ' · ' + esc(it.desc) : ''}</div>${g ? forgeCmp(g) : ''}<div class="chips">${matChips(r.cost)}${r.gold ? `<span class="chip${P.gold < r.gold ? ' miss' : ''}">${ic('T:93')}${r.gold}</span>` : ''}</div><div class="row">${btn(g ? 'Forjar' : r.tool ? 'Fazer' : 'Produzir', `data-craft="${r.id}"`, '', !ok)}${proc ? btn('×5', `data-craft5="${r.id}"`, 'ghost', !canCraft(r, 5)) + btn('Tudo', `data-craftall="${r.id}"`, 'ghost', !ok) : ''}</div></div></div>`;
  }
  h += '</div>';
  $('pBody').innerHTML = h;
}
function pContracts() {
  refreshContracts(); head('Quadro de Contratos', `Reputação: ${REP[repLevel()][1]} (${P.rep})`);
  const C = P.contracts, mins = Math.max(0, Math.ceil((C.refresh - Date.now()) / 60000));
  let h = `<h3>Diárias · sequência de ${P.daily.streak} dia(s)</h3><p class="note">Três contratos especiais por dia, com recompensa dobrada. Mais estrelas, mais difícil e melhor a recompensa. Sua reputação libera até ${maxStars()} estrelas.</p><div class="cards">`;
  const rw = c => { const p = contractPay(c); return `${fmt(p.xp)} XP · ${p.gold} ouro · +${c.rep} reputação${Object.keys(c.items || {}).map(k => ' · ' + ITEMS[k].name).join('')}${c.setPiece ? ' · peça de conjunto' : ''}`; }, sh = c => `<span class="stars">${stars(c.stars || 1)}</span> `;
  for (const c of P.daily.list) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ${c.prog}/${c.n}</h4><div class="meta">${rw(c)}</div><div class="row">${c.claimed ? '<span class="note">Entregue</span>' : btn('Receber', `data-claimd="${c.id}"`, '', c.prog < c.n)}</div></div></div>`;
  h += `</div><h3>Ativos (${C.active.length}/3)</h3><div class="cards">`;
  for (const c of C.active) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ${c.prog}/${c.n}${recTag(contractRecLvl(c))}</h4><div class="meta">${rw(c)}</div><div class="row">${btn('Receber', `data-claim="${c.id}"`, '', c.prog < c.n)}${btn('Desistir', `data-drop="${c.id}"`, 'ghost')}</div></div></div>`;
  if (!C.active.length) h += '<p class="note">Nenhum contrato ativo.</p>';
  h += `</div><h3>Oferecidos · renovam em ${mins} min</h3><div class="cards">`;
  for (const c of C.offers) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ×${c.n}${recTag(contractRecLvl(c))}</h4><div class="meta">${rw(c)}</div><div class="row">${btn('Aceitar', `data-acc="${c.id}"`, '', C.active.length >= 3)}</div></div></div>`;
  h += '</div>'; $('pBody').innerHTML = h;
}
function pShop() {
  head('Mercador Otto'); const t = pTab.shop || 'buy', dsc = discount(), rl = repLevel();
  let h = tabs('shop', [['buy', 'Comprar'], ['sell', 'Vender'], ['rec', 'Receitas']]) + (dsc ? `<p class="note">Desconto de reputação: ${Math.round(dsc * 100)}%</p>` : '');
  if (t === 'buy') {
    h += '<div class="cards">';
    for (const [k, price, rq] of SHOP) {
      const p = Math.ceil(price * (1 - dsc)), lock = rl < rq, isTool = k === 'vara_1';
      if (isTool && P.tools.vara) continue;
      const d = isTool ? { name: 'Vara de Pesca Simples', icon: 'vara' } : itemDef(k);
      h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)}</h4><div class="meta">${lock ? `Requer reputação "${REP[rq][1]}"` : `Você tem ${isTool ? (P.tools.vara ? 1 : 0) : P.bag[k] || 0}`}</div><div class="row">${btn(`${ic('T:93')} ${p}`, `data-buy="${k}" data-p="${p}"`, '', lock || P.gold < p)}${!isTool ? btn('×5', `data-buy5="${k}" data-p="${p}"`, 'ghost', lock || P.gold < p * 5) : ''}</div></div></div>`;
    }
    h += '</div>';
  } else if (t === 'sell') {
    const room = sellRoom(), sp = surplusPlan(); h += `<p class="note">O mercador paga 25% do valor e compra até ${sellCap()} de ouro por dia. Hoje ainda: <b>${room}</b>. Itens equipados e trancados não aparecem aqui.</p><div class="row">${btn(`Vender excedente${sp.n ? ` (${sp.n} itens, ${sp.gold} de ouro)` : ''}`, 'data-surplus="1"', '', !sp.n)}<span class="note">Guarda 20 de cada material e vende o resto. Não vende relíquias de chefe.</span></div><div class="cards">`;
    for (const k of Object.keys(P.bag)) { const d = itemDef(k); if (!d) continue; const v = Math.floor(d.value * (1 + (d.q || 0) * .3) * SELL); if (v < 1) continue; h += `<div class="card">${ic(d.icon)}<div class="cb"><h4>${esc(itemName(k))} ×${P.bag[k]}</h4><div class="row">${btn(`Vender 1 (${v})`, `data-sell="${k}" data-v="${v}"`)}${btn(`Vender tudo (${v * P.bag[k]})`, `data-sellall="${k}" data-v="${v}"`, 'ghost')}</div></div></div>`; }
    for (const it of P.gear.filter(g => !Object.values(P.eq).includes(g.uid) && !g.lock)) { const v = gearValue(it); h += gearCard(it, btn(`Vender (${v})`, `data-sellg="${it.uid}" data-v="${v}"`)); }
    h += '</div>';
  } else {
    h += '<p class="note">Receitas compradas aparecem na cozinha.</p><div class="cards">';
    for (const [k, [price, rq]] of Object.entries(RECIPE_SCROLLS)) { const p = Math.ceil(price * (1 - dsc)), known = P.known.includes(k), lock = rl < rq; h += `<div class="card">${ic(DISHES[k].icon, 'big')}<div class="cb"><h4>${esc(DISHES[k].name)}</h4><div class="meta">${esc(DISHES[k].txt)}${lock ? ` · requer reputação "${REP[rq][1]}"` : ''}</div><div class="row">${known ? '<span class="note">Já conhece</span>' : btn(`${ic('T:93')} ${p}`, `data-rec="${k}" data-p="${p}"`, '', lock || P.gold < p)}</div></div></div>`; }
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
/* joalheria: encaixar, retirar e fundir gemas */
function pJewel() {
  const gems = Object.keys(P.bag).filter(k => ITEMS[k] && ITEMS[k].cat === 'gem');
  let h = `<p class="note">Na arma a gema dá ataque, energia, roubo de vida, crítico ou dano de habilidade; na armadura, vida, RES, DEF, esquiva ou recarga. Retirar custa ouro; quebrar é de graça. Três gemas iguais viram uma melhor.</p>`;
  h += `<h3>Suas gemas</h3><div class="cards">${gems.length ? gems.map(k => { const d = ITEMS[k], G2 = GEMS[d.gem]; return `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} ×${P.bag[k]}</h4><div class="meta">Arma: ${stList(G2.arma[d.gt])} · Armadura: ${stList(G2.arm[d.gt])}</div><div class="row">${d.gt < 2 ? btn(`Fundir 3 (${[15, 45][d.gt]} ouro)`, `data-comb="${d.gem}" data-t="${d.gt}"`, 'ghost', P.bag[k] < 3) : ''}</div></div></div>`; }).join('') : '<p class="note">Nenhuma gema. Elas vêm da mineração, de elites, de mini-chefes e de contratos de 3 estrelas ou mais.</p>'}</div>`;
  h += '<h3>Equipamentos com encaixe</h3><div class="cards">';
  for (const it of P.gear) {
    const n = socketCount(it); if (!n) continue; it.gems = it.gems || [];
    const free = [...Array(n).keys()].some(i => !it.gems[i]);
    let act = gems.length && free ? gems.map(k => btn(`Encaixar ${esc(ITEMS[k].name)}`, `data-sock="${it.uid}" data-gem="${k}"`, 'ghost')).join('') : '';
    it.gems.forEach((gm, i) => { if (gm) act += btn(`Retirar ${esc(ITEMS[gm].name)} (${UNSOCKET_GOLD[ITEMS[gm].gt]})`, `data-unsock="${it.uid}" data-i="${i}" data-keep="1"`, 'ghost', P.gold < UNSOCKET_GOLD[ITEMS[gm].gt]) + btn('Quebrar', `data-unsock="${it.uid}" data-i="${i}" data-keep="0"`, 'ghost'); });
    h += gearCard(it, act || '<span class="note">Sem gemas para encaixar.</span>');
  }
  return h + '</div>';
}
function pPlot() {
  const i = pArg, s = plotState(i); head('Canteiro');
  let h = '';
  if (s.empty) {
    const seeds = Object.keys(P.bag).filter(k => CROPS[k]);
    h += `<p class="note">Plante uma semente. Ela cresce em tempo real, mesmo com o jogo fechado.</p><div class="cards">${seeds.map(k => `<div class="card">${ic(CROPS[k].icon, 'big')}<div class="cb"><h4>${esc(CROPS[k].name)} ×${P.bag[k]}</h4><div class="meta">${ITEMS[CROPS[k].crop].name} em ${Math.round(CROPS[k].time / 60)} min · rende ${CROPS[k].yield.join('–')}</div><div class="row">${btn('Plantar', `data-plant="${k}"`)}</div></div></div>`).join('') || '<p class="note">Sem sementes. Compre na loja do Otto ou consiga com a Fazendeira Ana.</p>'}</div>`;
  } else h += `<div class="card">${ic(CROPS[s.p.seed].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[s.C.crop].name)}</h4><div class="bar"><i style="width:${s.f * 100}%"></i></div><div class="meta">${s.f >= 1 ? 'Pronto para colher!' : `Falta ${Math.ceil(s.left / 60)} min`}</div><div class="row">${btn('Colher', 'data-harv="1"', '', s.f < 1)}</div></div></div>`;
  $('pBody').innerHTML = h;
}
/* cliques nos painéis */
function panelClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  sfx('click');
  if (d.tab) { const [k, v] = d.tab.split(':'); pTab[k] = v; }
  else if (d.eq) equip(+d.eq);
  else if (d.uneq) { if (d.uneq === 'arma') G.toast('A arma não pode ficar vazia.'); else if (P.eq[d.uneq]) { delete P.eq[d.uneq]; refreshHero(); calcStats(); } }
  else if (d.salv) salvage(+d.salv);
  else if (d.mat !== undefined) { pTab.mat = d.mat || null; }
  else if (d.lock) { const it = itemByUid(+d.lock); if (it) { it.lock = it.lock ? 0 : 1; G.toast(it.lock ? 'Trancado: não pode ser vendido nem desmontado.' : 'Destrancado.'); G.save(true); } }
  else if (d.salvinf) { const l = inferiorGear(); if (l.length && confirm(`Desmontar ${l.length} peça(s)?\n\n${l.map(it => GEAR[it.key].name).join(', ')}\n\nVocê recebe parte dos materiais de volta.`)) salvageMany(l); }
  else if (d.surplus) { const s = surplusPlan(); if (!s.n) G.toast(sellRoom() < 1 ? 'O mercador já gastou o que podia hoje.' : 'Nada passa de 20 unidades.'); else if (confirm(`Vender ${s.n} materiais por ${s.gold} de ouro?\nFicam 20 de cada um na bolsa.`)) sellSurplus(s); }
  else if (d.use) usePotion(d.use);
  else if (d.eat) eat(d.eat);
  else if (d.fire) { G.closeAll(); placeFire(); return; }
  else if (d.attr || d.attr5) { const k = d.attr || d.attr5, n = d.attr5 ? 5 : 1; if (P.free >= n) { P.attrs[k] += n; P.free -= n; calcStats(); } }
  else if (d.respec) { const c = 40 * P.lvl; if (P.gold >= c) { P.gold -= c; for (const k in P.attrs) { P.free += P.attrs[k]; P.attrs[k] = 0; } calcStats(); G.toast('Atributos redistribuídos.'); } }
  else if (d.node) { pTab.node = d.node; setTimeout(() => { const e = document.querySelector('#pBody .detail'); if (e && innerWidth <= 760) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 30); }
  else if (d.learn) { learnSkill(d.learn); }
  else if (d.bar) { const [id, i] = d.bar.split('|'); setBar(id, +i); }
  else if (d.resettree) { if (confirm(`Redefinir todas as habilidades${resetCost() ? ` por ${fmt(resetCost())} de ouro` : ' (grátis desta vez)'}?`)) resetTree(); }
  else if (d.fn && DGFN[d.fn]) { DGFN[d.fn](d); return; }
  else if (d.travel && G.map.dg) { G.toast('Saia da masmorra pela escada da entrada ou pelo Menu.'); return; }
  else if (d.travel) { G.closeAll(); startChannel({ dur: 2, label: 'Viajando…', icon: 'pedra_guia', done: () => G.gotoRegion(d.travel, 'way') }); return; }
  else if (d.m === 'save') G.save();
  else if (d.m === 'file') { G.save(true); const o = serialize(), msg = $('fileMsg'); exportSaveFile(o).then(r => { if (msg) msg.textContent = { shared: 'Arquivo enviado.', cancel: 'Cancelado.', download: 'Arquivo baixado: ' + saveFileName(o) }[r]; }); return; }
  else if (d.m === 'recall') { G.closeAll(); G.recall(); return; }
  else if (d.m === 'title') { G.save(true); G.closeAll(); G.toTitle(); return; }
  else if (d.m === 'sound') { G.settings.sound = G.settings.sound ? 0 : 1; saveCfg(); }
  else if (d.m === 'cam') { G.settings.cam = ((G.settings.cam || 0) + 1) % 3; saveCfg(); G.scene && G.scene.fitZoom(); renderPanel(); return; }
  else if (d.m === 'music') { G.settings.music = G.settings.music ? 0 : 1; saveCfg(); G.music(G.map.id); }
  else if (d.m === 'errclr') { store.del('pedravale2_err'); }
  else if (d.m === 'sndtest') { G.audioUnlock(); G.settings.sound = 1; G.settings.music = 1; saveCfg(); sfx('questDone', .8); G.music(G.map.id); setTimeout(() => { const e = $('sndSt'); if (e) e.textContent = G.audioStatus(); }, 600); return; }
  else if (d.m === 'errcopy') { const txt = JSON.stringify({ v: typeof BUILD !== 'undefined' ? BUILD : '?', ua: navigator.userAgent, erros: G.errReport() }, null, 1); try { navigator.clipboard.writeText(txt).then(() => { $('errMsg').textContent = 'Copiado.'; }, () => { $('errMsg').textContent = 'Não foi possível copiar.'; }); } catch (e) { $('errMsg').textContent = 'Não foi possível copiar.'; } return; }
  else if (d.m === 'nums') { G.settings.nums = G.settings.nums ? 0 : 1; saveCfg(); }
  else if (d.m === 'btn') { G.settings.btn = G.settings.btn === 1 ? 1.15 : G.settings.btn === 1.15 ? .85 : 1; saveCfg(); renderActions(); }
  else if (d.m === 'copy') { const t = $('exTxt'), msg = $('copyMsg'); const fb = () => { t.focus(); t.select(); msg.textContent = 'Selecionado. Copie pelo menu do aparelho.'; }; try { navigator.clipboard.writeText(t.value).then(() => msg.textContent = 'Copiado.', fb); } catch (err) { fb(); } return; }
  else if (d.diff) { if (G.map.id !== 'vila') { G.toast('Troque a dificuldade na vila.'); return; } P.diff = d.diff; G.toast(`Dificuldade: ${DIFFS[d.diff].name}. Vale para os próximos monstros.`); }
  else if (d.cook) cookDish(d.cook);
  else if (d.cookmg) { minigame(ok => { cookDish(d.cookmg, ok ? 1 : 0); renderPanel(); }); return; }
  else if (d.panadd) { G.pan.push(d.panadd); }
  else if (d.panrm) { G.pan = G.pan.filter(k => k !== d.panrm); }
  else if (d.panclr) G.pan = [];
  else if (d.pango) { experiment(G.pan); G.pan = G.pan.filter(k => has(k)); }
  else if (d.up) upgrade(+d.up);
  else if (d.upp) upgrade(+d.upp, true);
  else if (d.perk) choosePerk(+d.perk, d.p);
  else if (d.sock) socketGem(+d.sock, d.gem);
  else if (d.unsock) unsocketGem(+d.unsock, +d.i, d.keep === '1');
  else if (d.comb) combineGems(d.comb, +d.t);
  else if (d.craft) craft(d.craft);
  else if (d.craft5) craft(d.craft5, 5);
  else if (d.craftall) { const r = RECIPES[d.craftall]; let n = 1; while (n < 99 && canCraft(r, n + 1)) n++; craft(d.craftall, n); }
  else if (d.acc) acceptContract(d.acc);
  else if (d.claim) { const c = P.contracts.active.find(x => x.id === d.claim); if (c) claimContract(c); }
  else if (d.claimd) { const c = P.daily.list.find(x => x.id === d.claimd); if (c) claimContract(c, 1); }
  else if (d.drop) dropContract(d.drop);
  else if (d.buy || d.buy5) { const k = d.buy || d.buy5, n = d.buy5 ? 5 : 1, p = +d.p * n; if (P.gold >= p) { P.gold -= p; if (k === 'vara_1') { P.tools.vara = Math.max(1, P.tools.vara || 0); G.toast('Comprou uma Vara de Pesca.'); } else addItem(k, n); sfx('coins'); } }
  else if (d.sell || d.sellall) { const k = d.sell || d.sellall, v = +d.v, n = Math.min(d.sellall ? P.bag[k] : 1, Math.floor(sellRoom() / v)); if (n < 1) G.toast('O mercador já gastou o que podia hoje. Volte amanhã.'); else if (takeItem(k, n)) { paySell(v * n); sfx('coins'); if (d.sellall && n < (P.bag[k] || 0) + n && P.bag[k]) G.toast(`Vendeu ${n}; o limite de hoje acabou.`); } }
  else if (d.sellg) { const it = itemByUid(+d.sellg); if (!it || it.lock) G.toast('Item trancado.'); else if (+d.v > sellRoom()) G.toast('O mercador não tem ouro para isso hoje. Volte amanhã.'); else { for (const gm of it.gems || []) if (gm) addItem(gm, 1); P.gear = P.gear.filter(x => x !== it); paySell(+d.v); sfx('coins'); } }
  else if (d.rec) { if (P.gold >= +d.p) { P.gold -= +d.p; P.known.push(d.rec); G.toast(`Aprendeu: ${DISHES[d.rec].name}`); sfx('mastery'); } }
  else if (d.plant) { plant(pArg, d.plant); }
  else if (d.harv) harvest(pArg);
  if (G.panel) renderPanel();
}
/* minijogo de cozinha: acertar a faixa dourada */
function minigame(cb) {
  const box = $('mg'); box.hidden = false; let x = 0, dir = 1, raf = 0; const zone = [rand(.55, .7), 0]; zone[1] = zone[0] + .14;
  const mk = $('mgMk'); $('mgZone').style.left = zone[0] * 100 + '%'; $('mgZone').style.width = (zone[1] - zone[0]) * 100 + '%';
  const tick = () => { x += dir * .018; if (x > 1 || x < 0) dir *= -1; x = clamp(x, 0, 1); mk.style.left = x * 100 + '%'; raf = requestAnimationFrame(tick); };
  tick();
  $('mgGo').onclick = () => { cancelAnimationFrame(raf); const ok = x >= zone[0] && x <= zone[1]; box.hidden = true; G.toast(ok ? 'No ponto certo! Qualidade melhor.' : 'Passou do ponto.'); cb(ok); };
}

/* ---------- diálogo com NPCs ---------- */
G.talk = id => {
  G.paused = true; G.cancelChannel('silent'); G.atkHeld = false; G.joy.x = G.joy.y = 0;
  questProgress('talk', id, 1);
  const N = NPCS[id], q = questsFor(id);
  let lines = [], opts = [], rew = '';
  const done = q.act.filter(a => a.giver === id && questDone(a.id));
  if (done.length) { const d = done[0]; lines = [d.done]; opts.push(btn(`Concluir: ${esc(d.title)}`, `data-turn="${d.id}"`)); }
  else if (q.av.length) { const a = q.av[0]; lines = a.offer; if (a.lvl && P.lvl < a.lvl) { lines = [`Tenho um trabalho para você, mas volte quando estiver no nível ${a.lvl}.`]; } else { opts.push(btn(`Aceitar: ${esc(a.title)} <span class="stars">${stars(questStars(a))}</span>`, `data-acceptq="${a.id}"`)); rew = questRewHtml(a); } }
  else if (q.act.some(a => a.giver === id)) { const a = q.act.find(x => x.giver === id); lines = ['Como vai aquela tarefa?', `${a.title}: ${a.obj.map((o, i) => `${o.label} ${P.quests.active[a.id].p[i]}/${o.n}`).join(', ')}.`]; }
  else lines = [{ lucia: 'Pedravale conta com você.', bruno: 'Precisa de algo forjado? A forja e a fornalha estão aqui do lado.', rosa: 'Comida boa é metade da vitória. A cozinha é toda sua.', iris: 'A mesa de alquimia transforma ervas em poções.', tiao: 'A serraria corta tábuas. Madeira boa faz arma boa.', rui: 'O quadro de contratos se renova a cada 15 minutos.', otto: 'Dá uma olhada nas mercadorias!', ze: 'Paciência é tudo na pescaria.', ana: 'Os canteiros estão aqui. Plante e volte depois.', vera: 'Cada monstro tem um ponto fraco. O bestiário ajuda.', lia: 'As masmorras ficam no Bosque, nas Ruínas e na Cratera. Cada uma guarda um chefe e peças de conjunto.' }[id]];
  if (id === 'otto') opts.push(btn('Abrir a loja', 'data-shop="1"'));
  if (id === 'rui') opts.push(btn('Ver o quadro', 'data-board="1"'));
  if (id === 'bruno') opts.push(btn('Usar a forja', 'data-st="forja"'));
  if (id === 'rosa') opts.push(btn('Usar a cozinha', 'data-st="cozinha"'));
  if (id === 'iris') opts.push(btn('Mesa de alquimia', 'data-st="alquimia"'));
  if (id === 'vera') opts.push(btn('Quadro de Caçadas', 'data-hunt="1"'), btn('Bestiário', 'data-best="1"'));
  if (id === 'lia') opts.push(btn('Mapa do mundo', 'data-world="1"'));
  opts.push(btn('Tchau', 'data-bye="1"', 'ghost'));
  const dl = $('dialog'); dl.hidden = false; $('panel').hidden = true; document.body.classList.add('pop');
  dl.innerHTML = `<div class="dbox"><div class="dhead">${ic(N.spr, 'big')}<div><b>${esc(N.name)}</b><small>${esc(N.role)}</small></div></div><div class="dtext typing">${lines.map(() => '<p></p>').join('')}</div>${rew}<div class="row">${opts.join('')}</div></div>`;
  typeLines(dl.querySelector('.dtext'), lines);
  sfx('open');
};
/* texto do diálogo aparecendo letra a letra; tocar no texto mostra tudo. Nomes de pessoas e lugares em cor. */
const HL = (() => { const names = [...Object.values(NPCS).map(n => n.name.split(' ').pop()), ...Object.values(REGIONS).map(r => r.name)].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); return new RegExp('(' + names.join('|') + ')', 'g'); })();
const hl = t => esc(t).replace(HL, '<span class="nm">$1</span>');
function typeLines(box, lines) {
  const ps = [...box.querySelectorAll('p')]; let li = 0, ci = 0; clearInterval(G.typeT);
  const finish = () => { clearInterval(G.typeT); ps.forEach((p, i) => p.innerHTML = hl(lines[i])); box.classList.remove('typing'); };
  box.onclick = finish;
  G.typeT = setInterval(() => {
    if (li >= lines.length) return finish();
    ci += 2; ps[li].textContent = lines[li].slice(0, ci);
    if (ci >= lines[li].length) { ps[li].innerHTML = hl(lines[li]); li++; ci = 0; }
  }, 30);
}
function dialogClick(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; sfx('click');
  if (d.turn) { turnInQuest(d.turn); G.closeAll(); later(1.6, () => { if (!G.panel && $('dialog').hidden && P.pend.length) G.openPanel('choice'); }); } // escolha 1 de 3 depois do aviso de missão concluída
  else if (d.acceptq) { const id = d.acceptq; acceptQuest(id); const q = questDef(id); if (q.obj.some(o => o.t === 'talk')) { } G.closeAll(); renderTracker(); }
  else if (d.shop) { $('dialog').hidden = true; G.openPanel('shop'); }
  else if (d.board) { $('dialog').hidden = true; G.openPanel('contracts'); }
  else if (d.st) { $('dialog').hidden = true; G.openPanel('station', d.st); }
  else if (d.best) { $('dialog').hidden = true; pTab.char = 'best'; G.openPanel('char'); }
  else if (d.hunt) { $('dialog').hidden = true; G.openPanel('hunts'); }
  else if (d.world) { $('dialog').hidden = true; pTab.map = 'mundo'; G.openPanel('map'); }
  else G.closeAll();
}

/* ---------- tela inicial ---------- */
let newSel = { cls: null, diff: 'normal', slot: 0 };
function renderTitle() {
  const t = $('title'); t.hidden = false; const free = [0, 1, 2].find(i => !slotUsed(i));
  let h = `<div class="twrap"><div class="logo"><small>RPG de ação em pixel art</small><h1>Crônicas de Pedravale</h1><p>Proteja a vila, cace monstros com mecânicas próprias, colete recursos, forje equipamentos e cozinhe pratos que dão poderes.</p></div><div class="tmain">${btn('Novo jogo', free === undefined ? 'data-newfull="1"' : `data-new="${free}"`, 'big')}${btn('Carregar jogo', 'data-load="1"', 'big')}</div><input type="file" id="saveFile" accept=".json,.txt,application/json,text/plain" class="fpick" tabindex="-1" aria-hidden="true"><p class="note" id="loadMsg">${G.loadMsg ? esc(G.loadMsg) : ''}</p>`;
  if (G.pendingLoad && !loadSlot(G.pendingLoad.slot)) G.pendingLoad = null;
  if (G.pendingLoad) { const pl = G.pendingLoad, cur = loadSlot(pl.slot); h += `<div class="sc"><div class="cb"><h4>Substituir o save deste aparelho?</h4><div class="meta">Neste aparelho: ${esc(cur.name)}, nível ${cur.lvl}, salvo em ${new Date(cur.savedAt).toLocaleString('pt-BR')}.</div><div class="meta">No arquivo: ${esc(pl.o.name)}, nível ${pl.o.lvl}, salvo em ${pl.o.savedAt ? new Date(pl.o.savedAt).toLocaleString('pt-BR') : 'data desconhecida'}.</div><div class="meta">O save deste aparelho é mais recente que o do arquivo.</div><div class="row">${btn('Carregar o arquivo mesmo assim', 'data-loadok="1"')}${btn('Cancelar', 'data-loadno="1"', 'ghost')}</div></div></div>`; }
  h += `<h2>Salvos neste aparelho</h2><div class="slots3">`;
  for (let s = 0; s < 3; s++) {
    const d = loadSlot(s);
    h += d ? `<div class="sc">${ic(CLASSES[d.cls].sprite, 'big')}<div class="cb"><h4>${esc(d.name)}</h4><div class="meta">${CLASSES[d.cls].name} · nível ${d.lvl} · ${DIFFS[d.diff].name}${d.title && typeof achvName === 'function' && achvName(d.title) ? ` · <span class="ttl">${esc(achvName(d.title))}</span>` : ''}</div><div class="meta">${esc(REGIONS[d.region] ? REGIONS[d.region].name : '')} · ${Math.floor((d.play || 0) / 60)} min de jogo</div>${d._bak ? '<div class="meta">O último save estava danificado: recuperado da cópia de segurança.</div>' : ''}<div class="row">${btn('Jogar', `data-play="${s}"`)}${btn(G.delConfirm === s ? 'Confirmar exclusão' : 'Apagar', `data-del="${s}"`, 'ghost')}</div></div></div>`
      : slotUsed(s) ? `<div class="sc"><div class="cb"><h4>Espaço ${s + 1} danificado</h4><div class="meta">O save deste espaço não pôde ser lido e não há cópia de segurança. Use "Carregar jogo" com um arquivo salvo ou apague o espaço.</div><div class="row">${btn(G.delConfirm === s ? 'Confirmar exclusão' : 'Apagar', `data-del="${s}"`, 'ghost')}</div></div></div>`
      : `<div class="sc empty"><div class="cb"><h4>Espaço ${s + 1} vazio</h4><div class="meta">Use "Novo jogo" ou "Carregar jogo".</div></div></div>`;
  }
  h += `</div>${CLOUD.state !== 'off' || window.claude ? `<p class="note" id="cloudSt">${esc(CLOUD.label())}</p>` : ''}<p class="note">O jogo salva sozinho neste aparelho, mesmo sem internet. Para ter uma cópia de segurança, use Menu › Salvar em arquivo.</p><div class="row">${btn('Colar código de save', 'data-imp="1"', 'ghost')}</div><div id="impBox" hidden><textarea id="impTxt" placeholder="Cole aqui o código de save"></textarea><div class="row">${btn('Carregar no primeiro espaço livre', 'data-impgo="1"')}<span class="note" id="impMsg"></span></div></div>
  <div class="howto"><div><b>Celular</b>Arraste no lado esquerdo para andar. Botões à direita: ataque, habilidades, esquiva, interação e poções. Funciona melhor com o celular deitado.</div><div><b>Teclado</b>WASD andar · Espaço atacar · 1–5 habilidades · Shift esquiva · E interagir · B bolsa · C personagem · Q missões · M mapa · Mouse: clique esquerdo ataca, direito esquiva</div><div><b>Créditos</b>Arte, fontes e sons de Ninja Adventure, de Pixel-boy e AAA (CC0), e Kenney (kenney.nl, CC0). Motor Phaser.</div></div></div>`;
  t.innerHTML = h;
  $('saveFile').onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) loadSaveFile(f); };
}
/* Carregar jogo: lê o arquivo escolhido no app Arquivos, põe no espaço do mesmo herói (ou no primeiro livre) e entra no jogo */
function setLoadMsg(m) { G.loadMsg = m; const e = document.getElementById('loadMsg'); if (e) e.textContent = m; }
async function loadSaveFile(f) {
  let txt = ''; try { txt = await f.text(); } catch (e) { return setLoadMsg('Não foi possível ler o arquivo.'); }
  const o = parseSaveText(txt); if (!o) return setLoadMsg(`"${f.name}" não é um save de Crônicas de Pedravale.`);
  const slots = [0, 1, 2].map(loadSlot);
  let s = o.cid ? slots.findIndex(d => d && d.cid === o.cid) : -1;
  if (s < 0) s = slots.findIndex(d => d && !d.cid && !o.cid && d.name === o.name && d.cls === o.cls);
  if (s < 0) s = [0, 1, 2].findIndex(i => !slotUsed(i));
  if (s < 0) return setLoadMsg('Os 3 espaços deste aparelho estão ocupados. Apague um personagem abaixo e carregue de novo.');
  const cur = slots[s];
  if (cur && (cur.savedAt || 0) > (o.savedAt || 0)) { G.pendingLoad = { o, slot: s }; G.loadMsg = ''; renderTitle(); return; }
  applyLoad(o, s);
}
function applyLoad(o, s) {
  G.pendingLoad = null; G.loadMsg = '';
  o.slot = s; o.savedAt = Date.now(); store.set(SKEY(s), JSON.stringify(o)); cloudPush(s, true);
  G.startGame(loadSlot(s));
}
function renderNew() {
  const t = $('title');
  let h = `<div class="twrap"><div class="logo"><small>Novo personagem · espaço ${newSel.slot + 1}</small><h1>Escolha sua classe</h1></div><div class="classes">`;
  for (const [k, c] of Object.entries(CLASSES)) {
    h += `<button type="button" class="cls${newSel.cls === k ? ' on' : ''}" data-cls="${k}" style="--c:${c.css}">${ic(c.sprite, 'huge')}<h3>${c.name}</h3><p>${esc(c.desc)}</p><p class="pas"><b>${esc(c.passive[0])}:</b> ${esc(c.passive[2])}</p><div class="chips">${c.slots.map(id => `<span class="chip">${ic(SK[id].icon)}${esc(SK[id].name)}</span>`).join('')}</div><small>Recurso: ${c.res} · Armadura de ${c.armor}</small></button>`;
  }
  h += `</div><h2>Nome</h2><input id="nmIn" maxlength="16" placeholder="${newSel.cls ? CLASSES[newSel.cls].name : 'Seu nome'}" value="${esc(newSel.name || '')}"><h2>Dificuldade</h2><div class="diffs">`;
  for (const [k, d] of Object.entries(DIFFS)) h += `<button type="button" class="dif${newSel.diff === k ? ' on' : ''}" data-dif="${k}"><b>${d.name}</b><small>${esc(d.desc)}</small><i>XP ×${d.xp} · ouro ×${d.gold} · drops ×${d.drop}</i></button>`;
  h += `</div><p class="note">Em qualquer dificuldade, cair custa 10% do ouro que você leva.</p><div class="row">${btn('Começar aventura', 'data-start="1"', 'big', !newSel.cls)}${btn('Voltar', 'data-back="1"', 'ghost')}</div></div>`;
  t.innerHTML = h;
}
function titleClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; G.audioUnlock && G.audioUnlock(); sfx('click');
  if (d.play) { G.startGame(loadSlot(+d.play)); return; }
  if (d.del) { const s = +d.del; if (G.delConfirm === s) { store.del(SKEY(s)); store.del(SKEY(s) + '_bak'); cloudDelete(s); G.delConfirm = null; } else G.delConfirm = s; renderTitle(); return; }
  if (d.new) { newSel = { cls: null, diff: 'normal', slot: +d.new }; renderNew(); return; }
  if (d.load) { setLoadMsg(''); $('saveFile').click(); return; }
  if (d.loadok) { const pl = G.pendingLoad; if (pl) applyLoad(pl.o, pl.slot); return; }
  if (d.loadno) { G.pendingLoad = null; renderTitle(); return; }
  if (d.newfull) { setLoadMsg('Os 3 espaços deste aparelho estão ocupados. Apague um personagem abaixo para começar outro.'); return; }
  if (d.imp) { $('impBox').hidden = !$('impBox').hidden; return; }
  if (d.impgo) { try { const o = decodeSave($('impTxt').value); if (!o || !CLASSES[o.cls] || !o.lvl) throw 0; let s = [0, 1, 2].find(i => !slotUsed(i)); if (s === undefined) { $('impMsg').textContent = 'Todos os espaços estão ocupados. Apague um.'; return; } o.slot = s; o.savedAt = Date.now(); store.set(SKEY(s), JSON.stringify(o)); cloudPush(s, true); renderTitle(); } catch (err) { $('impMsg').textContent = 'Código inválido.'; } return; }
  if (d.cls) { newSel.name = $('nmIn') ? $('nmIn').value : ''; newSel.cls = d.cls; renderNew(); return; }
  if (d.dif) { newSel.name = $('nmIn') ? $('nmIn').value : ''; newSel.diff = d.dif; renderNew(); return; }
  if (d.back) { G.loadMsg = ''; renderTitle(); return; }
  if (d.start) { const nm = ($('nmIn').value || '').trim() || CLASSES[newSel.cls].name; const np = newPlayer(newSel.cls, nm, newSel.diff, newSel.slot); np.savedAt = Date.now(); store.set(SKEY(newSel.slot), JSON.stringify(np)); cloudPush(newSel.slot, true); G.startGame(np); }
}
function setupUI() {
  $('pClose').onclick = G.closeAll; $('pBody').addEventListener('click', panelClick); $('dialog').addEventListener('click', dialogClick); $('title').addEventListener('click', titleClick);
  $('panel').addEventListener('pointerdown', e => { if (e.target.id === 'panel') G.closeAll(); });
  setupControls(); addEventListener('resize', resizeOverlay);
}
bus.on('death', () => { for (const c of [...P.contracts.active, ...P.daily.list]) if (c.nodeath && !c.claimed && c.prog < c.n) { c.prog = 0; G.toast(`Contrato "${c.label}" reiniciado: você caiu.`, 3000); } });
bus.on('death', lost => { $('dead').hidden = false; G.toast(`Você caiu! Perdeu ${lost} de ouro.`, 3000); });
bus.on('hurt', () => { const v = $('vig'); v.classList.remove('flashred'); void v.offsetWidth; v.classList.add('flashred'); if (navigator.vibrate && G.settings.vib !== 0) try { navigator.vibrate(25); } catch (e) { } });
