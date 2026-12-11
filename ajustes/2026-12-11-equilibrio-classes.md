# Equilíbrio das classes nos níveis altos (11/12/2026)

**Pedido do dono:** "Equilibrar as classes". Foi a resposta à minha pergunta no fim da rodada de conteúdo: "Fazemos a próxima rodada de
equilíbrio entre as classes (Arqueiro forte, Mago frágil)?".

**Estado:** **aprovada pelo dono em 11/12/2026** ("pode implementar tudo"): itens 1 a 6, **D1 (a)** e **D2 (a)**.
Suposição registrada: "tudo" inclui a sugestão extra do Grito de Guerra (atrair os monstros a até 8 m). A pergunta rápida
(qual classe o dono mais joga) ficou sem resposta; não muda a proposta.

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
