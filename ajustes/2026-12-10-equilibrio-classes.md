# Equilíbrio das classes — Guerreiro (10/12/2026)

Pedido do dono: "o guerreiro precisa estar mais balanceado. Quero que você sugira melhorias e as implemente, visando equilibrar as classes."
O pedido já autoriza implementar (não houve espera de OK).

## Diagnóstico (fato medido com o robô, Campina, nível 1, 5 min)

- No Pesadelo, o Guerreiro caía em média 6 vezes em 5 min (rodadas 7/9/5/3, já com os −15% de dano).
  O Mago caía 1–2 vezes; o Arqueiro, nenhuma.
- Distribuição do dano recebido pelo número de monstros colados no Guerreiro (rodada de diagnóstico):

  | Monstros colados | 1 | 2 | 3 | 4 | 5+ |
  |---|---|---|---|---|---|
  | Dano recebido | 194 | 353 | 407 | 489 | 121 |

  **Cerca de 70% do dano chega com 3 ou mais monstros colados.** O problema é o cerco: no Pesadelo até 4 monstros atacam juntos.
  As classes de longe quase nunca ficam cercadas.
- Inferência: a vida do Guerreiro era só um pouco maior que a das outras classes (a descrição promete "muita vida"), e a regeneração
  de 0,4%/s não acompanhava o dano do cerco.

## O que mudou (só o Guerreiro)

| # | Mudança | Onde |
|---|---|---|
| 1 | **+20% de vida máxima** (passiva da classe). Nível 1: 144 → 173. | `04_systems.js:calcStats` |
| 2 | **Firmeza:** além dos 15% a menos de dano que já tinha, recebe mais **−6% para cada inimigo colado além do primeiro** (até −18% com 4 ou mais). "Colado" = a até 40 px + o tamanho do monstro. | `03_combat.js:hurtPlayer` |
| 3 | **Vigor de Batalha:** regeneração em combate de 0,4% → **0,6% da vida por segundo** (+0,1% por nível da passiva, como antes). | `03_combat.js:regenTick` |
| 4 | Textos da passiva (ficha da classe e árvore) atualizados. | `01_data.js` |

Não mexi: dano do Guerreiro, habilidades, custo de Vigor, regra de "até 4 monstros atacando juntos" do Pesadelo (é a identidade da dificuldade),
nem o Mago e o Arqueiro.

## Por que essas três (opinião)

- Atacam o motivo medido (cerco), sem deixar o Guerreiro forte quando luta contra um só monstro.
- Não mudam como se joga: nada de botão novo.
- Valores pequenos e separados, fáceis de ajustar depois se ficar fácil demais.

## Medição (fato: robô, Campina, nível 1, 5 min por rodada; XP/min · quedas)

| Classe | Normal | Pesadelo |
|---|---|---|
| Guerreiro **antes** | 525, 385 · 0 | 199, 173, 257, 289 · **7, 9, 5, 3** (média 6) |
| Guerreiro **depois** | 493, 383, 500 · 0 | 415, 349, 337 · **0, 1, 0** |
| Mago (sem mudança) | 433, 352, 581 · 0 | 252, 324, 273 · 2, 1, 2 |
| Arqueiro (sem mudança) | 322, 599, 570 · 0 | 361, 340, 306 · 0, 0, 0 |

Médias: Normal — Guerreiro 459, Mago 455, Arqueiro 497. Pesadelo — Guerreiro 367 (0,3 queda), Arqueiro 336 (0), Mago 283 (1,7).

Leitura (inferência): o Guerreiro saiu do pior para o melhor no Pesadelo, dentro do ruído do Arqueiro. No Normal as três ficaram próximas
(uma rodada varia até 2×). **Agora o Mago é o que mais cai no Pesadelo** (vida 132 no nível 4, cerca de 27 por golpe): fica como próximo ponto
a olhar, sem mudança nesta rodada.

Testes: `tests/audit/equilibrio_2026-12-10.js` (5 verificações, sem falhas), `correcoes_2026-12-10.js`, `regressao_mapas.js`,
`sistemas_itens.js`, `save_arquivo.js`, `artefato_smoke.js` — sem erros. `grind.js` passou a registrar o dano por número de monstros colados (`crowdDmg`).

---

# Parte 2 — Mago (10/12/2026)

Pedido do dono: "Ajustar o Mago" (depois de ver que o Mago passou a ser o que mais cai no Pesadelo).

## Diagnóstico (fato: robô, Pesadelo, 3 rodadas; registro dos últimos golpes antes de cada queda)

- Quedas: 1, 1 e 5. O dano total recebido é baixo (180–440 em 5 min, contra 1.500–2.100 do Guerreiro).
- O que derruba são **pancadas grandes**: o javali tira 41–57 por golpe, e o Mago tem 132 de vida no nível 4. Dois golpes seguidos derrubam.
- Por quê: o Arqueiro ganha Vitalidade a cada nível (216 de vida no nível 4); o Mago ganha Inteligência e Espírito.
- Em luta, a vida do Mago não volta (só fora de combate).

## O que mudou (só o Mago)

| # | Mudança | Onde |
|---|---|---|
| 1 | **Barreira Arcana** (dentro da passiva Fluxo Arcano): absorve dano igual a **25% da vida máxima**; volta **cheia após 5 s sem levar golpe** (não enche aos poucos). Golpe que a barreira segura inteiro não tira vida nem interrompe. | `03_combat.js:hurtPlayer` e `regenTick` |
| 2 | Faixa azul-clara em cima da barra de vida mostra quanto de barreira resta; número azul entre parênteses mostra o que ela absorveu. | `05_ui.js:updateHUD`, `index.template.html` |
| 3 | Textos da passiva atualizados. | `01_data.js` |

Não mexi: dano, mana, habilidades, atributos que o Mago ganha por nível, Escudo de Mana.

## Por que assim (opinião)

- Ataca o motivo medido (pancada grande em pouca vida) e combina com "pouca vida, muito controle": o Mago que não se deixa acertar mantém a barreira.
- Não muda a vida máxima nem o jeito de jogar; o Escudo de Mana da árvore continua valendo por cima.

## Medição do Mago (fato: robô, Campina, nível 1, 5 min; XP/min · quedas)

| | Normal | Pesadelo |
|---|---|---|
| Mago **antes** | 433, 352, 581 · 0 | 252, 324, 273, 308, 281, 277 · 2, 1, 2, 1, 1, 5 |
| Mago **depois** | 441, 401, 443 · 0 | 313, 400, 302 · **0, 0, 0** |

## Quadro final das três classes (médias)

| Classe | Normal (XP/min) | Pesadelo (XP/min · quedas por 5 min) |
|---|---|---|
| Guerreiro | 459 | 367 · 0,3 |
| Mago | 428 | 338 · 0 |
| Arqueiro | 497 | 336 · 0 |

Leitura (inferência): as três classes ficaram próximas nas duas dificuldades; as diferenças são menores que a variação entre rodadas
(uma rodada de 5 min varia até 2×). O Arqueiro segue um pouco à frente no Normal, sem diferença confirmada.

Testes: `equilibrio_2026-12-10.js` ganhou a Barreira (cheia = 25% da vida, golpe pequeno não tira vida, não volta em 3 s, volta em 5 s,
faixa no HUD) — sem falhas; regressão completa sem erros; captura da barra conferida. `grind.js` registra os últimos golpes antes de cada queda (`deathLog`).
