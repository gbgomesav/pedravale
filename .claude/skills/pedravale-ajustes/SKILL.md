---
name: pedravale-ajustes
description: Transforma cada ideia de ajuste do dono do Crônicas de Pedravale (muitas vezes uma frase só, escrita a partir do jeito de jogar do dono) numa especificação detalhada e à prova de erros, item por item, mostra ao dono e só executa depois do OK. Use SEMPRE que o dono mandar ajustes, melhorias, ideias, mudanças, reclamações ou pedidos para o jogo — listas numeradas, tópicos soltos ou uma frase como "o arqueiro tá fraco", "queria um botão de correr", "pescar tá chato", "seria legal ter um pet" — mesmo sem a palavra "ajuste". Não use para pedidos que são só publicar, testar, auditar ou tirar dúvida sobre o jogo.
---

# Ajustes do dono: da ideia curta à especificação

O dono joga no iPhone e manda ideias do jeito que vêm na cabeça: uma frase por item, às vezes uma palavra. A frase é
o ponto de partida, não a especificação. Executar ao pé da letra costuma gerar retrabalho (a vontade era outra),
quebrar regras já decididas (economia, dificuldade) ou criar erro novo (save antigo, troca de mapa, iPhone).
O trabalho desta skill é pensar cada item sozinho, entender o que o dono quer sentir jogando, e devolver uma proposta
concreta para o dono aprovar ou corrigir **antes** de qualquer linha de código.

## 1. Separar os itens

- Numere cada ideia como item próprio, guardando a frase original do dono entre aspas.
- Uma frase com duas ideias vira dois itens ("poção mais forte e mais barata" = força + preço). Duas frases que são
  a mesma ideia viram um item; diga que juntou.
- Relato de defeito ("travou quando...") também é item: a especificação é sintoma → como reproduzir → causa →
  correção → teste.
- Se a mensagem mistura ajustes com outras coisas (publicar, dúvida), trate as outras à parte, no fim.

## 2. Estudar cada item antes de propor

Para cada item, nesta ordem:

1. **Como está hoje (fato).** Leia o código que manda nisso e diga o comportamento atual com `arquivo:função`
   (o mapa da tabela "Estrutura" do `CLAUDE.md` mostra onde procurar). Nunca descreva o estado atual de memória:
   o jogo muda a cada rodada. Se o item envolver números (dano, drop, XP, tempo), traga o valor atual; se for
   balanceamento, veja a skill `pedravale-balanceamento` e, se der, meça com o robô (`tests/audit/grind.js`).
2. **O que o dono quer sentir (inferência).** Qual incômodo ou vontade de jogador está por trás? "Arqueiro fraco" pode
   ser dano baixo, morrer demais, matar devagar ou ser chato de jogar no toque. Use `references/perfil-do-jogador.md`
   e o que já foi pedido no `HISTORICO.md`. Escreva como inferência, não como fato.
3. **Conflitos com decisões já tomadas.** Confira a seção "Decisões do dono (não reabrir)" do `HISTORICO.md` e as
   regras do `CLAUDE.md` (monstros não dão ouro, loja paga 25%, equipamento só de chefe e mini-chefe etc.).
   Se o pedido bater de frente com uma delas, não decida sozinho e não ignore: mostre o conflito e ofereça um
   caminho que atenda à vontade sem quebrar a regra (ex.: em vez de ouro dos monstros, mais ouro nas diárias), além
   da opção de o dono mudar a regra conscientemente.
4. **Riscos e casos-limite.** Passe o item por `references/checklist-riscos.md` (save antigo, nuvem, 3 classes,
   4 dificuldades, 6 mapas, chefes, exploits, toque no iPhone, desempenho, cache do PWA, erros já cometidos).
   Liste só os que se aplicam de verdade a este item — lista genérica não ajuda ninguém.

## 3. Escrever a especificação de cada item

Use este modelo para cada item (no arquivo completo; o resumo do chat vem no passo 5):

