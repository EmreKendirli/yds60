'use strict';
/* ================= BULUT EŞİTLEME (claude.ai bağlantısında) =================
   İlerleme kişiye özel data/users/<id>/ altında saklanır; telefon ve bilgisayar aynı veriyi görür.
   Belgeler: meta (ayarlar, kendi kelimeler), prog (görevler, kayıt, testler), srs0..srs7 + srsc (kartlar).
   Birleştirme kart bazında yapılır (en son değişen kart kazanır), görevler ve testler birleştirilir. */
const SYNC = { sent: {}, writing: false, again: false, timer: null };
// anahtar sırasından bağımsız karşılaştırma için
function canon(v) { return Array.isArray(v) ? '[' + v.map(canon).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v === undefined ? null : v); }

function cloudStatus(text, cls) {
  CLOUD.status = text;
  const b = document.getElementById('cloudBadge');
  if (b) { b.textContent = text; b.className = 'badge ' + (cls || ''); b.hidden = !text; }
}
function cloudDocs() {
  const settings = Object.assign({}, ST.settings, { deeplKey: '' });
  const b = { meta: { settings, custom: ST.custom, learned: ST.learned }, prog: { done: ST.done, log: ST.log, tests: ST.tests.slice(-500), grades: ST.grades } };
  for (const id in ST.srs) {
    const k = id[0] === 'c' ? 'srsc' : 'srs' + Math.floor(+id / 250);
    (b[k] = b[k] || { cards: {} }).cards[id] = ST.srs[id];
  }
  return b;
}
function cloudMerge(id, r) {
  let ch = false;
  if (!r) return false;
  if (id === 'meta') {
    const rs = r.settings;
    if (rs && (rs.upd || 0) >= (ST.settings.upd || 0)) {
      const a = JSON.stringify(Object.assign({}, rs, { deeplKey: '' })), b = JSON.stringify(Object.assign({}, ST.settings, { deeplKey: '' }));
      if (a !== b) { ST.settings = Object.assign(DEFAULTS().settings, rs, { deeplKey: ST.settings.deeplKey }); ch = true; }
    }
    for (const c of r.custom || []) if (c && c.id && !ST.custom.some(x => x.id === c.id)) { ST.custom.push(Object.assign({}, c)); ch = true; }
    for (const d in r.learned || {}) if (r.learned[d] && !ST.learned[d]) { ST.learned[d] = true; ch = true; }
  } else if (id === 'prog') {
    for (const d in r.done || {}) for (const k in r.done[d]) {
      if (r.done[d][k] && !(ST.done[d] && ST.done[d][k])) { (ST.done[d] = ST.done[d] || {})[k] = true; ch = true; }
    }
    for (const t in r.log || {}) for (const k in r.log[t]) {
      ST.log[t] = ST.log[t] || {};
      if ((ST.log[t][k] || 0) < r.log[t][k]) { ST.log[t][k] = r.log[t][k]; ch = true; }
    }
    const key = x => [x.date, x.day, x.kind, x.score, x.total, x.ts || ''].join('|');
    const have = new Set(ST.tests.map(key));
    for (const x of r.tests || []) if (x && !have.has(key(x))) { ST.tests.push(Object.assign({}, x)); ch = true; }
    for (const k in r.grades || {}) {   // video notları: en yeni kazanır
      const g = r.grades[k];
      if (g && (!ST.grades[k] || (g.ts || 0) > (ST.grades[k].ts || 0))) { ST.grades[k] = Object.assign({}, g); ch = true; }
    }
    if (ch) ST.tests.sort((a, b) => (a.ts || Date.parse(a.date)) - (b.ts || Date.parse(b.date)));
  } else if (id.startsWith('srs')) {
    const cards = r.cards || {};
    for (const k in cards) {
      const rc = cards[k], lc = ST.srs[k];
      if (!rc) continue;
      const rt = rc.t || 0, lt = lc ? lc.t || 0 : -1;
      // en son değişen kart kazanır; eşitlikte iki cihaz da aynı sürümü seçsin diye içerik karşılaştırılır
      if (!lc || rt > lt || (rt === lt && canon(rc) > canon(lc))) { ST.srs[k] = Object.assign({}, rc); ch = true; }
    }
  }
  return ch;
}
// core.js save() bunu çağırır: değişiklikleri 1,5 sn bekleyip tek seferde yazar
function cloudSave() {
  if (!CLOUD.col || !CLOUD.ready) return;
  clearTimeout(SYNC.timer);
  SYNC.timer = setTimeout(cloudFlush, 1500);
}
async function cloudFlush() {
  clearTimeout(SYNC.timer);
  if (!CLOUD.col || !CLOUD.ready) return;
  if (SYNC.writing) { SYNC.again = true; return; }
  SYNC.writing = true;
  try {
    const docs = cloudDocs();
    for (const id in docs) {
      const js = canon(docs[id]);
      if (SYNC.sent[id] === js) continue;
      try { await CLOUD.col.doc(id).set(docs[id]); SYNC.sent[id] = js; cloudStatus('☁️ Kaydedildi', 'ok'); }
      catch (e) {
        const c = e && e.code;
        cloudStatus(c === 'quota_exceeded' ? '⚠️ Bulut kotası doldu' : c === 'revoked' || c === 'not_granted' ? '💾 Sadece bu cihazda' : '⚠️ Kaydedilemedi, tekrar denenecek', 'warn');
        if (c === 'unavailable' || c === 'resource_exhausted' || !c) setTimeout(cloudSave, 8000);
        break;
      }
    }
  } finally {
    SYNC.writing = false;
    if (SYNC.again) { SYNC.again = false; cloudFlush(); }
  }
}
function cloudRefresh() {
  try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { }
  if (typeof App === 'undefined') return;
  updateHeader();
  if (App.view === 'today' || App.view === 'plan') VIEWS[App.view](App.arg);
}
async function cloudInit() {
  if (!CLOUD.inArtifact) return;
  // window.claude birkaç saniye içinde gelir; gelmezse yerel modda kal
  for (let i = 0; i < 30 && !(window.claude && window.claude.use); i++) await new Promise(r => setTimeout(r, 200));
  if (!(window.claude && window.claude.use)) { cloudStatus('💾 Sadece bu cihazda', 'warn'); return; }
  const use = n => window.claude.use(n).catch(() => null);
  // Ses, çeviri ve indirme özellikleri veritabanını beklemeden açılır
  use('sample').then(s => { CLOUD.sample = s; });
  use('tts').then(t => { CLOUD.tts = t; });
  use('downloads').then(d => { CLOUD.dl = d; });
  use('dictation').then(d => {
    if (!d) return;
    CLOUD.dict = d;
    d.onPartial(({ text }) => { const el = document.getElementById('spRes'); if (CLOUD.dictCb && el) el.innerHTML = '<span class="mute">🎙️ ' + esc(text) + '</span>'; });
    d.onFinal(({ text }) => { const c = CLOUD.dictCb; if (!c) return; c.text += ' ' + text; d.stop().catch(() => { }); });
    d.onState(({ state }) => {
      if (state !== 'idle') return;
      clearTimeout(CLOUD.dictTimer);
      const c = CLOUD.dictCb; if (!c) return;
      CLOUD.dictCb = null;
      const t = c.text.trim();
      if (t) c.onText([t]); else c.onErr('Ses algılanmadı, tekrar dene.');
    });
  });
  cloudStatus('☁️ Bağlanıyor...', '');
  const [db, user] = await Promise.all([use('db'), use('user')]);
  const uid = user ? await user.id().catch(() => null) : null;
  if (!db || !uid) { cloudStatus('💾 Sadece bu cihazda', 'warn'); return; }
  CLOUD.db = db; CLOUD.uid = uid;
  CLOUD.col = db.collection('data/users/' + uid);
  const timer = setTimeout(() => { if (!CLOUD.ready) cloudStatus('⚠️ Buluta ulaşılamıyor, bu cihaza kaydediliyor', 'warn'); }, 10000);
  CLOUD.col.onSnapshot(snap => {
    let ch = false;
    for (const d of snap.docs) {
      if (!d.exists) continue;
      const data = d.data();
      // sunucunun onayladığı hali hatırla: yalnızca fark varsa yazılır
      if (!d.metadata.fromCache && !d.metadata.hasPendingWrites) SYNC.sent[d.id] = canon(data);
      if (cloudMerge(d.id, data)) ch = true;
    }
    if (!snap.metadata.fromCache && !CLOUD.ready) {
      CLOUD.ready = true; clearTimeout(timer);
      cloudStatus('☁️ Eşitlendi', 'ok');
      cloudFlush();            // bu cihazdaki yeni ilerlemeyi buluta gönder
    } else if (ch) cloudSave();
    if (ch) cloudRefresh();
  }, err => {
    clearTimeout(timer);
    cloudStatus('💾 Sadece bu cihazda', 'warn');
  });
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') cloudFlush(); });
cloudInit();
