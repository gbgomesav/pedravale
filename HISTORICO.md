# Histórico do projeto (resumo para economizar tokens)

Leia isto em vez de reconstruir a conversa. Datas: novembro–dezembro de 2026.

## Linha do tempo

1. **Teste inicial:** simulador de voo 3D em artefato (fora do escopo deste projeto).
2. **v1 (3D):** "Crônicas de Pedravale" em 3D, depois site instalável offline. Descartada; saves não migraram (decisão do dono).
3. **Plano v2 (2D):** 7 melhorias pedidas (pixel art, missões, coleta/craft, culinária, ATK×ATKM, mais monstros, mecânicas).
   Decisões do dono: arte CC0 (Kenney), visão 3/4, atributos primários, horta na fase 7, paisagem, seletor de
   dificuldade com recompensa maior, começar do zero, documento de acompanhamento.
4. **v2:** jogo 2D completo (Phaser 3.90), 8 fases, artefato publicado, PWA em `docs/`.
5. **v2.1:** travamento na troca de mapa corrigido; arte trocada para **Ninja Adventure** (Pixel-boy e AAA, CC0);
   caminhar e magias corrigidos; regeneração rebalanceada; 1ª auditoria independente (25 achados, todos corrigidos).
6. **v2.2:** 14 ajustes do dono (aprimoramento +10 e gemas, conjuntos, únicos de chefe, som, XP na cabeça, câmera,
   visual por roupa, árvores cortáveis, fonte, conjuração, ouro só de missões, estrelas, menos drop, mais difícil);
   2ª auditoria (C1 contratos acumulando, C2 Pesadelo mais rápido que Normal etc.), todos corrigidos e reverificados.
