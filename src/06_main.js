/* ===== Principal: Phaser, cenas, laço do jogo ===== */
G.mode = 'boot'; G.paused = true; G.time = 0; G.clock = 60; G.shake = 0; G.hitstop = 0; G.tokens = 0;
G.dpr = Math.min(window.devicePixelRatio || 1, 2);
const SFX = {
  hit: ['hit1', 'hit2', 'hit3'], hitm: ['hitm1', 'hitm2'], hurt: ['hurt1', 'hurt2'], swing: ['swing1', 'swing2'], bow: ['bow1', 'bow2'], block: ['block'], break: ['break'], boom: ['boom'],
  chop: ['chop'], mine: ['mine1', 'mine2'], pluck: ['pluck1', 'pluck2'], splash: ['splash'], step: ['step0', 'step1', 'step2', 'step3'], coins: ['coins'], pop: ['pop1', 'pop2'], click: ['click'], open: ['open'], close: ['close'],
  error: ['error'], quest: ['quest'], mastery: ['mastery'], tick: ['tick'], anvil: ['anvil'], craft: ['craft'], cook: ['cook'], eat: ['eat'], potion: ['potion'], equip: ['equip'], kill: ['kill'], dash: ['dash'], die: ['die'],
  lvl: ['lvl'], questDone: ['questDone'], bossDie: ['bossDie'], rare: ['rare']
};
const SYN = { cast: [660, .18, 'sine', 1.9], fire: [220, .3, 'sawtooth', .5], ice: [1200, .25, 'triangle', .4], zap: [1500, .15, 'square', .3], shout: [180, .35, 'sawtooth', 1.6], howl: [300, .7, 'sine', 1.5], roar: [120, .4, 'sawtooth', .6], shield: [500, .3, 'triangle', 1.5], trap: [900, .1, 'square', .5], arrowRain: [700, .08, 'triangle', .6] };
const lastSfx = {};
G.sound = (k, v = .5) => {
  if (!G.settings.sound || !G.scene) return;
  const now = performance.now(); if (lastSfx[k] && now - lastSfx[k] < 55) return; lastSfx[k] = now;
  const sm = G.scene.sound;
  if (SFX[k]) { try { sm.play(pick(SFX[k]), { volume: v * (k === 'step' ? .5 : 1) }); } catch (e) { } return; }
  const s = SYN[k]; if (!s || !sm.context) return;
  try { const ctx = sm.context, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = s[2]; o.frequency.setValueAtTime(s[0], t); o.frequency.exponentialRampToValueAtTime(Math.max(40, s[0] * s[3]), t + s[1]); g.gain.setValueAtTime(.06 * v * 2, t); g.gain.exponentialRampToValueAtTime(.0001, t + s[1]); o.connect(g); g.connect(sm.destination || ctx.destination); o.start(t); o.stop(t + s[1] + .02); } catch (e) { }
};
/* ---------- registro de erros (fica no aparelho; Menu > Relatório de erros) ---------- */
const EKEY = 'pedravale2_err';
G.logErr = (e, where) => {
  try {
    const L = JSON.parse(store.get(EKEY) || '[]'), msg = String(e && e.message || e).slice(0, 200);
    const last = L[L.length - 1]; if (last && last.m === msg) { last.n = (last.n || 1) + 1; last.t = Date.now(); }
    else L.push({ t: Date.now(), m: msg, w: where, s: String(e && e.stack || '').split('\n').slice(0, 6).join(' | ').slice(0, 600), r: G.map && G.map.id, mode: G.mode });
    store.set(EKEY, JSON.stringify(L.slice(-15)));
  } catch (x) { }
  console.error(e);
};
G.errReport = () => { try { return JSON.parse(store.get(EKEY) || '[]'); } catch (e) { return []; } };
addEventListener('error', ev => G.logErr(ev.error || ev.message, 'window'));
addEventListener('unhandledrejection', ev => G.logErr(ev.reason, 'promise'));
/* ---------- música por região (Ninja Adventure, CC0) ----------
   Toca num elemento <audio> comum, não no Web Audio: no iPhone com a chave de silencioso ligada o Web Audio
   fica mudo, e tocar mídia comum faz o sistema tratar o jogo como "reprodução", liberando também os efeitos. */
