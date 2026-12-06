# Ajustes de 6/12/2026 — rodada de 11 itens

Estado: **aprovado pelo dono em 6/12/2026** (D1 b, D4 c; demais recomendadas).
Legenda: *fato* = lido no código ou medido no jogo; *inferência* = dedução minha; *opinião* = recomendação.

---

### Item 1 — Espadachim passa a se chamar Guerreiro
**Você pediu:** "Mudar o nome da classe de espadachim para guerreiro."
**Como está hoje (fato):** nome em `src/01_data.js` (`CLASSES.esp.name`), na descrição do site (`tools/build.py`, meta description) e em comentários. O código interno da classe é `esp`.
**Proposta:**
- Trocar todo texto visível "Espadachim" → "Guerreiro" (tela de escolha, painel Herói, descrição do site/PWA, documentos `CLAUDE.md`, `HISTORICO.md`, skills).
- Manter o código interno `esp` (saves antigos continuam funcionando sem conversão).
- Especializações (Cavaleiro, Berserker), armas ("Espada…") e recurso "Vigor" continuam iguais.
**Riscos:** save antigo — nenhum, porque o código `esp` não muda.
**Como vou verificar:** busca por "Espadachim" sem resultados em `src/`, `docs/` e `dist/`; captura da tela de escolha.
**Tamanho:** pequeno — `src/01_data.js`, `src/03_combat.js` (comentários), `src/04_systems.js` (comentário), `tools/build.py`, documentos.

---

### Item 2 — Aprimoramento mais difícil, mais caro e com bônus maior
**Você pediu:** "A chance de aprimoramento do cajado está 100% para todos os níveis. Deve ser mais difícil aprimorar. Deve ser mais caro em ouro para aprimorar também. Porém, o bônus de ATKM deve ser maior que o que está fornecendo. Inserir isso para todos os aprimoramentos, não só para os cajados."
**Como está hoje (fato):** `src/01c_loot.js` `UP_CHANCE` = 100% do +1 ao +5, depois 80/65/50/40/30%. Preço em ouro (`src/04_systems.js:upgradeCost`) = nível × 12 × (tier+1), ×1,6 do +6 em diante (ex.: Cajado de Aprendiz +1 = 12 ouro). Bônus (`gearStats`) = +8% dos atributos base da peça por nível. Por isso o cajado inicial (4 de ATKM) ganha só +0,3 de ATKM por nível: +5 dá +1,6 de ATKM, contra 23 de ATKM do mago no nível 1 — quase nada.
**O que entendi (inferência):** você aprimorou até +5 (por isso viu sempre 100%) e sentiu que gastou e não mudou nada. Quer que cada + seja uma conquista: arriscado, caro, mas que se sinta no dano.
**Proposta:**
- Chance por nível (+1 → +10): 95, 90, 85, 75, 65, 55, 45, 35, 25, 18%.
- Falhar: só perde material e ouro, o item fica no nível (como hoje) — ver D1.
- Pedra de Proteção vale em qualquer nível (hoje só do +6 em diante, porque antes não falhava).
- Ouro: dobrar a base (nível × 24 × (tier+1), ×1,8 do +6 em diante). Ex.: Cajado de Aprendiz +1 = 24 ouro (era 12); +10 = 432 (era 192). Custo **médio** total até +10 contando falhas: arma tier 0 ≈ 6.800 ouro (era ≈ 1.900) — ver D2. Material continua igual.
- Bônus: cada + passa a dar **+12%** dos atributos base (era 8%) em todas as peças; **armas** ganham também um valor fixo de ATK/ATKM por nível: 2, 2, 3, 4, 5, 6 conforme o tier da arma.
  Ex.: Cajado de Aprendiz +5 = **+12,4 ATKM** de aumento, 16,4 no total (hoje +1,6) — corrigido após a auditoria; Cetro do Lich +10 = +205 ATKM (hoje +119).
- Texto do painel Forja › Aprimorar atualizado com as novas regras.
**Suposições:** "todos os aprimoramentos" = armas, armaduras e acessórios.
**Riscos e como evitar:** itens que já estão +N em saves antigos ficam mais fortes automaticamente (o bônus é calculado na hora) — aceitável, é o que foi pedido. Ouro: ouro só vem de missões; vou medir com `tests/audit/econ.js` quanto ouro uma hora de missões rende para ver se +5 numa arma é alcançável.
**Conflito com decisão anterior:** nenhum (ouro continua só de missões).
**Como vou verificar:** teste de 1.000 aprimoramentos simulados por nível (taxa medida ≈ tabela); conferir números do cajado +5 no painel; `sistemas_itens.js`.
**Tamanho:** pequeno/médio — `src/01c_loot.js`, `src/04_systems.js`, `src/05_ui.js`.

