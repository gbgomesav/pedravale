const { start } = require('./lib');
(async () => {
  const g = await start('mag');
  await g.region('campina', 'way');
  const r = await g.ev(() => { P.lvl = 10; P.ranks.meteoro = 1; calcStats(); P.mp = P.st.mp; const m = makeMob('gosma', 1, P.x + 60, P.y); m.state = 'idle';
    const ok = tryCast('meteoro'); const fxType = P.castFx && P.castFx.constructor && P.castFx.constructor.name; let err = null; try { G.save(true); } catch (e) { err = String(e.message).slice(0, 120); }
    let err2 = null; try { JSON.stringify(serialize()); } catch (e) { err2 = String(e.message).slice(0, 80); }
    return { ok, casting: !!P.casting, fxType, saveErr: err, serErr: err2 }; });
  await g.wait(2500);
  r.after = await g.ev(() => { let e = null; try { G.save(true); } catch (x) { e = String(x.message).slice(0, 80); } return { castFxKey: 'castFx' in P, val: P.castFx, saveErr: e, savedHasCastFx: (store.get(SKEY(P.slot)) || '').includes('castFx') }; });
  // salvar no meio da conjuração pelo laço (autosave a cada 20 s)
  r.loop = await g.ev(() => new Promise(res => { P.cds = {}; P.mp = P.st.mp; tryCast('meteoro'); G.scene.saveT = 25; setTimeout(() => res(G.errReport().map(e => e.m + ' @' + e.w)), 600); }));
  console.log(JSON.stringify(r, null, 1)); await g.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
