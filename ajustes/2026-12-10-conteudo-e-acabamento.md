# Ajustes de 10/12/2026 — mais conteúdo, masmorras, itemização e acabamento

Estado: **aprovado em 10/12/2026** por autorização explícita do dono, enviada enquanto a proposta era escrita: "Assim que terminar de pensar nas 15 otimizações e quando terminar de pensar no seu trabalho atual que está pensando, já pode implementar tudo. Está autorizado. Mas somente depois que você acabar de pensar em tudo." Como o dono não escolheu opções, **D1 a D8 seguem a opção (a), a recomendada** (o dono já tinha dito: "Você é o especialista, eu só quero jogar"). As suposições de cada item valem como decididas; o dono pode pedir mudança depois.
Pedido original (10/12/2026), resumido em itens abaixo com as frases do dono entre aspas.
Legenda: *fato* = lido no código, medido no jogo ou conferido no arquivo; *inferência* = dedução minha; *opinião* = recomendação.
Versão estudada: `claude/youthful-cerf-21ba66` = `main` 0405683 (build `49f6d6d7`).

Pedido do dono, na íntegra:
> "Quero incrementar o jogo, adicionar mais mapas, mais chefes, algumas instâncias (Dungeons). Basicamente adicionar mais conteúdo ao jogo.
> Muita coisa ainda precisa ser melhorada com o que já tem: Questão de itemização, alguns gráficos que ainda estão cortados, dinâmica de missões e recompensas, alguns itens estão muito "bobinhos" tem um cajado de gosma (Isso não faz nem sentido) Muitos itens que dropam de monstros são desnecessários, a mochila fica cheia.
> Os gráficos ainda podem melhorar muito (Queria que você encontrasse um pacote de gráficos/texturas melhor, que abarcasse melhor o conteúdo do jogo que estamos criando)
> Precisamos adicionar mais mecânicas dentro do jogo, fazendo com que ele fique mais divertido e que dê mais vontade de jogar. (Mais conteúdo)
> Quero que pense em pelo menos 15 otimizações para implementarmos ainda hoje no jogo, para que ele fique um jogo profissional, adicionando mapas, instâncias, dinâmicas de monstros diferentes, sets de equipamentos diferentes que se combinam entre si, etc. Você é o especialista, eu só quero jogar."

São **18 itens** em 4 fases (A: arrumar o que existe · B: mundo maior · C: masmorras e conjuntos · D: missões e motivos para voltar).

---

## Pesquisa do pacote de gráficos (base do item 1)

*Fato (conferido nesta sessão):*
- O jogo usa o **Ninja Adventure** (Pixel-boy e AAA, licença CC0 — "Creative Commons Zero v1.0 Universal" na página e no `LICENSE.txt`) e alguns blocos **Kenney** (CC0).
  `tools/na_pack.py` copia só 7 cenários (`TilesetField/Nature/Water/Floor/House/Dungeon/Relief`), 43 personagens/monstros, 2 chefes (`GiantSlime`, `GiantFrog`), 8 músicas e 92 ícones.
- O pacote recebeu a **atualização #9 em dezembro de 2026** ("Equipment / World Map / 2 Locations / AnimV2 Colors"). Baixei a versão atual (94,6 MB, 3.035 arquivos) para `scratchpad/na_new/`.
- Os 7 cenários que o jogo já usa são **idênticos pixel a pixel** na versão nova → trocar a fonte não desloca nenhum índice de bloco.
- O que existe na versão nova e o jogo **não usa**:
  - **cenários**: Deserto (casas de barro, palmeiras, oásis, ossadas), Vulcão (lava com bordas, rocha vulcânica, árvores secas, pedregulhos), Templo (colunas inteiras e quebradas, muros com arco, estátuas, portões, escadarias, entulho), Vila Abandonada (casas em ruína com musgo, árvores grandes, troncos), Relevo Detalhado (bocas de caverna, escadas, barricadas), Elementos (mobília e bancadas), Torres, Buracos, Gelo;
  - **20 folhas de chefe** (usamos 2): Ciclope Demoníaco (50 px, 2 cores), Dragão (em partes), Bambu Gigante (62 px, com ataque), Samurai Gigante Azul e Vermelho (48 px, ataques para os dois lados e investida), Chama Gigante (50 px), Sapo Gigante (40 px, pulo/ataque/carga), Guaxinim Gigante e Dourado (60 px, ataque/carga/pulo), Gosma Gigante (2 cores), Espírito Gigante (50 px), Lula Gigante (79 px, ataque e tiro), Tengu Azul e Vermelho (68–82 px, ataque e transformação);
  - **66 monstros** (usamos ~18): cobras, lagartos, répteis, T-rex, caveiras, olhos, larvas, chamas, dragõezinhos, polvos, corujas, moluscos, kappas, lanternas etc.;
  - **261 ícones de equipamento** de 24 px (capacetes, armaduras, botas, luvas, anéis, pingentes, chapéus, livros de magia), quase todos em **cobre, ferro, ouro e sombrio**;
  - 23 armas desenhadas (espadas, katana, montante, rapieira, varinha, cajado, livro, 2 arcos, lança, machado, martelo, clava, sai etc.);
  - **41 músicas** (usamos 8), entre elas "Temple", "Dungeon", "Crypt", "Final Area", "Dark Castle", "Tension", "Road", "Lost Village".
- Alternativas consideradas:
  - **0x72 DungeonTileset II**: o autor diz nos comentários que é CC0, mas **não consegui abrir a página** daqui (o endereço não está liberado na rede da sessão); só tem masmorra e o traço é diferente.
  - **LPC**: licença CC-BY-SA/GPL, já descartada (HISTORICO, "Decisões do dono").
  - **Kenney**: já usado; traço mais simples.

*Opinião:* misturar pacotes de traços diferentes é o que mais deixa um jogo com "cara de amador". O Ninja Adventure completo cobre deserto, vulcão, templo, masmorra, equipamentos e chefes no mesmo traço — é o melhor pacote para o que o jogo virou.

---

## Fase A — arrumar o que já existe

