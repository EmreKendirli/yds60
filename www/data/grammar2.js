'use strict';
T('t17', { title: 'Past Continuous (geçmişte devam eden)', yt: 'past continuous konu anlatımı when while', yten: 'past continuous vs past simple when while',
html: `<p><b>was/were + fiil-ing</b>: geçmişte belli bir anda devam eden eylem. <code>At 8 pm I was studying.</code></p>
<ul><li>Uzun eylemi kısa eylem böler: <code>I <b>was having</b> a shower when the phone <b>rang</b>.</code></li>
<li><b>while</b> + continuous, <b>when</b> + simple (genelde): <code>While I was walking, I saw Ali.</code></li>
<li>Aynı anda iki uzun eylem: <code>While I was cooking, he was watching TV.</code></li></ul>`,
s: [['I was sleeping when you called.', 'Sen aradığında uyuyordum.'], ['What were you doing at eight?', 'Saat sekizde ne yapıyordun?'], ['While she was driving, it started to rain.', 'O araba sürerken yağmur başladı.'], ['They were playing football in the park.', 'Parkta futbol oynuyorlardı.'], ['He wasn\'t listening to the teacher.', 'Öğretmeni dinlemiyordu.']],
q: [['I ___ TV when the lights went out.', ['watched', 'was watching', 'am watching', 'watch'], 1, 'Uzun eylem kesildi → past continuous.'],
['While we ___ dinner, someone knocked on the door.', ['had', 'were having', 'have', 'are having'], 1, 'while + past continuous.'],
['She ___ her leg when she was skiing.', ['was breaking', 'broke', 'breaks', 'has broken'], 1, 'Kısa, ani eylem → past simple.']] });

T('t18', { title: 'Present Perfect (have/has + V3)', yt: 'present perfect tense konu anlatımı yds', yten: 'present perfect tense explained',
html: `<p><b>have / has + V3</b> (fiilin 3. hali). Geçmişte başlayıp etkisi şimdiye uzanan eylemler. Türkçede tam karşılığı yoktur, YDS'nin <b>en çok sorulan</b> zamanıdır.</p>
<ul><li>Deneyim: <code>I have visited London twice.</code> · <code>Have you ever eaten sushi?</code></li>
<li>Yeni olmuş, sonucu önemli: <code>I have lost my keys.</code> (şu an anahtarım yok)</li>
<li>Geçmişten bugüne süren: <code>She has lived here <b>for</b> 5 years / <b>since</b> 2020.</code></li>
<li>İpuçları: <b>ever, never, just, already, yet, so far, recently, lately, up to now, since, for, over the past/last ... years, for the last decade</b>.</li>
<li>Belirli geçmiş zaman (yesterday, in 2010, ago) <b>kullanılmaz</b> → past simple.</li>
<li>YDS kalıbı: <code>... since + past simple</code>: <code>I have known him since we <b>were</b> children.</code></li></ul>`,
s: [['I have never been to Paris.', 'Hiç Paris\'e gitmedim.'], ['She has just finished her homework.', 'Ödevini az önce bitirdi.'], ['Have you ever seen a ghost?', 'Hiç hayalet gördün mü?'], ['We have lived here since 2015.', '2015\'ten beri burada yaşıyoruz.'], ['They haven\'t arrived yet.', 'Henüz gelmediler.'], ['Scientists have discovered a new planet.', 'Bilim insanları yeni bir gezegen keşfetti.'], ['Prices have risen sharply over the last decade.', 'Son on yılda fiyatlar keskin şekilde arttı.']],
q: [['I ___ this film three times so far.', ['saw', 'have seen', 'see', 'had seen'], 1, 'so far → present perfect.'],
['She ___ in Ankara since she was born.', ['lived', 'has lived', 'lives', 'is living'], 1, 'since → present perfect.'],
['We ___ him last week.', ['have met', 'met', 'meet', 'had met'], 1, 'last week belirli geçmiş → past simple.'],
['Over the past few decades, the number of cars ___ dramatically.', ['increased', 'has increased', 'increases', 'had increased'], 1, 'over the past decades → present perfect.'],
['Have you finished your project ___ ?', ['already', 'yet', 'just', 'since'], 1, 'Soru ve olumsuzun sonunda → yet.']] });

