/* ===== Dados do jogo (tudo que é conteúdo fica aqui) ===== */
const ATTRS = {
  FOR: ['Força', 'Aumenta o ATK (dano físico) e um pouco a DEF.'],
  INT: ['Inteligência', 'Aumenta o ATKM (dano mágico), a energia máxima e a regeneração de energia (+0,25/s a cada 10).'],
  DES: ['Destreza', 'Por ponto: +0,25% de crítico, +0,3% de velocidade de ataque e +0,2% de esquiva. ATK do Arqueiro (+2 por ponto).'],
  VIT: ['Vitalidade', 'Aumenta a vida máxima e a DEF.'],
  ESP: ['Espírito', 'Aumenta a RES (defesa mágica) e a energia máxima.']
};
const EL = { fogo: ['Fogo', '#ff8a3a'], gelo: ['Gelo (água)', '#9fe2ff'], raio: ['Raio', '#ffe45c'], arcano: ['Arcano', '#b9a7ff'], veneno: ['Veneno', '#9be15d'], sombra: ['Sombra', '#b07ad8'] };

const CLASSES = {
  esp: { name: 'Guerreiro', sprite: 'D:96', res: 'Vigor', css: '#e0634c', passive: ['Vigor de Batalha', '+20% de vida. Recupera 0,6% da vida por segundo, mesmo em combate, e 2% a cada abate. Recebe 15% menos dano, e mais 6% para cada inimigo colado além do primeiro (até 18%). +25% de dano em chefes. Vigor: +4 por golpe que acerta e +2 por golpe recebido.', 'vida volta em combate'], desc: 'Linha de frente. Muita vida e defesa, golpes em área e investidas. Dano físico.',
    base: { FOR: 8, INT: 2, DES: 4, VIT: 7, ESP: 3 }, grow: { FOR: 1, VIT: 1 }, atkW: { FOR: 2.3, DES: .5 } /* FOR 2 → 2,3: 2º passo do item 3 (Guerreiro com 63% da melhor classe no Deserto; ajuste 11/12/2026) */, armor: 'placas',
    basic: { name: 'Golpe', icon: 'D:104', kind: 'melee', range: 22, cd: .5, mult: 1, dmg: 'fis' },
    slots: ['investida', 'giro', 'grito', 'sismo'], cp: 'vigor', branches: ['Cavaleiro', 'Berserker', 'Comandante'] },
  mag: { name: 'Mago', sprite: 'D:84', res: 'Mana', css: '#8b8cf5', passive: ['Fluxo Arcano', '+30% de regeneração de mana. Barreira Arcana: absorve dano igual a 25% da vida e volta cheia após 5 s sem levar golpe. −15% de dano mágico em chefes.', '+30% de mana e barreira arcana'], desc: 'Magia à distância com fogo, gelo e raio. Pouca vida, muito controle. Dano mágico (ATKM).',
    base: { FOR: 2, INT: 9, DES: 4, VIT: 4, ESP: 6 }, grow: { INT: 1, VIT: 1 } /* VIT no lugar de ESP: vida 300 → 588 no nível 25 (ajuste 11/12/2026, item 2) */, atkW: { FOR: 1, DES: .3 }, armor: 'tecido',
    basic: { name: 'Projétil Arcano', icon: 'D:130', kind: 'bolt', range: 150, cd: .6, mult: .95, dmg: 'mag', el: 'arcano', speed: 220 },
    slots: ['fogo', 'gelo', 'raio', 'meteoro'], cp: 'fluxo', branches: ['Piromante', 'Criomante', 'Arcanista'] },
  arq: { name: 'Arqueiro', sprite: 'D:112', res: 'Foco', css: '#77c25e', passive: ['Olho de Caçador', '+10% de dano em alvos a mais de 6 m.', '+10% de dano de longe'], desc: 'Ágil e preciso. Críticos altos, chuva de flechas e esquivas. Dano físico.',
    base: { FOR: 5, INT: 3, DES: 9, VIT: 5, ESP: 3 }, grow: { DES: 1, VIT: 1 }, atkW: { FOR: 1, DES: 2 }, armor: 'couro',
    basic: { name: 'Flecha', icon: 'T:119', kind: 'arrow', range: 175, cd: .45, mult: .85, dmg: 'fis', speed: 300 },
    slots: ['multi', 'rolar', 'perfura', 'chuva'], cp: 'olho', branches: ['Caçador', 'Patrulheiro', 'Atirador'] }
};

const SK = {
  investida: { name: 'Investida', icon: 'D:105', cost: 12, cd: 4, /* recarga 6 → 4 s (ajuste 11/12/2026, item 3) */ dmg: 'fis', heavy: 2, mult: r => 1.4 + .25 * (r - 1), desc: r => `Avança 7 m atingindo tudo no caminho com ${pct(SK.investida.mult(r))} do ATK. Imune a dano durante o avanço. Quebra guarda.` },
  giro: { name: 'Giro de Lâmina', icon: 'D:106', cost: 18, cd: 7, dmg: 'fis', mult: r => 1.5 + .3 * (r - 1), desc: r => `Gira a lâmina e atinge todos ao redor com ${pct(SK.giro.mult(r))} do ATK.` },
  grito: { name: 'Grito de Guerra', icon: 'T:95', cost: 22, cd: 18, buff: r => .2 + .06 * (r - 1), desc: r => `Por 8 s: +${pct(SK.grito.buff(r))} de ATK e +30% de DEF. Recupera 15% da vida. Provoca por 3 s os monstros comuns a até 8 m: os de corpo a corpo vêm até você (chefes e mini-chefes não).` },
  sismo: { name: 'Golpe Sísmico', icon: 'T:128', cost: 30, cd: 11, dmg: 'fis', heavy: 3, mult: r => 2.6 + .5 * (r - 1), stun: r => 1.2 + .2 * r, desc: r => `Golpe no chão à frente: ${pct(SK.sismo.mult(r))} do ATK em área e atordoa por ${SK.sismo.stun(r).toFixed(1)} s. Quebra postura e guarda.` },
  ferro: { name: 'Pele de Ferro', icon: 'D:101', passive: 1, desc: r => `+${8 * r}% de vida máxima e +${3 * r} de DEF.` },
  sangue: { name: 'Sede de Sangue', icon: 'D:115', passive: 1, desc: r => `Recupera ${2 * r}% do dano causado como vida.` },
  afiada: { name: 'Lâmina Afiada', icon: 'D:107', passive: 1, desc: r => `+${3 * r}% de crítico e +${10 * r}% de dano crítico.` },
  fogo: { name: 'Bola de Fogo', icon: 'fogueira', cost: 14, cd: 4, dmg: 'mag', el: 'fogo', mult: r => 1.8 + .35 * (r - 1), desc: r => `Explode em área com ${pct(SK.fogo.mult(r))} do ATKM (fogo) e queima por 3 s.` },
  gelo: { name: 'Nevasca', icon: 'cristal_lodo', cost: 20, cd: 9, dmg: 'mag', el: 'gelo', mult: r => .3 + .06 * (r - 1), slow: () => 1.5, desc: r => `Conjura uma nevasca de ${(3.25 * mArea('gelo')).toFixed(1).replace('.', ',')} m de raio no inimigo mais próximo por 4 s: ${pct(SK.gelo.mult(r))} do ATKM a cada 0,5 s (${pct(SK.gelo.mult(r) * 8)} no total) e deixa lento (−50%) quem estiver dentro, até 1,5 s depois de sair.` },
  raio: { name: 'Raio em Cadeia', icon: 'D:129', cost: 18, cd: 5, dmg: 'mag', el: 'raio', mult: r => 1.4 + .25 * (r - 1), jumps: r => 3 + Math.floor((r - 1) / 2), desc: r => `Atinge o inimigo mais próximo e salta para mais ${SK.raio.jumps(r)}, com ${pct(SK.raio.mult(r))} do ATKM.` },
  meteoro: { name: 'Meteoro', icon: 'min_runico', cost: 40, cd: 14, dmg: 'mag', el: 'fogo', heavy: 2, mult: r => 3.5 + .6 * (r - 1), desc: r => `Após 0,9 s cai um meteoro no alvo: ${pct(SK.meteoro.mult(r))} do ATKM em área.` },
  mente: { name: 'Mente Clara', icon: 'D:116', passive: 1, desc: r => `+${25 * r}% de regeneração de mana e +${10 * r} de mana máxima.` },
  foco: { name: 'Foco Arcano', icon: 'anel_roxo', passive: 1, desc: r => `+${6 * r}% de dano das habilidades.` },
  escudo: { name: 'Escudo de Mana', icon: 'D:102', passive: 1, desc: r => `${8 * r}% do dano recebido é absorvido pela mana.` },
  multi: { name: 'Tiro Múltiplo', icon: 'T:119', cost: 12, cd: 5, dmg: 'fis', mult: r => .8 + .12 * (r - 1), n: r => 5 + Math.floor((r - 1) / 2), desc: r => `Dispara ${SK.multi.n(r)} flechas em leque, cada uma com ${pct(SK.multi.mult(r))} do ATK.` },
  rolar: { name: 'Rolamento', icon: 'botas_couro', cost: 8, cd: 4, bonus: r => .5 + .15 * (r - 1), desc: r => `Rola para longe, imune a dano. A próxima flecha é crítico garantido com +${pct(SK.rolar.bonus(r))} de dano.` },
  perfura: { name: 'Flecha Perfurante', icon: 'D:131', cost: 18, cd: 6, dmg: 'fis', heavy: 1, mult: r => 2 + .4 * (r - 1), desc: r => `Flecha que atravessa todos os inimigos em linha com ${pct(SK.perfura.mult(r))} do ATK.` },
  chuva: { name: 'Chuva de Flechas', icon: 'T:118', cost: 36, cd: 13, dmg: 'fis', mult: r => .7 + .12 * (r - 1), desc: r => `6 ondas de flechas em 3 s numa área, cada uma com ${pct(SK.chuva.mult(r))} do ATK.` },
  aguia: { name: 'Olho de Águia', icon: 'olho_bruxa', passive: 1, desc: r => `+${4 * r}% de crítico e +${8 * r}% de alcance.` },
  leve: { name: 'Pés Leves', icon: 'botas_lobo', passive: 1, desc: r => `+${5 * r}% de velocidade, +${3 * r}% de esquiva e esquiva recarrega ${5 * r}% mais rápido.` },
  veneno: { name: 'Pontas Envenenadas', icon: 'veneno', passive: 1, desc: r => `${20 + 6 * r}% de chance de envenenar: ${pct(.12 * r)} do ATK por segundo durante 4 s.` },
  // passivas de classe (ajuste 6/12/2026, item 5): começam no nível 1 de graça e sobem com pontos
  vigor: { name: 'Vigor de Batalha', icon: 'coracao_golem', passive: 1, cp: 1, desc: r => `+20% de vida. Recupera ${(.6 + .1 * (r - 1)).toFixed(1).replace('.', ',')}% da vida por segundo, mesmo em combate, e 2% a cada abate. Recebe 15% menos dano, e mais 6% para cada inimigo colado além do primeiro (até 18%). +25% de dano em chefes. Vigor: +4 por golpe que acerta e +2 por golpe recebido.` },
  fluxo: { name: 'Fluxo Arcano', icon: 'pocao_energia', passive: 1, cp: 1, desc: r => `+${30 + 5 * (r - 1)}% de regeneração de mana. Barreira Arcana: absorve dano igual a 25% da vida e volta cheia após 5 s sem levar golpe (faixa azul na barra de vida). −15% de dano mágico em chefes.` },
  olho: { name: 'Olho de Caçador', icon: 'ferrao', passive: 1, cp: 1, desc: r => `+${10 + 3 * (r - 1)}% de dano em alvos a mais de 6 m.` },
  // novas (ajuste 6/12/2026, item 4): três ramos por classe
  brasa: { name: 'Brasa Viva', icon: 'kit_fogueira', passive: 1, desc: r => `Suas queimaduras causam +${15 * r}% de dano e duram +${(.5 * r).toFixed(1).replace('.', ',')} s.` },
  coracao: { name: 'Coração Gélido', icon: 'min_cristal', passive: 1, desc: r => `+${4 * r}% de dano de gelo. A lentidão das suas magias sobe de 50% para 65% e a Nevasca dura +1 s.` },
  tempestade: { name: 'Tempestade Arcana', icon: 'raio', cost: 40, cd: 16, dmg: 'mag', el: 'raio', mult: r => 1.3 + .15 * (r - 1), desc: r => `5 raios caem em 3 s numa área de 3 m em volta do inimigo mais próximo, cada um com ${pct(SK.tempestade.mult(r))} do ATKM.` },
  presenca: { name: 'Presença', icon: 'coroa', passive: 1, desc: r => `Inimigos a até 4 m de você causam −${3 * r}% de dano.` },
  bandeira: { name: 'Bandeira de Batalha', icon: 'grito', cost: 25, cd: 20, buff: r => .1 + .03 * (r - 1), desc: r => `Crava uma bandeira por 8 s. Dentro da área (3 m): +${pct(SK.bandeira.buff(r))} de ATK e recupera 1% da vida por segundo.` },
  inabalavel: { name: 'Inabalável', icon: 'nucleo', passive: 1, desc: r => `Imune a atordoar, prender, silenciar, puxar e empurrar. +${3 * r}% de vida máxima.` },
  predador: { name: 'Predador', icon: 'lobo', passive: 1, desc: r => `+${5 * r}% de dano em elites, mini-chefes e chefes.` },
  vento: { name: 'Vento Veloz', icon: 'asa', passive: 1, desc: r => `+${3 * r}% de velocidade e a esquiva recarrega ${6 * r}% mais rápido.` },
  certeiro: { name: 'Tiro Certeiro', icon: 'perfura', cost: 30, cd: 14, dmg: 'fis', heavy: 2, mult: r => 4 + .5 * (r - 1), desc: r => `Carrega 1,2 s (dá para andar) e dispara uma flecha de ${pct(SK.certeiro.mult(r))} do ATK que ignora metade da DEF.` },
  // antigas habilidades de especialização: agora são a habilidade-chave (nível 15) de um ramo
  egide: { name: 'Égide', icon: 'D:101', cost: 20, cd: 16, desc: r => `Por ${3 + .5 * r} s recebe 60% menos dano e reflete ${15 + 5 * r}% do dano ao atacante.` },
  furia: { name: 'Fúria Sangrenta', icon: 'D:107', cost: 15, cd: 20, desc: r => `Por 8 s: +${30 + 5 * r}% de ATK e +20% de velocidade de ataque. Perde 2% da vida por segundo.` },
  inferno: { name: 'Inferno', icon: 'fogueira', cost: 35, cd: 15, dmg: 'mag', el: 'fogo', mult: r => .5 + .1 * r, desc: r => `Campo de fogo por 5 s; a cada 0,5 s causa ${pct(SK.inferno.mult(r))} do ATKM a quem estiver nele.` },
  prisao: { name: 'Prisão de Gelo', icon: 'cristal_lodo', cost: 25, cd: 12, dmg: 'mag', el: 'gelo', mult: r => 2 + .3 * r, desc: r => `Congela o alvo por ${2.5 + .2 * r} s e causa ${pct(SK.prisao.mult(r))} do ATKM.` },
  armadilha: { name: 'Armadilha', icon: 'T:117', cost: 15, cd: 10, dmg: 'fis', mult: r => 2 + .3 * r, desc: r => `Arma uma armadilha: o primeiro inimigo que pisar fica preso 3 s e recebe ${pct(SK.armadilha.mult(r))} do ATK.` },
  arcana: { name: 'Flecha Arcana', icon: 'D:129', cost: 22, cd: 7, dmg: 'mista', el: 'arcano', mult: r => 1.4 + .2 * r, desc: r => `Flecha perfurante de dano misto: ${pct(SK.arcana.mult(r))} do ATK + ${pct(SK.arcana.mult(r) * .5)} do ATKM.` }
};
/* Efeito de Mestre: maestria 10 (ajuste 6/12/2026, item 3) */
const M10 = {
  investida: 'atordoa por 1 s quem atingir', giro: 'puxa os inimigos para perto antes do golpe', grito: 'inimigos a até 5 m ficam com −20% de ATK por 6 s',
  sismo: 'um tremor 1 s depois causa mais 50% do dano', egide: 'ao terminar, explode com 50% do dano que absorveu', furia: 'cada abate prolonga a fúria em 1 s (até +4 s)',
  bandeira: 'inimigos dentro da área ficam 30% mais lentos',
  fogo: 'quem morrer queimando explode (60% do dano em 2 m)', gelo: '8% de chance por acerto de congelar 1,5 s; o congelado fica Encharcado (vira Água) por 4 s',
  raio: '+2 saltos e atordoa por 0,4 s quem estiver Encharcado', meteoro: 'deixa o chão em chamas por 3 s', inferno: 'puxa os inimigos devagar para o centro',
  prisao: 'ao terminar, estilhaça (80% do dano em 2 m) e encharca', tempestade: 'cada raio tem 20% de chance de saltar para outro alvo',
  multi: 'as flechas atravessam 1 inimigo', rolar: 'deixa fumaça por 2 s que deixa os inimigos 40% mais lentos', perfura: '+15% de dano para cada inimigo atravessado',
  chuva: 'a última onda atordoa por 0,8 s', armadilha: 'arma 2 armadilhas de uma vez', arcana: 'explode no fim do caminho (50% do dano em 2 m)', certeiro: 'se matar o alvo, a recarga cai pela metade'
};
const MAXR = 5;
/* três ramos por classe (b = coluna), nós nos níveis 1, 4, 8 e 15; key = habilidade-chave (só 1 por personagem) */
const TREE_LV = [1, 4, 8, 15];
const mkTree = (cp, ...br) => [{ id: cp, b: 1, r: -1, lvl: 1, cp: 1 }].concat(...br.map((ids, b) => ids.map((id, r) => ({ id, b, r, lvl: TREE_LV[r], req: r ? [ids[r - 1]] : null, key: r === 3 ? 1 : 0 }))));
const TREES = {
  esp: mkTree('vigor', ['investida', 'ferro', 'sismo', 'egide'], ['giro', 'sangue', 'afiada', 'furia'], ['grito', 'presenca', 'bandeira', 'inabalavel']),
  mag: mkTree('fluxo', ['fogo', 'brasa', 'meteoro', 'inferno'], ['gelo', 'escudo', 'prisao', 'coracao'], ['raio', 'mente', 'foco', 'tempestade']),
  arq: mkTree('olho', ['multi', 'veneno', 'armadilha', 'predador'], ['rolar', 'leve', 'arcana', 'vento'], ['perfura', 'aguia', 'chuva', 'certeiro'])
};