### Item 1 — Usar o pacote Ninja Adventure completo (versão de dez/2026)
**Você pediu:** "Queria que você encontrasse um pacote de gráficos/texturas melhor, que abarcasse melhor o conteúdo do jogo que estamos criando"
**Como está hoje (fato):** ver "Pesquisa" acima; `tools/na_pack.py` (dicionários `TILES`, `ACTORS`, `BOSSES`, `ITEMS`, `MUSIC`). As pastas de itens mudaram de nome na versão nova (`Items/Weapons` → `Items/WeaponCharacter`; `Items/Tool` e `Items/Scroll` foram para `Items/Equipment/Tool` e `Items/Object`).
**O que entendi (inferência):** o dono quer um visual mais rico e coerente com o tamanho que o jogo tomou (mais regiões, chefes, equipamentos), não necessariamente outro estilo.
**Proposta:**
- Continuar no Ninja Adventure e passar a usar o pacote **inteiro** da versão de dez/2026 como fonte.
- Script novo `tools/na_extra.py` copia **só o que for usado** das pastas novas: 6 cenários (Deserto, Vulcão, Templo, Vila Abandonada, Relevo Detalhado, Elementos), ~14 monstros, 7 chefes, ~120 ícones de equipamento (atlas próprio de 24 px, como o de habilidades), 8 músicas.
- O `na_pack.py` atual **não muda** (assim nenhum ícone que já funciona é trocado sem querer).
- Créditos no Menu continuam: "Arte: Ninja Adventure (Pixel-boy e AAA, CC0) e Kenney (CC0)".
**Suposições:** o aumento de tamanho é aceitável (hoje `docs/` tem 5,3 MB; estimativa minha: +1,5 a 2,5 MB, a medir no build).
**Riscos e como evitar:** tamanho do artefato (limite de publicação 16 MiB) → medir `dist/index.html` a cada build; cache do PWA → a versão do `sw.js` muda a cada build (conferir no Pages).
**Conflito com decisão anterior:** nenhum (a arte CC0 Ninja Adventure já é decisão do dono).
**Como vou verificar:** build sem erro, atlas montado, contagem de quadros por folha conferida com o arquivo original; captura de cada folha nova no jogo.
**Tamanho:** médio — `tools/na_extra.py` (novo), `tools/atlas.py`, `tools/build.py`, `assets/`.

### Item 2 — Gráficos cortados
**Você pediu:** "alguns gráficos que ainda estão cortados"
**Como está hoje (fato, capturas desta sessão em `scratchpad/shots/`):**
- **Copa das árvores** — `02_world.js:fadeCanopy` deixa translúcidos só os ladrilhos de 16 px perto do herói (raio de 1 ladrilho, 45%) → aparece um quadrado recortado na copa quando o herói passa atrás.
- **Paredes da mina** — `02_world.js:genMine` só põe a face de rocha (`NR:45`, `NR:25`) nas 2 fileiras logo acima do chão; o resto da parede é preto liso → bordas retas, laterais e topo "cortados".
- **Estações da vila** — a Serraria (`NH:293`+`NH:294`) aparece como meia mesa; outras estações são montadas com 2 peças soltas.
- **Ruínas** — pilares e muros (`NH:693`, `NH:660`, `ND:27`, `ND:44`) parecem caixas.
- **Textos no meio da tela** — o nome da região e os avisos aparecem grandes no centro e cobrem o combate.

**O que entendi (inferência):** "cortado" = desenho pela metade, borda reta ou recorte quadrado. São esses 5 pontos.
**Proposta:**
1. **Copa:** cada árvore vira um objeto; quando o herói (ou um monstro em combate) fica atrás de qualquer parte dela, **a copa inteira** fica 50% translúcida, com transição de 0,15 s. Vale também para telhados que cobrem o herói.
2. **Mina:** paredes com **borda de rocha nos 4 lados** e nos cantos (blocos de relevo do pacote, como penhasco). O miolo da parede ganha textura de rocha escura em vez de preto liso. A entrada ganha a "boca de caverna" do Relevo Detalhado, e há escadas e vigas como decoração.
3. **Estações:** revisar as 9 estações com captura e trocar cada sprite cortado por um objeto inteiro do pacote (Elementos/Interior), mantendo o nome e o lugar.
4. **Ruínas:** colunas inteiras e quebradas, muros com arco, estátuas e entulho do Templo; casas em ruína com musgo da Vila Abandonada (ver item 4).
5. **Textos:** o nome da região vai para o alto da tela, menor, e some em 2,5 s. Os avisos entram numa fila no alto, no máximo 2 ao mesmo tempo, sem cobrir o centro nem os botões.

**Suposições:** não há outros pontos cortados além desses 5 (se o dono lembrar de outro, entra na lista).
**Riscos e como evitar:** colisão da mina mudar e prender o herói → a colisão continua vindo da mesma máscara de parede (só muda o desenho); teste de regressão de troca de mapas e das 4 saídas.
**Conflito com decisão anterior:** nenhum.
**Como vou verificar:** capturas antes/depois nos mesmos pontos (script de capturas desta sessão), enviadas ao dono; regressão de mapas.
**Tamanho:** médio — `02_world.js`, `01b_art.js`, `05_ui.js`, `tools/atlas.py`.

### Item 3 — Chefes com o desenho certo
**Você pediu:** (parte de "os gráficos ainda podem melhorar muito")
**Como está hoje (fato, `01b_art.js:ART.mob`):** a **Bruxa-Mãe do Brejo** é desenhada como um **sapo gigante** (`giantfrog`); o **Lich** é um feiticeiro de 16 px ampliado 2,3×; a Mãe-Aranha é uma aranha de 16 px ampliada 2,6×; o Golem Ancestral é uma estátua dourada ampliada. O Rei Gosma usa a gosma gigante de 62 px (está certo).
**O que entendi (inferência):** chefe com desenho que não bate com o nome quebra a imersão; é o tipo de coisa que faz parecer "amador".
**Proposta:**
- **Bruxa-Mãe** — ver **D2**. Recomendado: a bruxa (xamã ampliada) aparece **montada no Sapo Gigante** (folha de 40 px com pulo, carga e ataque).
  - Fase 1: o sapo pula sobre o herói e dá linguadas, e a bruxa lança feitiços.
  - Na metade da vida, o sapo cai (vira cenário) e a bruxa luta a pé, com o teleporte e a cura pelos filhotes que já existem.
- **Lich** — a fase 3 (abaixo de 33% da vida) vira **transformação**: o Lich se desfaz e volta como **Espírito Gigante** (50 px). Os ataques dessa fase não mudam (anel e leque); só o visual muda.
- **Mãe-Aranha e Golem Ancestral** — continuam (o pacote não tem aranha nem golem gigantes), mas ganham sombra maior e poeira ao andar.
**Suposições:** os números dos chefes não mudam (vida, dano e fases ficam como estão).
**Riscos:** a montaria pode desalinhar nas 4 direções → só o sapo vira para o herói e a bruxa fica sempre por cima, com um ajuste fixo de altura.
**Conflito com decisão anterior:** o dono pediu para **manter a força do Lich** → mantida; muda só o desenho da fase 3.
**Como vou verificar:** captura de cada chefe em cada fase; teste do robô contra a Bruxa-Mãe nas 3 classes (sem erro e com a troca de fase).
**Tamanho:** médio — `01b_art.js`, `03_combat.js`, `tools/na_extra.py`.

### Item 4 — Cenários mais ricos nas 6 regiões atuais
**Você pediu:** "Os gráficos ainda podem melhorar muito"
**Como está hoje (fato, capturas):** as regiões usam a mesma grama com tinta diferente (`02_world.js:BIOME`). O pântano quase não parece brejo e as ruínas quase não parecem ruínas.
**Proposta (decoração, sem mexer em monstros):**
- **Campina:** cercas, carroça quebrada, poço, flores em canteiros.
- **Bosque:** troncos caídos, árvores grandes com musgo (Vila Abandonada), cogumelos grandes, tocos.
- **Mina:** além do item 2, cristais e barris (Masmorra) e escadas (Relevo Detalhado).
- **Pântano:** cabanas afundadas com musgo, árvores tortas, troncos na água, mais juncos.
- **Ruínas:** templo desmoronado (colunas, arcos, estátuas, escadarias, portões) e casas abandonadas com musgo.
- Densidade: decoração em até ~8% dos ladrilhos livres, longe de caminhos, saídas e arenas (a mesma regra de hoje).
**Riscos e como evitar:** decoração bloquear caminho ou acampamento → só em ladrilho livre fora do raio de saídas, arena, acampamentos e nós; o teste de regressão percorre as saídas.
**Como vou verificar:** capturas das 6 regiões antes/depois; regressão de mapas; FPS medido (meta: igual ao de hoje ±10%).
**Tamanho:** médio — `02_world.js`, `tools/atlas.py`.