T('t19', { title: 'Present Perfect Continuous', yt: 'present perfect continuous konu anlatımı', yten: 'present perfect continuous explained',
html: `<p><b>have/has been + fiil-ing</b>: geçmişte başlayıp hâlâ devam eden ya da yeni bitip izi kalan eylem. Süre vurgusu vardır.</p>
<ul><li><code>I have been studying for three hours.</code> (hâlâ çalışıyorum)</li>
<li><code>Your eyes are red. Have you been crying?</code></li>
<li>Durum fiilleriyle kullanılmaz: <code>I have known him for years.</code></li>
<li>Perfect = sonuç/sayı (<code>I have read 3 books</code>), Perfect Continuous = süreç/süre (<code>I have been reading all day</code>).</li></ul>`,
s: [['I have been learning English for two months.', 'İki aydır İngilizce öğreniyorum.'], ['It has been raining since morning.', 'Sabahtan beri yağmur yağıyor.'], ['How long have you been waiting?', 'Ne zamandır bekliyorsun?'], ['She has been working here for ten years.', 'On yıldır burada çalışıyor.'], ['They have been talking for hours.', 'Saatlerdir konuşuyorlar.']],
q: [['I ___ for you for an hour! Where were you?', ['waited', 'have been waiting', 'wait', 'had waited'], 1, 'Süre vurgusu + hâlâ → perfect continuous.'],
['She ___ him since 2010.', ['has been knowing', 'has known', 'knows', 'knew'], 1, 'know durum fiili → present perfect.'],
['He is tired because he ___ all day.', ['has been working', 'works', 'worked', 'had worked'], 0, 'Yeni bitmiş, izi kalmış eylem.']] });

T('t20', { title: 'Past Perfect (had + V3) ve Past Perfect Continuous', yt: 'past perfect tense konu anlatımı yds', yten: 'past perfect tense explained',
html: `<p><b>had + V3</b>: geçmişteki bir olaydan <b>daha önce</b> olmuş olan (miş'li geçmişin geçmişi).</p>
<ul><li><code>When I arrived, the train <b>had</b> already <b>left</b>.</code></li>
<li>YDS kalıpları: <code>By the time + past simple, ... had V3</code> · <code>before / after / until / by 1990</code> · <code>No sooner had ... than</code> · <code>Hardly had ... when</code>.</li>
<li><code>By the end of the 19th century, scientists had discovered...</code></li>
<li><b>had been + -ing</b>: geçmişteki bir ana kadar süren eylem: <code>She had been working there for 10 years when she quit.</code></li></ul>`,
s: [['When we arrived, the film had already started.', 'Vardığımızda film çoktan başlamıştı.'], ['I had never seen the sea before that day.', 'O güne kadar denizi hiç görmemiştim.'], ['By the time the police came, the thief had escaped.', 'Polis geldiğinde hırsız kaçmıştı.'], ['She had been working there for years before she left.', 'Ayrılmadan önce yıllardır orada çalışıyordu.'], ['He told me that he had lost his wallet.', 'Bana cüzdanını kaybettiğini söyledi.']],
q: [['By the time I got to the station, the bus ___ .', ['left', 'has left', 'had left', 'leaves'], 2, 'By the time + past → past perfect.'],
['She ___ the book before she saw the film.', ['has read', 'had read', 'reads', 'is reading'], 1, 'Daha önceki geçmiş → had read.'],
['By 1900, many countries ___ railways.', ['build', 'have built', 'had built', 'will build'], 2, 'By + geçmiş tarih → past perfect.'],
['He ___ for two hours when the rain finally stopped.', ['has been walking', 'had been walking', 'walks', 'will walk'], 1, 'Geçmişteki bir ana kadar süren → past perfect continuous.']] });

