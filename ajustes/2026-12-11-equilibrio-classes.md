# Equilíbrio das classes nos níveis altos (11/12/2026)

**Pedido do dono:** "Equilibrar as classes". Foi a resposta à minha pergunta no fim da rodada de conteúdo: "Fazemos a próxima rodada de
equilíbrio entre as classes (Arqueiro forte, Mago frágil)?".

**Estado:** **aprovada pelo dono em 11/12/2026** ("pode implementar tudo"): itens 1 a 6, **D1 (a)** e **D2 (a)**.
Suposição registrada: "tudo" inclui a sugestão extra do Grito de Guerra (atrair os monstros a até 8 m). A pergunta rápida
(qual classe o dono mais joga) ficou sem resposta; não muda a proposta.

**Implementada e publicada em 11/12/2026** (build `pedravale2-8d7dc9e953`). Resultados, desvios e decisões novas na **seção 8**.

**Decisões da seção 8 respondidas em 11/12/2026:** o dono respondeu "Aceito as recomendadas" (P1 a, P2 a, D3 a, D4 a, D5 a, D6 a, P3 a, P4 a). Aplicação e medições na **seção 9**.

A rodada anterior de equilíbrio (`2026-12-10-equilibrio-classes.md`) mediu só o nível 1, na Campina. As três classes ficaram próximas:
Guerreiro 459, Mago 428 e Arqueiro 497 XP/min. Esta rodada mede do nível 10 ao 30, onde a diferença aparece.

---

## 1. Como medi (fato)

- **Jogo medido:** build publicado `pedravale2-375c8f3a35`, dificuldade Normal.
- **Equipamento:** comum (+0) do nível em arma, cabeça, corpo e pés.
- **Pontos:** todos os pontos de habilidade e de atributo gastos.
- **Caça:** 4 min de jogo, sem chefes e mini-chefes.
- **Chefes:** chefe da região, no nível dele, com 5 poções de vida.

### O robô antigo media errado

Corrigi duas falhas para medir (scripts em `tests/audit/estudo-classes/`):

1. O robô parava de gastar pontos de habilidade em 11 (no nível 25 sobravam 14) e não usava a habilidade-chave do nível 15.
2. O Guerreiro do robô fugia de **todo** golpe com aviso no chão. Para quem luta colado, isso é quase todo golpe, então ele passava 92% do tempo andando.
   - **Como corrigi:** o Guerreiro passa a aguentar os golpes comuns de corpo a corpo e usa a Investida para chegar perto (o robô antigo só usava a Investida já colado). Continua fugindo dos golpes de chefe, de projéteis e do chão perigoso, e foge de tudo quando a vida fica abaixo de 40%.
   - **Efeito:** a caça no Bosque subiu de 355 para 1.514 XP/min e o Lich, que ele não vencia, caiu em 63 s.
   - **Inferência:** é o jeito natural de jogar com a classe que aguenta pancada.

**Cuidado com o ruído:** uma rodada de 4 min varia bastante (até 2× nas medições de 10/12). Repeti os casos mais importantes. Leia as
diferenças pequenas (menos de 20%) como empate.

## 2. O que os números mostram (fato)

### Ficha teórica

Equipamento comum do nível e os pontos que o robô gasta. "Dano/s" é o do ataque básico, antes da defesa do monstro.

| Nível | Guerreiro: vida · dano/s | Mago: vida · dano/s | Arqueiro: vida · dano/s · crítico · vel. de ataque |
|---|---|---|---|
| 1 | 173 · 47 | 108 · 46 | 120 · 62 · 9% · ×1,05 |
| 10 | 711 · 190 | 180 · 224 | 436 · 279 · 35% · ×1,22 |
| 25 | 2.108 · 525 | **300** · 612 | 1.008 · **967** · **72%** · ×1,49 |
| 30 | 2.382 · 617 | **340** · 687 | 1.168 · **1.219** · **86%** · ×1,58 |

### Caça (XP por minuto)

| Mapa (nível) | Guerreiro | Mago (como hoje) | Mago com +VIT¹ | Arqueiro |
|---|---|---|---|---|
| Bosque (10) | 1.514 | 2.285 (3 poções) | — | 1.913 |
| Ruínas (21) | 2.617 | 4.170 (**1 queda**, 3 poções) | 4.767 (0 poções) | 3.973 |
| Deserto (25) | 2.904 | 4.078 (3 poções) | 6.288 e 6.070 (0 poções) | 7.157 e 6.421 |

¹ "Mago com +VIT" = mesmos atributos que o Mago teria com a mudança do item 2 (vida 588 no nível 25), usando os pontos livres em VIT.
Serve para prever o efeito do item 2.

### Chefes (tempo até vencer; meta aprovada em 10/12: 1,5 a 4 min no Normal)

| Chefe (nível) | Guerreiro | Mago (como hoje) | Mago com +VIT | Arqueiro |
|---|---|---|---|---|
| Mãe-Aranha (12) | 33 s | 19 s (2 poções, vida mín. 25%) | — | 19 s |
| Golem Ancestral (16) | 81 s | 18 s | — | 24 s |
| Bruxa-Mãe (20) | **não venceu em 5 min** (parou em 39%) | 25 s (1 poção) | — | 17 s |
| Lich (25) | 63 s | 46 s (2 poções, vida mín. 14%) | 42 s (0 poções) | 30 s |
| Ciclope das Areias (28) | 148 s | 57 s (2 poções, vida mín. 17%) | 65 s (0 poções) | 32 s |
| Senhor das Chamas (30) | 87 s | **caiu** aos 45 s (chefe em 65%) | **caiu** aos 60 s (chefe em 55%) | 36 s |

Mais fatos medidos:

- O Guerreiro nunca correu perigo: vida mínima de 61% a 90%, nenhuma poção.
- Na luta com o Ciclope (148 s), o Guerreiro:
  - usou o Golpe Sísmico **1 vez** e o Giro 4 vezes;
  - tirou 72% do dano do ataque básico;
  - gastou o Vigor quase todo na Investida para alcançar o chefe.
- No Ciclope, o Arqueiro tirou 58% do dano das habilidades e o Mago, 66%.
- Habilidades usadas por minuto na luta do Ciclope:
  - Guerreiro: 13, e só 5 sem contar a Investida;
  - Mago: 35;
  - Arqueiro: 32.

## 3. Por quê (inferência, lendo o código)

1. **Arqueiro: a Destreza vale por quatro.**
   - Cada ponto de DES dá +2 de ATK ao Arqueiro, +0,6% de velocidade de ataque, +0,4% de crítico e +0,2% de esquiva (`04_systems.js:calcStats`; `01_data.js` CLASSES.arq `atkW`).
   - O Arqueiro ganha DES por nível e põe nela a maior parte dos pontos.
   - Por isso o dano dele cresce mais rápido que o das outras classes: no ataque básico é 1,3× o do Guerreiro no nível 1, 1,8× no nível 25 e 2× no nível 30.
   - No nível 10 ele ainda não é o melhor na caça: o Mago fez mais.
2. **Mago: a vida não acompanha o nível.**
   - O Mago ganha INT e ESP por nível, não VIT, e o tecido não dá vida.
   - O ataque dos monstros cresce 22% por nível (`03_combat.js:commonAtk`). A vida do Mago vai de 108 (nível 1) a 300 (nível 25), enquanto a do Arqueiro vai de 120 a 1.008.
   - Pouca vida também tira dano: golpe maior que 12% da vida tem 50% de chance de interromper a magia, e golpe menor atrasa a magia (`hurtPlayer`). Com 300 de vida, golpes acima de 36 já podem interromper. No Deserto, os golpes recebidos foram de 31 em média e chegaram a 73.
   - Isso, mais as pausas para tomar poção, ajuda a explicar por que o Mago rendeu 50% a mais no Deserto só com mais vida.
3. **Guerreiro: falta Vigor, não vida.**
   - O Vigor só vem de acertar golpes: +2 por golpe, até +4 com vários inimigos (`CAST.basic`).
   - Usar todas as habilidades custaria cerca de 9 de Vigor por segundo. Acertando sem parar, ele ganha uns 4,5 por segundo; andando, ganha só os 0,5 da recarga.
   - A Investida, que deveria aproximar, anda cerca de **4,9 m** (300 px/s por 0,26 s), mas o texto promete **7 m**.
4. **Bruxa-Mãe: defeito.** O tempo de recarga da cura dela é descontado **duas vezes** por quadro: uma em `boss_bruxa` e outra em `AI.healer`. Resultado:
   - ela recupera 4% da vida a cada ~6 s (o código pretendia 12 s) enquanto houver sapo vivo;
   - para quem bate devagar, a vida volta mais rápido do que cai.
5. **Chefes curtos demais.** Com equipamento comum, o Arqueiro vence os 6 chefes em 17 a 36 s; o Mago (como hoje) vence 5 em 18 a 57 s e cai no sexto.
   Tudo abaixo da meta de 1,5 a 4 min (aprovada em 10/12, item 11). A vida ×3,5 dos chefes (`BOSS_HP`) foi decidida antes das árvores de 3 ramos, da maestria e dos conjuntos.