```markdown
### Item N — <título curto>
**Você pediu:** "<frase original>"
**Como está hoje (fato):** <comportamento atual, valores, arquivo:função>
**O que entendi (inferência):** <objetivo de jogo por trás do pedido>
**Proposta:**
- <comportamento exato: quando acontece, quanto, por quanto tempo, para quais classes/dificuldades/mapas>
- <números iniciais com o porquê de cada um; "valor inicial, medir com o robô" quando for o caso>
- <na tela: onde aparece no iPhone em paisagem, tamanho do botão, texto exato em português, som/efeito>
**Suposições:** <o que assumi sem o dono ter dito — o dono corrige se estiver errado>
**Riscos e como evitar:** <só os que se aplicam, cada um com a prevenção>
**Conflito com decisão anterior:** <qual e as opções — ou "nenhum">
**Como vou verificar:** <teste existente ou novo, número medido, captura; o que só dá para ver no iPhone real>
**Tamanho:** pequeno / médio / grande — <arquivos que mudam>
**Sugestão extra (opcional):** <no máximo uma ideia que combina com o pedido; fica fora se o dono não aprovar>
```

Por que cada campo existe:
- *Proposta* precisa ser executável sem adivinhação: alguém que não leu a conversa deve conseguir implementar.
  "Melhorar o arqueiro" não serve; "+15% de dano no tiro básico do arqueiro nos níveis 1–10, de X para Y" serve.
- *Números* com justificativa, porque o dono quer saber o que é fato, inferência e opinião, e porque número sem
  motivo vira chute que a auditoria derruba depois.
- *Como vou verificar* vira a lista de conferência da implementação e da auditoria (a skill `pedravale-auditoria`
  pede "a lista exata do que o dono pediu"; é esta).

**Refinar não é inflar.** Deixe o pedido preciso, não maior. Se a ideia é pequena, a proposta é pequena. Ideias
a mais vão em "Sugestão extra", separadas, para o dono aceitar ou não. Um item trivial (trocar um texto, aumentar um
botão) pode ter a especificação em três linhas; não preencha campo só por preencher.

## 4. Olhar o conjunto

Depois dos itens um a um, veja a lista inteira:
- itens que dependem um do outro ou se anulam (ex.: "mais difícil" + "menos mortes");
- ordem de execução em fases (A, B, C...), começando pelo que destrava os outros ou tem mais risco;
- se a soma muda o equilíbrio do jogo (vários buffs juntos), diga e proponha medir no fim.

## 5. Mostrar ao dono e esperar o OK

1. Grave a especificação completa em `ajustes/AAAA-MM-DD-<tema-curto>.md` no repositório (crie a pasta se não
   existir). Esse arquivo sobrevive se a sessão cair e é o roteiro da implementação.
2. No chat, mande um resumo que caiba bem na tela do celular — o dono lê no iPhone e não quer jargão:
   - para cada item: título, "Você pediu", "Como vou fazer" (3 a 6 tópicos concretos, com os números principais),
     e "Suposições" se houver;
   - os conflitos com decisões anteriores, em destaque;
   - as decisões que só o dono pode tomar, numeradas com opções em letras e a recomendada marcada, por exemplo:
     `D1. Correr gasta energia? (a) sim, 5/s — recomendado (b) não, só tem recarga`;
   - a ordem das fases e o tamanho estimado;
   - a frase final: responder **"ok"** aprova tudo com as recomendações; ou responder só o que mudar
     (ex.: "D1 b, item 3 não quero").
3. **Pare aqui.** Não altere `src/` antes da resposta do dono. A única exceção é o dono dizer explicitamente na mensagem
   que pode fazer direto ("pode fazer sem me perguntar"); aí registre as suposições no arquivo e siga.

Perguntas só para o que muda o resultado de verdade. O que tem resposta óbvia vira suposição declarada, não pergunta.

## 6. Depois do OK

1. Atualize o arquivo de `ajustes/` com as respostas do dono (decisões escolhidas, itens cortados) e a data da aprovação.
2. Se o dono revelou uma preferência nova de jogo (aprovou, recusou ou corrigiu algo de um jeito que mostra como joga),
   acrescente em `references/perfil-do-jogador.md`, marcando a data e se é fala do dono ou inferência.
   Se virou decisão firme, acrescente também em "Decisões do dono" no `HISTORICO.md`.
3. Siga as "Regras de trabalho" do `CLAUDE.md`, fase por fase: implementar → `node --check` → build → testes
   (`pedravale-testes`) → auditoria quando a mudança for grande (`pedravale-auditoria`, passando o arquivo de
   `ajustes/` como lista do que foi pedido) → corrigir → reverificar → publicar (`pedravale-build-publicar`) →
   documento → commit e envio ao `main`.
4. Ao entregar, responda item por item: **feito e verificado** (como), **feito sem poder verificar daqui** (por quê,
   ex.: som no iPhone real) ou **não feito** (por quê). Use a mesma numeração da proposta.
