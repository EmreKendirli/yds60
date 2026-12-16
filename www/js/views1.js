'use strict';
/* ================= YÖNLENDİRME ================= */
const App = {
  view: 'today', arg: null, key: null,
  go(v, arg) {
    this.view = v; this.arg = arg; this.key = null;
    if (window.speechSynthesis) speechSynthesis.cancel();
    const navV = v === 'topic' ? 'today' : v;
    document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.view === navV));
    (VIEWS[v] || VIEWS.today)(arg);
    updateHeader();
    window.scrollTo(0, 0);
  }
};
const VIEWS = {};
function render(h) { $('#view').innerHTML = h; }
function updateHeader() {
  const d = curDay();
  $('#dayBadge').textContent = `Gün ${d} / ${TOTAL_DAYS}` + (viewDay && viewDay !== realDay() ? ' · göz atılıyor' : '');
  $('#dueBadge').textContent = `🔁 ${srsDue().length} tekrar`;
  $('#streakBadge').textContent = `🔥 ${streak()} gün seri`;
}
function markDone(d, key, val = true) { ST.done[d] = ST.done[d] || {}; ST.done[d][key] = val; save(); }
function isDone(d, key) { return !!(ST.done[d] && ST.done[d][key]); }
document.addEventListener('keydown', e => { if (App.key && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) App.key(e); });
function linkBtn(label, url) { return `<a class="btn sm yt" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`; }

/* ================= GÜNÜN GÖREVLERİ ================= */
function dayTitle(d) {
  const k = PLAN[d - 1];
  if (k === 'R') return 'Haftalık tekrar';
  if (k === 'D') return 'Deneme günü';
  return TOPICS[k] ? TOPICS[k].title : '';
}
function weekTopics(d) { return [...new Set(PLAN.slice(Math.max(0, d - 7), d - 1).filter(k => TOPICS[k]))]; }
function tasksOf(d) {
  const k = PLAN[d - 1], tp = TOPICS[k], phIdx = PHASES.indexOf(phaseOf(d)) + 1;
  const words = wordsOfDay(d), T = [];
  if (words.length) T.push({ key: 'words', icon: '📚', title: `${words.length} yeni kelime öğren`, desc: 'Her kelimeyi dinle, 3 kez sesli tekrar et, örnek cümleyi oku. Kelimeler otomatik olarak tekrar listene eklenir.', btn: ['Kelimelere başla', `App.go('learn',${d})`] });
  T.push({ key: 'review', icon: '🔁', title: 'Aralıklı tekrar', desc: `Bugün <b>${srsDue().length}</b> kart tekrar bekliyor. Bildiğin kelime seyrek, bilmediğin sık sorulur.`, btn: ['Tekrara başla', `App.go('review')`] });
  if (tp) {
    T.push({ key: 'grammar', icon: '📖', title: `Konu: ${tp.title}`, desc: 'Önce konu anlatımını oku, sonra aşağıdaki videolardan birini izle (20-30 dk). Not al.', btn: ['Konuyu aç', `App.go('topic','${tp.id}')`], links: [['Türkçe konu anlatımı', yt(tp.yt)], ['İngilizce anlatım', yt(tp.yten)], ['Hocalara Geldik', yt('Hocalara Geldik ' + tp.yten)]] });
    T.push({ key: 'build', icon: '🧩', title: 'Cümle kur ve çevir (5 cümle)', desc: 'Karışık kelimelerden doğru İngilizce cümleyi kur, sonra Türkçeye çevir.', btn: ['Cümle kur', `App.go('build','${tp.id}')`] });
  }
  if (k === 'R') {
    const wt = weekTopics(d).map(id => TOPICS[id].title).join(', ');
    T.push({ key: 'weekly', icon: '🗓️', title: 'Haftalık tekrar testi', desc: `Bu haftanın kelimeleri + konular: ${esc(wt)}`, btn: ['Teste başla', `App.go('test',{kind:'week',day:${d}})`] });
    T.push({ key: 'notes', icon: '✍️', title: 'Haftanın konu notlarını baştan oku', desc: 'Plan ekranından bu haftanın konularını açıp örnek cümleleri sesli oku.', btn: ['Plana git', `App.go('plan')`] });
  }
  if (k === 'D') {
    T.push({ key: 'exam', icon: '🏁', title: 'Deneme sınavı (ÖSYM çıkmış sorular)', desc: d >= 99 ? 'Tam deneme: 80 soru, 180 dakika, süre tut. Sonra her yanlışın sebebini yaz (kelime mi, gramer mi, dikkat mi?).' : 'Yarım deneme: 40 soru, 90 dakika. Yanlışlarını analiz et.', links: [['ÖSYM YDS çıkmış sorular', 'https://www.google.com/search?q=' + encodeURIComponent('ÖSYM YDS çıkmış sorular ve cevap anahtarı')], ['YDS deneme çözüm videoları', yt('YDS deneme çözümü')]] });
    T.push({ key: 'mock', icon: '📝', title: 'Uygulama içi mini deneme (40 soru)', desc: 'Şimdiye kadarki tüm kelimeler ve konulardan karışık.', btn: ['Başla', `App.go('test',{kind:'mock',day:${d}})`] });
  } else {
    T.push({ key: 'test', icon: '📝', title: 'Mini test', desc: 'Bugünün kelimeleri + eski kelimeler + konu soruları.', btn: ['Teste başla', `App.go('test',{kind:'day',day:${d}})`] });
  }
  const rt = ROUTINES[k === 'D' && d >= 99 ? 4 : phIdx];
  T.push({ key: 'listen', icon: '🎧', title: rt.title, desc: rt.text, links: rt.links.map(([t, q]) => [t, yt(q)]) });
  T.push({ key: 'speak', icon: '🎤', title: 'Telaffuz: kelimeleri ve cümleleri sesli söyle', desc: 'Mikrofona söyle, uygulama ne kadar doğru söylediğini puanlasın (Chrome/Edge).', btn: ['Telaffuz çalış', `App.go('speak',${d})`] });
  return T;
}

