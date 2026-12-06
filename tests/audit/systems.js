// exercita aprimoramento, gemas, conjuntos, únicos, contratos, conjuração por código
const { start } = require('./lib');
(async () => {
  const g = await start('esp');
  const out = {};
  await g.region('campina', 'way');
  // ---------- aprimoramento ----------
  out.upgrade = await g.ev(() => {
    const r = {}; P.lvl = 10; calcStats();
    const it = giveGear('w1_esp', 0); equip(it.uid);
    P.bag.lingote_cobre = 9999; P.gold = 1e7;
    const atk0 = P.st.atk; r.atkBase = Math.round(atk0); r.steps = []; let fails = 0, goldSpent = 0, matSpent = 0;
    for (let i = 0; i < 200 && (it.plus || 0) < 10; i++) {
      if (it.perkPending) { const ch = perkChoices(it, it.perkPending); r.steps.push('perk@' + it.perkPending + ':' + ch.join('/')); // tenta aprimorar antes de escolher
        const before = it.plus; upgrade(it.uid); r.blockedUntilPerk = it.plus === before; choosePerk(it.uid, ch[0]); continue; }
      const g0 = P.gold, m0 = P.bag.lingote_cobre, p0 = it.plus || 0; const u = upgradeCost(it);
      upgrade(it.uid); goldSpent += g0 - P.gold; matSpent += m0 - P.bag.lingote_cobre; if ((it.plus || 0) === p0) fails++;
      else r.steps.push(`+${it.plus} gold${u.gold} mat${u.cost.lingote_cobre} ch${u.chance} atk${Math.round(P.st.atk)}`);
    }
    r.fails = fails; r.goldSpent = goldSpent; r.matSpent = matSpent; r.perks = it.perks; r.atk10 = Math.round(P.st.atk);
    // Pedra de Proteção gasta em aprimoramento sem risco?
    const it2 = giveGear('w1_esp', 0); P.bag.pedra_protecao = 2; upgrade(it2.uid, true); r.stoneSpentAtPlus1 = 2 - (P.bag.pedra_protecao || 0);
    // custo esperado até +10 por tier (sem falha e com falha esperada)
    r.expected = [0, 1, 2, 3, 4, 5].map(t => { let gold = 0, goldExp = 0; for (let n = 1; n <= 10; n++) { const c = Math.round(n * 12 * (t + 1) * (n > 5 ? 1.6 : 1)); gold += c; goldExp += c / UP_CHANCE[n - 1]; } return { t, gold, goldExp: Math.round(goldExp) }; });
    // valor de venda de +10
    r.sell10 = gearValue(it); r.sell0 = gearValue(it2);
    // monte carlo das falhas
    let att = 0; for (let k = 0; k < 2000; k++) { const x = giveGear('w1_esp', 0); x.plus = 5; let a = 0; while (x.plus < 10 && a < 500) { if (x.perkPending) { x.perkPending = 0; } upgrade(x.uid); a++; } att += a; P.gear = P.gear.filter(y => y !== x); }
    r.avgAttempts6to10 = +(att / 2000).toFixed(1);
    return r;
  });
  // ---------- gemas ----------
  out.gems = await g.ev(() => {
    const r = {}; const w = itemByUid(P.eq.arma); r.weaponSockets = socketCount(w);
    ['q0', 'q1', 'q2', 'q3'].forEach((_, q) => { const x = giveGear('w2_esp', q); r['sockets_q' + q] = socketCount(x); P.gear = P.gear.filter(y => y !== x); });
    const ar = giveGear('placas_corpo_2', 0); equip(ar.uid); r.armorSockets = socketCount(ar);
    const acc = giveGear('anel_gosma', 0); r.ringSockets = socketCount(acc);
    P.bag.gema_rubi_0 = 7; const hp0 = P.st.hp; socketGem(ar.uid, 'gema_rubi_0'); r.rubiArmorHp = P.st.hp - hp0;
    const atk0 = P.st.atk; socketGem(w.uid, 'gema_rubi_0'); r.rubiWeaponAtk = Math.round(P.st.atk - atk0);
    const g0 = P.gold; combineGems('rubi', 0); r.combineGold = g0 - P.gold; r.afterCombine = { l0: P.bag.gema_rubi_0 || 0, l1: P.bag.gema_rubi_1 || 0 };
    const g1 = P.gold; unsocketGem(ar.uid, 0, true); r.unsocketKeepGold = g1 - P.gold; r.backInBag = P.bag.gema_rubi_0;
    // vender/desmontar item com gema encaixada: a gema volta?
    const tmp = giveGear('placas_cabeca_2', 0); P.bag.gema_safira_2 = 1; socketGem(tmp.uid, 'gema_safira_2'); r.socketedOnUnequipped = tmp.gems[0];
    salvage(tmp.uid); r.salvageReturnsGem = !!P.bag.gema_safira_2; r.gearStillExists = !!itemByUid(tmp.uid);
    // valores de venda (25%)
    const sv = k => Math.max(1, Math.round(ITEMS[k].value * SELL)); r.sell = { madeira: sv('madeira'), pedra: sv('pedra'), gel: sv('gel'), madeira_antiga: sv('madeira_antiga'), gema0: sv('gema_rubi_0'), gema2: sv('gema_rubi_2'), pedra_protecao: sv('pedra_protecao'), fragmento: sv('fragmento_reliquia'), tabua: sv('tabua') };
    return r;
  });
  // ---------- conjuntos ----------
  out.sets = await g.ev(() => {
    const r = {}; for (const s of ['cabeca', 'corpo', 'pes']) delete P.eq[s]; calcStats(); const b = { hp: P.st.hp, def: +P.st.def.toFixed(1) };
    const pcs = ['cabeca', 'corpo', 'pes'].map(s => giveGear(`placas_${s}_2`, 0));
    equip(pcs[0].uid); calcStats(); r.one = { hp: P.st.hp, def: +P.st.def.toFixed(1), sets: JSON.stringify(P.sets) };
    equip(pcs[1].uid); calcStats(); r.two = { hp: P.st.hp, def: +P.st.def.toFixed(1), sets: JSON.stringify(P.sets) };
    equip(pcs[2].uid); calcStats(); r.three = { hp: P.st.hp, def: +P.st.def.toFixed(1), muralha: !!P.st.uq.muralha };
    // mistura de tiers: corpo t3 + cabeça e pés t2
    const c3 = giveGear('placas_corpo_3', 0); P.lvl = 14; equip(c3.uid); calcStats(); r.mixed = JSON.stringify(P.sets);
    r.base = b; r.heroTex = P.sprite.akey;
    return r;
  });
  // ---------- únicos de chefe ----------
  out.uniq = await g.ev(() => {
    const r = { n: 400, uniq: 0, w: 0, acc: 0, frag: 0 };
    const f0 = P.bag.fragmento_reliquia || 0, g0 = P.gear.length;
    for (let i = 0; i < r.n; i++) {
      const m = makeMob('rei_gosma', 6, P.x + 200, P.y); const ng = P.gear.length; killMob(m);
      if (P.gear.length > ng) { r.uniq++; const k = P.gear[P.gear.length - 1].key; if (k.endsWith('_acc')) r.acc++; else r.w++; }
    }
    r.frag = (P.bag.fragmento_reliquia || 0) - f0; r.rate = +(r.uniq / r.n).toFixed(3);
    const u = P.gear.find(x => GEAR[x.key].unique && x.key === 'u_rei_gosma_esp');
    r.sample = u && { key: u.key, q: u.q, st: u.st, aff: u.aff, lvl: GEAR[u.key].lvl, sockets: socketCount(u), up: upgradeCost(u) };
    r.reqLvl = Object.fromEntries(Object.keys(UNIQ).map(b => [b, { bossLvl: { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25 }[b], uniqLvl: GEAR[`u_${b}_esp`].lvl }]));
    r.bossRespawnMin = BOSS_RESPAWN / 60000;
    // fragmentos esperados até +10 num único
    let fr = 0; for (let n = 1; n <= 10; n++) fr += Math.ceil(n / 2) / UP_CHANCE[n - 1]; r.fragExpectedTo10 = +fr.toFixed(1);
    P.gear = P.gear.filter(x => !GEAR[x.key].unique || x === u);
    return r;
  });
  // ---------- contratos e estrelas ----------
  out.contracts = await g.ev(() => {
    const r = {};
    r.questStars = {}; for (const q of QUESTS) { const s = questStars(q); r.questStars[s] = (r.questStars[s] || 0) + 1; }
    r.questStarsList = QUESTS.map(q => `${q.id}:${questStars(q)}`).join(' ');
    P.rep = 0; r.maxStarsRep0 = maxStars(); P.rep = 400; r.maxStarsRep400 = maxStars();
    P.lvl = 6; calcStats();
    // reroll: aceitar e desistir para fazer surgir contratos 5★ de chefe
    P.contracts = { offers: [], active: [], refresh: 0, done: 0 }; refreshContracts(true);
    let tries = 0;
    while (tries < 5000) {
      const C = P.contracts; const boss = C.offers.find(c => c.t === 'cboss');
      if (boss) { acceptContract(boss.id); if (C.active.filter(c => c.t === 'cboss').length >= 3) break; continue; }
      const any = C.offers[0]; acceptContract(any.id); C.active = C.active.filter(x => x.id !== any.id); tries++;
    }
    r.rerollTriesFor3Boss = tries; r.active = P.contracts.active.map(c => `${c.stars}★ ${c.label} xp${c.xp} g${c.gold}`);
    // matar o chefe uma vez completa os três?
    const before = { gold: P.gold, lvl: P.lvl, xp: P.xp };
    const m = makeMob('rei_gosma', 6, P.x + 200, P.y); killMob(m);
    r.readyAfterOneKill = P.contracts.active.filter(c => c.prog >= c.n).length;
    for (const c of [...P.contracts.active]) claimContract(c);
    r.gainFromOneKill = { gold: P.gold - before.gold, lvlFrom: before.lvl, lvlTo: P.lvl };
    // sem cair
    let nd = null, k = 0; while (!nd && k++ < 3000) { const c = genContract(1, 4 + (k % 2)); if (c.nodeath) nd = c; }
    r.nodeathSample = nd && `${nd.stars}★ ${nd.label} n${nd.n} t${nd.t}`;
    if (nd) { P.contracts.active = [nd]; nd.prog = Math.max(0, nd.n - 1); bus.emit('death', 0); r.nodeathAfterDeath = nd.prog; nd.prog = nd.n; bus.emit('death', 0); r.nodeathCompletedThenDeath = nd.prog; }
    // diária com "sem cair" é verificada?
    let dd = null; k = 0; while (!dd && k++ < 3000) { const c = genContract(2, 4); if (c.nodeath) dd = c; }
    P.daily.list = [dd]; dd.prog = 1; bus.emit('death', 0); r.dailyNodeathAfterDeath = dd.prog;
    // recompensas por estrela (nível 10)
    P.lvl = 10; r.rewardsL10 = [1, 2, 3, 4, 5].map(s => { let xs = 0, gs = 0, n = 0; for (let i = 0; i < 300; i++) { const c = genContract(1, s); xs += c.xp; gs += c.gold; n++; } return { s, xp: Math.round(xs / n), gold: Math.round(gs / n), pctLvl: +(xs / n / xpNeed(10) * 100).toFixed(1) }; });
    P.lvl = 20; r.rewardsL20 = [1, 3, 5].map(s => { let gs = 0; for (let i = 0; i < 300; i++) gs += genContract(1, s).gold; return { s, gold: Math.round(gs / 300) }; });
    // distribuição dos tipos de contrato
    const dist = {}; for (let i = 0; i < 2000; i++) { const c = genContract(1); dist[c.t] = (dist[c.t] || 0) + 1; } r.typeDist = dist;
    // ouro total das missões de história
    r.storyGold = QUESTS.reduce((a, q) => a + Math.round((q.rew.gold || 0) * questStarMul(q)), 0);
    r.storyGoldRaw = QUESTS.reduce((a, q) => a + (q.rew.gold || 0), 0);
    return r;
  });
  // ---------- conjuração ----------
  out.cast = await g.ev(() => {
    const r = {}; P.cls = 'mag'; // só para castTime
    r.castT = {}; for (const des of [4, 9, 20, 30, 45, 60]) { P.st.A.DES = des; r.castT[des] = Object.fromEntries(Object.keys(CAST_T).map(k => [k, +castTime(k).toFixed(2)])); }
    return r;
  });
  console.log(JSON.stringify(out, null, 1));
  console.log('errs', JSON.stringify(await g.ev(() => G.errReport())), g.logs.filter(l => !/GL Driver|GPU stall|WebGL/.test(l)).slice(0, 8));
  await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
