#!/usr/bin/env bash
# Mede as 3 classes com o robô (lista da seção 6 de ajustes/2026-12-11-equilibrio-classes.md) e gera a tabela com as metas.
# uso: tests/audit/classes.sh [pasta] [partes]
#   partes (padrão "caca chefes campina pesadelo"):
#     caca     = Bosque 10, Ruínas 21 e Deserto 25 × 3 classes × 2 rodadas de 4 min (Normal)
#     chefes   = 7 chefes de região × 3 classes, no nível do chefe, 5 poções, equipamento comum (Normal)
#     campina  = Campina nível 1 × 3 classes × 2 rodadas de 5 min (compara com 10/12)
#     pesadelo = Deserto 25 × 3 classes, 4 min
# Precisa do PWA servido: cd docs && python3 -m http.server 8790 (outra porta: PV_PORT=...).
# PV_PAR = navegadores ao mesmo tempo (padrão 3; a máquina tem 4 núcleos). PV_DRY=1 só mostra a lista.
set -u
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="${1:-$DIR/classes_out/$(date +%Y%m%d-%H%M)}"
PARTES="${2:-caca chefes campina pesadelo}"
mkdir -p "$OUT"
export NODE_PATH="${NODE_PATH:-$DIR/../../node_modules:$(npm root -g)}"
LISTA="$OUT/lista.txt"; : > "$LISTA"
job() { echo "cd '$DIR' && $2 > '$OUT/$1.log' 2>&1" >> "$LISTA"; }
for p in $PARTES; do case $p in
  caca) for r in 1 2; do for c in esp mag arq; do for ml in bosque:10 ruinas:21 deserto:25; do m=${ml%:*}; l=${ml#*:}; job "h_${c}_${m}${l}_r$r" "node grind.js $c normal $m 240 $l"; done; done; done;;
  chefes) for ml in vulcao:30 deserto:28 ruinas:25 pantano:20 mina:16 bosque:12 campina:6; do for c in esp mag arq; do m=${ml%:*}; l=${ml#*:}; job "b_${c}_${m}${l}" "node bossfight.js $c normal $m $l boss 5"; done; done;;
  campina) for r in 1 2; do for c in esp mag arq; do job "c_${c}_campina1_r$r" "node grind.js $c normal campina 300 1"; done; done;;
  pesadelo) for c in esp mag arq; do job "p_${c}_deserto25" "node grind.js $c pesadelo deserto 240 25"; done;;
  *) echo "parte desconhecida: $p"; exit 1;;
esac; done
echo "$(wc -l < "$LISTA") medições em $OUT (até ${PV_PAR:-3} de cada vez)"
if [ -n "${PV_DRY:-}" ]; then cat "$LISTA"; exit 0; fi
tr '\n' '\0' < "$LISTA" | xargs -0 -P "${PV_PAR:-3}" -I{} bash -c '{}'
python3 -I "$DIR/classes_resumo.py" "$OUT" | tee "$OUT/resumo.txt"