const MUSIC = ['title', 'vila', 'campina', 'bosque', 'mina', 'pantano', 'ruinas', 'deserto', 'vulcao', 'boss', 'boss2', 'dg_toca', 'dg_templo', 'dg_tengu', 'evento'];
const musEl = new Audio(); musEl.loop = true; musEl.preload = 'auto';
const musBlob = {}; G.audioOk = false; G.audioErr = '';
async function musURL(k) { // blob: evita problemas de mídia vinda do cache do site offline
  if (musBlob[k]) return musBlob[k];
  try { const r = await fetch(`assets/music/${k}.mp3`); if (!r.ok) throw new Error('HTTP ' + r.status); return (musBlob[k] = URL.createObjectURL(await r.blob())); }
  catch (e) { G.audioErr = 'música: ' + (e.message || e); return `assets/music/${k}.mp3`; }
}
function musPlay() { if (!G.audioOk || !G.settings.music || !G.musKey) return; const p = musEl.play(); if (p && p.catch) p.catch(e => { G.audioErr = 'música: ' + (e.name || e.message); }); }
G.music = async key => {
  if (!G.settings.music) { musEl.pause(); G.musKey = null; return; }
  if (G.musKey === key) { if (musEl.paused && performance.now() - (G.musTry || 0) > 2000) { G.musTry = performance.now(); musPlay(); } return; }
  G.musKey = key; const url = await musURL(key); if (G.musKey !== key) return;
  musEl.src = url; musEl.volume = /^boss/.test(key) ? .5 : .38; musPlay();
};
G.audioUnlock = () => {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
  try { const sm = G.game && G.game.sound; if (sm && sm.context && sm.context.state !== 'running') sm.context.resume(); } catch (e) { G.audioErr = 'efeitos: ' + e.message; }
  if (!G.audioOk) { G.audioOk = true; musPlay(); } else if (musEl.paused && G.musKey && G.settings.music) musPlay();
};
['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, () => G.audioUnlock(), { capture: true, passive: true }));
addEventListener('visibilitychange', () => { if (document.hidden) musEl.pause(); else musPlay(); });
G.audioStatus = () => { const sm = G.game && G.game.sound; return `Efeitos: ${sm && sm.context ? (sm.context.state === 'running' ? 'ativos' : 'bloqueados (' + sm.context.state + ')') : 'sem Web Audio'} · Música: ${!G.settings.music ? 'desligada' : musEl.paused ? 'parada' : 'tocando'}${G.audioErr ? ' · último erro: ' + G.audioErr : ''}`; };
/* posições alinhadas ao pixel da tela: movimento suave sem tremer o sprite */
G.zoom = 3;
const snap = v => Math.round(v * G.zoom) / G.zoom;

class Boot extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    this.load.spritesheet('atlas', 'assets/atlas.png', { frameWidth: 16, frameHeight: 16 });
    loadArt(this);
    this.load.on('loaderror', f => G.logErr('falha ao carregar ' + f.key + ' (' + f.url + ')', 'carregamento'));
    for (const list of Object.values(SFX)) for (const k of list) this.load.audio(k, `assets/sfx/${k}.mp3`);
    const bar = document.getElementById('loadBar'); this.load.on('progress', v => { if (bar) bar.style.width = (v * 100) + '%'; });
  }
  create() {
    atlasImg = this.textures.get('atlas').getSourceImage();
    G.faceImg = this.textures.get('faces').getSourceImage(); G.skillImg = this.textures.get('skills').getSourceImage();
    G.equipImg = this.textures.exists('equip') ? this.textures.get('equip').getSourceImage() : null;
    makeAnims(this);
    document.querySelectorAll('img[data-ic]').forEach(i => i.src = iconURL(i.dataset.ic));
    document.getElementById('loading').hidden = true;
    G.mode = 'title'; renderTitle();
    this.scene.start('world');
  }
}
class World extends Phaser.Scene {
  constructor() { super('world'); }
  create() { // protegido: um erro aqui congelaria o jogo para sempre (a cena é recriada a cada troca de mapa)
    this.ready = false;
    try { this.build(); this.failN = 0; this.ready = true; }
    catch (e) {
      G.logErr(e, 'create'); G.changing = false; this.failN = (this.failN || 0) + 1;
      if (G.mode === 'play' && P && this.failN < 2) { P.region = 'vila'; G.spawnHow = 'spawn'; G.toast && G.toast('Erro ao abrir o mapa. Voltando à vila (registrado no Menu).', 3500); setTimeout(() => G.restartWorld(), 0); }
    }
  }
  build() {
    G.scene = this; G.changing = false;
    G.mobs = []; G.projs = []; G.tele = []; G.areas = []; G.floats = []; G.fx = []; G.parts = []; G.corpses = []; G.traps = []; G.fires = []; for (const c of G.carcass || []) if (c.spr && c.spr.active) c.spr.destroy(); G.carcass = []; if (P) { P.flag = null; P.egideOn = 0; }
    const id = G.mode === 'play' ? P.region : 'vila', m = getMap(id); G.map = m;
    buildMapLayers(this, m);
    const cam = this.cameras.main; cam.setBounds(0, 0, m.w * 16, m.h * 16); cam.roundPixels = false; this.fitZoom();
    setupLight(this);
    this.npcSpr = [];
    for (const n of m.npcs) { const s = actor(this, ART.npc[n.id], n.x * 16 + 8, n.y * 16 + 15).setDepth(n.y * 16 + 15); animate(s, 0, false); this.add.ellipse(n.x * 16 + 8, n.y * 16 + 15, 10, 4, 0, .28).setDepth(2); this.npcSpr.push({ s, n, d: 0 }); m.solid[n.y * m.w + n.x] = 1; }
    this.plotSpr = m.plots.map(p => this.add.sprite(p.x * 16 + 8, p.y * 16 + 16, 'atlas', 0).setOrigin(.5, 1).setDepth(p.y * 16 + 4).setVisible(false));
    G.drawPlots = () => { if (G.mode !== 'play') return; this.plotSpr.forEach((s, i) => { const st = plotState(i); if (st.empty) { s.setVisible(false); return; } const base = { cenoura: 0, nabo: 12, milho: 24, tomate: 36, repolho: 48, trigo: 60 }[st.C.crop]; s.setFrame(fr('F:' + (base + 4 + Math.min(2, Math.floor(st.f * 3))))).setVisible(true); }); };
    if (G.mode !== 'play') { cam.centerOn(m.w * 8, m.h * 8); this.titleT = 0; G.music('title'); return; }
    // posição de chegada
    let sx = m.spawn.x * 16 + 8, sy = m.spawn.y * 16 + 12;
    const how = G.spawnHow || 'pos';
    if (how === 'way' && m.waystone) { sx = m.waystone.x * 16 + 8; sy = m.waystone.y * 16 + 30; }
    else if (how.startsWith('from:')) { const e = m.exits.find(x => x.to === how.slice(5)); if (e) { sx = e.ix * 16 + 8; sy = e.iy * 16 + 12; } }
    else if (how === 'pos' && P.pos && P.region === m.id) { sx = P.pos[0]; sy = P.pos[1]; }
    else if (how === 'dgout' && m.dgIn) { sx = m.dgIn.x * 16 + 8; sy = (m.dgIn.y + 1) * 16 + 12; } // saiu da masmorra: na porta dela
    if (blocked(sx, sy, PR)) { for (let r = 1; r < 8; r++) { let ok = false; for (let a = 0; a < 8; a++) { const x = sx + Math.cos(a / 8 * 6.28) * r * 12, y = sy + Math.sin(a / 8 * 6.28) * r * 12; if (!blocked(x, y, PR)) { sx = x; sy = y; ok = true; break; } } if (ok) break; } }
    if (blocked(sx, sy, PR)) { const tx0 = Math.floor(sx / 16), ty0 = Math.floor(sy / 16); search: for (let r = 1; r < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const x = (tx0 + dx) * 16 + 8, y = (ty0 + dy) * 16 + 12; if (inb(m, tx0 + dx, ty0 + dy) && !blocked(x, y, PR)) { sx = x; sy = y; break search; } } }
    P.x = sx; P.y = sy; G.spawnHow = 'pos';
    makePlayerSprite(this); this.camX = P.x; this.camY = P.y - 8; cam.centerOn(this.camX, this.camY);
    setupSpawns(); advOnMap(); // encontros e eventos recomeçam; alvos do Quadro aparecem
    G.drawPlots();
    if (!P.visited[m.id]) { P.visited[m.id] = 1; }
    questProgress('reach', m.id, 1);
    G.zone(m.name, REGIONS[m.id].sub);
    renderActions(); renderTracker(); calcStats();
    G.music(m.id);
    G.paused = !!G.panel; this.miniT = 0; this.trT = 0; this.saveT = 0; this.interT = 0; this.nodeT = 0;
  }
  fitZoom() {
    const W = Math.round(innerWidth * G.dpr), H = Math.round(innerHeight * G.dpr);
    if (this.scale.width !== W || this.scale.height !== H) this.scale.resize(W, H);
    const c = this.game.canvas; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
    let mid = Math.max(2, Math.round(H / 250)); if (W / mid < 340) mid = Math.max(2, Math.floor(W / 340)); // "média"
    const z = [mid + 1, mid, Math.max(1, mid - 1)][G.settings.cam || 0]; // perto (padrão), média, longe: sempre três zooms diferentes
    this.cameras.main.setZoom(z); this.cameras.main.setSize(W, H); G.zoom = z;
  }
  update(t, delta) {
    if (G.changing || !this.ready) return; // troca de mapa em andamento (ou cena que falhou ao montar): não mexe em nada
    try { this.step(delta); }
    catch (e) { G.logErr(e, 'update'); if (!this.errShown) { this.errShown = 1; G.toast && G.toast('Um erro foi contornado e registrado (Menu > Relatório de erros).', 3500); } }
  }
  step(delta) {
    const dt = Math.min(delta / 1000, .05);
    if (G.mode !== 'play') { this.titleT += dt; const cam = this.cameras.main; cam.centerOn(G.map.w * 8 + Math.sin(this.titleT * .1) * 160, G.map.h * 8 + Math.cos(this.titleT * .13) * 90); updateLight(this); return; }
    updateParts(dt); updateFxList(dt);
    if (G.paused) { updateLight(this); drawOverlay(0); return; }
    if (G.hitstop > 0) { G.hitstop -= dt; drawOverlay(0); return; }
    G.time += dt; P.play = (P.play || 0) + dt; G.clock += dt; if (G.potCd > 0) G.potCd -= dt;
    if (G.streak.t > 0) G.streak.t -= dt;
    const night = isNight(); if (night && !this.wasNight) { G.bloodMoon = chance(.12); if (G.bloodMoon && G.map.id !== 'vila') G.toast('Lua de Sangue! Monstros renascem duas vezes mais rápido e dão +50% de XP.'); } this.wasNight = night;
    G.tokens = G.mobs.reduce((n, m) => n + (!m.dead && m.state === 'wind' && !m.def.ranged ? 1 : 0), 0);
    updatePlayer(dt);
    for (const m of G.mobs) updateMob(m, dt);
    separateMobs(); updateProjs(dt); updateTele(dt); updateAreas(dt); updateTraps(dt); updateChannel(dt); updateBuffs(dt);
    updateSpawns(dt * (G.bloodMoon && night ? 2 : 1));
    updateHazards(dt);
    dgTick(dt); sxTick(dt); advTick(dt); // masmorras, conjuntos novos, missões com mecânica, eventos e conquistas
    if ((this.nodeT -= dt) <= 0) { this.nodeT = 1; updateNodes(); G.drawPlots(); } if ((this.glT = (this.glT || 0) - dt) <= 0) { this.glT = 1.5; glintNodes(); }
    if ((this.interT -= dt) <= 0) { this.interT = .15; G.inter = findInteract(); }
    if (G.changing) return; // um canal (pedra-guia, voltar à vila) ou o renascimento trocou o mapa neste quadro
    if (!P.dead && !P.dash && !P.pull) for (const e of G.map.exits) { if (Math.hypot(P.x - (e.x * 16 + 8), P.y - (e.y * 16 + 8)) < 20) { G.gotoRegion(e.to, 'from:' + G.map.id); return; } }
    for (const s of this.npcSpr) { const dx = P.x - s.s.x, dy = P.y - s.s.y; if (dx * dx + dy * dy < 48 * 48) { const d = dirOf(Math.atan2(dy, dx), s.d); if (d !== s.d) { s.d = d; animate(s.s, d, false); } } }
    fadeCanopy(this, dt);
    if (G.boss && !G.boss.dead && G.boss.state !== 'idle' && G.boss.state !== 'return' && G.boss.dp < 260) G.music(G.boss.def.music || 'boss'); else G.music(advMusic() || G.map.id);
    for (const f of G.fires) if (f.spr) { f.spr.setScale(1 + Math.sin(G.time * 12) * .05); if (f.t <= .1) { f.spr.destroy(); f.spr = null; } }
    updateWeather(this, dt);
    const cam = this.cameras.main, k = 1 - Math.pow(.0005, dt); // câmera suave, presa ao pixel da tela
    const mv = moveVec(), la = 1 - Math.pow(.05, dt); this.lookX = (this.lookX || 0) + (mv.x * 26 - (this.lookX || 0)) * la; this.lookY = (this.lookY || 0) + (mv.y * 18 - (this.lookY || 0)) * la; // olha um pouco à frente
    // luta de chefe: a câmera puxa um pouco na direção do chefe; com a tela deitada, chefes altos logo acima do herói ficavam com o corpo fora do quadro
    const B = G.boss, bf = B && !B.dead && B.sprite && B.state !== 'idle' && B.state !== 'return' && B.dp < 220;
    const bx = bf ? clamp((B.x - P.x) * .4, -70, 70) : 0, by = bf ? clamp((B.y - B.sprite.displayHeight * .45 - P.y) * .4, -42, 42) : 0;
    this.bossX = (this.bossX || 0) + (bx - (this.bossX || 0)) * la; this.bossY = (this.bossY || 0) + (by - (this.bossY || 0)) * la;
    this.camX += (P.x + this.lookX + this.bossX - this.camX) * k; this.camY += (P.y - 8 + this.lookY + this.bossY - this.camY) * k;
    cam.centerOn(this.camX, this.camY); cam.scrollX = snap(cam.scrollX); cam.scrollY = snap(cam.scrollY);
    if (G.shake > 0) { cam.shake(60, G.shake * .006, true); G.shake = Math.max(0, G.shake - dt * 3); }
    updateLight(this);
    updateHUD(); drawOverlay(dt);
    if ((this.miniT -= dt) <= 0) { this.miniT = .15; drawMini(); }
    if ((this.trT -= dt) <= 0) { this.trT = .5; renderTracker(); }
    if ((this.saveT += dt) > 20) { this.saveT = 0; G.save(true); }
  }
}
G.zone = (a, b) => { const z = $('zoneT'); z.innerHTML = `<b>${esc(a)}</b><small>${esc(b)}</small>`; z.style.opacity = 1; clearTimeout(G.zoneT); G.zoneT = setTimeout(() => z.style.opacity = 0, 2500); };
/* Troca de mapa. Antes: G.scene = null + restart() dentro do update; o resto do quadro (updateSpawns)
   lia G.scene.cameras, lançava erro e o laço do Phaser parava: o jogo congelava. Agora a cena continua
   válida e uma trava (G.changing) faz o update parar até a cena nova ser criada. */
