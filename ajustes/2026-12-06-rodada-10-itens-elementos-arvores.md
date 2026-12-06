# Rodada de 10 ajustes — elementos, árvores, esfolar e chefes (6/12/2026)

Status: **aprovado pelo dono em 6/12/2026 ("ok") — todas as recomendações (D1 a, D2 a, D3 a, D4 a, D5 a, D6 a, D7 a, D8 a)**.

Medições feitas para esta especificação:
- `tests/audit/forca_chefes.js`: vida e ataque de cada chefe, mini-chefe, raro e elite no nível do chefe.
- `tests/audit/lich_debug.js`: luta do Lich com os filactérios.

---

### Item 1 — Elementos nos monstros e nas magias
**Você pediu:** "Inserir a categoria elemental nos monstros e nas habilidades do mago, inserindo vantagens conforme a categoria do elemento. Magia de água (nevasca) tem vantagem contra monstros de fogo. Magia de raio tem fraqueza contra monstros de pedra."

**Como está hoje (fato):**
- As magias já têm elemento: Bola de Fogo, Meteoro e Inferno são fogo; Nevasca e Prisão de Gelo são gelo; Raio é raio; o Projétil Arcano é arcano (`src/01_data.js`, campo `el`).
- Os monstros só têm uma lista de fraquezas (`weak`), com +50% de dano (`src/03_combat.js:123`). Só 8 monstros têm fraqueza:
  - fraco a fogo: gosmas, cogumelo, bambu, aranhas;
  - fraco a raio: lodo de cristal;
  - fraco a gelo: fogo-fátuo.
- Não existe resistência a nenhum elemento, e o monstro não mostra a que tipo pertence.

**O que entendi (inferência):** cada monstro deve ter um tipo visível. Escolher a magia certa para cada monstro deve fazer diferença: uma acerta forte, outra acerta fraco.

**Proposta:**
- Tipos de monstro:

  | Tipo | Monstros |
  |---|---|
  | Fera | rato, javali, lobos, guaxinim, morcego, ciclope |
  | Natureza | gosmas e Rei Gosma, vespa e ninho, cogumelo, bambu, aranhas e Mãe-Aranha, bruxas e Bruxa-Mãe |
  | Pedra | golem, Golem Ancestral, toupeira |
  | Água | lodo de cristal, sapo, crocodilo |
  | Fogo | fogo-fátuo, Demônio Rubro |
  | Sombra | esqueletos, espectro, necromante, Lich |

  O mini-chefe herda o tipo do monstro de base.
- Tabela de vantagens (o ataque está nas linhas):

  | Ataque | Forte contra (×1,5) | Fraco contra (×0,5) |
  |---|---|---|
  | Fogo | Natureza | Fogo, Água |
  | Gelo/água (Nevasca, Prisão) | Fogo | Água |
  | Raio | Água | Pedra |
  | Arcano | Sombra (×1,25) | — |
  | Físico (Guerreiro, Arqueiro) | — | — |

- A tabela substitui a lista `weak` atual. Todas as fraquezas que existem hoje continuam valendo (gosma a fogo, lodo a raio, fogo-fátuo a gelo).
- Na tela:
  - o tipo aparece como uma bolinha colorida ao lado do nome, na barra do chefe e no Bestiário (desde o 1º abate);
  - ao acertar, aparece "Eficaz!" em amarelo ou "Resiste" em cinza, no máximo 1 vez a cada 0,5 s por monstro;
  - a descrição de cada magia passa a dizer o elemento e contra quem é forte.

**Suposições:**
- Você chamou a Nevasca de "água". Mantive o nome do elemento como "Gelo (água)": gelo é água congelada.
- O dano físico continua neutro.
- Monstros ainda não causam dano elemental em você: isso fica fora desta rodada.

**Riscos e como evitar:**
- Raio ×0,5 contra pedra deixa o Mago mais lento na Mina e contra o Golem Ancestral. Ele ainda tem Fogo e Gelo, que são neutros contra pedra. Vou medir com o robô na Mina.
- Lembrar a pendência registrada: o Mago já rende menos XP que o Arqueiro.

**Conflito com decisão anterior:** nenhum.

