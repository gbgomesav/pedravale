// Confere o equilíbrio do Guerreiro (10/12/2026): +20% de vida, Vigor 0,6%/s, Firmeza contra cerco.
// uso: node equilibrio_2026-12-10.js   (servidor em 8790 ou PV_PORT)
const { start } = require('./lib');
(async () => {
  const R = {};
  const g = await start('esp');
  await g.region('campina');
  R.vida = await g.ev(() => { calcStats(); const A = attrTotal(); let gh = 0; for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (it) gh += gearStats(it).hp || 0; } const sem = 60 + A.VIT * 12 + (P.lvl - 1) * 8 + gh; return { guerreiro: P.st.hp, semOBonus: sem, ok: P.st.hp === Math.round(sem * 1.2) }; });
  R.vigor = await g.ev(() => {
    P.combatT = 0; P.hp = 50; const h0 = P.hp; regenTick(1); const ganho = P.hp - h0, esperado = P.st.hp * .006;
    return { ganho: +ganho.toFixed(2), esperado: +esperado.toFixed(2), ok: Math.abs(ganho - esperado) < .05 };
  });
  R.firmeza = await g.ev(() => {
    // monstro de mentira com ATK fixo; mede o dano com 1 e com 4 inimigos colados (sem variação aleatória)
    const r0 = Math.random; Math.random = () => .5; const fake = n => Array.from({ length: n }, () => ({ x: P.x + 10, y: P.y, r: 6, dead: false, atk: 100, def: {}, diff: 'normal' }));
    const keep = G.mobs; P.st.dodge = 0; P.st.uq = {}; P.sbuff = {}; P.inv = 0; P.st.shield = 0;
    const med = n => { G.mobs = fake(n); P.hp = 1e6; P.inv = 0; const d = hurtPlayer(G.mobs[0], 1, 'fis', { noFlinch: 1 }); return d; };
    const um = med(1), dois = med(2), quatro = med(4), seis = med(6);
    G.mobs = keep; Math.random = r0; P.hp = P.st.hp; calcStats();
    const r = (a, b) => +(a / b).toFixed(3);
    return { um, dois, quatro, seis, razao2: r(dois, um), razao4: r(quatro, um), razao6: r(seis, um), ok: Math.abs(dois / um - .94) < .02 && Math.abs(quatro / um - .82) < .02 && Math.abs(seis / um - .82) < .02 };
  });
  R.texto = await g.ev(() => { const t = CLASSES.esp.passive[1] + ' | ' + SK.vigor.desc(1); return { t, ok: /\+20% de vida/.test(t) && /0,6%/.test(t) && /até 18%/.test(t) }; });
  R.erros = await g.ev(() => G.errReport ? G.errReport() : null);
  await g.close();
  // Mago: Barreira Arcana
  const m = await start('mag');
  await m.region('campina');
  R.barreira = await m.ev(() => {
    const r0 = Math.random; Math.random = () => .5; const keep = G.mobs; P.st.dodge = 0; P.st.uq = {}; P.sbuff = {}; P.st.shield = 0;
    const mob = { x: P.x + 10, y: P.y, r: 6, dead: false, atk: 100, def: {}, diff: 'normal' }; G.mobs = [mob];
    P.barT = 0; P.barr = 0; regenTick(5.1); const cheia = Math.round(P.barr), esperado = Math.round(P.st.hp * .25);
    P.hp = P.st.hp; P.inv = 0; const h0 = P.hp; const d1 = hurtPlayer(mob, .2, 'fis', { noFlinch: 1 }); const perdeu1 = h0 - P.hp, sobra1 = Math.round(P.barr);
    P.inv = 0; const d2 = hurtPlayer(mob, 1, 'fis', { noFlinch: 1 }); const sobra2 = Math.round(P.barr);
    regenTick(3); const naoVoltou = P.barr === 0; regenTick(2.1); const voltou = Math.round(P.barr);
    G.mobs = keep; Math.random = r0; P.hp = P.st.hp; calcStats();
    return { cheia, esperado, golpePequenoTiraVida: perdeu1, sobra1, golpeGrande: d2, sobra2, naoVoltouEm3s: naoVoltou, voltouApos5s: voltou,
      ok: cheia === esperado && perdeu1 === 0 && sobra1 < cheia && d2 > 0 && sobra2 === 0 && naoVoltou && voltou === esperado };
  });
  R.hud = await m.ev(() => { P.barr = P.st.hp * .25; updateHUD(); const w = document.getElementById('hpB').style.width; return { largura: w, ok: Math.abs(parseFloat(w) - 25) < 1 }; });
  R.erros_mago = await m.ev(() => G.errReport ? G.errReport() : null);
  await m.close();
  console.log(JSON.stringify(R, null, 1));
  console.log('FALHAS:', Object.entries(R).filter(([k, v]) => v && v.ok === false).map(([k]) => k).join(', ') || 'nenhuma');
})();
