'use strict';
/* ================= İKONLAR ================= */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  repeat: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
  head: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 19a2 2 0 0 1-2 2h-1v-7h3zM3 19a2 2 0 0 0 2 2h1v-7H3z"/>',
  check: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>',
  tick: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  fire: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  vol: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
  next: '<path d="m9 6 6 6-6 6"/>', prev: '<path d="m15 6-6 6 6 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  set: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.5-1.5 8 5-3 5 3-1.5-8"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  film: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/>'
};
function ic(n, cls) { return `<svg class="i ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`; }

/* ================= YÖNLENDİRME ================= */
const NAV = [
  ['today', 'Bugün', 'home'], ['learn', 'Kelime Çalış', 'book'], ['review', 'Tekrar', 'repeat'], ['build', 'Cümle Kur', 'pencil'], '-',
  ['test', 'Mini Test', 'check'], ['grades', 'Video Notlarım', 'award'], ['speak', 'Dinleme', 'head'], ['translate', 'Çeviri', 'globe'], '-',
  ['words', 'Kelime Listem', 'list'], ['plan', '120 Günlük Plan', 'cal'], ['resources', 'Kaynaklar', 'film'], ['settings', 'Ayarlar', 'set']
];
const TABS = [['today', 'Bugün', 'home'], ['learn', 'Kelime', 'book'], ['review', 'Tekrar', 'repeat'], ['build', 'Cümle', 'pencil'], ['more', 'Menü', 'grid']];
const App = {
  view: 'today', arg: null, key: null, tick: null,
  go(v, arg) {
    this.view = v; this.arg = arg; this.key = null;
    clearInterval(this.tick); this.tick = null;
    stopSpeech();
    (VIEWS[v] || VIEWS.today)(arg);
    renderNav(); updateHeader();
    window.scrollTo(0, 0);
  }
};
const VIEWS = {};
function render(h) { $('#view').innerHTML = h; }
function stopSpeech() { const t = plugin('TextToSpeech'); if (t) t.stop().catch(() => { }); else if (window.speechSynthesis) speechSynthesis.cancel(); }
function renderNav() {
  const v = App.view, tabOn = TABS.some(t => t[0] === v) ? v : (v === 'topic' || v === 'video' ? 'today' : 'more');
  const due = srsDue().length;
  $('#nav').innerHTML = NAV.map(n => n === '-' ? '<div class="sep"></div>' :
    `<button class="${n[0] === v || (n[0] === 'today' && (v === 'topic' || v === 'video')) ? 'on' : ''}" onclick="navGo('${n[0]}')">${ic(n[2])}${n[1]}${n[0] === 'review' && due ? `<span class="spacer"></span><span class="chip warn">${due}</span>` : ''}</button>`).join('');
  $('#tabbar').innerHTML = TABS.map(t => `<button class="${t[0] === tabOn ? 'on' : ''}" onclick="navGo('${t[0]}')">${ic(t[2])}${t[1]}${t[0] === 'review' && due ? `<span class="dot">${due > 99 ? '99+' : due}</span>` : ''}</button>`).join('');
}
function navGo(v) { if (v === 'today') viewDay = null; App.go(v); }
function updateHeader() {
  const d = curDay();
  $('#dayBadge').innerHTML = `${ic('cal')} Gün ${d}${viewDay && viewDay !== realDay() ? ' (göz atılıyor)' : ''}`;
  $('#streakBadge').innerHTML = `${ic('fire')} ${streak()}`;
  $('#streakBadge').title = streak() + ' gündür aralıksız çalışıyorsun';
}
function markDone(d, key, val = true) { ST.done[d] = ST.done[d] || {}; ST.done[d][key] = val; save(); }
function isDone(d, key) { return !!(ST.done[d] && ST.done[d][key]); }
document.addEventListener('keydown', e => { if (App.key && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) App.key(e); });
function linkBtn(label, url) { return `<a class="btn sm yt" href="${esc(url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(label)}</a>`; }
function sayBtn(text, cls) { return `<button class="icon-btn ${cls || ''}" onclick="event.stopPropagation();say(${jsq(text)})" aria-label="Dinle">${ic('vol')}</button>`; }
function mins(ms) { const m = Math.max(1, Math.ceil(ms / 60e3)); return m + ' dk'; }
function exHTML(w) {   // örnek cümlede kelimeyi kalın göster
  if (!w.ex) return '';
  const e = esc(w.ex);
  if (w.en.includes('...')) return e;
  return e.replace(new RegExp('\\b(' + reEsc(esc(w.en)) + '(?:s|es|d|ed|ing)?)\\b', 'i'), '<b>$1</b>');
}

