---
name: pedravale-build-publicar
description: Gera o build do Crônicas de Pedravale e publica no artefato do Claude, no site instalável (PWA/zip) e no GitHub, atualizando o documento de acompanhamento. Use ao terminar qualquer mudança no jogo, ou quando o dono pedir para publicar, atualizar o link, gerar o zip ou subir para o GitHub Pages.
---

# Build e publicação

1. **Sintaxe:** `for f in src/*.js; do node --check "$f" || exit 1; done`
2. **Build:** `python3 -I tools/build.py` (acrescente `--atlas` se mexeu em tilesets, ícones ou `tools/atlas.py`).
   - `dist/` = versão do artefato (Phaser via jsdelivr 3.90.0, `thumb.png` do cartão).
   - `docs/` = PWA (é apagada e recriada; nunca guarde nada à mão nela). Service worker com versão por hash.
3. **Testes rápidos:** skill `pedravale-testes` (no mínimo `tests/regressao_mapas.js` e `tests/artefato_smoke.js`).
4. **Artefato:** Artifact `publish` com
   - `file_path: <repo>/dist/index.html`, `url: https://claude.ai/artifact/4mZLZ7UPURXasAfpRfugym`, `root: <repo>/dist`
   - `files`: só o que mudou (normalmente `[{path:"game.js"}]`; inclua `assets/...` novos/alterados).
   - Não passe `capabilities` (mantém `{db:{}, user:{}}`); `{}` apagaria o salvamento na nuvem.
   - Se a publicação recusar arquivos "não lidos": faça `action:"list", scope:"files"` no mesmo url e publique de novo.
   - `label` curto com a versão.
5. **PWA zip:** `rm -f Pedravale-site-v2.zip && (cd docs && zip -qr ../Pedravale-site-v2.zip .)` e enviar com SendUserFile (`display: attach`).
6. **GitHub (quando houver acesso):** `add_repo` → push de `main` com `docs/` (o `.gitignore` já exclui `dist/` e zips).
   O dono liga o Pages: Settings → Pages → `main` / `/docs`. iPhone: Safari → Compartilhar → Adicionar à Tela de Início.
7. **Documento:** Claude Docs, projeto `0ddeed52-ee1f-42d2-97d6-7a3b2f551c05`, nó `eac1b0f5-ad72`.
   Ler com `{"kind":"view","sinceRev":<último rev>}`; inserir seção nova após o bloco da tabela de progresso
   (`m5e8mca7108.6306`), com o que mudou, auditoria e números medidos.
8. **Commit** com mensagem em português e as linhas de atribuição indicadas pelo sistema na sessão.
9. **Resposta ao dono:** em português simples; o que mudou, o que foi medido, o que ficou em aberto e o que depende dele.