G.gotoRegion = (id, how) => {
  if (!P || G.changing) return; G.cancelChannel('silent');
  P.region = id; G.spawnHow = how; G.boss = null;
  G.restartWorld();
};
G.restartWorld = () => { const sc = G.game && G.game.scene.getScene('world'); if (!sc) return; G.changing = true; sc.scene.restart(); };
const RECALL_CD = 60; // recarga do Voltar à vila: deixava de ser atalho de cura
G.recall = () => {
  if (G.map.id === 'vila') { G.toast('Você já está na vila.'); return; }
  if (G.map.dg) { G.toast('Na masmorra, saia pela escada da entrada ou pelo Menu.'); return; }
  const left = Math.ceil(RECALL_CD - (G.time - (G.recallAt ?? -999))); if (left > 0) { G.toast(`Voltar à vila disponível em ${left} s.`); return; }
  startChannel({ dur: 3, label: 'Voltando à vila…', icon: 'ND:43', done: () => { G.recallAt = G.time; G.gotoRegion('vila', 'way'); } });
};
G.respawn = () => { if (G.map && G.map.dg && G.dg) return dgRespawn(); $('dead').hidden = true; P.dead = false; P.hp = Math.round(P.st.hp * .4); P.mp = Math.round(P.st.mp * .4); /* renasce com 40%: morrer deixa de ser cura grátis */ P.status = {}; P.stats.deaths++; G.toast(`Você acordou na vila. Perdeu ${P.lostGold || 0} de ouro${P.lostXp ? ` e ${fmt(P.lostXp)} de XP` : ''}.`); G.gotoRegion('vila', 'spawn'); };
/* materiais juntados (ajuste 10/12/2026): Presa de Lobo vira Presa, Ectoplasma vira Essência Sombria (1 para 1) */
function migrateBag() {
  for (const [a, b] of Object.entries(MERGED)) if (P.bag[a]) { P.bag[b] = (P.bag[b] || 0) + P.bag[a]; delete P.bag[a]; }
  for (const c of [...(P.contracts.active || []), ...(P.contracts.offers || []), ...(P.daily.list || [])]) { if (c && MERGED[c.target]) c.target = MERGED[c.target]; if (c && c.items) for (const [a, b] of Object.entries(MERGED)) if (c.items[a]) { c.items[b] = (c.items[b] || 0) + c.items[a]; delete c.items[a]; } }
  P.gear = P.gear.filter(it => GEAR[it.key]); // peça que deixou de existir não quebra a bolsa
  for (const s of Object.keys(P.eq)) if (!itemByUid(P.eq[s])) delete P.eq[s];
  if (!P.eq.arma && P.gear[0]) P.eq.arma = P.gear[0].uid;
}
G.startGame = data => {
  const base = newPlayer(data.cls, data.name, data.diff || 'normal', data.slot || 0);
  P = Object.assign(base, JSON.parse(JSON.stringify(data)));
  for (const k of Object.keys(base)) if (P[k] === undefined || (typeof base[k] === 'object' && base[k] && !Array.isArray(base[k]) && (typeof P[k] !== 'object' || !P[k]))) P[k] = base[k];
  if (!itemByUid(P.eq.arma)) P.eq.arma = P.gear[0].uid;
  migrateTree(data.treeV);
  migrateBag();
  advInit(); // Fase D: Marcas, Quadro de Caçadas, conquistas (valores padrão nos saves antigos)
  Object.assign(P, { cds: {}, status: {}, sbuff: {}, inv: 0, dash: null, nextCrit: 0, combatT: 99, dead: false, face: 0, faceT: 0, atkAnim: 0, spin: 0, dodgeCd: 0, flashT: 0 });
  G.clock = P.clock || 60; G.bossDead = P.bossDead || {}; G.maps = {};
  calcStats(); P.hp = P.st.hp; P.mp = P.st.mp;
  refreshContracts();
  G.mode = 'play'; G.paused = false; G.panel = null; G.spawnHow = 'pos'; G.dg = null;
  if (REGIONS[P.region] && REGIONS[P.region].dg) { P.region = DUNGEONS[P.region].from; P.pos = null; P.dgBack = 1; }
  if (P.dgBack) { delete P.dgBack; G.spawnHow = 'dgout'; } // salvo dentro da masmorra: volta para a porta
  $('title').hidden = true; $('hud').hidden = false; $('joy').hidden = false; $('touch').hidden = false;
  store.set('pedravale2_last', String(P.slot));
  G.restartWorld();
  setTimeout(() => G.toast(P.lvl === 1 && !Object.keys(P.quests.done).length ? 'Fale com a Prefeita Lúcia (marcada com !) para começar.' : `Bem-vindo de volta, ${P.name}.`, 3500), 400);
  if (data.balV === undefined) setTimeout(() => G.mode === 'play' && G.toast('Novidade: classes reequilibradas (Arqueiro, Mago e Guerreiro) e chefes com mais vida.', 5000), 4200); // aviso único do ajuste de 11/12/2026: saves novos já vêm com balV
};
G.toTitle = () => {
  G.mode = 'title'; G.paused = true; $('hud').hidden = true; $('joy').hidden = true; $('touch').hidden = true; G.closeAll(); G.mode = 'title';
  P = null; G.boss = null; G.dg = null; renderTitle(); G.restartWorld();
};
const saveNow = () => { G.saveNow = 1; G.save(true); G.saveNow = 0; };
addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
addEventListener('pagehide', saveNow);