/* ================= BUGÜN ================= */
function shiftDay(n) { viewDay = Math.min(TOTAL_DAYS, Math.max(1, curDay() + n)); if (viewDay === realDay()) viewDay = null; App.go('today'); }
VIEWS.today = () => {
  const d = curDay(), ph = phaseOf(d), st = srsStats(), tasks = tasksOf(d);
  const doneN = tasks.filter(t => isDone(d, t.key)).length;
  const examLeft = diffDays(isoToday(), ST.settings.exam);
  const last = ST.tests[ST.tests.length - 1];
  const learnedWords = Object.keys(ST.srs).length;
  let h = `<div class="row" style="justify-content:space-between;align-items:flex-start">
    <div><h1>Gün ${d}: ${esc(dayTitle(d))}</h1><div class="mute">${fmtDate(dateOfDay(d))} · ${ph.name}</div></div>
    <div class="row"><button class="btn sm" onclick="shiftDay(-1)" ${d <= 1 ? 'disabled' : ''}>◀ Önceki gün</button>
    ${viewDay ? `<button class="btn sm pri" onclick="viewDay=null;App.go('today')">Bugüne dön</button>` : ''}
    <button class="btn sm" onclick="shiftDay(1)" ${d >= TOTAL_DAYS ? 'disabled' : ''}>Sonraki gün ▶</button></div></div>
  <p class="note">🎯 <b>${ph.name}:</b> ${ph.goal}</p>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="stat"><b>${examLeft >= 0 ? examLeft : '—'}</b><span>sınava kalan gün</span></div>
    <div class="stat"><b>${learnedWords}</b><span>öğrenilen kelime</span></div>
    <div class="stat"><b>${st.mastered}</b><span>kalıcı kelime (21+ gün)</span></div>
    <div class="stat"><b>${last ? Math.round(100 * last.score / last.total) + '%' : '—'}</b><span>son test başarısı</span></div>
  </div>
  <div class="card"><div class="row" style="justify-content:space-between"><h2>Bugünün görevleri</h2><span class="mute">${doneN} / ${tasks.length} tamam</span></div>
  <div class="progress" style="margin-bottom:8px"><i style="width:${100 * doneN / tasks.length}%"></i></div>`;
  h += tasks.map(t => `<div class="task ${isDone(d, t.key) ? 'done' : ''}">
      <input type="checkbox" ${isDone(d, t.key) ? 'checked' : ''} onchange="markDone(${d},'${t.key}',this.checked);App.go('today')">
      <div class="body"><div class="ttl">${t.icon} ${esc(t.title)}</div>
      ${t.desc ? `<div class="mute small">${t.desc}</div>` : ''}
      <div class="row" style="margin-top:6px">${t.btn ? `<button class="btn sm pri" onclick="${t.btn[1]}">${t.btn[0]}</button>` : ''}${(t.links || []).map(([a, u]) => linkBtn(a, u)).join('')}</div></div></div>`).join('');
  h += `</div>
  <div class="card small mute">⏱️ <b>Günlük öneri (~3 saat):</b> Kelime 40 dk · Tekrar 20 dk · Konu + video 45 dk · Cümle kur 15 dk · Test 20 dk · Dinleme/konuşma 30 dk.
  Hafta sonu yetişemediğin görevleri tamamla. Bir günü kaçırırsan panik yapma, Plan ekranından o güne dönüp telafi et.</div>`;
  if (NATIVE && UPD.latest > UPD.cur) h = `<div class="note warn">📲 <b>Yeni sürüm hazır (v1.${UPD.latest}).</b> <a class="btn sm pri" href="${APK_URL}" target="_blank" rel="noopener">Güncelle</a><br><span class="small">İnen dosyayı aç ve "Güncelle"ye bas; ilerlemen silinmez.</span></div>` + h;
  if (doneN === tasks.length) h = `<div class="note ok">🎉 Bugünün tüm görevlerini bitirdin. Harika gidiyorsun!</div>` + h;
  render(h);
};