### Item 5 — Nomes de itens que façam sentido
**Você pediu:** "alguns itens estão muito "bobinhos" tem um cajado de gosma (Isso não faz nem sentido)"
**Como está hoje (fato, `01_data.js:WNAMES`, lista de acessórios e `01c_loot.js:UNIQ`):**
- Mago: "Cajado de Gosma" (nível 3, custa 2 tábuas e 6 géis), "Cajado Esporento" (nível 8).
- Arqueiro: "Arco de Cobre" (nível 3) não leva cobre nenhum (tábua, couro, algodão); "Arco Lupino".
- Acessório "Anel de Gosma".
- Únicos do Rei Gosma: "Lâmina Gelatinosa", "Arco Elástico".

**Proposta (só o nome muda; o código interno do item fica igual, então o save não quebra):**

| Hoje | Novo | Observação |
|---|---|---|
| Cajado de Gosma | **Cajado de Cobre** | custo passa a ser 2 tábuas + 1 lingote de cobre + 4 géis, para o nome bater com o material, como a Espada de Cobre |
| Cajado Esporento | **Cajado Druídico** | custo igual |
| Arco de Cobre | **Arco de Freixo** | custo igual (é de madeira) |
| Arco Lupino | **Arco de Caça** (proposta: "Arco do Caçador"; trocado depois da auditoria para não confundir com o conjunto Caçador) | custo igual |
| Anel de Gosma | **Anel do Aprendiz** | custo igual |
| Lâmina Gelatinosa | **Lâmina Corrosiva** | efeito igual; texto: "Golpes têm 15% de chance de corroer o alvo, deixando-o lento." |
| Arco Elástico | **Arco Corrosivo** | idem |

- Ficam como estão: "Cetro do Rei Gosma", "Coroa do Rei Gosma", "Gel de Gosma" (material) e "Gororoba" (é a piada do prato que dá errado; troco se o dono quiser).
**Riscos:** missões ou textos citando o nome antigo → busca por todos os nomes antigos em `src/` antes do build (deve dar zero).
**Conflito:** nenhum.
**Como vou verificar:** busca dos nomes antigos = 0; painel da forja mostra os nomes novos; um save antigo com "Cajado de Gosma" equipado abre com "Cajado de Cobre" equipado.
**Tamanho:** pequeno — `01_data.js`, `01c_loot.js`.

### Item 6 — Ícone próprio para cada equipamento
**Você pediu:** "Questão de itemização"
**Como está hoje (fato, `01_data.js:WICON`):**
- As **6 armas do Arqueiro usam o mesmo ícone** (`T:118`); o Mago usa 2 ícones para 6 cajados; o Guerreiro, 4 para 6 espadas.
- Gemas de níveis diferentes repetem ícone (pendência aberta no HISTORICO).
- Os únicos de chefe usam o ícone da arma comum do patamar seguinte.
**O que entendi (inferência):** além do nome, o item precisa "parecer" melhor a cada patamar — é a recompensa visual de evoluir.
**Proposta:**
- Atlas novo de **ícones de equipamento 24 px** (mais detalhados que os 16 px de hoje), a partir de `Items/Equipment` e `Items/WeaponCharacter`.
- **Armas** — formato diferente por patamar e cor do material (cobre, ferro, prata, ouro, sombrio):
  - Guerreiro: espada, espada larga, rapieira, katana, montante, espada mágica;
  - Mago: cajado, varinha e livros de elemento;
  - Arqueiro: 2 formatos de arco × cores de material.
- **Armaduras:**
  - placas: capacete de cavaleiro, armadura, bota de metal em cobre/ferro/ouro/sombrio;
  - couro: capuz, poncho e botas;
  - tecido: chapéu de bruxo, quimono e sapatos.
- **Anéis e amuletos:** um ícone diferente para cada um (anéis de joia, pérola, caveira, espinho; pingentes).
- **Únicos de chefe:** ícone próprio (ex.: Martelo Ancestral = martelo; Grimório da Bruxa-Mãe = livro da morte; Foice do Brejo = foice).
- **Gemas:** 3 desenhos por tipo (bruta, lapidada, perfeita) — fecha a pendência do HISTORICO.
- **Moldura colorida pela qualidade** no ícone da bolsa (mesmas cores do texto de qualidade de hoje).
**Riscos:** ícone de 24 px borrar no tamanho pequeno → desenho com borda nítida (sem suavização); conferir no tamanho real do iPhone.
**Como vou verificar:** teste que percorre todo `GEAR` e falha se dois equipamentos de patamares diferentes tiverem o mesmo ícone; captura da bolsa e da forja.
**Tamanho:** médio — `tools/na_extra.py`, `00_core.js` (`iconURL` com o prefixo `eq:`), `01_data.js`, `01c_loot.js`, `05_ui.js`.

### Item 7 — Mochila organizada e menos drop inútil
**Você pediu:** "Muitos itens que dropam de monstros são desnecessários, a mochila fica cheia."
**Como está hoje (fato):**
- A bolsa **não tem limite de espaço** (`04_systems.js`: `P.bag` sem teto).
- A aba **Materiais** mostra tudo numa lista única de fichas — minérios, madeiras, tecidos, couros, partes de monstro e ingredientes misturados (`05_ui.js:pBag`).
- São **20 tipos de material de monstro**; 14 deles entram em **uma só receita**. Exemplos: Ferrão de Vespa (só antídoto), Asa de Morcego (só poção de energia), Pó de Osso, Olho de Bruxa, Núcleo de Pedra.
- Presa de Javali e Presa de Lobo usam o **mesmo ícone**; Ectoplasma e Essência Sombria têm a mesma função (tecido/arma sombria).
- Cada monstro comum solta no máximo 1 material por abate (`bus.on('kill')`).
- A loja já tem "vender todos" item a item, a 25% e com limite diário.

**O que entendi (inferência):** como não há limite, "cheia" é **bagunça** — muitos tipos, sem saber para que servem, e equipamento velho acumulando.
**Proposta (D3 a — recomendado):**
1. **Juntar parecidos** (o save antigo converte sozinho, 1 para 1):
   - Presa de Javali + Presa de Lobo → **Presa**;
   - Ectoplasma + Essência Sombria → **Essência Sombria**.
   - As receitas passam a pedir o item novo, na mesma quantidade.
2. **Aba Materiais em grupos com título:**
   - Minérios e lingotes;
   - Madeiras e tábuas;
   - Fibras, tecidos e couros;
   - Partes de monstros;
   - Ingredientes;
   - Relíquias de chefe.
