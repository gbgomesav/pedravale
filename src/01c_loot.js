/* ===== Itens avançados: gemas, aprimoramento, conjuntos, únicos de chefe e mini-chefes ===== */

/* ---------- gemas: 5 tipos × 3 níveis; efeito muda se está na arma ou na armadura ---------- */
const GEMS = {
  rubi: { name: 'Rubi', icon: 'i_GemRed', arma: [{ atk: 4, atkm: 4 }, { atk: 9, atkm: 9 }, { atk: 16, atkm: 16 }], arm: [{ hp: 20 }, { hp: 45 }, { hp: 80 }] },
  safira: { name: 'Safira', icon: 'cristal_lodo', arma: [{ mp: 10, mpr: .1 }, { mp: 25, mpr: .25 }, { mp: 45, mpr: .45 }], arm: [{ res: 4 }, { res: 9 }, { res: 16 }] },
  esmeralda: { name: 'Esmeralda', icon: 'i_GemGreen', arma: [{ ls: .01 }, { ls: .02 }, { ls: .035 }], arm: [{ def: 4 }, { def: 9 }, { def: 16 }] },
  topazio: { name: 'Topázio', icon: 'i_GemYellow', arma: [{ crit: .02 }, { crit: .04 }, { crit: .07 }], arm: [{ dodge: .01 }, { dodge: .02 }, { dodge: .035 }] },
  ametista: { name: 'Ametista', icon: 'i_GemPurple', arma: [{ skill: .03 }, { skill: .06 }, { skill: .1 }], arm: [{ cdr: .02 }, { cdr: .04 }, { cdr: .07 }] }
};
const GEM_TIER = ['Lascado', '', 'Perfeito'];
const gemId = (type, t) => `gema_${type}_${t}`;
for (const [k, g] of Object.entries(GEMS)) for (let t = 0; t < 3; t++)
  itm(gemId(k, t), `${g.name}${GEM_TIER[t] ? ' ' + (t === 0 ? (k === 'esmeralda' || k === 'safira' || k === 'ametista' ? 'Lascada' : 'Lascado') : (k === 'esmeralda' || k === 'safira' || k === 'ametista' ? 'Perfeita' : 'Perfeito')) : ''}`, `eq:gem_${k}_${t}`, 'gem', [30, 90, 260][t], { gem: k, gt: t, desc: 'Encaixe numa arma ou armadura na Joalheria.' });
itm('pedra_protecao', 'Pedra de Proteção', 'i_Rock', 'mat', 120, { desc: 'Garante o sucesso de um aprimoramento (e evita perder nível do +8 em diante).' });
rec('pedra_protecao', 'forja', 'pedra_protecao', { obsidiana: 3, lingote_ouro: 1, essencia_antiga: 1 }, { lvl: 27, gold: 60 }); // ajuste 10/12/2026
itm('fragmento_reliquia', 'Fragmento de Relíquia', 'essencia_antiga', 'mat', 60, { desc: 'Caído de chefes. Aprimora equipamentos únicos.' });
/* encaixes: arma 1 a 3 pela qualidade; armadura de corpo/cabeça/pés 1; acessórios nenhum */
function socketCount(it) { const g = GEAR[it.key]; if (g.slot === 'arma') return g.unique ? 2 : [1, 1, 2, 3][it.q || 0]; if (['cabeca', 'corpo', 'pes'].includes(g.slot)) return 1; return 0; }
function gemStats(it) { const out = {}, isW = GEAR[it.key].slot === 'arma'; for (const id of it.gems || []) { if (!id) continue; const d = ITEMS[id]; for (const [k, v] of Object.entries(GEMS[d.gem][isW ? 'arma' : 'arm'][d.gt])) out[k] = (out[k] || 0) + v; } return out; }

