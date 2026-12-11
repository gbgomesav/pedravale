---
name: pedravale-testes
description: Testa o Crônicas de Pedravale de verdade num navegador (Playwright) — regressão de troca de mapas, todos os monstros, sistemas de itens, nuvem, som e robô que joga e mede XP/min, mortes, golpes e drops. Use depois de qualquer mudança em src/, antes de publicar, ou para medir balanceamento.
---

# Testes do jogo

## Preparar
- Servidor do PWA: `nohup python3 -m http.server 8790 --directory /home/user/pedravale/docs >/dev/null 2>&1 &` (some se o contêiner reiniciar).
  Use `--directory`: o build apaga e recria `docs/`, e um servidor aberto **dentro** da pasta antiga para de responder.
- Para comparar com a versão anterior: copie `docs/` antes do build e sirva a cópia em outra porta (`PV_PORT=8791`).
- Servidor aberto em segundo plano para sozinho em 2 h. Em lote longo (fila de medições, regressão), suba o servidor dentro do próprio comando
  (`python3 -m http.server P --directory X & S=$!; sleep 2; ...; kill $S`) ou confira antes de cada lote com
  `curl -s -o /dev/null -w "%{http_code}" localhost:P`. Medição final sempre no build final: confira a porta de cada trabalho da fila.
  O executor da fila também para em 2 h e leva junto as medições em andamento: perto disso, rode o último lote num comando novo.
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
| `equilibrio_2026-12-11.js` | equilíbrio das classes de 11/12: Destreza, Mago com VIT, Vigor, Investida de 7 m e parede, Grito que provoca (o atirador continua atirando, o enraizado não anda), cura da Bruxa-Mãe, vida por chefe (`BOSS_HPX`), teto dos mini-chefes, Bruxa-Mãe sem recuo e com o tiro na linha avisada, Senhor das Chamas que não reinicia ao se recompor, ajudante do chefe acertado perto da arena, aviso de novidade e ficha no celular (valor numa linha). Falha no build anterior a cada correção |
| `audit/decisoes_2026-12-11.js` | decisões de 11/12 (P1–P4, D6 e P6, 14 conferências; P6 = defesa física 50 no Senhor das Chamas): aviso de 0,8 s nas poças da Mãe-Aranha e vida ×4,0, cone de 3 bolas e lava a cada 12 s no Senhor das Chamas (fase 2), círculo do Rei Gosma até o pouso, mira do Guerreiro e do Arqueiro que pula o Espectro intangível (Mago igual), nível recomendado no diálogo, no painel de missões e no contrato de chefe (capturas `d6_*.png` em `audit/shots`) |
| `audit/auditoria_1211/mecanicas.js [porta]` e `save_antigo.js [porta]` | scripts da auditoria de 11/12: Vigor, Investida contra parede na Mina e nas Ruínas (volta ao mapa se a Investida trocar de mapa), Grito, vida no Pesadelo, capturas; save antigo sem `balV`. Saída em `tests/audit/auditoria_1211/saida` (ou `PV_OUT`), fora do git |
| `audit/grind.js <cls> <dif> <região> <seg> [nível]` | robô que caça e mede XP/min, golpes por abate, dano, mortes, itens, dano/s por habilidade e tempo andando/atacando. Gasta **todos** os pontos e equipa o comum do nível (`PV_GEAR=0` desliga); Guerreiro "tanque" (`PV_TANK=2` padrão na caça, `0` = foge de todo aviso como o robô antigo). `PV_PATCH=arquivo.js` carrega um experimento na página (ex.: mudar a mira sem mexer no jogo) |
| `audit/bossfight.js <cls> <dif> <região> <nível> boss\|mini [poções] [equipar=1]` | luta contra o chefe: tempo, poções, vida mínima, dano/s no chefe, % do tempo com o chefe atordoado (`stunPct`) e com a postura quebrada (`brkPct`, Golem), origem do dano recebido (`dmgSrc`: quem bateu + função; `Object.tick` = anel, `Object.done` = círculo, `updateProjs` = projétil, queimadura/veneno contínuos) e os últimos golpes antes de cair (`death`); ataca filactérios e ajudantes. `PV_CAP` = limite em segundos de jogo (padrão 480), `PV_RING=0` = robô sem rolar pelos anéis, `PV_PROJ=0` = robô de chefe antigo (sem desviar de projéteis nem as fugas novas), `PV_TRACE=1` = linhas `TRACE` quando o chefe reinicia (volta para casa) ou o robô deixa de mirá-lo, `PV_PATCH` como no grind. Experimentos prontos em `audit/experimentos/` (lava de 8 s e defesa 50 no Senhor das Chamas; peças +6 no robô, embrulhando `giveGear`) |
| `audit/classes.sh [pasta] [partes]` | lista de medição das 3 classes (caça, chefes, Campina nível 1, Pesadelo) com até 3 navegadores e tabela com as metas (`classes_resumo.py`, que também sugere o fator de vida de cada chefe, `BOSS_HPX`). Caça+chefes ≈ 1 h 30 |
| `audit/ficha_classes.js` | ficha teórica das 3 classes por nível (vida, DEF, RES, ATK, crítico, velocidade, dano/s do básico) |
| `audit/boss.js`, `audit/bosses.js` | robôs antigos de chefe (mantidos para comparar) |
| `audit/contracts3.js`, `audit/econ.js`, `audit/chop.js` | exploits de contratos e economia |
| `audit/lib.js` | `start(cls,{diff})` e utilidades comuns |