7. **v2.3:** salvamento automático na nuvem do Claude (capacidade `db`), imagem do cartão na galeria.
8. **v2.4:** tela inicial com "Novo jogo" / "Carregar jogo"; Menu › "Salvar em arquivo" (menu Compartilhar do iPhone → Arquivos; no PC baixa). Carregar abre o seletor do app Arquivos (`accept` só de .json/.txt) e reconhece o mesmo herói pelo `cid`; pede confirmação se o save do aparelho for mais recente. Teste: `tests/save_arquivo.js`. Web não escolhe a pasta inicial do seletor: o iPhone abre na última pasta usada.
9. **Skill `pedravale-ajustes` (6/12/2026):** todo pedido de ajuste vira especificação item por item em `ajustes/`, com resumo no chat e espera do OK do dono antes de mexer em `src/` (decisão do dono). Testada com 3 pedidos: 100% dos critérios com a skill contra 60% sem.
10. **Rodada de 11 ajustes (6/12/2026)** — `ajustes/2026-12-06-rodada-11-itens.md`: Espadachim → Guerreiro; aprimoramento mais difícil/caro e com bônus maior; energia 1/s (+0,25 por 10 de INT), sem recarga fora de combate; missões em botão recolhível (tecla L); profissões com bônus e marcos; monstros sem volta/cura; passivas de classe; erva-doce com desenho próprio; estações completas; Nevasca; maestria muda área e visual.
11. **Rodada de 10 ajustes (6/12/2026)** — `ajustes/2026-12-06-rodada-10-itens-elementos-arvores.md`: tipos de monstro e vantagem elemental; conjurar andando (70% da velocidade); Efeito de Mestre na maestria 10; 3 ramos por classe (especializações removidas); passivas com pontos; contratos sem NaN; marca verde no minimapa; esfolar no corpo; Lich imune corrigido; chefes mais fortes que minis e elites.
12. **Avaliação MMORPG e correções (10/12/2026)** — `ajustes/2026-12-10-avaliacao-mmorpg.md`: agente especialista jogou e listou 18 erros e 29 propostas (sobre a versão anterior às rodadas de 6/12; tudo foi reconferido). Corrigidos: recompensa pela menor dificuldade entre aceitar e entregar, diárias sem chefe, HUD da sequência, recompensa de missão no painel, cópia de segurança do save (`_bak`), minutos do chefe no mapa, teto da sequência diária (7 dias), barras de recarga reais, chuva por segundo, saída bloqueada durante investida/esquiva, 8 itens sem uso ganharam receitas. Otimizações: dica do 1º ponto de habilidade, comparação na forja, botões de 44 px no toque, rótulos ≥ 12 px, mouse no PC, nome curto sob o minimapa. Teste: `tests/audit/correcoes_2026-12-10.js`.
13. **Equilíbrio do Guerreiro (10/12/2026)** — `ajustes/2026-12-10-equilibrio-classes.md`: +20% de vida, Vigor de Batalha 0,6%/s, Firmeza (−6% de dano por inimigo colado além do primeiro, até −18%). Pesadelo: quedas 6 → 0,3 em média; XP/min 230 → 367. Depois, **Mago**: Barreira Arcana (absorve 25% da vida, volta cheia após 5 s sem golpe; faixa azul na barra de vida) → Pesadelo 0/0/0 quedas (antes 1–5). Médias finais Normal 459/428/497, Pesadelo 367/338/336 (Guerreiro/Mago/Arqueiro).
14. **Pendente:** instalação offline no iPhone (Pages já no ar).
15. **Rodada de conteúdo e acabamento (10–11/12/2026)** — `ajustes/2026-12-10-conteudo-e-acabamento.md`, 18 itens em 4 fases, aprovada de uma vez ("Você é o especialista, eu só quero jogar"; "Está autorizado"). A: pacote Ninja Adventure completo, gráficos cortados, chefes com o desenho certo, cenários mais ricos, nomes e ícones de itens, mochila organizada. B: Deserto Rubro (24–28) e Cratera Vulcânica (27–30), monstros com comportamentos novos, Ciclope das Areias e Senhor das Chamas (+ Rex das Dunas e Dragão Jovem). C: masmorras Toca dos Guaxinins, Templo Esquecido e Ninho do Tengu (heroico, medalhas, baú 1× a cada 15 min), 6 conjuntos com sinergias. D: missões com mecânica (escolta, defesa, caçada, braseiros, resgate), escolha 1 de 3, medalhas, baú de capítulo, Quadro de Caçadas (Vera), eventos de mapa, Marcas de Caçador, 30 conquistas com títulos, mapa-múndi e Arqueóloga Lia. Robôs novos: `tests/audit/masmorra_bot.js` e `tests/audit/encontro_bot.js`. 3ª auditoria independente (11/12): itens 1–10 e 13–15 cumpridos; achados de economia (gemas de masmorra fácil, baús, caçada na virada do dia, contrato pago 2×) e de tela (letreiros, avisos sobre a barra, abas, mapa-múndi) corrigidos antes de publicar — ver a tabela de erros.
16. **Equilíbrio das classes (11/12/2026)** — `ajustes/2026-12-11-equilibrio-classes.md`, aprovada ("pode implementar tudo": itens 1–6, D1 a, D2 a; o Grito que provoca entrou como suposição). Destreza: 0,25% de crítico e 0,3% de velocidade de ataque por ponto (antes 0,4% e 0,6%; as 3 classes). Mago: cresce INT+VIT (antes INT+ESP). Guerreiro: Vigor +4 por golpe e +2 por golpe recebido; Investida de 7 m de verdade (antes 4,9 m), recarga 4 s; FOR → ATK 2,3; Grito provoca por 3 s os monstros comuns de corpo a corpo a até 8 m. Bruxa-Mãe: cura com recarga própria (curava a cada ~6 s), não recua e atira na linha avisada. Vida própria por chefe (`BOSS_HPX`: Rei Gosma 4,4 · Mãe-Aranha 3,2 · Golem 4,5 · Bruxa-Mãe 3,8 · Lich 3,5 · Ciclope 1,9 · Senhor das Chamas 1,2). Robô oficial em `tests/audit` (`classes.sh`, `classes_resumo.py`, `ficha_classes.js`). 4ª auditoria independente: 8 defeitos corrigidos e reverificados (Lich reiniciava com os ajudantes, Grito calava atiradores e movia enraizados, tiro da Bruxa-Mãe fora da linha avisada, Senhor reiniciava ao se recompor, textos e ficha no celular). Metas não cumpridas, levadas ao dono como decisões: quedas do Mago na Mãe-Aranha e no Senhor das Chamas (P1, P2), caça nas Ruínas e no Deserto, chefes no Difícil e no Pesadelo (D3). Build `pedravale2-8d7dc9e953`.

## Pendências para resolver depois