/* ---------- aprimoramento: +1 a +10; escolhas de bônus em +3, +6 e +9 (armas) ---------- */
const UP_MAX = 10, UP_CHANCE = [.95, .9, .85, .75, .65, .55, .45, .35, .25, .18]; // chance de ir para +n (índice n-1); ajuste 6/12/2026
const UP_FLAT = [2, 2, 3, 4, 5, 6]; // armas: ATK/ATKM fixo a mais por nível de aprimoramento, pelo tier
const UP_DROP = 8; // falhar ao tentar +8 ou mais faz o item cair 1 nível
const PERKS = {
  fogo: { name: 'Lâmina Ardente', desc: '+8% de chance de queimar o alvo', st: { burn: .08 } },
  vamp: { name: 'Sede', desc: '+3% de roubo de vida', st: { ls: .03 } },
  vel: { name: 'Leveza', desc: '+8% de velocidade de ataque', st: { aspd: .08 } },
  cdr: { name: 'Ritmo', desc: '−8% de recarga das habilidades', st: { cdr: .08 } },
  chefe: { name: 'Caçador de Reis', desc: '+12% de dano em chefes e mini-chefes', st: { bossP: .12 } },
  crit: { name: 'Precisão', desc: '+5% de crítico', st: { crit: .05 } },
  furia: { name: 'Fúria', desc: '+15% de dano crítico', st: { critDmg: .15 } },
  foco: { name: 'Foco', desc: '+10% de energia máxima', st: { mpP: .1 } }
};
const PERK_KEYS = Object.keys(PERKS);
function perkChoices(it, lvl) { // duas opções fixas por item e por marco (+3, +6, +9)
  const r = mulberry(it.uid * 131 + lvl * 17 + it.key.length), a = PERK_KEYS[Math.floor(r() * PERK_KEYS.length)];
  let b = a; while (b === a) b = PERK_KEYS[Math.floor(r() * PERK_KEYS.length)];
  return [a, b];
}

/* ---------- conjuntos: cada trio de armadura forjada do mesmo material é um conjunto ---------- */
const SET_FAM = {
  placas: { b2: t => ({ defP: .05 + .02 * t }), b3: t => ({ hpP: .05 + .02 * t, setPerk: 'muralha' }), perk: 'Muralha: golpes básicos que acertam curam +0,4% da vida' },
  couro: { b2: t => ({ crit: .02 + .01 * t }), b3: t => ({ spdP: .05, setPerk: 'sombra' }), perk: 'Sombra: depois de esquivar, o próximo ataque em 2 s é crítico' },
  tecido: { b2: t => ({ mpP: .06 + .02 * t }), b3: t => ({ atkmP: .04 + .02 * t, setPerk: 'brasa' }), perk: 'Brasa: o Meteoro deixa o chão em chamas por 3 s' }
};
function setOf(it) { const g = GEAR[it.key]; return g.set ? { id: g.set, fam: g.setFam, tier: g.tier } : null; }
function setInfo() { // conjuntos equipados: { id: { fam, tier, n } }
  const out = {};
  for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; const S = setOf(it); if (!S) continue; (out[S.id] = out[S.id] || { fam: S.fam, tier: S.tier, n: 0 }).n++; }
  return out;
}
function setName(id) { const [fam, t] = id.split('_'); return `Conjunto ${ARMOR[fam].names[+t]}`; }
/* marca cada peça de armadura forjada com o conjunto dela */
for (const [k, g] of Object.entries(GEAR)) { const m = /^(placas|couro|tecido)_(cabeca|corpo|pes)_(\d)$/.exec(k); if (m) { g.set = `${m[1]}_${m[3]}`; g.setFam = m[1]; } }