**Como vou verificar:**
- Teste que acerta cada tipo com cada elemento e confere o multiplicador.
- Robô do Mago na Mina e na Campina, antes e depois.
- Captura do Bestiário e da barra do chefe.

**Tamanho:** médio. Arquivos: `01_data.js`, `03_combat.js`, `05_ui.js`.

---

### Item 2 — Conjurar andando
**Você pediu:** "A conjuração da quarta skill não pode ser interrompida ao andar. Não deve ser necessário conjurar parado."

**Como está hoje (fato):**
- `src/03_combat.js:updateCast` cancela qualquer conjuração com mais de 0,7 s se o herói andar.
- Isso pega o Meteoro (1,6 s × redução), o Inferno (1,2 s) e às vezes a Nevasca.
- Durante a conjuração, a velocidade cai para 40%.
- Levar um golpe de mais de 12% da vida tem 50% de chance de interromper.

**Proposta:**
- Andar nunca cancela a conjuração, de nenhuma classe.
- Velocidade enquanto conjura: 70% (hoje é 40%).
- A interrupção por golpe forte continua como está, para não virar "lança tudo sem risco".

**Como vou verificar:** teste que conjura o Meteoro andando em linha reta e confere que ele cai.

**Tamanho:** pequeno. Arquivo: `03_combat.js`.

---

### Item 3 — Efeito especial na maestria máxima
**Você pediu:** "Habilidades completamente masterizadas podem conceder efeitos especiais. (Exemplo: Nevasca possui a chance de congelar os inimigos conforme os hits batem, ao congelar, altera a propriedade do inimigo para água, fazendo com que golpes elétricos causem mais dano.)"

**Como está hoje (fato):**
- A maestria vai até 10.
- Cada nível dá +5% de dano, +4% de área e −2,5% de recarga.
- Os visuais mudam na maestria 4, 7 e 10 (`src/03_combat.js:mTier`).
- Não há nenhum efeito novo na maestria 10.

**Proposta:**
- Na maestria 10, cada habilidade ativa ganha um "Efeito de Mestre". Quando acontece, aparece o aviso "Efeito de Mestre: …" e uma linha no painel da habilidade.

  **Guerreiro**
  - Investida: atordoa por 1 s quem atingir.
  - Giro de Lâmina: puxa os inimigos 2 m para perto antes do golpe.
  - Grito de Guerra: inimigos a até 5 m ficam com −20% de ATK por 6 s.
  - Golpe Sísmico: um tremor 1 s depois causa mais 50% do dano.
  - Égide: ao terminar, explode e causa 50% do dano que absorveu.
  - Fúria Sangrenta: cada abate prolonga a fúria em 1 s (no máximo +4 s).
  - Bandeira de Batalha (nova, item 4): inimigos dentro da área ficam 30% mais lentos.

  **Mago**
  - Bola de Fogo: quem morrer queimando explode, causando 60% do dano numa área de 2 m.
  - Nevasca: cada acerto tem 8% de chance de congelar por 1,5 s. O congelado fica **Encharcado** por 4 s: vira tipo Água, então o Raio causa ×1,5. Chefes não congelam, mas ficam Encharcados.
  - Raio em Cadeia: +2 saltos, e atordoa por 0,4 s quem estiver Encharcado.
  - Meteoro: deixa o chão em chamas por 3 s.
  - Inferno: puxa os inimigos devagar para o centro.
  - Prisão de Gelo: ao terminar, estilhaça e causa 80% do dano numa área de 2 m (e encharca).
  - Tempestade Arcana (nova, item 4): cada raio tem 20% de chance de saltar para outro alvo.

  **Arqueiro**
  - Tiro Múltiplo: as flechas atravessam 1 inimigo.
  - Rolamento: deixa uma fumaça por 2 s que deixa os inimigos 40% mais lentos.
  - Flecha Perfurante: +15% de dano para cada inimigo atravessado.
  - Chuva de Flechas: a última onda atordoa por 0,8 s.
  - Armadilha: arma 2 de uma vez.
  - Flecha Arcana: explode no fim do caminho, com 50% do dano numa área de 2 m.
  - Tiro Certeiro (novo, item 4): se matar o alvo, a recarga cai pela metade.