- [x] **Guerreiro no Pesadelo morre demais** — resolvido em 10/12 (`ajustes/2026-12-10-equilibrio-classes.md`): 0/1/0 quedas em 3 rodadas (antes média 6). 70% do dano vinha com 3+ monstros colados.
- [x] **Mago caía mais no Pesadelo** — resolvido em 10/12 com a Barreira Arcana (0/0/0 quedas em 3 rodadas). Causa: pancadas de javali (41–57) em 132 de vida.
- [ ] **Mago rende menos XP que o Arqueiro no Normal** (robô 6/12: Mago 346 XP/min × Arqueiro 485). Ver dano das magias iniciais, custo de energia ou recargas. 10/12: não confirmado (Mago 433 × Arqueiro 322 e depois 352 × 599 — uma rodada de 5 min varia até 2×). 3 rodadas (10/12): Mago 455 × Arqueiro 497 × Guerreiro 459 — diferença dentro do ruído.
- [ ] Ícones repetidos: gemas de níveis diferentes e alguns arcos usam o mesmo ícone.
- [ ] **Classes nos chefes e masmorras (robô 11/12):** o Arqueiro mata chefes de masmorra 2 a 4× mais rápido que as outras classes; o Mago caiu 6 vezes e não venceu o chefe do Ninho do Tengu (nível 29, equipamento comum). Fora do escopo da rodada de 10/12; medir de novo com equipamento de conjunto antes de mexer. Caça no Bosque nv 10 (robô, 4 min): Arqueiro 1.616, Mago 1.556, Guerreiro 325 XP/min — o robô do Guerreiro anda muito entre abates (7 abates/min contra 34); confirmar com jogo de verdade antes de mexer. Deserto nv 25 (robô, 4 min): Arqueiro 6.277, Mago 4.678 (1 queda), Guerreiro 1.851 XP/min — o robô do Mago põe os pontos em INT/ESP e fica com 300 de vida (Arqueiro 1.008, Guerreiro 1.836), então parte da fragilidade é do robô. Chefes (auditoria 11/12): Senhor das Chamas × Arqueiro nv 29 em 55 s (meta 1,5–4 min); Ciclope × Guerreiro nv 26 em 217 s, 0 quedas; Ciclope × Mago nv 28 em 76 s; Senhor das Chamas × Mago nv 29: o Mago (332 de vida) cai aos 44 s com o chefe em 65–68%. Sugestão da auditoria: medir as 3 classes com peças de conjunto e mexer na classe, não no chefe.
- [ ] **Gemas por hora (meta do item 16: no máximo +30%)** nunca foram medidas num jogo longo; as taxas novas conferem (auditoria 11/12: baú do chefe 0,50 gema, baú escondido 0,29, Guaxinim Dourado 0,65 por evento). Falta um robô de 60 min que circule caça, eventos e masmorras.
- [ ] **Chefe do Ninho do Tengu começa fora da tela** ao entrar na sala (atrás da barra de chefe); a câmera só puxa para o chefe quando ele acorda. Ideia: câmera entre herói e chefe por 1,5 s na entrada (auditoria 11/12, B5).
- [ ] **Relógio do aparelho** ainda renova o teto diário de Marcas e mexe na espera de 15 min do baú (o Quadro de Caçadas já não paga duas vezes). Baixa prioridade (auditoria 11/12, B4).
- [ ] **Decisões do equilíbrio de 11/12 (aguardando o dono):** P1 Mãe-Aranha (aviso nas poças de veneno), P2 Senhor das Chamas (fases 2 e 3), D3 vida dos chefes no Difícil e no Pesadelo, D4 Barreira 20%, D5 2º passo do Arqueiro, D6 nível recomendado nas missões e contratos de chefe, P3 pouso do Rei Gosma, P4 mira do Arqueiro no Espectro. Números e opções na seção 8 de `ajustes/2026-12-11-equilibrio-classes.md`.
- [ ] **Caça fora da meta (11/12):** Ruínas (Arqueiro 50% e Guerreiro 55% do Mago) e Deserto (Guerreiro 59%). Próxima ideia: mobilidade do Guerreiro (P5).
- [ ] **Chefes no nível da missão (11/12):** as missões liberam cada chefe 1 a 3 níveis antes do nível dele. Mago no nível da missão (1 luta por chefe, mais a do auditor na Mãe-Aranha): caiu na Mãe-Aranha (nível 9; o auditor venceu com 3 poções) e no Lich (nível 23, chefe em 20%); venceu os outros 5, a Bruxa-Mãe em 259 s com 4 poções e o Senhor das Chamas com 5 poções. Guerreiro no nível 18 levou 5,6 min na Bruxa-Mãe (a cura dela pesa mais quando o dano é menor). O contrato de 5 estrelas oferece o chefe já no 1º nível da região. Proposta D6: mostrar o nível recomendado.

## Decisões do dono (não reabrir)

