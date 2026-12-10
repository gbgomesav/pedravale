# Ajustes de 10/12/2026 — correções e otimizações da avaliação MMORPG

Estado: **pedido direto do dono em 10/12/2026** ("implemente todas as correções apresentadas e inicie a implementação das otimizações").
Esse pedido explícito dispensa a espera de OK do passo 5 da skill `pedravale-ajustes`. Mesmo assim, os itens que batem em decisões já tomadas não foram alterados.
Origem: relatório do agente especialista em MMORPG, de 6/12/2026 (artefato "Pedravale — avaliação MMORPG").
Legenda: *fato* = lido no código ou medido no jogo; *inferência* = dedução; *opinião* = recomendação.

**Atenção (fato):** o relatório avaliou a versão anterior às rodadas de 11 e 10 ajustes de 6/12. Antes de mexer, cada achado foi conferido de novo na versão atual (`main` 91dff89).

## Erros (B1–B18)

| ID | Situação na versão atual | O que foi feito | Como foi verificado |
|---|---|---|---|
| B1 contrato "NaN XP · undefined ouro" | já corrigido na rodada de 10 itens | — | `correcoes_2026-12-10.js` (b7_painel sem NaN/undefined) |
| B2 trocar para Pesadelo antes de entregar pagava +78% | existia | contrato e missão guardam a dificuldade ao gerar/aceitar (`c.diff`, `a.diff`); paga pela **menor** entre a de aceitar e a de entregar (`payDiff`). Saves antigos sem o campo usam a dificuldade atual | teste: Fácil 468 de ouro → trocou para Pesadelo → continua 468 |
| B3 diárias viravam "derrote chefe/mini-chefe" | existia (`genContract(mult)` perdia `st` e `daily`) | recursão passa `st, daily` | 3.000 diárias no nível 13: 0 de chefe ou mini-chefe |
| B4 mini-chefes com 2–3× a vida do chefe | já corrigido (mini ≤ 40% da vida do chefe) | — | leitura `03_combat.js:makeMob` |
| B5 ataque do chefe não escalava | já corrigido (1,25 × comum mais forte) | — | leitura `mobStats` |
| B6 HUD da sequência mostrava o dobro | existia | HUD mostra `min(15, n−1)%` | sequência ×10 → "+9% XP" |
| B7 missão mostrava 30 XP e pagava 45 | existia | `questPay(q, a)`: mesma conta no painel e na entrega | painel mostra 45 XP |
| B8 mini/chefe voltava curando 40%/s | não se aplica: decisão do dono de 6/12 (monstros não voltam nem curam; mini nunca desiste; chefe mantém a arena) | — | — |
| B9 save danificado aparecia como "vazio" e era sobrescrito | existia | a cada salvamento guarda o último save bom (`_bak`); se o principal quebrar, carrega a cópia e avisa; espaço com dado ilegível aparece "danificado", não conta como livre; apagar remove a cópia | teste: corrompe o save → recupera da cópia, espaço segue ocupado |
| B10 mapa dizia que o chefe volta em 4 min (são 10) | existia | usa `BOSS_RESPAWN` e mostra os minutos | "volta em 5 min" após 5 min |
| B11 bônus da sequência diária sem teto | existia | teto em 7 dias (350 de ouro) | dia 30 → +350 |
| B12 barras de recarga ignoravam bônus | existia | guarda a recarga real ao usar (`cdMax`, `dodgeMax`) e a barra divide por ela | teste: `dodgeMax` preenchido |
| B13 Lua de Sangue "monstros mais ativos" | hoje os monstros renascem 2× mais rápido (texto vago) | texto: "Monstros renascem duas vezes mais rápido e dão +50% de XP." | leitura |
| B14 chuva por quadro e chuva "herdada" | existia | 180 gotas por segundo (independe de 60/120 Hz); só chove em campina, bosque e pântano | leitura + regressão de mapas |
| B15 campo `rare` das regiões sem uso | existia | removido | `node --check` + regressão |
| B16 itens sem uso | 8 ainda sem uso (tomate, repolho e milho já tinham receita) | 4 pratos novos descobríveis na panela (Moqueca do Brejo, Peixe-cego na Brasa, Hidromel, Tônico de Seiva) e 4 receitas alternativas de alquimia (antídoto com ferrão, energia com asa, 3 energias com Cristal de Mana, 3 poções maiores com a Coroa da Gosma); cera e seiva entram na panela | teste: nenhum dos 8 sem uso; panela aprende o Hidromel |
| B17 investida/puxão levava o herói pela saída | existia | a saída não dispara durante investida, esquiva ou puxão | teste: parado na saída com investida → fica; sem investida → troca |
| B18 carregar arquivo sorteia de novo o único do chefe | aceito pelo próprio relatório em jogo solo | nenhuma mudança | — |

## Otimizações iniciadas nesta rodada

