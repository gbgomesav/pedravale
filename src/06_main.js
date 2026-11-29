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
G.audioUnlock = () => { try { const sm = G.scene && G.scene.sound; if (sm && sm.context && sm.context.state === 'suspended') sm.context.resume(); } catch (e) { } };

class Boot extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    this.load.spritesheet('atlas', 'assets/atlas.png', { frameWidth: 16, frameHeight: 16 });
    for (const list of Object.values(SFX)) for (const k of list) this.load.audio(k, `assets/sfx/${k}.mp3`);
    const bar = document.getElementById('loadBar'); this.load.on('progress', v => { if (bar) bar.style.width = (v * 100) + '%'; });
  }
  create() {
    atlasImg = this.textures.get('atlas').getSourceImage();
    document.querySelectorAll('img[data-ic]').forEach(i => i.src = iconURL(i.dataset.ic));
    document.getElementById('loading').hidden = true;
    G.mode = 'title'; renderTitle();
    this.scene.start('world');
  }
}
class World extends Phaser.Scene {
  constructor() { super('world'); }
  create() {
    G.scene = this;
    G.mobs = []; G.projs = []; G.tele = []; G.areas = []; G.floats = []; G.fx = []; G.parts = []; G.corpses = []; G.traps = []; G.fires = [];
    const id = G.mode === 'play' ? P.region : 'vila', m = getMap(id); G.map = m;
    buildMapLayers(this, m);
    const cam = this.cameras.main; cam.setBounds(0, 0, m.w * 16, m.h * 16); cam.roundPixels = true; this.fitZoom();
    setupLight(this);
    this.npcSpr = [];
    for (const n of m.npcs) { const s = this.add.sprite(n.x * 16 + 8, n.y * 16 + 16, 'atlas', fr(NPCS[n.id].spr)).setOrigin(.5, 1).setDepth(n.y * 16 + 16); this.add.ellipse(n.x * 16 + 8, n.y * 16 + 16, 10, 4, 0, .28).setDepth(2); this.npcSpr.push({ s, n }); m.solid[n.y * m.w + n.x] = 1; }
    this.plotSpr = m.plots.map(p => this.add.sprite(p.x * 16 + 8, p.y * 16 + 16, 'atlas', 0).setOrigin(.5, 1).setDepth(p.y * 16 + 4).setVisible(false));
    G.drawPlots = () => { if (G.mode !== 'play') return; this.plotSpr.forEach((s, i) => { const st = plotState(i); if (st.empty) { s.setVisible(false); return; } const base = { cenoura: 0, nabo: 12, milho: 24, tomate: 36, repolho: 48, trigo: 60 }[st.C.crop]; s.setFrame(fr('F:' + (base + 4 + Math.min(2, Math.floor(st.f * 3))))).setVisible(true); }); };
    if (G.mode !== 'play') { cam.centerOn(m.w * 8, m.h * 8); this.titleT = 0; return; }
    // posição de chegada
    let sx = m.spawn.x * 16 + 8, sy = m.spawn.y * 16 + 12;
    const how = G.spawnHow || 'pos';
    if (how === 'way' && m.waystone) { sx = m.waystone.x * 16 + 8; sy = m.waystone.y * 16 + 30; }
    else if (how.startsWith('from:')) { const e = m.exits.find(x => x.to === how.slice(5)); if (e) { sx = e.ix * 16 + 8; sy = e.iy * 16 + 12; } }
    else if (how === 'pos' && P.pos && P.region === m.id) { sx = P.pos[0]; sy = P.pos[1]; }
    if (blocked(sx, sy, PR)) { for (let r = 1; r < 8; r++) { let ok = false; for (let a = 0; a < 8; a++) { const x = sx + Math.cos(a / 8 * 6.28) * r * 12, y = sy + Math.sin(a / 8 * 6.28) * r * 12; if (!blocked(x, y, PR)) { sx = x; sy = y; ok = true; break; } } if (ok) break; } }
    P.x = sx; P.y = sy; G.spawnHow = 'pos';
    makePlayerSprite(this); cam.startFollow(P.sprite, true, .18, .18); cam.centerOn(P.x, P.y);
    setupSpawns();
    G.drawPlots();
    if (!P.visited[m.id]) { P.visited[m.id] = 1; }
    questProgress('reach', m.id, 1);
    G.zone(m.name, REGIONS[m.id].sub);
    renderActions(); renderTracker(); calcStats();
    G.paused = !!G.panel; this.miniT = 0; this.trT = 0; this.saveT = 0; this.interT = 0; this.nodeT = 0;
  }
  fitZoom() {
    const W = Math.round(innerWidth * G.dpr), H = Math.round(innerHeight * G.dpr);
    if (this.scale.width !== W || this.scale.height !== H) this.scale.resize(W, H);
    const c = this.game.canvas; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
    const z = Math.max(2, Math.round(Math.min(H / 230, W / 170)));
    this.cameras.main.setZoom(z); this.cameras.main.setSize(W, H);
  }
  update(t, delta) {
    const dt = Math.min(delta / 1000, .05);
    if (G.mode !== 'play') { this.titleT += dt; const cam = this.cameras.main; cam.centerOn(G.map.w * 8 + Math.sin(this.titleT * .1) * 160, G.map.h * 8 + Math.cos(this.titleT * .13) * 90); updateLight(this); return; }
    updateParts(dt); updateFxList(dt);
    if (G.paused) { updateLight(this); drawOverlay(0); return; }
    if (G.hitstop > 0) { G.hitstop -= dt; drawOverlay(0); return; }
    G.time += dt; P.play = (P.play || 0) + dt; G.clock += dt; if (G.potCd > 0) G.potCd -= dt;
    if (G.streak.t > 0) G.streak.t -= dt;
    const night = isNight(); if (night && !this.wasNight) { G.bloodMoon = chance(.12); if (G.bloodMoon && G.map.id !== 'vila') G.toast('Lua de Sangue! Monstros mais ativos e +50% de XP.'); } this.wasNight = night;
    G.tokens = G.mobs.reduce((n, m) => n + (!m.dead && m.state === 'wind' && !m.def.ranged ? 1 : 0), 0);
    updatePlayer(dt);
    for (const m of G.mobs) updateMob(m, dt);
    separateMobs(); updateProjs(dt); updateTele(dt); updateAreas(dt); updateTraps(dt); updateChannel(dt); updateBuffs(dt);
    updateSpawns(dt * (G.bloodMoon && night ? 2 : 1));
    if ((this.nodeT -= dt) <= 0) { this.nodeT = 1; updateNodes(); G.drawPlots(); }
    if ((this.interT -= dt) <= 0) { this.interT = .15; G.inter = findInteract(); }
    if (!P.dead) for (const e of G.map.exits) { if (Math.hypot(P.x - (e.x * 16 + 8), P.y - (e.y * 16 + 8)) < 20) { G.gotoRegion(e.to, 'from:' + G.map.id); return; } }
    for (const s of this.npcSpr) s.s.y = s.n.y * 16 + 16 - Math.abs(Math.sin(G.time * 2 + s.n.x)) * 1;
    for (const f of G.fires) if (f.spr) { f.spr.setScale(1 + Math.sin(G.time * 12) * .05); if (f.t <= .1) { f.spr.destroy(); f.spr = null; } }
    updateWeather(this, dt); updateLight(this);
    const cam = this.cameras.main; if (G.shake > 0) { cam.shake(60, G.shake * .006, true); G.shake = Math.max(0, G.shake - dt * 3); }
    updateHUD(); drawOverlay(dt);
    if ((this.miniT -= dt) <= 0) { this.miniT = .15; drawMini(); }
    if ((this.trT -= dt) <= 0) { this.trT = .5; renderTracker(); }
    if ((this.saveT += dt) > 20) { this.saveT = 0; G.save(true); }
  }
}
G.zone = (a, b) => { const z = $('zoneT'); z.innerHTML = `<b>${esc(a)}</b><small>${esc(b)}</small>`; z.style.opacity = 1; clearTimeout(G.zoneT); G.zoneT = setTimeout(() => z.style.opacity = 0, 3000); };
G.gotoRegion = (id, how) => {
  if (!P) return; G.cancelChannel('silent');
  P.region = id; G.spawnHow = how; G.boss = null;
  const sc = G.scene; G.scene = null; sc.scene.restart();
};
G.recall = () => { if (G.map.id === 'vila') { G.toast('Você já está na vila.'); return; } startChannel({ dur: 3, label: 'Voltando à vila…', icon: 'pedra_guia', done: () => G.gotoRegion('vila', 'way') }); };
G.respawn = () => { $('dead').hidden = true; P.dead = false; P.hp = P.st.hp; P.mp = P.st.mp; P.status = {}; P.stats.deaths++; G.toast(`Você acordou na vila. Perdeu ${P.lostGold || 0} de ouro.`); G.gotoRegion('vila', 'spawn'); };
G.startGame = data => {
  const base = newPlayer(data.cls, data.name, data.diff || 'normal', data.slot || 0);
  P = Object.assign(base, JSON.parse(JSON.stringify(data)));
  for (const k of Object.keys(base)) if (P[k] === undefined || (typeof base[k] === 'object' && base[k] && !Array.isArray(base[k]) && (typeof P[k] !== 'object' || !P[k]))) P[k] = base[k];
  if (!itemByUid(P.eq.arma)) P.eq.arma = P.gear[0].uid;
  Object.assign(P, { cds: {}, status: {}, sbuff: {}, inv: 0, dash: null, nextCrit: 0, combatT: 99, dead: false, face: 0, faceT: 0, atkAnim: 0, spin: 0, dodgeCd: 0, flashT: 0 });
  G.clock = P.clock || 60; G.bossDead = P.bossDead || {}; G.maps = {};
  calcStats(); P.hp = P.st.hp; P.mp = P.st.mp;
  refreshContracts();
  G.mode = 'play'; G.paused = false; G.panel = null; G.spawnHow = 'pos';
  $('title').hidden = true; $('hud').hidden = false; $('joy').hidden = false; $('touch').hidden = false;
  store.set('pedravale2_last', String(P.slot));
  const sc = G.scene; G.scene = null; sc.scene.restart();
  setTimeout(() => G.toast(P.lvl === 1 && !Object.keys(P.quests.done).length ? 'Fale com a Prefeita Lúcia (marcada com !) para começar.' : `Bem-vindo de volta, ${P.name}.`, 3500), 400);
};
G.toTitle = () => {
  G.mode = 'title'; G.paused = true; $('hud').hidden = true; $('joy').hidden = true; $('touch').hidden = true; G.closeAll(); G.mode = 'title';
  P = null; G.boss = null; renderTitle(); const sc = G.scene; G.scene = null; if (sc) sc.scene.restart();
};
addEventListener('visibilitychange', () => { if (document.hidden) G.save(true); });
addEventListener('pagehide', () => G.save(true));

window.addEventListener('load', () => {
  setupUI();
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: Math.round(innerWidth * G.dpr), height: Math.round(innerHeight * G.dpr), backgroundColor: '#1d1320',
    pixelArt: true, roundPixels: true, antialias: false, scale: { mode: Phaser.Scale.NONE }, input: { keyboard: false, mouse: false, touch: false, gamepad: false },
    audio: { disableWebAudio: false }, scene: [Boot, World], banner: false, fps: { target: 60 }
  });
  G.game = game;
  addEventListener('resize', () => { const s = game.scene.getScene('world'); if (s && s.sys.isActive()) s.fitZoom(); });
  window.__pv = { G, get P() { return P; }, tryCast, dodge, interact, giveGear, addItem, gainXP, makeMob, hitMob };
});