T('t21', { title: 'Future Continuous ve Future Perfect', yt: 'future perfect future continuous konu anlatımı', yten: 'future perfect and future continuous',
html: `<ul><li><b>will be + -ing</b>: gelecekte belli bir anda devam ediyor olacak. <code>This time tomorrow I will be flying to Rome.</code></li>
<li><b>will have + V3</b>: gelecekte bir zamana kadar bitmiş olacak. <code>By 2030, I will have graduated.</code></li>
<li>YDS ipucu: <b>by + gelecek zaman</b> (by the end of this year, by the time you arrive, by 2050) → çoğunlukla future perfect.</li>
<li><code>By the time you <b>arrive</b>, we will have finished.</code> (by the time sonrası present simple)</li></ul>`,
s: [['This time next week I will be lying on the beach.', 'Gelecek hafta bu zaman sahilde uzanıyor olacağım.'], ['By next June, I will have finished the course.', 'Gelecek hazirana kadar kursu bitirmiş olacağım.'], ['By 2050, the population will have increased.', '2050\'ye kadar nüfus artmış olacak.'], ['Don\'t call at nine. I will be studying.', 'Dokuzda arama. Ders çalışıyor olacağım.']],
q: [['By the end of this month, I ___ 500 words.', ['learn', 'will have learned', 'learned', 'have learned'], 1, 'by + gelecek → future perfect.'],
['At 10 pm tonight, we ___ the match.', ['watch', 'will be watching', 'watched', 'have watched'], 1, 'Gelecekte belli anda devam → future continuous.'],
['By the time you ___ , I will have cooked dinner.', ['will come', 'come', 'came', 'had come'], 1, 'by the time + present simple.']] });

T('t22', { title: 'Zaman uyumu (YDS tense soruları)', yt: 'yds tense soruları zaman uyumu çözüm teknikleri', yten: 'tense agreement sequence of tenses',
html: `<p>YDS'de iki boşluklu zaman soruları çok çıkar. Önce <b>zaman ifadesini</b> bul, sonra cümlenin diğer yarısına uyan zamanı seç.</p>
<ul><li><code>since + past simple</code> → ana cümle present perfect.</li>
<li><code>by the time + past simple</code> → past perfect · <code>by the time + present simple</code> → future perfect.</li>
<li><code>over/in the past/last X years, recently, so far, up to now</code> → present perfect.</li>
<li><code>ago, in 1990, last year, in the 18th century</code> → past simple.</li>
<li><code>when/before/after/until/as soon as + present simple</code> → ana cümle future (will).</li>
<li><code>It is the first time</code> → present perfect · <code>It was the first time</code> → past perfect.</li>
<li><code>until recently</code> → past simple: <code>Until recently, people believed...</code></li></ul>`,
s: [['Since he moved to London, he has made many friends.', 'Londra\'ya taşındığından beri birçok arkadaş edindi.'], ['By the time she called, I had gone to bed.', 'O aradığında yatmıştım.'], ['Until recently, scientists believed this theory.', 'Yakın zamana kadar bilim insanları bu teoriye inanıyordu.'], ['It is the first time I have seen snow.', 'İlk defa kar görüyorum.'], ['As soon as I get the results, I will call you.', 'Sonuçları alır almaz seni arayacağım.']],
q: [['Since the internet ___ , communication ___ completely.', ['was invented / has changed', 'has been invented / changed', 'is invented / changes', 'had been invented / will change'], 0, 'since + past simple, ana cümle present perfect.'],
['By the time the doctor ___ , the patient ___ .', ['arrives / died', 'arrived / had died', 'has arrived / dies', 'arrived / has died'], 1, 'by the time + past → past perfect.'],
['Until recently, most people ___ that the Earth\'s resources were unlimited.', ['have thought', 'thought', 'think', 'will think'], 1, 'until recently → past simple.'],
['In the last twenty years, scientists ___ a lot about the brain.', ['learned', 'have learned', 'had learned', 'learn'], 1, 'in the last 20 years → present perfect.'],
['It was the first time she ___ abroad.', ['has travelled', 'had travelled', 'travels', 'travelled'], 1, 'It was the first time → past perfect.']] });