| Nº do relatório | O que foi feito |
|---|---|
| 1 Início | botão **Herói** pisca enquanto houver ponto de habilidade (níveis 1–3) e aparece 1 aviso "toque em Herói › Árvore" depois de 8 s fora da vila |
| 7 (contra) Ouro ao cair | tela de dificuldade avisa: "Em qualquer dificuldade, cair custa 10% do ouro que você leva" |
| 14 Forja | cada peça da forja mostra a diferença para a equipada ("Comum × equipado: +3 ATK −1 DEF") |
| 18/19 Culinária e horta | ver B16 |
| 23 Mapas | saída protegida (B17); nome curto da região sob o minimapa (o completo cortava "Mina Abando") |
| 24 HUD celular | botões dos painéis com 44 px de altura em tela de toque (40 px nos pequenos); rótulos sobre o mapa com no mínimo 12 px; só o elite mais próximo mostra o nome (antes empilhavam) |
| 25 PC | mouse: clique esquerdo ataca (segurar repete), direito esquiva; ajuda da tela inicial atualizada |
| 26 Salvamento | ver B9 |
| 27 Desempenho | ver B14 |
| 28 Som | música pausada tenta tocar de novo no máximo a cada 2 s (antes a cada quadro) |

## Itens do relatório não alterados (e por quê)

- **8 Chefes / 9 Mini-chefes:** já refeitos na rodada de 10 itens; o dono decidiu manter a força do Lich.
- **13 Esfolar:** decisão do dono D7 (couro só esfolando o corpo).
- **15 Aprimoramento:** o dono acabou de deixá-lo mais caro e difícil (6/12); reduzir custo contrariaria.
- **22 Loja:** regras do dono (loja paga 25%, limite diário de venda).
- **21 Contratos × caça:** *inferência*: por hora, caçar rende mais XP (30 abates/min) que os ~12 contratos possíveis; a comparação do relatório era por contrato. Não mexi sem medir por hora.
- **5/7 Arqueiro e especialização:** as especializações foram removidas na rodada de 10 itens (agora 3 ramos); os números do relatório não valem mais.
- **11 Foice de Ferro:** já é forjável na Forja (ferramentas nível 2 a partir do nível 6).
- Para uma próxima rodada (esforço médio/alto, precisam de especificação e OK): 2 monstros à distância na Campina, 6 atributos secundários, 10 minijogo de coleta, 12 minijogo de pesca, 16 dica de gema, 17 4ª/5ª peça de conjunto, 20 missões com mecânica (escolta, defesa), 29 fim de jogo ("Fenda de Pedravale").

## Equilíbrio: Guerreiro recebe 15% menos dano

**Feito:** passiva do Guerreiro ("Vigor de Batalha") ganhou "Recebe 15% menos dano" (`03_combat.js:hurtPlayer`), proposta 3 do relatório e pendência "Guerreiro no Pesadelo morre demais" do HISTORICO.

**Medição (fato)** — robô `tests/audit/grind.js`, Campina, nível 1, 300 s de jogo, mesma máquina; "antes" = `main` 91dff89 servido em outra porta:

| Classe / dificuldade | Antes: XP/min · quedas | Depois: XP/min · quedas |
|---|---|---|
| Guerreiro Normal | 525 · 0 (1.363 de dano recebido) | 385 · 0 (953 de dano) |
| Mago Normal | 433 · 0 | 352 · 0 |
| Arqueiro Normal | 322 · 0 | 599 · 0 |
| Guerreiro Pesadelo | 253 · **7** | 4 rodadas: 199 / 173 / 257 / 289 · **7 / 9 / 5 / 3** (média 6) |
| Mago Pesadelo | 252 · 2 | 324 · 1 |
| Arqueiro Pesadelo | 361 · 0 | 340 · 0 |

**Leitura (inferência):** uma rodada de 5 min varia muito — o Arqueiro, que não mudou, foi de 322 para 599 XP/min. A redução de dano baixou as quedas do Guerreiro no Pesadelo de 7 (e 8/13 em medições anteriores) para média 6, uma melhora pequena. O robô não recua nem desvia como uma pessoa, o que pesa mais para a classe corpo a corpo. **A pendência continua aberta**; opções para o dono decidir (não aplicadas): (a) 25% de redução só no Difícil/Pesadelo; (b) no máximo 3 monstros atacando juntos o Guerreiro no Pesadelo (hoje 4); (c) deixar assim — o Pesadelo é para ser duro.
Mago × Arqueiro no Normal: com a variação medida, não dá para afirmar qual rende mais; a pendência do HISTORICO ("Mago rende menos que o Arqueiro") não se confirmou hoje (antes: Mago 433 × Arqueiro 322).

## Testes rodados

- `tests/audit/correcoes_2026-12-10.js`: 12 verificações, todas ok, 0 erros de página (B2 contrato e missão, B3, B6, B7, B9, B10, B11, B12, B16 receitas e panela, B17).
- `tests/regressao_mapas.js` (6 mapas, morte e renascer), `tests/sistemas_itens.js`, `tests/save_arquivo.js`, `tests/artefato_smoke.js`: sem erros.
- Capturas conferidas: forja com "Comum × equipado", nome curto "Campina" sob o minimapa.
- Não verificável daqui: toque e tamanho dos botões num iPhone real, som no iPhone.
