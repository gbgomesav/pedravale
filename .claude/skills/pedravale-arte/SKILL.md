---
name: pedravale-arte
description: Pipeline de arte do Crônicas de Pedravale (pacote Ninja Adventure CC0 + Kenney CC0) — sprites animados, tilesets, efeitos, retratos, ícones, músicas, atlas e índices de tiles já mapeados. Use ao trocar ou acrescentar sprites, monstros, cenários, efeitos, ícones ou sons.
---

# Arte e áudio

## Fontes e licenças
- **Ninja Adventure** (Pixel-boy e AAA, CC0): https://pixel-boy.itch.io/ninja-adventure-asset-pack. Licença e README em `LICENSES/`.
- **Kenney** (CC0): ícones de itens, fontes Kenney Pixel/High, sons. Fontes de texto: Pixelify Sans e M PLUS Rounded 700 (OFL).
- Para baixar o Ninja de novo: precisa de rede para itch.io e o espelho R2 (ver HISTORICO). Guardar o zip numa pasta só dele.

## Pipeline
1. `python3 -I tools/na_pack.py "<pasta Ninja Adventure - Asset Pack>"` → `assets/actors`, `assets/fx`, `assets/faces.png`,
   `assets/skills.png`, `assets/na/tiles`, `assets/na/items`, `assets/music`, `assets/sfx/na_*`, `assets/na.json`.
   Para acrescentar um ator: incluir no dicionário `ACTORS` do script.
2. `python3 -I tools/atlas.py` → `assets/atlas.png/json` (64 colunas; chaves `T D F B U` Kenney, `NF NN NW NL NH ND NR` Ninja,
   `C` desenhados, itens `i_<Nome>`; tabelas de transição `auto.dirt` e `auto.cave`).
3. No código: `fr('NN:342')`, ícones `ic('i_Anvil')`, retratos `ic('face:knight')`, habilidades `ic('sk:Fireball')`.
   Mapa de dados → arte em `src/01b_art.js` (`ART.cls`, `ART.npc`, `ART.mob`, `ART.tree`, `ART.node`, `SKICON`).

## Formatos já descobertos
- Personagem 64×112: colunas = direção (baixo 0, cima 1, esquerda 2, direita 3); linhas 0–3 andar, 4 ataque, 5 pulo.
- Monstro 64×64: 4×4 andar. Animais 2 quadros de lado (olham para a direita). Chefes: GiantSlime 62×52, GiantFrog 40×40.
- Projéteis desenhados apontando para CIMA (fogo, energia: rotação `a+π/2`); flecha, espinho de gelo e folha para a direita.
  Armas na mão apontam para BAIXO (rotação `a−π/2`).
- Escalas de sprite sempre inteiras (`m.sscale`), para os pixels não ficarem irregulares.

## Índices de tiles úteis
- Grama `NL:264` (+265–268 detalhes); terra por transição automática (`blobTile('dirt',...)`); chão da mina `NL:429`.
- Água `NW` 13 peças: tl 168, t 169, tr 170, l 196, c 197, r 198, bl 224, b 225, br 226, itl 230, itr 229, ibl 202, ibr 201; pântano +13.
- Árvores 2x2 `NN` [topo-esq, topo-dir, base-esq, base-dir]: round 0,1,24,25 · pine 2,3,26,27 · dead 4,5,28,29 ·
  twisted 6,7,30,31 · oak 16,17,40,41 · moss 18,19,42,43. Toco 194/195. Minérios 340/341/365/388 (esgotado 448/366/390).
- Casas `NH` (3 linhas): colunas 0+4, 4+4, 8+4, 12+4 (pagode), 16+3 (loja c/ tigela), 19+4, 23+3 (pedra), 26+3.
- Objetos: pedra-guia `ND:43`, bigorna `i_Anvil`, fornalha `ND:38`, caldeirão `NH:361`, quadro `NH:102`, cerca `NH:176`.
- Penhasco da mina: `NR:45` (base) e `NR:25` (meio).

## Visual do herói
Cores por faixa (cabeça 0–7, corpo 8–12, pés 13–15) trocadas pela rampa do material (`HERO_PAL`, `MAT_RAMP`);
conjunto lendário completo usa `knight_gold`, `sorc_orange`, `ninja_green`. Função `heroTexture`/`refreshHero`.

## Sobras da Kenney ainda no jogo
Fogueira, coroa, ninho, teia, filactério, plantações e alguns ícones. Trocar quando houver equivalente no Ninja.
