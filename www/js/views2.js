'use strict';
/* ================= MİNİ TEST ================= */
function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function clozeOf(w) {
  if (!w.ex || w.en.includes('...')) return null;
  const re = new RegExp('\\b' + reEsc(w.en) + '(s|es|d|ed|ing)?\\b', 'i');
  return re.test(w.ex) ? w.ex.replace(re, '_____') : null;
}
function distractors(w, pool, field, n = 3) {
  pool = pool.filter(Boolean);
  const same = pool.filter(x => x.tag === w.tag);
  const src = same.length > 10 ? same : pool;
  const out = [], used = new Set([w[field].toLowerCase()]);
  for (const x of shuffle(src)) { const v = x[field].toLowerCase(); if (!used.has(v)) { used.add(v); out.push(x[field]); } if (out.length === n) break; }
  return out;
}
function wordQ(w, pool) {
  const types = ['en2tr', 'en2tr', 'tr2en', 'listen'];
  if (clozeOf(w)) types.push('cloze', 'cloze', 'cloze');
  const q = qWord(w, types[Math.floor(Math.random() * types.length)], pool);
  return Object.assign(q, { kind: 'word', explain: `${w.en} = ${w.tr}`, auto: q.type === 'listen' ? w.en : null });
}
function gramQ(q, topicTitle) {
  const sh = shuffle(q[1].map((o, i) => ({ o, i })));
  return { kind: 'gram', raw: q[0], html: `<div class="qh">${esc(topicTitle)}</div><div class="q" style="font-size:19px;margin-top:6px">${esc(q[0])}</div>`, opts: sh.map(x => x.o), ans: sh.findIndex(x => x.i === q[2]), explain: q[3] || '' };
}
function topicQs(ids, n) {
  const all = ids.flatMap(id => TOPICS[id] ? TOPICS[id].q.map(q => gramQ(q, TOPICS[id].title)) : []);
  return sample(all, n);
}
function topicsUpTo(d) { return [...new Set(PLAN.slice(0, d).filter(k => TOPICS[k]))]; }
function buildTest(a) {
  const d = a.day || curDay(), allPool = wordsUpTo(Math.max(d, 3));
  let qs = [], title = '', doneKey = null;
  const known = Object.keys(ST.srs).map(getWord).filter(Boolean);
  if (a.kind === 'day') {
    const today = wordsOfDay(d), older = known.filter(w => dayOfWord(w.id) !== d);
    const base = today.length ? today : sample(known.length ? known : allPool, 15);
    qs = sample(base, 10).map(w => wordQ(w, allPool))
      .concat(sample(older, 5).map(w => wordQ(w, allPool)))
      .concat(TOPICS[PLAN[d - 1]] ? topicQs([PLAN[d - 1]], 5) : topicQs(topicsUpTo(d), 5));
    title = `Gün ${d} mini testi`; doneKey = 'test';
  } else if (a.kind === 'week') {
    const ws = []; for (let i = Math.max(1, d - 6); i <= d; i++) ws.push(...wordsOfDay(i));
    qs = sample(ws, 15).map(w => wordQ(w, allPool)).concat(topicQs(weekTopics(d), 10));
    title = 'Haftalık tekrar testi'; doneKey = 'weekly';
  } else if (a.kind === 'topic') {
    qs = TOPICS[a.topic].q.map(q => gramQ(q, TOPICS[a.topic].title));
    title = 'Konu testi: ' + TOPICS[a.topic].title;
  } else if (a.kind === 'mock') {
    const pool = known.length > 60 ? known : allPool;
    qs = sample(pool, 25).map(w => wordQ(w, allPool)).concat(topicQs(topicsUpTo(d), 15));
    title = 'Mini deneme (40 soru)'; doneKey = 'mock';
  } else { // weak: en çok unutulan kelimeler
    const weak = Object.keys(ST.srs).filter(id => ST.srs[id].lapses > 0 || ST.srs[id].iv < 3).map(getWord).filter(Boolean)
      .sort((x, y) => ST.srs[y.id].lapses - ST.srs[x.id].lapses);
    qs = weak.slice(0, 20).map(w => wordQ(w, allPool));
    title = 'Zorlandığım kelimeler';
  }
  return { qs: shuffle(qs.filter(q => q.opts.length >= 2)), i: 0, score: 0, picked: null, wrong: [], title, d, doneKey, kind: a.kind };
}
VIEWS.test = a => {
  a = a || { kind: 'day', day: curDay() };
  App.T = buildTest(a);
  if (!App.T.qs.length) { render(`<div class="card result"><h2>Test için yeterli kelime yok</h2><p class="mute">Önce Kelime Çalış ekranından birkaç kelime öğren.</p><button class="btn pri big" onclick="App.go('learn')">Kelime çalış</button></div>`); return; }
  testRender();
};
function testRender() {
  const T = App.T;
  if (T.i >= T.qs.length) return testFinish();
  const q = T.qs[T.i], ok = T.picked === q.ans;
  render(`${sessHead(100 * T.i / T.qs.length, `${T.i + 1}/${T.qs.length}`)}
    <div class="small mute" style="font-weight:800;margin:-4px 0 8px">${esc(T.title)}</div>
    <div class="card" style="text-align:center">${q.html}</div>
    ${optsHTML(q, T.picked, 'testPick')}
    ${T.picked != null ? (q.kind === 'word' ? wordFeedback(q.w, ok, ok ? null : RETRY_MIN + ' dakika')
      : `<div class="feedback ${ok ? 'ok' : 'bad'}">${ok ? 'Doğru!' : 'Yanlış. Doğrusu: ' + esc(q.opts[q.ans])}<div class="sub">${esc(q.explain)}</div></div>`)
      + `<button class="btn pri big" onclick="testNext()">Devam ${ic('next')}</button>` : ''}`);
  if (q.auto && T.picked == null) say(q.auto);
  App.key = pickKeys(q, () => T.picked, testPick, testNext);
}
function testNext() { App.T.i++; App.T.picked = null; testRender(); }
function testPick(i) {
  const T = App.T, q = T.qs[T.i];
  T.picked = i;
  if (i === q.ans) T.score++;
  else { T.wrong.push(q); if (q.kind === 'word') srsRate(q.id, 0); }
  logToday('tests', 1); save();
  testRender();
}
function testFinish() {
  const T = App.T, pct = Math.round(100 * T.score / T.qs.length);
  App.key = null;
  ST.tests.push({ date: isoToday(), day: T.d, score: T.score, total: T.qs.length, kind: T.kind, ts: Date.now() });
  if (T.doneKey) markDone(T.d, T.doneKey); else save();
  const msg = pct >= 85 ? 'Mükemmel! Bu konular oturmuş.' : pct >= 65 ? 'İyi gidiyor. Yanlışlarına bir göz at.' : `Tekrar lazım. Yanlış kelimeleri ${RETRY_MIN} dakika sonra yeniden soracağım.`;
  render(`<div class="card result"><div class="score ${gradeCls(pct)}">${pct}<small>${T.score}/${T.qs.length}</small></div>
      <h2>${esc(T.title)}</h2><p class="mute">${msg}</p></div>
    ${T.wrong.length ? `<div class="card"><h2>Yanlışların</h2><div class="wl">${T.wrong.map(q => `<div class="wi"><div class="t">${q.kind === 'word' ? `<b>${esc(q.w.en)}</b> · ${esc(q.w.tr)}<div class="small mute">${exHTML(q.w)}</div>` : `<b>${esc(q.raw)}</b><div class="small">Doğrusu: <b>${esc(q.opts[q.ans])}</b> · ${esc(q.explain)}</div>`}</div>${q.kind === 'word' ? sayBtn(q.w.en) : ''}</div>`).join('')}</div></div>` : ''}
    <button class="btn pri big" onclick="App.go('today')">${ic('home')} Bugün ekranı</button>`);
}