- O ataque básico fica de fora. Você falou em habilidades.

**Suposições:** os números são iniciais e serão medidos com o robô. Os efeitos dos chefes vêm mais fracos onde houver controle (congelar, atordoar).

**Riscos e como evitar:**
- Atordoar demais deixa o jogo fácil. Por isso os tempos são curtos e chefes não ficam presos.
- Desempenho: chamas e fumaça usam os mesmos efeitos visuais de hoje. Vou medir o FPS.

**Conflito com decisão anterior:** nenhum.

**Como vou verificar:**
- Teste que põe cada habilidade na maestria 10 e confere o efeito (congelar, encharcar, Raio ×1,5 etc.).
- FPS com 4 habilidades na maestria 10.

**Tamanho:** grande. Arquivos: `03_combat.js`, `01_data.js`, `05_ui.js`.

---

### Item 4 — Três ramos de habilidades por classe
**Você pediu:** "Árvores de habilidades diferentes para cada classe (Exemplo: Mago de gelo, mago de fogo e arcanista, por exemplo)"

**Como está hoje (fato):**
- Cada classe tem uma árvore com 7 nós: 4 ativas e 3 passivas, liberadas nos níveis 1, 4 e 8 (`TREES` em `src/01_data.js`).
- No nível 15, depois da missão "Caminho do mestre", você escolhe 1 de 2 especializações. Cada uma dá um bônus e uma 5ª habilidade (`SPECS`).
- São 5 botões de habilidade na tela.

**O que entendi (inferência):** escolher um estilo de jogo dentro da classe e montar o personagem nele.

**Proposta:**
- Cada classe ganha 3 ramos de 4 nós, nos níveis 1, 4, 8 e 15. Cada nó tem até 5 níveis, e cada nível custa 1 ponto.
- No ramo, é preciso ter o nó anterior. É possível misturar ramos.
- A especialização deixa de existir: ela vira os ramos (ver D4).

| Classe | Ramo | Nv 1 | Nv 4 | Nv 8 | Nv 15 (chave) |
|---|---|---|---|---|---|
| Mago | Piromante | Bola de Fogo | Brasa Viva* (P) | Meteoro | Inferno |
| Mago | Criomante | Nevasca | Escudo de Mana (P) | Prisão de Gelo | Coração Gélido* (P) |
| Mago | Arcanista | Raio em Cadeia | Mente Clara (P) | Foco Arcano (P) | Tempestade Arcana* |
| Guerreiro | Cavaleiro | Investida | Pele de Ferro (P) | Golpe Sísmico | Égide |
| Guerreiro | Berserker | Giro de Lâmina | Sede de Sangue (P) | Lâmina Afiada (P) | Fúria Sangrenta |
| Guerreiro | Comandante* | Grito de Guerra | Presença* (P) | Bandeira de Batalha* | Inabalável* (P) |
| Arqueiro | Caçador | Tiro Múltiplo | Pontas Envenenadas (P) | Armadilha | Predador* (P) |
| Arqueiro | Patrulheiro | Rolamento | Pés Leves (P) | Flecha Arcana | Vento Veloz* (P) |
| Arqueiro | Atirador* | Flecha Perfurante | Olho de Águia (P) | Chuva de Flechas | Tiro Certeiro* |

(P) = passiva. * = novo.

- Habilidades novas (valores iniciais, a medir):
  - **Brasa Viva:** queimaduras +15% de dano e +0,5 s por nível.
  - **Coração Gélido:** +4% de dano de gelo por nível; a lentidão sobe de 50% para 65%; a Nevasca dura +1 s.
  - **Tempestade Arcana:** 5 raios caem em 3 s numa área de 3 m, cada um com 90% (+15% por nível) do ATKM, tipo raio. Custa 40 de energia, recarga 16 s, conjuração 1,0 s.
  - **Presença:** inimigos a até 4 m causam −3% de dano por nível.
  - **Bandeira de Batalha:** crava uma bandeira por 8 s; dentro da área, +10% de ATK (+3% por nível) e +1% de vida por segundo. Custa 25, recarga 20 s.
  - **Inabalável:** imune a atordoar e a ser empurrado; +3% de vida máxima por nível.
  - **Predador:** +5% de dano em elites, mini-chefes e chefes por nível (o antigo bônus do Caçador).
  - **Vento Veloz:** +3% de velocidade e esquiva recarregando 6% mais rápido por nível (o antigo bônus do Patrulheiro).
  - **Tiro Certeiro:** carrega 1,2 s (dá para andar) e dispara uma flecha de 400% (+50% por nível) do ATK que ignora metade da DEF. Custa 30, recarga 14 s.
