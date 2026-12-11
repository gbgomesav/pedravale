// AUTO2 (estudo de equilíbrio 11/12): builds completas que gastam TODOS os pontos até o nível 30,
// equipamento comum do nível e habilidade-chave do nível 15 no uso do robô. Só para medir; não muda o jogo.
window.AUTO.order = {
  esp: ['investida','giro','grito','ferro','giro','giro','sangue','sismo','sismo','giro','sismo','giro','sismo','sismo','furia','afiada','afiada','afiada','furia','furia','investida','investida','ferro','ferro','sangue','grito','grito','afiada','furia','vigor','vigor','vigor'],
  mag: ['fogo','raio','gelo','mente','fogo','fogo','brasa','meteoro','meteoro','fogo','meteoro','fogo','meteoro','meteoro','inferno','raio','raio','foco','foco','foco','inferno','inferno','raio','raio','brasa','brasa','mente','foco','foco','inferno','fluxo','fluxo'],
  arq: ['multi','perfura','rolar','aguia','multi','multi','perfura','chuva','chuva','multi','chuva','multi','chuva','chuva','certeiro','perfura','perfura','perfura','aguia','aguia','certeiro','certeiro','veneno','veneno','leve','aguia','aguia','veneno','certeiro','certeiro','olho','olho']
};
window.AUTO.attrs = window.AUTO_ATTRS || window.AUTO.attrs;
window.AUTO.skills = () => ({ esp: ['grito','furia','sismo','giro','investida'], mag: ['meteoro','inferno','raio','fogo','gelo'], arq: ['chuva','certeiro','perfura','multi'] }[P.cls]);
window.GEAR_UP = function () { const best = {}; for (const [k, d] of Object.entries(GEAR)) if (!/^(sx_|u_)/.test(k) && !d.fx && d.lvl <= P.lvl && (!d.cls || d.cls === P.cls) && ['arma','cabeca','corpo','pes'].includes(d.slot) && (!best[d.slot] || GEAR[best[d.slot]].lvl < d.lvl)) best[d.slot] = k; for (const k of Object.values(best)) { const cur = itemByUid(P.eq[GEAR[k].slot]); if (!cur || cur.key !== k) equip(giveGear(k, 0).uid); } calcStats(); };
// o AUTO original gasta no máximo 20 pontos por chamada: repete até não sobrar ponto aprendível
{ const sp0 = window.AUTO.spend; window.AUTO.spend = function () { for (let i = 0; i < 5; i++) { const p = P.points; sp0(); if (P.points === p || P.points <= 0) break; } }; }
// modo "tanque" (PV_TANK): jeito natural de jogar com o Guerreiro.
// 1 = não foge dos golpes de corpo a corpo (cone) de monstro comum; foge de projéteis, áreas, chefe e mini-chefe, e de tudo com vida < 40%.
// 2 = idem e também fica dentro de nuvens/poças de monstro comum enquanto a vida > 50% (caça).
// Em ambos usa a Investida para chegar perto (alvo a 45–105 px), como um jogador faria.
{ const it0 = window.BOT.inTele; window.BOT.inTele = function () {
  if (!window.TANK || P.cls !== 'esp' || P.hp < P.st.hp * .4) return it0.call(this);
  const keep = G.tele, ka = G.areas; G.tele = keep.filter(T => !(T.kind === 'cone' && T.owner && T.owner.def && !T.owner.def.boss && !T.owner.def.mini));
  if (window.TANK >= 2 && P.hp > P.st.hp * .5) G.areas = (ka || []).filter(A => A.owner !== 'm');
  try { return it0.call(this); } finally { G.tele = keep; G.areas = ka; } };
  const tk0 = window.BOT.tick; window.BOT.tick = function () {
    tk0.call(this);
    if (!window.TANK || P.cls !== 'esp' || !this.on || P.casting || P.dash || P.dead || G.mode !== 'play') return;
    const t = this.target; if (!t || t.dead) return; const d = Math.hypot(t.x - P.x, t.y - P.y);
    if (d > 45 && d < 105 && rankOf('investida') && !(P.cds.investida > 0) && P.mp >= skillCost('investida') && los(P.x, P.y - 6, t.x, t.y - 6) && tryCast('investida')) this.stats.casts.investida = (this.stats.casts.investida || 0) + 1;
  }; }