---

## 4. Itens

### Item 1 — Arqueiro: Destreza rende menos nos níveis altos
**Você pediu:** "Equilibrar as classes" (o Arqueiro é o mais forte nos níveis altos).

**Como está hoje (fato):** cada ponto de DES dá, a todas as classes:
- +0,6% de velocidade de ataque;
- +0,4% de crítico;
- +0,2% de esquiva.

Ao Arqueiro, dá também +2 de ATK. Fica em `04_systems.js:calcStats`.

**O que entendi (inferência):** o Arqueiro deve continuar ágil e com crítico alto, mas não render quase o dobro das outras classes quando sobe de nível.

**Proposta:**
- Velocidade de ataque por ponto de DES: **0,6% → 0,3%**.
- Crítico por ponto de DES: **0,4% → 0,25%**.
- Não mudam: o ATK que a DES dá ao Arqueiro e a esquiva.
- **Efeito no ataque básico do Arqueiro (conta):**

  | Nível | Mudança | Vel. de ataque | Crítico |
  |---|---|---|---|
  | 1 | −3% | — | — |
  | 10 | −11% | — | — |
  | 25 | −20% | ×1,49 → ×1,24 | 72% → 60% |
  | 30 | −22% | — | — |

- Guerreiro e Mago quase não têm DES: o efeito neles fica abaixo de 1,5%.
- **Segundo passo, se não bastar:** se, depois de todos os itens, o Arqueiro ainda ficar mais de 25% acima da segunda classe na caça ou nos chefes, o ATK que a DES dá ao Arqueiro passa de 2 para 1,75 (cerca de −9% no nível 25).

**Suposições:**
- A medida é a caça e o chefe no Normal, com equipamento comum.
- O nível 1 não piora de forma perceptível (−3%).

**Riscos e como evitar:**
- Um Arqueiro já criado fica um pouco mais fraco a partir do nível 15. É só número; o save não muda. Aviso na lista de novidades.
- O crítico vindo de gemas e conjuntos continua igual. Inferência: o Arqueiro bem equipado ainda chega perto de 70% de crítico; equipamento comum é o pior caso.

**Conflito com decisão anterior:** nenhum.

**Como vou verificar:**
- Ficha teórica (`sheet.js`) antes e depois.
- Caça e chefes do robô (lista na seção 6).

**Tamanho:** pequeno — `04_systems.js:calcStats` e o texto de DES em `01_data.js:ATTRS`.

### Item 2 — Mago: vida que cresce com o nível
**Você pediu:** "Equilibrar as classes" (o Mago é o mais frágil).

**Como está hoje (fato):**
- O Mago ganha +1 INT e +1 ESP por nível (`01_data.js` CLASSES.mag `grow`).
- Vida: 108 no nível 1, 180 no 10, 300 no 25 e 340 no 30.
- Na caça gastou 3 poções a cada 4 min e caiu 1 vez nas Ruínas.
- Caiu diante do Senhor das Chamas.

**O que entendi (inferência):** o Mago deve continuar o mais frágil, mas não a ponto de cada golpe interromper a magia e de precisar de poção o tempo todo.

**Proposta:**
- O Mago passa a ganhar **+1 INT e +1 VIT por nível** (sai a ESP), como as outras classes, que ganham o atributo principal + VIT.
- **Vida:**

  | Nível | 1 | 10 | 20 | 25 | 30 |
  |---|---|---|---|---|---|
  | Hoje | 108 | 180 | 260 | 300 | 340 |
  | Com a mudança | 108 | 288 | 488 | 588 | 688 |

  No nível 25, a vida do Mago fica em 58% da do Arqueiro (hoje, 30%).
- **No nível 25 também mudam:**
  - DEF: 18 → 37;
  - RES: 123 → 94 (continua a maior das três);
  - Mana máxima: 947 → 864 (**corrigido na implementação**: a proposta dizia 875);
  - ATKM: 365 → 349, −4% (**faltava na proposta**: a ESP também dá 0,6 de ATKM por ponto). A medição do "Mago com +VIT" abaixo já incluía essa perda.
- A Barreira Arcana continua igual: 25% da vida, e cresce junto com a vida.
- **Medido com os mesmos atributos:**

  | | Deserto (nível 25) | Lich |
  |---|---|---|
  | Hoje | 4.078 XP/min, 3 poções | 46 s, 2 poções |
  | Com a mudança | 6.070 e 6.288 XP/min, nenhuma poção | 42 s, nenhuma poção |

**Suposições:**
- O Mago já criado muda sozinho: ganha a VIT dos níveis que já tem e perde a ESP de crescimento. Os pontos que você distribuiu continuam onde estão.

**Riscos e como evitar:**
- O Mago pode virar o melhor na caça. Os números medidos já empatam com o Arqueiro, e o Arqueiro baixa no item 1.
  - **Meta:** nenhuma classe mais de 25% acima da segunda.
  - Se o Mago passar disso, corto a Barreira para 20% antes de mexer no dano.
- O Senhor das Chamas ainda derrubou o Mago com 688 de vida.
  - **Meta:** o Mago vence o chefe final no Normal com até 3 poções.
  - Se não vencer, mostro o motivo medido (lava, Chamas Vivas ou anel de fogo) e proponho a correção, sem mexer em outra coisa por conta própria.

**Conflito com decisão anterior:** nenhum. A Barreira Arcana de 10/12 continua.

**Como vou verificar:**
- Ficha teórica.
- Caça e chefes (seção 6).
- O texto da classe na tela de criação e na ficha.

**Tamanho:** pequeno — `01_data.js` (crescimento e textos).

### Item 3 — Guerreiro: Vigor para usar as habilidades e uma Investida que alcança
**Você pediu:** "Equilibrar as classes".

**Como está hoje (fato):**
- O Guerreiro rende 63% a 66% da melhor classe na caça até o nível 21 e 41% a 45% no Deserto.
- Nos chefes leva de 1,8× a 4,6× o tempo do Arqueiro e não vence a Bruxa-Mãe.
- O Vigor vem só de acertar (+2 por golpe).
- A Investida anda ~4,9 m, embora o texto diga 7 m, e recarrega em 6 s.

**O que entendi (inferência):**
- O Guerreiro deve continuar o mais resistente e o mais lento para matar, mas sem ficar muito atrás.
- O que mais pesa é chegar perto e ter Vigor para as habilidades em área (Giro, Golpe Sísmico).

**Proposta (valores iniciais, medir com o robô):**
- **Vigor por golpe que acerta: 2 → 4.** O bônus por inimigo extra continua: +1 por inimigo, até +2.
- **Vigor ao apanhar: +2 por golpe recebido.** Só o Guerreiro. Combina com a linha de frente: quem segura a pancada carrega o Vigor.
- **Investida:**
  - passa a andar os **7 m** prometidos: 0,26 → 0,37 s a 300 px/s;
  - a imunidade passa de 0,32 para 0,43 s;
  - a recarga cai de **6 para 4 s**;
  - o custo continua 12.
- **Segundo passo, se não bastar:** se depois disso o Guerreiro ficar abaixo de 70% da melhor classe na caça, a FOR passa a dar 2,3 de ATK ao Guerreiro (hoje dá 2). Isso é cerca de +10% de dano no nível 25.
- Textos atualizados na passiva e na Investida.

**Suposições:**
- O Guerreiro continua sem a regeneração fora de combate das outras classes (a dele já é em combate).
- O Vigor máximo não muda.

**Riscos e como evitar:**
- **Golpe Sísmico atordoando sem parar:** contra chefe, o atordoamento já é 35% do normal. Vou medir quanto tempo o chefe passa atordoado. Meta: menos de 15% da luta.
- **Investida atravessando parede:** o avanço já para em parede (`moveEnt` + `hitWall`). Testar nas Ruínas e na Mina.
- **Guerreiro forte demais no Pesadelo:** conferir as quedas no Pesadelo (seção 6).

**Conflito com decisão anterior:** nenhum. Vida +20%, Firmeza e regeneração de 10/12 continuam.

**Como vou verificar:**
- Caça e chefes (seção 6).
- Quantas vezes cada habilidade foi usada.
- Distância da Investida medida em teste: 7 m = 112 px, ±10%.

**Tamanho:** pequeno — `03_combat.js` (Vigor, Investida) e `01_data.js` (textos).

### Item 4 — Bruxa-Mãe se cura em dobro (defeito)
- **Sintoma:** o Guerreiro bate na Bruxa-Mãe por 5 min e a vida dela volta de 59% para 99%.
- **Como reproduzir:** `boss.js esp normal pantano 20 boss 5`.
- **Causa:** o tempo de recarga da cura dela é descontado em `boss_bruxa` e de novo em `AI.healer` (`03_combat.js`), no mesmo quadro. Por isso:
  - a cura dela mesma (4% enquanto houver sapo vivo) sai a cada ~6 s, em vez de 12 s;
  - a cura nos sapos sai a cada ~3,5 s, em vez de 7 s.