- **Botões da tela:** continuam 5. No painel de habilidades, cada ativa aprendida tem "Pôr no botão 1–5". As primeiras ativas aprendidas preenchem os botões sozinhas.
- Pontos: são 29 até o nível 30, para 60 níveis possíveis. É preciso escolher, e esse é o objetivo.
- **Saves antigos** (ver D5): os pontos de habilidade são devolvidos uma vez, com aviso. A maestria já ganha fica. Quem já tinha especialização volta a ter os pontos para gastar.
- A missão "Caminho do mestre" passa a dar +2 pontos de habilidade, em vez de liberar a especialização.
- **Redefinir habilidades** (botão no painel): a primeira vez é grátis; depois custa 60 × nível em ouro. É o mesmo padrão da redistribuição de atributos, que custa 40 × nível.

**Suposições:**
- Os nomes dos ramos e das habilidades novas são meus. Pode trocar qualquer um.
- A 3ª árvore do Guerreiro (Comandante) e a do Arqueiro (Atirador) são ideias minhas, porque você só deu o exemplo do Mago.

**Riscos e como evitar:**
- **Save antigo:** `P.ranks` e `P.spec` são migrados com a devolução de pontos. Vou testar com um save antigo e com a nuvem.
- **Equilíbrio:** habilidades novas dão mais dano no geral. Vou rodar o robô nas 3 classes, em Normal e Pesadelo.
- **Tela do iPhone:** a árvore passa de 3 para 4 linhas e de 3 para 3 colunas com nomes. Vou conferir numa tela de 844×390.
- **Arte:** os ícones novos vêm de ícones que o atlas já tem. Os efeitos reutilizam os de hoje (raio, fogo, bandeira com sprite de estandarte do pacote Ninja, se houver; senão, uma placa).

**Conflito com decisão anterior:** o CLAUDE.md cita "especializações no nível 15". Elas passam a ser os ramos (D4).

**Como vou verificar:**
- Teste que aprende cada nó e lança cada ativa nova.
- Teste de migração de save antigo (com especialização).
- Robô nas 3 classes.
- Captura da árvore no tamanho do iPhone.

**Tamanho:** grande. Arquivos: `01_data.js`, `03_combat.js`, `04_systems.js`, `05_ui.js`, CSS em `tools/index.template.html`.

---

### Item 5 — Passivas também com pontos
**Você pediu:** "Habilidades passivas também precisam de pontos de habilidades para serem upadas"

**Como está hoje (fato):**
- As passivas da árvore (Pele de Ferro, Mente Clara etc.) já custam 1 ponto por nível, do 1 ao 5 (`src/05_ui.js:canLearn`).
- A passiva da classe, que entrou na rodada passada (Vigor de Batalha, Fluxo Arcano, Olho de Caçador), é fixa e não sobe de nível.

**O que entendi (inferência):** a passiva da classe deve evoluir com pontos, como as outras.

**Proposta:**
- A passiva da classe aparece no topo da árvore, começa no nível 1 grátis e sobe até o 5, com 1 ponto por nível:
  - Vigor de Batalha: recupera 0,4% + 0,1% da vida por segundo por nível; continua dando 2% por abate e +25% em chefes.
  - Fluxo Arcano: +30% + 5% de recarga de energia por nível.
  - Olho de Caçador: +10% + 3% de dano de longe por nível.
- As passivas da árvore continuam custando pontos.

**Como vou verificar:** teste que sobe cada passiva de classe e confere o número no painel de atributos.

**Tamanho:** pequeno.

---