3. **Tocar num material** abre: "Serve para: …" (lista das receitas que o usam, com a estação) e "Vender".
4. **Botão "Vender excedente"** na loja: guarda 20 de cada material e vende o resto. Paga 25% e respeita o limite diário; mostra o total antes de confirmar.
5. **Botão "Desmontar inferiores"** na aba Equipamento: desmonta de uma vez as peças guardadas de qualidade Comum ou Incomum com nível 5 ou mais abaixo do seu.
   - Nunca toca em peças de conjunto, únicos, itens aprimorados (+1 ou mais) nem itens com cadeado.
   - Mostra a lista antes de confirmar.
6. **Cadeado** em qualquer equipamento: item trancado não é vendido nem desmontado por engano.
7. Monstros **novos** (fases B e C) soltam materiais que já existem, mais só 2 novos (um por região nova, usados nos conjuntos novos).

**Suposições:** guardar 20 de cada é suficiente para as receitas (a maior receita pede 6 de um material).
**Riscos e como evitar:**
- Save antigo com os itens antigos → conversão ao carregar; teste com um save que tem os 2 itens.
- Contrato ou missão ativa pedindo o item antigo → o alvo também é convertido.
- Exploit de venda → usa o mesmo limite diário de hoje.
**Conflito com decisão anterior:** nenhum (loja a 25% e limite diário mantidos).
**Como vou verificar:** teste de save antigo; teste "Serve para" de todos os materiais (nenhum fica com lista vazia, menos ingredientes vendáveis); teste de "Desmontar inferiores" com peça trancada, de conjunto e +1 (não podem sumir).
**Tamanho:** médio — `01_data.js`, `04_systems.js`, `05_ui.js`, `06_main.js` (conversão no carregamento).

---

## Fase B — mundo maior

### Item 8 — Mapa novo: Deserto Rubro (nível 24 a 28)
**Você pediu:** "adicionar mais mapas"
**Como está hoje (fato):** 6 mapas (`01_data.js:REGIONS`); a última região (Ruínas, 18–25) só tem saída para o sul; nível máximo 30 (`MAXL`); o último patamar de equipamento é o nível 25 (`TIERLV`).
**Proposta:**
- **Ligação:** saída **leste das Ruínas** → Deserto Rubro (84×64).
- **Cenário:** areia, penhascos laranja, dunas, oásis com palmeiras, casas de barro em ruína, ossadas.
- **Clima:** tempestade de areia de vez em quando (partículas e vista um pouco mais escura, sem atrapalhar o toque).
- **Coleta:** palmeira (madeira antiga), **Veio de Ouro** (novo: Minério de Ouro → Lingote de Ouro na fornalha) e rocha.
- **Monstros (6):** Serpente das Dunas (cobra), Cuspidor de Areia (lagarto), Caveira Errante, Rex Cinzento, Morcego Dourado, Toupeira de Areia. Comportamentos no item 10.
- **Mini-chefe:** **Rex das Dunas** (T-rex ampliado). Investida e rugido que atordoa em cone; solta peça do conjunto das Dunas (item 14); renasce em 5 min (como os outros).
- **Chefe:** **Ciclope das Areias** (item 11).
- **Música:** "23 - Road" (escolhida pelo nome; não consigo ouvir daqui — troco se o dono não gostar).
- **História:** Capítulo 6 (item 15).
**Riscos e como evitar:** troca de mapa nova (Ruínas ↔ Deserto) → regressão de mapas com as saídas novas; pedra de teleporte nova no painel Mapa.
**Conflito:** nenhum (ver **D4** sobre o nível máximo).
**Como vou verificar:** regressão de mapas (todas as saídas, ida e volta); robô joga 5 min no Deserto no nível 26 com as 3 classes (mortes, XP/min, erros).
**Tamanho:** grande — `01_data.js`, `02_world.js` (bioma novo), `03_combat.js`, `01b_art.js`, `tools/`.

### Item 9 — Mapa novo: Cratera Vulcânica (nível 27 a 30)
**Você pediu:** "adicionar mais mapas"
**Proposta:**
- **Ligação:** saída **norte do Deserto** → Cratera Vulcânica (80×64).
- **Cenário:** chão de rocha vulcânica, **lagos de lava** (não dá para atravessar, como a água), árvores secas pontudas, pedregulhos.
- **Gêiseres de fogo:** círculo de aviso de 1 s e depois coluna de fogo; dano de 12% da vida e queimadura.
- **Coleta:** **Veio de Obsidiana** (novo), veio rúnico e rocha.
- **Monstros (6):** Chama Viva, Lagarto de Magma, Fera de Brasa, Larva Ígnea, Dragãozinho, Olho Flamejante (item 10).
- **Mini-chefe:** **Dragão Jovem** (dragãozinho amarelo ampliado). Voa, leque de bolas de fogo; solta peça do conjunto de Brasa.
- **Chefe:** **Senhor das Chamas** (item 11).
- **Música:** "24 - Final Area".
- **História:** Capítulo 7 (item 15).
**Riscos:** gêiser em cima da pedra de teleporte ou da saída → zona proibida de 4 ladrilhos ao redor de saídas, pedra e arena.
**Como vou verificar:** igual ao item 8, no nível 29.
**Tamanho:** grande — mesmos arquivos do item 8.

### Item 10 — Monstros com comportamentos novos
**Você pediu:** "dinâmicas de monstros diferentes"
**Como está hoje (fato):**
- 22 comportamentos de monstro e 5 de chefe (`03_combat.js:AI`); 7 afixos de elite (rápido, blindado, vampírico, explosivo, regenerante, gélido, venenoso — `01_data.js:AFFIX`).
- A Campina não tem monstro que ataca de longe (ideia adiada da rodada anterior, item 2).
**Proposta — 6 comportamentos novos** (todos com aviso no chão antes do golpe, como os de hoje):

| Comportamento | Monstro | O que faz |
|---|---|---|
| Kamikaze | Caveira Errante | voa até o herói, pisca 1 s com círculo de aviso e explode (dá para esquivar) |
| Areia | Serpente das Dunas | mergulha (só um rastro na areia), reaparece embaixo do herói com aviso de 0,8 s e morde |
| Sopro | Lagarto de Magma | para e sopra fogo em cone por 1,5 s; o chão fica queimando 3 s |
| Divisão | Larva Ígnea | ao morrer vira 2 larvas pequenas (que não se dividem de novo) |
| Leque | Dragãozinho, Cuspidor de Areia | mantém distância e atira 3 a 5 projéteis em leque |
| Totem | Olho Flamejante | fica parado atrás e dá escudo aos aliados próximos (aura visível) até ser destruído — vira alvo prioritário |

- **Campina:** acampamento novo de **Cobra-cuspideira** (nível 3–6), que cospe veneno de longe (1 projétil, comportamento Leque).
- **4 afixos de elite novos:**
  - **Protetor** — escudo de 15% da vida nos aliados próximos a cada 8 s;
  - **Teleportador** — some e reaparece atrás do herói a cada 6 s;
  - **Invocador** — chama 2 lacaios ao chegar à metade da vida;
  - **Espinhoso** — devolve 15% do dano corpo a corpo.
