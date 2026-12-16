'use strict';
/* ================= BİLDİRİMLER (yalnızca Android uygulamasında) =================
   1) Akşam hatırlatması: seçilen saatte, önümüzdeki 7 gün için (o günün konusuyla). Bugünün görevleri bittiyse bugünkü atlanır.
   2) Yanlış kelimeler: bilemediğin kelimelerin bekleme süresi (10 dk) dolunca "şimdi sor" bildirimi.
   Bildirime dokununca ilgili ekran açılır. Her kayıttan sonra (birkaç sn gecikmeyle) zamanlama yenilenir. */
const NOTIF = { pl: null, perm: 'unknown', exact: 'unknown', timer: null, ch: 'yds60' };
const NID_EVE = 1001, NID_WRONG = 2001;

function localIso(dt) { const d = new Date(dt); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
function dayForIso(iso) { return Math.min(TOTAL_DAYS, Math.max(1, diffDays(ST.settings.start, iso) + 1)); }

async function notifInit() {
  const LN = plugin('LocalNotifications');
  if (!LN) return;
  NOTIF.pl = LN;
  try {
    await LN.createChannel({ id: NOTIF.ch, name: 'Çalışma hatırlatmaları', description: 'Akşam hatırlatması ve yanlış kelimelerin tekrar zamanı', importance: 4, visibility: 1, vibration: true });
  } catch (e) { /* kanal zaten var */ }
  Promise.resolve(LN.addListener('localNotificationActionPerformed', a => {
    const v = a && a.notification && a.notification.extra && a.notification.extra.view;
    viewDay = null; App.go(v && VIEWS[v] ? v : 'today');
  })).catch(() => { });
  try {
    let p = await LN.checkPermissions();
    if (/prompt/.test(p.display) && !ST.settings.notifAsked) {   // ilk açılışta bir kez izin iste
      ST.settings.notifAsked = true; save();
      p = await LN.requestPermissions();
    }
    NOTIF.perm = p.display;
    const ex = await LN.checkExactNotificationSetting().catch(() => null);
    NOTIF.exact = ex ? ex.exact_alarm : 'unknown';
  } catch (e) { NOTIF.perm = 'error'; }
  notifSchedule();
}
// core.js save() bunu çağırır: art arda kayıtları tek zamanlamada topla
function notifChanged() { if (!NOTIF.pl) return; clearTimeout(NOTIF.timer); NOTIF.timer = setTimeout(notifSchedule, 2500); }

function eveningBody(i, d) {
  if (i === 0) {
    const tasks = tasksOf(d), left = tasks.filter(t => !isDone(d, t.key)).length, due = srsDue().length;
    return `${left} görev kaldı${due ? ` · ${due} kelime tekrar bekliyor` : ''}. 20 dakikan bile fark yaratır.`;
  }
  const k = PLAN[d - 1], n = wordsOfDay(d).length;
  if (k === 'D') return `Gün ${d}: Deneme günü. Süre tutarak çöz, sonra yanlışlarına bak.`;
  if (k === 'R') return `Gün ${d}: Haftalık tekrar. Bu haftanın kelimeleri ve konuları seni bekliyor.`;
  return `Gün ${d}: ${dayTitle(d)}${n ? ` + ${n} yeni kelime` : ''}. Tekrarların da hazır.`;
}
async function notifSchedule() {
  const LN = NOTIF.pl;
  if (!LN || NOTIF.perm !== 'granted') return;
  const s = ST.settings, list = [], now = Date.now();
  try { await LN.cancel({ notifications: [...Array(7)].map((_, i) => ({ id: NID_EVE + i })).concat([{ id: NID_WRONG }]) }); } catch (e) { }
  if (s.remind !== false) {
    const [hh, mm] = String(s.remindAt || '20:00').split(':').map(Number);
    for (let i = 0; i < 7; i++) {
      const at = new Date(); at.setDate(at.getDate() + i); at.setHours(hh || 0, mm || 0, 0, 0);
      if (at.getTime() <= now + 30e3) continue;
      const d = dayForIso(localIso(at));
      if (i === 0 && tasksOf(d).every(t => isDone(d, t.key))) continue;   // bugünkü görevler bitti: rahatsız etme
      list.push({ id: NID_EVE + i, channelId: NOTIF.ch, title: i === 0 ? 'Çalışma vakti 📚' : 'YDS60 · Bugünün planı', body: eveningBody(i, d),
        schedule: { at, allowWhileIdle: true }, extra: { view: 'today' }, autoCancel: true });
    }
  }
  if (s.remindWrong !== false) {
    const w = srsWaiting();
    if (w.length) {
      const first = ST.srs[w[0]].at, ready = w.filter(id => ST.srs[id].at <= first + 2 * 60e3);
      const names = ready.slice(0, 3).map(id => getWord(id).en).join(', ') + (ready.length > 3 ? '…' : '');
      list.push({ id: NID_WRONG, channelId: NOTIF.ch, title: '⏰ Yanlış kelimelerin hazır', body: `Tekrar sorma zamanı: ${names}. Hadi hatırlayalım!`,
        schedule: { at: new Date(first), allowWhileIdle: true }, extra: { view: 'review' }, autoCancel: true });
    }
  }
  if (list.length) { try { await LN.schedule({ notifications: list }); } catch (e) { /* izin geri alınmış olabilir */ } }
  return list;
}
async function notifAsk() {
  const LN = NOTIF.pl; if (!LN) return;
  try { const p = await LN.requestPermissions(); NOTIF.perm = p.display; } catch (e) { }
  if (NOTIF.perm === 'granted') { toast('Bildirimler açık ✓'); notifSchedule(); }
  else toast('İzin verilmedi. Telefon Ayarları > Uygulamalar > YDS60 > Bildirimler\'den açabilirsin.');
  if (App.view === 'settings') VIEWS.settings();
}
async function notifExact() {
  const LN = NOTIF.pl; if (!LN) return;
  try { const r = await LN.changeExactNotificationSetting(); NOTIF.exact = r.exact_alarm; } catch (e) { }
  notifSchedule();
  if (App.view === 'settings') VIEWS.settings();
}
async function notifTest() {
  const LN = NOTIF.pl; if (!LN) return;
  if (NOTIF.perm !== 'granted') return notifAsk();
  try {
    await LN.schedule({ notifications: [{ id: 3001, channelId: NOTIF.ch, title: 'YDS60 deneme bildirimi', body: 'Bildirimler çalışıyor 👍 Dokunursan Bugün ekranı açılır.', schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true }, extra: { view: 'today' }, autoCancel: true }] });
    toast('5 saniye içinde deneme bildirimi gelecek');
  } catch (e) { toast('Bildirim kurulamadı'); }
}
function notifSettingsHTML() {
  if (!NATIVE) return '';
  const s = ST.settings, granted = NOTIF.perm === 'granted';
  return `<div class="card"><h2>Bildirimler</h2>
    ${granted ? '' : `<div class="note warn small">Bildirim izni kapalı. <button class="btn sm pri" onclick="notifAsk()">İzin ver</button><div>İzin penceresi çıkmazsa: Telefon Ayarları > Uygulamalar > YDS60 > Bildirimler.</div></div>`}
    <label class="tg"><input type="checkbox" id="nEve" ${s.remind !== false ? 'checked' : ''}> Akşam hatırlatması</label>
    <div class="row" style="margin:-4px 0 6px 32px"><span class="small mute">Saat</span><input type="time" id="nAt" value="${esc(s.remindAt || '20:00')}" style="width:auto"></div>
    <label class="tg"><input type="checkbox" id="nWrong" ${s.remindWrong !== false ? 'checked' : ''}> Yanlış kelimelerin tekrar zamanı gelince haber ver</label>
    <p class="small mute">Bugünün görevlerini bitirdiysen akşam hatırlatması o gün gelmez.${NOTIF.exact !== 'granted' && NOTIF.exact !== 'unknown' ? ' Android pil tasarrufu için bildirimi birkaç dakika geciktirebilir.' : ''}</p>
    <div class="row">${granted ? `<button class="btn sm" onclick="notifTest()">Deneme bildirimi gönder</button>` : ''}
      ${NOTIF.exact !== 'granted' && NOTIF.exact !== 'unknown' ? `<button class="btn sm" onclick="notifExact()">Tam zamanında gelsin (izin)</button>` : ''}</div></div>`;
}
function notifReadSettings() {
  const e = $('#nEve'); if (!e) return;
  ST.settings.remind = e.checked;
  ST.settings.remindWrong = $('#nWrong').checked;
  ST.settings.remindAt = $('#nAt').value || '20:00';
}
if (NATIVE) {
  notifInit();
  const ap = plugin('App');
  if (ap) ap.addListener('resume', () => notifSchedule());
}