---

### Item 3 — Energia (MP) recupera 1 por segundo, melhora a cada 10 de INT
**Você pediu:** "A MP (energia) ainda está recuperando muito rapidamente. Deve ser uma recuperação de 1 de MP por segundo, sendo melhorada a cada 10 pontos de Int"
**Como está hoje (fato):** `src/03_combat.js:regenTick`. Mago: 0,6 + 0,07 × ESP por segundo (≈1,0/s no nível 1) **mais**, depois de 6 s sem combate, 3% da energia máxima por segundo (≈2,5/s) — 8% na vila (≈6,7/s). Por isso enche rápido entre lutas. Guerreiro/arqueiro: metade disso por tempo + ganho por golpe acertado.
**Proposta:**
- Mago: **1,0 MP/s + 0,25/s a cada 10 pontos de INT** (degraus: INT 10 → 1,25/s; 20 → 1,5/s; 40 → 2,0/s; um mago nível 30 com tudo em INT tem ~125 → 4,0/s). INT conta com equipamento.
- Bônus que já existem continuam como multiplicador: Mente Clara (+25%/nível), comida/bebida, afixo de regeneração, passiva de classe do item 7.
- Bônus "fora de combate": tirar fora da vila; na vila fica 8%/s (vila é segura) — ver D4.
- ESP deixa de regenerar energia: passa a dar só RES e energia máxima. Texto do atributo atualizado.
- Guerreiro e arqueiro: ver D3.
**Riscos e como evitar:** o mago vai ficar bem mais lento entre lutas (é o pedido). Vou medir XP/min do mago antes e depois com o robô (`grind.js mag normal campina`) para você saber o tamanho do efeito. Poção de energia passa a valer mais.
**Como vou verificar:** leitura de `P.mp` ao longo de 10 s parado fora de combate (deve subir ~10 com INT 9).
**Tamanho:** pequeno — `src/03_combat.js`, `src/04_systems.js`, `src/01_data.js`.

---

### Item 4 — Missões em andamento não podem tampar a tela
**Você pediu:** "As quests em andamento estão tampando a tela, devem sair da tela. (Temos que pensar em alguma alternativa para as quests ficarem visíveis mas sem atrapalhar a visualização do jogo na tela.)"
**Como está hoje (fato):** `src/05_ui.js:renderTracker` + CSS `#tracker` em `tools/index.template.html`: até 3 blocos (2 missões + 1 contrato), largura até 40% da tela, fonte 16 px, no canto superior esquerdo abaixo das barras — no iPhone em paisagem ocupa boa parte da esquerda.
**Proposta (recomendada, D6 a):**
- Em vez da lista, um **botão pequeno "Missões 2"** (ícone de pergaminho + número) no canto superior esquerdo, abaixo das barras, ~44 px de altura.
- Tocar abre/fecha a lista (fonte menor, 13 px, fundo mais transparente). Começa **fechada**. No PC, tecla **J** abre/fecha.
- Quando uma missão avança, aparece por **3 segundos** uma linha só, pequena ("Lobos 3/8"), e some sozinha. Missão completa mostra "Volte a Íris" por 3 s.
- Se o botão estiver com missão pronta para entregar, fica com borda verde.
**Riscos:** não cobrir o joystick nem o minimapa; área segura do notch; retrato. Vou tirar capturas em 844×390 e em retrato.
**Como vou verificar:** captura antes/depois; tocar para abrir/fechar; avançar uma missão e ver o aviso sumir em 3 s.
**Tamanho:** pequeno/médio — `src/05_ui.js`, `tools/index.template.html`.

---

