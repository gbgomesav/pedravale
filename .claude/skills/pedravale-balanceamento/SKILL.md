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
| Dificuldades | Fácil hp .75 dmg .65 · Normal 1/1 · Difícil 1,45/1,4 · Pesadelo **1,9/1,75** (ajustado sem remedir) | `01_data.js` `DIFFS` |
| Extras por dificuldade | `wind` (preparo do ataque) 1,15/1/0,9/0,75 · `tok` atacantes 2/3/3/4 · perda de XP ao cair 0/0/5%/10% · Pesadelo sem recuo · `killXp` 0,9/1/1,1/1,2 | `DIFFS`, `windup`, `killPlayer` |
| Regeneração de vida | 0 em combate; 1%/s após 8 s fora (×`D.regen`); fogueira 3,5%/s; vila 6%/s | `regenTick` |
| Energia | mago `0,6+ESP·0,07`/s; esp/arq metade + por acerto (esp +2, arq +1,5, +3 crítico); fora de combate +3%/s | `regenTick`, `gainRes` |
| Poções | recarga 12 s; vida 35%, energia 40%, maior 60% | `POT_CD`, `ITEMS` |
| Espadachim | +0,6% vida por golpe que acerta, +2% por abate, Grito cura 15% | `CAST.basic`, bus `kill` |
| Chefes | vida ×3,5; presos à arena; voltam em 10 min; mago −15% contra chefes, espadachim +25% | `BOSS_HP`, `hitMob` |
| Saque | comuns: ≤1 material (chance×0,45); elite 2 sorteios + 8% gema; mini: peça de conjunto + gema; chefe: 25% único + 1–2 fragmentos | bus `kill` |
| Mini-chefes | 1 por região (`MINIS`), voltam 5 min reais após derrotados | `01c_loot.js`, `updateSpawns` |
| Ouro | monstros 0; loja paga 25% (`SELL`), item que vale 0 não vende | `gearValue`, `pShop` |
| Contratos | estrelas 1–5 (máx. por reputação), recompensa ×1/1,6/2,4/3,5/5, "sem cair" ×1,2; calculada na entrega | `genContract`, `contractPay` |
| Aprimoramento | +1–5 sempre; +6..+10: 80/65/50/40/30%; Pedra de Proteção; bônus em +3/+6/+9 | `UP_CHANCE`, `PERKS` |
| Conjuração | fogo 0,6 · gelo 0,8 · raio 0,3 · meteoro 1,6 · inferno 1,2 · prisão 0,8 · arcana 0,5 · sismo 0,5 · chuva 0,6 · multi 0,25 · perfura 0,4 s; −1%/DES (até −45%); mago −15%; golpe comum atrasa, golpe >12% da vida pode interromper (50%) | `CAST_T`, `castTime`, `hurtPlayer` |

Resultados de referência estão em `HISTORICO.md`. Pendência: remedir o Pesadelo depois do ajuste 1,9/1,75.