### Item 6 — Contratos com "NaN XP" e "undefined ouro"
**Você pediu:** "Alguns contratos ativos ainda estão com NaN xp e undefined ouro"

**Sintoma:** em Missões → Contratos ativos aparece "NaN XP · undefined ouro" (está na sua captura).

**Causa (fato):**
- Desde a rodada que passou a calcular a recompensa na hora (`contractPay`), o contrato não guarda mais XP e ouro.
- A tela de Missões (`src/05_ui.js:pQuests`) ainda lê os campos antigos `c.xp` e `c.gold`, que ficaram vazios.

**Correção:** a tela vai usar `contractPay(c)`, como o quadro de contratos já faz.

**Defeito extra que achei na sua captura:**
- A fonte pixelada troca "fi" por "A": "undefined" virou "undeAned", e "filactérios" vira "Alactérios" no aviso do Lich.
- Causa: a fonte junta letras (ligadura).
- Correção: desligar as ligaduras no CSS (`font-variant-ligatures: none`).

**Como vou verificar:**
- Teste com 3 contratos ativos de cada tipo (incluindo culinária), conferindo que nenhum texto tem NaN ou undefined.
- Captura do aviso com "filactérios".

**Tamanho:** pequeno.

---

### Item 7 — Quadrado verde no mapa quando a missão pode ser entregue
**Você pediu:** "No mapa do jogo, deve mostrar o quadrado verde que indica que a missão pode ser entregue quando já estiver concluída."

**Como está hoje (fato):**
- No minimapa, todos os NPCs são um ponto branco de 4 px (`src/05_ui.js:drawMini`).
- Só a cabeça do NPC mostra "?".
- O botão "Missões" fica destacado quando há algo pronto.

**Proposta:**
- **Minimapa:**
  - NPC com missão pronta para entregar: quadrado verde de 8 px, piscando devagar.
  - NPC com missão nova: quadrado amarelo de 6 px.
  - Quadro de contratos com contrato pronto: quadrado verde.
- **Mapa grande (Pedras-guia):** a Vila ganha a etiqueta verde "Entregar missão" quando houver algo pronto e você estiver em outra região.

**Como vou verificar:** teste que completa uma missão e confere a cor do pixel do NPC no minimapa, mais uma captura.

**Tamanho:** pequeno.

---

### Item 8 — Esfolar no corpo do animal
**Você pediu:** "Os drops dos monstros podem ir para a bolsa normal, mas o esfolar precisa ser executado como na profissão do lenhador, tendo que ir até o monstro caído e esfolando-o para obter materiais de confecção de armaduras (como o couro, etc)"

**Como está hoje (fato):**
- Ao matar um animal, o jogo sorteia os itens e põe direto na bolsa, inclusive o couro (`src/04_systems.js`, abate).
- A profissão Esfolar sobe sozinha no abate e só dá chance de material extra (5% + 2% por nível).

**Proposta:**
- Couro cru, pele de lobo e escama **saem dos itens do abate** e só vêm esfolando.
- Carne, presa e o resto continuam caindo direto na bolsa.
- Animais com couro (rato, javali, toupeira, lobos, crocodilo e os mini-chefes deles) deixam o **corpo caído** por 30 s:
  - o sprite do animal fica deitado e escurecido;
  - aparece o botão "Esfolar", o mesmo de coletar.
- Esfolar leva 1,5 s, com barra igual à do Lenhador, e fica 4% mais rápido por nível da profissão.
- Cada corpo dá 1 couro garantido. Elites e mini-chefes dão 2.
- Bônus da profissão:
  - chance de +1 couro: 5% + 2% por nível;
  - nível 10: chance de também tirar a presa;
  - nível 20: o extra vem em dobro.
- A profissão só sobe esfolando, não mais no abate.
- No máximo 10 corpos no mapa; o mais antigo some primeiro. Trocar de mapa apaga os corpos.

**Suposições:** nenhuma ferramenta é necessária (D7).

**Riscos e como evitar:**
- **Missões que pedem couro:** continuam funcionando, porque o couro entra pelo mesmo caminho de coleta (`addItem`).
- **Ritmo:** juntar couro fica mais lento, porque exige parar. Hoje o couro cru cai em 35% a 70% dos abates. Esfolando, vem 100% dos corpos que você esfolar.
- **Combate:** esfolar no meio da luta é arriscado, como cortar árvore. É intencional.

