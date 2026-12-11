# Estudo de equilíbrio das classes (11/12/2026)

Medição das 3 classes nos níveis altos que deu origem a `ajustes/2026-12-11-equilibrio-classes.md`.
`resultados-2026-12-11.txt` é a tabela daquela rodada (build `pedravale2-375c8f3a35`, antes das mudanças).

Os scripts do estudo viraram os robôs oficiais (item 6 da proposta):

| Antes (estudo) | Agora |
|---|---|
| `auto2.js` | `tests/audit/bot.js` (`AUTO`: builds completas até o nível 30, habilidade-chave, `AUTO.gearUp()`; Guerreiro com `tank`) |
| `hunt.js` | `tests/audit/grind.js` (equipa o comum do nível; Guerreiro `tank` 2 na caça) |
| `boss.js` | `tests/audit/bossfight.js` (equipa por padrão; ataca filactérios e ajudantes; mede o tempo do chefe atordoado) |
| `sheet.js` | `tests/audit/ficha_classes.js` |
| `resumo.py` | `tests/audit/classes_resumo.py` (com as metas) |
| listas `q1.sh`–`q7.sh` | `tests/audit/classes.sh` |

Na tabela antiga, `esp` é o Guerreiro do robô antigo (foge de todo aviso) e `espT` o Guerreiro "tanque" (`PV_TANK=1` nos chefes,
`PV_TANK=2` na caça), que é o comportamento padrão do robô agora. `magVIT` = Mago com os pontos livres em `INT,INT,VIT`.

Para repetir o estudo exatamente como foi feito, use os arquivos do commit `a21e490`.