/* ---------- únicos de chefe: 1 arma por classe + 1 acessório, com efeito próprio ---------- */
const UNIQ = {
  rei_gosma: { t: 2, w: { esp: 'Lâmina Corrosiva', mag: 'Cetro do Rei Gosma', arq: 'Arco Corrosivo' }, acc: ['amuleto', 'Coroa do Rei Gosma', { hp: 40, VIT: 3 }],
    wi: ['WNinjaku_verde', 'WMagicWand_verde', 'WBow_verde', 'TiaraJewelGold'],
    wfx: ['u_gosma', 'Golpes têm 15% de chance de corroer o alvo, deixando-o lento.'], afx: ['u_coroa', 'Cada abate cura 3% da vida.'] },
  mae_aranha: { t: 3, w: { esp: 'Presa da Mãe-Aranha', mag: 'Cajado da Teia', arq: 'Arco de Seda Negra' }, acc: ['anel', 'Olho da Mãe-Aranha', { crit: .06, DES: 3 }], wi: ['WSai_sombrio', 'WStick_osso', 'WBow_sombrio', 'RingPearlPurple'],
    wfx: ['u_teia', 'Golpes têm 12% de chance de prender o alvo por 1,2 s.'], afx: ['u_olho', 'Críticos envenenam o alvo.'] },
  golem_antigo: { t: 4, w: { esp: 'Martelo Ancestral', mag: 'Bastão de Geodo', arq: 'Arco de Basalto' }, acc: ['amuleto', 'Coração do Golem', { def: 18, hp: 80 }], wi: ['WHammer_ouro', 'WStick_areia', 'WBow2_ferro', 'PendantJewelIron_areia'],
    wfx: ['u_sismo', 'A cada 6 golpes, uma onda de choque atinge tudo em volta.'], afx: ['u_coracao', 'Absorve o primeiro golpe a cada 8 s.'] },
  bruxa_mae: { t: 4, w: { esp: 'Foice do Brejo', mag: 'Grimório da Bruxa-Mãe', arq: 'Arco Espinhoso' }, acc: ['anel', 'Cálice da Bruxa', { res: 16, ESP: 4 }], wi: ['Scythe_verde', 'BookPlant', 'WBow2_cobre', 'RingSkullGreen'],
    wfx: ['u_maldicao', '+25% de dano em alvos lentos, presos ou congelados.'], afx: ['u_calice', 'Poções curam 50% a mais.'] },
  lich: { t: 5, w: { esp: 'Gládio do Lich', mag: 'Filactério Desperto', arq: 'Arco das Almas' }, acc: ['amuleto', 'Filactério Partido', { atk: 12, atkm: 12, hp: 60 }], wi: ['WSword2_sombrio', 'BookDeath', 'WBow_cristal', 'PendantJewelPurple'],
    wfx: ['u_almas', 'Cada abate devolve 6% da energia.'], afx: ['u_fenix', 'Ao cair, volta com 30% da vida (uma vez a cada 5 min).'] },
  /* ajuste 10/12/2026, item 11 */
  ciclope_areias: { t: 5, m: 1.32, w: { esp: 'Cimitarra do Ciclope', mag: 'Cetro das Areias', arq: 'Arco do Olho Rubro' }, acc: ['anel', 'Olho das Dunas', { crit: .05, atk: 10, atkm: 10 }], wi: ['WKatana_areia', 'WMagicWand_areia', 'WBow2_areia', 'RingSpikeRed'],
    wfx: ['u_areia', 'Críticos cegam o alvo por 3 s: ele erra metade dos golpes.'], afx: ['u_sol', '+20% de dano em alvos com mais de 80% da vida.'] },
  senhor_chamas: { t: 5, m: 1.4, w: { esp: 'Lâmina Ígnea', mag: 'Cajado do Vulcão', arq: 'Arco de Magma' }, acc: ['amuleto', 'Coração do Vulcão', { hp: 100, atk: 10, atkm: 10 }], wi: ['WBigSword_fogo', 'WMagicWand_fogo', 'WBow2_fogo', 'PendantJewelIron_fogo'],
    wfx: ['u_magma', 'Golpes têm 20% de chance de queimar; +10% de dano em alvos queimando.'], afx: ['u_cinzas', 'Abaixo de 30% da vida, uma explosão de fogo atinge tudo em volta (a cada 60 s).'] },
  /* masmorras (ajuste 10/12/2026, item 13): caem do baú do chefe */
  guaxinim_rei: { t: 3, w: { esp: 'Clava do Rei Guaxinim', mag: 'Varinha do Tesouro', arq: 'Arco Dourado do Saque' }, acc: ['anel', 'Anel do Rei Guaxinim', { crit: .04, DES: 4 }], wi: ['WClub_cobre', 'WMagicWand', 'WBow2_ouro', 'RingPearlGold'], /* WMagicWand_ouro já é a varinha lendária (w5) */
    wfx: ['u_saque', 'Abates têm 10% de chance de dar 1 material a mais.'], afx: ['u_bolsa', '30% de chance de a poção não ser gasta.'] },
  samurai_rubro: { t: 4, m: 1.3, w: { esp: 'Katana Rubra', mag: 'Grimório do Samurai', arq: 'Arco Rúnico do Samurai' }, acc: ['amuleto', 'Talismã do Samurai', { def: 14, res: 14, hp: 60 }], wi: ['WKatana_fogo', 'BookFire', 'WBow2~azul', 'PendantKunai'], /* WBow2_runico já é o arco de tier 4 forjado */
    wfx: ['u_iai', 'O primeiro golpe em cada inimigo causa +50% de dano.'], afx: ['u_kabuto', '−15% de dano recebido de chefes e mini-chefes.'] },
  tengu_rubro: { t: 5, m: 1.45, w: { esp: 'Lança do Tengu', mag: 'Grimório dos Ventos', arq: 'Arco da Pena Rubra' }, acc: ['anel', 'Anel da Fúria Rubra', { atk: 12, atkm: 12, crit: .03 }], wi: ['WLance2_sombrio', 'BookWind', 'WBow_fogo', 'RingShurikenGold'],
    wfx: ['u_vento', 'A esquiva recarrega 40% mais rápido.'], afx: ['u_furia', '+15% de dano com menos de 50% da vida.'] }
};
const UNIQ_FX = {};
for (const [boss, U] of Object.entries(UNIQ)) {
  const L = { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25, ciclope_areias: 28, senhor_chamas: 30, guaxinim_rei: 12, samurai_rubro: 22, tengu_rubro: 30 }[boss]; // pode usar já no nível do chefe
  for (const c of ['esp', 'mag', 'arq']) {
    const base = WATK[U.t] * (U.m || 1.25), st = c === 'mag' ? { atkm: Math.round(base), mp: 20 + 15 * U.t } : c === 'esp' ? { atk: Math.round(base), hp: 20 + 20 * U.t } : { atk: Math.round(base * .95), crit: .02 + .01 * U.t };
    GEAR[`u_${boss}_${c}`] = { name: U.w[c], icon: 'eq:' + U.wi[['esp', 'mag', 'arq'].indexOf(c)], slot: 'arma', cls: c, tier: U.t, lvl: L, st, gold: WGOLD[U.t] * 2, mat: 'fragmento_reliquia', unique: boss, fx: U.wfx[0] };
    UNIQ_FX[U.wfx[0]] = U.wfx[1];
  }
  const [slot, name, st] = U.acc;
  GEAR[`u_${boss}_acc`] = { name, icon: 'eq:' + U.wi[3], slot, tier: U.t, lvl: L, st, gold: WGOLD[U.t] * 2, mat: 'fragmento_reliquia', unique: boss, fx: U.afx[0] };
  UNIQ_FX[U.afx[0]] = U.afx[1];
}