- Chefe: equipamento único com **25% de chance em toda vitória** (sempre dá Fragmentos de Relíquia).
- Venda na loja a **25%** do valor. Ouro **só** de missões/contratos.
- Visual do herói: **cores por peça + conjunto lendário troca o personagem** (aprovado; peças trocáveis exigiriam arte LPC, com licença restritiva).
- Som: o problema era "nem música nem efeitos" no iPhone; música foi para `<audio>`; há botão Menu > Testar som.
- Celular do dono: **iPhone** → não há instalador nativo viável; caminho é PWA via https (GitHub Pages).
- Aprimoramento (6/12): falha do **+8 em diante derruba 1 nível** (D1 b, depois afrouxado de +7 para +8 pelo dono); +10 virou meta de fim de jogo.
- Loja (6/12): **limite diário de venda 100 + 20 × nível** (confirmado pelo dono) contra farm de minério.
- Mini-chefe (6/12): **nunca para de perseguir** o herói depois de acordado (fora da vila). Comuns e elites param sem cura; chefe mantém a arena.
- Nevasca (6/12): mantida em 0,30 + 0,06 por nível a cada 0,5 s (432% no nível 5); por segundo de recarga fica entre Meteoro e Chuva de Flechas (dono pediu "o mais balanceado").
- Energia (6/12): **sem recarga rápida fora de combate, nem na vila** (D4 c); 1/s no mago, 0,5/s nos outros, +0,25/s a cada 10 de INT.
- Monstros (6/12): **não voltam para casa nem curam** ao se afastar; chefes mantêm a regra da arena.
- Classe `esp` se chama **Guerreiro** (código interno mantido).
- Rodada de 10/12 (D1–D8, todas a opção recomendada): pacote **Ninja Adventure completo**; Bruxa-Mãe **montada no Sapo Gigante**; mochila **moderada** (juntar, agrupar, cadeado); **nível máximo continua 30**; baú do chefe da masmorra **1 vez a cada 15 min por masmorra** (entrar é livre); **masmorras e eventos não dão ouro** (ouro de missões, contratos e Quadro de Caçadas); **eventos de mapa a cada 8–12 min**; **peças de conjunto novas acompanham o nível** do herói.
- Elementos (6/12, D1–D3 a): 6 tipos de monstro; fogo/gelo/raio ×1,5 ou ×0,5, arcano ×1,25 em Sombra; físico sempre neutro. Encharcado (Nevasca/Prisão na maestria 10) faz o monstro contar como Água por 4 s.
- Árvore (6/12, D4–D6 a): **3 ramos × 4 nós** (níveis 1/4/8/15), **só 1 habilidade-chave** (nível 15) por personagem, especializações removidas, 5 botões escolhidos pelo jogador; redefinir grátis na 1ª vez, depois 60 × nível em ouro; saves antigos recebem os pontos de volta uma vez (`treeV: 2`).
- Esfolar (6/12, D7 a): couro/pele/escama **só esfolando o corpo** (sem ferramenta); a profissão só sobe esfolando.
- Chefes (6/12, D8 a): ATK do chefe = 1,25 × o comum mais forte da região no nível do chefe; mini-chefe = 1,2 × e vida até 40% da do chefe da região. **Dono confirmou (6/12): manter o Lich assim** (ataque 94; robô com equipamento comum: Mago venceu 1 em 4 no Normal, Pesadelo mata as 3 classes). Mini fica em 1,2 × (não 1,15) para não ficar abaixo do elite.
- Equilíbrio de 11/12 (D1 a, D2 a): **baixar o Arqueiro nos níveis altos e subir Mago e Guerreiro** (não só subir os fracos); **vida própria por chefe** para a meta de 1,5–4 min no Normal, medida depois de equilibrar as classes. Regra aprovada: se uma classe cair num chefe, baixar a vida daquele chefe antes de mexer na classe; no chefe final, mostrar o motivo medido e propor, sem mexer em outra coisa por conta própria.

## Erros já cometidos e como evitar

