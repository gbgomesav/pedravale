# Crônicas de Pedravale

RPG de ação em pixel art, em visão de cima, para celular e computador. Três classes (Espadachim, Mago e Arqueiro), atributos, árvore de habilidades com maestria por uso, especializações no nível 15, coleta (lenhador, mineração, coleta, pesca, esfolar), forja com qualidade e reforço, culinária com descoberta de receitas, quests com NPCs, contratos e diárias, loja, reputação, horta, bestiário, cinco regiões e cinco chefes com fases. Funciona offline como site instalável.

## Para continuar o desenvolvimento

- `CLAUDE.md`: escopo, estrutura, comandos e regras (o Claude lê sozinho ao abrir a pasta).
- `HISTORICO.md`: o que já foi feito, decisões do dono e erros que não devem se repetir.
- `.claude/skills/`: skills do projeto (build e publicação, testes, auditoria, arte, balanceamento).
- `tests/`: testes Playwright e robô de medição.

## Pastas

| Caminho | Conteúdo |
|---|---|
| `src/` | Código do jogo (dados, mundo, combate, sistemas, interface, principal) |
| `tools/na_pack.py` | Copia do pacote Ninja Adventure só o que o jogo usa (atores, efeitos, retratos, ícones, músicas) |
| `tools/atlas.py` | Junta os tilesets do Ninja Adventure e as folhas da Kenney, desenha sprites extras e calcula as transições automáticas; gera `assets/atlas.png` |
| `tools/build.py` | Gera `dist/` (versão do artefato no Claude) e `docs/` (site instalável) |
| `docs/` | **Site publicado** (GitHub Pages: pasta `/docs`) |
| `assets/` | Atlas, atores animados, efeitos, retratos, ícones, músicas, fontes e sons |
| `LICENSES/` | Licenças do Ninja Adventure e da Kenney (CC0) e das fontes (OFL) |

## Gerar

```
python3 tools/na_pack.py "<pasta do Ninja Adventure>"   # só ao trocar a arte
python3 tools/build.py          # usa o atlas existente
python3 tools/build.py --atlas  # redesenha o atlas
```

## Publicar no GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/docs`.

## Créditos

- Cenários, personagens, monstros, efeitos, retratos, ícones de habilidade e músicas: [Ninja Adventure](https://pixel-boy.itch.io/ninja-adventure-asset-pack), de Pixel-boy e AAA, domínio público (CC0).
- Ícones de itens, fontes Kenney Pixel/High e sons: [Kenney](https://kenney.nl), domínio público (CC0).
- Ícones extras (materiais, comidas, armaduras) desenhados por código (`tools/atlas.py`).
- Fonte Pixelify Sans: SIL Open Font License 1.1.
- Motor: [Phaser](https://phaser.io) 3.90 (MIT).

## Relatório de erros

O jogo registra no aparelho qualquer erro contornado durante a partida (Menu > Relatório de erros > Copiar relatório).
