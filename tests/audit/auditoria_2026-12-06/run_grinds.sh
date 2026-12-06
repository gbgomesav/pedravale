#!/bin/bash
# roda grind.js nas 3 classes, Normal e Pesadelo, Campina, 300 s de jogo
A=$(dirname $0)/saida
cd /home/user/pedravale/tests/audit
for d in normal pesadelo; do
  for c in esp mag arq; do node grind.js $c $d campina 300 > $A/grind_${c}_${d}.log 2>&1 & done
  wait
done
echo DONE > $A/grinds.done