/* ================= CÜMLE KUR + TÜRKÇEYE ÇEVİR =================
   1) Türkçe cümleyi gör, karışık İngilizce kelimeleri diz.  2) İngilizce cümleyi gör, Türkçesini kur (kelimelerle ya da yazarak). */
VIEWS.build = arg => {
  const d = curDay();
  let pairs, src;
  if (arg && TOPICS[arg]) { pairs = TOPICS[arg].s; src = TOPICS[arg].title; }
  else {
    const ids = TOPICS[PLAN[d - 1]] ? [PLAN[d - 1]] : topicsUpTo(d);
    pairs = ids.flatMap(id => TOPICS[id].s); src = ids.length === 1 ? TOPICS[ids[0]].title : 'Karışık konular';
  }
  App.B = { items: sample(pairs, 5).map(p => ({ en: p[0], tr: p[1], enT: shuffleTokens(p[0]), trT: shuffleTokens(p[1]) })), i: 0, step: 'en', picked: [], state: null, tried: false, okEn: 0, okTr: 0, trMode: App.B ? App.B.trMode : 'chips', src, d, topic: arg };
  buildRender();
};
function shuffleTokens(s) { const t = s.split(' '); let sh, n = 0; do { sh = shuffle(t.map((w, i) => ({ w, i }))); n++; } while (n < 10 && t.length > 1 && sh.every((x, i) => x.i === i)); return sh; }
function trNorm(s) { return s.toLocaleLowerCase('tr').replace(/[.,!?;:"“”'’]/g, '').replace(/\s+/g, ' ').trim(); }
function buildRender() {
  const B = App.B;
  if (B.i >= B.items.length) {
    markDone(B.d, 'build'); App.key = null;
    render(`<div class="card result"><div class="score good">${B.okEn + B.okTr}<small>/ ${B.items.length * 2}</small></div>
      <h2>Cümle çalışması bitti</h2><p class="mute">İngilizce kurma: ${B.okEn}/${B.items.length} · Türkçeye çevirme: ${B.okTr}/${B.items.length} (ilk denemede)</p></div>
      <button class="btn pri big" onclick="App.go('build',${B.topic ? `'${B.topic}'` : 'null'})">${ic('repeat')} 5 cümle daha</button>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" onclick="App.go('today')">${ic('home')} Bugün</button></div>`);
    return;
  }
  const it = B.items[B.i], en = B.step === 'en', toks = en ? it.enT : it.trT, target = en ? it.en : it.tr;
  const answer = B.picked.map(k => toks[k].w).join(' ');
  const correct = en ? norm(answer) === norm(target) : trNorm(answer) === trNorm(target);
  const pct = 100 * (B.i * 2 + (en ? 0 : 1)) / (B.items.length * 2);
  let h = `${sessHead(pct, `${B.i + 1}/${B.items.length}`)}<div class="small mute" style="font-weight:800;margin:-4px 0 8px">${esc(B.src)}</div>
    <div class="card"><div class="qh">${en ? '1. adım · Bu cümleyi İngilizce kur' : '2. adım · Bu cümlenin Türkçesini kur'}</div>
    <div class="prompt" style="margin-top:8px">${en ? `<span>${esc(it.tr)}</span>` : `<span style="flex:1">${esc(it.en)}</span>${sayBtn(it.en)}`}</div>`;
  if (!en) h += `<div class="seg" style="margin-top:12px"><button class="${B.trMode === 'chips' ? 'on' : ''}" onclick="App.B.trMode='chips';App.B.state=null;buildRender()">Kelimelerle</button><button class="${B.trMode === 'type' ? 'on' : ''}" onclick="App.B.trMode='type';App.B.state=null;buildRender()">Yazarak</button></div>`;
  if (!en && B.trMode === 'type') {
    h += `<textarea id="trIn" style="margin-top:12px;min-height:80px" placeholder="Türkçesini yaz...">${esc(B.typed || '')}</textarea>
      ${B.state ? `<div class="feedback ${B.state === 'ok' ? 'ok' : 'bad'}" style="margin-top:12px">${B.state === 'ok' ? 'Çok yakın, güzel!' : 'Örnek çeviriyle karşılaştır:'}<div class="sub">${esc(it.tr)}</div><div class="sub small">Benzerlik %${B.sim}. Anlam aynıysa doğru say; Türkçede birden çok doğru çeviri olabilir.</div></div>` : ''}
      <div id="apiTr" class="small mute"></div></div>
      ${B.state ? `<button class="btn pri big" onclick="buildNext()">Sonraki cümle ${ic('next')}</button>` :
        `<button class="btn pri big" onclick="buildTyped()">Karşılaştır</button>${CLOUD.inArtifact ? `<div style="text-align:center;margin-top:8px"><button class="btn ghost sm" onclick="aiFeedback()">🤖 Claude değerlendirsin</button></div>` : ''}`}`;
  } else {
    h += `<div class="tray">${B.picked.map((k, j) => `<button class="tok" onclick="buildUnpick(${j})">${esc(toks[k].w)}</button>`).join('') || '<span class="small mute" style="padding:8px">Aşağıdaki kelimelere sırayla dokun</span>'}</div>
      <div class="tray pool">${toks.map((t, k) => `<button class="tok ${B.picked.includes(k) ? 'used' : ''}" onclick="buildPick(${k})">${esc(t.w)}</button>`).join('')}</div>
      ${B.state ? `<div class="feedback ${correct ? 'ok' : 'bad'}" style="margin-top:12px">${correct ? 'Doğru!' : B.state === 'show' ? 'Doğru cümle:' : 'Henüz değil. Doğrusu:'}<div class="sub">${esc(target)}</div>${!en && !correct ? '<div class="sub small">Türkçede farklı bir sıralama da doğru olabilir; anlam aynıysa doğru say.</div>' : ''}</div>` : ''}</div>`;
    if (B.state) h += correct || B.state === 'show' || B.state === 'bad'
      ? `<button class="btn pri big" onclick="${en ? "App.B.step='tr';App.B.picked=[];App.B.state=null;App.B.tried=false;buildRender()" : 'buildNext()'}">${en ? 'Şimdi Türkçesini kur' : 'Sonraki cümle'} ${ic('next')}</button>
         ${!correct ? `<div style="text-align:center;margin-top:8px"><button class="btn ghost sm" onclick="App.B.picked=[];App.B.state=null;buildRender()">Tekrar dene</button></div>` : ''}` : '';
    else h += `<div class="row"><button class="btn pri big" style="flex:1" ${B.picked.length !== toks.length ? 'disabled' : ''} onclick="buildCheck()">Kontrol et</button></div>
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" onclick="App.B.picked=[];buildRender()">Temizle</button><button class="btn ghost sm" onclick="App.B.state='show';App.B.tried=true;buildRender()">Cevabı göster</button></div>`;
  }
  render(h);
  if (B.state && correct && en) say(it.en);
  App.key = e => { if (e.key === 'Enter' && !/TEXTAREA/.test(e.target.tagName)) { if (!B.state && B.picked.length === toks.length) buildCheck(); } };
}
function buildPick(k) { const B = App.B; if (B.state) return; B.picked.push(k); buildRender(); }
function buildUnpick(j) { const B = App.B; if (B.state) return; B.picked.splice(j, 1); buildRender(); }
function buildCheck() {
  const B = App.B, it = B.items[B.i], en = B.step === 'en', toks = en ? it.enT : it.trT;
  const ans = B.picked.map(k => toks[k].w).join(' ');
  const ok = en ? norm(ans) === norm(it.en) : trNorm(ans) === trNorm(it.tr);
  if (ok && !B.tried) { if (en) B.okEn++; else B.okTr++; }
  B.tried = true; B.state = ok ? 'ok' : 'bad';
  buildRender();
}
function fold(s) { return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c'); }
function buildTyped() {
  const B = App.B, it = B.items[B.i], v = ($('#trIn').value || '').trim();
  if (!v) { toast('Önce Türkçesini yaz'); return; }
  B.typed = v; B.sim = similarity(fold(v), fold(it.tr));
  B.state = B.sim >= 70 ? 'ok' : 'bad';
  if (B.state === 'ok') B.okTr++;
  buildRender();
}
function buildNext() { const B = App.B; B.i++; B.step = 'en'; B.picked = []; B.state = null; B.tried = false; B.typed = ''; buildRender(); }
async function aiFeedback() {
  const B = App.B, it = B.items[B.i], v = ($('#trIn').value || '').trim(), out = $('#apiTr');
  if (!v) { toast('Önce çevirini yaz'); return; }
  out.textContent = '🤖 Claude inceliyor...';
  try {
    out.textContent = '🤖 ' + await askClaude(`Sen sabırlı bir İngilizce öğretmenisin. Başlangıç seviyesindeki bir Türk öğrenci YDS'ye hazırlanıyor.
İngilizce cümle: "${it.en}"
Örnek doğru çeviri: "${it.tr}"
Öğrencinin çevirisi: "${v}"
Öğrencinin çevirisini değerlendir. Anlam doğruysa (kelimeler farklı olsa bile) bunu söyle. Yanlış ya da eksik bir yer varsa hangi kelime ya da yapıdan kaynaklandığını kısaca açıkla. En fazla 3 kısa cümle, Türkçe, düz metin yaz.`);
  } catch (e) { out.textContent = '⚠️ ' + e.message; }
}

/* ================= DİNLEME (konuşmak zorunlu değil; mikrofon isteğe bağlı) ================= */
const PRON_TIPS = [
  ['th (sert)', 'Dil ucu dişlerin arasında, "s" değil', ['think', 'three', 'thank you', 'sink / think']],
  ['th (yumuşak)', 'Dil dişlerin arasında, titreşimli, "z/d" değil', ['this', 'the', 'mother', 'they / day']],
  ['w ≠ v', 'w için dudaklar yuvarlanır, dişler dudağa değmez', ['west / vest', 'wine / vine', 'we will']],
  ['Kısa i / uzun i', 'ship (kısa) ile sheep (uzun) farklı kelimeler', ['ship / sheep', 'live / leave', 'sit / seat']],
  ['æ sesi', 'Ağız geniş açık, a ile e arası', ['cat', 'bad / bed', 'man / men']],
  ['Schwa (ə)', 'Vurgusuz hecelerdeki belirsiz ses', ['about', 'banana', 'problem']],
  ['-ed sonu', '/t/ worked, /d/ played, /ɪd/ wanted', ['worked', 'played', 'wanted']],
  ['Okunmayan harfler', 'k, w, b, l, h bazen okunmaz', ['know', 'write', 'climb', 'walk', 'hour']],
  ['Kelime vurgusu', 'Yanlış heceyi vurgulamak anlamayı zorlaştırır', ['PHOtograph', 'phoTOgraphy', 'photoGRAphic']]
];
VIEWS.speak = arg => {
  const d = typeof arg === 'number' ? arg : curDay();
  const words = wordsOfDay(d).length ? wordsOfDay(d) : sample(Object.keys(ST.srs).map(getWord).filter(Boolean), 20);
  const tp = TOPICS[PLAN[d - 1]];
  const sents = tp ? tp.s.map(x => x[0]) : sample(topicsUpTo(d).flatMap(id => TOPICS[id].s.map(x => x[0])), 6);
  App.S = { words };
  render(`<h1>Dinleme</h1><p class="mute">Kelimeleri ve cümleleri dinle, anlamlarını gör. Konuşmak zorunda değilsin.</p>
  <div class="card"><div class="between"><h2 style="margin:0">Günün kelimeleri</h2><button class="btn sm pri" id="playAll" onclick="playAll()">${ic('play')} Hepsini dinle</button></div>
    <div class="wl" style="margin-top:12px">${words.map((w, i) => `<div class="wi" id="pw${i}"><div class="t"><b>${esc(w.en)}</b> · ${esc(w.tr)}</div>${sayBtn(w.en)}</div>`).join('')}</div></div>
  <div class="card"><h2>Cümleler</h2><div class="wl">${sents.map(s => `<div class="wi"><div class="t">${esc(s)}</div>${sayBtn(s)}</div>`).join('')}</div></div>
  <div class="card"><h2>Türkler için zor sesler</h2><p class="small mute">Dokun ve dinle; farkı kulağınla yakala.</p><table>${PRON_TIPS.map(([a, b, ex]) => `<tr><td><b>${a}</b><div class="mute small">${b}</div></td><td>${ex.map(x => `<button class="btn sm" style="margin:2px" onclick="say(${jsq(x.replace(' / ', ', '))})">${esc(x)}</button>`).join('')}</td></tr>`).join('')}</table>
    <div class="row" style="margin-top:10px">${linkBtn('Rachel\'s English', yt('Rachel\'s English pronunciation'))}${linkBtn('BBC telaffuz serisi', yt('BBC Learning English pronunciation'))}${linkBtn('Türkçe anlatım', yt('ingilizce telaffuz kuralları türkçe'))}</div></div>
  <details class="card"><summary>İstersen telaffuzunu dene (isteğe bağlı, mikrofon)</summary>
    <p class="small mute">${NATIVE ? 'Telefonun Google konuşma tanıma servisini kullanır.' : 'Chrome veya Edge tarayıcısında çalışır.'}</p>
    <input type="text" id="spText" value="${esc(words[0] ? words[0].en : 'Hello, how are you?')}">
    <div class="row" style="margin-top:10px"><button class="btn" onclick="say($('#spText').value)">${ic('vol')} Dinle</button><button class="btn pri" id="micBtn" onclick="speakTry()">Söyle</button></div>
    <div id="spRes" style="margin-top:10px"></div></details>`);
};
function playAll() {
  const S = App.S; if (!S || !S.words.length) return;
  clearInterval(App.tick);
  let i = 0;
  const step = () => {
    document.querySelectorAll('.wi').forEach(e => e.style.borderColor = '');
    if (i >= S.words.length || App.view !== 'speak') { clearInterval(App.tick); App.tick = null; return; }
    const el = document.getElementById('pw' + i); if (el) { el.style.borderColor = 'var(--pri)'; el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    say(S.words[i].en); i++;
  };
  step(); App.tick = setInterval(step, 2200);
}
function speakTry() {
  const target = $('#spText').value.trim(); if (!target) return;
  const btn = $('#micBtn'), res = $('#spRes');
  btn.disabled = true; btn.textContent = 'Dinliyorum...';
  res.innerHTML = '<span class="mute">Konuş...</span>';
  const r = listen(alts => {
    btn.disabled = false; btn.textContent = 'Söyle';
    const best = alts.map(a => ({ a, s: similarity(a, target) })).sort((x, y) => y.s - x.s)[0];
    const heard = new Set(norm(best.a).split(' '));
    const marked = target.split(' ').map(w => heard.has(norm(w)) ? `<span style="color:var(--ok)">${esc(w)}</span>` : `<span style="color:var(--bad);text-decoration:underline">${esc(w)}</span>`).join(' ');
    res.innerHTML = `<div class="feedback ${best.s >= 85 ? 'ok' : 'bad'}">%${best.s} · ${best.s >= 85 ? 'Harika!' : best.s >= 60 ? 'Fena değil.' : 'Yavaş dinleyip tekrar dene.'}
      <div class="sub">Duyulan: "${esc(best.a)}"</div><div class="sub">Hedef: ${marked}</div></div>`;
    logToday('speak', 1); save();
  }, err => { btn.disabled = false; btn.textContent = 'Söyle'; res.innerHTML = `<div class="feedback bad">${esc(err)}</div>`; });
  if (!r) { btn.disabled = false; btn.textContent = 'Söyle'; }
}

/* ================= ÇEVİRİ ================= */
VIEWS.translate = () => {
  const p = CLOUD.inArtifact ? 'Claude' : ST.settings.provider === 'deepl' ? 'DeepL' : 'MyMemory (ücretsiz, anahtarsız)';
  render(`<h1>Çeviri</h1><p class="mute">Çeviriyi yapan: <b>${p}</b>${CLOUD.inArtifact ? '' : ` · <a href="#" onclick="App.go('settings');return false">değiştir</a>`}</p>
  <div class="card"><div class="row"><select id="trDir" style="width:auto"><option value="en|tr">İngilizce → Türkçe</option><option value="tr|en">Türkçe → İngilizce</option></select>
    <button class="btn pri" onclick="doTranslate()">Çevir</button><button class="btn" onclick="say($('#trSrc').value)">${ic('vol')} Dinle</button></div>
    <textarea id="trSrc" style="margin-top:10px" placeholder="Metni yaz veya yapıştır (en fazla ~500 karakter)"></textarea>
    <div id="trOut" class="note" style="min-height:48px;margin-top:10px"><span class="mute">Çeviri burada görünecek</span></div>
    <div class="row" id="trActs"></div>
    <p class="small mute">Alternatif: <a id="gLink" href="https://translate.google.com/" target="_blank" rel="noopener">Google Translate'te aç</a> · <a id="dLink" href="https://www.deepl.com/translator" target="_blank" rel="noopener">DeepL web'de aç</a></p></div>
  <div class="card"><h2>Kelime listeme ekle</h2><p class="mute small">Videoda, metinde gördüğün bilmediğin kelimeyi ekle; aralıklı tekrara girsin.</p>
    <div class="grid g2"><div><label class="f">İngilizce</label><input type="text" id="cEn"></div><div><label class="f">Türkçe</label><input type="text" id="cTr"></div></div>
    <label class="f">Örnek cümle (isteğe bağlı)</label><input type="text" id="cEx">
    <div class="row" style="margin-top:10px"><button class="btn pri" onclick="addCustom()">Ekle</button><button class="btn" onclick="autoFillTr()">🌐 Türkçesini otomatik bul</button></div></div>`);
  $('#trSrc').addEventListener('keydown', e => { if (e.key === 'Enter' && e.ctrlKey) doTranslate(); });
  $('#trSrc').addEventListener('input', extLinks);
  $('#trDir').addEventListener('change', extLinks);
};
function extLinks() {   // dış çeviri sitelerine düz link (bağlantıda window.open çalışmaz)
  const text = encodeURIComponent($('#trSrc').value), [from, to] = $('#trDir').value.split('|');
  $('#gLink').href = `https://translate.google.com/?sl=${from}&tl=${to}&text=${text}&op=translate`;
  $('#dLink').href = `https://www.deepl.com/translator#${from}/${to}/${text}`;
}
async function doTranslate() {
  const text = $('#trSrc').value.trim(); if (!text) return;
  const [from, to] = $('#trDir').value.split('|');
  const out = $('#trOut'); out.textContent = 'Çevriliyor...';
  try {
    const r = await translate(text, from, to);
    out.innerHTML = `<b>${esc(r)}</b>`;
    const enText = to === 'en' ? r : text;
    $('#trActs').innerHTML = `<button class="btn sm" onclick="say(${jsq(enText)})">${ic('vol')} İngilizcesini dinle</button>${text.split(' ').length <= 3 ? `<button class="btn sm" onclick="$('#cEn').value=${jsq(from === 'en' ? text : r)};$('#cTr').value=${jsq(from === 'en' ? r : text)};$('#cEn').scrollIntoView()">➕ Listeme ekle</button>` : ''}`;
    logToday('translate', 1); save();
  } catch (e) { out.innerHTML = `<span style="color:var(--bad)">⚠️ ${esc(e.message)}</span>`; }
}
async function autoFillTr() { const en = $('#cEn').value.trim(); if (!en) return; try { $('#cTr').value = await translate(en, 'en', 'tr'); } catch (e) { toast(e.message); } }
function addCustom() {
  const en = $('#cEn').value.trim(), tr = $('#cTr').value.trim(), ex = $('#cEx').value.trim();
  if (!en || !tr) { toast('İngilizce ve Türkçe alanları gerekli'); return; }
  const id = 'c' + Date.now().toString(36);
  ST.custom.push({ id, en, tr, ex });
  srsAdd(id); ST.srs[id].due = addDays(isoToday(), 1); save();
  $('#cEn').value = $('#cTr').value = $('#cEx').value = '';
  toast(`"${en}" tekrar listene eklendi ✓`); updateHeader();
}

/* ================= KELİME LİSTEM ================= */
VIEWS.words = () => {
  render(`<h1>Kelime Listem</h1>
  <div class="card"><div class="row"><input type="text" id="wq" placeholder="Ara (İngilizce veya Türkçe)" style="flex:1;width:auto" oninput="wordsList()">
    <select id="wf" style="width:auto" onchange="wordsList()"><option value="learned">Öğrendiklerim</option><option value="due">Bugün tekrar</option><option value="hard">Zorlandıklarım</option><option value="mastered">Kalıcı olanlar</option><option value="custom">Benim eklediklerim</option><option value="all">Tüm 120 gün listesi</option></select></div>
    <div id="wl" style="margin-top:10px"></div></div>`);
  wordsList();
};
function wordsList() {
  const q = norm($('#wq').value || ''), f = $('#wf').value, t = isoToday();
  let list;
  if (f === 'all') list = WORDS;
  else if (f === 'custom') list = ST.custom.map(c => getWord(c.id)).filter(Boolean);
  else list = Object.keys(ST.srs).map(getWord).filter(Boolean).filter(w => {
    const c = ST.srs[w.id];
    return f === 'learned' || (f === 'due' && c.due <= t) || (f === 'hard' && c.lapses > 0) || (f === 'mastered' && c.iv >= 21);
  });
  if (q) list = list.filter(w => norm(w.en).includes(q) || w.tr.toLowerCase().includes(q));
  const shown = list.slice(0, 300);
  $('#wl').innerHTML = `<div class="mute small">${list.length} kelime${list.length > 300 ? ' (ilk 300 gösteriliyor)' : ''}</div>
  <table><tr><th>Kelime</th><th>Anlam</th><th>Gün</th><th>Durum</th><th></th></tr>${shown.map(w => {
    const c = ST.srs[w.id];
    const s = !c ? '<span class="mute">öğrenilmedi</span>' : c.iv >= 21 ? '🟢 kalıcı' : c.lapses > 1 ? '🔴 zor' : '🟡 öğreniliyor';
    return `<tr><td><b>${esc(w.en)}</b></td><td>${esc(w.tr)}<div class="mute small">${esc(w.ex)}</div></td><td>${dayOfWord(w.id) || '—'}</td><td class="small">${s}${c ? `<div class="mute">sonraki: ${c.due}</div>` : ''}</td><td>${sayBtn(w.en)}</td></tr>`;
  }).join('')}</table>`;
}

/* ================= 120 GÜNLÜK PLAN ================= */
VIEWS.plan = () => {
  const d0 = realDay();
  let h = `<h1>120 Günlük Plan</h1><p class="mute">Başlangıç: ${fmtDate(ST.settings.start)} · Bir güne tıklarsan o günün görevlerini açar.</p>
  <div class="grid g2">${PHASES.map(p => `<div class="stat"><b style="font-size:17px">${p.name}</b><span>Gün ${p.from}-${p.to} · ${p.goal}</span></div>`).join('')}</div>
  <div class="card" style="margin-top:14px"><table class="plan"><tr><th>Gün</th><th>Tarih</th><th>Konu</th><th>Kelimeler</th><th>Durum</th></tr>`;
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const tasks = tasksOf(d), n = tasks.filter(t => isDone(d, t.key)).length, ws = wordsOfDay(d);
    const k = PLAN[d - 1];
    h += `<tr class="click ${d === d0 ? 'cur' : ''}" onclick="viewDay=${d}===realDay()?null:${d};App.go('today')">
      <td><b>${d}</b></td><td class="small">${fmtDate(dateOfDay(d))}</td>
      <td>${k === 'R' ? '🔁 ' : k === 'D' ? '🏁 ' : ''}${esc(dayTitle(d))}${ST.grades[k] ? `<span class="gb ${gradeCls(ST.grades[k].score)}">${ST.grades[k].score}</span>` : ''}${d % 7 === 1 ? `<span class="gb" style="background:var(--soft);color:var(--mute)">${phaseOf(d).name.split('·')[0]}</span>` : ''}</td>
      <td class="small mute">${ws.length ? esc(ws[0].en) + ' → ' + esc(ws[ws.length - 1].en) : 'tekrar'}</td>
      <td>${n === tasks.length ? '✅' : n ? `${n}/${tasks.length}` : d < d0 ? '<span style="color:var(--bad)">—</span>' : ''}</td></tr>`;
  }
  render(h + '</table></div>');
};

/* ================= KAYNAKLAR ================= */
VIEWS.resources = () => {
  render(`<h1>Kaynaklar ve Strateji</h1>
  <div class="card"><h2>YDS'de 60 puan ne demek?</h2>
    <p>YDS <b>80 soru, 180 dakika</b>dır ve her soru <b>1,25 puan</b> eder. Yanlışlar doğruları götürmez. <b>60 puan = 48 doğru.</b></p>
    <p>Gerçekçi hedef dağılımı: Kelime + gramer + cloze + cümle tamamlama (36 soru) içinden <b>~26</b>, çeviri (6) içinden <b>~4</b>, okuma (20) içinden <b>~11</b>, diğerlerinden (18) <b>~8</b> doğru = <b>~49</b>. Boş bırakma: emin olmadığın soruda en mantıklı şıkkı işaretle.</p>
    <table><tr><th>Bölüm</th><th>Yaklaşık soru</th></tr>${YDS_INFO.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
    <p class="small mute">Dağılım yıllara göre biraz değişebilir; güncel kılavuz için <a href="https://www.osym.gov.tr" target="_blank" rel="noopener">osym.gov.tr</a> adresine bak. 2027 ilkbahar YDS tarihi bazı haberlerde 28 Mart 2027 olarak geçiyor; resmi takvimden kontrol edip Ayarlar ekranında sınav tarihini güncelle.</p></div>
  <div class="card"><h2>YouTube kanalları</h2><p class="mute small">Linkler YouTube aramasını açar, böylece kanal adı değişse bile hep güncel videoları bulursun.</p>
    ${CHANNELS.map(([n, desc, q]) => `<div class="task"><div class="body"><div class="ttl">${esc(n)}</div><div class="mute small">${esc(desc)}</div></div>${linkBtn('Aç', yt(q))}</div>`).join('')}</div>
  <div class="card"><h2>4 ayda sıfırdan 60 için kurallar</h2><ul>
    <li><b>Her gün, istisnasız.</b> 3 saat ideal. Yoğun günde bile en az aralıklı tekrar + 1 video (40 dk).</li>
    <li><b>Kelime her şeydir.</b> YDS'de soruların çoğunu, cümledeki kelimeleri bilmeden çözemezsin. Tekrar kartlarını asla biriktirme.</li>
    <li><b>Grameri soru çözerek öğren.</b> Konuyu izle, sonra o konudan en az 20 YDS sorusu çöz (çıkmış sorular + soru bankası).</li>
    <li><b>Faz 3'ten itibaren her gün 2 paragraf oku.</b> Bilmediğin kelimeleri Çeviri ekranından listene ekle.</li>
    <li><b>Konuşma için:</b> Her gün 15 dk gölge konuşma (shadowing) yap. Ses kaydı al, 1 ay sonra ilk kaydınla karşılaştır.</li>
    <li><b>Deneme analizi:</b> Denemeden çok analiz önemli. Her yanlış için "neden?" diye sor ve not al.</li>
    <li>Basılı kaynak önerisi: bir YDS gramer kitabı, bir YDS kelime kitabı ve çıkmış sorular. Hangi yayınevi olduğu çok önemli değil, <b>bitirmek</b> önemli.</li></ul></div>`);
};

/* ================= AYARLAR ================= */
VIEWS.settings = () => {
  const s = ST.settings;
  const vopts = VOICES.map(v => `<option value="${esc(v.name)}" ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('');
  render(`<h1>Ayarlar</h1>
  <div class="card"><h2>Plan</h2>
    <label class="f">Başlangıç tarihi (Gün 1)</label><input type="date" id="sStart" value="${s.start}">
    <label class="f">YDS sınav tarihi</label><input type="date" id="sExam" value="${s.exam}">
    <p class="small mute">Gün numarası başlangıç tarihine göre otomatik hesaplanır. Ara verdiysen başlangıç tarihini ileri alarak planı kaydırabilirsin.</p></div>
  <div class="card"><h2>Ses</h2>
    <label class="f">İngilizce ses</label><select id="sVoice"><option value="">Otomatik (en-US)</option>${vopts}</select>
    <label class="f">Konuşma hızı: <span id="rateV">${s.rate}</span></label><input type="range" id="sRate" min="0.5" max="1.2" step="0.05" value="${s.rate}" oninput="$('#rateV').textContent=this.value" style="width:100%">
    <button class="btn sm" style="margin-top:8px" onclick="ST.settings.voice=$('#sVoice').value;ST.settings.rate=+$('#sRate').value;say('Hello! This is how I sound. Let\\'s learn English together.')">${ic('vol')} Sesi dene</button>
    <p class="small mute">Windows'ta daha doğal ses için Edge tarayıcısındaki "Microsoft ... Online (Natural)" seslerini seç.</p></div>
  ${CLOUD.inArtifact ? `<div class="card"><h2>Çeviri ve kayıt</h2>
    <p>Çeviriyi ve çeviri değerlendirmesini <b>Claude</b> yapıyor; DeepL anahtarına gerek yok.</p>
    <p>İlerlemen claude.ai hesabında sana özel bir alanda saklanır. Telefon ve bilgisayarda aynı bağlantıyı açtığında kaldığın yerden devam edersin. Durum: <b>${esc(CLOUD.status || '—')}</b></p>
    <button class="btn sm" onclick="saveSettings(true)">Kaydet ve çeviriyi dene</button><span id="tTest" class="small" style="margin-left:8px"></span></div>`
    : `<div class="card"><h2>Çeviri servisi</h2>
    <label><input type="radio" name="prov" value="mymemory" ${s.provider !== 'deepl' ? 'checked' : ''}> MyMemory: ücretsiz, anahtar gerekmez (günlük ~5000 karakter)</label><br>
    <label><input type="radio" name="prov" value="deepl" ${s.provider === 'deepl' ? 'checked' : ''}> DeepL: daha kaliteli; ücretsiz API anahtarı gerekir</label>
    <label class="f">DeepL API anahtarı</label><input type="password" id="sKey" value="${esc(s.deeplKey)}" placeholder="xxxxxxxx-xxxx-...:fx">
    <p class="small mute">Ücretsiz anahtarı <a href="https://www.deepl.com/pro-api" target="_blank" rel="noopener">deepl.com/pro-api</a> adresinden alabilirsin ("DeepL API Free", ayda 500.000 karakter). DeepL, <b>Android uygulamasında</b> ve bilgisayarda <b>baslat.bat</b> ile açınca çalışır (tarayıcıda doğrudan çağrılamaz). Anahtar sadece bu cihazda saklanır.</p>
    <button class="btn sm" onclick="saveSettings(true)">Kaydet ve çeviriyi dene</button><span id="tTest" class="small" style="margin-left:8px"></span></div>`}
  ${notifSettingsHTML()}
  <div class="card"><h2>Yedekleme</h2><p class="small mute">${CLOUD.inArtifact ? 'İlerlemen bulutta duruyor; yine de ara sıra yedek almak iyi olur. Bilgisayardaki yerel sürümden aldığın yedeği buraya yükleyerek ilerlemeni taşıyabilirsin.' : 'İlerlemen bu cihazda saklanır. Cihaz değiştirirken yedeği al ve yeni yerde yükle.'}</p>
    <div class="row"><button class="btn" onclick="exportData()">⬇️ Yedeği indir</button>
    <label class="btn">⬆️ Yedeği yükle<input type="file" accept=".json,application/json" style="display:none" onchange="importData(this.files[0])"></label>
    <button class="btn bad" id="resetBtn" onclick="resetData()">Her şeyi sıfırla</button></div>
    <div id="bakOut"></div>
    <details style="margin-top:10px"><summary class="small">Yedeği yapıştırarak yükle</summary>
      <textarea id="bakIn" placeholder="Yedek metnini buraya yapıştır" style="min-height:80px;margin-top:6px"></textarea>
      <button class="btn sm" style="margin-top:6px" onclick="importText($('#bakIn').value)">Yapıştırdığımı yükle</button></details></div>
  <div class="card small mute">Sürüm: <b>${NATIVE && UPD.cur ? 'v1.' + UPD.cur + ' · ' : ''}${esc(BUILD.startsWith('__') ? 'geliştirme' : BUILD)}</b>
    ${NATIVE ? (UPD.latest > UPD.cur ? ` · <b style="color:var(--warn)">yeni sürüm hazır: v1.${UPD.latest}</b>` : ' · Uygulama açılışta yeni sürüm olup olmadığına bakar.') : ''}
    <div class="row" style="margin-top:6px">${NATIVE ? `<button class="btn sm" onclick="checkUpdate(true)">🔄 Güncellemeleri kontrol et</button>` : ''}${linkBtn(NATIVE && UPD.latest > UPD.cur ? 'Yeni sürümü indir' : 'Android APK indir', APK_URL)}${linkBtn('GitHub sayfası', REPO)}</div></div>
  <button class="btn pri" onclick="saveSettings()">💾 Kaydet</button>`);
};
async function saveSettings(test) {
  const s = ST.settings;
  s.start = $('#sStart').value || s.start; s.exam = $('#sExam').value || s.exam;
  s.voice = $('#sVoice').value; s.rate = +$('#sRate').value;
  const pr = document.querySelector('input[name=prov]:checked'); if (pr) s.provider = pr.value;
  const key = $('#sKey'); if (key) s.deeplKey = key.value.trim();
  notifReadSettings();
  s.upd = Date.now();
  save(); updateHeader(); toast('Kaydedildi ✓');
  if (test) { const el = $('#tTest'); el.textContent = 'Deneniyor...'; try { el.textContent = '✅ "Good morning" → ' + await translate('Good morning', 'en', 'tr'); } catch (e) { el.textContent = '⚠️ ' + e.message; } }
}
async function exportData() {
  const json = JSON.stringify(Object.assign({}, ST, { settings: Object.assign({}, ST.settings, { deeplKey: '' }) }), null, 1);
  const filename = 'yds60-yedek-' + isoToday() + '.json';
  if (CLOUD.inArtifact || NATIVE) {   // bağlantıda platform üzerinden; uygulamada dosya indirilemez → kopyala
    if (CLOUD.dl) { try { await CLOUD.dl.save({ filename, data: json }); return; } catch (e) { /* aşağıdaki yedeğe düş */ } }
    $('#bakOut').innerHTML = `<p class="small">Yedek metni aşağıda. <b>Kopyala</b> ve kendine mesaj/not olarak kaydet; geri yüklerken "Yedeği yapıştırarak yükle" bölümüne yapıştır.</p>
      <textarea id="bakTxt" readonly style="min-height:120px">${esc(json)}</textarea>
      <button class="btn sm pri" style="margin-top:6px" onclick="copyBackup()">📋 Kopyala</button>`;
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  a.download = filename; a.click();
}
async function copyBackup() {
  const t = $('#bakTxt');
  try { await navigator.clipboard.writeText(t.value); toast('Kopyalandı ✓'); }
  catch (e) { t.focus(); t.select(); toast('Metni seçtim, uzun basıp kopyala'); }
}
function importText(txt) {
  try {
    const o = JSON.parse(txt); if (!o.settings || !o.srs) throw 0;
    o.settings.upd = Date.now();
    Object.values(o.srs).forEach(c => { c.t = Date.now(); });   // yüklenen yedek en güncel sayılsın
    loadState(o); save(); toast('Yedek yüklendi ✓'); App.go('today');
  } catch (e) { toast('Geçersiz yedek'); }
}
function importData(f) {
  if (!f) return;
  const r = new FileReader();
  r.onload = () => importText(r.result);
  r.readAsText(f);
}
function resetData() {   // bağlantıda confirm() çalışmaz: iki adımlı onay
  const b = $('#resetBtn');
  if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Emin misin? Tüm ilerleme silinir, tekrar bas'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Her şeyi sıfırla'; } }, 5000); return; }
  const old = Object.keys(ST.srs).map(id => id[0] === 'c' ? 'srsc' : 'srs' + Math.floor(+id / 250));
  try { localStorage.removeItem(KEY); } catch (e) { }
  ST = DEFAULTS(); ST.settings.upd = Date.now();
  if (CLOUD.col) [...new Set(old)].forEach(id => { delete SYNC.sent[id]; CLOUD.col.doc(id).delete().catch(() => { }); });
  save(); toast('Sıfırlandı'); App.go('today');
}

/* ================= BAŞLAT ================= */
try { if (!localStorage.getItem(KEY)) save(); } catch (e) { }   // ilk açılışta başlangıç tarihini bugün olarak kaydet
{ const v = new URLSearchParams(location.search).get('v'); App.go(v && VIEWS[v] ? v : 'today'); }   // ?v=learn gibi doğrudan ekran açma
// Android geri tuşu: önce Bugün ekranına dön, oradaysan uygulamadan çık
const _capApp = plugin('App');
if (_capApp) _capApp.addListener('backButton', () => {
  if (App.view !== 'today' || viewDay) { viewDay = null; App.go('today'); } else _capApp.exitApp();
});
/* Güncelleme kontrolü: uygulama açılınca (ve arka plandan dönünce) GitHub Releases'teki son sürüme bakar.
   Yeni sürüm varsa Bugün ekranında "Güncelle" düğmesi çıkar; APK indirilip üzerine kurulur. */
async function checkUpdate(manual) {
  if (!NATIVE || !_capApp) return;
  try {
    if (!UPD.cur) { const info = await _capApp.getInfo(); UPD.cur = parseInt(info.build, 10) || 0; }
    let last = 0; try { last = +localStorage.getItem('yds60_updcheck') || 0; } catch (e) { }
    if (!manual && Date.now() - last < 3 * 3600e3) {   // GitHub sınırı için en fazla 3 saatte bir sor
      try { UPD.latest = +localStorage.getItem('yds60_updlatest') || 0; } catch (e) { }
    } else {
      const r = await fetch(REPO.replace('https://github.com/', 'https://api.github.com/repos/') + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) throw new Error('GitHub ' + r.status);
      const j = await r.json();
      UPD.latest = parseInt(String(j.tag_name || '').split('.').pop(), 10) || 0;
      try { localStorage.setItem('yds60_updcheck', String(Date.now())); localStorage.setItem('yds60_updlatest', String(UPD.latest)); } catch (e) { }
    }
    if (UPD.latest > UPD.cur) { if (manual) toast('Yeni sürüm var: v1.' + UPD.latest); }
    else if (manual) toast('Uygulaman güncel ✓ (v1.' + UPD.cur + ')');
    if (App.view === 'today' || (manual && App.view === 'settings')) VIEWS[App.view](App.arg);
  } catch (e) { if (manual) toast('Güncelleme kontrol edilemedi; internet bağlantını kontrol et'); }
}
if (_capApp) { checkUpdate(); _capApp.addListener('resume', () => checkUpdate()); }
