---
name: pedravale-auditoria
description: Roda a auditoria independente do Crônicas de Pedravale — um subagente que age como especialista em jogos e gamer extremamente rígido, joga com robô, lê o código e entrega achados com evidência; depois corrige e reverifica. Use quando o dono pedir verificação/auditoria, ou ao fim de uma rodada grande de mudanças.
---

# Auditoria independente

O dono exige uma camada de verificação feita por "um especialista em jogos e gamer extremamente rígido".

1. **Lançar** um Agent `general-purpose` em segundo plano (contexto novo = independente). O prompt deve conter:
   - papel: auditor de ARPGs 2D, gamer hardcore, não defende o jogo; toda afirmação com evidência
     (arquivo:linha, número medido, captura); separar fato, inferência e opinião;
   - onde está o código (`src/`), que não pode alterar nada no projeto, e pasta própria para scripts/capturas;
   - como jogar (servidor 8790, Playwright, `window.__pv`, scripts de `tests/audit/` para reaproveitar);
   - **a lista exata do que o dono pediu nesta rodada** e o que foi implementado, para veredito por item;
   - o que fazer: jogar as 3 classes em Normal e Pesadelo, exercitar cada sistema novo, procurar exploits
     (ouro, duplicação, farm), medir balanceamento, ler o código;
   - formato: veredito por pedido; achados CRÍTICO/ALTO/MÉDIO/BAIXO com reprodução, evidência e correção sugerida;
     tabela de números; o que está bom. Máximo ~30 achados.
2. **Se o agente parar por limite de uso:** esperar o reset e retomar com `SendMessage` ao mesmo agente
   (subir de novo os servidores locais antes).
3. **Corrigir** todos os achados, do mais grave ao menos grave. Decisões do dono em `HISTORICO.md` não se reabrem.
4. **Reverificar** com os mesmos scripts do auditor (copie-os para `tests/audit/`), comparando antes × depois.
5. **Registrar** no documento: veredito, achados e correções, tabela antes × depois, o que ficou em aberto.
6. **Contar ao dono** sem jargão; ressaltar o que não foi verificável daqui (ex.: som no iPhone real).