/* ================= KONU ANLATIMI ================= */
VIEWS.topic = id => {
  const t = TOPICS[id]; if (!t) return App.go('today');
  const d = curDay();
  render(`<button class="btn sm" onclick="App.go('today')">← Bugün</button>
  <div class="card" style="margin-top:10px"><h1>${esc(t.title)}</h1>
    <div class="row" style="margin:8px 0 12px">${linkBtn('Türkçe konu anlatımı', yt(t.yt))}${linkBtn('İngilizce anlatım', yt(t.yten))}${linkBtn('Hocalara Geldik', yt('Hocalara Geldik ' + t.yten))}${linkBtn('YDS soru çözümü', yt('YDS ' + t.yten + ' soru çözümü'))}</div>
    <div class="explain">${t.html}</div></div>
  <div class="card"><h2>Örnek cümleler</h2><p class="mute small">Her cümleyi dinle ve sesli tekrar et (shadowing).</p>
    ${t.s.map(([en, tr]) => `<div class="task"><div class="body"><b>${esc(en)}</b><div class="mute">${esc(tr)}</div></div>${speakBtn(en)} <button class="btn sm" onclick="say(${jsq(en)},0.65)">🐢</button></div>`).join('')}</div>
  <div class="row">
    <button class="btn pri" onclick="App.go('test',{kind:'topic',topic:'${id}'})">📝 Konu testi (${t.q.length} soru)</button>
    <button class="btn" onclick="App.go('build','${id}')">🧩 Cümle kur</button>
    <button class="btn ok" onclick="markDone(${d},'grammar');toast('Konu tamamlandı ✓');App.go('today')">✓ Konuyu çalıştım</button>
  </div>`);
};

