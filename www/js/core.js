'use strict';
/* ================= VERİ KAYITÇILARI ================= */
const WORDS = [];            // {id, en, tr, ex, tag}
const _seen = new Set();
// Kelime bloğu: her satır "kelime|türkçe anlam|örnek cümle"
function W(tag, block) {
  block.split('\n').forEach(line => {
    line = line.trim();
    if (!line || line.startsWith('#')) return;
    const [en, tr, ex] = line.split('|').map(s => (s || '').trim());
    if (!en || !tr) return;
    const key = en.toLowerCase();
    if (_seen.has(key)) return;   // tekrar eden kelimeyi atla
    _seen.add(key);
    WORDS.push({ id: WORDS.length, en, tr, ex: ex || '', tag });
  });
}
const TOPICS = {};           // gramer/strateji konuları
function T(id, obj) { TOPICS[id] = Object.assign({ id, s: [], q: [] }, obj); }

/* Çalışma ortamları: Android uygulaması (APK, kod içinde gömülü) · bilgisayarda yerel (baslat.bat) · claude.ai bağlantısı */
const NATIVE = !!(window.Capacitor && typeof Capacitor.isNativePlatform === 'function' && Capacitor.isNativePlatform());
// APK de https://localhost adresinden açılır; o yüzden önce NATIVE'e bakılır
const LOCAL = !NATIVE && (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname || ''));
const BUILD = '__BUILD__';            // GitHub Actions APK'yı derlerken tarih + commit ile değiştirir
const REPO = 'https://github.com/EmreKendirli/yds60';
const APK_URL = REPO + '/releases/latest/download/YDS60.apk';
const UPD = { cur: 0, latest: 0 };     // kurulu APK sürümü ve GitHub Releases'teki son sürüm (v1.<n>)
const _PL = {};
function plugin(n) { if (!NATIVE || !Capacitor.isPluginAvailable(n)) return null; try { return _PL[n] = _PL[n] || Capacitor.registerPlugin(n); } catch (e) { return null; } }
const CLOUD = { inArtifact: !LOCAL && !NATIVE, db: null, col: null, uid: null, sample: null, dict: null, dictCb: null, dictTimer: null, tts: null, dl: null, ready: false, status: '' };

const WORDS_PER_DAY = 20;
const TOTAL_DAYS = 120;
const WORD_DAYS = 98;        // yeni kelime verilen son gün

/* ================= KAYIT (localStorage) ================= */
const KEY = 'yds60_v1';
const DEFAULTS = () => ({
  settings: { start: isoToday(), exam: '2027-03-28', voice: '', rate: 0.9, provider: 'mymemory', deeplKey: '' },
  srs: {},      // id -> {ef, iv, reps, due, lapses}
  done: {},     // gün -> {görevAnahtarı: true}
  log: {},      // tarih -> {rev, ok, tests}
  tests: [],    // {date, day, score, total, kind}
  custom: [],   // kullanıcının eklediği kelimeler {en,tr,ex}
  learned: {},  // gün -> true (o günün kelimeleri tekrara eklendi)
  grades: {}    // konu -> {score, total, date, ts, words:[id]} (video sonrası not)
});
let ST;
function loadState(obj) {
  try { ST = Object.assign(DEFAULTS(), obj || JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { ST = DEFAULTS(); }
  ST.settings = Object.assign(DEFAULTS().settings, ST.settings);
  ST.grades = ST.grades || {};
  // kendi kelimelerin kalıcı kimliği olsun (iki cihazda çakışmasın)
  ST.custom = (ST.custom || []).map((c, i) => c.id ? c : Object.assign({ id: 'c' + i }, c));
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* depolama kapalı olabilir */ }
  if (typeof cloudSave === 'function') cloudSave();
  if (typeof notifChanged === 'function') notifChanged();   // bildirim zamanlamasını yenile
}
loadState();

/* ================= TARİH ================= */
function isoToday() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
function diffDays(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); }
function fmtDate(iso) { return new Date(iso + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'short' }); }
function realDay() { return Math.min(TOTAL_DAYS, Math.max(1, diffDays(ST.settings.start, isoToday()) + 1)); }
let viewDay = null;          // plan ekranından başka bir gün seçilirse
function curDay() { return viewDay || realDay(); }
function dateOfDay(d) { return addDays(ST.settings.start, d - 1); }

/* ================= KELİMELER ================= */
function wordsOfDay(d) { return d > WORD_DAYS ? [] : WORDS.slice((d - 1) * WORDS_PER_DAY, d * WORDS_PER_DAY); }
function wordsUpTo(d) { return WORDS.slice(0, Math.min(d, WORD_DAYS) * WORDS_PER_DAY); }
function getWord(id) {
  if (typeof id === 'string' && id[0] === 'c') { const c = ST.custom.find(x => x.id === id); return c ? Object.assign({ tag: 'benim' }, c, { id }) : null; }
  return WORDS[+id] || null;
}
function dayOfWord(id) { return typeof id === 'string' && id[0] === 'c' ? null : Math.floor(+id / WORDS_PER_DAY) + 1; }