**Conflito com decisão anterior:** nenhum. Equipamento continua só de chefe e mini-chefe.

**Como vou verificar:**
- Teste: matar um javali e conferir que não veio couro; esfolar e conferir que veio couro e que a profissão subiu; o corpo some em 30 s.

**Tamanho:** médio. Arquivos: `03_combat.js`, `04_systems.js`, `01b_art.js`.

---

### Item 9 — Chefe ficou "Imune" para sempre
**Você pediu:** "Chefe bugou imune"

**Sintoma:** na captura, o Lich mostra "protegido", a barra está cheia, nenhum filactério aparece no minimapa e todo golpe dá "Imune".

**O que testei (fato):**
- No caminho normal, a luta funciona.
- Com 60% de vida, os 2 filactérios surgem a 4 tiles do Lich.
- Destruindo os dois, o Lich fica vulnerável (`tests/audit/lich_debug.js`).

**Causa provável (inferência):**
- A conferência "os filactérios caíram?" só roda dentro da IA do Lich (`src/03_combat.js:boss_lich`). A IA não roda enquanto o chefe está voltando para o centro da arena, e nesse estado ele cura 40% por segundo.
- Se o Lich empaca na volta (parede ou decoração no caminho), fica preso nesse estado: cura até o cheio e continua "protegido" mesmo sem filactérios. A barra cheia da captura combina com isso.
- O Lich também não reinicia a luta quando reseta: a fase e a proteção ficam.

**Correção:**
1. A conferência dos filactérios passa a rodar a cada quadro, em qualquer estado do chefe.
2. Rede de segurança: chefe "protegido" sem nenhum filactério vivo fica vulnerável na hora.
3. Chefe voltando que não avança por 3 s é posto direto no centro da arena.
4. Quando o chefe reseta (você saiu da arena ou morreu), a luta volta ao começo: fase 1, sem proteção, e somem os filactérios e as invocações.
5. Os filactérios aparecem roxos no minimapa.

**Como vou verificar:**
- Teste A: filactérios destruídos enquanto o chefe volta.
- Teste B: chefe preso na volta.
- Teste C: reset no meio da fase 2.
- Nos três, o chefe precisa ficar vulnerável e a luta precisa recomeçar certo.

**Tamanho:** pequeno. Arquivo: `03_combat.js`.

---

### Item 10 — Monstro mais forte que o chefe Lich
**Você pediu:** "Tem um monstro de elite que tá mais forte que o Boss lich"

**Como está hoje (fato, `tests/audit/forca_chefes.js`, dificuldade Normal, nível do chefe):**

| Região | Comum mais forte (vida / ataque) | Elite (vida / ataque) | Raro (vida / ataque) | Mini-chefe (vida / ataque) | **Chefe (vida / ataque)** |
|---|---|---|---|---|---|
| Campina | 386 / 20 | 1.003 / 27 | 2.481 / 35 | 1.736 / 30 | **3.150 / 12** |
| Bosque | 648 / 41 | 1.685 / 55 | 6.075 / 55 | 13.365 / 66 | **6.300 / 18** |
| Mina | 945 / 60 | 2.457 / 81 | — | 4.725 / 84 | **11.200 / 26** |
| Pântano | 903 / 67 | 2.348 / 91 | — | 5.418 / 94 | **14.700 / 30** |
| Ruínas | 954 / 75 | 2.480 / 102 | 28.938 / 126 | **69.451 / 151** | **21.000 / 36** |

**Causa (fato):**
- O ataque dos chefes não cresce com o nível. O dos monstros comuns cresce 22% por nível.
- Raros e mini-chefes recebem um multiplicador de vida que também cresce com o nível.
- Resultado nas Ruínas:
  - o mini-chefe Demônio Rubro tem 3,3 vezes a vida do Lich e 4 vezes o ataque;
  - até um esqueleto comum bate o dobro do Lich.