T('t23', { title: 'Modals 1: must, have to, should, may, might', yt: 'modals must have to should may might konu anlatımı', yten: 'modal verbs must have to should may might',
html: `<ul><li><b>must</b>: zorunluluk (konuşanın) / güçlü çıkarım. <code>You must stop. He must be tired.</code></li>
<li><b>have to</b>: dış zorunluluk. <code>I have to wear a uniform.</code> <b>don't have to</b> = gerek yok. <b>mustn't</b> = yasak.</li>
<li><b>should / ought to</b>: tavsiye. <code>You should sleep more.</code> <b>had better</b> = yapsan iyi olur (uyarı).</li>
<li><b>may / might / could</b>: olasılık. <code>It may rain.</code> (might daha zayıf). <b>can't</b> = olamaz (olumsuz çıkarım).</li>
<li><b>need to</b>, <b>needn't</b> (gerek yok), <b>be supposed to</b> (... yapması gerekiyor/bekleniyor).</li>
<li><b>would rather</b> + yalın = tercih: <code>I'd rather stay home.</code> <b>used to</b> = eskiden yapardı.</li></ul>`,
s: [['You must wear a seat belt.', 'Emniyet kemeri takmalısın.'], ['You don\'t have to come if you are busy.', 'Meşgulsen gelmek zorunda değilsin.'], ['You should drink more water.', 'Daha fazla su içmelisin.'], ['It might snow tonight.', 'Bu gece kar yağabilir.'], ['He can\'t be at home; his car isn\'t here.', 'Evde olamaz; arabası burada değil.'], ['I used to play football every day.', 'Eskiden her gün futbol oynardım.']],
q: [['You ___ smoke here. It is forbidden.', ['don\'t have to', 'mustn\'t', 'needn\'t', 'might not'], 1, 'Yasak → mustn\'t.'],
['Tomorrow is Sunday, so I ___ get up early.', ['mustn\'t', 'don\'t have to', 'can\'t', 'shouldn\'t'], 1, 'Gerek yok → don\'t have to.'],
['She has been working all day. She ___ be exhausted.', ['must', 'can\'t', 'mustn\'t', 'needn\'t'], 0, 'Güçlü çıkarım → must.'],
['You look ill. You ___ see a doctor.', ['should', 'may', 'can', 'would'], 0, 'Tavsiye → should.'],
['I ___ live in Izmir, but now I live in Ankara.', ['use to', 'used to', 'am used to', 'was used to'], 1, 'Eski alışkanlık → used to + yalın.']] });

T('t24', { title: 'Modals 2: Perfect modals (must have done...)', yt: 'perfect modals must have should have could have konu anlatımı', yten: 'perfect modals must have should have',
html: `<p><b>modal + have + V3</b>: geçmişle ilgili tahmin, pişmanlık, eleştiri. YDS'de çok çıkar.</p>
<ul><li><b>must have V3</b>: kesin olmalı (geçmiş). <code>The ground is wet. It must have rained.</code></li>
<li><b>can't / couldn't have V3</b>: olmuş olamaz.</li>
<li><b>may / might / could have V3</b>: olmuş olabilir.</li>
<li><b>should have V3</b>: yapmalıydın (ama yapmadın). <b>shouldn't have V3</b>: yapmamalıydın.</li>
<li><b>could have V3</b>: yapabilirdin (ama yapmadın). <b>needn't have V3</b>: gerek yoktu ama yaptın.</li>
<li><b>would have V3</b>: yapardı (If type 3 ile).</li></ul>`,
s: [['He must have forgotten our meeting.', 'Toplantımızı unutmuş olmalı.'], ['You should have studied harder.', 'Daha çok çalışmalıydın.'], ['She can\'t have seen us.', 'Bizi görmüş olamaz.'], ['They might have missed the bus.', 'Otobüsü kaçırmış olabilirler.'], ['I needn\'t have bought so much food.', 'O kadar çok yiyecek almama gerek yoktu.']],
q: [['The streets are wet. It ___ last night.', ['must rain', 'must have rained', 'should rain', 'can\'t have rained'], 1, 'Geçmişe dair güçlü çıkarım.'],
['You failed the test. You ___ harder.', ['must have studied', 'should have studied', 'can have studied', 'needn\'t study'], 1, 'Pişmanlık/eleştiri → should have V3.'],
['He was in Ankara all day, so he ___ the crime in Izmir.', ['must have committed', 'can\'t have committed', 'should have committed', 'might commit'], 1, 'İmkânsızlık → can\'t have V3.'],
['Ancient people ___ this tool for hunting, but we are not sure.', ['must have used', 'may have used', 'should have used', 'needn\'t have used'], 1, 'Emin değiliz → may have V3.']] });