### Item 5 — Profissões dão benefícios de verdade ao subir
**Você pediu:** "As profissões (Lenhador, por exemplo) não concedem benefícios a medida em que melhoram de nível. … Como bônus na velocidade de coleta, bônus de quantidade de itens coletados, etc…"
**Como está hoje (fato):** já existem bônus, mas pequenos e escondidos (só no painel Herói › Profissões): coleta +3% de velocidade por nível e +2% de chance de 1 item extra por nível (`src/04_systems.js:gather/finishGather`); achado raro +5% por nível; esfolar 4% + 1%/nível; forja e culinária melhoram a qualidade. Nível máximo 20. Ao subir só aparece "Lenhador subiu para o nível 5".
**O que entendi (inferência):** o bônus não se sente nem se vê. Quer sentir a profissão crescendo.
**Proposta:**
- Lenhador, Mineração, Coleta, Pesca: velocidade **+4% por nível** (nível 20 = +76%); chance de item extra **3% por nível** (nível 20 = 60%).
- Marcos (nível 5, 10, 15, 20), com aviso grande ao alcançar:
  - Lenhador: 5 = +25% de achado raro; 10 = árvore aguenta +1 corte; 15 = 10% de chance de não gastar o corte; 20 = item extra garantido (+1 sempre).
  - Mineração: 5 = +25% de achado raro; 10 = +50% de chance de gema; 15 = rocha aguenta +1 golpe; 20 = +1 sempre.
  - Coleta: 5 = +25% de achado raro; 10 = horta cresce 20% mais rápido; 15 = plantas renascem 25% mais rápido; 20 = +1 sempre.
  - Pesca: 5 = pesca 15% mais rápida (extra); 10 = cardume aguenta +1; 15 = chance de gema dobra; 20 = +1 sempre.
  - Esfolar: chance de material extra 5% + 2%/nível (era 4% + 1%); 10 = carne extra; 20 = 2 materiais.
  - Ferreiro: +0,5% de chance de aprimoramento por nível (nível 20 = +10%), liga com o item 2; qualidade continua.
  - Culinária: pratos duram +3% por nível (nível 20 = +60%); qualidade continua.
- Painel Herói › Profissões mostra o bônus atual e o próximo marco; ao subir de nível, o aviso diz o que ganhou.
**Riscos e como evitar:** mais itens = mais ouro na venda (loja paga 25%). Lembro do erro "lenha dava 3.375 ouro/h". Vou medir ouro/hora de venda de coleta no nível 20 com `tests/audit/chop.js`/`econ.js` e, se passar do que missões rendem, reduzo. Save antigo: `P.prof` já existe; nada novo é salvo.
**Como vou verificar:** robô coleta 50 vezes com profissão nível 1 e nível 20 e mede tempo e quantidade.
**Tamanho:** médio — `src/04_systems.js`, `src/05_ui.js`, `src/01_data.js`.

---

### Item 6 — Monstro não volta para casa nem cura ao se afastar
**Você pediu:** "Remover a situação em que caso o monstro se afaste muito de onde nasce, a vida dele começa a se recuperar de novo e ele volte para o local onde nasceu."
**Como está hoje (fato):** `src/03_combat.js` (atualização dos monstros): se o monstro persegue e fica a mais de 12 tiles (≈12 m) de onde nasceu, entra em "volta": anda para casa curando 40% da vida por segundo e chega com vida cheia. Chefe: reinicia só se você sair da arena.
**Proposta (D7 a, D8 a):**
- Monstros comuns, elites e mini-chefes: **sem limite de distância**. Perseguem enquanto você estiver a até 20 tiles. Se você fugir para além disso, ele **para onde está, sem curar nada**, e fica vagando ali (o novo "lugar dele" passa a ser onde parou).
- Ele só volta a ter vida cheia se você morrer (como hoje — a luta recomeça) ou trocar de mapa.
- Chefes: mantém a regra da arena (sair da arena reinicia a luta), para não virar "puxar o chefe para fora".
- O afixo de elite "Regenerante" (cura sozinho se ficar 3 s sem apanhar) continua — é o desafio daquele elite.
**Riscos:** monstros "puxados" acumulam perto de saídas do mapa (inofensivo; ao reentrar o mapa refaz tudo). Monstro preso em parede ao perseguir longe: já existe o mesmo movimento hoje.
**Como vou verificar:** robô puxa um monstro 25 tiles e confere que a vida não sobe; `todos_monstros.js`, `regressao_mapas.js`.
**Tamanho:** pequeno — `src/03_combat.js`.

---