- No Bosque, o Ciclope Errante tem o dobro da vida da Mãe-Aranha.
- O "elite" que você viu provavelmente era o Demônio Rubro (mini-chefe ou raro). Ele tem o nome dourado, como os elites. Isso é inferência.

**Proposta (ordem fixa: comum < elite < raro < mini-chefe < chefe):**
- **Chefe:** a vida fica como está, porque o tempo de luta já foi medido. O ataque passa a ser 1,25 vez o ataque do comum mais forte da região (D8):
  - Rei Gosma 12 → 25;
  - Mãe-Aranha 18 → 51;
  - Golem Ancestral 26 → 75;
  - Bruxa-Mãe 30 → 84;
  - Lich 36 → 94.
- **Mini-chefe:** vida limitada a 40% da do chefe e ataque de 1,15 vez o comum mais forte:
  - Demônio Rubro 69.451 / 151 → 8.400 / 86;
  - Ciclope Errante 13.365 → 2.520.
- **Raro:** vida limitada a 25% da do chefe e ataque de 1,1 vez o comum mais forte (Demônio raro 28.938 → 5.250).
- **Elite:** ataque ×1,15 (era ×1,35). A vida continua ×2,6.
- O tempo de luta do chefe não muda. A luta fica mais perigosa, porque hoje os chefes quase não machucam.

**Riscos e como evitar:**
- Chefes até 2,6 vezes mais fortes no ataque aumentam as mortes, e o Guerreiro no Pesadelo já é uma pendência.
- Vou medir com o robô em cada chefe, nas 3 classes, em Normal e Pesadelo, antes de publicar. Se morrer demais, ajusto o 1,25 para baixo e aviso.

**Conflito com decisão anterior:** nenhum. A vida ×3,5 dos chefes fica.

**Como vou verificar:**
- Rodar `forca_chefes.js` de novo e conferir a ordem em todas as regiões.
- Robô contra os 5 chefes.

**Tamanho:** médio. Arquivos: `03_combat.js`, `01c_loot.js`.

---

## Conjunto
- Os itens 1, 3 e 4 se encaixam: os ramos definem as magias, os elementos dão o motivo para trocar de magia, e a maestria 10 dá os combos (Nevasca encharca → Raio ×1,5).
- Os itens 4 e 5 mudam o uso dos pontos. Faço os dois juntos.
- Os itens 1, 3, 4 e 10 mexem no equilíbrio ao mesmo tempo. A medição com o robô no fim é obrigatória, nas 3 classes, em Normal e Pesadelo.
- Fases:
  - **A:** defeitos (6, 9, 7, 2) — pequeno.
  - **B:** força dos chefes (10) com medição.
  - **C:** elementos e efeitos de mestre (1, 3).
  - **D:** ramos e passivas (4, 5), com migração de save.
  - **E:** esfolar (8).
  - Depois: auditoria independente, correções, publicação.

## Decisões para o dono
- D1 (item 1) Força das vantagens: **(a) forte ×1,5 / fraco ×0,5 — recomendado**; (b) mais suave, ×1,3 / ×0,7.
- D2 (item 2) Velocidade enquanto conjura: **(a) 70% — recomendado**; (b) 100%; (c) 40%, como hoje, só sem cancelar.
- D3 (item 3) Efeitos de mestre: **(a) nas 3 classes — recomendado**; (b) só no Mago.
- D4 (item 4) Nível 15: **(a) só 1 habilidade-chave de ramo (identidade, como a especialização) — recomendado**; (b) pode pegar as 3.
- D5 (item 4) Saves antigos e redefinição: **(a) devolver os pontos uma vez; redefinir depois custa 60 × nível em ouro — recomendado**; (b) redefinir sempre grátis.
- D6 (item 5) **(a) passiva da classe sobe de nível com pontos (1–5) — recomendado**; (b) não mudar, só explicar melhor que as passivas da árvore já custam pontos.
- D7 (item 8) **(a) esfolar sem ferramenta — recomendado**; (b) Faca de Esfolar comprada do Ferreiro.
- D8 (item 10) Ataque dos chefes: **(a) 1,25 vez o comum mais forte — recomendado**; (b) igual ao comum mais forte (1,0); (c) não mexer no chefe, só baixar mini-chefes, raros e elites.
