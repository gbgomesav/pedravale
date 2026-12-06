// teto teórico de ouro/h vendendo coleta com profissão 20 (sem andar, sem esperar renascer)
const { start } = require('../lib');
(async () => { const g = await start('esp');
  const r = await g.ev(() => Object.entries(NODES).filter(([k, N]) => N.item && ITEMS[N.item]).map(([k, N]) => { const base = N.water ? 2.6 : N.prof === 'coleta' ? 1.1 : 1.6; const dur20 = base / (1 + .04 * 19 + (N.prof === 'pesca' ? .15 : 0)); const q20 = (N.n[0] + N.n[1]) / 2 + .6 + 1, q1 = (N.n[0] + N.n[1]) / 2 + .03; const sell = Math.floor(ITEMS[N.item].value * SELL); return { k, item: N.item, value: ITEMS[N.item].value, sell, hits: N.hits || 1, regrow: N.regrow, goldH_L20_teto: Math.round(sell * q20 / dur20 * 3600), goldH_L1_teto: Math.round(sell * q1 / base * 3600), perNode_L20: +(sell * q20 * ((N.hits || 1) + 1)).toFixed(1) }; }).filter(o => o.sell > 0));
  console.log(JSON.stringify(r)); await g.close(); })();