### Item 7 — Passiva de classe
**Você pediu:** "Habilidades passivas referentes à classe (mago, arqueiro e guerreiro). Ideias: Recuperação bônus de MP para magos, Recuperação bônus de HP para guerreiros, etc."
**Como está hoje (fato):** não há passiva de classe visível. Existe escondido: Guerreiro cura 2% da vida por abate e causa +25% em chefes; Mago causa −15% em chefes (`src/03_combat.js:134`, `src/04_systems.js:424`). Vida não regenera em combate para ninguém.
**Proposta:** passiva automática desde o nível 1, sem gastar ponto, mostrada na escolha de classe e no painel Herói:
- **Guerreiro — Vigor de Batalha:** regenera **0,4% da vida máxima por segundo mesmo em combate** (nível 1: ~0,4/s; com 800 de vida: 3,2/s) e mantém os 2% por abate.
- **Mago — Fluxo Arcano:** **+30% de regeneração de mana** (nível 1: 1,0 → 1,3/s).
- **Arqueiro — Olho de Caçador:** **+10% de dano em alvos a mais de 6 m** (recompensa manter distância) — ver D9.
- Os bônus escondidos de chefe (+25%/−15%) continuam, agora escritos no painel.
**Riscos:** Guerreiro no Pesadelo fica mais resistente — vou medir mortes em 5 min com `grind.js esp pesadelo`.
**Como vou verificar:** leitura de vida/mana por segundo; captura do painel.
**Tamanho:** pequeno — `src/01_data.js`, `src/03_combat.js`, `src/05_ui.js`.

---

### Item 8 — Erva-doce "sumida"
**Você pediu:** "Não estou vendo o item erva doce para ser coletado no mapa, aparentemente você removeu este item do mapa"
**Como está hoje (fato, medido no jogo agora):** ela **não foi removida**: existem 14 pés na Campina e 8 no Bosque (contei em `G.map.nodes`). O problema é o desenho: é um tufo verde pequeno, quase igual ao mato decorativo (captura feita). Por isso parece que sumiu.
**Proposta:**
- Trocar o desenho da Erva-doce por um que se destaque (planta com florzinhas amarelas, do mesmo pacote Ninja Adventure).
- Todas as plantas de Coleta ganham um **brilho leve piscando a cada ~3 s**, para diferenciar de decoração (barato para o iPhone).
- Conferir se nenhum mato decorativo usa o mesmo desenho.
**Como vou verificar:** captura antes/depois lado a lado.
**Tamanho:** pequeno — `src/01b_art.js`, `src/02_world.js`, talvez `tools/atlas.py`.

---

### Item 9 — Auditoria das sprites (bancada e outras)
**Você pediu:** "Fazer uma auditoria nas sprites do jogo. Existem algumas estações como a da bancada de trabalho que está só um quadrado e não a mesa completa."
**Como está hoje (fato):** as estações da vila são montadas com 1 ou 2 tiles soltos (`src/02_world.js`, função `station`). Captura das 10 estações feita: a Bancada aparece como meia mesa; outras são objetos pequenos.
**Proposta:**
- Script que fotografa **toda** a arte em uso: estações, nós de coleta, NPCs, monstros e chefes (4 direções), ícones de itens, decoração; monta uma folha de contato.
- Eu reviso cada uma e anoto: cortada, errada, pequena demais, igual a outra.
- Corrigir: estações viram móveis completos (2×2 ou 3×2 tiles do pacote, com colisão certa); peças cortadas trocadas pelo desenho inteiro.
- Lista final no documento com antes/depois de cada correção.
**Riscos:** estação maior pode bloquear caminho na vila → conferir colisão e que nada fique preso; atlas novo exige `--atlas` e cache do PWA (versão do `sw.js` sobe no build).
**Como vou verificar:** folha de contato antes/depois; `regressao_mapas.js`.
**Tamanho:** médio/grande — `src/02_world.js`, `src/01b_art.js`, `tools/atlas.py`.

---

