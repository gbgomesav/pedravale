---
name: pedravale-testes
description: Testa o Crônicas de Pedravale de verdade num navegador (Playwright) — regressão de troca de mapas, todos os monstros, sistemas de itens, nuvem, som e robô que joga e mede XP/min, mortes, golpes e drops. Use depois de qualquer mudança em src/, antes de publicar, ou para medir balanceamento.
---

# Testes do jogo

## Preparar
- Servidor do PWA: `cd docs && nohup python3 -m http.server 8790 >/dev/null 2>&1 &` (some se o contêiner reiniciar).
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
| `audit/grind.js <cls> <dif> <região> <seg> [nível]` | robô que joga e mede XP/min, golpes por abate, dano, mortes, itens |
| `audit/bossfight.js`, `audit/boss.js`, `audit/bosses.js` | tempo de luta contra chefes por classe e nível |
| `audit/contracts3.js`, `audit/econ.js`, `audit/chop.js` | exploits de contratos e economia |
| `audit/lib.js` | `start(cls,{diff})` e utilidades comuns |

Rodar sempre de dentro de `tests/` ou passar caminho absoluto; testes longos em segundo plano (`run_in_background`).
Corrigido quando: nenhum erro de página e `G.errReport()` vazio.