- **Correção:** um tempo de recarga separado para cada cura, descontado uma vez só.
- **Se não bastar:** se o Guerreiro ainda não vencer em até 4 min, a Bruxa-Mãe deixa de recuar quando você chega perto (hoje recua a menos de ~4 m). Ela continua se teletransportando, fazendo chover veneno e chamando sapos.
- **Teste:** contar as curas em 60 s de luta (esperado: 5 ± 1 com sapos vivos) e o robô das 3 classes.
- **Tamanho:** pequeno — `03_combat.js`.

### Item 5 — Lutas contra chefes na meta de 1,5 a 4 min
**Você pediu:** faz parte do equilíbrio. Hoje dois terços das lutas acabam em menos de 1 min, e a meta foi aprovada em 10/12.

**Como está hoje (fato):**
- Vida dos chefes = vida base ×3,5 (`BOSS_HP`).
- Com equipamento comum, o Arqueiro vence em 17 a 36 s, o Mago (como hoje) em 18 a 57 s, caindo no Senhor das Chamas, e o Guerreiro em 33 a 148 s, sem vencer a Bruxa-Mãe (tabela da seção 2).

**O que entendi (inferência):** "chefe é luta de verdade, não morre em segundos" (perfil do dono).

**Proposta:**
- **Quando:** **depois** dos itens 1 a 4, meço de novo os 7 chefes de região × 3 classes.
- **O que muda:** uma vida própria para cada chefe, de forma que, com equipamento comum no nível do chefe (Normal):
  - a classe do meio leve cerca de 2 min;
  - nenhuma passe de 4 min;
  - nenhuma vença em menos de 1 min.
- **Quanto (estimativa):** a vida deve subir de **2 a 5 vezes**; mais nos chefes do começo (Mãe-Aranha, Golem, Bruxa-Mãe) e menos no Ciclope e no Senhor das Chamas, que já têm mais vida.
- **O Rei Gosma (primeiro chefe)** fica perto de 1,5 min.
- **O que não muda:**
  - o ataque dos chefes;
  - as fases;
  - o XP;
  - o saque;
  - o retorno em 10 min;
  - a vida dos mini-chefes: o teto de 40% continua calculado sobre a vida de hoje;
  - os chefes de masmorra. Eles serão medidos e anotados; mexer neles fica para outra rodada.

**Suposições:**
- A meta vale para o Normal.
- No Pesadelo a luta fica cerca de 2× mais longa, porque a vida é ×1,9.

**Riscos e como evitar:**
- **Luta longa vira mais dano recebido:** o Mago e o Arqueiro vão precisar desviar mais.
  - **Meta:** todas as classes vencem sem cair, com até 3 poções, no Normal.
  - Se uma classe cair num chefe, baixo a vida daquele chefe antes de mexer na classe.
- **Contratos e missões de chefe ficam mais demorados.** As recompensas de 4–5 estrelas foram feitas para lutas difíceis; não mexo nelas.
- **Mini-chefes:** conferir que a vida deles não mudou.

**Conflito com decisão anterior:** nenhum. A "vida ×3,5" de 6/12 passa a ser o ponto de partida de cada chefe. É a mesma intenção, a de chefe ser luta de verdade, com números de hoje.

**Como vou verificar:** robô contra os 7 chefes × 3 classes, antes e depois; tabela com tempo, quedas e poções.

**Tamanho:** médio — `03_combat.js` (vida por chefe) e testes.

### Item 6 — Robô de medição (testes)
- **O que muda nos testes:** passa para `tests/audit/` o que o estudo usou (`estudo-classes/auto2.js`):
  - builds que gastam todos os pontos;
  - habilidade-chave no uso;
  - equipamento comum do nível na caça e nos chefes;
  - Guerreiro que aguenta golpe comum e usa a Investida para chegar perto;
  - robô de chefe que ataca filactérios e ajudantes.
- **Por quê:** as próximas rodadas de equilíbrio medem o que o jogador faz, não as falhas do robô.
- **Script novo:** `tests/audit/classes.sh` roda a lista da seção 6 e gera a tabela.
- **Tamanho:** pequeno — só testes.

---

## 5. O conjunto

- **Direção dos itens:**
  - os itens 1, 2 e 3 aproximam as classes;
  - o item 4 corrige um defeito;
  - o item 5 alonga as lutas, e só faz sentido medido depois dos itens 1 a 4.
- **Saldo geral (inferência):**
  - o Arqueiro perde dano nos níveis altos;
  - o Mago ganha vida;
  - o Guerreiro ganha ritmo;
  - os chefes ganham vida.

  O jogo fica um pouco mais difícil para quem joga de Arqueiro e um pouco mais fácil para quem joga de Mago e de Guerreiro na caça. Os chefes ficam mais difíceis para todos.
- **Fases:**
  - A: robô (item 6).
  - B: classes e Bruxa-Mãe (itens 1–4), com medição.
  - C: vida dos chefes (item 5), com medição.
  - Depois: testes de regressão, auditoria independente, publicação, documento e envio ao `main`.

## 6. Como vou verificar (lista de conferência)

| Medição | Meta |
|---|---|
| Caça, robô, 4 min, **2 rodadas por caso**: Bosque 10, Ruínas 21, Deserto 25 × 3 classes | Em cada mapa, nenhuma classe abaixo de **70%** da melhor e nenhuma mais de **25%** acima da segunda; Mago com no máximo 1 queda por rodada |
| Chefes, robô, 5 poções, equipamento comum no nível do chefe: 7 chefes × 3 classes | Todas vencem **sem cair**, com até 3 poções; tempo entre 1 e 4 min, a classe do meio perto de 2 min |
| Campina nível 1, referência de 10/12 (Guerreiro 459, Mago 428, Arqueiro 497) | Nenhuma classe cai mais de 20% |
| Pesadelo, Deserto 25 × 3 classes | Registrar quedas (sem meta nova; comparar com hoje) |
| Bruxa-Mãe | Cura dela mesma a cada 12 s (teste) |
| Investida | Anda 7 m ±10% e para em parede |
| Regressão completa | Sem erros: correções, fases A–D, mapas, monstros, itens, save, nuvem, som, artefato |

**Fica para o iPhone (não dá para medir daqui):**
- a sensação da Investida mais longa;
- o Arqueiro atirando um pouco mais devagar nos níveis altos.

## 7. Decisões do dono

- **D1. Como equilibrar.**
  - (a) Baixar o Arqueiro nos níveis altos e subir Mago e Guerreiro — **recomendado**.
  - (b) Só subir Mago e Guerreiro. Ninguém perde força, mas o jogo fica mais fácil e os chefes ainda mais curtos.
- **D2. Chefes.**
  - (a) Ajustar a vida de cada chefe para a meta de 1,5 a 4 min, depois de equilibrar as classes; deve subir de 2 a 5 vezes — **recomendado**.
  - (b) Deixar para outra rodada.
- **Pergunta rápida (não muda a proposta):** qual classe você mais joga? Ajuda a saber quem vai sentir a mudança.

**Sugestão extra (opcional, fica fora se você não aprovar):** o Grito de Guerra passa a atrair os monstros a até 8 m, o "provocar" de um tanque. Ajuda o Guerreiro a juntar um grupo e usar o Giro.

## 8. Resultados (11/12/2026)

**Resumo para quem tem 1 minuto:**
- Os itens 1 a 6 e o Grito estão no jogo, e os números conferem com o texto aprovado (teste da rodada e auditoria). A regressão completa (17 testes) passou.
- Chefes no Normal: 5 de 7 dentro da meta. Fora dela: a Mãe-Aranha (o Mago caiu em 1 de 3 lutas) e o Senhor das Chamas (o Mago caiu em 4 de 7; o Arqueiro em 1 de 5).
- As duas correções testadas funcionaram com o Mago: com aviso nas poças, ele venceu 7 de 8 lutas na Mãe-Aranha (P1); com as fases 2 e 3 mais leves, venceu 4 de 4 no Senhor das Chamas (P2). Nenhuma das duas está no jogo: precisam do seu OK.
- Caça: o Bosque ficou na meta; as Ruínas e o Deserto não. Nas Ruínas, o Arqueiro perde mais no Escudeiro (o escudo bloqueia flecha de frente); a mira que ignora o Espectro (P4) não mudou o XP de forma clara.
- Difícil e Pesadelo: com a vida nova, o Mago e o Arqueiro caem na Mãe-Aranha; com o aviso nas poças, os dois venceram no Difícil (D3).
- Missões: o jogo libera cada chefe 1 a 3 níveis antes do nível dele; nesse nível, o Mago caiu em 2 de 7 chefes (D6).
- A auditoria independente listou 8 defeitos (um deles eu já tinha achado nas medições). Todos foram corrigidos e conferidos de novo. As decisões estão no fim desta seção.