### Item 10 — Gelo vira "Nevasca" (área com dano e lentidão)
**Você pediu:** "A magia de gelo do mago deve mudar completamente, ela deve se chamar "Nevasca" e deve funcionar em área, conjurando uma nevasca que inflige dano e causa lentidão aos inimigos."
**Como está hoje (fato):** "Nova de Gelo" (`src/03_combat.js:gelo`): um golpe instantâneo ao redor do próprio mago (raio ~3,5 m), 120% do ATKM (+25%/nível de habilidade) e lentidão de 3,4 s. Custo 20, recarga 9 s.
**Proposta:**
- **Nevasca:** cai no inimigo mais próximo (até ~9 m); sem inimigo, à frente do mago. Área de **3,3 m de raio** dura **4 s**.
- Dano a cada 0,5 s (8 vezes): **30% do ATKM** por vez no nível 1 de habilidade (+6% por nível) → total 240% (nível 1) a 336% (nível 5), mais que a Nova atual porque é preciso ficar dentro.
- Quem está dentro fica **lento (−50%)**, e continua lento 1,5 s depois de sair. Criomante: lentidão −60% e +20% de dano (regra atual).
- Custo 20 e recarga 9 s iguais. Mesmo lugar na árvore; pontos e maestria já ganhos continuam (código interno `gelo` mantido).
- Visual: círculo azul-claro translúcido, flocos caindo, rajadas de vento; som de gelo.
- Chefes: recebem dano e lentidão normalmente (lentidão já funciona neles hoje).
**Riscos:** muitos flocos derrubam o FPS no iPhone → limite de partículas; testar com `fps.js`.
**Como vou verificar:** robô conjura em 3 monstros e mede ticks de dano e velocidade; captura; `cast.js`.
**Tamanho:** médio — `src/01_data.js`, `src/03_combat.js`.

---

### Item 11 — Magia melhora de visual e de área com a maestria
**Você pediu:** "… a medida em que as skills tem a proficiência melhorada, conforme vamos utilizando, as sprites das magias também sejam melhoradas visualmente e não somente conceda mais dano. A Área de impacto/dano também deve ser incrementada."
**Como está hoje (fato):** maestria 1 a 10 por uso (`src/03_combat.js:mastery/mDmg/mCd`): +5% de dano e −2,5% de recarga por nível; o visual não muda e a área não muda.
**Proposta:**
- **Área:** +4% por nível de maestria (maestria 10 = +36%) em tudo que tem área: Giro, Sísmico, Bola de Fogo (explosão), Nevasca, Raio (alcance do salto), Meteoro, Chuva de Flechas, Inferno, e o tamanho/acerto dos projéteis (Tiro Múltiplo, Perfurante, Arcana).
- **Visual em 4 estágios:**
  - Maestria 1–3: como hoje.
  - 4–6 **Aprimorada:** efeito 15% maior e mais brilhante.
  - 7–9 **Avançada:** 30% maior, rastro/anel extra.
  - 10 **Mestra:** 45% maior, cor dourada nas bordas, partículas extras e tremor leve de tela nos golpes pesados.
- Painel de habilidades mostra: "Maestria 7 · +30% dano · +24% área · visual Avançado".
- Aviso ao atingir 4, 7 e 10: "Bola de Fogo ficou Avançada!".
- Vale também para o ataque básico (só visual e tamanho do projétil, sem área nova).
**Riscos:** desempenho no iPhone (efeitos maiores) → teto de partículas e medir `fps.js`; telegrafias dos monstros não mudam.
**Como vou verificar:** capturas da mesma magia em maestria 1, 4, 7 e 10; robô mede quantos monstros um Giro atinge em cada estágio.
**Tamanho:** médio/grande — `src/03_combat.js`, `src/01b_art.js`, `src/05_ui.js`.

---

## Conjunto

- Itens 3 e 7 se tocam (regeneração de mana): a passiva do mago multiplica a regra nova (1,0 → 1,3/s no nível 1).
- Itens 2 e 5 se tocam: Ferreiro dá chance extra de aprimoramento.
- Itens 10 e 11: a Nevasca já nasce com os estágios de maestria.
- Soma: o jogo fica **mais difícil para o mago** (energia lenta) e **mais fácil para o guerreiro** (cura em combate) e para quem não consegue fugir de monstros (item 6, sem cura dos monstros). Vou medir as 3 classes no fim com o robô (Normal e Pesadelo).

## Fases
- **A** (regras simples): 1, 6, 3, 7.
- **B** (economia e progressão): 2, 5 — medir ouro/hora.
- **C** (tela e arte): 4, 8, 9.
- **D** (magias): 10, 11.
- Depois: testes de regressão, auditoria independente (mudança grande), correções, publicar (artefato + PWA + GitHub `main`), documento.

