# Estudo de equilíbrio das classes (11/12/2026)

Scripts usados para medir as 3 classes nos níveis altos (`ajustes/2026-12-11-equilibrio-classes.md`). Só medem; não mudam o jogo.

| Arquivo | O que faz |
|---|---|
| `auto2.js` | Builds completas (gasta **todos** os pontos até o nível 30; o `AUTO` original parava em 11), equipamento comum do nível, habilidade-chave do nível 15 no uso. Modo tanque do Guerreiro: `PV_TANK=1` (chefes) não foge dos golpes de corpo a corpo de monstro comum e usa a Investida para chegar perto; `PV_TANK=2` (caça) também fica dentro de nuvens/poças de monstro comum enquanto a vida está acima de 50%. |
| `hunt.js cls diff região segundos nível` | Caça. Mede XP/min, abates/min, quedas, poções, dano causado por segundo e o tempo andando/atacando/conjurando. `PV_ATTRS=INT,INT,VIT` troca a distribuição dos pontos livres. |
| `boss.js cls diff região nível boss poções` | Luta contra o chefe da região (equipamento comum do nível). O robô ataca também os filactérios e os ajudantes perto do chefe. |
| `sheet.js` | Ficha teórica por nível (vida, DEF, RES, ATK, crítico, velocidade de ataque, dano por segundo do ataque básico). |
| `resumo.py [pasta]` | Tabela dos resultados (`*.log`). `resultados-2026-12-11.txt` é a tabela desta rodada. |

Rodar a partir desta pasta, com o PWA servido (`cd docs && python3 -m http.server 8790`):

```
mkdir -p out
NODE_PATH=../../../node_modules:$(npm root -g) PV_PORT=8790 node hunt.js arq normal deserto 240 25 > out/h_arq_deserto25.log
NODE_PATH=../../../node_modules:$(npm root -g) PV_PORT=8790 PV_TANK=1 node boss.js esp normal deserto 28 boss 5 > out/b_espT_deserto28.log
python3 resumo.py
```

Uma rodada de 4 min varia bastante (até 2× nas rodadas de 10/12): compare com pelo menos 2 rodadas por caso.