T('t25', { title: 'Edilgen yapı (Passive Voice)', yt: 'passive voice edilgen yapı konu anlatımı yds', yten: 'passive voice all tenses',
html: `<p><b>be + V3</b>: eylemi yapan değil, eyleme maruz kalan önemli. YDS'deki akademik metinlerin büyük bölümü edilgendir.</p>
<ul><li>Present: <code>is made</code> · Past: <code>was made</code> · Perfect: <code>has been made</code> · Future: <code>will be made</code> · Continuous: <code>is being made</code> · Modal: <code>can be made / must have been made</code>.</li>
<li>Yapan: <code>by</code> ile: <code>The book was written by Orhan Pamuk.</code></li>
<li>Nesne almayan fiiller edilgen olmaz: happen, occur, arrive, die, exist, appear, disappear, emerge.</li>
<li>Kalıplar: <code>It is believed that...</code> = ...olduğuna inanılıyor. <code>He is said to be rich.</code> <code>be thought to have done</code>.</li>
<li>Soru taktiği: Boşluktan sonra <b>nesne yoksa</b> ve özne eylemi yapamıyorsa → passive.</li></ul>`,
s: [['English is spoken all over the world.', 'İngilizce dünyanın her yerinde konuşulur.'], ['The bridge was built in 1973.', 'Köprü 1973\'te inşa edildi.'], ['The results will be announced next week.', 'Sonuçlar gelecek hafta açıklanacak.'], ['A new hospital is being built in our city.', 'Şehrimizde yeni bir hastane inşa ediliyor.'], ['It is believed that the virus came from animals.', 'Virüsün hayvanlardan geldiğine inanılıyor.'], ['The letter has already been sent.', 'Mektup çoktan gönderildi.']],
q: [['The Mona Lisa ___ by Leonardo da Vinci.', ['painted', 'was painted', 'has painted', 'is painting'], 1, 'Tablo kendini boyamaz → passive.'],
['A new vaccine ___ by scientists at the moment.', ['is developing', 'is being developed', 'develops', 'has developed'], 1, 'at the moment + passive → is being V3.'],
['The accident ___ on a rainy night.', ['was happened', 'happened', 'has been happened', 'is happened'], 1, 'happen edilgen olmaz.'],
['The pyramids ___ to have been built over 20 years.', ['believe', 'are believed', 'believed', 'have believed'], 1, 'be believed to have V3.'],
['All the tickets ___ before we arrived.', ['had been sold', 'have sold', 'sold', 'were selling'], 0, 'Daha önceki geçmiş + passive → had been V3.']] });

T('t26', { title: 'Ettirgen yapı (have/get something done)', yt: 'causative have get something done konu anlatımı', yten: 'causative have something done',
html: `<ul><li><b>have + nesne + V3</b>: bir işi başkasına yaptırmak. <code>I had my hair cut.</code> (Saçımı kestirdim.)</li>
<li><b>get + nesne + V3</b>: aynı anlam, daha günlük. <code>I got my car repaired.</code></li>
<li><b>have + kişi + yalın fiil</b>: <code>I had the mechanic repair my car.</code></li>
<li><b>get + kişi + to + fiil</b>: <code>I got him to help me.</code></li>
<li><b>make + kişi + yalın fiil</b> = zorlamak: <code>She made me wait.</code> · <b>let + kişi + yalın fiil</b> = izin vermek: <code>Let me go.</code></li></ul>`,
s: [['I had my hair cut yesterday.', 'Dün saçımı kestirdim.'], ['She is going to have her car washed.', 'Arabasını yıkatacak.'], ['We got the house painted last summer.', 'Geçen yaz evi boyattık.'], ['My parents let me go to the concert.', 'Ailem konsere gitmeme izin verdi.'], ['The teacher made us rewrite the essay.', 'Öğretmen kompozisyonu bize yeniden yazdırdı.']],
q: [['I need to have my eyes ___ .', ['test', 'tested', 'testing', 'to test'], 1, 'have + nesne + V3.'],
['She got her brother ___ her homework.', ['do', 'done', 'to do', 'doing'], 2, 'get + kişi + to V.'],
['My boss made me ___ late.', ['to work', 'work', 'worked', 'working'], 1, 'make + kişi + yalın fiil.']] });