const DIFFS = {
  facil: { name: 'Fácil', hp: .75, dmg: .65, regen: 1.5, wind: 1.15, tok: 2, killXp: .9, xp: .8, gold: .8, drop: .9, elite: .6, desc: 'Monstros mais fracos. XP de abates −10%, recompensas de missões menores.' },
  normal: { name: 'Normal', hp: 1, dmg: 1, regen: 1, wind: 1, tok: 3, killXp: 1, xp: 1, gold: 1, drop: 1, elite: 1, desc: 'A experiência pensada para o jogo.' },
  dificil: { name: 'Difícil', hp: 1.45, dmg: 1.4, regen: .7, wind: .9, tok: 3, xpLoss: .05, killXp: 1.1, xp: 1.5, gold: 1.5, drop: 1.35, elite: 1.6, desc: 'Monstros bem mais fortes e ataques mais rápidos; vida volta mais devagar; cair custa 5% do XP do nível. XP de abates +10%; missões +25% de XP e ouro; +35% de drops.' },
  pesadelo: { name: 'Pesadelo', hp: 1.9, dmg: 1.75, regen: .45, wind: .75, tok: 4, xpLoss: .1, noKnock: 1, killXp: 1.2, xp: 2.2, gold: 2.2, drop: 1.7, elite: 2.4, desc: 'Ataques bem mais rápidos, até 4 monstros atacando juntos, eles não recuam ao apanhar e cair custa 10% do XP do nível. XP de abates +20%; missões +60% de XP e ouro; +70% de drops.' }
};
const QUALITY = [['Comum', 1, 'q0'], ['Bom', 1.15, 'q1'], ['Excelente', 1.3, 'q2'], ['Obra-prima', 1.5, 'q3']];
const FOODQ = [['Comum', 1, 1], ['Saborosa', 1.25, 1.2], ['Deliciosa', 1.5, 1.4], ['Divina', 2, 1.7]];

/* ---------- itens ---------- */
const ITEMS = {};
function itm(id, name, icon, cat, value, extra) { ITEMS[id] = Object.assign({ id, name, icon, cat, value }, extra || {}); }
[
  ['madeira', 'Madeira', 'T:106', 2], ['carvalho', 'Madeira de Carvalho', 'T:106', 5], ['madeira_escura', 'Madeira Escura', 'T:106', 9], ['madeira_antiga', 'Madeira Antiga', 'T:106', 15],
  ['tabua', 'Tábua', 'tabua', 6], ['tabua_carvalho', 'Tábua de Carvalho', 'tabua_carvalho', 14], ['tabua_escura', 'Tábua Escura', 'tabua_antiga', 24], ['tabua_antiga', 'Tábua Antiga', 'tabua_antiga', 36],
  ['pedra', 'Pedra', 'min_pedra', 1], ['cobre', 'Minério de Cobre', 'min_cobre', 4], ['ferro', 'Minério de Ferro', 'min_ferro', 8], ['prata', 'Minério de Prata', 'min_prata', 14], ['cristal', 'Cristal Bruto', 'min_cristal', 20], ['runico', 'Minério Rúnico', 'min_runico', 30],
  ['lingote_cobre', 'Lingote de Cobre', 'lingote_cobre', 10], ['lingote_ferro', 'Lingote de Ferro', 'lingote_ferro', 20], ['lingote_prata', 'Lingote de Prata', 'lingote_prata', 34], ['lingote_runico', 'Lingote Rúnico', 'lingote_runico', 75],
  ['algodao', 'Algodão', 'algodao', 3], ['linho', 'Linho', 'linho', 6], ['teia', 'Fio de Teia', 'teia', 8],
  ['tecido_algodao', 'Tecido de Algodão', 'tecido_algodao', 11], ['tecido_linho', 'Tecido de Linho', 'tecido_linho', 22], ['tecido_seda', 'Seda de Aranha', 'tecido_seda', 40], ['tecido_sombrio', 'Tecido Sombrio', 'tecido_sombrio', 80],
  ['couro_cru', 'Couro Cru', 'couro_cru', 3], ['pele_lobo', 'Pele de Lobo', 'couro_lobo', 6], ['escama', 'Escama de Crocodilo', 'escama', 12],
  ['couro', 'Couro Curtido', 'couro', 9], ['couro_lobo', 'Couro de Lobo', 'couro_lobo', 18], ['couro_escama', 'Couro de Escama', 'couro_escama', 36], ['couro_sombra', 'Couro Sombrio', 'peito_sombra', 85],
  ['gel', 'Gel de Gosma', 'gel', 2], ['presa', 'Presa', 'presa', 5], ['ferrao', 'Ferrão de Vespa', 'ferrao', 4], ['cera', 'Favo de Cera', 'cera', 5],
  ['esporo', 'Esporo Brilhante', 'esporo', 7], ['seiva', 'Seiva Viva', 'seiva', 9], ['asa', 'Asa de Morcego', 'asa', 8],
  ['nucleo', 'Núcleo de Pedra', 'nucleo', 15], ['cristal_lodo', 'Cristal de Lodo', 'cristal_lodo', 14], ['olho_bruxa', 'Olho de Bruxa', 'olho_bruxa', 20], ['po_osso', 'Pó de Osso', 'po_osso', 8],
  ['essencia_sombria', 'Essência Sombria', 'essencia_sombria', 30], ['cristal_mana', 'Cristal de Mana', 'gema_azul', 25],
  ['coroa_gosma', 'Coroa da Gosma', 'coroa', 120], ['glandula', 'Glândula da Mãe-Aranha', 'glandula', 150], ['coracao_golem', 'Coração de Golem', 'coracao_golem', 220], ['olho_mae', 'Olho da Bruxa-Mãe', 'olho_bruxa', 260], ['filacterio', 'Filactério', 'filacterio', 400], ['essencia_antiga', 'Essência Antiga', 'essencia_antiga', 300]
].forEach(a => itm(a[0], a[1], a[2], 'mat', a[3]));
ITEMS.cristal_mana.icon = 'cristal_lodo';
/* Deserto Rubro e Cratera Vulcânica (ajuste 10/12/2026, fase B) */
[
  ['ouro', 'Minério de Ouro', 'min_ouro', 22], ['lingote_ouro', 'Lingote de Ouro', 'lingote_ouro', 55], ['obsidiana', 'Obsidiana', 'obsidiana', 28], ['brasa_ardente', 'Brasa Ardente', 'brasa', 16],
  ['olho_ciclope', 'Olho do Ciclope', 'olho_ciclope', 450], ['coracao_brasa', 'Coração de Brasa', 'coracao_brasa', 500]
].forEach(a => itm(a[0], a[1], a[2], 'mat', a[3]));
[
  ['carne_javali', 'Carne de Javali', 'carne', 5], ['carne_lobo', 'Carne de Lobo', 'carne', 7], ['perna_sapo', 'Perna de Sapo', 'perna_sapo', 8],
  ['peixe', 'Peixe-do-lago', 'peixe', 6], ['bagre', 'Bagre do Brejo', 'peixe_bagre', 12], ['peixe_cego', 'Peixe-cego', 'peixe_cego', 18],
  ['erva_doce', 'Erva-doce', 'NN:264', 3], ['cogumelo', 'Cogumelo', 'T:29', 4], ['fruta', 'Frutas Silvestres', 'F:78', 4], ['pimenta', 'Pimenta-do-brejo', 'pimenta', 7],
  ['raiz', 'Raiz-amarga', 'raiz', 7], ['flor_lunar', 'Flor Lunar', 'flor_lunar', 15], ['junco', 'Junco', 'junco', 5], ['mel', 'Mel', 'mel', 6],
  ['ovo', 'Ovo', 'F:125', 3], ['leite', 'Leite', 'F:123', 4], ['farinha', 'Farinha', 'farinha', 3], ['sal', 'Sal', 'sal', 2],
  ['cenoura', 'Cenoura', 'F:8', 3], ['trigo', 'Trigo', 'F:68', 2], ['tomate', 'Tomate', 'F:44', 4], ['repolho', 'Repolho', 'F:56', 4], ['milho', 'Milho', 'F:32', 4], ['nabo', 'Nabo', 'F:20', 3]
].forEach(a => itm(a[0], a[1], a[2], 'ing', a[3]));
const CROPS = {
  sem_cenoura: { name: 'Sementes de Cenoura', icon: 'F:9', crop: 'cenoura', time: 180, yield: [2, 4], price: 6 },
  sem_trigo: { name: 'Sementes de Trigo', icon: 'F:69', crop: 'trigo', time: 150, yield: [3, 5], price: 5 },
  sem_tomate: { name: 'Sementes de Tomate', icon: 'F:45', crop: 'tomate', time: 300, yield: [2, 4], price: 9 },
  sem_repolho: { name: 'Sementes de Repolho', icon: 'F:57', crop: 'repolho', time: 360, yield: [1, 3], price: 10 },
  sem_milho: { name: 'Sementes de Milho', icon: 'F:33', crop: 'milho', time: 420, yield: [2, 4], price: 12 },
  sem_nabo: { name: 'Sementes de Nabo', icon: 'F:21', crop: 'nabo', time: 240, yield: [2, 3], price: 8 }
};
Object.entries(CROPS).forEach(([k, c]) => itm(k, c.name, c.icon, 'seed', Math.ceil(c.price / 2)));
itm('pocao_vida', 'Poção de Vida', 'i_LifePot', 'pot', 8, { heal: .35, desc: 'Recupera 35% da vida. Recarga compartilhada de 12 s.' });
itm('pocao_energia', 'Poção de Energia', 'i_WaterPot', 'pot', 8, { mana: .4, desc: 'Recupera 40% da energia. Recarga compartilhada de 12 s.' });
itm('pocao_maior', 'Poção Maior', 'i_Medipack', 'pot', 30, { heal: .6, mana: .6, desc: 'Recupera 60% da vida e da energia. Recarga compartilhada de 12 s.' });
itm('antidoto', 'Antídoto', 'D:126', 'pot', 10, { cure: 1, desc: 'Remove veneno, queimadura, lentidão e enraizamento.' });
itm('kit_fogueira', 'Kit de Fogueira', 'fogueira', 'misc', 8, { desc: 'Monta uma fogueira onde você estiver: cozinha pratos simples e ilumina a noite.' });