**Riscos:**
- Muitos projéteis no iPhone pesarem → limite de 40 projéteis de monstro na tela;
- Kamikaze injusto → aviso mínimo de 1 s em todas as dificuldades (no Pesadelo, 0,8 s);
- Divisão gerar XP infinito → as larvas filhas dão 20% do XP e não se dividem.
**Conflito:** nenhum.
**Como vou verificar:** teste "todos os monstros" já existente, ampliado para os novos (nasce, ataca, morre, sem erro); robô nas regiões novas; FPS com 12 monstros na tela.
**Tamanho:** grande — `03_combat.js`, `01_data.js`, `01b_art.js`.

### Item 11 — Dois chefes novos (e dois mini-chefes) com fases
**Você pediu:** "mais chefes"
**Como está hoje (fato):** 5 chefes com 3 fases cada (`03_combat.js`, `boss_*`); arena com coleira; volta em 10 min; único com 25% de chance e Fragmentos de Relíquia sempre (decisão do dono).
**Proposta:**
- **Ciclope das Areias** (Deserto, nível 28; desenho do Ciclope Demoníaco 50 px):
  - fase 1: raio do olho (linha de aviso que gira devagar) + pisão (anel);
  - fase 2: chama 3 Serpentes das Dunas;
  - fase 3: tempestade de areia na arena (redemoinhos que empurram) e o raio fica duplo.
- **Senhor das Chamas** (Vulcão, nível 30; Chama Gigante 50 px):
  - fase 1: chuva de meteoros (círculos de aviso) + onda de fogo (anel);
  - fase 2: o chão da arena ganha poças de lava que crescem; chama 2 Chamas Vivas;
  - fase 3: **se divide em 3 chamas menores** — é preciso apagar as 3 em 12 s, senão ele se recompõe com 20% da vida.
- **Mini-chefes:** Rex das Dunas e Dragão Jovem (itens 8 e 9).
- **Regras iguais às de hoje:** ATK = 1,25 × o comum mais forte da região (mini 1,2×, vida até 40% da do chefe); volta em 10 min (mini 5 min); único com 25% (1 arma por classe + 1 acessório, com efeito próprio); Fragmentos sempre; material do chefe (Olho do Ciclope, Coração de Brasa) usado nos conjuntos do item 14.
**Riscos:** a fase "dividir em 3" travar o chefe → teste específico (apagar as 3 / deixar 1 viva); contratos de 5 estrelas passam a sortear os chefes novos só para quem está no nível da região.
**Conflito:** nenhum.
**Como vou verificar:** robô luta com cada chefe nas 3 classes (Normal e Pesadelo): sem erro, as 3 fases acontecem, tempo de luta medido (meta: 1,5 a 4 min no Normal).
**Tamanho:** grande — `03_combat.js`, `01_data.js`, `01c_loot.js`, `01b_art.js`.

---

## Fase C — masmorras e conjuntos

### Item 12 — Sistema de masmorras (instâncias)
**Você pediu:** "algumas instâncias (Dungeons)"
**Como está hoje (fato):** não existe instância; todo mapa é fixo e guardado em `G.maps`.
**O que entendi (inferência):** uma aventura curta e fechada (5 a 10 min), com começo, meio e chefe, que dá para repetir por recompensa — o "programa" de uma sessão rápida no iPhone.
**Proposta:**
- **Entrada:** portal (boca de caverna ou portão de templo) num ponto fixo da região.
  - Tocar abre o painel: nome, nível recomendado, modo **Normal** ou **Heroico** (libera ao concluir o Normal), recompensas possíveis e "Entrar".
- **Mapa gerado na hora** (muda a cada entrada), com 6 salas ligadas por corredores:
  - sala inicial (segura, com saída);
  - 3 salas de combate: **as portas fecham** até limpar a sala; 2 ondas no Normal, 3 no Heroico; a última onda tem 1 elite;
  - 1 sala de desafio: armadilhas com aviso (espinhos que sobem, dardos em linha, lâminas de fogo) ou 3 alavancas a acionar em 60 s;
  - sala do chefe;
  - 50% de chance de uma sala de tesouro escondida (baú pequeno: materiais e 1 gema).
- **Nível dos monstros:** o seu nível, limitado à faixa da masmorra. Heroico: +2 níveis, vida ×1,4, dano ×1,25, elites com 2 afixos.
- **Se cair:** volta para a sala inicial com a vida cheia; as salas limpas continuam limpas; o chefe volta com a vida cheia. Vale a perda de XP da dificuldade, como hoje.
- **Sair:** portal da sala inicial ou Menu › "Sair da masmorra" (perde o progresso da instância).
- **Baú do chefe:**
  - 1 peça do conjunto da masmorra (sem repetir peça até ter as 5);
  - 1 gema (Normal) ou 2 (Heroico);
  - 3 a 5 materiais da região;
  - Fragmentos de Relíquia (2 ou 4);
  - único do chefe com 25% (mesma regra dos chefes).
- **XP de conclusão** (valor inicial, a medir com o robô): 20% do XP do nível no Normal e 30% no Heroico. Meta: XP/min dentro da masmorra no máximo 1,5× o de caçar na região.
- **Limite do baú:** ver **D5**. **Ouro:** ver **D6**.
- **Tela de fim:** tempo, quedas, golpes levados e medalha (bronze, prata, ouro).
**Suposições:** jogo solo (sem grupo); a masmorra não conta para o limite de spawns da região.
**Riscos e como evitar:**
- Troca de mapa (a causa de travamentos antigos) → usar o mesmo caminho `G.changing`, nunca zerar `G.scene`; o mapa da instância não entra em `G.maps`.
- Save no meio da masmorra → o save guarda "estava na masmorra X" e, ao carregar, põe o herói na porta dela, fora.
- Nuvem → o mesmo vale para o save na nuvem.
- Exploit de baú → limite do D5, gravado no save.
**Conflito com decisão anterior:** "equipamento só de mini-chefe e chefe" → respeitado: a peça vem do baú do **chefe** da masmorra.
**Como vou verificar:**
- teste novo `masmorra.js`: entra, limpa as salas, portas abrem e fecham, chefe, baú, sai, entra de novo (limite), cai e volta, salva no meio e carrega;
- robô completa cada masmorra nas 3 classes (tempo, quedas, XP/min);
- regressão de mapas.
**Tamanho:** grande — `02_world.js` (gerador de salas), `03_combat.js` (ondas e portas), `04_systems.js`, `05_ui.js`, `06_main.js`.

### Item 13 — Três masmorras
**Você pediu:** "algumas instâncias (Dungeons)"
**Proposta:**

| Masmorra | Nível | Entrada | Cenário | Monstros | Chefe |
|---|---|---|---|---|---|
| **Toca dos Guaxinins** | 8–12 | Bosque | caverna + Vila Abandonada | guaxinins ladrões, ratos, morcegos, toupeiras | **Guaxinim-Rei** (60 px): pula no herói, investida, rouba 1 poção e foge (bater nele devolve); fase 2 chama capangas e joga bombas |
| **Templo Esquecido** | 18–22 | Ruínas | Templo (colunas, estátuas, portões) | esqueletos, espectros, estátuas que atiram dardos (armadilha) | **Samurai Rubro** (48 px): combo de 3 golpes em cone e investida longa; fase 3 entra o **Samurai Azul** e os dois lutam juntos (vida dividida) |
| **Ninho do Tengu** | 28–30 | Cratera Vulcânica | Templo + Vulcão | monstros do vulcão + tengus menores | **Tengu Rubro** (82 px): mergulho em linha e leque de penas; fase 2 **transforma-se** e cria tornados que perseguem; fase 3 dois clones de ilusão |