T('t27', { title: 'Gerund (-ing) ve Infinitive (to V)', yt: 'gerund infinitive konu anlatımı yds', yten: 'gerunds and infinitives',
html: `<ul><li><b>-ing alan fiiller</b>: enjoy, avoid, finish, mind, consider, suggest, deny, admit, risk, keep, give up, look forward to, be used to, can't help, it's no use, it's worth.</li>
<li><b>to V alan fiiller</b>: want, decide, plan, hope, expect, agree, refuse, manage, afford, promise, seem, tend, fail, attempt, aim.</li>
<li><b>Edattan sonra</b> her zaman -ing: <code>interested in learning, good at swimming, instead of waiting, without saying</code>.</li>
<li>Anlam değiştirenler: <code>stop smoking</code> (bırakmak) / <code>stop to smoke</code> (içmek için durmak) · <code>remember doing</code> (yaptığını hatırlamak) / <code>remember to do</code> (yapmayı unutmamak) · <code>try doing / try to do</code>.</li>
<li><b>to</b> edat olarak: look forward to <b>seeing</b>, object to, be used to, be committed to, contribute to.</li>
<li>Amaç: <code>in order to / so as to + V</code>.</li></ul>`,
s: [['I enjoy reading books in English.', 'İngilizce kitap okumaktan zevk alırım.'], ['She decided to study medicine.', 'Tıp okumaya karar verdi.'], ['He is interested in learning languages.', 'Dil öğrenmeye ilgi duyuyor.'], ['I look forward to seeing you.', 'Seni görmeyi dört gözle bekliyorum.'], ['They managed to finish on time.', 'Zamanında bitirmeyi başardılar.'], ['Avoid eating too much sugar.', 'Çok fazla şeker yemekten kaçın.']],
q: [['She avoided ___ the question.', ['to answer', 'answering', 'answer', 'answered'], 1, 'avoid + -ing.'],
['We can\'t afford ___ a new car.', ['buying', 'to buy', 'buy', 'bought'], 1, 'afford + to V.'],
['I am looking forward to ___ from you.', ['hear', 'hearing', 'heard', 'be heard'], 1, 'look forward to + -ing (to edat).'],
['Please remember ___ the door when you leave.', ['locking', 'to lock', 'lock', 'locked'], 1, 'Yapmayı unutma → remember to V.'],
['He left without ___ goodbye.', ['say', 'to say', 'saying', 'said'], 2, 'Edattan sonra -ing.']] });

T('t28', { title: 'Sıfat cümlecikleri (Relative Clauses)', yt: 'relative clauses who which that whose konu anlatımı yds', yten: 'relative clauses who which that whose where',
html: `<p>İsmi niteleyen yan cümle. Türkçedeki <b>-en, -an, -dığı</b> yapısı.</p>
<ul><li><b>who</b>: insan · <b>which</b>: nesne/hayvan · <b>that</b>: ikisi de (virgülden sonra kullanılmaz!) · <b>whose</b>: -nın/-nin (sahiplik) · <b>whom</b>: insan, nesne konumunda/edattan sonra.</li>
<li><b>where</b> = yer (in which) · <b>when</b> = zaman · <b>why</b> = the reason why.</li>
<li>Virgüllü cümlede (ek bilgi) that kullanılmaz: <code>My mother, who is a nurse, ...</code></li>
<li>Edat + which/whom: <code>the house in which I live</code>, <code>the people with whom I work</code>.</li>
<li>Bütün cümleyi niteleyen <code>, which</code>: <code>He passed the exam, which surprised everyone.</code></li>
<li>Miktar: <code>most of whom, some of which, all of which</code>.</li></ul>`,
s: [['The man who lives next door is a doctor.', 'Yan tarafta yaşayan adam bir doktor.'], ['This is the book which I told you about.', 'Bu sana bahsettiğim kitap.'], ['I know a girl whose father is a pilot.', 'Babası pilot olan bir kız tanıyorum.'], ['This is the house where I was born.', 'Bu benim doğduğum ev.'], ['Ankara, which is the capital, is a big city.', 'Başkent olan Ankara büyük bir şehirdir.'], ['He passed the exam, which surprised everyone.', 'Sınavı geçti, bu da herkesi şaşırttı.']],
q: [['The woman ___ car was stolen called the police.', ['who', 'whose', 'which', 'whom'], 1, 'Sahiplik → whose.'],
['Istanbul, ___ is the largest city in Turkey, attracts many tourists.', ['that', 'which', 'where', 'who'], 1, 'Virgüllü → which (that olmaz).'],
['The town ___ I grew up has changed a lot.', ['which', 'where', 'who', 'that'], 1, 'Yer ve sonrası tam cümle → where.'],
['There were fifty students, most of ___ passed the test.', ['them', 'who', 'whom', 'which'], 2, 'most of + whom (insan).'],
['The reason ___ he left is unknown.', ['which', 'why', 'where', 'whose'], 1, 'the reason why.']] });