/* ================= YENİ KELİMELER ================= */
VIEWS.learn = arg => {
  const d = typeof arg === 'number' ? arg : curDay();
  const words = wordsOfDay(d);
  if (!words.length) {
    render(`<div class="card"><h2>Bugün yeni kelime yok</h2><p>Deneme kampında (gün 99-120) yeni kelime verilmiyor. Bu dönemde aralıklı tekrar ve zorlandığın kelimelere odaklan.</p>
    <div class="row"><button class="btn pri" onclick="App.go('review')">Tekrara git</button><button class="btn" onclick="App.go('test',{kind:'weak'})">Zorlandığım kelimeler testi</button></div></div>`);
    return;
  }
  App.L = { d, words, i: 0, show: false, mode: 'card' };
  learnRender();
  say(words[0].en);
};
function learnRender() {
  const L = App.L;
  if (L.mode === 'list') {
    App.key = null;
    render(`<div class="row" style="justify-content:space-between"><h2>Gün ${L.d} · ${L.words.length} kelime</h2><button class="btn sm" onclick="App.L.mode='card';learnRender()">Kart görünümü</button></div>
    <div class="wlist">${L.words.map(w => `<div class="witem"><b onclick="say(${jsq(w.en)})">🔊 ${esc(w.en)}</b><div>${esc(w.tr)}</div><div class="mute small">${esc(w.ex)}</div></div>`).join('')}</div>
    <p><button class="btn pri" onclick="learnAddAll()">Hepsini tekrar listeme ekle</button></p>`);
    return;
  }
  if (L.i >= L.words.length) {
    App.key = null;
    markDone(L.d, 'words'); ST.learned[L.d] = true; save();
    render(`<div class="card flash"><div class="w">✅</div><h2>Gün ${L.d} kelimeleri tamam!</h2>
    <p class="mute">${L.words.length} kelime tekrar listene eklendi. Yarından itibaren aralıklı tekrar ekranında karşına çıkacaklar.</p>
    <div class="row" style="justify-content:center"><button class="btn pri" onclick="App.go('test',{kind:'day',day:${L.d}})">📝 Hemen mini test</button>
    <button class="btn" onclick="App.go('speak',${L.d})">🎤 Telaffuz çalış</button><button class="btn" onclick="App.go('today')">Bugün</button></div></div>`);
    return;
  }
  const w = L.words[L.i];
  render(`<div class="row" style="justify-content:space-between"><h2>Gün ${L.d} kelimeleri</h2>
    <div class="row"><span class="mute">${L.i + 1} / ${L.words.length}</span><button class="btn sm" onclick="App.L.mode='list';learnRender()">Liste görünümü</button></div></div>
  <div class="progress"><i style="width:${100 * L.i / L.words.length}%"></i></div>
  <div class="card flash" style="margin-top:12px">
    <div class="w">${esc(w.en)}</div>
    <div class="row" style="justify-content:center">${speakBtn(w.en, 'Dinle')}<button class="btn sm" onclick="say(${jsq(w.en)},0.55)">🐢 Yavaş</button><button class="btn sm" onclick="App.go('speak',{text:${jsq(w.en)}})">🎤 Söyle</button></div>
    ${L.show ? `<div class="m">${esc(w.tr)}</div>
      ${w.ex ? `<div class="ex">"${esc(w.ex)}" ${speakBtn(w.ex)} <button class="btn sm" onclick="trInline(${jsq(w.ex)},'exTr')">🌐 Türkçesi</button></div><div id="exTr" class="mute"></div>` : ''}`
      : `<div><button class="btn pri" onclick="App.L.show=true;learnRender()">Anlamını göster <span class="kbd">Boşluk</span></button></div>`}
  </div>
  ${L.show ? `<div class="grid g2"><button class="btn" onclick="learnNext(false)">🆕 Yeni öğrendim <span class="kbd">1</span></button><button class="btn ok" onclick="learnNext(true)">✅ Zaten biliyordum <span class="kbd">2</span></button></div>` : ''}
  <p class="mute small">Yöntem: Dinle → 3 kez sesli tekrar et → anlamı tahmin et → kontrol et → örnek cümleyi sesli oku. Kısayollar: Boşluk göster, 1 veya 2 değerlendir, S dinle.</p>`);
  App.key = e => {
    if (e.code === 'Space') { e.preventDefault(); if (!L.show) { L.show = true; learnRender(); } }
    else if (L.show && e.key === '1') learnNext(false);
    else if (L.show && e.key === '2') learnNext(true);
    else if (e.key === 's' || e.key === 'S') say(w.en);
  };
}
function learnAdd(w, known) {
  if (ST.srs[w.id]) return;
  srsAdd(w.id);
  const c = ST.srs[w.id];
  if (known) { c.reps = 1; c.iv = 4; c.due = addDays(isoToday(), 4); }
  else c.due = addDays(isoToday(), 1);
  logToday('learn', 1);
}
function learnNext(known) {
  const L = App.L;
  learnAdd(L.words[L.i], known); save();
  L.i++; L.show = false; learnRender();
  if (L.i < L.words.length) say(L.words[L.i].en);
}
function learnAddAll() { App.L.words.forEach(w => learnAdd(w, false)); App.L.i = App.L.words.length; App.L.mode = 'card'; save(); learnRender(); }
async function trInline(text, elId, from = 'en', to = 'tr') {
  const el = document.getElementById(elId); if (!el) return;
  el.textContent = 'Çevriliyor...';
  try { el.textContent = '→ ' + await translate(text, from, to); } catch (e) { el.textContent = '⚠️ ' + e.message; }
}