Rodar sempre de dentro de `tests/` ou passar caminho absoluto; testes longos em segundo plano (`run_in_background`).

## Como o robô joga (`audit/bot.js`, revisto em 11/12/2026)
- Alvo: o monstro mais perto com linha de visão (contorna parede pelo caminho a pé). Alvo sem progresso por 7 s é ignorado por 25 s.
- Foge dos avisos no chão (círculo, cone, linha) e das poças de monstro; rola pelos **anéis** dos chefes (`BOT.ring`, ~25 px antes; `window.NO_RING=1` desliga).
- Lutas de chefe (`bossfight.js` liga `window.DODGE_PROJ`; `PV_PROJ=0` volta ao robô antigo):
  - dá um passo para o lado quando um projétil vai acertar em menos de 0,45 s (`BOT.proj`; `projDodge` = segundos desviando);
  - foge somando todos os perigos redondos por perto (círculos de aviso, poças, lugar do pouso de um salto) e procura, em 16 direções
    (passos de 8 px até 96 px), o chão livre mais perto, sem atravessar parede e puxando para a arena; antes fugia de poça para poça;
  - continua fugindo do lugar do pouso enquanto o monstro está no ar (até 11/12 o aviso do Rei Gosma sumia 0,5 s antes do pouso; agora fica até o impacto);
  - rola só quando andando não daria tempo de sair do aviso, e assim guarda a rolagem para os anéis;
  - Mago e Arqueiro não pisam numa poça só para acertar a distância (atacam de até 170 px).
  - anel sem rolagem disponível: corre para fora dele (o do Senhor das Chamas abre a 73 px/s e o herói anda a 72), sem passar de 220 px
    da casa do chefe; se reto para fora passaria disso, vai na direção que mais afasta do centro do anel (de lado); `ringRun` no resultado
    = segundos correndo de anel. Com limite de 190 px o Arqueiro não escapava do anel do Senhor e caía; sem limite saía da arena e o Lich reiniciava;
  - fica na arena: a mais de 160 px (10 ladrilhos) da casa do chefe não anda para fora e a mais de 200 px só anda de volta (o chefe reinicia com o herói a mais de 15 ladrilhos
    e 6 s sem acertá-lo); ajudantes só viram alvo a até 190 px da casa e a Investida não mira alvo a mais de 185 px (o Guerreiro saía
    atrás dos esqueletos e o Lich reiniciava 4 vezes); nunca desiste do chefe (a regra dos 7 s sem progresso vale só para os outros)
    e o chefe atrás de parede continua sendo o alvo; com filactérios vivos, só eles são alvo e o Guerreiro segura o direcional na direção
    deles (o golpe automático prefere quem está na direção do movimento; antes o Guerreiro ficava até 85 s nos esqueletos com o Lich invulnerável);
  - usa a Nevasca no alcance real (150 px × alcance); na caça continua só a até 50 px, como no estudo de 11/12;
  - usa primeiro a magia do elemento que o chefe sente mais (`ELX`): no Senhor das Chamas, Nevasca e Raio antes de Meteoro e Inferno (na caça, a ordem da lista);
  - foge do pouso de salto só de chefe e mini-chefe (fugindo de cada gosma comum, o robô saía da arena).
  - `PV_TRACE=1` mostra cada reinício do chefe; `classes_resumo.py` conta os reinícios e marca a medição como suspeita.
  Robô antigo × novo no Rei Gosma com vida ×4 (11/12): Mago caiu → venceu em 102 s sem poção; Arqueiro caiu → venceu em 81 s sem poção.
  O robô novo desvia como um jogador atento (decide a cada 33 ms); num iPhone o jogador leva mais golpes, então leia poções e quedas do robô como o melhor caso.
  Chefe que se cura (Bruxa-Mãe) ou luta que varia muito (Senhor das Chamas: 61 a 169 s no mesmo Guerreiro): pelo menos 2 lutas por classe, e conte todas as lutas, vitórias e quedas.
  Para achar o que derruba, olhe os últimos golpes antes da queda (`death.last`), não só o dano da luta inteira: no Senhor a queimadura era 47% do dano, mas tirá-la não reduziu as quedas.
  Na caça o robô segue como no estudo de 11/12 (foge do 1º perigo, rola em metade das fugas), para as medições continuarem comparáveis.
- Guerreiro "tanque": `tank` 1 aguenta o golpe de corpo a corpo de monstro comum com vida ≥ 40%; 2 também fica em poça de monstro comum com vida > 50% (caça).
  Investida só para chegar perto, quando a distância ≈ o quanto ela anda (o robô mede; 78 px antes da 1ª).
- `AUTO`: gasta todos os pontos com builds completas (Fúria, Inferno, Tiro Certeiro no nível 15), `AUTO.gearUp()` equipa o comum do nível. Poção abaixo de 35% da vida.
- Limitações conhecidas (o jogador de verdade faz melhor): usa as habilidades na ordem da lista, então o Arqueiro quase nunca junta energia
  para Chuva de Flechas e Tiro Certeiro; escolhe o próprio alvo e não troca quando o Espectro fica intangível (a mira automática do jogo troca desde 11/12, P4); não ataca o Escudeiro pelas costas.
  Uma rodada de 4 min varia até 2×: use 2 rodadas e leia diferença menor que 20% como empate.
Corrigido quando: nenhum erro de página e `G.errReport()` vazio.