/* ---------- comidas e bebidas ---------- */
const DISHES = {
  espetinho: { name: 'Espetinho de Javali', icon: 'espeto', slot: 'food', ing: { carne_javali: 2, erva_doce: 1 }, dur: 600, fx: { atkP: .12 }, txt: '+12% de ATK', simple: 1 },
  sopa_cogumelo: { name: 'Sopa de Cogumelo', icon: 'sopa_cogumelo', slot: 'food', ing: { cogumelo: 2, leite: 1 }, dur: 600, fx: { atkmP: .12, mprP: .2 }, txt: '+12% de ATKM e +20% de regeneração de energia' },
  ensopado_picante: { name: 'Ensopado Picante', icon: 'ensopado', slot: 'food', ing: { carne_lobo: 1, pimenta: 1, nabo: 1 }, dur: 600, fx: { burn: .12 }, txt: '12% de chance de queimar o alvo a cada golpe' },
  peixe_ervas: { name: 'Peixe Assado com Ervas', icon: 'peixe_assado', slot: 'food', ing: { peixe: 1, erva_doce: 1, sal: 1 }, dur: 600, fx: { defP: .15, regen: .002 }, txt: '+15% de DEF e regeneração de vida' },
  torta_frutas: { name: 'Torta de Frutas', icon: 'torta', slot: 'food', ing: { fruta: 2, farinha: 1, ovo: 1 }, dur: 600, fx: { spdP: .08, gatherX: .1 }, txt: '+8% de velocidade e +10% de chance de coleta extra' },
  pao_cacador: { name: 'Pão do Caçador', icon: 'pao', slot: 'food', ing: { farinha: 2, mel: 1 }, dur: 900, fx: { xpP: .1 }, txt: '+10% de XP' },
  omelete: { name: 'Omelete do Ferreiro', icon: 'omelete', slot: 'food', ing: { ovo: 2, leite: 1, cenoura: 1 }, dur: 900, fx: { gatherS: .2, profX: .2 }, txt: '+20% de velocidade de coleta e de XP de profissão' },
  ensopado_pantano: { name: 'Ensopado do Pântano', icon: 'sopa_pantano', slot: 'food', ing: { perna_sapo: 2, junco: 1, raiz: 1 }, dur: 600, fx: { hpP: .15, regen: .0015 }, txt: '+15% de vida máxima e regeneração' },
  mingau_cristal: { name: 'Mingau de Cristal', icon: 'mingau', slot: 'food', ing: { cristal_lodo: 1, leite: 1, trigo: 2 }, dur: 600, fx: { resP: .2 }, txt: '+20% de RES (defesa mágica)' },
  banquete: { name: 'Banquete de Pedravale', icon: 'banquete', slot: 'food', ing: { carne_javali: 1, peixe: 1, fruta: 1, farinha: 1, mel: 1, flor_lunar: 1 }, dur: 1200, fx: { allP: .06, xpP: .1 }, txt: '+6% em todos os atributos e +10% de XP' },
  cha_ervas: { name: 'Chá de Erva-doce', icon: 'cha', slot: 'drink', ing: { erva_doce: 2 }, dur: 480, fx: { regen: .001 }, txt: 'Regeneração de vida leve', simple: 1 },
  cha_raiz: { name: 'Chá de Raiz-amarga', icon: 'cha', slot: 'drink', ing: { raiz: 1, mel: 1 }, dur: 600, fx: { immPoison: 1, resP: .05 }, txt: 'Imunidade a veneno e +5% de RES' },
  caldo_osso: { name: 'Caldo de Osso', icon: 'caldo', slot: 'drink', ing: { po_osso: 1, cenoura: 1, sal: 1 }, dur: 600, fx: { immSlow: 1, hpP: .08 }, txt: 'Imunidade a lentidão e congelamento, +8% de vida' },
  suco_frutas: { name: 'Suco de Frutas', icon: 'suco', slot: 'drink', ing: { fruta: 3 }, dur: 600, fx: { mprP: .25 }, txt: '+25% de regeneração de energia', simple: 1 },
  infusao_lunar: { name: 'Infusão Lunar', icon: 'infusao', slot: 'drink', ing: { flor_lunar: 1, mel: 1 }, dur: 600, fx: { crit: .08 }, txt: '+8% de crítico' },
  moqueca_brejo: { name: 'Moqueca do Brejo', icon: 'sopa_pantano', slot: 'food', ing: { bagre: 1, pimenta: 1, junco: 1 }, dur: 600, fx: { resP: .12, immPoison: 1 }, txt: '+12% de RES e imunidade a veneno' },
  peixe_cego_brasa: { name: 'Peixe-cego na Brasa', icon: 'peixe_assado', slot: 'food', ing: { peixe_cego: 1, sal: 1, raiz: 1 }, dur: 600, fx: { crit: .06, defP: .1 }, txt: '+6% de crítico e +10% de DEF' },
  hidromel: { name: 'Hidromel', icon: 'infusao', slot: 'drink', ing: { cera: 1, mel: 1 }, dur: 600, fx: { mprP: .2, regen: .001 }, txt: '+20% de regeneração de energia e regeneração de vida leve' },
  tonico_seiva: { name: 'Tônico de Seiva', icon: 'cha', slot: 'drink', ing: { seiva: 2, erva_doce: 1 }, dur: 600, fx: { hpP: .1, regen: .0015 }, txt: '+10% de vida máxima e regeneração' },
  gororoba: { name: 'Gororoba', icon: 'gororoba', slot: 'food', ing: {}, dur: 120, fx: { regen: .0005 }, txt: 'Regeneração mínima. Pelo menos enche a barriga.' }
};
Object.entries(DISHES).forEach(([k, d]) => itm(k, d.name, d.icon, 'dish', 10 + Object.values(d.ing).reduce((a, b) => a + b, 0) * 6, { dish: k }));

/* ---------- equipamentos ---------- */
const SLOTS = [['arma', 'Arma'], ['cabeca', 'Cabeça'], ['corpo', 'Corpo'], ['pes', 'Pés'], ['anel', 'Anel'], ['amuleto', 'Amuleto']];
const GEAR = {};
const TIERLV = [1, 3, 8, 14, 20, 25];
const WNAMES = {
  esp: ['Espada Velha', 'Espada de Cobre', 'Espada de Ferro', 'Espada de Prata', 'Montante Rúnico', 'Lâmina do Lich'],
  mag: ['Cajado de Aprendiz', 'Cajado de Cobre', 'Cajado Druídico', 'Cajado de Cristal', 'Cajado Sombrio', 'Cetro do Lich'],
  arq: ['Arco Simples', 'Arco de Freixo', 'Arco de Caça', 'Arco de Escamas', 'Arco Sombrio', 'Arco do Lich']
};
/* ícones 24x24 do pacote completo, um por tier, com a cor do material (ajuste 10/12/2026, item 6) */
const WICON = {
  esp: ['eq:WSword', 'eq:WSword2_cobre', 'eq:WSword2', 'eq:WRapier_prata', 'eq:WBigSword_runico', 'eq:MagicSword_sombrio'],
  mag: ['eq:WStick', 'eq:WMagicWand_cobre', 'eq:WStick_verde', 'eq:WMagicWand_cristal', 'eq:WMagicWand_sombrio', 'eq:WMagicWand_ouro'],
  arq: ['eq:WBow', 'eq:WBow2', 'eq:WBow_ferro', 'eq:WBow2_verde', 'eq:WBow2_sombrio', 'eq:WBow2_runico']
};
const WCOST = {
  esp: [null, { lingote_cobre: 3, tabua: 1 }, { lingote_ferro: 4, tabua_carvalho: 1, couro: 1 }, { lingote_prata: 4, tabua_carvalho: 2, presa: 3 }, { lingote_runico: 4, tabua_escura: 2, nucleo: 3 }, { lingote_runico: 6, essencia_antiga: 2, filacterio: 1 }],
  mag: [null, { tabua: 2, lingote_cobre: 1, gel: 4 }, { tabua_carvalho: 2, esporo: 5, lingote_cobre: 1 }, { tabua_carvalho: 2, cristal_lodo: 4, lingote_prata: 1 }, { tabua_escura: 2, essencia_sombria: 3, cristal: 3 }, { tabua_antiga: 3, essencia_antiga: 2, filacterio: 1 }],
  arq: [null, { tabua: 2, couro: 1, algodao: 3 }, { tabua_carvalho: 2, couro_lobo: 1, teia: 3 }, { tabua_carvalho: 3, couro_escama: 2, lingote_ferro: 1 }, { tabua_escura: 3, couro_escama: 2, lingote_prata: 2 }, { tabua_antiga: 3, essencia_antiga: 2, filacterio: 1 }]
};
const WGOLD = [0, 15, 60, 150, 320, 600];
const WATK = [4, 9, 18, 30, 46, 66];
for (const c of ['esp', 'mag', 'arq']) {
  for (let t = 0; t < 6; t++) {
    const st = c === 'mag' ? { atkm: WATK[t], mp: [5, 12, 25, 45, 70, 100][t] } : c === 'esp' ? { atk: WATK[t], hp: [0, 10, 25, 45, 80, 120][t] } : { atk: Math.round(WATK[t] * .95), crit: [0, .02, .03, .04, .05, .07][t] };
    GEAR[`w${t}_${c}`] = { name: WNAMES[c][t], icon: WICON[c][t], slot: 'arma', cls: c, tier: t, lvl: TIERLV[t], st, cost: WCOST[c][t], gold: WGOLD[t], station: c === 'esp' ? 'forja' : 'bancada', mat: Object.keys(WCOST[c][t] || { madeira: 1 })[0] };
  }
}
const ARMOR = {
  placas: { cls: 'esp', st: (t, w) => ({ def: [0, 6, 12, 20, 30, 42][t] * w, hp: [0, 20, 45, 80, 130, 200][t] * w, res: [0, 2, 4, 7, 10, 14][t] * w }),
    mats: [null, 'lingote_cobre', 'lingote_ferro', 'lingote_prata', 'lingote_runico', 'coracao_golem'], names: ['', 'de Cobre', 'de Ferro', 'de Prata', 'Rúnico', 'Lendário'], icon: ['', 'cobre', 'ferro', 'prata', 'runico', 'lendario'],
    pieces: { cabeca: ['Elmo', 'elmo_', .3], corpo: ['Peitoral', 'peito_', .5], pes: ['Grevas', 'botas_', .2] }, station: 'forja', extra: 'couro' },
  couro: { cls: 'arq', st: (t, w) => ({ def: [0, 4, 8, 13, 19, 27][t] * w, res: [0, 3, 6, 10, 15, 21][t] * w, hp: [0, 12, 28, 50, 80, 120][t] * w, crit: [0, .02, .03, .04, .05, .06][t] * w * 1.5, spd: w === .2 ? [0, .04, .05, .06, .07, .08][t] : 0 }),
    mats: [null, 'couro', 'couro_lobo', 'couro_escama', 'couro_sombra', 'glandula'], names: ['', 'de Couro', 'de Lobo', 'de Escamas', 'Sombrio', 'Lendário'], icon: ['', 'couro', 'lobo', 'escama', 'sombra', 'sombra'],
    pieces: { cabeca: ['Capuz', 'capuz_', .3], corpo: ['Gibão', 'peito_', .5], pes: ['Botas', 'botas_', .2] }, station: 'bancada', extra: 'tecido_algodao' },
  tecido: { cls: 'mag', st: (t, w) => ({ res: [0, 6, 12, 20, 30, 42][t] * w, def: [0, 2, 4, 6, 9, 13][t] * w, atkm: [0, 3, 6, 10, 15, 22][t] * w * 2, mp: [0, 15, 30, 50, 80, 120][t] * w }),
    mats: [null, 'tecido_algodao', 'tecido_linho', 'tecido_seda', 'tecido_sombrio', 'olho_mae'], names: ['', 'de Algodão', 'de Linho', 'de Seda', 'Sombrio', 'Lendário'], icon: ['', 'algodao', 'linho', 'seda', 'sombrio', 'sombrio'],
    pieces: { cabeca: ['Chapéu', 'chapeu_', .3], corpo: ['Túnica', 'tunica_', .5], pes: ['Sapatos', 'botas_', .2] }, station: 'bancada', extra: 'linho' }
};
/* ícone por família, peça e tier: cada tier com desenho ou cor própria */
const ARMOR_ICON = {
  placas: { cabeca: ['', 'HelmetKnightCopper', 'HelmetKnightIron', 'HelmetSolidIron', 'HelmetHornDark', 'HelmetHornGold'], corpo: ['', 'ArmorCopper', 'ArmorIron', 'ArmorSamuraiIron', 'ArmorDark', 'ArmorGold'], pes: ['', 'ShoesCopper', 'ShoesIron', 'BootsIron', 'ShoesBlack', 'ShoesGold'] },
  couro: { cabeca: ['', 'HoodLeather', 'HoodShinobiBrown', 'HoodShinobiGreen', 'HoodShinobiDark', 'HoodNinjaYellow'], corpo: ['', 'ArmorNinja', 'ArmorNinjaCopper', 'ArmorNinjaIron', 'ArmorNinjaDark', 'ArmorNinjaGold'], pes: ['', 'BootsLeather', 'ShoesNinjaLeather', 'ShoesNinjaGreen', 'ShoesNinja', 'BootsWinged'] },
  tecido: { cabeca: ['', 'HatBrown', 'HatWitch', 'HatWitchBlue', 'HatDark', 'HatWitchRed'], corpo: ['', 'KimonoWhite', 'KimonoYellow', 'KimonoBlue', 'KimonoDark', 'KimonoPurple'], pes: ['', 'GetaWood', 'GetaWoodClear', 'ShoesNinjaBlue', 'GetaDark', 'GetaWood_ouro'] }
};
for (const [ak, A] of Object.entries(ARMOR)) {
  for (let t = 1; t <= 5; t++) {
    for (const [slot, [pn, ipre, w]] of Object.entries(A.pieces)) {
      const st = {}; for (const [k, v] of Object.entries(A.st(t, w))) if (v) st[k] = k === 'crit' || k === 'spd' ? +v.toFixed(3) : Math.round(v);
      const main = A.mats[t], n = slot === 'corpo' ? 5 : slot === 'cabeca' ? 3 : 2;
      const cost = t === 5 ? { [main]: 1, lingote_runico: n, essencia_antiga: 1 } : { [main]: n };
      if (t < 5 && slot !== 'cabeca') cost[A.extra] = slot === 'corpo' ? 2 : 1;
      const icon = 'eq:' + ARMOR_ICON[ak][slot][t];
      GEAR[`${ak}_${slot}_${t}`] = { name: `${pn} ${A.names[t]}`, icon, slot, cls: A.cls, tier: t, lvl: TIERLV[t], st, cost, gold: Math.round(WGOLD[t] * w * 1.4), station: A.station, mat: main };
    }
  }
}
[
  ['anel_gosma', 'Anel do Aprendiz', 'eq:RingPearlCopper', 'anel', 1, { hp: 15, mpr: .3 }, { gel: 6, lingote_cobre: 1 }, 15],
  ['amu_javali', 'Amuleto do Javali', 'eq:PendantJewelCopper', 'amuleto', 4, { atk: 4, crit: .02 }, { presa: 4, lingote_cobre: 1 }, 30],
  ['anel_esporo', 'Anel de Esporo', 'eq:RingSpikeBramble', 'anel', 8, { atkm: 6, mp: 20 }, { esporo: 5, lingote_ferro: 1 }, 60],
  ['amu_lupino', 'Amuleto da Alcateia', 'eq:PendantJewelIron', 'amuleto', 10, { atk: 8, crit: .03, spd: .03 }, { presa: 5, lingote_ferro: 2 }, 90],
  ['anel_cristal', 'Anel de Cristal', 'eq:RingSpikeIron_cristal', 'anel', 14, { res: 10, atkm: 10 }, { cristal: 3, lingote_prata: 2 }, 150],
  ['amu_brejo', 'Amuleto do Brejo', 'eq:PendantWater', 'amuleto', 18, { hp: 60, res: 8, def: 6 }, { olho_bruxa: 2, lingote_prata: 2 }, 220],
  ['anel_runico', 'Anel Rúnico', 'eq:RingJewelPurple', 'anel', 22, { atk: 12, atkm: 12 }, { lingote_runico: 2, essencia_sombria: 2 }, 320],
  ['amu_antigo', 'Amuleto Antigo', 'eq:PendantJewelGold', 'amuleto', 25, { atk: 10, atkm: 10, hp: 80, crit: .04 }, { essencia_antiga: 2, filacterio: 1, lingote_runico: 2 }, 500],
  ['anel_ouro', 'Anel do Sol', 'eq:RingJewelGold', 'anel', 26, { atk: 14, atkm: 14, crit: .03 }, { lingote_ouro: 3, essencia_antiga: 1 }, 420],
  ['amu_obsidiana', 'Amuleto de Obsidiana', 'eq:PendantJewelDark', 'amuleto', 28, { hp: 120, def: 10, res: 10 }, { obsidiana: 4, lingote_ouro: 2, brasa_ardente: 3 }, 520]
].forEach(([k, name, icon, slot, lvl, st, cost, gold]) => { GEAR[k] = { name, icon, slot, tier: Math.min(5, Math.ceil(lvl / 5)), lvl, st, cost, gold, station: 'forja', mat: Object.keys(cost)[0] }; });