T('t29', { title: 'Kısaltılmış sıfat cümlecikleri (Reduced Relatives)', yt: 'reduced relative clauses kısaltma konu anlatımı yds', yten: 'reduced relative clauses',
html: `<p>who/which + be atılarak kısaltılır. Akademik metinlerde ve YDS okuma parçalarında çok yaygın.</p>
<ul><li>Etken → <b>-ing</b>: <code>The man (who is) standing there</code> · <code>Students who study hard → Students studying hard</code></li>
<li>Edilgen → <b>V3</b>: <code>The car (which was) stolen yesterday</code> · <code>a book written by Orhan Pamuk</code></li>
<li>Sıra sayıları/the only → <b>to V</b>: <code>He was the first person to reach the summit.</code></li>
<li>Tuzak: boşluktan sonra nesne varsa -ing, yoksa (by...) V3.</li></ul>`,
s: [['The girl sitting next to me is my cousin.', 'Yanımda oturan kız kuzenim.'], ['The products made in this factory are cheap.', 'Bu fabrikada yapılan ürünler ucuzdur.'], ['She was the first woman to win the prize.', 'Ödülü kazanan ilk kadındı.'], ['People living in cities breathe polluted air.', 'Şehirlerde yaşayan insanlar kirli hava soluyor.'], ['The data collected during the study were analysed.', 'Çalışma sırasında toplanan veriler analiz edildi.']],
q: [['The bridge ___ in 1988 connects two continents.', ['building', 'built', 'to build', 'builds'], 1, 'Edilgen kısaltma → V3.'],
['Children ___ in poor areas often have health problems.', ['lived', 'living', 'to live', 'are living'], 1, 'Etken kısaltma → -ing.'],
['Armstrong was the first man ___ on the moon.', ['walking', 'walked', 'to walk', 'walk'], 2, 'the first + to V.']] });

T('t30', { title: 'İsim cümlecikleri (Noun Clauses): that, what, whether', yt: 'noun clauses isim cümlecikleri konu anlatımı yds', yten: 'noun clauses that what whether',
html: `<p>Cümle içinde isim görevi gören yan cümle. Türkçedeki <b>-dığı / -ıp -madığı</b>.</p>
<ul><li><b>that</b> = ...dığı(nı): <code>I think (that) he is right.</code> · <code>The fact that ... </code></li>
<li><b>what / where / why / how / who</b>: soru kelimeli, ama <b>soru düzeni yok</b>: <code>I don't know where he lives.</code> (where does he live değil)</li>
<li><b>whether / if</b> = ...ıp ...madığı: <code>I wonder whether she will come (or not).</code> Özne konumunda ve edattan sonra sadece <b>whether</b>.</li>
<li>Özne olarak: <code>What he said was surprising.</code> <code>That the Earth is round is a fact.</code></li>
<li>Dolaylı anlatım (reported speech): <code>He said that he was tired.</code> (zaman bir geri kayar)</li></ul>`,
s: [['I believe that you can do it.', 'Bunu yapabileceğine inanıyorum.'], ['I don\'t know where she lives.', 'Onun nerede yaşadığını bilmiyorum.'], ['What you said is true.', 'Söylediğin şey doğru.'], ['I wonder whether he will come.', 'Gelip gelmeyeceğini merak ediyorum.'], ['She asked me why I was late.', 'Bana neden geç kaldığımı sordu.'], ['He said that he was very busy.', 'Çok meşgul olduğunu söyledi.']],
q: [['Can you tell me where ___ ?', ['is the station', 'the station is', 'does the station', 'the station'], 1, 'Noun clause → düz cümle düzeni.'],
['___ she will accept the offer is still unclear.', ['If', 'Whether', 'That', 'What'], 1, 'Özne konumunda → whether (if olmaz).'],
['___ surprised me most was his honesty.', ['That', 'What', 'Which', 'It'], 1, 'Özne konumunda "... şey" → What.'],
['Scientists have shown ___ regular exercise improves memory.', ['what', 'that', 'whether', 'which'], 1, 'Bilgi aktarımı → that.']] });