/* ---------- mini-chefes: um por região, nascem de tempos em tempos e dão peças de conjunto ---------- */
const MINIS = {
  campina: { base: 'javali', name: 'Presa-de-Ferro', lvl: 6, hp: 7, atk: 1.5, scale: 2 },
  bosque: { base: 'ciclope', name: 'Ciclope Errante', lvl: 12, hp: 2.2, atk: 1.2, scale: 2 },
  mina: { base: 'golem', name: 'Golem Rachado', lvl: 16, hp: 5, atk: 1.4, scale: 2 },
  pantano: { base: 'croc', name: 'Bocarra', lvl: 20, hp: 6, atk: 1.4, scale: 2 },
  ruinas: { base: 'demonio', name: 'Demônio Rubro', lvl: 25, hp: 2.4, atk: 1.2, scale: 2 },
  /* ajuste 10/12/2026: desenho e comportamento próprios (art, ai) */
  deserto: { base: 'rex', name: 'Rex das Dunas', lvl: 28, hp: 6, atk: 1.4, scale: 2, art: 'trex', ai: 'rex_mini' },
  vulcao: { base: 'dragaozinho', name: 'Dragão Jovem', lvl: 30, hp: 6, atk: 1.4, scale: 2, art: 'dragon_y', ai: 'dragon_mini', fan: 5 }
};
const REGION_TIER = { campina: 1, bosque: 2, mina: 3, pantano: 4, ruinas: 5, deserto: 5, vulcao: 5 };
/* peça do conjunto da região para a classe do jogador, com qualidade boa e um encaixe */
function setPieceFor(region) {
  const t = REGION_TIER[region] || 1, fam = { esp: 'placas', arq: 'couro', mag: 'tecido' }[P.cls];
  return `${fam}_${pick(['cabeca', 'corpo', 'pes'])}_${t}`;
}