/* ================= SORU YARDIMCILARI (kelime öğren, tekrar, video) ================= */
function qWord(w, type, pool) {
  const cz = clozeOf(w);
  if (type === 'cloze' && !cz) type = 'en2tr';
  const field = (type === 'tr2en' || type === 'cloze') ? 'en' : 'tr';
  const opts = shuffle([w[field], ...distractors(w, pool, field)]);
  const P = {
    en2tr: `<div class="qh">Bu kelimenin anlamı ne?</div><div class="row" style="justify-content:center;margin-top:6px"><div class="q">${esc(w.en)}</div>${sayBtn(w.en)}</div>`,
    tr2en: `<div class="qh">İngilizcesi hangisi?</div><div class="q">${esc(w.tr)}</div>`,
    listen: `<div class="qh">Dinle ve anlamını seç</div><button class="btn pri" style="margin-top:8px" onclick="say(${jsq(w.en)})">${ic('vol')} Tekrar dinle</button>`,
    cloze: `<div class="qh">Boşluğa hangisi gelir?</div><div class="q" style="font-size:19px">${esc(cz || '')}</div>`
  };
  return { id: w.id, w, type, html: P[type], opts, ans: opts.indexOf(w[field]), say: type === 'listen' || type === 'en2tr' ? w.en : null };
}
function optsHTML(q, picked, fn) {
  return `<div class="opts">${q.opts.map((o, i) => {
    let c = '';
    if (picked != null) { if (i === q.ans) c = 'right'; else if (i === picked) c = 'wrong'; }
    return `<button class="opt ${c}" ${picked != null ? 'aria-disabled="true"' : `onclick="${fn}(${i})"`}><span class="k">${'ABCD'[i]}</span>${esc(o)}</button>`;
  }).join('')}</div>`;
}
function wordFeedback(w, right, retry) {
  return right
    ? `<div class="feedback ok">${ic('tick')} Doğru! <div class="sub">${esc(w.en)} = ${esc(w.tr)}</div></div>`
    : `<div class="feedback bad">${ic('x')} Doğrusu: ${esc(w.en)} = ${esc(w.tr)}
       ${w.ex ? `<div class="sub">${exHTML(w)}</div>` : ''}${retry ? `<div class="sub small">⏰ Bu kelimeyi ${retry} sonra tekrar soracağım.</div>` : ''}</div>`;
}
function pickKeys(q, picked, pick, next) {   // klavye: 1-4 / A-D seç, Enter devam
  return e => {
    const k = e.key.toLowerCase();
    if (picked() == null) { const i = '1234'.includes(k) ? +k - 1 : 'abcd'.indexOf(k); if (i >= 0 && i < q.opts.length) pick(i); }
    else if (e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); next(); }
  };
}
function sessHead(pct, label, back) {
  return `<div class="sess"><button class="x" onclick="${back || "App.go('today')"}" aria-label="Kapat">${ic('x')}</button><div class="progress"><i style="width:${Math.round(pct)}%"></i></div><span class="small mute" style="font-weight:800">${label}</span></div>`;
}

/* ================= GÜNÜN GÖREVLERİ ================= */
function dayTitle(d) {
  const k = PLAN[d - 1];
  if (k === 'R') return 'Haftalık tekrar';
  if (k === 'D') return 'Deneme günü';
  return TOPICS[k] ? TOPICS[k].title : '';
}
function weekTopics(d) { return [...new Set(PLAN.slice(Math.max(0, d - 7), d - 1).filter(k => TOPICS[k]))]; }
function gradeCls(s) { return s >= 70 ? 'good' : s >= 50 ? 'mid' : 'low'; }
function tasksOf(d) {
  const k = PLAN[d - 1], tp = TOPICS[k], phIdx = PHASES.indexOf(phaseOf(d)) + 1;
  const words = wordsOfDay(d), T = [];
  const due = srsDue().length, wait = srsWaiting();
  if (words.length) {
    const left = words.filter(w => !ST.srs[w.id]).length;
    T.push({ key: 'words', ic: 'book', c: 'c1', title: 'Kelime çalış', desc: left ? `${left} yeni kelime · tek tek öğren, ardından kısa soru` : `${words.length} kelimenin hepsi öğrenildi`, go: `App.go('learn',${d})` });
  }
  T.push({ key: 'review', ic: 'repeat', c: 'c2', title: 'Tekrar', desc: due ? `${due} kelime seni bekliyor` : wait.length ? `${wait.length} yanlış kelime ${mins(ST.srs[wait[0]].at - Date.now())} sonra sorulacak` : 'Şu an bekleyen tekrar yok', go: `App.go('review')` });
  if (tp) {
    const g = ST.grades[tp.id];
    T.push({ key: 'grammar', ic: 'bulb', c: 'c4', title: tp.title, desc: 'Kısa konu anlatımını oku (5 dk)', go: `App.go('topic','${tp.id}')` });
    T.push({ key: 'video', ic: 'play', c: 'c5', title: 'Videoyu izle, notunu al', desc: g ? `Notun: ${g.score}/100 · tekrar çözebilirsin` : 'İzledikten sonra kısa test; sana not verip çalışman gereken kelimeleri söyleyeceğim', go: `App.go('video','${tp.id}')` });
    T.push({ key: 'build', ic: 'pencil', c: 'c3', title: 'Cümle kur, Türkçeye çevir', desc: '5 cümle: karışık kelimeleri diz, sonra anlamını kur', go: `App.go('build','${tp.id}')` });
  }
  if (k === 'R') {
    const wt = weekTopics(d).map(id => TOPICS[id].title).join(', ');
    T.push({ key: 'weekly', ic: 'check', c: 'c6', title: 'Haftalık tekrar testi', desc: 'Bu haftanın kelimeleri + ' + esc(wt), go: `App.go('test',{kind:'week',day:${d}})` });
  }
  if (k === 'D') {
    T.push({ key: 'exam', ic: 'award', c: 'c6', title: 'Deneme sınavı', desc: d >= 99 ? 'Tam deneme: 80 soru, 180 dakika. Sonra her yanlışın sebebini yaz.' : 'Yarım deneme: 40 soru, 90 dakika. Yanlışlarını incele.', links: [['ÖSYM çıkmış sorular', 'https://www.google.com/search?q=' + encodeURIComponent('ÖSYM YDS çıkmış sorular ve cevap anahtarı')], ['Deneme çözüm videoları', yt('YDS deneme çözümü')]] });
    T.push({ key: 'mock', ic: 'check', c: 'c8', title: 'Mini deneme (40 soru)', desc: 'Şimdiye kadarki tüm kelime ve konulardan', go: `App.go('test',{kind:'mock',day:${d}})` });
  } else if (k !== 'R') {
    T.push({ key: 'test', ic: 'check', c: 'c6', title: 'Mini test', desc: 'Bugünün kelimeleri + eski kelimeler + konu soruları', go: `App.go('test',{kind:'day',day:${d}})` });
  }
  const rt = ROUTINES[k === 'D' && d >= 99 ? 4 : phIdx];
  T.push({ key: 'listen', ic: 'head', c: 'c7', title: rt.title, desc: rt.text, links: rt.links.map(([t, q]) => [t, yt(q)]) });
  return T;
}