T('t31', { title: 'If cümleleri (Conditionals)', yt: 'if clauses conditionals konu anlatımı yds', yten: 'conditionals zero first second third mixed',
html: `<table><tr><th>Tip</th><th>If kısmı</th><th>Ana cümle</th><th>Anlam</th></tr>
<tr><td>0</td><td>present</td><td>present</td><td>genel gerçek</td></tr>
<tr><td>1</td><td>present</td><td>will / can / may + V</td><td>gerçek olasılık</td></tr>
<tr><td>2</td><td>past (were)</td><td>would / could + V</td><td>şimdi/gelecek, hayali</td></tr>
<tr><td>3</td><td>had V3</td><td>would have V3</td><td>geçmiş, olmadı</td></tr></table>
<ul><li>Karışık: <code>If I had studied (geçmiş), I would be a doctor now (şimdi).</code></li>
<li><b>unless</b> = if not · <b>provided/providing that, as long as, on condition that</b> = şartıyla · <b>in case</b> = ... olur diye · <b>otherwise</b> = aksi halde · <b>but for / without</b> = olmasaydı.</li>
<li>Devrik: <code>Had I known = If I had known</code> · <code>Were I you = If I were you</code> · <code>Should you need = If you need</code>.</li></ul>`,
s: [['If you heat ice, it melts.', 'Buzu ısıtırsan erir.'], ['If it rains, we will stay at home.', 'Yağmur yağarsa evde kalacağız.'], ['If I were rich, I would travel the world.', 'Zengin olsaydım dünyayı gezerdim.'], ['If I had studied, I would have passed.', 'Çalışsaydım geçerdim.'], ['Unless you hurry, you will miss the bus.', 'Acele etmezsen otobüsü kaçıracaksın.'], ['Had I known, I would have helped you.', 'Bilseydim sana yardım ederdim.']],
q: [['If I ___ you, I would accept the job.', ['am', 'was being', 'were', 'had been'], 2, 'Type 2 → If I were.'],
['If she had left earlier, she ___ the train.', ['would catch', 'would have caught', 'will catch', 'caught'], 1, 'Type 3.'],
['___ you work harder, you won\'t pass.', ['If', 'Unless', 'Provided', 'As long as'], 1, 'unless = if not.'],
['___ the government taken action earlier, the crisis would have been avoided.', ['If', 'Had', 'Were', 'Should'], 1, 'Devrik type 3 → Had + özne + V3.'],
['Take an umbrella ___ it rains.', ['unless', 'in case', 'otherwise', 'provided'], 1, 'Olur diye → in case.']] });

T('t32', { title: 'Wish / If only / as if / It\'s time', yt: 'wish if only as if konu anlatımı', yten: 'wish if only as if',
html: `<ul><li>Şimdi için dilek → <b>wish + past</b>: <code>I wish I were taller.</code> (Keşke daha uzun olsam)</li>
<li>Geçmiş için pişmanlık → <b>wish + past perfect</b>: <code>I wish I had studied.</code></li>
<li>Şikâyet/değişmesini istemek → <b>wish + would</b>: <code>I wish you would stop talking.</code></li>
<li><b>If only</b> = wish (daha güçlü). <b>as if / as though</b> = sanki: <code>He talks as if he knew everything.</code></li>
<li><b>It's (high) time + past</b>: <code>It's time we left.</code> · <b>would rather + kişi + past</b>: <code>I'd rather you stayed.</code></li></ul>`,
s: [['I wish I could speak English fluently.', 'Keşke akıcı İngilizce konuşabilsem.'], ['I wish I had listened to you.', 'Keşke seni dinleseydim.'], ['If only I had more time.', 'Keşke daha fazla zamanım olsa.'], ['He behaves as if he were the boss.', 'Sanki patronmuş gibi davranıyor.'], ['It\'s time we went home.', 'Eve gitme zamanımız geldi.']],
q: [['I wish I ___ the answer now.', ['know', 'knew', 'had known', 'will know'], 1, 'Şimdi için → past.'],
['She wishes she ___ that dress yesterday.', ['bought', 'had bought', 'buys', 'would buy'], 1, 'Geçmiş için → past perfect.'],
['It\'s high time you ___ a job.', ['find', 'found', 'have found', 'will find'], 1, 'It\'s time + past.']] });