/* o laço do Phaser para de vez se o quadro lançar exceção; o envoltório registra e segue */
function guardLoop(game) {
  const raf = game.loop && game.loop.raf; if (!raf || raf.__guard) return; raf.__guard = 1;
  const safe = cb => cb.__safe ? cb : Object.assign(function (t) { try { cb(t); } catch (e) { G.logErr(e, 'laço'); } }, { __safe: 1 });
  if (raf.callback) raf.callback = safe(raf.callback);
  const start = raf.start.bind(raf); raf.start = (cb, f, d) => start(safe(cb), f, d);
}
window.addEventListener('load', () => {
  setupUI();
  cloudInit();
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: Math.round(innerWidth * G.dpr), height: Math.round(innerHeight * G.dpr), backgroundColor: '#1d1320',
    pixelArt: true, roundPixels: false, antialias: false, scale: { mode: Phaser.Scale.NONE }, input: { keyboard: false, mouse: false, touch: false, gamepad: false },
    audio: { disableWebAudio: false }, scene: [Boot, World], banner: false, fps: { target: 60 }
  });
  G.game = game;
  game.events.once('ready', () => guardLoop(game));
  let lastF = -1, still = 0; // vigia: se o laço parar por qualquer motivo, registra e religa
  setInterval(() => {
    const L = game.loop; if (!L || document.hidden || !L.running) { still = 0; lastF = -1; return; }
    if (L.frame !== lastF) { lastF = L.frame; still = 0; return; }
    if (++still < 3) return; still = 0;
    G.logErr('laço do jogo parado; religado pelo vigia', 'vigia');
    try { guardLoop(game); const step = L.hasFpsLimit ? L.stepLimitFPS.bind(L) : L.step.bind(L); L.raf.stop(); L.raf.start(step, L.forceSetTimeOut, L._target); } catch (e) { }
  }, 1000);
  addEventListener('resize', () => { const s = game.scene.getScene('world'); if (s && s.sys.isActive()) s.fitZoom(); });
  window.__pv = { G, get P() { return P; }, tryCast, dodge, interact, giveGear, addItem, gainXP, makeMob, hitMob };
});
