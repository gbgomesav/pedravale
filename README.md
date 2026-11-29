# Crônicas de Pedravale

RPG de ação em pixel art, em visão de cima, para celular e computador. Três classes (Espadachim, Mago e Arqueiro), atributos, árvore de habilidades com maestria por uso, especializações no nível 15, coleta (lenhador, mineração, coleta, pesca, esfolar), forja com qualidade e reforço, culinária com descoberta de receitas, quests com NPCs, contratos e diárias, loja, reputação, horta, bestiário, cinco regiões e cinco chefes com fases. Funciona offline como site instalável.

## Pastas

| Caminho | Conteúdo |
|---|---|
| `src/` | Código do jogo (dados, mundo, combate, sistemas, interface, principal) |
| `tools/atlas.py` | Junta as folhas da Kenney e desenha os sprites extras no mesmo estilo; gera `assets/atlas.png` |
| `tools/build.py` | Gera `dist/` (versão do artefato no Claude) e `docs/` (site instalável) |
| `docs/` | **Site publicado** (GitHub Pages: pasta `/docs`) |
| `assets/` | Atlas, fontes e sons |
| `LICENSES/` | Licenças da Kenney (CC0) e das fontes (OFL) |

## Gerar

```
python3 tools/build.py          # usa o atlas existente
python3 tools/build.py --atlas  # redesenha o atlas
```

## Publicar no GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/docs`.

## Créditos

- Arte, fontes Kenney Pixel/High e sons: [Kenney](https://kenney.nl), domínio público (CC0).
- Monstros e ícones extras desenhados por código no estilo e na paleta da Kenney (`tools/atlas.py`).
- Fonte Pixelify Sans: SIL Open Font License 1.1.
- Motor: [Phaser](https://phaser.io) 3.90 (MIT).
