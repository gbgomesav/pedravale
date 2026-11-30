/* ===== Salvamento na nuvem do claude.ai =====
   Dentro do artefato, o banco de dados do próprio artefato guarda o save de cada jogador numa área privada
   (data/users/<id>/), que só ele lê. Assim o progresso sobrevive a limpar o navegador, ao app do celular e à troca
   de aparelho. O save local continua existindo e vale como cópia; vence sempre o mais recente.
   No site instalável (fora do Claude) não há nuvem: só o save do aparelho. */
const CLOUD = { db: null, uid: null, state: 'off', busy: {}, again: {}, lastPush: {} };
const cloudPath = s => `data/users/${CLOUD.uid}/save${s}`;
CLOUD.label = () => ({ off: 'Salvamento só neste aparelho (copie o código de save no Menu para guardar)', loading: 'Conectando ao salvamento na nuvem…', on: 'Salvamento automático na nuvem do Claude: ativo', ro: 'Seu acesso ao artefato não permite salvar na nuvem: salvando só neste aparelho' })[CLOUD.state];
function cloudChanged() { if (G.mode === 'title' && $('title') && !$('title').hidden && document.getElementById('cloudSt')) renderTitle(); const e = document.getElementById('cloudMenu'); if (e) e.textContent = CLOUD.label(); }
async function cloudInit() {
  if (!window.claude || typeof window.claude.use !== 'function') return;
  CLOUD.state = 'loading'; cloudChanged();
  const guard = setTimeout(() => { if (CLOUD.state === 'loading') { CLOUD.state = 'off'; cloudChanged(); } }, 10000);
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const uid = user && await user.id();
    if (!db || !uid) { CLOUD.state = 'off'; return; }
    CLOUD.db = db; CLOUD.uid = uid;
    for (const s of [0, 1, 2]) { // junta nuvem e aparelho: vale o mais recente
      const snap = await db.doc(cloudPath(s)).get(), local = loadSlot(s), lt = (local && local.savedAt) || 0;
      if (snap.exists) {
        const d = snap.data() || {};
        if (d.deleted) { if (local && lt < d.t) store.del(SKEY(s)); }
        else if (typeof d.json === 'string' && (!local || lt < d.t)) store.set(SKEY(s), d.json);
        else if (local && lt > (d.t || 0)) await cloudWrite(s, JSON.stringify(local), lt);
      } else if (local) await cloudWrite(s, JSON.stringify(local), lt || Date.now());
    }
    if (CLOUD.state === 'loading') CLOUD.state = 'on';
  } catch (e) { if (CLOUD.state !== 'ro') CLOUD.state = 'off'; G.logErr(e, 'nuvem'); }
  finally { clearTimeout(guard); cloudChanged(); }
}
async function cloudWrite(s, json, t, deleted) {
  if (!CLOUD.db) return;
  if (json && json.length > 240000) return G.logErr('save grande demais para a nuvem: ' + json.length, 'nuvem');
  if (CLOUD.busy[s]) { CLOUD.again[s] = [json, t, deleted]; return; } // uma escrita por vez por documento
  CLOUD.busy[s] = 1;
  try { await CLOUD.db.doc(cloudPath(s)).set(deleted ? { deleted: true, t } : { json, t, v: 2 }); CLOUD.lastPush[s] = Date.now(); if (CLOUD.state !== 'on') { CLOUD.state = 'on'; cloudChanged(); } }
  catch (e) {
    if (e && e.code === 'invalid_argument') { CLOUD.state = 'ro'; CLOUD.db = null; cloudChanged(); }
    else if (e && e.code === 'unavailable') setTimeout(() => cloudPush(s, true), 2000 + Math.random() * 3000);
    else G.logErr(e && e.message || e, 'nuvem');
  } finally {
    CLOUD.busy[s] = 0;
    if (CLOUD.again[s]) { const a = CLOUD.again[s]; CLOUD.again[s] = null; cloudWrite(s, ...a); }
  }
}
/* envia o save local da vaga; no jogo, no máximo a cada 20 s (ou na hora, ao sair da página) */
function cloudPush(s, now) {
  if (!CLOUD.db) return; const j = store.get(SKEY(s)); if (!j) return;
  let t = Date.now(); try { t = JSON.parse(j).savedAt || t; } catch (e) { }
  if (!now && Date.now() - (CLOUD.lastPush[s] || 0) < 20000) { clearTimeout(CLOUD['tm' + s]); CLOUD['tm' + s] = setTimeout(() => cloudPush(s, true), 20000); return; }
  cloudWrite(s, j, t);
}
const cloudDelete = s => cloudWrite(s, null, Date.now(), true);