/* ================= ARALIKLI TEKRAR ================= */
function nextIv(c, q) {
  if (q === 0) return 0;
  if (c.reps === 0) return q === 3 ? 3 : 1;
  if (c.reps === 1) return q === 1 ? 2 : q === 2 ? 4 : 6;
  return Math.max(c.iv + 1, Math.round(c.iv * (q === 1 ? 1.2 : q === 2 ? c.ef : c.ef * 1.3)));
}
VIEWS.review = () => {
  App.R = { q: shuffle(srsDue()), show: false, done: 0 };
  reviewRender();
};
function reviewRender() {
  const R = App.R, dir = ST.settings.revDir || 'en';
  if (!R.q.length) {
    App.key = null;
    if (R.done > 0 || Object.keys(ST.srs).length) markDone(realDay(), 'review');
    render(`<div class="card flash"><div class="w">🎉</div><h2>${R.done ? 'Bugünlük tekrar bitti!' : 'Şu an tekrar bekleyen kart yok'}</h2>
    <p class="mute">${R.done ? R.done + ' kart tekrar edildi. ' : ''}${Object.keys(ST.srs).length ? 'Yarın yeni kartlar gelecek.' : 'Önce Yeni Kelimeler ekranından kelime öğren.'}</p>
    <div class="row" style="justify-content:center"><button class="btn pri" onclick="App.go('today')">Bugün ekranı</button>
    <button class="btn" onclick="App.go('test',{kind:'weak'})">Zorlandığım kelimelerden test</button></div></div>`);
    updateHeader(); return;
  }
  const id = R.q[0], w = getWord(id), c = ST.srs[id];
  const front = dir === 'en' ? w.en : w.tr, back = dir === 'en' ? w.tr : w.en;
  const btns = [[0, 'Bilemedim', 'bad'], [1, 'Zor', ''], [2, 'İyi', 'pri'], [3, 'Kolay', 'ok']];
  render(`<div class="row" style="justify-content:space-between"><h2>Aralıklı tekrar</h2>
    <div class="row"><span class="mute">Kalan: ${R.q.length} · Yapılan: ${R.done}</span>
    <button class="btn sm" onclick="ST.settings.revDir='${dir === 'en' ? 'tr' : 'en'}';save();reviewRender()">Yön: ${dir === 'en' ? 'İngilizce → Türkçe' : 'Türkçe → İngilizce'} ⇄</button></div></div>
  <div class="card flash">
    <div class="w">${esc(front)}</div>
    ${dir === 'en' ? `<div>${speakBtn(w.en)}</div>` : ''}
    ${R.show ? `<div class="m">${esc(back)}</div>${dir === 'tr' ? `<div>${speakBtn(w.en)}</div>` : ''}
      ${w.ex ? `<div class="ex">"${esc(w.ex)}" ${speakBtn(w.ex)}</div>` : ''}
      <div class="mute small">${dayOfWord(id) ? 'Gün ' + dayOfWord(id) + ' kelimesi' : 'Kendi eklediğin kelime'} · ${c.lapses ? c.lapses + ' kez unutuldu' : 'hiç unutulmadı'}</div>`
      : `<div><button class="btn pri" onclick="App.R.show=true;reviewRender()">Cevabı göster <span class="kbd">Boşluk</span></button></div>`}
  </div>
  ${R.show ? `<div class="rate">${btns.map(([q, l, cls], i) => `<button class="btn ${cls}" onclick="reviewRate(${q})">${l} <small>${q === 0 ? 'bugün tekrar' : nextIv(c, q) + ' gün sonra'} · ${i + 1}</small></button>`).join('')}</div>` : ''}
  <p class="mute small">Dürüst ol: Hemen hatırlamadıysan "Zor" ya da "Bilemedim" seç. Sistem zor kelimeleri daha sık sorar.</p>`);
  if (dir === 'en' && !R.show) say(w.en);
  App.key = e => {
    if (e.code === 'Space') { e.preventDefault(); if (!R.show) { R.show = true; reviewRender(); } }
    else if (R.show && ['1', '2', '3', '4'].includes(e.key)) reviewRate(+e.key - 1);
  };
}
function reviewRate(q) {
  const R = App.R, id = R.q.shift();
  srsRate(id, q);
  R.done++;
  if (q === 0) R.q.push(id);   // bilemediysen bu oturumda tekrar gelir
  R.show = false;
  reviewRender(); updateHeader();
}