**Como medi (fato):**
- Robô de `tests/audit` (item 6), no Normal salvo onde diz outra dificuldade, com equipamento comum do nível e 5 poções nos chefes.
- Scripts: `tests/audit/classes.sh`, `classes_resumo.py`, `bossfight.js` e `grind.js`.
- Experimentos que **não** entraram no jogo foram feitos com um arquivo carregado na página (`PV_PATCH`), sem mexer no código do jogo.
- A auditoria independente jogou com os próprios scripts, copiados para `tests/audit/auditoria_1211/`.

**Como ler os números (inferência):**
- Em reflexo, o robô é melhor que uma pessoa: decide a cada 33 ms e desvia de projéteis e áreas. Em estratégia, é mais simples: não aprende o padrão do chefe.
- Quando o robô cai, quem joga no iPhone provavelmente cai mais.
- A mesma luta repetida varia muito: de 61 a 169 s no Guerreiro contra o Senhor das Chamas. Por isso cada chefe teve 2 ou mais lutas onde houve dúvida.

### Item por item

| Item | Situação | Como foi verificado |
|---|---|---|
| 1. Destreza: 0,25% de crítico e 0,3% de velocidade de ataque por ponto | **Feito e verificado** | Teste da rodada (+2,5% e +3% com 10 pontos); auditoria (ficha sem pontos) |
| 1. 2º passo (Destreza → ataque 2 → 1,75) | **Não aplicado (desvio; decisão D5)** | A condição aconteceu em 1 de 7 chefes: no Senhor das Chamas o Arqueiro vence em 62 a 97 s e a 2ª classe em ~100 a 120 s. Na caça, não aconteceu |
| 2. Mago cresce Inteligência + Vitalidade | **Feito e verificado** | Nível 25 sem pontos: INT 33, VIT 28, vida 588; save antigo ganha a vida nova sozinho |
| 2. Barreira 25% → 20% se o Mago passar de 25% acima da 2ª | **Não feito (desvio; decisão D4)** | Condição aconteceu nas Ruínas (o Mago com 151% a 180% da 2ª, conforme a rodada). Ver "Desvios" |
| 2. Mago vence o Senhor das Chamas com até 3 poções | **Não cumprido** | 3 vitórias em 7 lutas. Motivo medido e proposta P2 |
| 3. Vigor +4 por golpe e +2 por golpe recebido | **Feito e verificado** | Teste: 4 / 2 / 0 (dano contínuo); auditoria: 1 a 4 alvos = +4 a +6 |
| 3. Investida de 7 m, recarga 4 s, para na parede | **Feito e verificado** | 112 a 115 px (7 m); 32 avanços contra parede na Mina e nas Ruínas, nenhum atravessou |
| 3. 2º passo (Força → ataque 2,3) | **Aplicado** | Sem efeito mensurável na caça (abaixo) |
| 3. Golpe Sísmico: chefe atordoado menos de 15% da luta | **Verificado** | 0% a 12% nas lutas de chefe |
| Sugestão extra: Grito atrai os monstros a até 8 m | **Feito e verificado** | Suposição registrada: "tudo" incluía a sugestão. Corrigido depois da auditoria: só os de corpo a corpo vêm; atiradores continuam atirando e monstro enraizado não anda |
| 4. Bruxa-Mãe: cura com recarga própria | **Feito e verificado** | Teste: 5 ± 1 curas em 60 s (antes ~10) |
| 4. 2º passo: a Bruxa-Mãe deixa de recuar | **Aplicado e verificado** | O Guerreiro levava 393 s. Teste novo: ela não se afasta e a bruxa comum continua recuando. Com vida ×3,8: 7 vitórias em 7 lutas |
| 5. Vida própria por chefe | **Feito; 5 de 7 chefes na meta** | Tabela abaixo |
| 6. Robô em `tests/audit` e `classes.sh` | **Feito** | O robô precisou de várias correções nas lutas de chefe (lista abaixo) |
| Seção 6: Campina nível 1 (nenhuma classe cai mais de 20%) | **Cumprida** | Nenhuma classe caiu. Versão final: 778 / 560 / 542 XP/min (Guerreiro / Mago / Arqueiro), contra 459 / 428 / 497 em 10/12 e 667 / 489 / 572 na versão anterior medida hoje com o mesmo robô |
| Seção 6: Pesadelo, Deserto 25 | **Registrado** (sem meta nova) | Quedas na versão final: Guerreiro 0, Mago 2, Arqueiro 0. Na versão anterior, com o mesmo robô: 0, 3 e 1 |
| Seção 6: regressão completa | **Feito e verificado** | 17 testes no build final, todos sem falha: troca de mapas com as 3 classes, todos os monstros, sistemas de itens, nuvem, som, salvar em arquivo, artefato, fases A, B e D, masmorras, correções e equilíbrio de 10/12 e de 11/12. Os únicos avisos são de desempenho do vídeo do navegador de teste, os mesmos do build anterior; o registro de erros do jogo ficou vazio |

### Vida dos chefes no Normal (fator sobre o ×3,5 de antes)

Tempo até vencer (s) · poções. Meta: classe do meio perto de 2 min, nenhuma acima de 4 min nem abaixo de 1 min, ninguém cai, até 3 poções.

| Chefe (nível) | Fator | Guerreiro | Mago | Arqueiro | Classe do meio | Meta |
|---|---|---|---|---|---|---|
| Rei Gosma (6) | 4,4 | 135 · 0 | 88 · 0 | 77 · 0 | 88 s | cumprida (meta própria: ~1,5 min) |
| Mãe-Aranha (12) | 3,2 | 91 · 0 | 59 · 1 / 61 · 3 / **caiu** aos 64 s | 64 · 1 | 64 s | **não**: Mago cai, e a luta é curta (P1) |
| Golem Ancestral (16) | 4,5 | 140 · 0 | 105 · 0 | 129 · 0 | 129 s | cumprida |
| Bruxa-Mãe (20) | 3,8 | 168 e 205 · 0 | 104 a 173 · 0 a 2 (3 lutas) | 113 e 140 · 0 e 1 | 152 s | cumprida |
| Lich (25) | 3,5 | 65 · 0 | 121 · 0 | 118 · 1 | 118 s | cumprida |
| Ciclope das Areias (28) | 1,9 | 217 · 0 | 105 · 0 | 95 · 0 | 105 s | cumprida (Guerreiro perto do limite de 4 min) |
| Senhor das Chamas (30) | 1,2 | 61 a 169 · 0 a 1 (4 lutas, nenhuma queda) | 3 vitórias em 7 | 4 vitórias em 5 | ~120 s | **não**: quedas (P2) |

- Antes (×3,5 de 6/12, já com os itens 1–4): de 17 a 122 s; dois terços das lutas abaixo de 1 min.
- Mini-chefes, caçadas e chefes de masmorra continuam com a vida de antes (teste da rodada e auditoria).
- O fator ficou entre 1,2 e 4,5, não "de 2 a 5" como eu estimei. O Ciclope e o Senhor das Chamas já tinham muita vida e ficaram abaixo de 2, como previsto. A Mãe-Aranha ficou baixa por causa das quedas do Mago.
- Bruxa-Mãe: o fator foi escolhido depois do fim do recuo. Com ×3,2 e sem recuo a luta ficava curta (67 a 93 s); com ×4,4 o Mago precisou de 3 poções.

### Chefes acima do nível do herói (missões da história)

As missões liberam cada chefe alguns níveis antes do nível dele, e o contrato de 5 estrelas também. A meta foi medida no nível do chefe; aqui está o Mago no nível da missão, a classe com menos vida.

| Chefe (nível) | Missão a partir do nível | Mago no nível da missão | Mago no nível do chefe |
|---|---|---|---|
| Rei Gosma (6) | 4 | venceu em 128 s, 0 poção | 88 s · 0 |
| Mãe-Aranha (12) | 9 | **caiu** aos 44 s (chefe em 64%); na luta do auditor, venceu em 85 s com 3 poções | 59 a 64 s; caiu em 1 de 3 |
| Golem Ancestral (16) | 13 | venceu em 148 s, 0 poção | 105 s · 0 |
| Bruxa-Mãe (20) | 18 | venceu em 259 s, 4 poções | 104 a 173 s · 0 a 2 |
| Lich (25) | 23 | **caiu** aos 163 s (chefe em 20%), 2 poções | 121 s · 0 |
| Ciclope das Areias (28) | 27 | venceu em 200 s, 0 poção | 105 s · 0 |
| Senhor das Chamas (30) | 29 | venceu em 193 s, 5 poções (vida mínima 7%) | 3 vitórias em 7 |

- Guerreiro no nível da missão: Rei Gosma (nível 4) em 170 s, 0 poção (auditor); Bruxa-Mãe (nível 18) em 337 s, 0 poção, acima do teto de 4 min.
- No nível da missão, as lutas do Mago ficam de 1,4 a 1,9 vez mais longas, e ele cai em 2 de 7 chefes. No Lich, o dano veio dos projéteis e do anel do Lich e das flechas dos esqueletos.
- O contrato de 5 estrelas oferece o chefe ainda mais cedo: a partir do primeiro nível da região (exemplo: a Bruxa-Mãe no nível 14).