- Música: "21 - Dungeon", "12 - Temple" e "40 - Crypt".
- Cada masmorra tem uma missão de apresentação (item 15) dada por uma NPC nova na vila, a **Arqueóloga**.
**Riscos:** o "rouba poção" do Guaxinim-Rei frustrar → rouba no máximo 1 por luta e a poção volta se ele morrer.
**Como vou verificar:** igual ao item 12, uma vez por masmorra.
**Tamanho:** grande — dados + 3 comportamentos de chefe.

### Item 14 — Conjuntos novos que se combinam (sinergias)
**Você pediu:** "sets de equipamentos diferentes que se combinam entre si"
**Como está hoje (fato, `01c_loot.js:SET_FAM`):**
- 3 famílias (placas, couro, tecido), presas a uma classe cada; bônus com 2 e 3 peças **do mesmo patamar**; só 3 peças (cabeça, corpo, pés).
- Não dá para combinar dois conjuntos (2+1 não forma nada).
**O que entendi (inferência):** montar o personagem misturando conjuntos e descobrindo combinações — o "quebra-cabeça" de equipamento que prende em jogos como Diablo.
**Proposta:**
- **6 conjuntos novos, de 5 peças** (cabeça, corpo, pés, anel, amuleto), para **qualquer classe**. O atributo principal de cada peça segue a classe de quem usa (ATK para Guerreiro e Arqueiro, ATK mágico para Mago).
- Com 5 espaços dá para montar **3+2** ou **2+2+1** de conjuntos diferentes.

| Conjunto | Onde cai | 2 peças | 3 peças | 5 peças |
|---|---|---|---|---|
| **Larápio** (nv 10) | Toca dos Guaxinins | +6% velocidade | +10% de chance de material extra | esquiva recarrega 30% mais rápido e, ao esquivar, +20% de dano por 2 s |
| **Caçador** (nv 15) | alvos do Quadro de Caçadas (item 17) | +8% de dano em elites e chefes | +5% crítico | marca o alvo: +15% de dano de todos os seus golpes nele por 5 s |
| **Guardião** (nv 20) | Templo Esquecido | +10% DEF | a cada 6 s, o próximo golpe recebido vem pela metade | ao bloquear assim, devolve 50% do dano |
| **Dunas** (nv 26) | Rex das Dunas, Ciclope das Areias | +5% crítico | +15% de dano crítico | ao esquivar, deixa uma miragem que atrai os monstros por 2 s |
| **Brasa** (nv 28) | Dragão Jovem, Senhor das Chamas | +8% de dano | golpes queimam | monstros que morrem queimando explodem |
| **Tengu** (nv 30) | Ninho do Tengu | +8% de velocidade de ataque e conjuração | 2 cargas de esquiva | a cada 10 s, o próximo ataque solta um tornado |

- **Sinergias** (com 2 ou mais peças de **cada** um de dois conjuntos):
  - Larápio + Caçador = **Rastreador** (+15% de material extra, +10% de dano em elites);
  - Caçador + Guardião = **Sentinela** (parado 1 s: +15% DEF e 1% de vida por segundo);
  - Larápio + Guardião = **Contragolpe** (depois de esquivar, o próximo golpe em 2 s vem pela metade);
  - Dunas + Brasa = **Vidro Fundido** (críticos queimam e deixam o chão em chamas 2 s);
  - Brasa + Tengu = **Tempestade de Fogo** (o tornado do Tengu pega fogo; sem 5 peças de Tengu, 1 tornado a cada 12 s);
  - Dunas + Tengu = **Vendaval** (esquivar dispara 3 lâminas de vento).
- **Coleção** (aba nova na bolsa): mostra as peças achadas de cada conjunto e as sinergias. As não descobertas aparecem como "???" com uma dica.
- **Nível das peças:** ver **D8**. Recomendado: as peças **acompanham o seu nível**, com força de 90% de uma peça forjada do mesmo nível mais o bônus de conjunto, para continuarem úteis e as combinações valerem o jogo todo.
- Os conjuntos antigos (placas/couro/tecido) continuam como estão.
- Aprimoramento, gemas e cadeado valem para as peças novas.
**Suposições:** o anel e o amuleto de conjunto disputam espaço com os acessórios forjados — escolha do jogador.
**Riscos e como evitar:** soma de bônus quebrar o equilíbrio → todos os valores são iniciais; o robô mede dano, quedas e XP/min com as 6 sinergias; teto de velocidade de ataque e de redução de dano igual ao de hoje.
**Conflito com decisão anterior:** "equipamento só de mini-chefe e chefe" → as peças vêm de chefe (masmorras, chefes novos) e de mini-chefe (Rex, Dragão Jovem e **alvos nomeados do Quadro de Caçadas, que contam como mini-chefes**: têm nome, barra própria e baú). Se o dono preferir mais rígido, o conjunto Caçador passa a cair dos mini-chefes antigos.
**Como vou verificar:** teste que equipa cada combinação de 2 conjuntos e confere o bônus aplicado; captura da Coleção; robô com 2 sinergias.
**Tamanho:** grande — `01c_loot.js`, `04_systems.js` (`calcStats`), `03_combat.js` (efeitos), `05_ui.js`.

---

## Fase D — missões, recompensas e motivos para voltar

### Item 15 — Missões com mecânicas novas (e capítulos 6 e 7)
**Você pediu:** "dinâmica de missões e recompensas"; "mais mecânicas … que dê mais vontade de jogar"
**Como está hoje (fato, `01_data.js:QUESTS`, `CONTRACTS`):**
- 28 missões; os objetivos são matar, coletar, cozinhar, fabricar, ir até um lugar, falar, elite, colher e descobrir.
- Os contratos têm 5 modelos (matar, coletar, fabricar, cozinhar, elite).
**O que entendi (inferência):** está repetitivo — tudo é "mate X / traga Y".
**Proposta — 5 tipos novos de objetivo:**
- **Escolta:** levar um NPC (mercador com carroça) de A até B; ele anda a 70% da sua velocidade e há 2–3 emboscadas no caminho; se ele cair, a missão recomeça do início, sem penalidade.
- **Defesa:** proteger um totem ou fogueira por 60–90 s contra 3 ondas; barra de vida do totem na tela.
- **Caçada:** seguir 3 rastros (pegadas que brilham, com seta) até um monstro nomeado.
- **Ativar:** acender 3–4 braseiros rúnicos em até 90 s, com monstros guardando cada um.
- **Resgate:** achar um NPC perdido na região e trazê-lo até a pedra de teleporte.
- **Missões novas:**
  - 8 secundárias (uma ou duas por região, inclusive as novas), cada uma com um tipo novo;
  - **Capítulo 6** (Deserto, 3 missões, termina no Ciclope);
  - **Capítulo 7** (Vulcão, 3 missões, termina no Senhor das Chamas);
  - 3 missões de apresentação das masmorras.
