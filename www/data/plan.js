'use strict';
/* 120 günlük plan. R = haftalık tekrar günü, D = deneme günü */
const PLAN = (
  // Faz 1 · Temel (Gün 1-28)
  't01,t02,t02,t03,t04,t05,R,' +
  't06,t06,t07,t07,t08,t09,R,' +
  't10,t11,t11,t12,t12,t13,R,' +
  't14,t15,t16,t16,t17,t17,R,' +
  // Faz 2 · YDS Grameri (Gün 29-70)
  't18,t18,t18,t19,t20,t20,R,' +
  't21,t22,t22,t23,t23,t24,R,' +
  't25,t25,t25,t26,t27,t27,R,' +
  't27,t28,t28,t28,t29,t30,R,' +
  't30,t31,t31,t31,t32,t33,R,' +
  't34,t34,t35,t35,t35,t36,D,' +
  // Faz 3 · YDS Soru Tipleri (Gün 71-98)
  't37,t37,t38,t39,t39,t40,R,' +
  't41,t41,t42,t42,t42,t40,D,' +
  't43,t44,t44,t45,t46,t47,D,' +
  't42,t35,t22,t28,t31,t39,D,' +
  // Faz 4 · Deneme + Tekrar (Gün 99-120)
  'D,t35,t25,D,t28,t31,D,' +
  't22,t42,D,t37,t30,D,t39,' +
  't44,D,t33,t34,D,t46,D,D'
).split(',');

const PHASES = [
  { from: 1, to: 28, name: 'Faz 1 · Temel', goal: 'Sıfırdan temel gramer + en sık kullanılan 560 kelime. Kulağını İngilizceye alıştır.' },
  { from: 29, to: 70, name: 'Faz 2 · YDS Grameri', goal: 'YDS gramer sorularının tamamını oluşturan konular + 840 orta seviye/akademik kelime.' },
  { from: 71, to: 98, name: 'Faz 3 · YDS Soru Tipleri', goal: 'Cloze, cümle tamamlama, çeviri, okuma stratejileri + 560 YDS kelimesi, phrasal verb ve bağlaç.' },
  { from: 99, to: 120, name: 'Faz 4 · Deneme Kampı', goal: 'Gün aşırı tam deneme, yanlış analizi, zayıf konu tekrarı. Yeni kelime yok, sadece tekrar.' }
];
function phaseOf(d) { return PHASES.find(p => d >= p.from && d <= p.to) || PHASES[3]; }

/* Her gün yapılacak dinleme / konuşma rutini (faza göre) */
const ROUTINES = {
  1: { title: 'Dinleme (15 dk)', text: 'Başlangıç seviyesi bir video izle. Önce Türkçe altyazıyla, sonra İngilizce altyazıyla izle. Bildiğin kelimeleri yakalamaya çalış; istersen birkaç cümleyi durdurup sesli tekrar et.', links: [['Başlangıç seviyesi İngilizce dinleme', 'beginner english listening practice slow'], ['BBC Learning English: English in a Minute', 'BBC Learning English English in a minute'], ['English with Lucy: başlangıç dersleri', 'English with Lucy beginner lesson']] },
  2: { title: 'BBC 6 Minute English (20 dk)', text: 'Bir bölüm 6 Minute English izle. Bilmediğin 5 kelimeyi Çeviri ekranından listene ekle; Tekrar\'da sorulsunlar.', links: [['BBC 6 Minute English', 'BBC Learning English 6 Minute English'], ['Gündelik konuşma kalıpları', 'english speaking practice daily conversation intermediate']] },
  3: { title: 'Okuma (25 dk)', text: 'İki akademik paragraf oku (bilim, tarih, sağlık konuları YDS\'de çok çıkar). Her paragrafın ana fikrini kendine Türkçe tek cümleyle söyle; bilmediğin kelimeleri listene ekle.', links: [['BBC Learning English: News Review', 'BBC Learning English News Review'], ['YDS okuma parçası çözümü', 'YDS okuma parçası soru çözümü taktik'], ['TED-Ed kısa dersler', 'TED-Ed lesson']] },
  4: { title: 'Hafif dinleme (15 dk)', text: 'Deneme günlerinde kafanı dinlendir: kısa bir İngilizce video izle, Dinleme ekranında zorlandığın kelimeleri dinle.', links: [['Kısa İngilizce videolar', 'BBC Learning English short english lesson']] }
};

/* YouTube kanalları (arama linki olarak verilir, kanal adı değişse de çalışır) */
const CHANNELS = [
  ['Hocalara Geldik', 'Türkçe gramer konu anlatımı (YKS-YDT İngilizce). Gramer temeli için çok uygun.', 'Hocalara Geldik ingilizce'],
  ['Test Atölyesi YDS Kampı', 'YDS gramer kampı videoları (Türkçe).', 'Test Atölyesi YDS kampı'],
  ['YDS soru çözüm videoları', 'Cloze test, cümle tamamlama, paragraf soruları çözümü (Türkçe).', 'YDS soru çözümü taktik'],
  ['BBC Learning English', 'Dinleme, telaffuz ve gündelik İngilizce. 6 Minute English serisi altın değerinde.', 'BBC Learning English'],
  ['English with Lucy', 'Gramer, kelime, İngiliz telaffuzu. Net ve yavaş konuşuyor.', 'English with Lucy'],
  ['Rachel\'s English', 'Amerikan telaffuzu: ağız hareketleri, vurgu, bağlantılı konuşma.', 'Rachel\'s English pronunciation'],
  ['mmmEnglish', 'Konuşma akıcılığı ve telaffuz.', 'mmmEnglish'],
  ['TED-Ed', 'Akademik konularda kısa animasyonlar. YDS okuma parçalarının konularına çok benzer.', 'TED-Ed']
];

/* YDS hakkında bilgi (yaklaşık dağılım, kesin dağılım için ÖSYM kılavuzuna bak) */
const YDS_INFO = [
  ['Kelime bilgisi', '~6'], ['Dilbilgisi', '~10'], ['Cloze test', '~10'], ['Cümle tamamlama', '~10'],
  ['Çeviri (EN↔TR)', '~6'], ['Okuma (paragraf)', '~20'], ['Diyalog tamamlama', '~5'],
  ['Yakın anlamlı cümle', '~4'], ['Paragraf tamamlama', '~4'], ['Anlamı bozan cümle', '~5']
];
