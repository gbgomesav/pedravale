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

## Pendências para resolver depois

- [x] **Guerreiro no Pesadelo morre demais** — resolvido em 10/12 (`ajustes/2026-12-10-equilibrio-classes.md`): 0/1/0 quedas em 3 rodadas (antes média 6). 70% do dano vinha com 3+ monstros colados.
- [x] **Mago caía mais no Pesadelo** — resolvido em 10/12 com a Barreira Arcana (0/0/0 quedas em 3 rodadas). Causa: pancadas de javali (41–57) em 132 de vida.
- [ ] **Mago rende menos XP que o Arqueiro no Normal** (robô 6/12: Mago 346 XP/min × Arqueiro 485). Ver dano das magias iniciais, custo de energia ou recargas. 10/12: não confirmado (Mago 433 × Arqueiro 322 e depois 352 × 599 — uma rodada de 5 min varia até 2×). 3 rodadas (10/12): Mago 455 × Arqueiro 497 × Guerreiro 459 — diferença dentro do ruído.
- [ ] Ícones repetidos: gemas de níveis diferentes e alguns arcos usam o mesmo ícone.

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
- Elementos (6/12, D1–D3 a): 6 tipos de monstro; fogo/gelo/raio ×1,5 ou ×0,5, arcano ×1,25 em Sombra; físico sempre neutro. Encharcado (Nevasca/Prisão na maestria 10) faz o monstro contar como Água por 4 s.
- Árvore (6/12, D4–D6 a): **3 ramos × 4 nós** (níveis 1/4/8/15), **só 1 habilidade-chave** (nível 15) por personagem, especializações removidas, 5 botões escolhidos pelo jogador; redefinir grátis na 1ª vez, depois 60 × nível em ouro; saves antigos recebem os pontos de volta uma vez (`treeV: 2`).
- Esfolar (6/12, D7 a): couro/pele/escama **só esfolando o corpo** (sem ferramenta); a profissão só sobe esfolando.
- Chefes (6/12, D8 a): ATK do chefe = 1,25 × o comum mais forte da região no nível do chefe; mini-chefe = 1,2 × e vida até 40% da do chefe da região. **Dono confirmou (6/12): manter o Lich assim** (ataque 94; robô com equipamento comum: Mago venceu 1 em 4 no Normal, Pesadelo mata as 3 classes). Mini fica em 1,2 × (não 1,15) para não ficar abaixo do elite.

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
| Robô de chefe "morria demais" | Lutava só com a arma inicial | `bossfight.js ... 1` equipa itens comuns do nível; comparar sempre com a versão anterior servida em outra porta |

## Números atuais de equilíbrio (medidos com o robô, Campina, nível 1)

- Normal: nível 5 em ~229–236 s (Esp/Mago); XP/min 270–500; 3–4 golpes por abate; 0,4 item por abate.
- Pesadelo (antes do ajuste final de −9%): Espadachim caiu 18× em 5 min. **Ainda não medido após o ajuste.**
- Chefes (Rei Gosma nv 6): 21–39 s; Bruxa-Mãe e Lich ~4 min para Espadachim com equipamento inicial.

## Ambiente de nuvem usado

- Ambiente "pedravale" com rede liberada para kenney.nl, itch.io, pixel-boy.itch.io e o espelho R2 do itch.
- Download do Ninja Adventure: página → csrf → POST `/file/<upload_id>?source=view_game&as_props=1&after_download_lightbox=true` → URL R2.
- Playwright e Chromium já vêm instalados; não rodar `playwright install`.