### Chefes no Difícil e no Pesadelo (só medidos; a meta vale para o Normal)

Mãe-Aranha, nível 12 (vida no Difícil 29.232; no Pesadelo 38.304), com equipamento comum e 5 poções:

| Dificuldade | Guerreiro | Mago | Arqueiro |
|---|---|---|---|
| Difícil, hoje | venceu em 124 s · 0 | **caiu** aos 83 s (chefe em 26%) | **caiu** aos 90 s (chefe em 31%) |
| Difícil, com o aviso nas poças (P1) | — | venceu em 96 s · 0 | venceu em 124 s · 5 poções |
| Pesadelo, hoje | venceu em 146 s · 0 | **caiu** aos 57 s (chefe em 76%); auditor: caiu aos 52 s | **caiu** aos 55 s (chefe em 74%); auditor: caiu aos 62 s |
| Pesadelo, com o aviso nas poças (P1) | — | **caiu** aos 79 s (chefe em 47%) | venceu em 124 s · 4 poções |

- Rei Gosma no Pesadelo (nível 6): o Guerreiro venceu em 187 s, 0 poção (auditor).
- Bruxa-Mãe no Pesadelo (nível 20, 106.134 de vida), luta cortada em 8 min: o Guerreiro **não terminou** (chefe em 13%, sem cair); o Mago **não terminou** (chefe em 36%, 3 poções, sem cair); o Arqueiro **caiu** aos 339 s (chefe em 22%, 5 poções).
- Uma luta de cada; o resultado varia de uma luta para outra.

### Caça (XP por minuto, rodadas de 4 min)

| Mapa (nível) | Guerreiro: Força 2 / Força 2,3 | Mago | Arqueiro | Meta (≥ 70% da melhor; ≤ 125% da 2ª) |
|---|---|---|---|---|
| Bosque (10) | 1.681 / 1.590 | 1.580 (1 queda) | 1.519 | **cumprida** |
| Ruínas (21) | 3.709 / 3.101 | 5.589 | 2.787 | **não**: Arqueiro com 50% e Guerreiro com 55% do Mago; Mago com 180% da 2ª (151% com a Força 2) |
| Deserto (25) | 3.673 / 3.461 | 5.851 | 5.494 | **não**: Guerreiro com 59% do Mago |

- Antes desta rodada (estudo de 11/12): Bosque 1.514 / 2.285 / 1.913; Ruínas 2.617 / 4.170 / 3.973; Deserto 2.904 / 4.078 / 7.157.
- Variação entre duas rodadas iguais: até 40% (Guerreiro nas Ruínas: 2.879 e 4.539). Diferenças de menos de ~15% não são conclusivas.
- Força 2,3 no Guerreiro: média de 2 rodadas por mapa; ficou dentro da variação.
- Guerreiro na versão final (conferência depois das correções do Grito): Ruínas 2.780 e Deserto 3.450 XP/min, dentro da faixa das rodadas anteriores com Força 2,3 (3.101 e 3.461). No Deserto, o robô dele passou 67% do tempo andando entre os grupos.
- Mira automática que ignora o Espectro intangível (experimento P4; não está no jogo), Arqueiro nas Ruínas, na versão final: com a mudança, 4.458, 2.737 e 3.223 XP/min (média 3.473); sem ela, 2.651 e 3.515 (média 3.083). A diferença (+13%) fica dentro da variação entre rodadas. Com a mudança, o robô recebeu menos dano (332 a 825, contra 907 e 1.964) e não caiu (sem ela, 1 queda em 2 rodadas). Na mesma versão, o Mago fez 4.786: o Arqueiro sem a mudança ficou com 64% dele. No Guerreiro, a mesma mudança não fez diferença (2.803 contra 2.780).
- Barreira em 20% (experimento do item 2; não está no jogo): o Mago fez 5.213 XP/min nas Ruínas, contra 4.786 sem a mudança, na mesma versão do jogo. Nas duas rodadas ele quase não apanhou (0 e 46 de dano em 4 min): ali a Barreira nem chega a ser usada.

### Campina nível 1 (referência de 10/12: Guerreiro 459, Mago 428, Arqueiro 497)
Normal, 5 min de caça a partir do nível 1 (XP por minuto):

| Classe | Versão final (2 rodadas) | Versão anterior, mesmo robô, medida hoje (1 rodada) | Referência de 10/12 |
|---|---|---|---|
| Guerreiro | 760 e 796 (média 778) | 667 | 459 |
| Mago | 610 e 511 (média 560) | 489 | 428 |
| Arqueiro | 486 e 598 (média 542) | 572 | 497 |

- **Nenhuma classe caiu.** Contra a referência: +69%, +31% e +9%. Contra a versão anterior medida hoje: +17%, +15% e −5%.
- A maior parte da subida contra a referência é do robô, que melhorou nesta rodada: a versão anterior, jogada hoje, já fez 667, 489 e 572.
- **Inferência:** a parte que vem do jogo (+17% no Guerreiro e +15% no Mago) vem do Vigor por golpe (o Guerreiro usou 99 habilidades em 5 min) e da vida maior do Mago (188 no nível 5; antes 140). Com 1 rodada da versão anterior, diferenças de menos de ~20% não são conclusivas.
- Nenhuma queda em nenhuma rodada.

### Pesadelo, Deserto 25 (registro de quedas)
4 min de caça no Pesadelo, Deserto, nível 25 (XP por minuto · quedas), 1 rodada de cada:

| Classe | Versão final | Versão anterior, mesmo robô |
|---|---|---|
| Guerreiro | 3.063 · 0 quedas | 2.494 · 0 quedas |
| Mago | 4.824 · **2 quedas** (vida 588) | 5.435 · **3 quedas** (vida 300) |
| Arqueiro | 5.724 · 0 quedas | 6.004 · 1 queda |

- Quedas: 2 na versão final e 4 na anterior. O Mago ainda cai: antes das 2 quedas, os últimos golpes vieram da Toupeira de Areia (até 110), do Cuspidor de Areia, do Morcego Dourado e do Rex Cinzento (111). Na versão anterior, quase todos do Morcego Dourado (até 123).
- No Pesadelo, cada queda custa 10% do XP do nível: o Mago perdeu 8.810 de XP nas 2 quedas.
- Uma rodada de cada serve para registrar, não para concluir: no Normal, duas rodadas iguais variaram até 40%.

### Chefes de masmorra (só medidos; não mudaram)
Normal, equipamento comum do nível, 5 poções, uma rodada de cada (tempo na sala do chefe · quedas na masmorra inteira · poções · tempo da masmorra):

| Masmorra (nível do herói) · chefe | Guerreiro | Mago | Arqueiro |
|---|---|---|---|
| Toca dos Guaxinins (12) · Guaxinim-Rei | chefe em 69 s · 0 quedas · 0 poções · masmorra 166 s | chefe em 77 s · 0 quedas · 0 poções · masmorra 169 s | chefe em 51 s · 0 quedas · 2 poções · masmorra 135 s |
| Templo Esquecido (22) · Samurai Rubro | chefe em 61 s · 0 quedas · 0 poções · masmorra 234 s | chefe em 67 s · 0 quedas · 0 poções · masmorra 165 s | chefe em 38 s · 0 quedas · 1 poção · masmorra 181 s |
| Ninho do Tengu (29) · Tengu Rubro | chefe em 68 s · 0 quedas · 0 poções · masmorra 217 s | chefe em 111 s · 0 quedas · 3 poções · masmorra 233 s | chefe em 68 s · 0 quedas · 0 poções · masmorra 170 s |

- **As 3 classes venceram os 3 chefes, sem cair.**
- Na rodada anterior (10–11/12, com o robô e a versão daquela época), no Ninho do Tengu: Guerreiro 144 s, Arqueiro 88 s, e o **Mago não venceu** (6 quedas, 332 de vida). Agora o Mago venceu em 111 s, com 3 poções e 668 de vida. **Inferência:** a vida nova do Mago (item 2) foi o que mudou; o robô também mudou, então a comparação é aproximada.
- O Arqueiro continua o mais rápido, mas a distância caiu: antes ele vencia os chefes de masmorra de 2 a 4 vezes mais rápido; agora, de 1 a 1,8 vez.
- As lutas de chefe de masmorra ficaram curtas: de 38 s (Arqueiro contra o Samurai Rubro) a 111 s. A vida deles não mudou nesta rodada, como combinado; fica para outra rodada.

### Auditoria independente

**Veredito do auditor:** o código das mudanças está correto e fiel ao texto. As metas de chefe e de caça não foram todas cumpridas (as mesmas que estão acima). Relatório completo nos registros da sessão; scripts em `tests/audit/auditoria_1211/`.

