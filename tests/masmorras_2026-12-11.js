// Fase C do ajuste de 10/12/2026: masmorras (instâncias) e conjuntos de 5 peças com sinergias
// uso: node tests/masmorras_2026-12-11.js [classe] [masmorra|todas]   (servidor do docs/ na porta 8790)
const { start } = require('./audit/lib.js');
(async () => {
  const cls = process.argv[2] || 'esp', only = process.argv[3] || 'todas';
  const A = await start(cls); const { ev, region, gwait, shot, page } = A; const falhas = [];
  const ok = (c, msg) => { if (!c) falhas.push(msg); };
  await ev(() => { window.__pv.gainXP(4e6); P.hp = P.st.hp; P.bag.pocao_vida = 5; window.__msgs = []; window.__whirls = 0; const sw = spawnWhirls; spawnWhirls = (...a) => { window.__whirls++; return sw(...a); }; const t0 = G.toast, b0 = G.banner; G.toast = (m, ...a) => { window.__msgs.push(String(m)); return t0(m, ...a); }; G.banner = (m, s, ...a) => { window.__msgs.push(m + ' | ' + s); return b0(m, s, ...a); }; });
  const waitMap = id => page.waitForFunction(id => !G.changing && G.map && G.map.id === id && window.__pv.P.sprite && window.__pv.P.sprite.active, id, { timeout: 30000 });
  const killRoom = i => ev(i => { let n = 0; for (const o of G.mobs) if (!o.dead && (o.dgR === i || o.minion)) { killMob(o); n++; } return n; }, i);
  const toRoom = i => ev(i => { const r = G.map.rooms[i]; P.x = (r.x + r.w / 2) * 16 + 8; P.y = (r.y + r.h / 2) * 16 + 12; P.hp = P.st.hp; return { k: r.k, st: r.state }; }, i);
  const ids = only === 'todas' ? ['dg_toca', 'dg_templo', 'dg_tengu'] : [only];
  const res = {};
  for (const id of ids) {
    const R = { id }; res[id] = R;
    const from = await ev(id => DUNGEONS[id].from, id);
    await region(from, 'way');
    // 1) entrada no mundo: boca de caverna livre, alcançável a pé a partir da pedra-guia
    R.entrada = await ev(id => {
      const m = G.map, d = m.dgIn; if (!d || d.id !== id) return { erro: 'sem entrada' };
      const W = m.w, reach = new Uint8Array(W * m.h), q = [[m.waystone.x, m.waystone.y + 1]];
      while (q.length) { const [x, y] = q.pop(); if (x < 0 || y < 0 || x >= W || y >= m.h) continue; const i = y * W + x; if (reach[i] || m.solid[i]) continue; reach[i] = 1; q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
      return { x: d.x, y: d.y, livre: !m.solid[(d.y + 1) * W + d.x], alcanca: !!reach[(d.y + 1) * W + d.x], dist: Math.round(Math.hypot(d.x - m.waystone.x, d.y - m.waystone.y)) };
    }, id);
    ok(R.entrada.livre && R.entrada.alcanca, id + ': entrada bloqueada ou inalcançável ' + JSON.stringify(R.entrada));
    await ev(() => { const d = G.map.dgIn; P.x = d.x * 16 + 8; P.y = (d.y + 1) * 16 + 12; });
    await gwait(1.2);
    R.descoberta = await ev(id => !!P.dg[id] && P.dg[id].seen === 1, id);
    R.interage = await ev(() => { const o = findInteract(); return o && o.kind; });
    ok(R.interage === 'dgin', id + ': tocar na entrada não abre a masmorra (' + R.interage + ')');
    if (id === 'dg_toca') await shot('mc_entrada_' + id);
    await ev(() => interact(findInteract()));
    await page.waitForSelector('[data-fn="dgin"][data-h="0"]', { timeout: 5000 });
    R.heroicoTravado = await page.$eval('[data-fn="dgin"][data-h="1"]', b => b.disabled);
    if (id === 'dg_toca') await shot('mc_painel_' + id);
    await page.click('[data-fn="dgin"][data-h="0"]');
    await waitMap(id); await A.wait(400);
    // 2) mapa gerado: 6 salas (+ tesouro), portas, ligação de todas as salas com as portas abertas
    R.mapa = await ev(() => {
      const m = G.map, W = m.w, reach = new Uint8Array(W * m.h), q = [[Math.floor(P.x / 16), Math.floor(P.y / 16)]];
      while (q.length) { const [x, y] = q.pop(); if (x < 0 || y < 0 || x >= W || y >= m.h) continue; const i = y * W + x; if (reach[i] || m.solid[i] || m.water[i]) continue; reach[i] = 1; q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
      const rooms = m.rooms.map(r => { let n = 0; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) n += reach[y * W + x]; return { k: r.k, doors: r.doors.length, ok: n > r.w * r.h * .6, n, area: r.w * r.h }; });
      return { rooms, levers: m.levers.length, out: !!m.dgOut, arena: !!m.arena, dark: REGIONS[m.id].dark, musica: G.musKey || null };
    });
    ok(R.mapa.rooms.length >= 6 && R.mapa.rooms.every(r => r.ok), id + ': sala inalcançável ' + JSON.stringify(R.mapa.rooms));
    ok(R.mapa.rooms.filter(r => r.k !== 'start' && r.k !== 'treasure').every(r => r.doors > 0), id + ': sala sem porta');
    ok(R.mapa.levers === 3 && R.mapa.out && R.mapa.arena, id + ': alavancas/saída/arena');
    await shot('mc_chegada_' + id);
    // 3) salas de combate: porta fecha, ondas, porta abre
    R.salas = [];
    const order = await ev(() => G.map.rooms.map(r => r.k));
    for (let i = 1; i < order.length; i++) {
      const k = order[i]; if (k === 'treasure') continue;
      await toRoom(i); await gwait(.4);
      const s0 = await ev(i => { const r = G.map.rooms[i]; return { st: r.state, fechada: r.doors.every(([x, y]) => G.map.solid[y * G.map.w + x]), mobs: r.mobs.filter(o => !o.dead).length, waves: r.waves || 0 }; }, i);
      const info = { i, k, ativa: s0.st === 'active', fechada: s0.fechada, mobs1: s0.mobs, waves: s0.waves };
      if (k === 'fight') {
        if (i === 1) await shot('mc_combate_' + id);
        let ondas = 0;
        for (let t = 0; t < 8; t++) { const n = await killRoom(i); if (n) ondas++; await gwait(1.8); if (await ev(i => G.map.rooms[i].state === 'done', i)) break; }
        info.ondas = ondas;
      } else if (k === 'trap') {
        await gwait(2.5); info.armadilhas = await ev(() => G.tele.length);
        if (id === 'dg_templo') await shot('mc_desafio_' + id);
        for (let j = 0; j < 3; j++) {
          await ev(([i, j]) => { const L = G.map.rooms[i].levers[j]; P.x = L.x * 16 + 8; P.y = (L.y + 1) * 16 + 10; P.hp = P.st.hp; }, [i, j]);
          await gwait(.3); await ev(() => { const o = findInteract(); if (o && o.kind === 'lever') interact(o); });
        }
        await gwait(.4);
      } else if (k === 'boss') {
        const b = await ev(() => G.boss ? { type: G.boss.type, hp: G.boss.hp, max: G.boss.maxhp, lvl: G.boss.lvl, atk: Math.round(G.boss.atk), anim: G.boss.sprite.anims.currentAnim && G.boss.sprite.anims.currentAnim.key } : null);
        info.chefe = b; ok(b && b.type === (await ev(id => DUNGEONS[id].boss, id)), id + ': chefe não apareceu');
        await gwait(3); await shot('mc_chefe_' + id);
        // fases: 60% e 30% da vida
        // espera cada mecânica acontecer de verdade (até 12 s de jogo), mantendo o herói vivo
        const poll = async (fn, secs = 12) => { for (let t = 0; t < secs * 2; t++) { if (await ev(fn)) return t / 2; await ev(() => { P.hp = P.st.hp; P.dead = false; }); await gwait(.5); } return -1; };
        const potAntes = await ev(() => (P.bag.pocao_vida || 0) + (P.bag.pocao_maior || 0));
        await ev(() => { G.boss.hp = G.boss.maxhp * .6; });
        if (b.type === 'guaxinim_rei') { info.capangas = await poll(() => G.mobs.some(o => !o.dead && o.minion && o.type === 'duende')); info.roubo = await poll(() => !!(G.boss.potStolen || G.boss.stoleOnce)); ok(info.capangas >= 0 && info.roubo >= 0, id + ': fase 2 do Guaxinim (capangas/roubo) ' + JSON.stringify(info)); }
        if (b.type === 'tengu_rubro') { info.trans = await poll(() => !!G.boss.trans && G.boss.state !== 'trans'); info.tornados = await poll(() => window.__whirls > 0, 14); ok(info.trans >= 0 && info.tornados >= 0, id + ': transformação/tornados do Tengu ' + JSON.stringify(info)); }
        info.f2 = await ev(() => ({ st: G.boss.state, minions: G.mobs.filter(o => !o.dead && o.minion).length, trans: !!G.boss.trans, shield: G.boss.shieldHp > 0 }));
        await ev(() => { G.boss.hp = G.boss.maxhp * .3; P.hp = P.st.hp; });
        if (b.type === 'samurai_rubro') { info.parceiroT = await poll(() => G.mobs.some(o => !o.dead && o.type === 'samurai_azul')); ok(info.parceiroT >= 0, id + ': Samurai Azul não entrou'); }
        if (b.type === 'tengu_rubro') { info.clonesT = await poll(() => G.mobs.some(o => !o.dead && o.type === 'tengu_clone')); ok(info.clonesT >= 0, id + ': clones do Tengu não apareceram'); }
        if (b.type === 'guaxinim_rei') { info.bombas = await poll(() => G.tele.length >= 3); }
        info.f3 = await ev(() => ({ st: G.boss && G.boss.state, parceiro: G.mobs.filter(o => !o.dead && o.def.partner).map(o => Math.round(o.hp)), clones: G.mobs.filter(o => !o.dead && o.type === 'tengu_clone').length, bosshp: G.boss && Math.round(G.boss.hp) }));
        await shot('mc_chefe_f3_' + id);
        for (let t = 0; t < 6; t++) { await ev(() => { for (const o of G.mobs) if (!o.dead && (o.def.boss || o.minion)) killMob(o); }); await A.wait(350); if (await ev(() => !G.dg || G.dg.done)) break; }
        info.potDepois = (await ev(() => (P.bag.pocao_vida || 0) + (P.bag.pocao_maior || 0))) - potAntes;
        if (b.type === 'guaxinim_rei') ok(info.potDepois === 0, id + ': poção roubada não voltou ' + info.potDepois);
      }
      info.depois = await ev(i => { const r = G.map.rooms[i]; return { st: r.state, aberta: r.doors.every(([x, y]) => !G.map.solid[y * G.map.w + x]) }; }, i);
      ok(info.ativa && info.fechada, `${id}: sala ${i} (${k}) não fechou ao entrar`);
      ok(info.depois.st === 'done' && info.depois.aberta, `${id}: sala ${i} (${k}) não abriu ao vencer`);
      R.salas.push(info);
    }
    // 4) baú do chefe, recompensas, painel final e saída pela escada da sala do chefe
    R.bau = await ev(() => { const c = G.map.chests.find(q => q.big); if (!c) return null; P.x = c.x * 16 + 8; P.y = (c.y + 1) * 16 + 10; return { x: c.x, y: c.y }; });
    ok(R.bau, id + ': baú do chefe não apareceu');
    R.sxKeys = await ev(() => Object.keys(GEAR).filter(k => GEAR[k].sx));
    const antes = await ev(() => ({ gear: P.gear.length, frag: P.bag.fragmento_reliquia || 0, gold: P.gold }));
    await gwait(.3); await ev(() => { const o = findInteract(); if (o && o.kind === 'chest') interact(o); });
    await page.waitForFunction(() => G.panel === 'dgend', null, { timeout: 15000 }).catch(() => {}); // o painel pausa o jogo
    R.premio = await ev(([id, a]) => ({ pecas: P.gear.slice(a.gear).map(it => it.key), frag: (P.bag.fragmento_reliquia || 0) - a.frag, ouro: P.gold - a.gold, got: G.dg && G.dg.got, painel: G.panel, rec: P.dg[id] }), [id, antes]);
    ok(R.premio.pecas.some(k => R.sxKeys.includes(k)), id + ': baú sem peça de conjunto');
    ok(R.premio.frag >= 2 && R.premio.ouro === 0 && R.premio.painel === 'dgend' && R.premio.rec.n === 1, id + ': prêmio/painel/registro ' + JSON.stringify(R.premio));
    await shot('mc_fim_' + id);
    await ev(() => G.closeAll());
    await ev(() => { const e = G.map.dgOut2 || G.map.dgOut; P.x = e.x * 16 + 8; P.y = (e.y + 1) * 16 + 10; });
    await gwait(.3); await ev(() => { const o = findInteract(); if (o && o.kind === 'dgout') interact(o); });
    await waitMap(from); await A.wait(300);
    R.saida = await ev(() => ({ map: G.map.id, perto: Math.round(Math.hypot(P.x / 16 - G.map.dgIn.x, P.y / 16 - G.map.dgIn.y)), dg: G.dg, cache: !!G.maps[Object.keys(DUNGEONS).find(k => DUNGEONS[k].from === G.map.id)] }));
    ok(R.saida.perto <= 3 && !R.saida.dg && !R.saida.cache, id + ': saída ' + JSON.stringify(R.saida));
    // 5) entrar de novo: o baú não aparece antes de 15 min; Heroico liberado
    await ev(id => { G.openPanel('dungeon', id); }, id);
    R.heroicoLiberado = await page.$eval('[data-fn="dgin"][data-h="1"]', b => !b.disabled);
    await page.click('[data-fn="dgin"][data-h="1"]'); await waitMap(id); await A.wait(300);
    R.heroico = await ev(() => G.dg && G.dg.heroic);
    // queda: cai numa sala de combate e volta para a entrada com a vida cheia; a sala recomeça
    const fi = await ev(() => G.map.rooms.findIndex(r => r.k === 'fight'));
    await toRoom(fi); await gwait(.5);
    R.heroicoMob = await ev(i => { const r = G.map.rooms[i], a = r.mobs.find(o => !o.elite) || r.mobs[0]; const ref = makeMob(a.type, a.lvl, a.x, a.y, { camp: null, minion: 1 }); const e = makeMob(a.type, a.lvl, a.x, a.y, { elite: 1, camp: null }); for (const k of Object.keys(e.elite)) if (Object.keys(e.elite).length > 1) delete e.elite[k]; dgBuff(e); const out = { razao: +(a.maxhp / ref.maxhp).toFixed(2), afixos: Object.keys(e.elite).length, lvl: a.lvl }; despawnMob(ref); despawnMob(e); return out; }, fi);
    ok(R.heroicoMob.razao > 1.3 && R.heroicoMob.razao < 1.5 && R.heroicoMob.afixos === 2, id + ': Heroico ' + JSON.stringify(R.heroicoMob));
    await ev(() => { P.hp = 1; hurtPlayer(null, 0, 'fis', { raw: 99999, noDodge: 1 }); });
    await page.waitForFunction(() => !P.dead, null, { timeout: 10000 });
    R.queda = await ev(i => { const r = G.map.rooms[i], s = G.map.rooms[0]; return { hp: P.hp === P.st.hp, sala: r.state, aberta: r.doors.every(([x, y]) => !G.map.solid[y * G.map.w + x]), naEntrada: P.x / 16 > s.x && P.x / 16 < s.x + s.w && P.y / 16 > s.y && P.y / 16 < s.y + s.h, falls: G.dg.falls, mapa: G.map.id }; }, fi);
    ok(R.queda.hp && R.queda.sala === 'idle' && R.queda.aberta && R.queda.naEntrada && R.queda.falls === 1 && R.queda.mapa === id, id + ': queda ' + JSON.stringify(R.queda));
    // salvar dentro: o save aponta para a porta, do lado de fora
    R.save = await ev(() => { const o = serialize(); return { region: o.region, pos: o.pos, back: o.dgBack }; });
    ok(R.save.region === from && R.save.pos === null && R.save.back === 1, id + ': save dentro da masmorra ' + JSON.stringify(R.save));
    // chefe de novo sem esperar 15 min: sem baú
    const bi = await ev(() => G.map.rooms.findIndex(r => r.k === 'boss'));
    for (let i = 1; i < bi; i++) await ev(i => { const r = G.map.rooms[i]; if (r.state !== 'done') { r.state = 'done'; dgDoors(r, false); } }, i);
    await toRoom(bi); await gwait(.6);
    R.bossHeroico = await ev(() => G.boss && { hp: G.boss.maxhp, lvl: G.boss.lvl });
    for (let t = 0; t < 6; t++) { await ev(() => { for (const o of G.mobs) if (!o.dead && (o.def.boss || o.minion)) killMob(o); }); await A.wait(350); if (await ev(() => !G.dg || G.dg.done)) break; }
    await page.waitForFunction(() => G.panel === 'dgend', null, { timeout: 15000 }).catch(() => {});
    R.semBau = await ev(() => ({ bau: G.map.chests.some(c => c.big), noChest: G.dg && G.dg.noChest, painel: G.panel, rec: P.dg[G.map.id] }));
    ok(!R.semBau.bau && R.semBau.noChest === 1 && R.semBau.rec.h === 1, id + ': limite do baú ' + JSON.stringify(R.semBau));
    await ev(() => { G.closeAll(); dgLeave(); }); await waitMap(from);
    // carregar um save feito dentro da masmorra: herói na porta
    await ev(id => { const o = serialize(); o.region = id; o.pos = [100, 100]; G.startGame(o); }, id);
    await waitMap(from); await A.wait(300);
    R.load = await ev(() => ({ map: G.map.id, perto: Math.round(Math.hypot(P.x / 16 - G.map.dgIn.x, P.y / 16 - G.map.dgIn.y)) }));
    ok(R.load.perto <= 3, id + ': carregar save de dentro ' + JSON.stringify(R.load));
    console.log(JSON.stringify(R));
  }
  // 6) conjuntos: atributos acompanham o nível; anel dá o atributo da classe; bônus 2/3/5 e sinergias; Coleção
  const sx = await ev(() => {
    const out = {}; out.spd0 = Math.round(P.st.spd * 10) / 10;
    const a10 = sxBase('corpo', 10, P.cls), a30 = sxBase('corpo', 30, P.cls), ring = sxBase('anel', 20, P.cls);
    out.escala = { a10, a30, ring };
    for (const s of ['cabeca', 'corpo']) { const it = giveGear('sx_larapio_' + s, 1); equip(it.uid); }
    for (const s of ['pes', 'anel', 'amuleto']) { const it = giveGear('sx_cacador_' + s, 1); equip(it.uid); }
    out.uq1 = Object.keys(P.st.uq).filter(k => /^s[xy]_/.test(k)); out.syn = Object.keys(P.col._syn || {});
    out.spd = Math.round(P.st.spd * 10) / 10; out.crit = +P.st.crit.toFixed(3); { const b2 = SETX.larapio.b2; SETX.larapio.b2 = {}; calcStats(); const s0 = P.st.spd; SETX.larapio.b2 = b2; calcStats(); out.razaoLar2 = +(P.st.spd / s0).toFixed(3); }
    for (const s of ['cabeca', 'corpo', 'pes', 'anel', 'amuleto']) { const it = giveGear('sx_tengu_' + s, 0); equip(it.uid); }
    out.uq2 = Object.keys(P.st.uq).filter(k => /^s[xy]_/.test(k));
    // dupla esquiva do Tengu (3)
    P.dodge2 = 1; P.dodgeCd = 0; dodge(); const c1 = P.dodgeCd; P.dash = null; dodge(); out.esquivas = { c1: +c1.toFixed(2), seg: !!P.dash, carga: P.dodge2 };
    return out;
  });
  console.log('conjuntos', JSON.stringify(sx));
  const main = cls === 'mag' ? 'atkm' : 'atk';
  const soma = o => Object.entries(o).filter(([k]) => k !== 'crit' && k !== 'spd').reduce((s, [, v]) => s + v, 0);
  ok(soma(sx.escala.a30) > soma(sx.escala.a10) * 2 && sx.escala.ring[main] > 0, 'peça de conjunto não acompanha o nível/classe');
  ok(sx.uq1.includes('sx_cac2') && !sx.uq1.includes('sx_lar3') && sx.uq1.includes('sy_rastreador') && sx.syn.includes('sy_rastreador') && Math.abs(sx.razaoLar2 - 1.06) < .002, 'bônus de 2/3 peças e sinergia Rastreador ' + JSON.stringify(sx));
  ok(['sx_ten2', 'sx_ten3', 'sx_ten5'].every(k => sx.uq2.includes(k)), 'Tengu 5 peças ' + JSON.stringify(sx.uq2));
  ok(sx.esquivas.seg && sx.esquivas.carga === 0, 'segunda carga de esquiva ' + JSON.stringify(sx.esquivas));
  await ev(() => G.openPanel('bag')); await page.click('[data-tab="bag:col"]').catch(() => falhas.push('aba Coleção não existe'));
  await A.wait(300); await shot('mc_colecao_' + cls);
  const col = await page.$$eval('#pBody .card h4', h => h.map(x => x.textContent));
  ok(col.some(t => t.includes('Larápio')) && col.some(t => t.includes('Rastreador')) && col.filter(t => t === '???').length === 5, 'Coleção ' + JSON.stringify(col));
  await ev(() => G.closeAll());
  const msgs = await ev(() => window.__msgs); console.log('avisos', JSON.stringify(msgs).slice(0, 1500)); ok(!msgs.some(m => /vulner/i.test(m)), 'aviso de vulnerável apareceu');
  const errs = await ev(() => G.errReport ? G.errReport() : []);
  ok(!errs.length, 'erros no registro: ' + JSON.stringify(errs).slice(0, 400));
  const pe = A.logs.filter(l => l.startsWith('pageerror')); ok(!pe.length, 'pageerror: ' + pe.join(' | ').slice(0, 400));
  console.log(falhas.length ? 'FALHAS:\n- ' + falhas.join('\n- ') : 'TUDO OK');
  await A.close();
})().catch(e => { console.error('ERRO', e); process.exit(1); });