## Decisões do dono
- D1 (item 2) Falhar no aprimoramento: (a) só perde material e ouro — **recomendado**; (b) a partir do +7, cai 1 nível.
- D2 (item 2) Preço em ouro: (a) ×2 — **recomendado**; (b) ×1,5; (c) ×3.
- D3 (item 3) Guerreiro e arqueiro: (a) continuam ganhando energia por golpe; por tempo 0,5/s + o mesmo bônus de INT — **recomendado**; (b) igual ao mago, 1/s.
- D4 (item 3) Recarga rápida fora de combate: (a) tirar fora da vila, manter na vila — **recomendado**; (b) manter reduzida (1%/s); (c) tirar até na vila.
- D5 (item 3) Bônus por 10 de INT: (a) +0,25/s — **recomendado**; (b) +0,5/s.
- D6 (item 4) Missões na tela: (a) botão recolhível + aviso de 3 s — **recomendado**; (b) uma linha pequena sempre visível; (c) só no painel Missões.
- D7 (item 6) Quando você foge para longe: (a) o monstro fica onde parou, sem curar — **recomendado**; (b) volta andando para casa, sem curar.
- D8 (item 6) Chefes: (a) mantém a regra da arena — **recomendado**; (b) também sem reinício.
- D9 (item 7) Passiva do arqueiro: (a) +10% de dano a mais de 6 m — **recomendado**; (b) +8% de velocidade de movimento; (c) recupera Foco ao esquivar.

## Respostas do dono (6/12/2026)
D1 **b** (a partir do +7, falha cai 1 nível) · D2 a · D3 a · D4 **c** (sem recarga rápida fora de combate, nem na vila) · D5 a · D6 a · D7 a · D8 a · D9 a.
Todos os 11 itens aprovados.

## Implementação e auditoria (6/12/2026)
- Implementado no commit fa05a34 e seguintes. Testes de regressão (mapas nas 3 classes, itens, save em arquivo, nuvem) sem erros.
- Auditoria independente: itens 1, 2, 3, 4, 6, 7, 11 cumpridos; 5, 8, 9, 10 parciais → corrigidos:
  - C1: vender minério rendia 19–43 mil de ouro/h (já existia; o item 5 aumentou). **Correção provisória:** o mercador compra até 100 + 20×nível de ouro por dia real (nível 20 = 500/dia). Confirmar com o dono.
  - A1: Nevasca/Inferno empurravam os monstros para fora da área → áreas do jogador não empurram (8/8/8 acertos).
  - M4: erva-doce agora usa a flor amarela `NN:264` (tirada da decoração); pé colhido `NN:242`.
  - M5: tear com mesa inteira; folha de contato salva em `tests/audit/folha_icones.js`.
  - M6: aviso de maestria só fala de área nas habilidades com área; Égide, Fúria, Rolamento, Armadilha e Golpe ganharam mudança visual.
  - B1–B4, B8: bônus inativos riscados no cartão; aviso "se falhar, cai para +N"; textos ("Volte para", "visual Aprimorado", vírgula decimal); raio da Nevasca na descrição acompanha a maestria; Ferreiro 1 não soma bônus.
- Para o dono decidir: custo real do +10 com D1 b (≈70 mil de ouro numa arma tier 0, ≈390 mil na tier 5, sem Pedra); bate-e-foge em mini-chefe (consequência da D7 a); Nevasca 432% no nível 5 (o texto da especificação dizia 336% por erro de conta); Guerreiro no Pesadelo ainda cai muito; mago ficou mais lento no Normal.
- Scripts do auditor: `tests/audit/auditoria_2026-12-06/`.

## Respostas do dono após a entrega

1. Limite diário da loja (100 + 20 × nível): **mantido**.
2. Aprimoramento: falha só derruba nível **a partir do +8** (`UP_DROP = 8`).
3. Mini-chefe **nunca para de perseguir** (só comuns e elites desistem além de 20 tiles).
4. Nevasca: "o mais balanceado" → mantida em 432% no nível 5. Por segundo de recarga, no nível 5: Bola de Fogo 0,80 (alvo único), Raio 0,48 por alvo, Meteoro 0,42 (área), **Nevasca 0,48 (área + lentidão)**, Chuva de Flechas 0,54. Fica entre as outras magias de área, e o Mago já é a classe de menor XP/min no Normal.
5. Guerreiro no Pesadelo e Mago no Normal: registrados como pendências em `HISTORICO.md`.
