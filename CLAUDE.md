# Crônicas de Pedravale — instruções do projeto

RPG de ação 2D em pixel art para celular (paisagem) e PC. Português do Brasil em todo texto do jogo e nas conversas.
Dono: instrutor de voo, joga no **iPhone**. Prefere respostas diretas, sem jargão, e quer saber o que é fato,
o que é inferência e o que é opinião. Antes de dizer "não consigo", esgotar alternativas e dizer o que foi tentado.

Leia `HISTORICO.md` antes de começar: lá estão as decisões já tomadas e os erros que não devem se repetir.

## Escopo

- 3 classes (Guerreiro `esp`, antes Espadachim, Mago `mag`, Arqueiro `arq`), atributos FOR/INT/DES/VIT/ESP, árvore de habilidades,
  maestria por uso (Efeito de Mestre na maestria 10), 3 ramos por classe com 1 habilidade-chave no nível 15, elementos (tipos de monstro).
- 6 mapas: vila (segura), campina, bosque, mina, pântano, ruínas. 5 chefes com fases + 1 mini-chefe por região.
- Coleta (lenhador, mineração, coleta, pesca, esfolar), forja, aprimoramento +10 com bônus em +3/+6/+9, gemas e Joalheria,
  conjuntos de armadura, únicos de chefe, culinária com buffs, missões com estrelas (1–5), contratos e diárias, horta.
- Economia: monstros NÃO dão ouro; ouro só de missões; loja paga 25%. Equipamento só de mini-chefe e chefe.
- Duas entregas: **artefato do Claude** (link abaixo, com salvamento na nuvem) e **site instalável offline (PWA)** em `docs/`.
- Fora do escopo por enquanto: multijogador, app nativo (iPhone exige conta paga da Apple), monetização.

## Links e identificadores

- Artefato (jogo): https://claude.ai/artifact/4mZLZ7UPURXasAfpRfugym — publicar de `dist/index.html`, mesmo `url`.
  Capacidades declaradas: `{db: {}, user: {}}` (salvamento na nuvem). Omitir `capabilities` num republish mantém.
- Documento de acompanhamento (Claude Docs): https://claude.ai/artifact/2iLx2PhPc87CTH1sxG4GWG
  (projeto `0ddeed52-ee1f-42d2-97d6-7a3b2f551c05`). Atualizar a cada entrega.
- GitHub: https://github.com/gbgomesav/pedravale (branch `main`; clone da sessão em `/home/user/pedravale`).
  Pages: o dono liga em Settings → Pages → `main` / `/docs` → endereço `https://gbgomesav.github.io/pedravale/`.
  Pages **ligado e no ar** (conferido em 6/12/2026). O ambiente "pedravale" libera `gbgomesav.github.io`: depois de cada envio ao `main`,
  conferir com `curl -s https://gbgomesav.github.io/pedravale/sw.js | head -2` (a VERSION deve bater com `docs/sw.js`; o GitHub leva alguns minutos).

## Estrutura

| Caminho | O que é |
|---|---|
| `src/00_core.js` | utilidades, `store` (localStorage protegido), `bus`, `fr()` (quadros do atlas), `iconURL` (aceita `face:` e `sk:`) |
| `src/01_data.js` | dados: classes, habilidades, itens, equipamentos, monstros, regiões, NPCs, missões, dificuldades |
| `src/01b_art.js` | mapa arte↔dados (ART), animações 4 direções, `fxPlay`, retratos, ícones, visual do herói por equipamento |
| `src/01c_loot.js` | gemas, bônus de aprimoramento (PERKS), conjuntos (SET_FAM), únicos (UNIQ), mini-chefes (MINIS) |
| `src/02_world.js` | geração dos mapas, transições automáticas, árvores 2x2 (copa na camada `over`), colisão, luz, clima |
| `src/03_combat.js` | jogador, conjuração, habilidades, monstros (IA), telegrafias, chefes, spawns |
| `src/04_systems.js` | atributos, XP, coleta, forja/aprimoramento/joalheria, culinária, missões, contratos, saque, save |
| `src/04b_cloud.js` | salvamento na nuvem (capacidade `db` do artefato, área `data/users/<id>/`) |
| `src/05_ui.js` | HUD, controles, painéis, diálogo, overlay (números, XP na cabeça, setas), menu, tela inicial |
| `src/06_main.js` | áudio (música em `<audio>`), registro de erros, cenas Phaser, laço protegido, câmera, troca de mapa |
| `tools/build.py` | gera `dist/` (artefato) e `docs/` (PWA) — `docs/` é APAGADA e recriada a cada build |
| `tools/atlas.py` | monta `assets/atlas.png/json` (tilesets Ninja + Kenney + sprites desenhados + tabelas de transição) |
| `tools/na_pack.py` | copia do pacote Ninja Adventure só o que o jogo usa |
| `tests/` | testes Playwright (ver skill `pedravale-testes`) |

Ordem dos arquivos de `src/` importa: são concatenados em ordem alfabética num único `game.js`.

## Comandos

```
python3 -I tools/build.py            # build (dist/ e docs/)
python3 -I tools/build.py --atlas    # refaz o atlas antes
for f in src/*.js; do node --check "$f"; done   # checagem de sintaxe (rodar SEMPRE antes do build)
cd docs && python3 -m http.server 8790          # servir o PWA para testes
```

## Regras de trabalho

- Use as skills do projeto: `pedravale-ajustes`, `pedravale-build-publicar`, `pedravale-testes`, `pedravale-auditoria`,
  `pedravale-arte`, `pedravale-balanceamento`.
- **Pedido de ajuste do dono** (ideias, melhorias, reclamações, mesmo de uma frase): primeiro a skill `pedravale-ajustes`
  — especificação item por item em `ajustes/`, resumo no chat e **esperar o OK** antes de mexer em `src/`.
- Toda rodada de mudanças: implementar → `node --check` → build → testes de regressão → auditoria independente
  (quando o dono pedir ou a mudança for grande) → corrigir → reverificar com os mesmos scripts → publicar → documento → commit.
- Comentários e textos do jogo em português. Nunca colocar nome de modelo em commits ou arquivos.
- Commits terminam com as linhas de atribuição que o sistema indicar na sessão.
- **Autorização permanente do dono:** enviar (push) direto para o `main` sempre que terminar uma entrega, sem perguntar.
  Isso vale mesmo quando a sessão indicar outro ramo de trabalho (por exemplo `claude/...`). Pode enviar para esse ramo também, mas o `main` deve sempre receber a entrega, porque o GitHub Pages publica a partir dele.
- Edições em `src/` com Python `str.replace` exato + `assert` de contagem funcionaram melhor que sed (ver HISTORICO).
