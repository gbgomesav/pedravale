// Experimento (não está no jogo): poças de lava do Senhor das Chamas duram 8 s (hoje 12), com o resto da decisão P2 já no jogo.
(() => {
  let s = AI.boss_chamas.toString();
  const a = 'rMax: 34, grow: 5, life: 12,';
  if (s.split(a).length !== 2) throw new Error('patch_lava8: trecho não achado');
  s = s.replace(a, 'rMax: 34, grow: 5, life: 8,');
  AI.boss_chamas = eval('({' + s + '})').boss_chamas; window.__patchLava8 = 1;
})();