| Erro | Causa | Como evitar |
|---|---|---|
| Jogo congelava ao trocar de mapa | `G.scene = null` + `restart()` dentro do update; o resto do quadro lia `G.scene.cameras` e o laço do Phaser parava | Usar `G.changing`; nunca anular a cena; laço e `create()` já são protegidos e há vigia |
| Comentário `//` engoliu código | Inserir `// ...` no meio de uma linha de uma função de uma linha só | Em linhas compostas use `/* */` |
| `G.P` inexistente | Luz do herói lia `G.P` em vez de `P` | O jogador é a global `P` |
| Acentos quebrados ("MissÃµes") | `game.js` sem charset fora do artefato | Build grava com BOM e `<script charset>`; dist tem `<meta charset>` |
| Exceção a cada quadro no Bambu Vivo | `revealAmbush` zerava `fake` e o nó virou interagível sem ferramenta | Nós `fake` nunca são interagíveis; `interactLabel`/`gather` checam a ferramenta |
| Telegrafia longe do golpe | Aviso em círculo seguia o monstro | Só cone/linha seguem; círculo fica no ponto mirado |
| Acerto maior que o aviso | Fórmulas de acerto diferentes do desenho | `inCone`/`inLine`: acerta se os pés tocam a forma desenhada |
| Chefes morriam em segundos e eram farmados | Vida fixa | Vida ×3,5, presos à arena, volta em 10 min |
| Atalhos de cura | Voltar à vila sem recarga, renascer cheio, trocar dificuldade, nível curava 100% | Recarga 60 s, renasce 40%, dificuldade só na vila, nível cura 30% |
| Contratos de chefe acumulavam (3.263 de ouro num abate) | Mesmo alvo em vários contratos + desistir sorteava de graça | 1 contrato de chefe por vez, desistir custa reputação, vaga só no ciclo seguinte |
| Pesadelo subia de nível mais rápido | XP ×2,2 contra vida ×2,1 | XP de abate por dificuldade (`killXp`: 0,9/1/1,1/1,2) |
| Lenha dava 3.375 ouro/h | Piso de 1 ouro na venda | `Math.floor`, item que vale 0 não aparece |
| Mini-chefe farmável saindo do mapa | Timer zerava ao entrar | `P.miniDead[região]` com 5 min reais |
| Drop contava em dobro em missões | `bus.emit('gain')` duplicado | `addItem` já emite |
| Erva-doce "sumiu" | Nó de coleta usava o mesmo tile do mato decorativo (`NN:249`) | Nó de coleta nunca usa tile da lista de decoração (`scatterDecor`) |
| Estação aparecendo pela metade | Segundo tile errado (meia mesa + placa) | Conferir na folha `assets/na/tiles` os dois tiles lado a lado (ex.: bancada `NH:526`+`527`) |
| Robô de base não rodou | Servidor 8790 caiu e o robô falhou na hora | Conferir `curl` 200 antes; para comparar versões, servir cópia antiga em outra pasta (`PV_PORT` no `lib.js`) |
| `rm -rf` com curinga bloqueado | Proteção do ambiente | Apagar arquivos por nome explícito |
| Agente auditor parou por limite de uso | Limite de 5 h | Retomar o mesmo agente com SendMessage depois do reset |
| Servidores locais morrem quando o contêiner reinicia | Ambiente efêmero | Subir de novo: `cd docs && python3 -m http.server 8790` |
| Pacote Ninja: fonte própria tem espaçamento ruim | — | Diálogos usam M PLUS Rounded 700 (OFL) |
| Fonte trocava "fi" por "A" ("undeAned") | Ligadura da fonte pixelada | CSS `font-variant-ligatures:none` e `noLig()` no canvas |
| Lich ficava "Imune" para sempre | Chefe voltava para casa e os Filactérios sumiam com a fase | Liberar imunidade quando não há Filactério vivo; ao voltar, `resetBossFight` |
| Migração de save nunca rodava | `startGame` preenche os padrões antes (treeV já vinha 2) | Passar `data.treeV` cru para `migrateTree` |
| Erro na tela inicial depois de mexer em limpeza de mapa | `P` ainda é `null` no título | Toda limpeza que toca `P` em `build()` usa `if (P)` |
| Relatório de auditoria desatualizado | Avaliação feita numa cópia antiga do repositório (antes de 2 rodadas no `main`) | Antes de auditar ou corrigir: `git fetch origin main` e conferir que a sessão está no `main` atual; reconferir cada achado no código atual |
| Mini-chefe parou de dar gema e pedra de proteção (fase B, 10/12) | De novo um `// comentário` no meio de linha composta engoliu `give(...)` | Em linhas compostas use `/* */`; depois de editar, ler a linha inteira |
| `TypeError: reading 'kind'` ao criar o cavalo de carga | O manifesto de atores (`NAJ`) é embutido no `atlas.json` | Ator novo: `python3 -I tools/build.py --atlas` |
| Missão dos braseiros às vezes não começava na mina | `pickSpot` sorteava 900 pontos no mapa inteiro e errava os túneis estreitos | Olhar todos os ladrilhos da faixa em ordem sorteada; plano B com área de 1 ladrilho |
| Escolta travava com 1 monstro vivo longe | Monstro a mais de 20 ladrilhos do herói desiste e fica parado; o mercador esperava para sempre | Monstro de encontro não desiste; perdido longe por 10 s foge; a seta aponta para quem sobrou |
| Cavalo de carga morria com o herói ao lado (robô) | Monstros só largavam o cavalo com o herói a menos de 64 px | Monstro larga o cavalo/totem/menino se o herói estiver a menos de 96 px dele **ou** a menos de 128 px do objeto (o Mago luta de ~115 px); monstro atingido vem atrás do herói; dano no objeto 2 (elite 4) |
| Robô Arqueiro parado 600 s numa sala da masmorra | Monstro à distância sem linha de visão andava reto até o herói e ficava preso na parede, um de cada lado | Sem linha de visão, o monstro segue o caminho a pé (`navMob` em `03_combat.js`, mapa de distâncias a partir do herói refeito a cada 0,5 s); o robô também contorna paredes (`BOT.navTo`). Templo do Arqueiro: de travado para 229 s |
| Guaxinim Dourado: não acertar dava mais sacos | Os sacos caíam a cada 4 s, não por acerto | Um saco por acerto (máx. 5); ao derrotar, os sacos que ficaram no chão vêm junto |
| Loja de Marcas cobrava o preço do botão | `markBuy` confiava no preço vindo da tela | Preço lido da tabela (`MARK_REC`/`MARK_SHOP`) |
| Mapa-múndi cortado embaixo no iPhone deitado | A nota ficava acima do mapa e a largura não olhava a altura da tela | Nota foi para baixo do mapa (com a legenda) e largura `min(100%, 760px, (100vh − 145px) × 1,667)`; conferido em 844×390, 667×375 e 932×430 |
| Gemas acima da meta (+30%/h) com os eventos | Guaxinim dava ~1 gema por evento (auditoria 11/12: 21 gemas em 20 eventos) | Gema em 10% no fim do evento e em 10% de cada saco (antes 15%/15%); Marcas: gema simples 20, lapidada 55 |
| "Retângulo branco" de 440×50 nas capturas | Defeito da captura do Chromium sem tela enquanto um aviso (toast) está na tela; a tela do jogo tem os pixels certos | Não é defeito do jogo; para captura limpa, esperar o aviso sumir |
| Robô de chefe "morria demais" | Lutava só com a arma inicial | `bossfight.js ... 1` equipa itens comuns do nível; comparar sempre com a versão anterior servida em outra porta |
| Defesa e caravana nunca davam medalha de Ouro | O fim vem logo depois do tempo fixo (75 s / 60 s) e a regra pedia tempo ≤ par | `encMedal`: nos encontros de tempo fixo vale só a vida do objeto (≥ 50% = Ouro) |
| Baú da masmorra dava XP do nível do herói (auditoria 11/12: nível 29 na Toca ganhava 7.166) | `xpNeed(P.lvl)` em vez do nível da masmorra | XP pelo menor entre o nível do herói e `dgLvl()` |
| Senhor das Chamas ficava "vulnerável!" e enfurecido ao se dividir | A regra do filactério do Lich (`invuln` sem `phyl`) rodava antes da IA da divisão | `!m.split` na regra; teste em `tests/correcoes_2026-12-11.js` |
| Contrato pago duas vezes com toque duplo | `claimContract` não marcava o contrato como pago | `c.paid` (e `c.claimed` nas diárias) antes de pagar |
| Letreiro de vitória sumia na hora | O letreiro de nível novo (do `gainXP`) trocava o anterior | Fila de letreiros em `05_ui.js` (mínimo 1,5 s cada; repetido é ignorado). Testes que embrulham `G.banner` continuam valendo |
| Caçada abatida perdida na meia-noite; voltar a data refazia o quadro | `huntRefresh` apagava a lista inteira em qualquer troca de dia | Guarda os alvos abatidos e não refaz o quadro se a data voltou |
| Masmorra fácil virava fazenda de gemas (auditoria 11/12) | Baú dava gema e único sem olhar o nível | Herói mais de 4 níveis acima da masmorra: sem gema e sem único (peça, materiais e fragmentos continuam); baú do chefe Normal 50% de gema, Heroico 1 + 50%; baú escondido 25% (senão Fragmento de Relíquia) |
| Aviso cobria a barra de encontro no iPhone pequeno (667 px) | Em tela estreita as barras descem para 62 px e o aviso ficava em 60/112 px | Classe `encOn` no corpo da página: o aviso desce (96 px, ou 140 px com chefe) e fica 1 só com barra na tela; barra numa linha (14 px, `nowrap`) |
| Bruxa-Mãe curava a cada ~6 s (texto: 12 s) | A cura dela e a do `AI.healer` dividiam `m.healCd`, descontado duas vezes no mesmo quadro | `m.selfHealCd` próprio; teste conta 5 ± 1 curas em 60 s |
| Investida andava 4,9 m (texto: 7 m) | `t: .26` × 300 px/s = 78 px | `t: .37` (111 px); teste mede 7 m ±10% e a parada na parede |
| Robô do estudo gastava só 11 pontos de habilidade e não pegava a habilidade-chave | Laço com teto e lista curta | `AUTO` com 32 escolhas por classe e laço até 100 |
| Guerreiro do robô passava 92% do tempo andando | Fugia de todo aviso no chão, até do golpe comum de corpo a corpo | Modo `tank` (aguenta cone de monstro comum com vida ≥ 40%) |
| Robô do Guerreiro atravessava o chefe e voltava (26 Investidas no Ciclope) | Com a Investida de 7 m, usava a Investida colado e a 45–105 px | Investida só para chegar perto, na distância que ela anda de fato (o robô mede) |
| Robô levava todos os anéis de fogo dos chefes | `inTele` não olhava `kind === 'ring'` | `BOT.ring()` rola através do anel a ~25 px (`PV_RING=0` desliga) |
| Servidor de teste quebrava depois do build | `cd docs && http.server` e o build apaga e recria `docs/` | `python3 -m http.server 8790 --directory /home/user/pedravale/docs` |
| Robô nunca desviava de projétil de chefe | Só olhava avisos no chão | `BOT.proj()` dá um passo para o lado (só nas lutas de chefe, `window.DODGE_PROJ`) |
| Robô fugia "para leste" do círculo centrado nele (pulo do Rei Gosma) | `atan2(0, 0)` = 0 | Foge de quem atacou (lutas de chefe) |
| Robô rolava em metade das fugas e ficava sem rolagem para os anéis (Senhor das Chamas: 27 rolagens, 3 nos anéis) | Rolagem sorteada a cada fuga | Nas lutas de chefe rola só quando andando não daria tempo de sair do aviso |
| Robô voltava para o lugar do pouso do Rei Gosma | O aviso some 0,5 s antes do pouso | Foge do pouso enquanto o monstro está no ar (lutas de chefe) |
| Robô fugia de uma poça de veneno para outra (Mãe-Aranha, Bruxa) e pisava em poça para acertar a distância | Fugia do 1º perigo achado | Soma todos os perigos por perto e sai para o chão livre; Mago e Arqueiro não pisam em poça para se posicionar (lutas de chefe) |
| Chefe reiniciava no meio das medições (Rei Gosma, Mãe-Aranha, Bruxa, Senhor das Chamas: volta com a vida cheia) | Robô perseguia ajudantes até 20 ladrilhos da arena, desistia do chefe após 7 s sem progresso (cura, volta) e não o via atrás de parede (+300 na distância passava do raio) | Nas lutas de chefe: fica na arena (a mais de 10 ladrilhos da casa só anda de volta), nunca desiste do chefe, chefe atrás de parede continua alvo; `PV_TRACE=1` registra cada reinício e `classes_resumo.py` marca a medição como suspeita |
| Guerreiro do robô ficava 40 s sem tirar vida do Lich | Com o Lich invulnerável, atacava o esqueleto mais perto em vez dos filactérios | Com filactérios vivos, eles são o alvo (lutas de chefe) |
| Mago do robô quase não usava a Nevasca nos chefes | Regra antiga: só a até 50 px (a Nevasca cai no inimigo mais perto a até 150 px desde 6/12) | Nas lutas de chefe usa no alcance real; na caça ficou 50 px para comparar com o estudo |
| Anel de fogo: robô sem rolagem levava o anel; correndo para fora sem limite saía da arena (Lich reiniciou a 279 px); com limite de 190 px não escapava do anel do Senhor (dano do anel 135 → 1112, Arqueiro caiu) | Fuga do anel sem olhar a arena / limite apertado demais | Corre para fora do anel até 220 px da casa do chefe (o chefe reinicia a 240) |
| Guerreiro do robô saía da arena atrás dos esqueletos do Lich (4 reinícios, 424 s) | Investida e alvo em ajudante a até 280 px do chefe, sem olhar a casa | Ajudante só vira alvo a até 190 px da casa e a Investida não mira alvo a mais de 185 px |
| Mago do robô abria com Meteoro e Inferno (fogo) no Senhor das Chamas, que é do tipo Fogo (metade do dano) | Usava as habilidades na ordem fixa da lista | Nas lutas de chefe ordena pelas vantagens de elemento (`ELX`): Nevasca e Raio primeiro no Senhor |
| Guerreiro do robô ficou 85 s sem tirar vida do Lich (filactérios vivos) | Alvo incluía tudo a até 45 px e, parado, o golpe automático seguia no último esqueleto | Com filactérios vivos, só eles são alvo e o Guerreiro segura o direcional na direção deles |
| Senhor das Chamas voltava com a vida cheia ao se recompor da divisão (robô do Guerreiro: chefe em 19% → 100%) | Os 12 s dividido, imune e invisível, contavam como "sem acertá-lo"; ao se recompor com o herói a mais de 15 ladrilhos da casa, a regra da arena disparava na hora | `flameMerge` zera `lastHit`; teste 8c de `equilibrio_2026-12-11.js` (falha no build anterior) |
| Lich voltava com a vida cheia quando o herói perseguia os esqueletos dele para fora da arena (auditoria 11/12, M1) | Acertar ajudante não contava como lutar com o chefe; os ajudantes não ficam presos à arena | Acertar ajudante a até 20 ladrilhos da casa do chefe zera o `lastHit` do chefe; teste 8d |
| Grito deixava os atiradores 3 s sem atirar e fazia andar monstro enraizado (auditoria 11/12, M2 e M3) | O ramo do `tauntT` trocava a IA por "andar até o herói" para todos, antes da checagem da raiz | Só os de corpo a corpo (`rng <= 40`) andam, e não enraizados; teste do Grito conta tiros e mede o enraizado |
| Tiro da Bruxa-Mãe seguia o herói depois do aviso (auditoria 11/12, B2) | O aviso usava o ângulo do começo e o tiro saía mirado na posição do fim; sem o recuo, colada no Guerreiro, não dava para desviar | Bruxa-Mãe atira na linha avisada (`m.wa`); teste 8e |
| Bruxa-Mãe calibrada com uma medição só (×3,2 sem recuo: Guerreiro 67 s; depois 116 s na auditoria) | A cura de 4% da vida máxima faz o tempo do Guerreiro variar muito (168–205 s em ×3,8) | Medir pelo menos 2 lutas por classe nos chefes que se curam |
| Teste da Investida contra parede acusou "atravessou" nas Ruínas | Posições sorteadas perto de uma saída: a Investida trocou de mapa e os casos seguintes rodaram no Pântano | O script volta ao mapa e descarta o caso (`tests/audit/auditoria_1211/mecanicas.js`) |
| Teste do recuo da bruxa comum falhou uma vez | Ela nascia encostada na água do Pântano | Teste num lugar aberto da Campina (210 px livres) |
| Robô ainda sai da arena às vezes no Senhor das Chamas (3 de ~15 lutas antes da correção M1) | Fuga de lava e Chamas Vivas sem limite de distância da casa | Medições com reinício ficam marcadas como suspeitas; com a correção M1 (acertar ajudante conta) não houve reinício nas 3 lutas da versão final |
| Ficha de atributos no celular: "0,50/s + 4 por acerto e 2 por golpe recebido" quebrava em 5 linhas e colava no rótulo (auditoria 11/12, B7) | Texto longo no valor de uma linha flex estreita (2 colunas em 844 px) | Valor curto ("0,50/s +"), regra do Vigor/Foco na nota abaixo da tabela, `.stats` com `gap:8px` e valor `nowrap`; teste 10 do `equilibrio_2026-12-11.js` conta as linhas do valor (falha no build anterior: 5 linhas, folga 0) |
| Proposta errada para o Senhor das Chamas ("tirar a queimadura dos golpes resolve") | Olhei só o dano da luta inteira (queimadura 47%); o experimento de 6 lutas sem a queimadura dos golpes teve as mesmas quedas | Antes de propor, rodar o experimento e olhar os últimos golpes antes de cada queda (`death.last`): no Senhor foram cone ~45%, lava ~25%, anel ~23% |
| Disse "a condição do 2º passo do Arqueiro não aconteceu" (auditoria M5) | Olhei a média dos chefes e a caça; no Senhor das Chamas o Arqueiro vence em 62–97 s e a 2ª classe em ~100–120 s | Conferir a condição chefe por chefe e mapa por mapa, e contar ao dono onde ela aconteceu mesmo quando não aplico |
| Resumo de experimento contou só vitórias ("venceu 2 de 2" no aviso da Mãe-Aranha, com uma queda na 4ª luta) | Resumi antes de todas as lutas terminarem | Resumo só com todas as lutas do experimento: vitórias, quedas e poções |
| Medi a meta dos chefes só no nível do chefe | As missões da história liberam cada chefe 1 a 3 níveis antes (Mãe-Aranha no 9, chefe 12), e o contrato de 5★ ainda antes | Medir também 1 luta por chefe no nível da missão (Mago no 9 caiu na Mãe-Aranha) |

## Números atuais de equilíbrio (medidos com o robô, Campina, nível 1)

- **Níveis altos (11/12):** chefes no Normal, no Difícil, no Pesadelo e no nível da missão, caça no Bosque, nas Ruínas e no Deserto: seção 8 de `ajustes/2026-12-11-equilibrio-classes.md`.

- Normal: nível 5 em ~229–236 s (Esp/Mago); XP/min 270–500; 3–4 golpes por abate; 0,4 item por abate.
- Pesadelo (antes do ajuste final de −9%): Espadachim caiu 18× em 5 min. **Ainda não medido após o ajuste.**
- Chefes (Rei Gosma nv 6): 21–39 s; Bruxa-Mãe e Lich ~4 min para Espadachim com equipamento inicial.

## Ambiente de nuvem usado

- Ambiente "pedravale" com rede liberada para kenney.nl, itch.io, pixel-boy.itch.io e o espelho R2 do itch.
- Download do Ninja Adventure: página → csrf → POST `/file/<upload_id>?source=view_game&as_props=1&after_download_lightbox=true` → URL R2.
- Playwright e Chromium já vêm instalados; não rodar `playwright install`.
