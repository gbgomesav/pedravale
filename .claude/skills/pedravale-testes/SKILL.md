---
name: pedravale-testes
description: Testa o Crônicas de Pedravale de verdade num navegador (Playwright) — regressão de troca de mapas, todos os monstros, sistemas de itens, nuvem, som e robô que joga e mede XP/min, mortes, golpes e drops. Use depois de qualquer mudança em src/, antes de publicar, ou para medir balanceamento.
---

# Testes do jogo

## Preparar
- Servidor do PWA: `nohup python3 -m http.server 8790 --directory /home/user/pedravale/docs >/dev/null 2>&1 &` (some se o contêiner reiniciar).
  Use `--directory`: o build apaga e recria `docs/`, e um servidor aberto **dentro** da pasta antiga para de responder.
- Para comparar com a versão anterior: copie `docs/` antes do build e sirva a cópia em outra porta (`PV_PORT=8791`).
- Servidor do artefato (para `artefato_smoke.js`): `cd dist && nohup python3 -m http.server 8772 >/dev/null 2>&1 &`.
- Playwright já instalado. `chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']})`, viewport 844x390.
  Mensagens "GPU stall" e "AudioContext was not allowed" são normais.
- Entrar no jogo: clicar `[data-new="0"]` → `[data-cls="esp|mag|arq"]` → (opcional `[data-dif="pesadelo"]`) → `[data-start]`.

## Acesso por código
`window.__pv` = { G, P, tryCast, dodge, interact, giveGear, addItem, gainXP, makeMob, hitMob }.
Funções globais também funcionam em `page.evaluate` (calcStats, equip, upgrade, socketGem, genContract, xpNeed...).
`G.gotoRegion(id,'way')`, `G.joy={x,y}`, `G.keys.KeyD=true`, `G.atkHeld=true`. Erros capturados: `G.errReport()`.

## Scripts (em `tests/`)
| Script | Para que |
|---|---|
| `regressao_mapas.js <cls>` | troca de mapa direta, voltar à vila, morte e renascer, todos os mapas; confere que `G.time` avança |
| `todos_monstros.js` | cria cada um dos 31 monstros/chefes, luta e confere animação e erros |
| `sistemas_itens.js` | visual por equipamento (capturas), conjuração, joalheria, aprimoramento, estrelas, únicos, drops |
| `nuvem.js` | salvamento na nuvem com banco simulado; recupera num navegador zerado |
| `som.js` | estado do áudio antes e depois do primeiro toque |
| `artefato_smoke.js` | carrega `dist/` (Phaser local) e tira capturas |
| `equilibrio_2026-12-11.js` | equilíbrio das classes de 11/12: Destreza, Mago com VIT, Vigor, Investida de 7 m e parede, Grito que provoca, cura da Bruxa-Mãe, vida por chefe (`BOSS_HPX`), teto dos mini-chefes e aviso de novidade |
| `audit/grind.js <cls> <dif> <região> <seg> [nível]` | robô que caça e mede XP/min, golpes por abate, dano, mortes, itens, dano/s por habilidade e tempo andando/atacando. Gasta **todos** os pontos e equipa o comum do nível (`PV_GEAR=0` desliga); Guerreiro "tanque" (`PV_TANK=2` padrão na caça, `0` = foge de todo aviso como o robô antigo) |
| `audit/bossfight.js <cls> <dif> <região> <nível> boss\|mini [poções] [equipar=1]` | luta contra o chefe: tempo, poções, vida mínima, dano/s no chefe, % do tempo com o chefe atordoado; ataca filactérios e ajudantes. `PV_CAP` = limite em segundos de jogo (padrão 480) |
| `audit/classes.sh [pasta] [partes]` | lista de medição das 3 classes (caça, chefes, Campina nível 1, Pesadelo) com até 3 navegadores e tabela com as metas (`classes_resumo.py`). Caça+chefes ≈ 1 h |
| `audit/ficha_classes.js` | ficha teórica das 3 classes por nível (vida, DEF, RES, ATK, crítico, velocidade, dano/s do básico) |
| `audit/boss.js`, `audit/bosses.js` | robôs antigos de chefe (mantidos para comparar) |
| `audit/contracts3.js`, `audit/econ.js`, `audit/chop.js` | exploits de contratos e economia |
| `audit/lib.js` | `start(cls,{diff})` e utilidades comuns |

Rodar sempre de dentro de `tests/` ou passar caminho absoluto; testes longos em segundo plano (`run_in_background`).
Corrigido quando: nenhum erro de página e `G.errReport()` vazio.