/* ================= BUGÜN ================= */
function shiftDay(n) { viewDay = Math.min(TOTAL_DAYS, Math.max(1, curDay() + n)); if (viewDay === realDay()) viewDay = null; App.go('today'); }
function ringSVG(p) {
  const r = 34, c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8"/><circle cx="40" cy="40" r="${r}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg>`;
}
function waitBoxHTML() {
  const wait = srsWaiting(), dueWrong = srsDue().filter(id => ST.srs[id].lapses > 0 && ST.srs[id].reps === 0);
  if (dueWrong.length) return `<div class="timer" id="waitBox">${ic('clock')}<div style="flex:1"><b>${dueWrong.length} yanlış kelimenin zamanı geldi.</b><div class="small">Şimdi tekrar sorayım, aklında kalsın.</div></div><button class="btn sm pri" onclick="App.go('review')">Sor</button></div>`;
  if (wait.length) return `<div class="timer" id="waitBox">${ic('clock')}<div style="flex:1"><b>${wait.length} yanlış kelime ${mins(ST.srs[wait[0]].at - Date.now())} sonra tekrar sorulacak.</b><div class="small">Bu arada diğer görevlere devam et.</div></div></div>`;
  return '<div id="waitBox"></div>';
}
VIEWS.today = () => {
  const d = curDay(), ph = phaseOf(d), st = srsStats(), tasks = tasksOf(d);
  const doneN = tasks.filter(t => isDone(d, t.key)).length;
  const examLeft = diffDays(isoToday(), ST.settings.exam);
  const last = ST.tests[ST.tests.length - 1];
  const next = tasks.find(t => !isDone(d, t.key) && t.go);
  let h = '';
  if (NATIVE && UPD.latest > UPD.cur) h += `<div class="note warn">📲 <b>Yeni sürüm hazır (v1.${UPD.latest}).</b> <a class="btn sm pri" href="${APK_URL}" target="_blank" rel="noopener">Güncelle</a><div class="small">İnen dosyayı aç ve "Güncelle"ye bas; ilerlemen silinmez.</div></div>`;
  h += `<div class="hero"><div class="ring">${ringSVG(tasks.length ? doneN / tasks.length : 0)}<b>${doneN}/${tasks.length}<small>görev</small></b></div>
    <div style="flex:1"><div class="k">Gün ${d} / ${TOTAL_DAYS} · ${ph.name}</div><h1>${esc(dayTitle(d))}</h1>
    <div class="row"><span class="chip">${ic('clock')} ${examLeft >= 0 ? examLeft + ' gün kaldı' : 'sınav geçti'}</span><span class="chip">${fmtDate(dateOfDay(d))}</span></div></div></div>
  <div class="nav-day"><button class="btn sm" onclick="shiftDay(-1)" ${d <= 1 ? 'disabled' : ''} aria-label="Önceki gün">${ic('prev')}</button>
    ${viewDay ? `<button class="btn sm pri" onclick="viewDay=null;App.go('today')">Bugüne dön</button>` : ''}
    <button class="btn sm" onclick="shiftDay(1)" ${d >= TOTAL_DAYS ? 'disabled' : ''} aria-label="Sonraki gün">${ic('next')}</button><span class="spacer"></span></div>
  ${waitBoxHTML()}
  ${next ? `<button class="btn pri big" style="margin-bottom:14px" onclick="${next.go}">Sıradaki: ${esc(next.title)} ${ic('next')}</button>` : `<div class="note ok">🎉 Bugünün bütün görevlerini bitirdin. Harika gidiyorsun!</div>`}
  ${tasks.map(t => `<div class="task ${isDone(d, t.key) ? 'done' : ''}" ${t.go ? `onclick="${t.go}"` : ''}>
      <div class="ic ${t.c}">${ic(t.ic)}</div>
      <div class="body"><div class="ttl">${esc(t.title)}</div>${t.desc ? `<div class="desc">${t.desc}</div>` : ''}
        ${t.links ? `<div class="links">${t.links.map(([a, u]) => linkBtn(a, u)).join('')}</div>` : ''}</div>
      <button class="chk" onclick="event.stopPropagation();markDone(${d},'${t.key}',${!isDone(d, t.key)});App.go('today')" aria-label="Tamamlandı işaretle">${ic('tick')}</button></div>`).join('')}
  <div class="grid g3" style="margin-top:14px">
    <div class="stat"><b>${st.total}</b><span>öğrenilen kelime</span></div>
    <div class="stat"><b>${st.mastered}</b><span>kalıcı kelime</span></div>
    <div class="stat"><b>${last ? Math.round(100 * last.score / last.total) + '%' : '—'}</b><span>son test</span></div></div>
  <p class="small mute" style="margin-top:14px">🎯 ${ph.goal} Günlük hedef ~3 saat. Bir günü kaçırırsan Plan ekranından o güne dönüp telafi et.</p>`;
  render(h);
  App.tick = setInterval(() => { const b = $('#waitBox'); if (b && App.view === 'today') b.outerHTML = waitBoxHTML(); renderNav(); }, 30e3);
};

/* ================= KONU ANLATIMI ================= */
VIEWS.topic = id => {
  const t = TOPICS[id]; if (!t) return App.go('today');
  const d = curDay(), g = ST.grades[id];
  render(`<button class="btn sm ghost" onclick="App.go('today')">${ic('prev')} Bugün</button>
  <div class="card" style="margin-top:8px"><div class="row" style="margin-bottom:4px"><span class="chip pri">${ic('bulb')} Konu</span>${g ? `<span class="gb ${gradeCls(g.score)}">Video notu ${g.score}</span>` : ''}</div>
    <h1>${esc(t.title)}</h1><div class="explain">${t.html}</div></div>
  <div class="card"><h2>Örnek cümleler</h2><p class="small mute">Dinle, anlamını oku. İstersen sesli tekrar et.</p>
    ${t.s.map(([en, tr]) => `<div class="wi"><div class="t"><b>${esc(en)}</b><div class="small mute">${esc(tr)}</div></div>${sayBtn(en)}</div>`).join('<div style="height:8px"></div>')}</div>
  <button class="btn pri big" onclick="markDone(${d},'grammar');App.go('video','${id}')">${ic('play')} Şimdi videoyu izle</button>
  <div class="row" style="margin-top:10px"><button class="btn" onclick="markDone(${d},'grammar');App.go('build','${id}')">${ic('pencil')} Cümle kur</button>
    <button class="btn" onclick="App.go('test',{kind:'topic',topic:'${id}'})">${ic('check')} Konu testi</button></div>`);
};

/* ================= VİDEO + NOT ================= */
let _enIdx = null;
function enIndex() {
  if (_enIdx) return _enIdx;
  _enIdx = new Map(); WORDS.forEach(w => { if (!w.en.includes(' ')) _enIdx.set(w.en.toLowerCase(), w); });
  return _enIdx;
}
function findWord(tok) {
  const m = enIndex(); tok = tok.toLowerCase().replace(/[^a-z']/g, '').replace(/'s$/, '');
  if (tok.length < 3) return null;
  const tries = [tok, tok.replace(/ies$/, 'y'), tok.replace(/es$/, ''), tok.replace(/s$/, ''), tok.replace(/ed$/, ''), tok.replace(/d$/, ''), tok.replace(/ing$/, ''), tok.replace(/ing$/, 'e')];
  for (const t of tries) if (m.has(t)) return m.get(t);
  return null;
}
function topicWords(t) {   // konunun cümlelerindeki, henüz oturmamış kelimeler
  const seen = new Set(), out = [];
  const text = t.s.map(x => x[0]).concat(t.q.map(x => x[0] + ' ' + x[1].join(' '))).join(' ');
  for (const tok of text.split(/\s+/)) {
    const w = findWord(tok);
    if (!w || seen.has(w.id) || w.id < 40) continue;   // en temel 40 kelimeyi (be, have, do...) atla
    seen.add(w.id);
    const c = ST.srs[w.id];
    if (!c || c.lapses > 0 || c.iv < 7) out.push(w);
  }
  return out.sort((a, b) => (ST.srs[a.id] ? 1 : 0) - (ST.srs[b.id] ? 1 : 0));
}
VIEWS.video = id => {
  const t = TOPICS[id] || TOPICS[PLAN[curDay() - 1]];
  if (!t) return App.go('today');
  App.V = { t, stage: 'watch' };
  videoRender();
};
function videoStart() {
  const V = App.V, t = V.t, pool = wordsUpTo(Math.max(curDay(), 3));
  const gq = shuffle(t.q).slice(0, 3).map(q => Object.assign(gramQ(q, t.title), { kind: 'gram' }));
  const tw = topicWords(t), vocab = (tw.length >= 3 ? tw : tw.concat(sample(wordsOfDay(curDay()), 3))).slice(0, 3);
  const wq = vocab.map(w => Object.assign(qWord(w, clozeOf(w) ? 'cloze' : 'en2tr', pool), { kind: 'word' }));
  Object.assign(V, { stage: 'quiz', qs: shuffle(gq.concat(wq)), i: 0, picked: null, ok: 0, missW: [], missG: [] });
  videoRender();
}
function videoPick(i) {
  const V = App.V, q = V.qs[V.i]; V.picked = i;
  if (i === q.ans) V.ok++;
  else if (q.kind === 'word') { V.missW.push(q.w); srsRate(q.w.id, 0); }
  else V.missG.push(q);
  videoRender();
}
function videoNext() { const V = App.V; V.i++; V.picked = null; if (V.i >= V.qs.length) videoFinish(); else videoRender(); }
function videoFinish() {
  const V = App.V, t = V.t, score = Math.round(100 * V.ok / V.qs.length);
  const study = [...new Map(V.missW.concat(topicWords(t)).map(w => [w.id, w])).values()].slice(0, 8);
  ST.grades[t.id] = { score, total: V.qs.length, date: isoToday(), ts: Date.now(), words: study.map(w => w.id) };
  markDone(curDay(), 'video');
  V.stage = 'result'; V.score = score; V.study = study;
  videoRender();
}
function addStudy() {
  App.V.study.forEach(w => { srsAdd(w.id); const c = ST.srs[w.id]; c.due = isoToday(); delete c.at; c.t = Date.now(); });
  save(); toast(App.V.study.length + ' kelime tekrar listene eklendi ✓'); renderNav();
}
function videoRender() {
  const V = App.V, t = V.t;
  App.key = null;
  if (V.stage === 'watch') {
    render(`<button class="btn sm ghost" onclick="App.go('today')">${ic('prev')} Bugün</button>
    <div class="card" style="margin-top:8px"><span class="chip pri">${ic('play')} Video</span><h1 style="margin-top:8px">${esc(t.title)}</h1>
      <p class="mute">Aşağıdakilerden birini aç ve izle (15-30 dk). İzlerken önemli kalıpları not al. Bitince buraya dön: kısa bir test çözeceksin, sana <b>not verip çalışman gereken kelimeleri</b> söyleyeceğim.</p>
      <div class="grid" style="gap:8px">
        <a class="btn yt" href="${esc(yt(t.yt))}" target="_blank" rel="noopener">Türkçe konu anlatımı</a>
        <a class="btn yt" href="${esc(yt('Hocalara Geldik ' + t.yten))}" target="_blank" rel="noopener">Hocalara Geldik</a>
        <a class="btn yt" href="${esc(yt(t.yten))}" target="_blank" rel="noopener">İngilizce anlatım</a>
        <a class="btn yt" href="${esc(yt('YDS ' + t.yten + ' soru çözümü'))}" target="_blank" rel="noopener">YDS soru çözümü</a></div></div>
    <button class="btn pri big" onclick="videoStart()">${ic('tick')} İzledim, notumu ver</button>
    <p class="small mute" style="text-align:center">Konu anlatımını okumadıysan önce <a href="#" onclick="App.go('topic','${t.id}');return false">buradan oku</a>.</p>`);
    return;
  }
  if (V.stage === 'quiz') {
    const q = V.qs[V.i];
    render(`${sessHead(100 * V.i / V.qs.length, `${V.i + 1}/${V.qs.length}`)}
      <div class="card"><div class="small mute" style="font-weight:800">Video kontrolü · ${esc(t.title)}</div>${q.kind === 'gram' ? `<div class="q" style="font-size:19px;margin-top:6px">${esc(q.raw)}</div>` : q.html}
      ${optsHTML(q, V.picked, 'videoPick')}
      ${V.picked != null ? (q.kind === 'word' ? wordFeedback(q.w, V.picked === q.ans) : `<div class="feedback ${V.picked === q.ans ? 'ok' : 'bad'}">${V.picked === q.ans ? 'Doğru!' : 'Yanlış.'}<div class="sub">${esc(q.explain)}</div></div>`)
        + `<button class="btn pri big" onclick="videoNext()">Devam ${ic('next')}</button>` : ''}</div>`);
    if (q.say && V.picked == null && q.type === 'listen') say(q.say);
    App.key = pickKeys(q, () => V.picked, videoPick, videoNext);
    return;
  }
  const s = V.score, cls = gradeCls(s);
  const label = s >= 85 ? 'Pekiyi' : s >= 70 ? 'İyi' : s >= 50 ? 'Orta' : 'Tekrar izle';
  const msg = s >= 85 ? 'Konuyu anlamışsın. Aşağıdaki kelimeleri de tekrar listene ekle; yarın soracağım.'
    : s >= 70 ? 'İyi gidiyor. Yanlış yaptığın yerin açıklamasını oku ve bu kelimelere çalış.'
      : s >= 50 ? 'Temel fikir oturmuş ama eksikler var. Konu anlatımındaki örnek cümleleri bir kez daha oku, sonra bu kelimelere çalış.'
        : 'Bu konu henüz oturmamış. Videoyu bir kez daha izle (Türkçe anlatımlı olanı dene), sonra testi tekrar çöz.';
  render(`<div class="card result"><div class="score ${cls}">${s}<small>${label}</small></div>
      <h2>Video notun: ${s}/100</h2><p class="mute">${msg}</p></div>
    ${V.missG.length ? `<div class="card"><h2>${ic('bulb')} Karıştırdığın yerler</h2>${V.missG.map(q => `<div class="note bad small"><b>${esc(q.raw)}</b><br>Doğrusu: ${esc(q.opts[q.ans])} · ${esc(q.explain)}</div>`).join('')}</div>` : ''}
    ${V.study.length ? `<div class="card"><h2>${ic('book')} Bu kelimelere çalış</h2><div class="wl">${V.study.map(w => `<div class="wi"><div class="t"><b>${esc(w.en)}</b> · ${esc(w.tr)}<div class="small mute">${exHTML(w)}</div></div>${sayBtn(w.en)}</div>`).join('')}</div>
      <button class="btn pri big" style="margin-top:12px" onclick="addStudy()">Hepsini tekrar listeme ekle</button></div>` : ''}
    <div class="row">${s < 70 ? `<button class="btn" onclick="App.V.stage='watch';videoRender()">${ic('play')} Videoyu tekrar izle</button>` : ''}
      <button class="btn" onclick="videoStart()">${ic('repeat')} Testi tekrar çöz</button><button class="btn" onclick="App.go('today')">${ic('home')} Bugün</button></div>`);
}
VIEWS.grades = () => {
  const list = Object.entries(ST.grades).sort((a, b) => b[1].ts - a[1].ts);
  render(`<h1>Video notlarım</h1><p class="mute">Her konu videosundan sonra aldığın notlar ve çalışman gereken kelimeler.</p>
    ${list.length ? list.map(([id, g]) => { const t = TOPICS[id]; if (!t) return ''; const ws = (g.words || []).map(getWord).filter(Boolean);
      return `<div class="card"><div class="between"><div><b>${esc(t.title)}</b><div class="small mute">${fmtDate(g.date)}</div></div><span class="gb ${gradeCls(g.score)}" style="font-size:15px">${g.score}</span></div>
        ${ws.length ? `<div class="small" style="margin-top:8px">Çalış: ${ws.map(w => `<b>${esc(w.en)}</b> (${esc(w.tr)})`).join(', ')}</div>` : ''}
        <div class="row" style="margin-top:10px"><button class="btn sm" onclick="App.go('video','${id}')">${ic('repeat')} Tekrar çöz</button><button class="btn sm" onclick="App.go('topic','${id}')">${ic('bulb')} Konuyu oku</button></div></div>`; }).join('')
      : `<div class="card">Henüz not yok. Bugün ekranındaki <b>Videoyu izle, notunu al</b> görevinden başla.</div>`}`);
};

/* ================= KELİME ÇALIŞ (tek tek) =================
   4'erli gruplar: önce kelimeyi gör ve dinle, sonra şıklı soru. Yanlışsa 3 kart sonra yeniden sorulur
   ve 10 dakika sonra Tekrar'a düşer. */
VIEWS.learn = arg => {
  const d = typeof arg === 'number' ? arg : (arg && arg.day) || curDay();
  const all = wordsOfDay(d), practice = !!(arg && arg.practice);
  const words = practice ? all : all.filter(w => !ST.srs[w.id]);
  if (!all.length) {
    render(`<div class="card result"><div class="score good">✓</div><h2>Bugün yeni kelime yok</h2><p class="mute">Deneme kampında (gün 99-120) yeni kelime verilmiyor; tekrar ve denemelere odaklan.</p>
      <button class="btn pri big" onclick="App.go('review')">Tekrara git</button></div>`); return;
  }
  if (!words.length) {
    render(`<div class="card result"><div class="score good">${all.length}<small>kelime</small></div><h2>Gün ${d} kelimeleri tamam</h2>
      <p class="mute">Hepsi tekrar listende. Yarından itibaren Tekrar ekranında karşına çıkacaklar.</p>
      <button class="btn pri big" onclick="App.go('learn',{day:${d},practice:true})">Yine de bir tur çalış</button>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" onclick="App.go('build')">${ic('pencil')} Cümle kur</button><button class="btn" onclick="App.go('today')">${ic('home')} Bugün</button></div></div>`);
    return;
  }
  const steps = [];
  for (let i = 0; i < words.length; i += 4) {
    const g = words.slice(i, i + 4);
    g.forEach(w => steps.push({ t: 'intro', w }));
    shuffle(g).forEach(w => steps.push({ t: 'quiz', w }));
  }
  App.L = { d, words, practice, steps, i: 0, picked: null, q: null, wrong: {}, done: new Set(), known: new Set(), pool: wordsUpTo(Math.max(d, 3)) };
  learnRender();
};
function learnRender() {
  const L = App.L;
  if (L.i >= L.steps.length) return learnFinish();
  const st = L.steps[L.i], w = st.w, pct = 100 * L.done.size / L.words.length;
  const head = sessHead(pct, `${L.done.size}/${L.words.length}`);
  if (st.t === 'intro') {
    const n = L.words.indexOf(w) + 1;
    render(`${head}<div class="flash"><span class="tag">Yeni kelime · ${n}/${L.words.length}</span>
        <div class="w">${esc(w.en)}</div>
        <div class="row" style="justify-content:center">${sayBtn(w.en)}<button class="btn sm" onclick="say(${jsq(w.en)},0.55)">Yavaş</button></div>
        <div class="m">${esc(w.tr)}</div>
        ${w.ex ? `<div class="ex">${exHTML(w)}</div><div class="row" style="justify-content:center">${sayBtn(w.ex)}<button class="btn sm ghost" onclick="trInline(${jsq(w.ex)},'exTr')">${ic('globe')} Cümlenin Türkçesi</button></div><div id="exTr" class="tr"></div>` : ''}
      </div>
      <button class="btn pri big" onclick="learnNext()">Anladım ${ic('next')}</button>
      <div style="text-align:center;margin-top:8px"><button class="btn ghost sm" onclick="App.L.known.add(${w.id});learnNext()">Bu kelimeyi zaten biliyorum</button></div>`);
    say(w.en);
    App.key = e => { if (e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); learnNext(); } else if (e.key.toLowerCase() === 's') say(w.en); };
    return;
  }
  if (!L.q) L.q = qWord(w, L.wrong[w.id] ? 'tr2en' : (Math.random() < .75 ? 'en2tr' : 'tr2en'), L.pool);
  const q = L.q;
  render(`${head}<div class="card" style="text-align:center">${q.html}</div>
    ${optsHTML(q, L.picked, 'learnPick')}
    ${L.picked != null ? wordFeedback(w, L.picked === q.ans, L.picked === q.ans ? null : 'birkaç kart') + `<button class="btn pri big" onclick="learnNext()">Devam ${ic('next')}</button>` : ''}`);
  App.key = pickKeys(q, () => L.picked, learnPick, learnNext);
}
function learnPick(i) {
  const L = App.L, w = L.steps[L.i].w;
  L.picked = i;
  if (i === L.q.ans) {
    say(w.en);
    if (!L.wrong[w.id] && !L.practice) learnAdd(w, L.known.has(w.id));
    L.done.add(w.id);
  } else {
    L.wrong[w.id] = (L.wrong[w.id] || 0) + 1;
    if (!L.practice) { srsAdd(w.id); srsRate(w.id, 0); }   // 10 dk sonra Tekrar'da da sorulur
    L.steps.splice(Math.min(L.i + 4, L.steps.length), 0, { t: 'quiz', w });   // birkaç kart sonra yine sor
  }
  save(); learnRender();
}
function learnNext() { const L = App.L; L.i++; L.picked = null; L.q = null; learnRender(); }
function learnAdd(w, known) {
  if (ST.srs[w.id]) return;
  srsAdd(w.id);
  const c = ST.srs[w.id];
  if (known) { c.reps = 1; c.iv = 4; c.due = addDays(isoToday(), 4); }
  else c.due = addDays(isoToday(), 1);
  logToday('learn', 1);
}
function learnFinish() {
  const L = App.L, hard = L.words.filter(w => L.wrong[w.id]);
  App.key = null;
  if (!L.practice) { markDone(L.d, 'words'); ST.learned[L.d] = true; save(); }
  render(`<div class="card result"><div class="score ${hard.length > L.words.length / 3 ? 'mid' : 'good'}">${L.words.length - hard.length}<small>ilk seferde</small></div>
      <h2>${L.words.length} kelime çalıştın!</h2>
      <p class="mute">${hard.length ? `${hard.length} kelimede zorlandın. Onları <b>${RETRY_MIN} dakika sonra</b> Tekrar ekranında yeniden soracağım, sonra yarın tekrar.` : 'Hepsini ilk seferde bildin. Yarın Tekrar ekranında soracağım.'}</p></div>
    ${hard.length ? `<div class="card"><h2>Zorlandığın kelimeler</h2><div class="wl">${hard.map(w => `<div class="wi"><div class="t"><b>${esc(w.en)}</b> · ${esc(w.tr)}</div>${sayBtn(w.en)}</div>`).join('')}</div></div>` : ''}
    <button class="btn pri big" onclick="App.go('build')">${ic('pencil')} Şimdi cümle kur</button>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" onclick="App.go('test',{kind:'day',day:${L.d}})">${ic('check')} Mini test</button><button class="btn" onclick="App.go('today')">${ic('home')} Bugün</button></div>`);
}
async function trInline(text, elId, from = 'en', to = 'tr') {
  const el = document.getElementById(elId); if (!el) return;
  el.textContent = 'Çevriliyor...';
  try { el.textContent = '→ ' + await translate(text, from, to); } catch (e) { el.textContent = '⚠️ ' + e.message; }
}