| Achado | O que era | Situação |
|---|---|---|
| A3 | O `docs/` gerado antes do fim da rodada ainda tinha a Bruxa-Mãe recuando (393 s) | **Corrigido**: build final gerado depois de todas as mudanças |
| B6 | O Senhor das Chamas voltava com a vida cheia ao se recompor da divisão (achado nas minhas medições) | **Corrigido e verificado** |
| M1 | O Lich reiniciava (vida cheia) quando o Guerreiro perseguia os esqueletos ajudantes para fora da arena | **Corrigido e verificado**: acertar um ajudante a até 20 ladrilhos da casa do chefe conta como lutar com o chefe |
| M2 | Com o Grito, os atiradores paravam de atirar por 3 s (ficavam só andando até o herói) | **Corrigido e verificado**: o Grito só puxa os de corpo a corpo |
| M3 | Monstro enraizado andava quando provocado | **Corrigido e verificado** |
| B1 | Texto do Grito sem a duração e sem as exceções | **Corrigido**: "Provoca por 3 s os monstros comuns a até 8 m: os de corpo a corpo vêm até você (chefes e mini-chefes não)" |
| B2 | O tiro da Bruxa-Mãe saía mirado no herói, não na linha avisada (sem o recuo, colada, não dava para desviar) | **Corrigido e verificado**: sai na linha avisada; a bruxa comum continua mirando no herói |
| B5 e B7 | Ficha: regeneração genérica; depois o texto novo quebrava em 5 linhas no celular | **Corrigido e verificado**: o valor cabe numa linha e a regra do Vigor e do Foco está na nota abaixo da tabela |
| B3 | O Vigor ganho ao apanhar conta golpes de 1 de dano | Só registro: não dá vantagem que importe |
| B4 | "Aviso na lista de novidades" virou um aviso de 5 s, porque o jogo não tem lista de novidades | Só registro |
| A1, A2, A4, M4, M5, M7 | Quedas na Mãe-Aranha e no Senhor das Chamas, Pesadelo, Barreira, 2º passo do Arqueiro, chefes no nível da missão | **Decisões suas** (abaixo) |
| M6 | O robô joga como especialista: quedas dele são o melhor caso | Registrado; levado em conta nas propostas |

### Defeitos encontrados nas medições e corrigidos
- **Senhor das Chamas voltava com a vida cheia ao se recompor (B6).** Ele fica 12 s dividido em 3 chamas, invisível e imune, e esse tempo contava como "12 s sem ser acertado". Se o herói estivesse a mais de 15 ladrilhos da casa do chefe nessa hora, a luta reiniciava. O robô do Guerreiro levou o chefe a 19% e ele voltou a 100%.
  - **Correção:** a contagem recomeça quando ele se recompõe. A regra de 6/12 continua: só reinicia se o herói ficar fora da arena 6 s sem acertá-lo.
  - **Teste** (`equilibrio_2026-12-11.js`, 8c): no build anterior ele reinicia na hora; no novo, só depois de 6,2 s fora da arena.
- **Lich e esqueletos ajudantes (M1):** o robô do Guerreiro levou 296 s com 2 reinícios. A causa é que só o chefe fica preso à arena; os ajudantes atraem o herói para fora. **Correção:** acertar um ajudante perto da arena conta como lutar com o chefe. **Teste** (8d): ajudante a 5 ladrilhos zera a contagem; a 25, não.

### Robô de medição: o que estava errado nas lutas de chefe (fato)
Cada defeito abaixo fazia uma classe parecer pior do que é. Todos foram corrigidos antes da tabela final (detalhes no `HISTORICO.md`):
- **Saía da arena e o chefe reiniciava:** atrás de ajudantes, de Investida ou fugindo do anel de fogo (o Lich chegou a 424 s com 4 reinícios).
- **Anel de fogo:**
  - sem limite, a fuga saía da arena;
  - com limite de 190 px, não escapava do anel do Senhor das Chamas: o dano do anel subiu de 135 para 1.112 e o Arqueiro caiu.
- **Lich com filactérios vivos:** o Guerreiro batia nos esqueletos e ficava até 85 s sem tirar vida do Lich.
- **Mago contra o Senhor das Chamas (tipo Fogo):** abria com Meteoro e Inferno, que também são de fogo e fazem metade do dano.

### Desvios e decisões para você

**Mãe-Aranha (item 5; auditoria A1): o Mago cai.**
- Com ×3,2, o Mago venceu 2 de 3 lutas: 59 s com 1 poção e 61 s com 3 poções (vida mínima 11%). Na outra, caiu aos 64 s com o chefe em 17%.
- **Motivo medido:** 68% a 95% do dano que ele recebe é o veneno das poças. Elas nascem embaixo do herói, de 7 em 7 s, sem aviso.
- Baixar a vida não resolve: a luta já está no piso de 1 min.
- Com um aviso de 0,8 s antes de cada poça (experimento): **com o aviso, o Mago venceu 7 de 8 lutas**: 2 de 2 com a vida de hoje (×3,2: 60 e 63 s, 0 e 1 poção), 2 de 2 com ×4,0 (79 e 85 s, 2 e 1 poções) e 3 de 4 com ×4,65 (94 a 104 s; a queda com 4 poções). Sem o aviso e com ×4,65, ele tinha caído nas 6 lutas. Com ×4,0 e o aviso, o Arqueiro venceu 2 de 2 (101 e 82 s, 2 e 3 poções) e o Guerreiro 1 de 1 (128 s, 0 poção).
- **Proposta P1** (abaixo).

**Senhor das Chamas (item 2; auditoria A2): o Mago cai.**
- Todas as lutas com ×1,2: **Mago 3 vitórias e 4 quedas em 7** (uma vitória com 4 poções). **Arqueiro 4 vitórias e 1 queda em 5** (uma vitória com 5 poções). Guerreiro 4 vitórias em 4.
- **Motivo medido:**
  - todas as quedas foram nas fases 2 e 3, quando o cone passa de 3 para 5 bolas de fogo e entram a lava embaixo do herói e as Chamas Vivas;
  - nos segundos antes de cada queda, o dano veio das bolas de fogo do cone (~45%), da lava (~25%) e do anel (~23%);
  - na luta inteira, a queimadura é a maior fonte do Mago (47%): cada bola de fogo e cada poça de lava queimam por 3 s;
  - nas quedas sobrou poção: a recarga é de 12 s e, na fase 2, o Mago perde ~40 de vida por segundo.
- **Tirar só a queimadura dos golpes não resolveu** (experimento, 6 lutas): Mago 2 vitórias em 3, uma delas com 4 poções; Arqueiro 1 vitória em 3.
- **Baixar a vida não resolve:** o Mago caiu com o chefe entre 15% e 69%, e com menos vida o Arqueiro venceria em menos de 1 min.
- Experimento com as fases 2 e 3 mais leves (cone de 3 bolas e lava a cada 12 s): **o Mago venceu 4 de 4** (120 a 156 s, 0 a 2 poções, vida mínima de 20% a 47%). O Arqueiro venceu 4 de 5 (77 a 86 s), o mesmo que sem o experimento: 1 queda e uma vitória com 4 poções. No Arqueiro, o anel de fogo foi de 24% a 46% do dano recebido e a queimadura de 27% a 37%.
- **Proposta P2** (abaixo).

**Pesadelo (auditoria A4): decisão D3.**
- A vida nova vale para todas as dificuldades, e o Pesadelo multiplica por 1,9. A especificação aprovada já previa isso ("no Pesadelo a luta fica cerca de 2× mais longa"). O que não estava previsto:
  - com equipamento comum, o Mago e o Arqueiro caem na Mãe-Aranha já no Difícil;
  - a Bruxa-Mãe passa de 8 min no Pesadelo.
- Com o aviso nas poças (P1), o Mago e o Arqueiro venceram no Difícil, e o Arqueiro venceu no Pesadelo; o Mago ainda caiu no Pesadelo, mais tarde (79 s em vez de 57 s).
- **Decisão D3:** (a) manter a vida nova em todas as dificuldades e medir de novo depois do P1 — **recomendado**: o problema medido é sobreviver às poças, e com equipamento melhor (aprimorado, conjunto, gemas) as lutas encurtam. (b) No Difícil e no Pesadelo, o chefe fica com a vida do Normal e só o dano sobe: as lutas ficam com a duração do Normal.

**Barreira do Mago (item 2; auditoria M4): não cortei para 20% — decisão D4.**
- **Condição:** aconteceu nas Ruínas, em todas as medições: o Mago ficou com 151% a 180% da 2ª classe (155% nas rodadas da versão final).
- **Motivo (inferência apoiada na medição):** a vantagem dele ali vem do elemento. Os monstros das Ruínas são do tipo Sombra, e o ataque arcano faz +25% neles. A Barreira protege; não aumenta o dano. Cortá-la deixaria o Mago mais frágil nos chefes, onde ele já cai, sem baixar o XP dele na caça.
- Medição (fato): com a Barreira em 20%, o Mago fez 5.213 XP/min nas Ruínas, contra 4.786 sem a mudança, na mesma versão. Nas duas rodadas ele recebeu 0 e 46 de dano em 4 min. O corte não muda a caça dele ali; só o deixaria mais frágil nos chefes.
- O auditor concorda com o mérito, mas lembra que é desvio de regra aprovada.
- **Decisão D4:** (a) manter a Barreira em 25% — **recomendado**; (b) cortar para 20%, como no texto aprovado.

