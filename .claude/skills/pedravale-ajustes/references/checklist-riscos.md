# Checklist de riscos para cada ajuste

Passe cada item por esta lista e cite só o que se aplica. Para cada risco que se aplica, diga a prevenção.

## Estado salvo (o maior causador de erro silencioso)
- O herói é a global `P`; o save é `serialize()` em `src/04_systems.js` (campos em `RUNTIME` não são salvos).
- Ao carregar, `G.startGame` (`src/06_main.js`) completa os campos **do primeiro nível** que faltam com os padrões de
  `newPlayer`. Campo novo **dentro** de um objeto que já existe (ex.: `P.prof.novo`, `P.quests.algo`) NÃO ganha padrão
  sozinho: save antigo chega sem ele. Prever o padrão na leitura (`P.x.y || valor`) ou na carga.
- O mesmo save vai para o aparelho, para a nuvem do Claude (`src/04b_cloud.js`) e para arquivo (`.json`). Mudança de
  formato precisa funcionar nos três e com saves antigos dos três.
- Estado que deve sumir ao recarregar (temporizadores, efeitos) vai em `RUNTIME`.

## Alcance do jogo
- **3 classes** (`esp`, `mag`, `arq`): o ajuste vale para todas? Se é de uma só, como fica o equilíbrio entre elas?
- **4 dificuldades** (`DIFFS` em `src/01_data.js`): Fácil, Normal, Difícil, Pesadelo. Número novo escala com elas?
- **6 mapas**: vila é segura (sem combate). O ajuste aparece onde? Funciona na mina (escura) e no pântano (clima)?
- **Chefes e mini-chefes**: presos à arena, vida ×3,5, voltam em 10 min; mini-chefe com 5 min reais
  (`P.miniDead`). Habilidade nova, dano novo ou efeito de controle quebra a luta de chefe?
- **Níveis**: até 30 (`MAXL`); especialização no 15. O ajuste faz sentido no nível 1 e no 30?

## Economia e recompensas (decisões do dono)
- Monstros **não** dão ouro; ouro só de missões e contratos; loja paga **25%** (`SELL`).
- Equipamento só de mini-chefe e chefe; chefe dá único com 25% de chance em toda vitória.
- Qualquer fonte nova de ouro, item ou XP: dá para repetir sem parar (farm)? Sair e entrar no mapa reinicia algo?
  Contrato ou missão conta em dobro? (Erros reais: contratos de chefe acumulando 3.263 de ouro; lenha dando
  3.375 ouro/h; drop contando em dobro.) Calcular o ganho por hora no pior caso.

## Telas e controles (o dono joga no iPhone, em paisagem)
- Controles de toque em `src/05_ui.js` (`setupControls`): joystick na metade esquerda da tela; à direita ataque,
  habilidades (`.sk`), esquiva, ação, poções (`pH`, `pM`). Botão novo: onde cabe sem cobrir esses, sem ficar
  embaixo do polegar do joystick, com área de toque de pelo menos ~44 px, respeitando a área segura (notch).
- Todo comando precisa existir no toque **e** no teclado (PC).
- Texto em português do Brasil, curto, legível na fonte pixel; diálogos usam M PLUS Rounded 700.
- Painel novo: abre e fecha com toque, não trava o jogo atrás, fecha com Esc no PC.

## Desempenho e plataforma
- iPhone com Safari/PWA: muitos sprites, partículas ou textos flutuantes por quadro derrubam o FPS
  (`tests/audit/fps.js` mede).
- Som no iPhone só depois do primeiro toque; música é `<audio>` (ver HISTORICO). Efeito novo de som: testar com
  `tests/som.js`, e avisar que o iPhone real é a prova final.
- PWA: arquivo novo em `assets/` precisa entrar no build (`tools/build.py`) e no cache do service worker; o
  `--atlas` refaz o atlas quando há arte nova (skill `pedravale-arte`).
- Artefato do Claude: publicar `dist/` sem passar `capabilities` (a nuvem depende delas).

## Erros que já aconteceram (do HISTORICO) — conferir se o item mexe perto
- Troca de mapa: nunca anular `G.scene`; usar `G.changing`. Coisa nova que troca de mapa ou renasce o herói passa
  por isso.
- Comentário `//` em função de uma linha só engole código: usar `/* */`.
- O jogador é `P`, não `G.P`.
- Nó de coleta `fake` nunca é interagível; coleta checa a ferramenta.
- Telegrafia: círculo fica no ponto mirado; cone/linha seguem o monstro; acerto igual ao desenho (`inCone`/`inLine`).
- Atalhos de cura (voltar à vila, renascer, trocar dificuldade, subir de nível) já foram fechados: não reabrir.
- `bus.emit('gain')` já sai de `addItem`; não emitir de novo.

## Verificação
- Testes existentes que cobrem o item (tabela da skill `pedravale-testes`) e o que precisa de teste novo.
- Número a medir antes e depois (robô `tests/audit/grind.js`, `bossfight.js`, `econ.js`).
- O que não dá para verificar daqui (sensação no toque, som e vibração no iPhone real): dizer ao dono.
