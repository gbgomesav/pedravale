// Fase B do ajuste de 10/12/2026: Deserto Rubro, Cratera Vulcânica, 13 monstros novos, 2 chefes, 2 mini-chefes, afixos novos, gêiseres
// uso: node tests/fase_b_2026-12-10.js [classe]   (servidor do docs/ na porta 8790)
const { start } = require('./audit/lib.js');
(async () => {
  const cls = process.argv[2] || 'esp';
  const A = await start(cls); const { ev, region, gwait, shot, page } = A; const falhas = [];
  const ok = (c, msg) => { if (!c) falhas.push(msg); };
  await ev(() => { window.__pv.gainXP(4e6); P.hp = P.st.hp; });

  // 1) mapas novos: oásis retangular, chegadas livres, pedra-guia fora da água, picos com ponta, arena, nós
  const mapas = await ev(() => {
    const out = {};
    for (const id of ['ruinas', 'deserto', 'vulcao']) {
      const m = getMap(id), f = [];
      for (const e of m.exits) { const i = e.iy * m.w + e.ix; if (m.solid[i]) f.push(`chegada bloqueada ${e.d}`); }
      if (!m.waystone || m.water[m.waystone.y * m.w + m.waystone.x]) f.push('pedra-guia na água');
      if (REGIONS[id].boss && (!m.arena || m.water[m.arena.y * m.w + m.arena.x])) f.push('arena');
      let water = 0, inPool = 0; for (let i = 0; i < m.w * m.h; i++) if (m.water[i]) water++;
      if (m.pools) { for (const p of m.pools) for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) { if (m.water[y * m.w + x]) inPool++; else f.push('lagoa furada'); } if (water !== inPool) f.push(`água fora das lagoas ${water - inPool}`); }
      let tips = 0, spires = 0; for (let y = 2; y < m.h; y++) for (let x = 0; x < m.w - 2; x++) { const p = m.props[y * m.w + x]; if (p === 'NV:228' || p === 'NV:231') { spires++; if (m.over[(y - 2) * m.w + x + 1] === (p === 'NV:228' ? 'NV:165' : 'NV:168')) tips++; } }
      if (spires !== tips) f.push(`pico sem ponta ${spires - tips}/${spires}`);
      const nodes = {}; for (const n of m.nodes) nodes[n.type] = (nodes[n.type] || 0) + 1;
      let deco = 0; for (const p of m.props) if (p && /^(NS|NV|NX):/.test(p)) deco++;
      out[id] = { f, exits: m.exits.map(e => e.d + '→' + e.to), pools: (m.pools || []).length, water, spires, camps: m.camps.length, nodes, deco, lights: m.lights.length };
    }
    return out;
  });
  console.log('mapas', JSON.stringify(mapas));
  for (const [id, r] of Object.entries(mapas)) for (const f of r.f) falhas.push(id + ': ' + f);
  ok(mapas.deserto.pools >= 2, 'deserto com menos de 2 lagoas');
  ok(mapas.vulcao.water > 40, 'vulcão sem lava');
  ok(mapas.deserto.nodes.ouro >= 8 && mapas.deserto.nodes.palmeira >= 15, 'nós do deserto');
  ok(mapas.vulcao.nodes.obsidiana >= 8, 'obsidiana');
  ok(mapas.ruinas.exits.includes('e→deserto'), 'saída leste das ruínas');

  // 2) travessia real das saídas: herói pisa na saída e o jogo troca o mapa; na chegada não fica preso
  const trav = [];
  for (const [de, para] of [['ruinas', 'deserto'], ['deserto', 'vulcao'], ['vulcao', 'deserto'], ['deserto', 'ruinas']]) {
    await region(de, 'way');
    await ev(para => { const e = G.map.exits.find(x => x.to === para); P.x = e.x * 16 + 8; P.y = e.y * 16 + 8; }, para);
    await page.waitForFunction(para => !G.changing && G.map && G.map.id === para && window.__pv.P.sprite && window.__pv.P.sprite.active, para, { timeout: 30000 });
    await A.wait(400);
    const r = await ev(de => ({ id: G.map.id, livre: !blocked(P.x, P.y, PR), perto: (() => { const e = G.map.exits.find(x => x.to === de); return Math.round(Math.hypot(P.x - (e.ix * 16 + 8), P.y - (e.iy * 16 + 12))); })() }), de);
    trav.push(`${de}→${r.id} livre=${r.livre} dist=${r.perto}`); ok(r.livre && r.perto < 40, `chegada ${de}→${para}`);
  }
  console.log('travessias', trav.join(' | '));

  // 3) capturas dos mapas (deserto com oásis; vulcão com lava)
  await region('deserto', 'way'); await A.wait(600); await shot('fb_deserto_chegada');
  await ev(() => { const p = G.map.pools[0]; P.x = (p.x + p.w + 3) * 16; P.y = (p.y + 2) * 16; for (const m of G.mobs) if (!m.def.boss) despawnMob(m); }); await A.wait(900); await shot('fb_deserto_oasis');
  await region('vulcao', 'way'); await A.wait(600); await shot('fb_vulcao_chegada');
  await ev(() => { const m = G.map; let best = null; for (let y = 6; y < m.h - 6; y++) for (let x = 6; x < m.w - 6; x++) if (m.water[y * m.w + x] && !m.solid[y * m.w + x + 3] && (!best || Math.hypot(x - m.w / 2, y - m.h / 2) < best.d)) best = { x, y, d: Math.hypot(x - m.w / 2, y - m.h / 2) }; P.x = (best.x + 3) * 16 + 8; P.y = best.y * 16 + 8; for (const o of G.mobs) if (!o.def.boss) despawnMob(o); }); await A.wait(900); await shot('fb_vulcao_lava');

  // 4) monstros novos: nascem, atacam e morrem sem erro
  await region('deserto', 'way');
  const tipos = ['cobra', 'serpente', 'cuspidor', 'caveira', 'rex', 'morcego_ouro', 'toupeira_areia', 'chama', 'lagarto_magma', 'fera_brasa', 'larva', 'dragaozinho', 'olho_chama'];
  const mons = {};
  // conta os golpes que chegaram ao herói (o escudo de mana do Mago pode absorver tudo e a vida não cai)
  await ev(() => { if (!window.__hpw) { const h0 = hurtPlayer; window.__hpw = 1; window.hurtPlayer = function (...a) { window.__hits = (window.__hits || 0) + 1; return h0.apply(this, a); }; } });
  for (const t of tipos) {
    await ev(t => { for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m); G.areas.forEach(a => a.life = 0); P.hp = P.st.hp; P.dead = false; P.status = {};
      const m = window.__pv.makeMob(t, 26, P.x + 55, P.y); m.state = 'chase'; window.__m = m; window.__st = new Set(); window.__hp0 = P.hp; window.__hurt = 0; window.__hits = 0; }, t);
    for (let k = 0; k < 24; k++) { await gwait(.25); await ev(() => { window.__st.add(window.__m.state); if (P.hp < P.st.hp) { window.__hurt++; P.hp = P.st.hp; } P.dead = false; }); }
    const r = await ev(() => {
      const m = window.__m, out = { st: [...window.__st].join(','), hurt: Math.max(window.__hurt, window.__hits), vis: !!(m.sprite && m.sprite.active), areas: G.areas.length, projs: G.projs.filter(q => q.owner === 'm').length };
      if (!m.dead) { m.untargetable = 0; m.state = 'chase'; for (let i = 0; i < 400 && !m.dead; i++) { m.shieldHp = 0; window.__pv.hitMob(m, 50, 'fis'); } }
      out.dead = m.dead; out.kids = G.mobs.filter(o => !o.dead && o.type === m.type && o.minion).map(o => (o.noSplit ? 'ns' : 's') + Math.round(o.maxhp)).join(',');
      return out;
    });
    mons[t] = r; ok(r.dead, t + ' não morreu');
  }
  console.log('monstros', JSON.stringify(mons));
  ok(mons.caveira.st.includes('fuse'), 'caveira não acendeu');
  ok(mons.lagarto_magma.st.includes('blow'), 'lagarto não soprou');
  ok(mons.larva.kids.split(',').filter(Boolean).length === 2 && mons.larva.kids.split(',').every(k => k.startsWith('ns')), 'larva não se dividiu em 2 que não se dividem');
  for (const t of ['cobra', 'cuspidor', 'dragaozinho', 'serpente', 'rex', 'chama', 'lagarto_magma', 'caveira']) ok(mons[t].hurt > 0, t + ' não acertou o herói');

  // 5) Olho Flamejante dá escudo; escudo absorve; caveira morta durante o pavio não explode
  const totem = await ev(async () => {
    for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m);
    const o = window.__pv.makeMob('olho_chama', 28, P.x + 120, P.y), c = window.__pv.makeMob('chama', 28, P.x + 100, P.y + 10); o.state = c.state = 'chase';
    await new Promise(r => setTimeout(r, 2500));
    const sh = c.shieldHp || 0, hp0 = c.hp; window.__pv.hitMob(c, .2, 'fis'); return { sh, absorveu: c.hp === hp0, aura: !!o.auraG };
  });
  console.log('totem', JSON.stringify(totem)); ok(totem.sh > 0 && totem.absorveu && totem.aura, 'escudo do totem');

  // 6) afixos novos
  const afx = await ev(async () => {
    const out = {}; const clear = () => { for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m); };
    clear(); let a = window.__pv.makeMob('rex', 26, P.x + 60, P.y), b = window.__pv.makeMob('rex', 26, P.x + 70, P.y + 20); a.affix = a.elite = { protetor: 1 }; a.state = b.state = 'chase'; a.protT = 0;
    await new Promise(r => setTimeout(r, 400)); out.protetor = (b.shieldHp || 0) > 0;
    const livre = () => { for (let r = 0; r < 480; r += 16) for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2, x = P.x + Math.cos(an) * r, y = P.y + Math.sin(an) * r; let ok = true; for (let dx = -40; dx <= 110 && ok; dx += 10) for (let dy = -24; dy <= 24 && ok; dy += 12) if (blocked(x + dx, y + dy, 5)) ok = false; if (ok) { P.x = x; P.y = y; return true; } } return false; };
    clear(); out.livre = livre(); a = window.__pv.makeMob('rex', 26, P.x + 100, P.y); a.affix = a.elite = { teleportador: 1 }; a.state = 'chase'; a.tpT2 = 0; P.face = 0; const x0 = a.x;
    await new Promise(r => setTimeout(r, 400)); out.teleporte = Math.round(a.x - x0);
    clear(); a = window.__pv.makeMob('rex', 26, P.x + 60, P.y); a.affix = a.elite = { invocador: 1 }; a.state = 'chase'; a.hp = a.maxhp * .4;
    await new Promise(r => setTimeout(r, 400)); out.invocou = G.mobs.filter(o => !o.dead && o.minion && o.type === 'rex').length;
    clear(); a = window.__pv.makeMob('rex', 26, P.x + 20, P.y); a.affix = a.elite = { espinhoso: 1 }; a.state = 'chase'; P.hp = P.st.hp; P.inv = 0; const h0 = P.hp; const d = window.__pv.hitMob(a, 1, 'fis'); out.espinhos = Math.round(h0 - P.hp) + '/' + d;
    clear(); return out;
  });
  console.log('afixos', JSON.stringify(afx));
  ok(afx.protetor, 'Protetor'); ok(afx.teleporte < -60, 'Teleportador'); ok(afx.invocou === 2, 'Invocador'); ok(+afx.espinhos.split('/')[0] > 0, 'Espinhoso');

  // 7) limite de 40 projéteis de monstro
  const cap = await ev(async () => {
    for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m);
    for (let i = 0; i < 24; i++) { const m = window.__pv.makeMob('cuspidor', 26, P.x + Math.cos(i) * 95, P.y + Math.sin(i) * 70); m.state = 'chase'; m.cd = 0; }
    let mx = 0; for (let k = 0; k < 50; k++) { P.hp = P.st.hp; P.dead = false; mx = Math.max(mx, G.projs.filter(q => q.owner === 'm').length); await new Promise(r => setTimeout(r, 100)); }
    for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m); return mx;
  });
  console.log('projéteis no máximo', cap); ok(cap <= 40, 'limite de projéteis');

  // 8) mini-chefes
  const minis = {};
  for (const reg of ['deserto', 'vulcao']) {
    minis[reg] = await ev(async reg => {
      for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m);
      const MI = MINIS[reg], m = window.__pv.makeMob(MI.base, MI.lvl, P.x + 70, P.y, { mini: MI }); m.state = 'chase'; const st = new Set();
      for (let k = 0; k < 120; k++) { st.add(m.state); P.hp = P.st.hp; P.dead = false; P.status = {}; await new Promise(r => setTimeout(r, 100)); }
      const out = { ai: m.def.ai, akey: m.akey, sscale: m.sscale, hp: m.maxhp, atk: Math.round(m.atk), st: [...st].join(',') };
      despawnMob(m); return out;
    }, reg);
  }
  console.log('minis', JSON.stringify(minis));
  ok(minis.deserto.ai === 'rex_mini' && minis.deserto.st.includes('roar'), 'Rex das Dunas sem rugido');
  ok(minis.vulcao.ai === 'dragon_mini' && minis.vulcao.st.includes('diveW'), 'Dragão Jovem sem mergulho');

  // 9) Ciclope das Areias: raio, serpentes (fase 2), redemoinhos e raio duplo (fase 3)
  await region('deserto', 'way');
  const cic = await ev(async () => {
    const b = G.boss, out = { tem: !!b, nome: b && b.def.name, hp: b && b.maxhp, atk: b && Math.round(b.atk) }; if (!b) return out;
    for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m);
    P.x = b.x - 60; P.y = b.y; b.state = 'chase'; const st = new Set(); let beam = 0, dbl = 0, serp = 0, whirl = 0;
    const tick = async (n) => { for (let k = 0; k < n; k++) { st.add(b.state); if (b.beam) { beam = 1; if (b.beam.tks.length === 2) dbl = 1; } serp = Math.max(serp, G.mobs.filter(o => !o.dead && o.minion && o.type === 'serpente').length); P.hp = P.st.hp; P.dead = false; P.status = {}; P.inv = 0; await new Promise(r => setTimeout(r, 100)); } };
    b.beamT = 0; await tick(40); out.fase1 = { beam, st: [...st].join(',') };
    b.hp = b.maxhp * .6; b.serpT = 0; await tick(30); out.fase2 = { serp };
    b.hp = b.maxhp * .3; endBeam(b); b.whirlT = 0; const fx0 = G.fx.length; await tick(10); whirl = G.fx.length - fx0; b.beamT = 0; await tick(30); out.fase3 = { dbl, whirl, phase: b.phase };
    b.hp = 1; window.__pv.hitMob(b, 5, 'fis'); out.morreu = b.dead; return out;
  });
  console.log('ciclope', JSON.stringify(cic));
  ok(cic.tem && cic.fase1.beam && cic.fase2.serp >= 1 && cic.fase3.dbl && cic.morreu, 'Ciclope: fases');

  // 10) Senhor das Chamas: meteoros, poças que crescem, divisão com sucesso, divisão com falha, reset no meio da divisão
  await region('vulcao', 'way');
  const sen = await ev(async () => {
    const b = G.boss, out = { tem: !!b, hp: b && b.maxhp, atk: b && Math.round(b.atk) }; if (!b) return out;
    for (const m of G.mobs) if (!m.dead && !m.def.boss) despawnMob(m);
    P.x = b.x - 90; P.y = b.y; b.state = 'chase';
    const tick = async n => { for (let k = 0; k < n; k++) { P.hp = P.st.hp; P.dead = false; P.status = {}; await new Promise(r => setTimeout(r, 100)); } };
    b.metT = 0; await tick(10); out.teles = G.tele.length;
    b.hp = b.maxhp * .6; b.lavaT = 0; b.chT = 0; await tick(40); out.poca = G.areas.some(a => a.lavaOf === b && a.r > 10); out.chamas = G.mobs.filter(o => !o.dead && o.minion && o.type === 'chama').length;
    b.hp = b.maxhp * .3; b.splitT = 0; b.state = 'chase'; await tick(15); out.dividiu = !!b.split && b.split.frags.length === 3 && b.untargetable === 1;
    if (b.split) { const hp0 = b.hp; for (const f of b.split.frags) while (!f.dead) window.__pv.hitMob(f, 50, 'fis'); await tick(5); out.sucesso = { perdeu: Math.round((hp0 - b.hp) / b.maxhp * 100), stun: +b.stun.toFixed(1), vis: b.sprite.visible, split: !!b.split }; }
    b.stun = 0; b.splitT = 0; b.state = 'chase'; await tick(10); const hp1 = b.hp; out.dividiu2 = !!b.split;
    if (b.split) b.split.t = .05; await tick(5); out.falha = { ganhou: Math.round((b.hp - hp1) / b.maxhp * 100), split: !!b.split };
    b.hp = b.maxhp * .3; b.splitT = 0; b.state = 'chase'; await tick(10); out.dividiu3 = !!b.split; b.state = 'return'; b.x = b.home.x; b.y = b.home.y; await tick(10);
    out.reset = { split: !!b.split, inv: b.invuln, frags: G.mobs.filter(o => !o.dead && o.fragOf).length, state: b.state };
    b.hp = 1; b.state = 'chase'; window.__pv.hitMob(b, 5, 'fis'); out.morreu = b.dead; return out;
  });
  console.log('senhor', JSON.stringify(sen));
  ok(sen.tem && sen.poca && sen.dividiu && sen.sucesso && sen.sucesso.perdeu >= 11 && sen.sucesso.stun > 0 && sen.dividiu2 && sen.falha.ganhou >= 19 && sen.dividiu3 && !sen.reset.split && !sen.reset.frags && sen.morreu, 'Senhor das Chamas: fases e divisão');

  // 11) gêiser: aviso perto do herói, 12% da vida
  const gei = await ev(async () => {
    for (const m of G.mobs) if (!m.dead) despawnMob(m); G.boss = null;
    const w = G.map.waystone; P.x = (w.x + 8) * 16; P.y = (w.y + 8) * 16; if (blocked(P.x, P.y, PR)) { P.x = G.map.w * 8; P.y = G.map.h * 8 + 60; }
    G.geyT = 0; const n0 = G.tele.length; await new Promise(r => setTimeout(r, 150)); const T = G.tele.find(t => t.color === 0xff5a2a); if (!T) return { tele: 0, n0, n1: G.tele.length };
    P.x = T.x; P.y = T.y; P.hp = P.st.hp; P.inv = 0; P.st.dodge = 0; const h0 = P.hp; await new Promise(r => setTimeout(r, 1300));
    return { tele: 1, dano: Math.round((h0 - P.hp) / P.st.hp * 100), burn: !!P.status.burn };
  });
  console.log('gêiser', JSON.stringify(gei)); ok(gei.tele && gei.dano >= 9 && gei.dano <= 20, 'gêiser');

  // 12) únicos novos, missões, contratos de chefe, itens
  const dados = await ev(() => {
    const out = {}, f = [];
    for (const b of ['ciclope_areias', 'senhor_chamas']) for (const s of ['esp', 'mag', 'arq', 'acc']) if (!GEAR[`u_${b}_${s}`]) f.push('falta único ' + b + '_' + s);
    for (const q of QUESTS.filter(q => /^c[67]_/.test(q.id))) for (const o of q.obj) { if (o.region && !REGIONS[o.region]) f.push(q.id + ' região'); if (o.mob && !MOBS[o.mob]) f.push(q.id + ' monstro ' + o.mob); if (o.item && !ITEMS[o.item]) f.push(q.id + ' item ' + o.item); }
    out.missoes = QUESTS.filter(q => /^c[67]_/.test(q.id)).length;
    for (const k of ['ouro', 'lingote_ouro', 'obsidiana', 'brasa_ardente', 'olho_ciclope', 'coracao_brasa']) if (!ITEMS[k] || !iconURL(ITEMS[k].icon)) f.push('item/ícone ' + k);
    const lv0 = P.lvl, alvo = {}; for (const L of [22, 25, 28]) { P.lvl = L; const s = new Set(); for (let i = 0; i < 300; i++) { const c = genContract(1, 5); if (c.t === 'cboss') s.add(c.target); } alvo[L] = [...s].join(','); } P.lvl = lv0; out.contratos = alvo;
    if (alvo[22].includes('ciclope') || alvo[22].includes('senhor') || alvo[25].includes('senhor')) f.push('contrato de chefe acima do nível');
    if (!alvo[25].includes('ciclope_areias') || !alvo[28].includes('senhor_chamas')) f.push('contrato do chefe novo não aparece');
    out.f = f; return out;
  });
  console.log('dados', JSON.stringify(dados)); for (const f of dados.f) falhas.push(f);

  const errs = await ev(() => G.errReport());
  console.log('erros no registro', JSON.stringify(errs).slice(0, 900));
  console.log('console', A.logs.filter(l => !/favicon|AudioContext|autoplay/i.test(l)).slice(0, 10));
  ok(!errs.length, 'erros registrados pelo jogo: ' + errs.length);
  ok(!A.logs.some(l => /pageerror/.test(l)), 'erro de página');
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close();
})();
