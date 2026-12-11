// Experimento (não está no jogo): o robô recebe as 4 peças comuns do nível já aprimoradas a +6 (sem gemas nem conjunto),
// para conferir a premissa da decisão D3 ("com equipamento melhor as lutas encurtam").
(() => { const oG = window.giveGear; window.giveGear = function (k, q) { const it = oG.apply(this, arguments); it.plus = 6; return it; }; window.__patchGear6 = 1; })();