- **Contratos:** 3 modelos novos (defesa, caçada e "conclua a masmorra X").
**Suposições:** os NPCs novos usam personagens do pacote — **Caçadora** (Quadro de Caçadas) e **Arqueóloga** (masmorras) na vila.
**Riscos:**
- Escolta travar em obstáculo → o NPC segue um caminho calculado entre pontos livres e, se ficar preso 3 s, salta ao próximo ponto;
- Defesa durante troca de mapa → sair da região cancela e avisa;
- Save no meio → a missão volta ao início do objetivo.
**Conflito:** nenhum.
**Como vou verificar:** teste por tipo novo (concluir e falhar); robô faz uma escolta e uma defesa.
**Tamanho:** grande — `01_data.js`, `04_systems.js`, `03_combat.js`, `05_ui.js`.

### Item 16 — Recompensas melhores
**Você pediu:** "dinâmica de missões e recompensas"
**Como está hoje (fato):** missão paga XP e ouro fixos (`questPay`); contratos de 3 a 5 estrelas sorteiam gema, pedra de proteção ou peça de conjunto (`starReward`); não há escolha.
**Proposta:**
- **Escolha 1 de 3** ao entregar missão secundária ou de capítulo (ex.: gema, 3 poções maiores, pedra de proteção, material raro da região); pelo menos uma das três é útil para a sua classe. XP e ouro continuam fixos.
- **Medalha de desempenho** nas missões e contratos com mecânica (tempo e sem cair): prata = +1 material da região; ouro = +1 gema. O ouro não muda, para não mexer na economia.
- **Primeira vez:** +50% de XP na primeira conclusão de cada missão secundária.
- **Recompensa à vista:** o cartão da missão mostra XP, ouro, itens e "escolha 1 de 3" **antes** de aceitar.
- **Baú de capítulo:** ao fechar cada capítulo da história, 1 baú com 2 gemas, 1 pedra de proteção e Fragmentos.
**Riscos:** inflação de gemas → medir quantas gemas por hora o jogador recebe antes e depois (meta: no máximo +30%).
**Conflito:** "ouro só de missões" → respeitado (o ouro continua vindo só daqui).
**Como vou verificar:** teste de entrega com escolha; robô mede gemas/hora.
**Tamanho:** médio — `04_systems.js`, `05_ui.js`.

### Item 17 — Quadro de Caçadas e eventos de mapa
**Você pediu:** "mais mecânicas dentro do jogo, fazendo com que ele fique mais divertido e que dê mais vontade de jogar"
**Como está hoje (fato):** há contratos e diárias com sequência; não há evento no mapa nem alvo nomeado.
**Proposta:**
- **Quadro de Caçadas** (Caçadora, na vila): 3 alvos por dia, trocam à meia-noite.
  - Cada alvo é um **monstro nomeado** (ex.: "Dentuço, o Javali Cinzento"): elite com 2 afixos e 3× a vida, numa região do seu nível, marcado com seta ao entrar nela.
  - Conta como **mini-chefe** (barra própria; pode soltar peça do conjunto Caçador com 35% de chance).
  - Paga XP, ouro (é missão) e **Marcas de Caçador**.
- **Eventos de mapa** (ver **D7**): enquanto você está numa região de combate (nunca na vila nem em luta de chefe), sorteia 1 de 4 com aviso no alto e seta:
  - **Invasão:** 3 ondas num acampamento, em 90 s;
  - **Caravana atacada:** defender a carroça por 60 s;
  - **Guaxinim Dourado:** ele foge pelo mapa soltando sacos; é preciso acertá-lo 5 vezes em 40 s;
  - **Chuva de meteoros:** fragmentos caem com aviso; recolha 5 antes de esfriarem.
- **Recompensa dos eventos:** XP, Marcas, materiais e gemas — **sem ouro** (D6).
- **Marcas de Caçador** (moeda nova, aparece na bolsa) trocáveis com a Caçadora por: gemas de nível 1 e 2, Pedra de Proteção, receitas de pratos raros e poções maiores. **Não compram equipamento.**
**Riscos:**
- Evento aparecer em cima do herói → nasce a 8+ ladrilhos e longe de saídas;
- Acúmulo de Marcas → teto por dia (60) e preços a medir com o robô.
**Conflito:** "ouro só de missões" → eventos sem ouro; caçadas pagam ouro por serem missões. "Equipamento só de mini/chefe" → ver item 14.
**Como vou verificar:** teste de cada evento (começa, termina, paga, cancela ao sair da região); teste da virada do dia do Quadro.
**Tamanho:** grande — `04_systems.js`, `03_combat.js`, `05_ui.js`, `01_data.js`.

### Item 18 — Acabamento "profissional": conquistas, mapa-múndi e músicas
**Você pediu:** "para que ele fique um jogo profissional"
**Proposta:**
- **30 conquistas com títulos** (ex.: "Caça-Gosmas" por 100 gosmas; "Domador de Chamas" pelo Senhor das Chamas; "Arqueólogo" pelas 3 masmorras; "Alquimista de Combate" por 3 sinergias).
  - Cada uma dá 2 a 10 Marcas; o título escolhido aparece no painel do personagem e no cartão do save na tela inicial.
- **Mapa-múndi:** aba "Mundo" no painel Mapa, desenhada com o tileset de mapa-múndi do pacote.
  - Mostra as 8 regiões, as 3 masmorras, onde você está, chefes vencidos e masmorras concluídas.
  - Tocar numa pedra de teleporte já visitada viaja (como hoje).
- **Músicas novas:** Deserto, Vulcão, 3 masmorras, eventos ("28 - Tension") e chefes novos ("34 - Fight").
**Riscos:** tamanho do download das músicas → MP3 mono 40 kbps, como as de hoje (~0,5 MB cada; meta: +4 MB no máximo).
**Como vou verificar:** teste de conquistas (3 delas disparam); captura do mapa-múndi; teste de som (o botão "Testar som" toca a faixa nova).
**Tamanho:** médio — `04_systems.js`, `05_ui.js`, `06_main.js`, `tools/`.

---

## Olhando o conjunto

- **Dependências:** item 1 (arte) destrava 2, 3, 4, 6, 8–13. Os itens 8–9 (mapas) vêm antes do 11 (chefes) e do 13 (Ninho do Tengu). O item 12 (motor de masmorra) vem antes do 13. O item 14 (conjuntos) depende das fontes dos itens 11, 13 e 17.
- **Ordem:**
  - Fase A (itens 1–7);
  - Fase B (8–11);
  - Fase C (12–14);
  - Fase D (15–18).
  - Cada fase é publicada (artefato + site + GitHub) assim que fica pronta, para o dono já jogar.