/* ---------- ferramentas ---------- */
const TOOLS = {
  machado: { name: 'Machado', icon: 'i_Axe', prof: 'lenhador', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  picareta: { name: 'Picareta', icon: 'i_Pickaxe', prof: 'mineracao', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  foice: { name: 'Foice', icon: 'i_Sickle', prof: 'coleta', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  vara: { name: 'Vara de Pesca', icon: 'vara', prof: 'pesca', tiers: ['Simples', 'Reforçada', 'de Prata'] }
};
const TOOL_COST = { 2: { lingote_ferro: 3, tabua: 2 }, 3: { lingote_prata: 3, tabua_carvalho: 2 } };
/* Esfolar no corpo (ajuste 6/12/2026, item 8): couro principal e o extra do nível 10 */
const HIDE = { rato: ['couro_cru'], javali: ['couro_cru', 'presa'], toupeira: ['couro_cru'], lobo: ['pele_lobo', 'presa'], lobo_alfa: ['pele_lobo', 'presa'], croc: ['escama'] };
const PROFS = { lenhador: 'Lenhador', mineracao: 'Mineração', coleta: 'Coleta', pesca: 'Pesca', esfolar: 'Esfolar', forja: 'Ferreiro', culinaria: 'Culinária' };
/* marcos das profissões (níveis 5, 10, 15 e 20) — ajuste 6/12/2026, item 5 */
const PROF_MS = {
  lenhador: { 5: '+25% de chance de achado raro', 10: 'cada árvore aguenta +1 corte', 15: '10% de chance de cortar sem gastar a árvore', 20: '+1 madeira em toda coleta' },
  mineracao: { 5: '+25% de chance de achado raro', 10: '+50% de chance de achar gemas', 15: 'cada rocha aguenta +1 golpe', 20: '+1 minério em toda coleta' },
  coleta: { 5: '+25% de chance de achado raro', 10: 'a horta cresce 20% mais rápido', 15: 'as plantas renascem 25% mais rápido', 20: '+1 item em toda colheita' },
  pesca: { 5: 'pesca 15% mais rápida', 10: 'cada cardume aguenta +1 peixe', 15: 'chance de tesouro dobrada', 20: '+1 peixe em toda pesca' },
  esfolar: { 10: 'pode tirar também a presa (javali e lobos)', 20: 'o material extra vem em dobro' },
  forja: {}, culinaria: {}
};
const profMs = (k, l) => (P.prof[k] ? P.prof[k].l : 1) >= l; // marco atingido?

/* ---------- estações e receitas ---------- */
const STATIONS = {
  forja: { name: 'Forja', desc: 'Espadas, armaduras de placas, acessórios, ferramentas e reforço de equipamentos.' },
  bancada: { name: 'Bancada do Artesão', desc: 'Arcos, cajados, armaduras de couro e de tecido, varas de pesca e kits de fogueira.' },
  serraria: { name: 'Serraria', desc: 'Transforma madeira em tábuas.' },
  fornalha: { name: 'Fornalha', desc: 'Funde minérios em lingotes.' },
  tear: { name: 'Tear', desc: 'Tece fibras em tecidos.' },
  curtume: { name: 'Curtume', desc: 'Curte peles e escamas em couro.' },
  alquimia: { name: 'Mesa de Alquimia', desc: 'Poções e antídotos.' },
  cozinha: { name: 'Cozinha', desc: 'Pratos e bebidas que dão bônus. Experimente combinações na panela.' },
  joalheria: { name: 'Joalheria', desc: 'Encaixa, retira e funde gemas.' }
};
const RECIPES = {};
function rec(id, station, out, cost, o) { RECIPES[id] = Object.assign({ id, station, out, qty: 1, cost, gold: 0, lvl: 1 }, o || {}); }
rec('tabua', 'serraria', 'tabua', { madeira: 2 }); rec('tabua_carvalho', 'serraria', 'tabua_carvalho', { carvalho: 2 }, { lvl: 5 });
rec('tabua_escura', 'serraria', 'tabua_escura', { madeira_escura: 2 }, { lvl: 12 }); rec('tabua_antiga', 'serraria', 'tabua_antiga', { madeira_antiga: 2 }, { lvl: 18 });
rec('lingote_cobre', 'fornalha', 'lingote_cobre', { cobre: 2 }); rec('lingote_ferro', 'fornalha', 'lingote_ferro', { ferro: 2, pedra: 1 }, { lvl: 6 });
rec('lingote_prata', 'fornalha', 'lingote_prata', { prata: 2 }, { lvl: 10 }); rec('lingote_runico', 'fornalha', 'lingote_runico', { runico: 2, cristal: 1 }, { lvl: 18 });
rec('lingote_ouro', 'fornalha', 'lingote_ouro', { ouro: 2 }, { lvl: 24 });
rec('tecido_algodao', 'tear', 'tecido_algodao', { algodao: 3 }); rec('tecido_linho', 'tear', 'tecido_linho', { linho: 3 }, { lvl: 5 });
rec('tecido_seda', 'tear', 'tecido_seda', { teia: 4 }, { lvl: 9 }); rec('tecido_sombrio', 'tear', 'tecido_sombrio', { essencia_sombria: 2, tecido_seda: 1 }, { lvl: 16 });
rec('couro', 'curtume', 'couro', { couro_cru: 2 }); rec('couro_lobo', 'curtume', 'couro_lobo', { pele_lobo: 2 }, { lvl: 5 });
rec('couro_escama', 'curtume', 'couro_escama', { escama: 2 }, { lvl: 12 }); rec('couro_sombra', 'curtume', 'couro_sombra', { couro_escama: 1, essencia_sombria: 1 }, { lvl: 18 });
rec('pocao_vida', 'alquimia', 'pocao_vida', { gel: 2, erva_doce: 1 }); rec('pocao_energia', 'alquimia', 'pocao_energia', { gel: 2, fruta: 1 });
rec('antidoto', 'alquimia', 'antidoto', { raiz: 1, gel: 1 }, { lvl: 6 }); rec('pocao_maior', 'alquimia', 'pocao_maior', { cristal_lodo: 1, erva_doce: 2, flor_lunar: 1 }, { lvl: 14 });
rec('kit_fogueira', 'bancada', 'kit_fogueira', { madeira: 3, pedra: 1 });
/* receitas alternativas que dão uso a restos de monstro (antes não serviam para nada) */
rec('antidoto_ferrao', 'alquimia', 'antidoto', { ferrao: 2, erva_doce: 1 }, { lvl: 6 }); rec('energia_asa', 'alquimia', 'pocao_energia', { asa: 2, fruta: 1 });
rec('energia_cristal', 'alquimia', 'pocao_energia', { cristal_mana: 1, gel: 1 }, { qty: 3 }); rec('maior_coroa', 'alquimia', 'pocao_maior', { coroa_gosma: 1, gel: 2 }, { qty: 3 });
rec('maior_brasa', 'alquimia', 'pocao_maior', { brasa_ardente: 1, flor_lunar: 1, mel: 1 }, { lvl: 24, qty: 2 });
for (const [k, g] of Object.entries(GEAR)) if (g.cost) rec(k, g.station, k, g.cost, { gold: g.gold, lvl: g.lvl, gear: 1 });
for (const [tk, T] of Object.entries(TOOLS)) for (const t of [2, 3]) rec(`${tk}_${t}`, tk === 'vara' ? 'bancada' : 'forja', `${tk}_${t}`, tk === 'vara' ? (t === 2 ? { tabua_carvalho: 2, teia: 3 } : { tabua_antiga: 2, lingote_prata: 1 }) : TOOL_COST[t], { gold: t * 40, lvl: t === 2 ? 6 : 12, tool: tk, tier: t });

/* ---------- monstros ---------- */
const MOBS = {
  gosma: { name: 'Gosma', spr: 'D:108', hp: 30, atk: 6, def: 1, res: 2, spd: 30, rng: 12, aggro: 70, cd: 1.4, wind: .45, xp: .8, gold: 1, ai: 'hopper', weak: ['fogo'], drops: [['gel', .85, 1, 2], ['cristal_mana', .01, 1, 1]], tip: 'Pula em direção ao alvo. Fraca contra fogo.' },
  gosma_grande: { name: 'Gosma Grande', spr: 'gosma_grande', scale: 1.4, hp: 70, atk: 9, def: 2, res: 3, spd: 26, rng: 14, aggro: 70, cd: 1.6, wind: .5, xp: 1.6, gold: 1.5, ai: 'hopper', split: 3, weak: ['fogo'], drops: [['gel', .9, 2, 3]], tip: 'Divide-se em gosmas menores ao morrer.' },
  rato: { name: 'Rato-do-campo', spr: 'D:123', hp: 22, atk: 5, def: 1, res: 1, spd: 50, rng: 12, aggro: 80, cd: 1.1, wind: .3, xp: .7, gold: .8, ai: 'melee', beast: 1, drops: [['couro_cru', .35, 1, 1]], tip: 'Rápido e fraco. Morde e recua.' },
  javali: { name: 'Javali', spr: 'javali', hp: 45, atk: 9, def: 3, res: 1, spd: 38, rng: 14, aggro: 90, cd: 1.6, wind: .5, xp: 1.3, gold: 1.2, ai: 'charge', beast: 1, enrage: 1, drops: [['couro_cru', .7, 1, 2], ['presa', .5, 1, 1], ['carne_javali', .6, 1, 2]], tip: 'Investida em linha. Se bater numa árvore ou pedra, fica atordoado.' },
  vespa: { name: 'Vespa-do-campo', spr: 'vespa', hp: 18, atk: 5, def: 1, res: 1, spd: 68, fly: 1, rng: 12, aggro: 100, cd: 1.3, wind: .3, xp: .8, gold: .8, ai: 'swarm', poison: 1, drops: [['ferrao', .6, 1, 1], ['mel', .08, 1, 1]], tip: 'Ferroadas acumulam veneno. Destrua o ninho primeiro.' },
  ninho: { name: 'Ninho de Vespas', spr: 'ninho', hp: 90, atk: 0, def: 4, res: 4, spd: 0, rng: 0, aggro: 0, cd: 6, wind: 0, xp: 2, gold: 2, ai: 'nest', static: 1, drops: [['cera', .9, 1, 2], ['mel', .7, 1, 2]], tip: 'Gera vespas sem parar enquanto existir.' },
  lobo: { name: 'Lobo Cinzento', spr: 'lobo', hp: 40, atk: 9, def: 3, res: 2, spd: 58, rng: 14, aggro: 110, cd: 1.2, wind: .35, xp: 1.2, gold: 1, ai: 'pack', beast: 1, enrage: 1, drops: [['pele_lobo', .7, 1, 2], ['presa', .45, 1, 1], ['carne_lobo', .6, 1, 1]], tip: 'Caça em matilha. O Alfa uiva para fortalecer os outros.' },
  lobo_alfa: { name: 'Lobo Alfa', spr: 'lobo_alfa', scale: 1.25, hp: 80, atk: 12, def: 4, res: 3, spd: 60, rng: 16, aggro: 120, cd: 1.3, wind: .4, xp: 2.2, gold: 2, ai: 'pack', alpha: 1, beast: 1, enrage: 1, drops: [['pele_lobo', .9, 2, 3], ['presa', .7, 1, 2], ['carne_lobo', .8, 1, 2]], tip: 'Uiva para fortalecer a matilha. Interrompa o uivo com golpes.' },
  cogumelo: { name: 'Cogumelo Esporento', spr: 'cogumelo', hp: 38, atk: 8, dmg: 'mag', def: 2, res: 4, spd: 22, rng: 90, aggro: 120, cd: 2.4, wind: .6, xp: 1.2, gold: 1, ai: 'spore', ranged: 1, weak: ['fogo'], drops: [['esporo', .8, 1, 2], ['cogumelo', .5, 1, 2]], tip: 'Esporos deixam uma nuvem de lentidão. Explode ao morrer.' },
  aranha: { name: 'Aranha do Bosque', spr: 'D:122', hp: 36, atk: 8, def: 2, res: 2, spd: 48, rng: 12, aggro: 110, cd: 1.4, wind: .4, xp: 1.2, gold: 1, ai: 'spider', poison: 1, beast: 1, drops: [['teia', .8, 1, 2]], tip: 'Lança teia que prende. Esquive para escapar.' },
  toco: { name: 'Bambu Vivo', spr: 'toco', hp: 70, atk: 11, def: 6, res: 2, spd: 24, rng: 16, aggro: 24, cd: 2, wind: .8, xp: 1.6, gold: 1.4, ai: 'ambush', weak: ['fogo'], drops: [['seiva', .8, 1, 1], ['carvalho', .6, 1, 2]], tip: 'Disfarça-se de bambu no Bosque. Desconfie de um bambu solto no meio da mata.' },
  duende: { name: 'Guaxinim Ladrão', spr: 'duende', hp: 30, atk: 5, def: 2, res: 2, spd: 66, rng: 12, aggro: 120, cd: 1, wind: .25, xp: 1.5, gold: 3, ai: 'thief', drops: [['cristal_mana', .05, 1, 1]], tip: 'Rouba ouro e foge. Derrote-o para recuperar.' },
  morcego: { name: 'Morcego', spr: 'D:120', hp: 22, atk: 7, def: 1, res: 1, spd: 78, fly: 1, rng: 10, aggro: 110, cd: 1.1, wind: .25, xp: .9, gold: .8, ai: 'bat', beast: 1, drops: [['asa', .7, 1, 1]], tip: 'Voa em rasantes rápidos.' },
  golem: { name: 'Golem de Pedra', spr: 'golem', scale: 1.2, hp: 90, atk: 14, def: 14, res: 2, spd: 22, rng: 18, aggro: 90, cd: 2.2, wind: .9, xp: 1.8, gold: 1.6, ai: 'posture', posture: 60, enrage: 1, drops: [['nucleo', .45, 1, 1], ['pedra', .8, 2, 3], ['ferro', .4, 1, 2]], tip: 'Postura: quase imune a dano físico até a guarda quebrar. Magia funciona bem.' },
  lodo: { name: 'Lodo de Cristal', spr: 'gosma_cristal', hp: 45, atk: 9, dmg: 'mag', def: 4, res: 14, spd: 28, rng: 12, aggro: 80, cd: 1.5, wind: .45, xp: 1.4, gold: 1.2, ai: 'reflect', weak: ['raio'], drops: [['cristal_lodo', .7, 1, 1], ['cristal', .2, 1, 1]], tip: 'Quando brilha, reflete projéteis mágicos. Ataque de perto ou espere.' },
  toupeira: { name: 'Toupeira-broca', spr: 'D:124', hp: 40, atk: 10, def: 5, res: 2, spd: 40, rng: 14, aggro: 110, cd: 1.6, wind: .4, xp: 1.4, gold: 1.2, ai: 'burrow', beast: 1, drops: [['couro_cru', .5, 1, 1], ['ferro', .3, 1, 1]], tip: 'Cava e emerge embaixo de você. Saia do círculo de terra.' },
  sapo: { name: 'Sapo-língua', spr: 'sapo', hp: 45, atk: 10, def: 3, res: 3, spd: 32, rng: 14, aggro: 110, cd: 2.2, wind: .6, xp: 1.4, gold: 1.2, ai: 'pull', beast: 1, drops: [['perna_sapo', .7, 1, 2]], tip: 'Puxa você com a língua para o meio do grupo.' },
  bruxa: { name: 'Bruxa do Brejo', spr: 'bruxa', hp: 50, atk: 10, dmg: 'mag', def: 2, res: 8, spd: 36, rng: 100, aggro: 130, cd: 2.4, wind: .6, xp: 1.8, gold: 1.8, ai: 'healer', ranged: 1, drops: [['olho_bruxa', .5, 1, 1], ['essencia_sombria', .1, 1, 1]], tip: 'Cura os aliados. Interrompa ou derrote primeiro.' },
  croc: { name: 'Crocodilo', spr: 'croc', scale: 1.15, hp: 70, atk: 13, def: 7, res: 2, spd: 34, rng: 16, aggro: 100, cd: 1.8, wind: .5, xp: 1.6, gold: 1.4, ai: 'submerge', beast: 1, drops: [['escama', .7, 1, 2]], tip: 'Submerge (fica invulnerável) e dá o bote.' },
  wisp: { name: 'Fogo-fátuo', spr: 'wisp', hp: 30, atk: 10, dmg: 'mag', def: 2, res: 10, spd: 50, fly: 1, rng: 100, aggro: 130, cd: 2, wind: .5, xp: 1.4, gold: 1.2, ai: 'wisp', ranged: 1, physRes: .5, weak: ['gelo'], night: 1, drops: [['essencia_sombria', .6, 1, 1]], tip: 'Teleporta e dispara magia. Etéreo: dano físico pela metade. Mais forte à noite.' },
  esq_escudo: { name: 'Esqueleto Escudeiro', spr: 'esq_escudo', hp: 60, atk: 12, def: 10, res: 4, spd: 32, rng: 14, aggro: 110, cd: 1.6, wind: .5, xp: 1.6, gold: 1.4, ai: 'shield', drops: [['po_osso', .7, 1, 2], ['ferro', .3, 1, 1]], tip: 'Bloqueia ataques de frente. Ataque pelas costas ou quebre a guarda.' },
  esq_arco: { name: 'Esqueleto Arqueiro', spr: 'esq_arco', hp: 40, atk: 11, def: 4, res: 3, spd: 38, rng: 120, aggro: 140, cd: 2, wind: .5, xp: 1.4, gold: 1.2, ai: 'archer', ranged: 1, drops: [['po_osso', .7, 1, 1], ['madeira_antiga', .3, 1, 1]], tip: 'Mantém distância e mira antes de atirar.' },
  espectro: { name: 'Espectro', spr: 'espectro', hp: 45, atk: 11, dmg: 'mag', def: 2, res: 8, spd: 44, fly: 1, rng: 14, aggro: 120, cd: 1.5, wind: .4, xp: 1.6, gold: 1.4, ai: 'phase', drops: [['essencia_sombria', .7, 1, 2]], tip: 'Fica intangível de tempos em tempos: só dano mágico o atinge.' },
  necro: { name: 'Necromante', spr: 'D:111', hp: 55, atk: 12, dmg: 'mag', def: 3, res: 10, spd: 32, rng: 110, aggro: 140, cd: 2.6, wind: .6, xp: 2, gold: 2, ai: 'necro', ranged: 1, drops: [['essencia_sombria', .5, 1, 1], ['po_osso', .5, 1, 2]], tip: 'Revive esqueletos caídos. Prioridade máxima.' },
  ciclope: { name: 'Ciclope Errante', spr: 'D:109', scale: 1.6, hp: 200, atk: 16, def: 8, res: 4, spd: 34, rng: 18, aggro: 120, cd: 1.8, wind: .7, xp: 8, gold: 10, ai: 'charge', rare: 1, enrage: 1, drops: [['cristal_mana', 1, 1, 2], ['essencia_antiga', .15, 1, 1], ['nucleo', .6, 1, 2]], tip: 'Raro. Investidas poderosas.' },
  demonio: { name: 'Demônio Rubro', spr: 'D:110', scale: 1.5, hp: 260, atk: 20, dmg: 'mag', def: 8, res: 12, spd: 40, rng: 16, aggro: 120, cd: 1.6, wind: .6, xp: 10, gold: 14, ai: 'melee', burnHit: 1, rare: 1, enrage: 1, drops: [['essencia_sombria', 1, 2, 3], ['essencia_antiga', .3, 1, 1]], tip: 'Raro. Golpes que queimam.' },
  /* Deserto Rubro, Cratera Vulcânica e a cobra da Campina (ajuste 10/12/2026, itens 8 a 11) */
  cobra: { name: 'Cobra-cuspideira', spr: 'D:123', hp: 26, atk: 6, def: 1, res: 1, spd: 34, rng: 100, aggro: 110, cd: 2.4, wind: .55, xp: .9, gold: .8, ai: 'fan', fan: 1, fanFx: { fx: 'p_energy', tint: 0x9be15d, scale: .55, col: 0x9be15d }, ranged: 1, poison: 1, beast: 1, drops: [['couro_cru', .35, 1, 1]], tip: 'Cospe veneno de longe. De perto ela é frágil.' },
  serpente: { name: 'Serpente das Dunas', spr: 'D:123', hp: 50, atk: 12, def: 5, res: 4, spd: 42, rng: 14, aggro: 120, cd: 1.5, wind: .4, xp: 1.5, gold: 1.2, ai: 'burrow', emergeT: .8, digCol: 0xe8c890, poison: 1, beast: 1, drops: [['escama', .6, 1, 1], ['ouro', .12, 1, 1]], tip: 'Nada sob a areia e surge embaixo de você com uma mordida venenosa. Saia do círculo.' },
  cuspidor: { name: 'Cuspidor de Areia', spr: 'D:123', hp: 42, atk: 11, def: 3, res: 3, spd: 34, rng: 110, aggro: 130, cd: 2.4, wind: .6, xp: 1.4, gold: 1.2, ai: 'fan', fan: 3, fanFx: { fx: 'p_energy', tint: 0xf0c890, scale: .6, col: 0xe8b060 }, ranged: 1, beast: 1, drops: [['escama', .5, 1, 1], ['cristal', .12, 1, 1]], tip: 'Mantém distância e cospe 3 bolas de areia em leque. Ande para o lado.' },
  caveira: { name: 'Caveira Errante', spr: 'D:121', hp: 28, atk: 16, dmg: 'mag', def: 2, res: 6, spd: 56, fly: 1, rng: 12, aggro: 130, cd: .6, wind: .3, xp: 1.3, gold: 1, ai: 'kamikaze', drops: [['po_osso', .7, 1, 1], ['essencia_sombria', .12, 1, 1]], tip: 'Voa até você, acende e explode. Derrube antes ou saia do círculo.' },
  rex: { name: 'Rex Cinzento', spr: 'D:109', scale: 1.2, hp: 75, atk: 15, def: 7, res: 3, spd: 36, rng: 16, aggro: 110, cd: 1.8, wind: .55, xp: 1.8, gold: 1.5, ai: 'charge', beast: 1, enrage: 1, drops: [['presa', .55, 1, 2], ['escama', .4, 1, 1]], tip: 'Investidas em linha. Faça-o bater numa palmeira ou rocha.' },
  morcego_ouro: { name: 'Morcego Dourado', spr: 'D:120', hp: 30, atk: 11, def: 2, res: 2, spd: 80, fly: 1, rng: 10, aggro: 120, cd: 1.1, wind: .25, xp: 1.1, gold: 1, ai: 'bat', beast: 1, drops: [['asa', .6, 1, 1], ['ouro', .15, 1, 1]], tip: 'Rasantes rápidos. Às vezes carrega pepitas de ouro.' },
  toupeira_areia: { name: 'Toupeira de Areia', spr: 'D:124', hp: 55, atk: 13, def: 6, res: 3, spd: 42, rng: 14, aggro: 110, cd: 1.6, wind: .4, xp: 1.5, gold: 1.2, ai: 'burrow', digCol: 0xe8c890, beast: 1, drops: [['ouro', .35, 1, 1], ['runico', .15, 1, 1]], tip: 'Cava e emerge embaixo de você. Costuma trazer ouro.' },
  chama: { name: 'Chama Viva', spr: 'D:110', hp: 40, atk: 13, dmg: 'mag', def: 3, res: 8, spd: 44, rng: 14, aggro: 120, cd: 1.4, wind: .4, xp: 1.4, gold: 1.2, ai: 'flame', burnHit: 1, weak: ['gelo'], drops: [['brasa_ardente', .6, 1, 1]], tip: 'Queima ao tocar e deixa rastro de fogo. Gelo funciona muito bem.' },
  lagarto_magma: { name: 'Lagarto de Magma', spr: 'D:123', hp: 70, atk: 14, dmg: 'mag', def: 6, res: 6, spd: 34, rng: 16, aggro: 110, cd: 3.2, wind: .6, xp: 1.8, gold: 1.5, ai: 'breath', beast: 1, drops: [['brasa_ardente', .5, 1, 1], ['escama', .4, 1, 1]], tip: 'Para e sopra fogo em cone por 1,5 s, e o chão fica queimando. Saia da frente dele.' },
  fera_brasa: { name: 'Fera de Brasa', spr: 'D:110', hp: 90, atk: 16, def: 8, res: 5, spd: 38, rng: 16, aggro: 110, cd: 1.8, wind: .55, xp: 2, gold: 1.6, ai: 'charge', burnHit: 1, beast: 1, enrage: 1, drops: [['brasa_ardente', .5, 1, 1], ['nucleo', .25, 1, 1]], tip: 'Investidas que queimam. Faça-a bater nos espinhos de rocha.' },
  larva: { name: 'Larva Ígnea', spr: 'D:123', hp: 45, atk: 12, def: 4, res: 4, spd: 30, rng: 12, aggro: 100, cd: 1.5, wind: .45, xp: 1.4, gold: 1.1, ai: 'melee', split: 2, splitInto: 'larva', burnHit: 1, drops: [['brasa_ardente', .45, 1, 1]], tip: 'Ao morrer se divide em 2 larvas menores, que não se dividem de novo.' },
  dragaozinho: { name: 'Dragãozinho', spr: 'D:110', hp: 55, atk: 13, dmg: 'mag', def: 4, res: 6, spd: 44, fly: 1, rng: 120, aggro: 140, cd: 2.6, wind: .6, xp: 1.8, gold: 1.5, ai: 'fan', fan: 3, fanFx: { fx: 'p_fire', scale: .7, glow: 1, col: 0xff7a3a }, ranged: 1, burnHit: 1, drops: [['brasa_ardente', .5, 1, 1], ['escama', .3, 1, 1]], tip: 'Voa longe e cospe bolas de fogo em leque.' },
  olho_chama: { name: 'Olho Flamejante', spr: 'D:110', hp: 60, atk: 8, dmg: 'mag', def: 3, res: 8, spd: 26, fly: 1, rng: 140, aggro: 140, cd: 2.8, wind: .6, xp: 2, gold: 1.6, ai: 'totem', ranged: 1, drops: [['brasa_ardente', .5, 1, 1], ['cristal_mana', .08, 1, 1]], tip: 'Dá escudo aos monstros por perto (aura laranja). Derrube-o primeiro.' },
  ciclope_areias: { name: 'Ciclope das Areias', spr: 'D:109', scale: 2.6, hp: 19500, /* ×3 (robô: lutas de 19 a 65 s; meta 1,5 a 4 min) */ atk: 38, def: 16, res: 14, spd: 30, rng: 30, aggro: 170, cd: 1.6, wind: .8, xp: 70, gold: 90, ai: 'boss_ciclope', boss: 1, music: 'boss2', drops: [['olho_ciclope', 1, 1, 1], ['ouro', 1, 3, 5], ['essencia_antiga', 1, 1, 2]], tip: 'Chefe do Deserto. Raio do olho que gira, pisão, serpentes e redemoinhos de areia.' },
  senhor_chamas: { name: 'Senhor das Chamas', spr: 'D:110', scale: 2.6, hp: 21000, /* ×3 (robô: lutas de 21 a 40 s) */ atk: 40, dmg: 'mag', def: 50 /* 12 até a decisão P6 (11/12/2026): com o cone de 3 bolas o Guerreiro vencia em menos de 1 min; só o dano físico sente a mudança */, res: 24, spd: 34, rng: 140, aggro: 180, cd: 1.8, wind: .7, xp: 80, gold: 100, ai: 'boss_chamas', boss: 1, music: 'boss2', burnHit: 1, weak: ['gelo'], drops: [['coracao_brasa', 1, 1, 1], ['obsidiana', 1, 3, 5], ['essencia_antiga', 1, 1, 2]], tip: 'Chefe da Cratera. Meteoros, ondas de fogo, lava que cresce e, no fim, se divide em 3 chamas.' },
  rei_gosma: { name: 'Rei Gosma', spr: 'gosma_rei', scale: 3, crown: 1, hp: 900, atk: 12, def: 4, res: 6, spd: 30, rng: 26, aggro: 160, cd: 1.6, wind: .7, xp: 30, gold: 30, ai: 'boss_gosma', boss: 1, weak: ['fogo'], drops: [['coroa_gosma', 1, 1, 1], ['gel', 1, 6, 10], ['cristal_mana', 1, 1, 2]], tip: 'Chefe da Campina. Saltos em área e chuva de gosma. Divide-se a cada fase.' },
  mae_aranha: { name: 'Mãe-Aranha', spr: 'aranha_mae', scale: 2.6, hp: 1800, atk: 18, def: 8, res: 8, spd: 44, rng: 26, aggro: 160, cd: 1.5, wind: .6, xp: 35, gold: 35, ai: 'boss_aranha', boss: 1, weak: ['fogo'], drops: [['glandula', 1, 1, 1], ['teia', 1, 6, 10], ['cristal_mana', 1, 1, 2]], tip: 'Chefe do Bosque. Rajadas de teia, veneno no chão e filhotes.' },
  golem_antigo: { name: 'Golem Ancestral', spr: 'golem_antigo', scale: 2.6, hp: 3200, atk: 26, def: 24, res: 6, spd: 24, rng: 30, aggro: 160, cd: 2, wind: .9, xp: 40, gold: 45, ai: 'boss_golem', boss: 1, posture: 400, drops: [['coracao_golem', 1, 1, 1], ['nucleo', 1, 3, 5], ['cristal', 1, 2, 4]], tip: 'Chefe da Mina. Postura altíssima, desabamentos e ondas de choque.' },
  bruxa_mae: { name: 'Bruxa-Mãe do Brejo', spr: 'bruxa', scale: 2.2, hp: 4200, atk: 30, dmg: 'mag', def: 10, res: 20, spd: 40, rng: 120, aggro: 170, cd: 2, wind: .7, xp: 45, gold: 55, ai: 'boss_bruxa', boss: 1, drops: [['olho_mae', 1, 1, 1], ['essencia_sombria', 1, 3, 5]], tip: 'Chefe do Pântano. Teleporta, chuva venenosa e invoca sapos.' },
  lich: { name: 'Lich das Ruínas', spr: 'lich', scale: 2.3, crown: 1, hp: 6000, atk: 36, dmg: 'mag', def: 14, res: 26, spd: 36, rng: 130, aggro: 180, cd: 1.8, wind: .7, xp: 60, gold: 80, ai: 'boss_lich', boss: 1, drops: [['filacterio', 1, 1, 1], ['essencia_antiga', 1, 2, 3], ['essencia_sombria', 1, 3, 5]], tip: 'Chefe final. Invoca esqueletos e fica invulnerável enquanto seus filactérios existirem.' },
  /* masmorras (ajuste 10/12/2026, itens 12 e 13): chefes só aparecem na sala final da instância */
  tengu_menor: { name: 'Tengu Discípulo', spr: 'D:110', hp: 80, atk: 15, def: 7, res: 6, spd: 46, rng: 16, aggro: 130, cd: 1.6, wind: .45, xp: 1.9, gold: 1.5, ai: 'charge', enrage: 1, drops: [['brasa_ardente', .4, 1, 1], ['obsidiana', .2, 1, 1]], tip: 'Discípulo do Tengu Rubro: investe em linha reta. Faça-o bater na parede.' },
  tengu_clone: { name: 'Ilusão do Tengu', spr: 'D:110', scale: 3, hp: 60, atk: 20, def: 4, res: 4, spd: 40, rng: 130, aggro: 220, cd: 2.4, wind: .6, xp: 0, gold: 0, ai: 'clone', fan: 3, fanFx: { fx: 'p_energy', tint: 0xffb4a0, col: 0xff7a3a }, ranged: 1, drops: [], tip: 'Ilusão do Tengu Rubro: frágil e some sozinha.' },
  guaxinim_rei: { name: 'Guaxinim-Rei', spr: 'duende', scale: 2.6, hp: 6000, atk: 20, def: 10, res: 8, spd: 46, rng: 22, aggro: 220, cd: 1.4, wind: .6, xp: 20, gold: 0, ai: 'boss_guaxinim', boss: 1, dgBoss: 1, music: 'boss', drops: [], tip: 'Chefe da Toca dos Guaxinins. Pula, investe e rouba 1 poção (acerte-o para recuperar). Na fase 2 chama capangas e joga bombas.' },
  samurai_rubro: { name: 'Samurai Rubro', spr: 'D:110', scale: 2.4, hp: 12000, atk: 30, def: 16, res: 12, spd: 40, rng: 24, aggro: 220, cd: 1.6, wind: .6, xp: 55, gold: 0, ai: 'boss_samurai', boss: 1, dgBoss: 1, music: 'boss', drops: [], tip: 'Chefe do Templo Esquecido. Combo de 3 golpes em leque e investida longa; na fase 3 o Samurai Azul entra na luta.' },
  samurai_azul: { name: 'Samurai Azul', spr: 'D:110', scale: 2.4, hp: 4000, atk: 28, def: 14, res: 16, spd: 44, rng: 24, aggro: 220, cd: 1.5, wind: .6, xp: 30, gold: 0, ai: 'boss_samurai', boss: 1, partner: 1, dgBoss: 1, reg: 'dg_templo', drops: [], tip: 'Entra na fase final do Samurai Rubro, com metade da vida que restava a ele.' },
  tengu_rubro: { name: 'Tengu Rubro', spr: 'D:110', scale: 3, hp: 28000, atk: 40, def: 14, res: 16, spd: 42, rng: 140, aggro: 220, cd: 1.8, wind: .7, xp: 80, gold: 0, ai: 'boss_tengu', boss: 1, dgBoss: 1, music: 'boss2', fan: 5, fanFx: { fx: 'p_energy', tint: 0xff9a7a, col: 0xff5a4a }, ranged: 1, drops: [], tip: 'Chefe do Ninho do Tengu. Mergulho em linha e leque de penas; transforma-se, solta tornados e cria ilusões.' }
};
/* evento de mapa (Fase D): foge do herói; cada acerto conta 1 (hits) */
MOBS.guaxinim_dourado = { name: 'Guaxinim Dourado', spr: 'D:123', hp: 5, atk: 1, def: 0, res: 0, spd: 60, rng: 10, aggro: 120, cd: 9, wind: 1, xp: 2, gold: 0, ai: 'ouro_foge', hits: 1, drops: [], tip: 'Aparece nos eventos de mapa. Acerte 5 vezes antes que ele fuja.' };
const AFFIX = {
  rapido: ['Rápido', '#9fe2ff'], blindado: ['Blindado', '#c0cbdc'], vampirico: ['Vampírico', '#ff706d'], explosivo: ['Explosivo', '#feae34'],
  regenerante: ['Regenerante', '#7bd389'], gelido: ['Gélido', '#75e3ff'], venenoso: ['Venenoso', '#9be15d'],
  protetor: ['Protetor', '#ffd98a'], teleportador: ['Teleportador', '#d176d0'], invocador: ['Invocador', '#b9b2ff'], espinhoso: ['Espinhoso', '#c9a26a'] // ajuste 10/12/2026, item 10
};

/* ---------- tipos elementais dos monstros (ajuste 6/12/2026, item 1) ---------- */
const MTYPE = { fera: ['Fera', '#d9b48a'], natureza: ['Natureza', '#7bd389'], pedra: ['Pedra', '#a9a9bb'], agua: ['Água', '#5fb3ff'], fogo: ['Fogo', '#ff8a3a'], sombra: ['Sombra', '#b07ad8'] };
/* multiplicador do elemento do ataque contra o tipo do monstro; o que não está aqui é ×1 (o dano físico é sempre neutro) */
const ELX = { fogo: { natureza: 1.5, fogo: .5, agua: .5 }, gelo: { fogo: 1.5, agua: .5 }, raio: { agua: 1.5, pedra: .5 }, arcano: { sombra: 1.25 } };
const MOB_TYPE = {
  fera: ['rato', 'javali', 'lobo', 'lobo_alfa', 'duende', 'morcego', 'ciclope', 'guaxinim_rei', 'guaxinim_dourado'],
  natureza: ['gosma', 'gosma_grande', 'rei_gosma', 'vespa', 'ninho', 'cogumelo', 'toco', 'aranha', 'mae_aranha', 'bruxa', 'bruxa_mae'],
  pedra: ['golem', 'golem_antigo', 'toupeira', 'toupeira_areia', 'ciclope_areias'], agua: ['lodo', 'sapo', 'croc', 'samurai_azul'],
  fogo: ['wisp', 'demonio', 'chama', 'lagarto_magma', 'fera_brasa', 'larva', 'dragaozinho', 'olho_chama', 'senhor_chamas', 'samurai_rubro', 'tengu_rubro', 'tengu_menor', 'tengu_clone'],
  sombra: ['esq_escudo', 'esq_arco', 'espectro', 'necro', 'lich', 'caveira']
};
for (const [tp, l] of Object.entries(MOB_TYPE)) for (const k of l) MOBS[k].tp = tp;
for (const k in MOBS) if (!MOBS[k].tp) MOBS[k].tp = 'fera';
/* texto "forte contra / fraco contra" de um elemento, para descrições */
const elText = el => { const t = ELX[el]; if (!t) return ''; const f = Object.keys(t).filter(k => t[k] > 1), w = Object.keys(t).filter(k => t[k] < 1); return (f.length ? `forte contra ${f.map(k => MTYPE[k][0]).join(' e ')}` : '') + (f.length && w.length ? '; ' : '') + (w.length ? `fraco contra ${w.map(k => MTYPE[k][0]).join(' e ')}` : ''); };
/* o que um tipo de monstro sofre a mais ou a menos */
const typeText = tp => { const f = [], w = []; for (const [el, t] of Object.entries(ELX)) { if ((t[tp] || 1) > 1) f.push(EL[el][0]); else if ((t[tp] || 1) < 1) w.push(EL[el][0]); } return (f.length ? 'fraco a ' + f.join(', ') : '') + (f.length && w.length ? ' · ' : '') + (w.length ? 'resiste a ' + w.join(', ') : ''); };

/* ---------- regiões ---------- */
const REGIONS = {
  vila: { name: 'Vila de Pedravale', sub: 'Zona segura', lv: [1, 1], w: 52, h: 40, safe: 1, music: 0 },
  campina: { name: 'Campina dos Ventos', sub: 'Nível 1 a 6', lv: [1, 6], w: 84, h: 60, biome: 'campina', boss: 'rei_gosma',
    camps: [['gosma', 4, 1, 3, 5], ['gosma', 3, 2, 4, 3, 'gosma_grande'], ['rato', 3, 1, 3, 3], ['javali', 3, 3, 6, 4], ['vespa', 3, 3, 6, 3, 'ninho'], ['cobra', 2, 3, 6, 3]],
    nodes: { arvore: 40, pedra: 14, cobre: 8, erva_doce: 14, algodao: 12, frutas: 8, cogumelo_n: 6, pesca_lago: 3 } },
  bosque: { name: 'Bosque Sombrio', sub: 'Nível 7 a 12', lv: [7, 12], w: 84, h: 64, biome: 'bosque', boss: 'mae_aranha',
    camps: [['lobo', 3, 7, 10, 4, 'lobo_alfa'], ['cogumelo', 3, 7, 11, 3], ['aranha', 4, 7, 12, 4], ['duende', 1, 7, 12, 2], ['lobo', 4, 8, 12, 3]],
    nodes: { carvalho: 60, cobre: 10, erva_doce: 8, linho: 14, frutas: 12, cogumelo_n: 14, toco: 7 }, dark: .25 },
  mina: { name: 'Mina Abandonada', sub: 'Nível 10 a 16', lv: [10, 16], w: 72, h: 56, biome: 'mina', boss: 'golem_antigo',
    camps: [['morcego', 4, 10, 15, 4], ['golem', 2, 11, 16, 3], ['lodo', 3, 10, 15, 4], ['toupeira', 2, 11, 16, 3]],
    nodes: { pedra: 14, ferro: 18, prata: 10, cristal: 8, pesca_mina: 2 }, dark: .82 },
  pantano: { name: 'Pântano Sussurrante', sub: 'Nível 14 a 20', lv: [14, 20], w: 84, h: 64, biome: 'pantano', boss: 'bruxa_mae',
    camps: [['sapo', 3, 14, 19, 4], ['bruxa', 1, 15, 20, 3, 'sapo'], ['croc', 2, 14, 20, 3], ['wisp', 3, 15, 20, 3]],
    nodes: { arvore_escura: 34, junco: 16, raiz: 12, pimenta: 10, pesca_brejo: 4 }, dark: .2 },
  ruinas: { name: 'Ruínas de Pedra', sub: 'Nível 18 a 25', lv: [18, 25], w: 84, h: 64, biome: 'ruinas', boss: 'lich',
    camps: [['esq_escudo', 2, 18, 24, 4, 'esq_arco'], ['espectro', 3, 19, 25, 3], ['necro', 1, 20, 25, 3, 'esq_escudo'], ['esq_arco', 3, 18, 24, 3]],
    nodes: { arvore_antiga: 24, runico: 12, flor_lunar: 10, pedra: 10 }, dark: .3 },
  /* ajuste 10/12/2026, itens 8 e 9 */
  deserto: { name: 'Deserto Rubro', sub: 'Nível 24 a 28', lv: [24, 28], w: 84, h: 64, biome: 'deserto', boss: 'ciclope_areias',
    camps: [['serpente', 3, 24, 28, 4], ['cuspidor', 3, 24, 27, 3], ['caveira', 3, 25, 28, 3], ['rex', 2, 25, 28, 3], ['morcego_ouro', 3, 24, 27, 3], ['toupeira_areia', 2, 24, 28, 3]],
    nodes: { palmeira: 26, ouro: 12, pedra: 10, runico: 6 } },
  vulcao: { name: 'Cratera Vulcânica', sub: 'Nível 27 a 30', lv: [27, 30], w: 80, h: 64, biome: 'vulcao', boss: 'senhor_chamas',
    camps: [['chama', 3, 27, 30, 4], ['lagarto_magma', 2, 27, 30, 3], ['fera_brasa', 2, 28, 30, 3], ['larva', 3, 27, 29, 3], ['dragaozinho', 2, 28, 30, 3], ['olho_chama', 1, 28, 30, 3, 'chama']],
    nodes: { obsidiana: 12, runico: 8, pedra: 8, arvore_antiga: 10 }, dark: .35 }
};
const EXITS = { vila: { e: 'campina' }, campina: { w: 'vila', n: 'bosque' }, bosque: { s: 'campina', w: 'mina', e: 'pantano' }, mina: { e: 'bosque' }, pantano: { w: 'bosque', n: 'ruinas' }, ruinas: { s: 'pantano', e: 'deserto' }, deserto: { w: 'ruinas', n: 'vulcao' }, vulcao: { s: 'deserto' } };
const NODES = {
  arvore: { name: 'Árvore', spr: 'T:16', prof: 'lenhador', tool: 'machado', tier: 1, item: 'madeira', n: [1, 2], hits: 3, regrow: 90, rare: ['ovo', .06], solid: 1 },
  carvalho: { name: 'Carvalho', spr: 'T:28', prof: 'lenhador', tool: 'machado', tier: 1, item: 'carvalho', n: [1, 2], hits: 3, regrow: 100, rare: ['seiva', .05], solid: 1 },
  arvore_escura: { name: 'Árvore Escura', spr: 'T:4', tint: 0x7a8a6a, prof: 'lenhador', tool: 'machado', tier: 2, item: 'madeira_escura', n: [1, 2], hits: 3, regrow: 110, rare: ['seiva', .06], solid: 1 },
  arvore_antiga: { name: 'Árvore Antiga', spr: 'T:15', prof: 'lenhador', tool: 'machado', tier: 3, item: 'madeira_antiga', n: [1, 2], hits: 3, regrow: 130, rare: ['essencia_antiga', .01], solid: 1 },
  pedra: { name: 'Rocha', spr: 'no_pedra', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'pedra', n: [1, 3], hits: 3, regrow: 80, rare: ['cobre', .2], solid: 1 },
  cobre: { name: 'Veio de Cobre', spr: 'no_cobre', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'cobre', n: [1, 2], hits: 3, regrow: 100, rare: ['cristal_mana', .02], solid: 1 },
  ferro: { name: 'Veio de Ferro', spr: 'no_ferro', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'ferro', n: [1, 2], hits: 4, regrow: 110, rare: ['cristal_mana', .03], solid: 1 },
  prata: { name: 'Veio de Prata', spr: 'no_prata', prof: 'mineracao', tool: 'picareta', tier: 2, item: 'prata', n: [1, 2], hits: 4, regrow: 130, rare: ['cristal_mana', .04], solid: 1 },
  cristal: { name: 'Cristal Bruto', spr: 'no_cristal', prof: 'mineracao', tool: 'picareta', tier: 2, item: 'cristal', n: [1, 1], hits: 4, regrow: 150, rare: ['cristal_mana', .08], solid: 1 },
  runico: { name: 'Veio Rúnico', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'runico', n: [1, 2], hits: 5, regrow: 160, rare: ['essencia_antiga', .02], solid: 1 },
  erva_doce: { name: 'Erva-doce', spr: 'erva_doce', prof: 'coleta', tool: 'foice', tier: 1, item: 'erva_doce', n: [1, 2], hits: 1, regrow: 70, rare: ['sem_cenoura', .05] },
  algodao: { name: 'Algodoeiro', spr: 'algodao_planta', prof: 'coleta', tool: 'foice', tier: 1, item: 'algodao', n: [2, 3], hits: 1, regrow: 80, rare: ['sem_trigo', .05] },
  frutas: { name: 'Arbusto de Frutas', spr: 'F:78', prof: 'coleta', tool: 'foice', tier: 1, item: 'fruta', n: [1, 3], hits: 1, regrow: 90, rare: ['sem_tomate', .05] },
  cogumelo_n: { name: 'Cogumelos', spr: 'T:29', prof: 'coleta', tool: 'foice', tier: 1, item: 'cogumelo', n: [1, 2], hits: 1, regrow: 90, rare: ['esporo', .1] },
  linho: { name: 'Linho', spr: 'linho_planta', prof: 'coleta', tool: 'foice', tier: 1, item: 'linho', n: [2, 3], hits: 1, regrow: 90, rare: ['sem_repolho', .05] },
  junco: { name: 'Junco', spr: 'junco', prof: 'coleta', tool: 'foice', tier: 2, item: 'junco', n: [1, 3], hits: 1, regrow: 90 },
  raiz: { name: 'Raiz-amarga', spr: 'raiz_planta', prof: 'coleta', tool: 'foice', tier: 2, item: 'raiz', n: [1, 2], hits: 1, regrow: 100, rare: ['sem_nabo', .06] },
  pimenta: { name: 'Pimenteira', spr: 'pimenta_planta', prof: 'coleta', tool: 'foice', tier: 2, item: 'pimenta', n: [1, 2], hits: 1, regrow: 100, rare: ['sem_milho', .05] },
  flor_lunar: { name: 'Flor Lunar', spr: 'flor_lunar', prof: 'coleta', tool: 'foice', tier: 3, item: 'flor_lunar', n: [1, 1], hits: 1, regrow: 140, glow: 1 },
  pesca_lago: { name: 'Cardume', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 1, item: 'peixe', n: [1, 1], hits: 3, regrow: 40, rare: ['gema_safira_0', .02], water: 1 },
  pesca_brejo: { name: 'Cardume do Brejo', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 2, item: 'bagre', n: [1, 1], hits: 3, regrow: 40, water: 1 },
  pesca_mina: { name: 'Lago Subterrâneo', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 3, item: 'peixe_cego', n: [1, 1], hits: 3, regrow: 50, water: 1 },
  toco: { name: 'Bambuzal', spr: 'T:28', fake: 1, solid: 1 },
  palmeira: { name: 'Palmeira', spr: 'T:15', prof: 'lenhador', tool: 'machado', tier: 3, item: 'madeira_antiga', n: [1, 2], hits: 3, regrow: 130, rare: ['fruta', .08], solid: 1 },
  ouro: { name: 'Veio de Ouro', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'ouro', n: [1, 2], hits: 5, regrow: 160, rare: ['gema_topazio_0', .03], solid: 1 },
  obsidiana: { name: 'Veio de Obsidiana', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'obsidiana', n: [1, 2], hits: 5, regrow: 170, rare: ['brasa_ardente', .1], solid: 1 }
};

/* ---------- NPCs ---------- */
const NPCS = {
  lucia: { name: 'Prefeita Lúcia', spr: 'D:99', role: 'História', at: [24, 15] },
  bruno: { name: 'Ferreiro Bruno', spr: 'D:87', role: 'Forja e mineração', at: [11, 12] },
  rosa: { name: 'Dona Rosa', spr: 'D:100', role: 'Culinária', at: [38, 12] },
  iris: { name: 'Herbalista Íris', spr: 'D:85', role: 'Coleta e alquimia', at: [40, 26] },
  tiao: { name: 'Lenhador Tião', spr: 'D:86', role: 'Lenhador', at: [8, 27] },
  rui: { name: 'Guarda Rui', spr: 'D:97', role: 'Quadro de Contratos', at: [31, 20] },
  otto: { name: 'Mercador Otto', spr: 'D:98', role: 'Loja', at: [20, 24] },
  ze: { name: 'Pescador Zé', spr: 'F:108', role: 'Pesca', at: [45, 33] },
  ana: { name: 'Fazendeira Ana', spr: 'F:109', role: 'Horta', at: [17, 33] },
  vera: { name: 'Caçadora Vera', spr: 'D:88', role: 'Bestiário e Quadro de Caçadas', at: [28, 8] },
  lia: { name: 'Arqueóloga Lia', spr: 'D:88', role: 'Masmorras e relíquias', at: [35, 22] } // ajuste 10/12/2026 (Fase D)
};

/* ---------- quests ---------- */
const QUESTS = [
  // Capítulo 1
  { id: 'c1_chegada', ch: 1, giver: 'lucia', title: 'Boas-vindas a Pedravale', obj: [{ t: 'talk', npc: 'bruno', n: 1, label: 'Fale com o Ferreiro Bruno' }, { t: 'talk', npc: 'rosa', n: 1, label: 'Fale com Dona Rosa' }], rew: { xp: 30, gold: 20 },
    offer: ['Que bom que chegou! As gosmas estão invadindo a Campina e a vila precisa de alguém como você.', 'Antes de sair, conheça o Bruno da forja e a Dona Rosa da cozinha.'], done: 'Agora você conhece quem mantém esta vila de pé. Vamos ao trabalho.' },
  { id: 'c1_gosmas', ch: 1, giver: 'lucia', req: ['c1_chegada'], title: 'Gosmas na Campina', obj: [{ t: 'kill', mob: 'gosma', n: 8, label: 'Derrote gosmas' }], rew: { xp: 80, gold: 30, items: { pocao_vida: 3 } },
    offer: ['A saída leste leva à Campina dos Ventos.', 'Derrote 8 gosmas para aliviar a pressão sobre as plantações.'], done: 'Excelente! Os fazendeiros já respiram melhor.' },
  { id: 'c1_ferramentas', ch: 1, giver: 'bruno', req: ['c1_chegada'], title: 'Mãos à obra', obj: [{ t: 'gather', item: 'madeira', n: 6, label: 'Corte madeira' }, { t: 'gather', item: 'pedra', n: 4, label: 'Minere pedra' }], rew: { xp: 60, gold: 20, items: { kit_fogueira: 1 } },
    offer: ['Toda aventura começa com material. Você já tem machado, picareta e foice básicos.', 'Traga madeira e pedra da Campina: chegue perto de uma árvore ou rocha e use o botão de coletar.'], done: 'Bom braço! Leve este kit de fogueira, serve para cozinhar no campo.' },
  { id: 'c1_espetinho', ch: 1, giver: 'rosa', req: ['c1_chegada'], title: 'Cheiro de churrasco', obj: [{ t: 'gather', item: 'carne_javali', n: 2, label: 'Consiga carne de javali' }, { t: 'cook', dish: 'espetinho', n: 1, label: 'Prepare um Espetinho de Javali' }], rew: { xp: 70, gold: 20, items: { mel: 2 } },
    offer: ['Comida boa dá força para lutar! Os javalis da Campina dão uma carne ótima.', 'Junte 2 carnes e 1 erva-doce e prepare um espetinho na cozinha ou numa fogueira.'], done: 'Que aroma! Coma antes de lutar e sinta a diferença.' },
  { id: 'c1_rei', ch: 1, giver: 'lucia', req: ['c1_gosmas'], lvl: 4, title: 'O Rei Gosma', obj: [{ t: 'kill', mob: 'rei_gosma', n: 1, label: 'Derrote o Rei Gosma' }], rew: { xp: 300, gold: 120, rep: 20 },
    offer: ['As gosmas têm um rei! Ele se esconde no extremo leste da Campina.', 'Cuidado com os saltos: a área vermelha mostra onde ele vai cair.'], done: 'Você derrotou o Rei Gosma! Pedravale não vai esquecer.' },
  // Capítulo 2
  { id: 'c2_bosque', ch: 2, giver: 'lucia', req: ['c1_rei'], title: 'Sombras no Bosque', obj: [{ t: 'reach', region: 'bosque', n: 1, label: 'Entre no Bosque Sombrio (norte da Campina)' }, { t: 'kill', mob: 'lobo', n: 10, label: 'Derrote lobos' }], rew: { xp: 400, gold: 80 },
    offer: ['Caçadores sumiram no Bosque Sombrio, ao norte da Campina.', 'Os lobos estão agressivos. Descubra o que está acontecendo.'], done: 'Lobos tão agressivos... algo os está assustando.' },
  { id: 'c2_teia', ch: 2, giver: 'vera', req: ['c2_bosque'], title: 'Fios suspeitos', obj: [{ t: 'gather', item: 'teia', n: 8, label: 'Recolha fio de teia' }, { t: 'kill', mob: 'aranha', n: 8, label: 'Derrote aranhas' }], rew: { xp: 450, gold: 90 },
    offer: ['Encontrei teias enormes no Bosque. Aranhas assim só aparecem perto de uma Mãe-Aranha.', 'Traga 8 fios de teia e derrote as aranhas que encontrar.'], done: 'É pior do que eu pensava. A Mãe-Aranha está no norte do Bosque.' },
  { id: 'c2_mae', ch: 2, giver: 'vera', req: ['c2_teia'], lvl: 9, title: 'A Mãe-Aranha', obj: [{ t: 'kill', mob: 'mae_aranha', n: 1, label: 'Derrote a Mãe-Aranha' }], rew: { xp: 900, gold: 220, rep: 25 },
    offer: ['A Mãe-Aranha prende presas com rajadas de teia e chama filhotes.', 'Leve antídotos ou Chá de Raiz-amarga se puder.'], done: 'O Bosque voltou a respirar. Os caçadores te devem a vida.' },
  // Capítulo 3
  { id: 'c3_mina', ch: 3, giver: 'bruno', req: ['c2_mae'], title: 'A Mina Abandonada', obj: [{ t: 'reach', region: 'mina', n: 1, label: 'Entre na Mina (oeste do Bosque)' }, { t: 'gather', item: 'ferro', n: 10, label: 'Minere ferro' }], rew: { xp: 1200, gold: 150 },
    offer: ['A forja precisa de ferro, e o único lugar é a Mina Abandonada a oeste do Bosque.', 'Lá é escuro. Golems de pedra resistem a golpes físicos: quebre a guarda deles.'], done: 'Ferro de primeira! Agora dá para forjar coisa séria.' },
  { id: 'c3_golem', ch: 3, giver: 'bruno', req: ['c3_mina'], lvl: 13, title: 'O coração da montanha', obj: [{ t: 'kill', mob: 'golem_antigo', n: 1, label: 'Derrote o Golem Ancestral' }], rew: { xp: 2200, gold: 350, rep: 30 },
    offer: ['Dizem que um Golem Ancestral guarda o fundo da mina.', 'Quando a postura dele quebra, o núcleo fica exposto. Aproveite.'], done: 'Um Coração de Golem! Com isso dá para forjar armaduras lendárias.' },
  // Capítulo 4
  { id: 'c4_pantano', ch: 4, giver: 'iris', req: ['c3_golem'], title: 'Sussurros do Pântano', obj: [{ t: 'reach', region: 'pantano', n: 1, label: 'Entre no Pântano (leste do Bosque)' }, { t: 'gather', item: 'raiz', n: 6, label: 'Colete raiz-amarga' }, { t: 'kill', mob: 'bruxa', n: 3, label: 'Derrote bruxas do brejo' }], rew: { xp: 3200, gold: 260 },
    offer: ['O Pântano Sussurrante fica a leste do Bosque. Bruxas curam os monstros de lá.', 'Traga raiz-amarga: o chá dela protege contra veneno.'], done: 'Você voltou inteiro do Pântano. Isso já é uma vitória.' },
  { id: 'c4_bruxa', ch: 4, giver: 'iris', req: ['c4_pantano'], lvl: 18, title: 'A Bruxa-Mãe', obj: [{ t: 'kill', mob: 'bruxa_mae', n: 1, label: 'Derrote a Bruxa-Mãe do Brejo' }], rew: { xp: 5200, gold: 500, rep: 35 },
    offer: ['A Bruxa-Mãe controla o Pântano. Ela se teleporta e invoca sapos.', 'Derrote os sapos rápido e não fique parado na chuva venenosa.'], done: 'O Pântano está livre. Só restam as Ruínas.' },
  // Capítulo 5
  { id: 'c5_ruinas', ch: 5, giver: 'lucia', req: ['c4_bruxa'], title: 'As Ruínas de Pedra', obj: [{ t: 'reach', region: 'ruinas', n: 1, label: 'Entre nas Ruínas (norte do Pântano)' }, { t: 'kill', mob: 'necro', n: 3, label: 'Derrote necromantes' }, { t: 'kill', mob: 'espectro', n: 6, label: 'Derrote espectros' }], rew: { xp: 7000, gold: 600 },
    offer: ['Tudo começou nas Ruínas, ao norte do Pântano. Um Lich desperta os mortos.', 'Os necromantes revivem esqueletos. Derrote-os primeiro.'], done: 'O Lich sabe que você está chegando.' },
  { id: 'c5_lich', ch: 5, giver: 'lucia', req: ['c5_ruinas'], lvl: 23, title: 'O Lich das Ruínas', obj: [{ t: 'kill', mob: 'lich', n: 1, label: 'Derrote o Lich' }], rew: { xp: 14000, gold: 1500, rep: 60 },
    offer: ['Enquanto os filactérios existirem, o Lich não pode ser ferido.', 'Destrua os filactérios e então acabe com ele. Pedravale conta com você.'], done: 'Você salvou Pedravale. Seu nome vai ser cantado por gerações.' },
  // Capítulo 6 (ajuste 10/12/2026)
  { id: 'c6_deserto', ch: 6, giver: 'lucia', req: ['c5_lich'], lvl: 24, title: 'O Deserto Rubro', obj: [{ t: 'reach', region: 'deserto', n: 1, label: 'Entre no Deserto Rubro (leste das Ruínas)' }, { t: 'kill', mob: 'serpente', n: 8, label: 'Derrote serpentes das dunas' }], rew: { xp: 16000, gold: 900 },
    offer: ['Com o Lich derrotado, as caravanas voltaram a falar de um deserto a leste das Ruínas.', 'Dizem que um Ciclope domina as areias. Vá ver com os próprios olhos e cuidado com as serpentes que nadam na areia.'], done: 'Então é verdade... as areias estão vivas.' },
  { id: 'c6_ouro', ch: 6, giver: 'bruno', req: ['c6_deserto'], lvl: 24, title: 'Ouro nas dunas', obj: [{ t: 'gather', item: 'ouro', n: 8, label: 'Minere ouro no Deserto' }, { t: 'craft', item: 'lingote_ouro', n: 2, label: 'Funda lingotes de ouro' }], rew: { xp: 14000, gold: 700 },
    offer: ['Ouro! Os veios do Deserto têm ouro de verdade.', 'Traga minério e funda 2 lingotes na fornalha. Com ouro dá para forjar o Anel do Sol.'], done: 'Que brilho! Agora a forja aceita ouro.' },
  { id: 'c6_ciclope', ch: 6, giver: 'lucia', req: ['c6_deserto'], lvl: 27, title: 'O Ciclope das Areias', obj: [{ t: 'kill', mob: 'ciclope_areias', n: 1, label: 'Derrote o Ciclope das Areias' }], rew: { xp: 26000, gold: 1900, rep: 50 },
    offer: ['O Ciclope das Areias vigia o leste do Deserto.', 'O olho dele dispara um raio que gira: ande para o lado, na mesma direção do giro.'], done: 'O olho do Ciclope se fechou. O caminho para o norte está livre.' },
  // Capítulo 7
  { id: 'c7_cratera', ch: 7, giver: 'vera', req: ['c6_ciclope'], lvl: 27, title: 'A Cratera Vulcânica', obj: [{ t: 'reach', region: 'vulcao', n: 1, label: 'Entre na Cratera (norte do Deserto)' }, { t: 'kill', mob: 'chama', n: 10, label: 'Derrote chamas vivas' }, { t: 'gather', item: 'obsidiana', n: 6, label: 'Minere obsidiana' }], rew: { xp: 22000, gold: 1000 },
    offer: ['Ao norte do Deserto a terra ferve: é a Cratera Vulcânica.', 'Fuja dos círculos laranja no chão: são gêiseres de fogo.'], done: 'Você voltou chamuscado, mas voltou.' },
  { id: 'c7_olho', ch: 7, giver: 'vera', req: ['c7_cratera'], lvl: 28, title: 'Olhos que protegem', obj: [{ t: 'kill', mob: 'olho_chama', n: 3, label: 'Derrote olhos flamejantes' }, { t: 'kill', mob: 'lagarto_magma', n: 6, label: 'Derrote lagartos de magma' }], rew: { xp: 20000, gold: 900 },
    offer: ['Os Olhos Flamejantes dão escudo aos outros monstros. Derrube-os primeiro.', 'E não fique na frente dos lagartos de magma quando eles param: é sopro de fogo.'], done: 'Sem os olhos, a Cratera fica bem menos perigosa.' },
  { id: 'c7_senhor', ch: 7, giver: 'lucia', req: ['c7_cratera'], lvl: 29, title: 'O Senhor das Chamas', obj: [{ t: 'kill', mob: 'senhor_chamas', n: 1, label: 'Derrote o Senhor das Chamas' }], rew: { xp: 36000, gold: 2600, rep: 70 },
    offer: ['O Senhor das Chamas desperta no coração da Cratera.', 'Quando ele se dividir em três chamas, apague as três depressa, senão ele se recompõe.'], done: 'O fogo da Cratera se acalmou. Pedravale está a salvo, de verdade desta vez.' },
  // NPCs
  { id: 's_tiao1', giver: 'tiao', req: ['c1_chegada'], title: 'Lenha para o inverno', obj: [{ t: 'gather', item: 'madeira', n: 15, label: 'Corte madeira' }, { t: 'craft', item: 'tabua', n: 4, label: 'Faça tábuas na serraria' }], rew: { xp: 120, gold: 40, items: { tabua: 2 } },
    offer: ['O inverno vem aí. Corta 15 de madeira e transforma algumas em tábuas na serraria?'], done: 'Isso vai aquecer muitas casas. Obrigado!' },
  { id: 's_tiao2', giver: 'tiao', req: ['s_tiao1'], lvl: 7, title: 'Carvalho velho', obj: [{ t: 'gather', item: 'carvalho', n: 12, label: 'Corte carvalho no Bosque' }], rew: { xp: 500, gold: 90 },
    offer: ['Carvalho do Bosque faz as melhores tábuas. Cuidado: alguns "carvalhos" mordem!'], done: 'Madeira de lei. Você leva jeito.' },
  { id: 's_bruno1', giver: 'bruno', req: ['c1_ferramentas'], lvl: 3, title: 'Primeira forja', obj: [{ t: 'craft', item: 'lingote_cobre', n: 3, label: 'Funda lingotes de cobre' }, { t: 'craftgear', n: 1, label: 'Forje qualquer equipamento' }], rew: { xp: 180, gold: 40 },
    offer: ['Minério de cobre aparece nas rochas da Campina. Funde na fornalha e forja algo.', 'Na forja você também pode reforçar equipamentos de +1 a +5.'], done: 'Sua primeira peça! Cada forjada melhora sua mão de ferreiro.' },
  { id: 's_bruno2', giver: 'bruno', req: ['s_bruno1'], lvl: 8, title: 'Ferramentas de ferro', obj: [{ t: 'craft', item: 'picareta_2', n: 1, label: 'Forje uma Picareta de Ferro' }], rew: { xp: 600, gold: 120 },
    offer: ['Prata e cristal exigem picareta de ferro. Forje uma.'], done: 'Agora a mina inteira é sua.' },
  { id: 's_rosa2', giver: 'rosa', req: ['c1_espetinho'], lvl: 5, title: 'Panela experimental', obj: [{ t: 'discover', n: 2, label: 'Descubra receitas novas na panela' }], rew: { xp: 300, gold: 60, items: { leite: 3, ovo: 3 } },
    offer: ['Na cozinha tem uma panela: misture ingredientes e veja o que sai.', 'Descubra 2 receitas novas. Se der errado, sai gororoba!'], done: 'É assim que se aprende a cozinhar!' },
  { id: 's_rosa3', giver: 'rosa', req: ['s_rosa2'], lvl: 12, title: 'Banquete', obj: [{ t: 'cook', dish: 'pao_cacador', n: 2, label: 'Prepare Pão do Caçador' }, { t: 'cook', dish: 'suco_frutas', n: 2, label: 'Prepare Suco de Frutas' }], rew: { xp: 1200, gold: 150 },
    offer: ['Vai ter festa na vila! Preciso de 2 pães do caçador e 2 sucos de frutas.'], done: 'A festa está salva!' },
  { id: 's_iris1', giver: 'iris', req: ['c1_chegada'], title: 'Ervas e algodão', obj: [{ t: 'gather', item: 'erva_doce', n: 6, label: 'Colete erva-doce' }, { t: 'gather', item: 'algodao', n: 6, label: 'Colete algodão' }], rew: { xp: 100, gold: 30, items: { pocao_vida: 2 } },
    offer: ['A Campina tem erva-doce e algodoeiros. Com ervas faço poções; com algodão, tecido.'], done: 'Perfeito. Na mesa de alquimia você pode fazer suas próprias poções.' },
  { id: 's_iris2', giver: 'iris', req: ['s_iris1'], lvl: 6, title: 'Alquimista aprendiz', obj: [{ t: 'craft', item: 'pocao_vida', n: 3, label: 'Faça poções de vida' }, { t: 'craft', item: 'pocao_energia', n: 2, label: 'Faça poções de energia' }], rew: { xp: 350, gold: 70 },
    offer: ['Use a mesa de alquimia: gel de gosma, erva-doce e frutas.'], done: 'Suas poções têm boa cor!' },
  { id: 's_ze1', giver: 'ze', req: ['c1_chegada'], title: 'Linha na água', obj: [{ t: 'gather', item: 'peixe', n: 5, label: 'Pesque peixes no lago da Campina' }], rew: { xp: 150, gold: 30, tool: ['vara', 1] }, giveTool: ['vara', 1],
    offer: ['Toma esta vara simples. Tem um lago na Campina com bons peixes.', 'Procure as ondinhas na água e use o botão de coletar.'], done: 'Belos peixes! Leve-os para a Dona Rosa.' },
  { id: 's_ana1', giver: 'ana', req: ['c1_chegada'], title: 'Mãos na terra', obj: [{ t: 'harvest', n: 3, label: 'Colha 3 vezes na horta' }], rew: { xp: 200, gold: 40, items: { sem_tomate: 3, sem_repolho: 2 } }, giveItems: { sem_cenoura: 3, sem_trigo: 3 },
    offer: ['Os canteiros perto de mim são seus. Toma estas sementes.', 'Plante, espere crescer (continua crescendo mesmo com o jogo fechado) e colha.'], done: 'Você tem mão boa pra plantar!' },
  { id: 's_vera1', giver: 'vera', req: ['c1_chegada'], lvl: 3, title: 'Caçada ao javali', obj: [{ t: 'kill', mob: 'javali', n: 6, label: 'Derrote javalis' }], rew: { xp: 220, gold: 50 },
    offer: ['Javalis dão investidas em linha. Se você ficar perto de uma árvore e esquivar, ele bate e fica tonto.'], done: 'Isso aí! Use o cenário a seu favor.' },
  { id: 's_vera2', giver: 'vera', req: ['s_vera1'], lvl: 10, title: 'Caçadora de elites', obj: [{ t: 'elite', n: 3, label: 'Derrote monstros de elite' }], rew: { xp: 1500, gold: 200 },
    offer: ['Monstros de elite têm nome dourado e poderes extras. Derrote 3.'], done: 'Você está ficando perigoso.' },
  { id: 's_rui1', giver: 'rui', req: ['c1_chegada'], lvl: 2, title: 'O Quadro de Contratos', obj: [{ t: 'contract', n: 1, label: 'Conclua um contrato do quadro' }], rew: { xp: 150, gold: 50 },
    offer: ['No quadro ao meu lado sempre há contratos da vila. Eles se renovam com o tempo.', 'Conclua um para eu ver do que você é capaz.'], done: 'Ótimo trabalho. Volte sempre ao quadro.' },
  { id: 's_spec', giver: 'vera', req: ['c1_chegada'], lvl: 15, title: 'Caminho do mestre', obj: [{ t: 'elite', n: 2, label: 'Derrote elites' }, { t: 'kill', mob: 'any', n: 40, label: 'Derrote monstros' }], rew: { xp: 3000, gold: 300, pts: 2 },
    offer: ['Você chegou longe. Prove seu valor e ganhe 2 pontos de habilidade.'], done: 'Ganhou 2 pontos de habilidade. Abra a Árvore e fortaleça seu ramo.' },
  // Fase D (ajuste 10/12/2026, item 15): uma mecânica nova em cada missão — escolta, caçada, resgate, braseiros e defesa
  { id: 's_otto1', giver: 'otto', req: ['c1_gosmas'], lvl: 3, title: 'O cavalo de carga do Otto', obj: [{ t: 'enc', k: 'escolta', region: 'campina', n: 1, label: 'Escolte o cavalo de carga pela Campina' }], rew: { xp: 260, gold: 60 },
    offer: ['Meu cavalo de carga está parado na entrada da Campina e as gosmas não deixam ninguém passar.', 'Acompanhe o meu ajudante até o outro lado. Se ele parar, é emboscada: proteja o cavalo!'], done: 'Mercadoria entregue! Agora a loja vai ter mais coisa.' },
  { id: 's_tiao3', giver: 'tiao', req: ['c2_bosque'], lvl: 8, title: 'Rastros no Bosque', obj: [{ t: 'enc', k: 'cacada', region: 'bosque', n: 1, label: 'Siga os rastros e cace a fera do Bosque' }], rew: { xp: 700, gold: 110 },
    offer: ['Alguma coisa grande anda derrubando as árvores que eu marco no Bosque.', 'Siga as pegadas que brilham: são 3 rastros até a fera.'], done: 'Então era isso! Agora dá para trabalhar em paz.' },
  { id: 's_ana2', giver: 'ana', req: ['c2_bosque'], lvl: 10, title: 'Pedrinho sumiu', obj: [{ t: 'enc', k: 'resgate', region: 'bosque', n: 1, label: 'Ache o Pedrinho no Bosque e leve-o até a pedra-guia' }], rew: { xp: 900, gold: 130 },
    offer: ['Meu filho Pedrinho foi atrás de cogumelos no Bosque e não voltou!', 'Ache o menino e leve-o até a pedra-guia da entrada. Ele vai seguir você.'], done: 'Pedrinho! Obrigada, obrigada! Nunca mais vai sozinho.' },
  { id: 's_bruno3', giver: 'bruno', req: ['c3_mina'], lvl: 13, title: 'Luz na mina', obj: [{ t: 'enc', k: 'ativar', region: 'mina', n: 1, label: 'Acenda os braseiros rúnicos da Mina' }], rew: { xp: 1700, gold: 200 },
    offer: ['Os antigos mineiros deixaram braseiros rúnicos no fundo da Mina. Acesos, eles espantam os golems.', 'Toque na pedra rúnica e acenda todos em até 90 segundos. Há monstros guardando cada um.'], done: 'Dá para ver a luz daqui! Os mineiros vão voltar.' },
  { id: 's_iris3', giver: 'iris', req: ['c4_pantano'], lvl: 17, title: 'O totem da Íris', obj: [{ t: 'enc', k: 'defesa', region: 'pantano', n: 1, label: 'Proteja o totem purificador no Pântano' }], rew: { xp: 3000, gold: 260 },
    offer: ['Preparei um totem que purifica a água do Pântano, mas ele leva um tempo para fazer efeito.', 'Proteja o totem por 75 segundos. Três ondas de monstros vão tentar quebrá-lo.'], done: 'A água já está mais clara. Você foi incrível.' },
  { id: 's_vera3', giver: 'vera', req: ['c5_ruinas'], lvl: 21, title: 'O Profanador', obj: [{ t: 'enc', k: 'cacada', region: 'ruinas', n: 1, label: 'Siga os rastros e cace a fera das Ruínas' }], rew: { xp: 6000, gold: 380 },
    offer: ['Uma criatura está profanando os túmulos das Ruínas.', 'Siga os 3 rastros. Ela tem dois poderes de elite: cuidado.'], done: 'Os túmulos estão em paz. Bom trabalho, caçador.' },
  { id: 's_otto2', giver: 'otto', req: ['c6_deserto'], lvl: 25, title: 'Caravana das dunas', obj: [{ t: 'enc', k: 'escolta', region: 'deserto', n: 1, label: 'Escolte a caravana pelo Deserto' }], rew: { xp: 11000, gold: 650 },
    offer: ['Uma caravana com especiarias precisa atravessar o Deserto Rubro.', 'Fique perto do cavalo de carga: as serpentes atacam pela areia.'], done: 'Especiarias do deserto! A Dona Rosa vai adorar.' },
  { id: 's_lia4', giver: 'lia', req: ['c7_cratera'], lvl: 28, title: 'Selos da Cratera', obj: [{ t: 'enc', k: 'ativar', region: 'vulcao', n: 1, label: 'Acenda os braseiros rúnicos da Cratera' }], rew: { xp: 16000, gold: 900 },
    offer: ['Na Cratera há braseiros rúnicos antigos: selos que acalmam o fogo.', 'Acenda todos em até 90 segundos. Os monstros de fogo vão tentar impedir.'], done: 'Os selos brilham de novo. A Cratera vai ficar mais calma.' },
  // apresentação das masmorras (Arqueóloga Lia)
  { id: 'dg1_toca', giver: 'lia', req: ['c2_bosque'], lvl: 8, title: 'A Toca dos Guaxinins', obj: [{ t: 'dg', dg: 'dg_toca', n: 1, label: 'Vença a Toca dos Guaxinins (entrada no Bosque)' }], rew: { xp: 1300, gold: 150 },
    offer: ['Sou arqueóloga e estudo as relíquias antigas de Pedravale.', 'Guaxinins ladrões fizeram uma toca no Bosque e levaram peças da minha escavação. Entre na toca e vença o rei deles.'], done: 'Minhas relíquias! E o rei guardava até peças de armadura. Fique com elas.' },
  { id: 'dg2_templo', giver: 'lia', req: ['dg1_toca', 'c5_ruinas'], lvl: 18, title: 'O Templo Esquecido', obj: [{ t: 'dg', dg: 'dg_templo', n: 1, label: 'Vença o Templo Esquecido (entrada nas Ruínas)' }], rew: { xp: 5500, gold: 420 },
    offer: ['Achei a entrada de um templo nas Ruínas. Dois samurais ainda guardam o salão principal.', 'Lá dentro há um desafio de lanternas e colunas que disparam dardos. Vá com cuidado.'], done: 'Um templo inteiro! Vou passar meses estudando o que você descreveu.' },
  { id: 'dg3_tengu', giver: 'lia', req: ['dg2_templo', 'c7_cratera'], lvl: 27, title: 'O Ninho do Tengu', obj: [{ t: 'dg', dg: 'dg_tengu', n: 1, label: 'Vença o Ninho do Tengu (entrada na Cratera)' }], rew: { xp: 15000, gold: 950 },
    offer: ['No alto da Cratera, o Tengu Rubro treina discípulos no meio do fogo.', 'Ele se transforma, solta tornados e se divide em cópias. Só os mais fortes voltam de lá.'], done: 'Você venceu o Tengu Rubro! Pedravale nunca teve um herói assim.' }
];

/* contratos: modelos */
const CONTRACTS = [
  { t: 'kill', label: m => `Derrote ${m}`, n: [8, 14] },
  { t: 'gather', label: m => `Colete ${m}`, n: [8, 16] },
  { t: 'craft', label: m => `Produza ${m}`, n: [3, 6] },
  { t: 'cook', label: m => `Prepare ${m}`, n: [1, 3] },
  { t: 'elite', label: () => 'Derrote monstros de elite', n: [1, 3] }
];
const REP = [[0, 'Desconhecido'], [50, 'Conhecido'], [150, 'Respeitado'], [350, 'Honrado'], [700, 'Herói de Pedravale']];
const SHOP = [
  ['pocao_vida', 20, 0], ['pocao_energia', 20, 0], ['antidoto', 25, 1], ['pocao_maior', 70, 3],
  ['farinha', 4, 0], ['leite', 5, 0], ['ovo', 4, 0], ['sal', 2, 0], ['mel', 12, 1],
  ['sem_cenoura', 6, 0], ['sem_trigo', 5, 0], ['sem_nabo', 8, 1], ['sem_tomate', 9, 1], ['sem_repolho', 10, 2], ['sem_milho', 12, 2],
  ['kit_fogueira', 15, 0], ['vara_1', 40, 0], ['tabua', 14, 1], ['lingote_cobre', 22, 1], ['lingote_ferro', 45, 2]
];
const RECIPE_SCROLLS = { torta_frutas: [60, 1], peixe_ervas: [60, 1], mingau_cristal: [120, 2], ensopado_pantano: [150, 3], infusao_lunar: [180, 3], banquete: [400, 4] };