**2º passo do Arqueiro (item 1; auditoria M5) — decisão D5.**
- A condição (Arqueiro mais de 25% acima da 2ª classe) aconteceu em 1 de 7 chefes: o Senhor das Chamas. Lá a vida ficou em ×1,2 justamente para o Arqueiro não vencer em menos de 1 min.
- Na caça o Arqueiro está abaixo do Mago nos 3 mapas, e em último nas Ruínas.
- Aplicar o corte (ataque por Destreza 2 → 1,75) tiraria cerca de 9% do ataque dele no nível 25 (conta da especificação), em todo o jogo, por causa de um chefe. Não apliquei.
- **Decisão D5:** (a) não aplicar — **recomendado**; (b) aplicar, como no texto aprovado.

**Chefes no nível da missão (auditoria M7):** no nível da missão, o Mago caiu em 2 de 7 chefes (Mãe-Aranha e Lich), e a Bruxa-Mãe passou de 4 min para o Mago (259 s) e para o Guerreiro (337 s). A meta foi medida no nível do chefe, mas o jogo libera a luta antes. **Decisão D6:** (a) mostrar na missão e no contrato de chefe o nível recomendado (o nível do chefe), sem bloquear ninguém — **recomendado**; (b) subir o nível mínimo dessas missões para o nível do chefe; (c) deixar como está.

**Ruínas: o Arqueiro com 50% a 64% do Mago.**
- O Escudeiro bloqueia 85% do dano físico de frente, e o Espectro fica imune a dano físico 2,5 s a cada 5,7 s. A magia passa pelos dois.
- Por isso o Mago faz nas Ruínas quase o mesmo XP que no Deserto (5.589 e 5.851), e as outras classes caem.
- **A maior diferença está no Escudeiro (fato):** em 4 min, o Mago derrubou 65 Escudeiros; o Arqueiro, de 11 a 23 por rodada.
- A mira automática que ignora o Espectro intangível (experimento) não mudou o XP de forma clara: ver a caça acima e a proposta P4.
- O Tiro Perfurante quebra a guarda do Escudeiro por 2 s, mas o robô não o usa de propósito nele. **Inferência:** um jogador que faça isso deve render mais que o robô ali.
- **Próximo passo (não feito):** medir o Arqueiro usando o Tiro Perfurante no Escudeiro antes de mexer em números.

### Propostas (não estão no jogo; precisam do seu OK)
- **P1. Mãe-Aranha:** (a) um aviso de 0,8 s antes de cada poça de veneno (um círculo verde no chão, como a chuva de veneno da Bruxa-Mãe) e vida ×4,0 (hoje ×3,2). No teste, as 3 classes venceram as 5 lutas, sem cair e com até 3 poções; a classe do meio passa de ~64 s para ~90 s — **recomendado**. (b) Só o aviso, com a vida de hoje. (c) Deixar como está.
- **P2. Senhor das Chamas:** (a) nas fases 2 e 3, o cone continua com 3 bolas de fogo (hoje 5) e a lava cai a cada 12 s (hoje 9). No teste, o Mago venceu 4 de 4, com até 2 poções — **recomendado**. (b) Deixar como está (Mago: 3 vitórias em 7). Nos dois casos o Arqueiro fica igual: 4 vitórias em 5, com 1 a 5 poções.
- **P3. Rei Gosma:** o círculo do pouso some 0,5 s antes do impacto (o pulo leva 0,5 s depois do aviso). Quando o círculo some, parece que o golpe já passou, e quem volta para dentro é atingido. (a) deixar o círculo visível até o impacto — **recomendado**; (b) deixar como está.
- **P4. Mira automática do Arqueiro e do Guerreiro:** ignorar o Espectro enquanto ele está intangível, se houver outro alvo. No teste, o XP não mudou de forma clara (+13%, dentro da variação), mas o robô apanhou menos e não caiu. **Opinião:** vale como conforto no toque, porque a flecha deixa de ir para quem não pode ser ferido; não resolve o equilíbrio das Ruínas. (a) aplicar como conforto — **recomendado**; (b) não aplicar.
- **P5. Guerreiro em mapas abertos (Deserto):** o problema é a caminhada entre os grupos, não o dano. A Força 2,3 não mudou a caça de forma mensurável. Sugestão para outra rodada: um passo de corrida no Vigor, ou a Investida com recarga menor fora de combate.

**Como responder:** "ok" aceita todas as opções recomendadas (P1 a, P2 a, D3 a, D4 a, D5 a, D6 a, P3 a, P4 a). Ou responda só o que quiser mudar, por exemplo "D4 b, P4 b".

## 9. Decisões aplicadas (11/12/2026)

**Resposta do dono (11/12/2026):** "Aceito as recomendadas".

| Decisão | Escolha | O que muda no jogo |
|---|---|---|
| P1. Mãe-Aranha | (a) | aviso de 0,8 s (círculo verde) antes de cada poça de veneno; vida ×4,0 (antes ×3,2) |
| P2. Senhor das Chamas | (a) | fases 2 e 3: cone de 3 bolas de fogo (antes 5) e lava a cada 12 s (antes 9) |
| D3. Chefes no Difícil e no Pesadelo | (a) | nada no código: a vida nova continua em todas as dificuldades; medir de novo depois do P1 |
| D4. Barreira do Mago | (a) | nada: continua em 25% |
| D5. Ataque do Arqueiro | (a) | nada: a Destreza continua dando 2 de ataque ao Arqueiro |
| D6. Missões de chefe | (a) | nível recomendado (o nível do chefe) na missão, no painel de missões e no contrato de chefe; não bloqueia |
| P3. Rei Gosma | (a) | o círculo do pouso fica visível até o impacto |
| P4. Mira do Guerreiro e do Arqueiro | (a) | a mira automática ignora o Espectro intangível quando há outro alvo |

P5 (Guerreiro em mapas abertos) era sugestão para outra rodada, sem opção recomendada: continua pendente.

### Conferência das mudanças (build `pedravale2-1b2bbd271b`)

Teste novo `tests/audit/decisoes_2026-12-11.js`: **13 de 13 conferências OK**.
- P1: a Mãe-Aranha tem 25.200 de vida (4,0 × a vida de base); os 2 círculos verdes aparecem 0,8 s antes das poças.
- P2: na fase 2, 8 tiros seguidos, todos de 3 bolas; o aviso do cone tem a largura do cone de 3 bolas; lava a cada 12 s.
- P3: o círculo do pouso ficou na tela nos 30 quadros do pulo e sumiu no impacto.
- P4: o Arqueiro e o Guerreiro miram outro monstro enquanto o Espectro está intangível, e miram no Espectro quando ele é o único alvo; o Mago continua mirando nele.
- D6: o diálogo da missão mostra "Nível recomendado: 12 (você está no 9)"; a etiqueta aparece no painel de missões e no contrato de chefe; nenhum erro na página. Capturas em `tests/audit/shots/d6_*.png`.

Regressão: **18 de 18 testes passaram** (troca de mapas nas 3 classes, todos os monstros, itens, nuvem, som, salvar em arquivo, artefato, fases A, B e D, masmorras, correções e equilíbrio de 10/12 e de 11/12). Nenhum erro do jogo; só avisos de desempenho do navegador de teste.

Auditoria independente: não rodei nesta etapa, porque as mudanças são pequenas (a skill pede auditoria em mudança grande). O teste novo confere cada decisão no jogo.

### Chefes no Normal com as decisões (nível do chefe, equipamento comum, 5 poções)

Tempo até vencer (s) · poções. Meta: classe do meio perto de 2 min, nenhuma abaixo de 1 min nem acima de 4 min, ninguém cai, até 3 poções.

| Chefe (nível) | Guerreiro | Mago | Arqueiro | Classe do meio | Meta |
|---|---|---|---|---|---|
| Rei Gosma (6), ×4,4 | 159 · 0 | 91 e 93 · 0 | 72 e 75 · 0 | 92 s | cumprida (meta própria: ~1,5 min) |
| Mãe-Aranha (12), ×4,0 e aviso nas poças | 103 e 123 · 0 | 79, 79 e 87 · 0 | 70 e 71 · 0 | ~80 s | **em parte:** ninguém caiu e ninguém usou poção (antes o Mago caía em 1 de 3); a classe do meio subiu de 64 s para ~80 s, ainda longe de 2 min |
| Senhor das Chamas (30), ×1,2 e fases 2 e 3 mais leves | 50, 59 e 69 · 0 (mais 1 luta com reinício, abaixo) | **4 vitórias em 6:** 129 a 143 s, 0 a 2 poções; caiu aos 86 e aos 91 s | 64, 76 e 96 · 0, 2 e 4 | 76 s | **não:** o Mago caiu 2 vezes, e o Guerreiro venceu em menos de 1 min em 2 de 3 lutas |