- **Equilíbrio:** conjuntos + sinergias + recompensas novas somam poder. No fim da fase D, o robô mede XP/min, quedas e tempo de chefe nas 3 classes × Normal e Pesadelo, comparando com hoje; o que passar das metas é ajustado antes de publicar.
- **Save:** campos novos (`P.dg` masmorras, `P.sets` coleção, `P.marks`, `P.bounty`, `P.achv`, `P.locks`) com valor padrão ao carregar save antigo (inclusive os campos de dentro, que o `startGame` não preenche sozinho).
- **Tamanho total (opinião):** muito grande — é a maior rodada até agora (4 fases, 3 grandes). Faço na ordem acima e publico a cada fase. Se não couber tudo hoje, o que faltar segue já especificado neste arquivo.

## Decisões do dono

| Nº | Pergunta | Opções (recomendada primeiro) |
|---|---|---|
| D1 | Pacote de arte | **(a)** Ninja Adventure completo, versão dez/2026 · (b) procurar outro pacote (troca todo o visual; mais tempo e risco de misturar estilos) |
| D2 | Bruxa-Mãe | **(a)** bruxa montada no Sapo Gigante; na metade da vida o sapo cai e ela luta a pé · (b) virar "Sapo-Rei do Brejo" (muda missões e itens) · (c) só a bruxa ampliada |
| D3 | Drops e mochila | **(a)** moderado: juntar 2 pares, organizar em grupos, "Serve para", vender excedente, desmontar inferiores, cadeado · (b) radical: 1 material de monstro por região (refaz muitas receitas) |
| D4 | Nível máximo | **(a)** continua 30 (Deserto 24–28, Vulcão 27–30; a evolução nova vem de conjuntos, únicos e masmorras) · (b) subir para 35 (exige outra linha de equipamentos; outra rodada) |
| D5 | Baú do chefe da masmorra | **(a)** 1 vez a cada 15 min por masmorra; entrar é sempre livre · (b) 3 por dia por masmorra · (c) sem limite |
| D6 | Ouro | **(a)** masmorras e eventos sem ouro; ouro vem de missões, contratos (inclusive "conclua a masmorra") e Quadro de Caçadas · (b) o baú da masmorra dá um pouco de ouro (muda a regra "ouro só de missões") |
| D7 | Eventos de mapa | **(a)** 1 a cada 8–12 min na região onde você está · (b) a cada 4–6 min · (c) desligados |
| D8 | Nível das peças de conjunto novas | **(a)** acompanham o seu nível (não ficam velhas) · (b) nível fixo, como os equipamentos de hoje |

## Implementação (10–11/12/2026)

Todas as fases (A, B, C e D) foram implementadas. A fase A foi publicada em 10/12; B, C e D saem juntas, depois da auditoria independente (a publicação fase a fase atrasou porque as fases B–D foram testadas juntas).

### Desvios conscientes (o que mudou em relação à proposta, e por quê)
- **Masmorras:** lanternas no lugar de alavancas e colunas no lugar de estátuas (eram as peças do pacote que liam melhor no celular); baú do chefe dá **12% (Normal) / 18% (Heroico)** do XP do nível, não 20%/30% (robô: com 20% o XP/min passava de 2,5× o de caçar); **3 ondas** nas salas de desafio no Normal; XP do Guaxinim-Rei cortado pela metade (Toca rendia 1,5–2,9× a caça).
- **Quadro de Caçadas** ficou com a **Vera** (caçadora que já existia), não com NPC nova; as caçadas renovam à **meia-noite local**, as diárias continuam no horário UTC.
- **Arqueóloga Lia** (NPC nova na vila) cuida das masmorras e do mapa-múndi.
- **"+50% de XP da primeira vez"** vale uma vez por missão secundária.
- **Escolta:** o mercador leva um **cavalo de carga** do pacote (a carroça desenhada em 2× parecia um armário); todos os textos dizem "cavalo de carga".
- **Gemas (meta de no máximo +30% por hora):** eventos dão gema só com **10%** de chance; o Guaxinim Dourado derruba **1 saco por acerto** (no máximo 5; 10% de chance de gema por saco — com 15% a auditoria mediu ~1 gema por guaxinim), antes era um saco a cada 4 s e deixar o guaxinim vivo rendia mais; loja de Marcas: gema simples **20**, gema lapidada **55** (teto de 60 Marcas/dia = no máximo 3 gemas simples/dia).
- **Encontros (achados do robô que joga escolta e defesa):** monstro de encontro que você acerta larga o cavalo/totem/menino e vem atrás de você; o monstro deixa o objeto em paz se o herói estiver a menos de 96 px dele **ou** a menos de 128 px do cavalo/totem/menino (antes: 64 px do monstro); dano no objeto 2 (elite 4; antes 4/7); os avisos dizem "Fique perto do…"; monstro de encontro não desiste da perseguição, e se ficar perdido longe do herói por 10 s, foge (a escolta travava esperando por ele); a seta aponta para quem sobrou da emboscada.
- **Monstros à distância** sem linha de visão agora seguem o caminho a pé até o herói, contornando paredes (o robô Arqueiro ficava parado numa sala do Templo, com o esqueleto arqueiro preso do outro lado da parede).
- **Mapa-múndi:** a nota de uso foi para baixo do mapa, junto da legenda, e o mapa limita a largura pela altura da tela (no iPhone deitado aparecia cortado embaixo).
- **Correção encontrada pelo caminho:** desde a fase B o mini-chefe não dava gema nem pedra de proteção (um comentário engoliu o código); voltou.
- **Busca de lugar das missões** olha todos os ladrilhos da faixa (antes sorteava 900 pontos e às vezes a missão dos braseiros não começava na mina).

- **Auditoria independente (11/12) — achados corrigidos antes de publicar:**
  - **Baús de masmorra (gemas, meta do item 16):** o baú do chefe dá gema em **50%** no Normal (a proposta dizia 1 sempre) e **1 + 50% de outra** no Heroico (a proposta dizia 2); o baú escondido dá gema em **25%** (senão 1 Fragmento de Relíquia). Herói **mais de 4 níveis acima** da masmorra não recebe gema nem único (peça do conjunto, materiais, fragmentos e XP continuam) e a tela de fim avisa "Masmorra fácil para o seu nível". O XP do baú usa o nível da masmorra, não o do herói.
  - **Medalhas:** defesa e caravana duram tempo fixo; nelas a medalha olha só a vida do objeto (antes nunca davam Ouro).
  - **Senhor das Chamas:** ao se dividir não fica mais "vulnerável!" nem enfurecido.
  - **Quadro de Caçadas:** alvo derrotado e não entregue não some à meia-noite; voltar o relógio não refaz o quadro.
  - **Tela:** letreiros em fila (o de nível novo não apaga o de vitória); com barra de chefe ou de encontro aparece 1 aviso só, e em tela estreita o aviso desce abaixo da barra; barra de encontro numa linha; abas com 44 px no toque; aura do Olho Flamejante mais forte (sumia na areia); contrato não paga duas vezes com toque duplo.
  - **Nomes:** "Arco do Caçador" virou **"Arco de Caça"** (confundia com o conjunto Caçador) e "Amuleto Lupino" virou **"Amuleto da Alcateia"**.

### Fora do escopo, anotado para depois
- Classes nos chefes e masmorras: o Arqueiro mata chefes de masmorra 2 a 4× mais rápido; o Mago caiu 6 vezes e não venceu o chefe do Ninho do Tengu no robô (nível 29, equipamento comum).
