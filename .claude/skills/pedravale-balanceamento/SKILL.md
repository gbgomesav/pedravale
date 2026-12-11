---
name: pedravale-balanceamento
description: Valores e regras de balanceamento do Crônicas de Pedravale (XP, vida dos monstros, dificuldades, regeneração, poções, chefes, saque, economia, estrelas, conjuração) e onde cada um mora no código. Use ao mexer em dificuldade, recompensas, economia ou quando o dono disser que está fácil/difícil demais.
---

# Balanceamento

Sempre medir antes e depois com `tests/audit/grind.js` (e `bossfight.js` para chefes). Não ajustar no escuro.

| Tema | Valor atual | Onde |
|---|---|---|
| XP por nível | `60·l^2,05` (antigo `40·l^1,8`); missões convertem pela razão | `04_systems.js` `xpNeed` |
| Vida dos monstros | `hp·(1,5 + 0,9·(8−k)/8 nos 8 primeiros níveis)·(1+0,4k)·D.hp`; ataque `(1+0,22k)`, +30% no começo | `03_combat.js` `mobStats` |
| Dificuldades | Fácil hp .75 dmg .65 · Normal 1/1 · Difícil 1,45/1,4 · Pesadelo **1,9/1,75** (medido em 10/12 na Campina e em 11/12 no Deserto 25 e nos chefes: seção 8 de `ajustes/2026-12-11-equilibrio-classes.md`) | `01_data.js` `DIFFS` |
| Extras por dificuldade | `wind` (preparo do ataque) 1,15/1/0,9/0,75 · `tok` atacantes 2/3/3/4 · perda de XP ao cair 0/0/5%/10% · Pesadelo sem recuo · `killXp` 0,9/1/1,1/1,2 | `DIFFS`, `windup`, `killPlayer` |
| Regeneração de vida | 0 em combate (Guerreiro: 0,6%/s sempre, +0,1% por nível da passiva); 1%/s após 8 s fora (×`D.regen`); fogueira 3,5%/s; vila 6%/s | `regenTick` |
| Energia | mago 1/s, esp/arq 0,5/s, +0,25/s a cada 10 de INT, ×Mente Clara, ×comida, mago ×1,3 (passiva); esp/arq + por acerto; **sem** bônus fora de combate | `calcStats` (`mpr`), `regenTick`, `gainRes` |
| Passivas de classe | Guerreiro 0,6% vida/s; Mago +30% regen; Arqueiro +10% dano a >96 px | `regenTick`, `calcStats`, `hitMob` |
| Profissões | coleta +4% vel./nível, 3%/nível item extra, marcos 5/10/15/20 (`PROF_MS`); Ferreiro +0,5% chance de aprimorar/nível; Culinária +3% duração/nível; Esfolar: só no corpo (1,5 s, 1 couro, elite/mini 2), extra 5%+2%/nível (`HIDE`, `finishSkin`) | `gather`, `finishGather`, `upgradeCost` |
| Maestria | +5% dano, −2,5% recarga, −2% custo, **+4% área** por nível; visual 4/7/10 | `mDmg`, `mArea`, `mTier` |
| Poções | recarga 12 s; vida 35%, energia 40%, maior 60% | `POT_CD`, `ITEMS` |
| Guerreiro | +0,6% vida por golpe que acerta, +2% por abate, Grito cura 15%; Vigor +4 por golpe (+1 por alvo extra, até +2) e +2 por golpe recebido; Investida 7 m (0,37 s), recarga 4 s; Grito provoca por 3 s os comuns de corpo a corpo a até 8 m (`rng ≤ 40`, não enraizados; atiradores seguem a IA deles; não chefe nem mini); FOR → ATK 2,3; vida ×1,2 (11/12) | `CAST.basic`, bus `kill`, `hurtPlayer`, `tauntAround`, `CLASSES.esp` |
| Atributos (11/12) | DES: +0,25% de crítico e +0,3% de vel. de ataque por ponto (as 3 classes; antes 0,4% e 0,6%); Mago cresce INT+VIT (antes INT+ESP); Arqueiro ATK = FOR + 2·DES (2º passo para 1,75 não aplicado: a condição só apareceu no Senhor das Chamas; dono decidiu manter, D5 de 11/12); Barreira do Mago 25% (dono decidiu manter, D4 de 11/12; o corte para 20% não mudava a caça do Mago nas Ruínas) | `calcStats`, `CLASSES.*.grow/atkW` |
| Chefes | vida ×3,5 × fator por chefe (`BOSS_HPX`, 11/12): Rei Gosma 4,4 · Mãe-Aranha 4,0 (3,2 até o aviso nas poças, P1) · Golem 4,5 · Bruxa-Mãe 3,8 · Lich 3,5 · Ciclope 1,9 · Senhor das Chamas 1,2 (masmorra e mini fora da tabela); reinicia com o herói a mais de 15 ladrilhos da casa e 6 s sem acertá-lo (acertar um ajudante a até 20 ladrilhos da casa conta como acertar o chefe; o Senhor das Chamas zera a contagem ao se recompor da divisão); voltam em 10 min; magia −15% contra chefes, Guerreiro +25%; Bruxa-Mãe cura 4% a cada 12 s com sapos vivos (`selfHealCd`), não recua e atira na linha avisada; Mãe-Aranha avisa cada poça de veneno 0,8 s antes (P1); Senhor das Chamas com cone de 3 bolas em todas as fases e lava a cada 12 s (P2) e defesa física 50 (P6; era 12 — só Guerreiro e Arqueiro sentem; o Mago, que cai em ~2 de 10 lutas com equipamento comum, ficou como está pela P7); círculo do pouso do Rei Gosma visível até o impacto (P3); nível recomendado = `BOSS_LVL` na missão e no contrato de chefe (D6, só informa); metas e medições em `ajustes/2026-12-11-equilibrio-classes.md` seções 8 e 9 | `BOSS_HP`, `BOSS_HPX`, `mobStats`, `hitMob`, `updateMob` |
| Força (6/12) | ATK do chefe = máx(ATK base, 1,25 × comum mais forte da região no `BOSS_LVL`); mini = 1,2 × e vida ≤ 40% do chefe; elite ×1,15 | `mobStats`, `refAtk`, `makeMob` |
| Elementos | `ELX` (×1,5 / ×0,5; arcano ×1,25 em Sombra); tipo em `MOB_TYPE`; Encharcado = Água por 4 s | `01_data.js`, `hitMob` |
| Ramos | 3 × 4 nós (níveis 1/4/8/15, `TREE_LV`), 1 chave; passiva de classe 1–5; redefinir 60 × nível (1ª grátis); Efeito de Mestre em `M10` | `TREES`, `learnSkill`, `resetTree` |
| Saque | comuns: ≤1 material (chance×0,45); elite 2 sorteios + 8% gema; mini: peça de conjunto + gema; chefe: 25% único + 1–2 fragmentos | bus `kill` |
| Mini-chefes | 1 por região (`MINIS`), voltam 5 min reais após derrotados | `01c_loot.js`, `updateSpawns` |
| Ouro | monstros 0; loja paga 25% (`SELL`), item que vale 0 não vende | `gearValue`, `pShop` |
| Contratos | estrelas 1–5 (máx. por reputação), recompensa ×1/1,6/2,4/3,5/5, "sem cair" ×1,2; calculada na entrega | `genContract`, `contractPay` |
| Aprimoramento | 95/90/85/75/65/55/45/35/25/18% (+0,5%/nível de Ferreiro); ouro n·24·(tier+1)·(1,8 do +6); +12% base/nível + fixo em armas (`UP_FLAT`); falha do +8 em diante cai 1 nível; Pedra garante; bônus +3/+6/+9 só ativos no nível | `UP_CHANCE`, `upgradeCost`, `gearStats` |
| Conjuração | fogo 0,6 · gelo 0,8 · raio 0,3 · meteoro 1,6 · inferno 1,2 · prisão 0,8 · arcana 0,5 · sismo 0,5 · chuva 0,6 · multi 0,25 · perfura 0,4 s; −1%/DES (até −45%); mago −15%; golpe comum atrasa, golpe >12% da vida pode interromper (50%) | `CAST_T`, `castTime`, `hurtPlayer` |

Resultados de referência estão em `HISTORICO.md` e nas seções 8 e 9 de `ajustes/2026-12-11-equilibrio-classes.md` (chefes, caça, Campina, Pesadelo e masmorras de 11/12).