- Rei Gosma: o Mago e o Arqueiro não foram atingidos nenhuma vez; a vida do Guerreiro não baixou de 98%.
- Senhor das Chamas, 4ª luta do Guerreiro (141 s): aos 70 s o robô ficou 6 s fora da arena sem acertar o chefe, e o chefe voltou com a vida cheia (estava em 39%). Essa luta fica fora da conta.
- Mago no Senhor das Chamas: no experimento que levou à P2, com as mesmas regras, ele tinha vencido 4 de 4. Somando, **8 vitórias em 10**. Antes da P2: 3 em 7.
- A P2 também encurtou as lutas do Guerreiro: eram de 61 a 169 s e agora são de 50 a 69 s. No experimento da P2 eu medi o Mago e o Arqueiro, mas não o Guerreiro, e por isso a proposta não avisou. **Inferência:** com 3 bolas de fogo em vez de 5, o robô do Guerreiro fica colado no chefe o tempo todo.

**Por que o Mago ainda cai no Senhor das Chamas (fato, registros do robô):**
- As 2 quedas foram nas fases 2 e 3, com o chefe em 57% e em 44%, depois de 1 e 2 poções.
- Nas 6 lutas do Mago, a queimadura foi a maior fonte de dano (de 41% a 93% do total). Cada bola de fogo e cada poça de lava queimam por 3 s.
- Últimos golpes antes de cada queda: na primeira, 5 bolas de fogo do cone (49 a 64 cada), 1 anel de fogo, 1 toque de lava e 1 golpe de Chama Viva; na segunda, 6 toques de lava em 5 s (17 a 19 cada) e 2 bolas de fogo.

### Experimentos no Senhor das Chamas (não estão no jogo)

| Experimento | Guerreiro | Mago | Arqueiro |
|---|---|---|---|
| Lava durando 8 s (hoje 12) | — | **não ajudou:** 1 vitória em 4 (140 s, com as 5 poções); caiu aos 76, 83 e 131 s | — |
| Defesa física 50 (hoje 12); a resistência mágica fica em 24 | 70 e 87 · 0 | não muda: todo o dano do Mago é mágico | 77, 88 e 134 · 0, 1 e 4 (5 vitórias em 5 com o Guerreiro) |
| Peças comuns aprimoradas a +6, sem gemas nem conjunto | — | **2 vitórias em 2:** 89 e 90 s · 0 (numa delas, sem levar nenhum golpe) | — |

- Com a defesa 50, a classe do meio passaria de 76 s para ~88 s (o Arqueiro), e nenhuma luta ficaria abaixo de 1 min.
- Com as peças +6, o Mago fica com 34% mais ataque mágico (521 contra 390) e mais resistência (133 contra 103); a vida não muda (688).

### Chefes no Difícil e no Pesadelo (decisão D3; só medidos, 1 luta de cada)

Mãe-Aranha, nível 12, ×4,0 e aviso nas poças (vida no Difícil 36.540; no Pesadelo 47.880):

| Dificuldade | Guerreiro | Mago | Arqueiro |
|---|---|---|---|
| Difícil, equipamento comum | venceu em 158 s · 0 | **caiu** aos 117 s (chefe em 15%, 4 poções) | **caiu** aos 88 s (chefe em 40%, 1 poção) |
| Difícil, peças +6 (experimento) | — | venceu em 102 s · 2 | venceu em 85 s · 2 |
| Pesadelo, equipamento comum | venceu em 193 s · 0 | **caiu** aos 62 s (chefe em 77%, 1 poção) | **caiu** aos 127 s (chefe em 35%, 3 poções) |
| Pesadelo, peças +6 (experimento) | — | **caiu** aos 42 s (chefe em 70%) | **caiu** aos 58 s (chefe em 66%, 1 poção) |

Senhor das Chamas no Difícil (vida 127.890), equipamento comum: o Guerreiro venceu em 86 s · 0; o Mago **caiu** aos 110 s (chefe em 56%; 54% do dano veio da chuva de meteoros); o Arqueiro venceu em 167 s · 4 poções.

- Com ×3,2 e o aviso (experimento da seção 8), o Mago e o Arqueiro tinham vencido a Mãe-Aranha no Difícil. Com ×4,0 os dois caíram. **Inferência:** a vida maior da P1 deixa a luta 25% mais longa, e no Difícil isso pesa.
- A premissa da D3 ("com equipamento melhor as lutas encurtam") **se confirmou no Difícil**: com as peças +6, o Mago e o Arqueiro venceram. **No Pesadelo, não:** no nível do chefe, os dois caíram mesmo com as peças +6. No Pesadelo, o Mago tem 328 de vida no nível 12, e cada disparo da Mãe-Aranha tira ~48.
- A D3 está decidida e não se reabre; os números ficam registrados para você.

### Caça nas Ruínas (P4; nível 21, Normal, rodadas de 4 min)

| Classe | Seção 8 (sem a P4) | Agora (com a P4) |
|---|---|---|
| Guerreiro (Força 2,3) | 3.101 | 4.573 e 3.115 |
| Mago | 5.589 | 6.029 |
| Arqueiro | 2.787 | 2.964 e 3.307 |

- Meta (≥ 70% da melhor; ≤ 125% da 2ª): **continua não cumprida**. Pelas médias, o Arqueiro faz 52% do XP do Mago e o Guerreiro 64% (antes, 50% e 55%); o Mago faz 157% da 2ª classe.
- A P4 entrou como conforto e não mudou o quadro, como a proposta previa. A diferença nas Ruínas continua no Escudeiro (ver a seção 8).

### Desvios e propostas para você (não estão no jogo; precisam do seu OK)

Pela regra aprovada, no chefe final eu mostro o motivo medido e proponho, sem mexer por conta própria.

- **P6. Guerreiro e Arqueiro rápidos no Senhor das Chamas:** (a) defesa física do Senhor das Chamas de 12 para 50. No experimento, o Guerreiro venceu em 70 e 87 s e o Arqueiro de 77 a 134 s, sem cair; o Mago não muda — **recomendado**. (b) Deixar como está (Guerreiro de 50 a 69 s).
- **P7. Mago no Senhor das Chamas:** (a) deixar como está. Com equipamento comum ele vence 8 de 10; com as peças +6 venceu 2 de 2, sem poção. A meta "ninguém cai" fica sem cumprir no chefe final com equipamento comum — **recomendado**. **Opinião:** é a luta mais difícil do jogo, e cair às vezes com o equipamento mais fraco combina com o desafio que você pediu. (b) Eu procuro outra mudança nas fases 2 e 3 e meço antes de propor. A lava de 8 s não serviu; as próximas candidatas são o cone no ritmo da fase 1 e uma queimadura mais curta.

**Como responder:** "ok" aceita as duas recomendadas (P6 a, P7 a). Ou responda só o que quiser mudar, por exemplo "P6 b".

**Não dá para conferir daqui:** como os avisos novos aparecem e se sentem no iPhone, no toque. O robô é um jogador aproximado: desvia pior que uma pessoa em umas coisas e melhor em outras, e cada luta varia bastante. Por isso uso várias lutas por classe e digo quantas foram.

### Decisões P6 e P7 (11/12/2026)

**Resposta do dono:** "aceito tudo" (P6 a, P7 a).

| Decisão | Escolha | O que muda no jogo |
|---|---|---|
| P6. Defesa do Senhor das Chamas | (a) | defesa física de 12 para 50 (`MOBS.senhor_chamas.def`); a resistência mágica continua 24, então o Mago não muda. Os fragmentos da fase 3 (Chamas) não mudam |
| P7. Mago no Senhor das Chamas | (a) | nada: o Mago fica como está |

**Conferência (build `pedravale2-1710339a3b`):**
- Teste das decisões com a conferência da P6: **14 de 14 OK** (o chefe nasce com defesa 50 e resistência 24).
- Regressão: **7 de 7 testes passaram**. Foram as decisões, a troca de mapas, todos os monstros, o artefato, a fase B (Senhor das Chamas e Cratera), as correções e o equilíbrio de 11/12. Escolhi o conjunto pelo tamanho da mudança: um número de um chefe.

**Senhor das Chamas no Normal com a P6** (nível 30, equipamento comum, 5 poções; tempo até vencer em s · poções):

| Classe | Antes da P6 | Experimento (defesa 50) | Com a P6 no jogo |
|---|---|---|---|
| Guerreiro | 50, 59 e 69 · 0 | 70 e 87 · 0 | 73 e 79 · 0 |
| Arqueiro | 64, 76 e 96 · 0, 2 e 4 | 77, 88 e 134 · 0, 1 e 4 | 84 e 104 · 0 e 3 |
| Mago | 4 vitórias em 6 (129 a 143 s) | não muda | não muda (P7; não medi de novo, porque todo o dano dele é mágico) |

- Nenhuma luta do Guerreiro ou do Arqueiro ficou abaixo de 1 min (9 lutas, todas vencidas). A classe do meio passou de 76 s para ~88 s (o Arqueiro).
- Continua fora da meta, como você aceitou na P7: o Mago cai em ~2 de 10 lutas com equipamento comum. Também fica fora: a classe do meio segue abaixo de 2 min, e o Arqueiro usou 4 poções em 1 de 5 lutas.