/* ================= TEKRAR (şıklı, aralıklı) ================= */
VIEWS.review = () => {
  App.R = { q: shuffle(srsDue()), cur: null, picked: null, done: 0, ok: 0, wrongIds: new Set() };
  reviewRender();
};
function reviewRender() {
  const R = App.R;
  if (!R.q.length) {   // süresi dolan yanlışlar oturum içinde de gelsin
    const more = srsDue().filter(id => !R.q.includes(id));
    if (more.length && R.done) R.q.push(...shuffle(more));
  }
  if (!R.q.length) {
    App.key = null;
    if (R.done) markDone(realDay(), 'review');
    const wait = srsWaiting();
    render(`<div class="card result"><div class="score ${R.done ? 'good' : ''}">${R.done ? R.ok + '/' + R.done : '✓'}<small>${R.done ? 'doğru' : ''}</small></div>
        <h2>${R.done ? 'Tekrar bitti!' : 'Şu an tekrar bekleyen kelime yok'}</h2>
        <p class="mute">${Object.keys(ST.srs).length ? 'Bildiğin kelimeler giderek daha seyrek, zorlandıkların daha sık gelecek.' : 'Önce Kelime Çalış ekranından kelime öğren.'}</p></div>
      ${wait.length ? `<div class="timer" id="waitBox">${ic('clock')}<div style="flex:1"><b>${wait.length} yanlış kelime ${mins(ST.srs[wait[0]].at - Date.now())} sonra tekrar sorulacak.</b><div class="small">Süre dolunca bu ekranı aç ya da Bugün ekranından "Sor"a bas.</div></div></div>` : ''}
      <button class="btn pri big" onclick="App.go('today')">${ic('home')} Bugün ekranı</button>`);
    if (wait.length) App.tick = setInterval(() => { if (App.view === 'review' && srsDue().length) VIEWS.review(); }, 30e3);
    renderNav(); return;
  }
  const id = R.q[0], w = getWord(id);
  if (!R.cur) {
    const types = ['en2tr', 'en2tr', 'tr2en', 'listen']; if (clozeOf(w)) types.push('cloze', 'cloze');
    R.cur = qWord(w, R.wrongIds.has(String(id)) ? 'en2tr' : types[Math.floor(Math.random() * types.length)], wordsUpTo(Math.max(curDay(), 3)).concat(ST.custom.map(c => getWord(c.id))));
  }
  const q = R.cur, total = R.done + R.q.length;
  render(`${sessHead(100 * R.done / total, `${R.q.length} kaldı`)}
    <div class="card" style="text-align:center">${q.html}<div class="small mute" style="margin-top:8px">${dayOfWord(id) ? 'Gün ' + dayOfWord(id) + ' kelimesi' : 'Senin eklediğin kelime'}</div></div>
    ${optsHTML(q, R.picked, 'reviewPick')}
    ${R.picked != null ? wordFeedback(w, R.picked === q.ans, R.picked === q.ans ? null : RETRY_MIN + ' dakika') + `<button class="btn pri big" onclick="reviewNext()">Devam ${ic('next')}</button>` : ''}`);
  if (q.type === 'listen' && R.picked == null) say(w.en);
  App.key = pickKeys(q, () => R.picked, reviewPick, reviewNext);
}
function reviewPick(i) {
  const R = App.R, id = R.q[0];
  R.picked = i;
  if (i === R.cur.ans) { R.ok++; srsRate(id, R.wrongIds.has(String(id)) ? 1 : 2); say(getWord(id).en); }
  else { R.wrongIds.add(String(id)); srsRate(id, 0); }
  reviewRender();
}
function reviewNext() { const R = App.R; R.q.shift(); R.done++; R.cur = null; R.picked = null; reviewRender(); }

/* ================= MENÜ ================= */
VIEWS.more = () => {
  const tiles = [['test', 'Mini Test', 'Kelime + konu soruları', 'check', 'c6'], ['grades', 'Video Notlarım', 'Notların ve çalışılacak kelimeler', 'award', 'c5'],
    ['speak', 'Dinleme', 'Kelimeleri ve cümleleri dinle', 'head', 'c7'], ['translate', 'Çeviri', 'Cümle çevir, kelime ekle', 'globe', 'c4'],
    ['words', 'Kelime Listem', 'Öğrendiklerin, zorlandıkların', 'list', 'c1'], ['plan', '120 Günlük Plan', 'Bütün günler ve konular', 'cal', 'c3'],
    ['resources', 'Kaynaklar', 'YDS bilgisi, kanallar, strateji', 'film', 'c2'], ['settings', 'Ayarlar', 'Tarihler, ses, yedek, sürüm', 'set', 'c8']];
  render(`<h1>Menü</h1><div class="tiles" style="margin-top:12px">${tiles.map(([v, a, b, i, c]) => `<button class="tile" onclick="App.go('${v}')"><div class="ic ${c}">${ic(i)}</div><b>${a}</b><span>${b}</span></button>`).join('')}</div>`);
};