/* ================= ARALIKLI TEKRAR (SM-2 tabanlı) =================
   Kart: {ef, iv (gün), reps, due (tarih), lapses, t (son değişiklik), at (ms: bu andan önce sorma)}
   Yanlış yapılan kelime RETRY_MIN dakika sonra tekrar sorulur, doğru bilinince aralık günlerle büyür. */
const RETRY_MIN = 10;
function srsAdd(id) {
  if (!ST.srs[id]) ST.srs[id] = { ef: 2.5, iv: 0, reps: 0, due: isoToday(), lapses: 0, t: Date.now() };
}
// q: 0=Bilemedim 1=Zor 2=İyi 3=Kolay
function srsRate(id, q) {
  srsAdd(id);
  const c = ST.srs[id];
  delete c.at;
  if (q === 0) {
    c.reps = 0; c.iv = 0; c.lapses++; c.ef = Math.max(1.3, c.ef - 0.2); c.due = isoToday();
    c.at = Date.now() + RETRY_MIN * 60e3;   // belli süre sonra tekrar sor
  } else {
    if (c.reps === 0) c.iv = q === 3 ? 3 : 1;
    else if (c.reps === 1) c.iv = q === 1 ? 2 : q === 2 ? 4 : 6;
    else c.iv = Math.max(c.iv + 1, Math.round(c.iv * (q === 1 ? 1.2 : q === 2 ? c.ef : c.ef * 1.3)));
    c.ef = Math.max(1.3, c.ef + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
    c.reps++;
    c.due = addDays(isoToday(), c.iv);
  }
  c.t = Date.now();
  logToday('rev', 1); if (q > 0) logToday('ok', 1);
  save();
}
function srsDue() {
  const t = isoToday(), now = Date.now();
  return Object.keys(ST.srs).filter(id => { const c = ST.srs[id]; return c.due <= t && !(c.at > now) && getWord(id); });
}
// yanlış yapılıp bekleme süresi dolmamış kartlar (en yakın zamanlı olan önce)
function srsWaiting() {
  const now = Date.now();
  return Object.keys(ST.srs).filter(id => ST.srs[id].at > now && getWord(id)).sort((a, b) => ST.srs[a].at - ST.srs[b].at);
}
function srsStats() {
  const ids = Object.keys(ST.srs);
  return {
    total: ids.length,
    mastered: ids.filter(id => ST.srs[id].iv >= 21).length,
    learning: ids.filter(id => ST.srs[id].iv < 21).length,
    due: srsDue().length
  };
}
function logToday(k, n) {
  const t = isoToday();
  ST.log[t] = ST.log[t] || {};
  ST.log[t][k] = (ST.log[t][k] || 0) + n;
}
function streak() {
  let s = 0, d = isoToday();
  if (!ST.log[d]) d = addDays(d, -1);
  while (ST.log[d]) { s++; d = addDays(d, -1); }
  return s;
}

/* ================= SES: OKUMA + TANIMA ================= */
let VOICES = [];
function loadVoices() { VOICES = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang)); }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text, rate) {
  rate = rate || ST.settings.rate;
  const tts = plugin('TextToSpeech');   // Android uygulaması: telefonun kendi metin okuma motoru
  if (tts) {
    tts.speak({ text, lang: 'en-US', rate, pitch: 1.0, volume: 1.0, category: 'ambient', queueStrategy: 0 })
      .catch(() => toast('Seslendirme çalışmadı: telefonda Ayarlar > Metin okuma çıkışı bölümünü kontrol et'));
    return;
  }
  const native = window.speechSynthesis && (VOICES.length || !CLOUD.tts);
  if (!native) {
    if (CLOUD.tts) { CLOUD.tts.speak(text, { language: 'en', rate: Math.min(1.5, Math.max(0.7, rate)) }).catch(() => { }); return; }
    toast('Bu cihaz sesli okumayı desteklemiyor'); return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = VOICES.find(v => v.name === ST.settings.voice) || VOICES.find(v => v.lang === 'en-US') || VOICES[0];
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
  u.rate = rate;
  speechSynthesis.speak(u);
}
function listen(onText, onErr) {
  const SR = plugin('SpeechRecognition');   // Android uygulaması: Google konuşma tanıma
  if (SR) {
    (async () => {
      try {
        const av = await SR.available();
        if (!av || !av.available) return onErr('Bu telefonda konuşma tanıma servisi bulunamadı. Google uygulamasını güncellemeyi dene.');
        let p = await SR.checkPermissions();
        if (p.speechRecognition !== 'granted') p = await SR.requestPermissions();
        if (p.speechRecognition !== 'granted') return onErr('Mikrofon izni verilmedi. Telefon Ayarları > Uygulamalar > YDS60 > İzinler bölümünden açabilirsin.');
        const r = await SR.start({ language: 'en-US', maxResults: 5, prompt: 'Şimdi İngilizce söyle', popup: true, partialResults: false });
        const m = (r && r.matches) || [];
        if (m.length) onText(m); else onErr('Ses algılanmadı, tekrar dene.');
      } catch (e) { onErr('Ses algılanmadı, tekrar dene.'); }
    })();
    return { stop: () => SR.stop() };
  }
  if (CLOUD.dict) {   // claude.ai bağlantısı: platformun dikte özelliği (tıklamayla hemen başlamalı)
    if (CLOUD.dictCb) { CLOUD.dict.stop().catch(() => { }); return null; }
    CLOUD.dictCb = { onText, onErr, text: '' };
    CLOUD.dict.start().catch(e => {
      const c = CLOUD.dictCb; CLOUD.dictCb = null; clearTimeout(CLOUD.dictTimer);
      if (c) c.onErr(e && e.code === 'not_granted' ? 'Mikrofon izni verilmedi.' : 'Mikrofon başlatılamadı, tekrar dene.');
    });
    clearTimeout(CLOUD.dictTimer);
    CLOUD.dictTimer = setTimeout(() => CLOUD.dict.stop().catch(() => { }), 9000);
    return { stop: () => CLOUD.dict.stop() };
  }
  if (CLOUD.inArtifact) { onErr('Bu tarayıcıda mikrofon kullanılamıyor (Android\'de Chrome ya da bilgisayarda Chrome/Edge ile aç). Dinleyip sesli tekrar etmeye devam edebilirsin.'); return null; }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { onErr('Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome veya Edge kullan.'); return null; }
  const r = new R();
  r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
  r.onresult = e => onText([...e.results[0]].map(a => a.transcript));
  r.onerror = e => onErr(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi.' : e.error === 'no-speech' ? 'Ses algılanmadı, tekrar dene.' : 'Hata: ' + e.error);
  r.start();
  return r;
}
function norm(s) { return s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const c = [i];
    for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[n];
}
function similarity(a, b) { a = norm(a); b = norm(b); const L = Math.max(a.length, b.length) || 1; return Math.round(100 * (1 - lev(a, b) / L)); }

/* ================= ÇEVİRİ ================= */
async function askClaude(prompt) {
  if (!CLOUD.sample) throw new Error('Claude şu an kullanılamıyor; birkaç saniye sonra tekrar dene.');
  try { const r = await CLOUD.sample(prompt, { modelTier: 'quick' }); return (r.text || '').trim(); }
  catch (e) {
    throw new Error(e && e.code === 'not_granted' ? 'Claude erişimine izin verilmedi.' : e && e.code === 'rate_limited' ? 'Çok fazla istek; biraz bekleyip tekrar dene.' : 'Claude yanıt vermedi, tekrar dene.');
  }
}
async function translate(text, from, to) {
  if (CLOUD.inArtifact) {   // bağlantıda dış servislere erişim yok: çeviriyi Claude yapar
    const L = { en: 'English', tr: 'Turkish' };
    return askClaude(`Translate the following ${L[from]} text into natural ${L[to]}. Reply with the translation only, no quotes or notes.\n\n${text}`);
  }
  if (ST.settings.provider === 'deepl') {
    const key = (ST.settings.deeplKey || '').trim();
    if (!key) throw new Error('Ayarlar ekranından DeepL API anahtarını gir.');
    if (NATIVE) {   // APK'da istek telefondan doğrudan gider (CapacitorHttp), aracı sunucu gerekmez
      const host = key.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
      const r = await fetch(`https://${host}/v2/translate`, {
        method: 'POST', headers: { 'Authorization': 'DeepL-Auth-Key ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: [text], source_lang: from.toUpperCase(), target_lang: to === 'en' ? 'EN-US' : to.toUpperCase() })
      });
      if (!r.ok) throw new Error(r.status === 403 ? 'DeepL anahtarı geçersiz.' : r.status === 456 ? 'DeepL aylık kotası doldu.' : 'DeepL hatası ' + r.status);
      const j = await r.json();
      return j.translations[0].text;
    }
    if (!LOCAL || location.protocol === 'file:') throw new Error('DeepL yalnızca Android uygulamasında ya da bilgisayarda baslat.bat ile çalışır. Ayarlar\'dan MyMemory\'yi seçebilirsin.');
    const r = await fetch('/api/deepl', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, text, source: from, target: to }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('DeepL hatası ' + r.status));
    return j.text;
  }
  const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text.slice(0, 500)) + '&langpair=' + from + '|' + to;
  const r = await fetch(url);
  const j = await r.json();
  if (j.responseStatus !== 200 && j.responseStatus !== '200') throw new Error(j.responseDetails || 'Çeviri servisi yanıt vermedi');
  return j.responseData.translatedText;
}

/* ================= YARDIMCILAR ================= */
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function jsq(s) { return esc(JSON.stringify(String(s))); } // onclick içine güvenli metin
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sample(a, n) { return shuffle(a).slice(0, n); }
function yt(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }
let _tt;
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(_tt); _tt = setTimeout(() => t.classList.remove('show'), 2200); }
function $(sel) { return document.querySelector(sel); }
function speakBtn(text, label) { return `<button class="btn sm" onclick="say(${jsq(text)})" title="Dinle">🔊${label ? ' ' + label : ''}</button>`; }
