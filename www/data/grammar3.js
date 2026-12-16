'use strict';
T('t33', { title: 'Zaman zarf cümlecikleri (when, while, as soon as, until...)', yt: 'adverbial clauses zaman bağlaçları yds konu anlatımı', yten: 'time clauses when while as soon as until',
html: `<ul><li><b>when</b> (-dığında), <b>while / as</b> (-iken), <b>as soon as / once / the moment</b> (-er -mez), <b>before / after</b>, <b>until / till</b> (-e kadar), <b>since</b> (-den beri), <b>by the time</b> (-dığında çoktan), <b>whenever</b> (her ne zaman), <b>as long as</b> (sürece).</li>
<li>Gelecek anlamında bile bu bağlaçlardan sonra <b>will kullanılmaz</b>: <code>I'll call you as soon as I arrive.</code></li>
<li><b>No sooner ... than / Hardly ... when</b> = ...er ...mez (devrik): <code>No sooner had I sat down than the phone rang.</code></li>
<li>Kısaltma: <code>While walking, ... / After finishing, ... / Before leaving, ...</code></li></ul>`,
s: [['I will call you as soon as I arrive.', 'Varır varmaz seni arayacağım.'], ['While I was reading, I fell asleep.', 'Okurken uyuyakaldım.'], ['Wait here until I come back.', 'Ben dönene kadar burada bekle.'], ['Before leaving the house, check the windows.', 'Evden çıkmadan önce pencereleri kontrol et.'], ['No sooner had we arrived than it started to rain.', 'Varır varmaz yağmur başladı.']],
q: [['I won\'t leave ___ you come back.', ['since', 'until', 'while', 'by'], 1, 'until = -e kadar.'],
['___ she heard the news, she started to cry.', ['As soon as', 'Until', 'Unless', 'Whereas'], 0, '-er -mez → as soon as.'],
['Hardly had he arrived ___ the meeting started.', ['than', 'when', 'then', 'that'], 1, 'Hardly ... when.'],
['___ the time we reached the cinema, the film had started.', ['By', 'Until', 'Since', 'While'], 0, 'By the time.']] });

T('t34', { title: 'Sebep, zıtlık, amaç ve sonuç bağlaçları', yt: 'although because despite so that bağlaçlar yds konu anlatımı', yten: 'although despite because so that',
html: `<table><tr><th>Anlam</th><th>+ cümle</th><th>+ isim / -ing</th></tr>
<tr><td>Sebep</td><td>because, since, as, now that, seeing that</td><td>because of, due to, owing to, on account of, thanks to</td></tr>
<tr><td>Zıtlık</td><td>although, even though, though, while, whereas, even if</td><td>despite, in spite of, regardless of, notwithstanding</td></tr>
<tr><td>Amaç</td><td>so that, in order that</td><td>to V, in order to V, so as to V, for the purpose of -ing</td></tr>
<tr><td>Sonuç</td><td>so ... that, such a ... that</td><td>—</td></tr></table>
<p>YDS'de en çok sorulan şey: boşluktan sonra <b>cümle mi isim mi</b> geldiği ve <b>anlamın zıt mı neden mi</b> olduğu. <code>Although it rained, we went out.</code> · <code>Despite the rain, we went out.</code> · <code>He was so tired that he fell asleep.</code></p>`,
s: [['Although he is rich, he is not happy.', 'Zengin olmasına rağmen mutlu değil.'], ['Despite the bad weather, we went out.', 'Kötü havaya rağmen dışarı çıktık.'], ['She stayed at home because she was ill.', 'Hasta olduğu için evde kaldı.'], ['The flight was cancelled due to fog.', 'Uçuş sis yüzünden iptal edildi.'], ['I study hard so that I can pass the exam.', 'Sınavı geçebilmek için çok çalışıyorum.'], ['It was so cold that the lake froze.', 'O kadar soğuktu ki göl dondu.']],
q: [['___ his injury, he finished the race.', ['Although', 'Despite', 'Because', 'So that'], 1, 'Sonrası isim + zıtlık → Despite.'],
['___ the economy is growing, unemployment remains high.', ['Because of', 'In spite of', 'Even though', 'Due to'], 2, 'Sonrası cümle + zıtlık → Even though.'],
['The match was postponed ___ heavy rain.', ['because', 'owing to', 'although', 'so that'], 1, 'Sonrası isim + sebep → owing to.'],
['She spoke slowly ___ everyone could understand her.', ['so that', 'such that', 'because', 'despite'], 0, 'Amaç + cümle → so that.'],
['It was ___ a difficult exam that nobody finished it.', ['so', 'such', 'too', 'very'], 1, 'such a + sıfat + isim + that.']] });

T('t35', { title: 'Bağlaçlar ve geçiş ifadeleri (YDS\'nin kalbi)', yt: 'yds bağlaçlar however therefore moreover konu anlatımı', yten: 'linking words however therefore moreover nevertheless',
html: `<p>Cloze test, cümle tamamlama, paragraf ve okuma sorularının çoğu <b>bağlaç anlamını</b> bilmeye dayanır. Bu tabloyu ezberle:</p>
<ul><li><b>Zıtlık</b>: however, nevertheless, nonetheless, yet, still, on the other hand, in contrast, conversely, whereas, while, on the contrary</li>
<li><b>Ekleme</b>: moreover, furthermore, in addition, besides, additionally, also, as well as, what is more</li>
<li><b>Sonuç</b>: therefore, thus, hence, consequently, as a result, accordingly, so, for this reason</li>
<li><b>Örnek</b>: for example, for instance, such as, namely, in particular</li>
<li><b>Benzerlik</b>: similarly, likewise, in the same way</li>
<li><b>Açıklama/Özet</b>: in other words, that is, in fact, indeed, in short, in conclusion, overall</li>
<li><b>Çift bağlaçlar</b>: both...and · either...or · neither...nor · not only...but also · whether...or · the more...the more</li></ul>
<p>Noktalama: <code>; however,</code> / <code>. However,</code> → cümleler arası. <code>whereas / although</code> → tek cümle içinde.</p>`,
s: [['The test was difficult; however, I passed it.', 'Sınav zordu; ancak geçtim.'], ['She is smart; moreover, she works very hard.', 'O zeki; üstelik çok çalışkan.'], ['He didn\'t study; therefore, he failed.', 'Çalışmadı; bu yüzden kaldı.'], ['Not only is he a teacher, but also a writer.', 'O sadece öğretmen değil, aynı zamanda yazar.'], ['Neither my brother nor my sister likes coffee.', 'Ne erkek kardeşim ne de kız kardeşim kahve sever.'], ['Some people like tea, whereas others prefer coffee.', 'Bazı insanlar çay severken diğerleri kahveyi tercih eder.']],
q: [['The plan was expensive; ___ , it was approved.', ['therefore', 'nevertheless', 'moreover', 'for instance'], 1, 'Pahalıydı ama onaylandı → zıtlık.'],
['Smoking damages your lungs; ___ , it is expensive.', ['however', 'furthermore', 'otherwise', 'instead'], 1, 'Ekleme → furthermore.'],
['The roads were icy; ___ , many accidents occurred.', ['consequently', 'nonetheless', 'similarly', 'in contrast'], 0, 'Sonuç → consequently.'],
['___ the students ___ the teachers were happy with the decision.', ['Either / nor', 'Both / and', 'Neither / or', 'Not only / and'], 1, 'Both ... and.'],
['Some animals are active during the day, ___ others hunt at night.', ['whereas', 'therefore', 'moreover', 'because'], 0, 'Tek cümle içi karşılaştırma → whereas.']] });

T('t36', { title: 'İleri karşılaştırma yapıları', yt: 'the more the more as as karşılaştırma yds', yten: 'advanced comparatives the more the better',
html: `<ul><li><code>The more you practise, the better you get.</code> (Ne kadar çok ... o kadar)</li>
<li><code>twice / three times as ... as</code>: <code>This house is twice as big as ours.</code></li>
<li><code>more and more</code> / <code>-er and -er</code>: giderek: <code>It is getting colder and colder.</code></li>
<li><code>no / not any + comparative</code>: <code>no longer</code> (artık değil), <code>no more than</code> (sadece).</li>
<li><code>the same as</code>, <code>similar to</code>, <code>different from</code>, <code>compared to/with</code>, <code>superior/inferior to</code>, <code>prefer A to B</code>.</li></ul>`,
s: [['The more you read, the more you learn.', 'Ne kadar çok okursan o kadar çok öğrenirsin.'], ['Life is getting more and more expensive.', 'Hayat giderek pahalılaşıyor.'], ['This phone is twice as expensive as that one.', 'Bu telefon şunun iki katı pahalı.'], ['He no longer lives here.', 'O artık burada yaşamıyor.'], ['I prefer tea to coffee.', 'Çayı kahveye tercih ederim.']],
q: [['The harder you study, ___ your results will be.', ['the better', 'better', 'the best', 'good'], 0, 'The ... the ... yapısı.'],
['Our new office is three times ___ the old one.', ['as large as', 'larger', 'the largest', 'as large than'], 0, 'X times as ... as.'],
['She ___ works here; she retired last year.', ['no more', 'no longer', 'not long', 'any longer'], 1, 'Artık değil → no longer.']] });

T('t37', { title: 'Edatlar ve phrasal verbs (YDS kalıpları)', yt: 'yds preposition soruları edat kalıpları', yten: 'common phrasal verbs academic english',
html: `<p>YDS'de edat soruları "kalıp" bilgisidir: fiil/sıfat/isim + edat.</p>
<ul><li>Fiil: depend <b>on</b>, rely <b>on</b>, consist <b>of</b>, result <b>in</b> (sonuçlanmak), result <b>from</b> (kaynaklanmak), contribute <b>to</b>, suffer <b>from</b>, deal <b>with</b>, cope <b>with</b>, focus <b>on</b>, prevent sb <b>from</b>, apply <b>for</b>, account <b>for</b> (açıklamak/oluşturmak), lead <b>to</b>.</li>
<li>Sıfat: responsible <b>for</b>, aware <b>of</b>, capable <b>of</b>, similar <b>to</b>, different <b>from</b>, interested <b>in</b>, famous <b>for</b>, prone <b>to</b>, crucial <b>to/for</b>.</li>
<li>Edat grupları: in terms of, with regard to, in addition to, on behalf of, in favour of, by means of, regardless of, in accordance with, at the expense of.</li>
<li>Phrasal verbs: carry out (yürütmek), find out, point out, set up, give up, come up with, put off, take over, turn down, bring about (neden olmak), look into (incelemek), rule out (dışlamak).</li></ul>`,
s: [['The success of the project depends on teamwork.', 'Projenin başarısı ekip çalışmasına bağlı.'], ['Smoking can result in serious diseases.', 'Sigara ciddi hastalıklarla sonuçlanabilir.'], ['Scientists carried out a new experiment.', 'Bilim insanları yeni bir deney yürüttü.'], ['She came up with a brilliant idea.', 'Harika bir fikir buldu.'], ['Many people suffer from stress.', 'Birçok insan stresten muzdarip.'], ['The police are looking into the case.', 'Polis olayı inceliyor.']],
q: [['The team consists ___ ten members.', ['in', 'of', 'from', 'with'], 1, 'consist of.'],
['Air pollution contributes ___ climate change.', ['to', 'for', 'in', 'on'], 0, 'contribute to.'],
['The experiment was carried ___ by a team of experts.', ['on', 'out', 'off', 'up'], 1, 'carry out = yürütmek.'],
['Many diseases result ___ poor diet.', ['in', 'from', 'to', 'on'], 1, 'Kaynaklanmak → result from.'],
['The meeting was put ___ until next week.', ['off', 'out', 'up', 'on'], 0, 'put off = ertelemek.']] });

T('t38', { title: 'Niceleyiciler: each, every, both, either, neither, all, none', yt: 'quantifiers both either neither each every yds', yten: 'quantifiers both either neither all none',
html: `<ul><li><b>each / every</b> + tekil isim + tekil fiil: <code>Every student has a book.</code></li>
<li><b>both</b> (ikisi de) + çoğul · <b>either</b> (ikisinden biri) + tekil · <b>neither</b> (hiçbiri, ikisinden) + tekil.</li>
<li><b>all / most / some / none of the</b> + çoğul. <code>None of the answers was/were correct.</code></li>
<li><b>another</b> (bir başka, tekil) · <b>other</b> + çoğul · <b>the other</b> (diğeri) · <b>others</b> (diğerleri).</li>
<li><b>the former</b> (ilki) / <b>the latter</b> (sonuncusu): okumada çok çıkar.</li></ul>`,
s: [['Every child needs love.', 'Her çocuğun sevgiye ihtiyacı vardır.'], ['Both of my parents are teachers.', 'Annem de babam da öğretmen.'], ['Neither answer is correct.', 'İki cevap da doğru değil.'], ['None of the students failed.', 'Öğrencilerin hiçbiri kalmadı.'], ['Would you like another cup of tea?', 'Bir fincan çay daha ister misin?']],
q: [['___ of the two roads leads to the city; you can take either.', ['Both', 'Neither', 'Each', 'All'], 2, 'İkisinden her biri → Each.'],
['___ student in the class passed the exam.', ['All', 'Every', 'Both', 'Most'], 1, 'Every + tekil isim.'],
['I have two brothers. One is a doctor, and ___ is a lawyer.', ['another', 'other', 'the other', 'others'], 2, 'İkiden ikincisi → the other.']] });

T('t39', { title: 'Cloze test stratejisi', yt: 'yds cloze test çözüm taktikleri', yten: 'cloze test strategy',
html: `<p>Bir paragrafta 5 boşluk vardır: genelde 2-3 gramer (zaman, edat, bağlaç) + 2-3 kelime sorusu.</p>
<ul><li><b>1.</b> Önce paragrafın tamamını hızlıca oku, konuyu anla.</li>
<li><b>2.</b> Şıklara bak: hepsi aynı fiilin farklı zamanlarıysa → zaman sorusu; ipucunu (since, by the time, ago) ara.</li>
<li><b>3.</b> Şıklar edatsa → önceki kelimeyle kalıbı düşün (depend <b>on</b>).</li>
<li><b>4.</b> Şıklar bağlaçsa → iki tarafın anlam ilişkisi (zıt / neden / ekleme) ve sonrasında <b>cümle mi isim mi</b> geldiği.</li>
<li><b>5.</b> Paragrafın geneli geçmiş anlatıyorsa (tarih metni) zamanlar genelde past'tır.</li></ul>`,
s: [['Read the whole paragraph before answering.', 'Cevaplamadan önce tüm paragrafı oku.'], ['The Romans built roads that are still used today.', 'Romalılar bugün hâlâ kullanılan yollar inşa etti.'], ['Despite many attempts, the problem remains unsolved.', 'Birçok girişime rağmen sorun çözümsüz kalıyor.'], ['Recent studies have shown that sleep affects memory.', 'Son çalışmalar uykunun hafızayı etkilediğini gösterdi.']],
q: [['Honey bees play a key role ___ pollination.', ['at', 'in', 'on', 'for'], 1, 'play a role in.'],
['The ancient city ___ by an earthquake in 365 AD.', ['destroyed', 'was destroyed', 'has been destroyed', 'had destroyed'], 1, 'Tarih + passive → was destroyed.'],
['Coffee contains caffeine; ___ , it can disturb sleep.', ['however', 'therefore', 'whereas', 'despite'], 1, 'Sonuç → therefore.']] });

T('t40', { title: 'Cümle tamamlama stratejisi', yt: 'yds cümle tamamlama soruları çözüm taktik', yten: 'sentence completion strategy',
html: `<ul><li><b>Bağlaca odaklan</b>: Cümlede verilen kısmın bağlacı (although, since, unless...) anlamı belirler. Bağlaç zıtlıksa diğer yarı ters yönde olmalı.</li>
<li><b>Zaman uyumu</b>: Verilen kısım past perfect ise diğer yarı genelde past simple. If type 3 ise would have V3.</li>
<li><b>Zamir uyumu</b>: Şıktaki <code>it, they, this, such</code> neyi gösteriyor? Tekil/çoğul uyumunu kontrol et.</li>
<li><b>Gramer önce, anlam sonra</b>: önce yapı olarak uymayan şıkları ele, kalan 2 şıkta anlam seç.</li></ul>`,
s: [['Although the medicine is effective, it has side effects.', 'İlaç etkili olsa da yan etkileri var.'], ['Unless we reduce emissions, temperatures will keep rising.', 'Emisyonları azaltmazsak sıcaklıklar artmaya devam edecek.'], ['Since the factory closed, many people have lost their jobs.', 'Fabrika kapandığından beri birçok kişi işini kaybetti.']],
q: [['Although the team trained hard, ___ .', ['they won the championship easily', 'they lost the final match', 'they were very successful', 'the coach was proud of them'], 1, 'Although → beklenmedik sonuç: kaybettiler.'],
['If the government had invested in education, ___ .', ['the country would have developed faster', 'the economy grows', 'people will be happier', 'schools are better'], 0, 'Type 3 → would have V3.'],
['___ , he was elected president twice.', ['As he was a popular leader', 'Even though he was a popular leader', 'Unless he was popular', 'Whereas he was popular'], 0, 'Popülerdi, bu yüzden seçildi → sebep.']] });

T('t41', { title: 'Çeviri soruları (İngilizce-Türkçe / Türkçe-İngilizce)', yt: 'yds çeviri soruları çözüm teknikleri', yten: 'english turkish translation tips',
html: `<ul><li><b>1. Ana yapıyı bul</b>: ana fiil ve zaman. Şıklarda zamanı yanlış olanları ele (present perfect → "-dı / -mıştır", past perfect → "-mıştı").</li>
<li><b>2. Bağlacı kontrol et</b>: although = -e rağmen, unless = -mezse, as long as = sürece, so that = -sın diye.</li>
<li><b>3. Edilgen/etken</b>: "inşa edildi" ↔ "inşa etti". Özne değişmiş mi?</li>
<li><b>4. Niceleyiciler ve dereceler</b>: most (çoğu), some (bazı), almost (neredeyse), only (sadece), not only (sadece değil). Küçük farklar şıkları ayırır.</li>
<li><b>5. Karşılaştırma</b>: "en", "daha", "kadar" doğru mu?</li>
<li>Uygulamadaki <b>Çeviri</b> ekranında kendi cümlelerini çevir ve karşılaştır.</li></ul>`,
s: [['Most scientists agree that climate change is caused by humans.', 'Çoğu bilim insanı iklim değişikliğinin insanlardan kaynaklandığı konusunda hemfikir.'], ['The museum, which was opened in 1950, attracts thousands of visitors.', '1950\'de açılan müze binlerce ziyaretçi çekiyor.'], ['Unless people change their habits, obesity will increase.', 'İnsanlar alışkanlıklarını değiştirmezse obezite artacak.'], ['Not only does exercise strengthen the body, but it also reduces stress.', 'Egzersiz sadece vücudu güçlendirmekle kalmaz, stresi de azaltır.']],
q: [['"Bu ilaç hastaların neredeyse yarısında etkili olmuştur." En iyi çeviri:', ['This drug has been effective in almost half of the patients.', 'This drug was effective in half of all patients.', 'Almost all patients found this drug effective.', 'This drug will be effective for half of the patients.'], 0, 'neredeyse = almost, -muştur = has been.'],
['"Although the theory was rejected at first, it is now widely accepted." Türkçesi:', ['Teori ilk başta kabul edilmesine rağmen şimdi reddediliyor.', 'Teori ilk başta reddedilmiş olsa da şimdi geniş çapta kabul görüyor.', 'Teori şimdi kabul gördüğü için ilk başta reddedildi.', 'Teori ilk başta reddedildi ve şimdi de kabul görmüyor.'], 1, 'although = -e rağmen / -se de; widely accepted = geniş çapta kabul.']] });

T('t42', { title: 'Okuma (paragraf) soruları stratejisi', yt: 'yds paragraf soruları okuma taktikleri', yten: 'reading comprehension strategies skimming scanning',
html: `<p>Sınavın 1/4'ü okuma: 60 puan için burada en az 12-13 doğru lazım.</p>
<ul><li><b>Önce soruları oku</b>, sonra paragrafı. Ne arayacağını bil.</li>
<li><b>Ana fikir</b> (main idea / primary purpose): genelde ilk ve son cümlede.</li>
<li><b>Detay soruları</b> (according to the passage): sorudaki anahtar kelimeyi paragrafta tara (scanning), o cümleyi dikkatli oku.</li>
<li><b>Çıkarım</b> (it can be inferred / implied): metinde açıkça yazmaz, ama metne <b>kesin dayanan</b> şık doğrudur. Aşırı genelleme yapan (all, always, never) şıklardan kaçın.</li>
<li><b>Kelime/zamir</b> soruları: "it / they / this" bir önceki cümledeki isme döner.</li>
<li><b>Tutum/ton</b>: critical, supportive, neutral, sceptical, optimistic kelimelerini bil.</li>
<li>Her gün 2 paragraf oku. Konu çeşitliliği: tıp, biyoloji, tarih, psikoloji, ekonomi, çevre.</li></ul>`,
s: [['The main purpose of the passage is to inform readers.', 'Parçanın asıl amacı okuyucuları bilgilendirmektir.'], ['According to the passage, sleep improves memory.', 'Parçaya göre uyku hafızayı geliştirir.'], ['It can be inferred that the author supports the idea.', 'Yazarın fikri desteklediği çıkarılabilir.'], ['The author\'s attitude towards the plan is sceptical.', 'Yazarın plana karşı tutumu şüphecidir.']],
q: [['"It can be inferred from the passage that..." sorusu neyi ister?', ['Metinde kelimesi kelimesine geçen bilgiyi', 'Metne dayanan ama açıkça yazılmayan sonucu', 'Yazarın kişisel geçmişini', 'Paragrafın başlığını'], 1, 'Çıkarım sorusu.'],
['"The author\'s tone is sceptical." Bu ne demek?', ['Yazar iyimser', 'Yazar şüpheci', 'Yazar tarafsız', 'Yazar öfkeli'], 1, 'sceptical = şüpheci.']] });

T('t43', { title: 'Diyalog tamamlama', yt: 'yds diyalog tamamlama soruları taktik', yten: 'english dialogue completion',
html: `<ul><li>Boşluktan <b>sonraki</b> cümleye mutlaka bak: cevap boşluğa uymalı. Sonraki cümle "Yes, but..." ile başlıyorsa boşluk bir soru ya da iddiadır.</li>
<li>Soru kelimesine göre cevap: "Why...?" → sebep, "How long...?" → süre.</li>
<li>Konuşanların tutumunu takip et: katılıyor mu, itiraz mı ediyor?</li>
<li>Kalıplar: <code>I see your point, but...</code> · <code>That makes sense.</code> · <code>Are you sure?</code> · <code>Exactly!</code> · <code>Not necessarily.</code></li></ul>`,
s: [['I see your point, but I don\'t agree.', 'Ne demek istediğini anlıyorum ama katılmıyorum.'], ['That makes sense to me.', 'Bu bana mantıklı geliyor.'], ['Are you sure about that?', 'Bundan emin misin?'], ['What do you mean by that?', 'Bununla ne demek istiyorsun?']],
q: [['A: Did you hear that the exam was postponed?  B: ___  A: Yes, the teacher announced it this morning.', ['Really? Are you sure?', 'I passed the exam.', 'I don\'t like exams.', 'What time is it?'], 0, 'A\'nın cevabı "Evet, öğretmen duyurdu" → B emin olmak istiyor.']] });

T('t44', { title: 'Yakın anlamlı cümle (paraphrase)', yt: 'yds yakın anlamlı cümle soruları taktik', yten: 'paraphrasing sentences',
html: `<ul><li>Verilen cümlenin <b>tüm</b> bilgisini taşıyan şıkkı bul: zaman, olumlu/olumsuz, derece, neden-sonuç ilişkisi aynı kalmalı.</li>
<li>Sık dönüşümler: <code>although ↔ despite</code>, <code>because ↔ due to</code>, <code>if not ↔ unless</code>, <code>too...to ↔ so...that ... can't</code>, <code>not as...as ↔ -er than</code>, etken ↔ edilgen.</li>
<li>Tuzak: "only", "never", "always", "most", "some" gibi küçük kelimelerle anlamı değiştiren şıklar.</li></ul>`,
s: [['He was too tired to continue.', 'Devam edemeyecek kadar yorgundu.'], ['He was so tired that he couldn\'t continue.', 'O kadar yorgundu ki devam edemedi.'], ['She is not as tall as her brother.', 'O, kardeşi kadar uzun değil.'], ['Her brother is taller than her.', 'Kardeşi ondan daha uzun.']],
q: [['"Despite his wealth, he lives a simple life." En yakın anlam:', ['Because he is rich, he lives simply.', 'Although he is rich, he lives a simple life.', 'He lives a simple life, so he is rich.', 'He is not rich, so he lives simply.'], 1, 'despite + isim ↔ although + cümle.'],
['"The box was too heavy for me to lift." En yakın anlam:', ['The box was so heavy that I couldn\'t lift it.', 'I lifted the heavy box easily.', 'The box was light enough to lift.', 'I didn\'t want to lift the box.'], 0, 'too...to ↔ so...that couldn\'t.']] });

T('t45', { title: 'Paragraf tamamlama', yt: 'yds paragraf tamamlama soruları taktik', yten: 'paragraph completion strategy',
html: `<ul><li>Boşluktan <b>önceki ve sonraki</b> cümleyi birlikte oku. Doğru cümle ikisine de köprü olmalı.</li>
<li>Şıktaki <b>bağlaç</b> (However, Therefore, For example) ve <b>zamir</b> (this, they, such) önceki cümleyle uyuşmalı.</li>
<li>Boşluk paragrafın sonundaysa genelde <b>sonuç/özet</b> cümlesi gelir, başındaysa <b>konu</b> cümlesi.</li>
<li>Paragrafın konusundan sapan ya da yeni bir konu açan şıkları ele.</li></ul>`,
s: [['For example, many birds migrate in winter.', 'Örneğin birçok kuş kışın göç eder.'], ['As a result, the population declined.', 'Sonuç olarak nüfus azaldı.'], ['This discovery changed medicine forever.', 'Bu keşif tıbbı sonsuza dek değiştirdi.']],
q: [['Boşluk paragrafın son cümlesiyse en olası başlangıç hangisidir?', ['For example,', 'In conclusion,', 'Firstly,', 'However, some people'], 1, 'Son cümle genelde sonuç/özet.']] });

T('t46', { title: 'Anlam bütünlüğünü bozan cümle', yt: 'yds anlamı bozan cümle soruları taktik', yten: 'irrelevant sentence questions strategy',
html: `<ul><li>Paragrafın <b>ilk cümlesi</b> konuyu belirler (genelde şık değildir).</li>
<li>Bozan cümle genelde <b>aynı anahtar kelimeyi</b> içerir ama farklı bir yöne sapar. Bu, en büyük tuzaktır.</li>
<li>Her cümleyi bir öncekine bağla: zamirler ve bağlaçlar akışı gösterir.</li>
<li>Çıkardığında paragraf akıcı okunuyorsa doğru cümleyi bulmuşsundur.</li></ul>`,
s: [['The first sentence usually gives the main topic.', 'İlk cümle genelde ana konuyu verir.'], ['This sentence moves away from the main idea.', 'Bu cümle ana fikirden uzaklaşıyor.']],
q: [['"(I) Bees are vital for agriculture. (II) They pollinate a third of our crops. (III) Honey has been used as medicine for centuries. (IV) Without bees, food production would fall sharply." Bozan cümle:', ['I', 'II', 'III', 'IV'], 2, 'Konu arıların tarımdaki rolü; III bal ve tıbba sapıyor.']] });

T('t47', { title: 'Devrik yapılar ve vurgu (Inversion, Cleft)', yt: 'inversion devrik cümle yds konu anlatımı', yten: 'inversion not only no sooner hardly',
html: `<p>Olumsuz/kısıtlayıcı bir ifade cümle başına gelirse yardımcı fiil özneden önce gelir.</p>
<ul><li><code>Never have I seen such a thing.</code> · <code>Rarely / Seldom does he ...</code></li>
<li><code>Not only did she win, but she also broke the record.</code></li>
<li><code>Only after / Only when / Only by ... + devrik</code>: <code>Only after the war did people realise...</code></li>
<li><code>Not until ... + devrik</code>, <code>Under no circumstances</code>, <code>So + sıfat + that</code>: <code>So difficult was the test that...</code></li>
<li>Vurgu (cleft): <code>It was Ali who broke the window.</code> · <code>What I need is time.</code></li></ul>`,
s: [['Never have I seen such a beautiful place.', 'Hiç bu kadar güzel bir yer görmedim.'], ['Not only did he win, but he also broke the record.', 'Sadece kazanmakla kalmadı, rekoru da kırdı.'], ['Only after the exam did I relax.', 'Ancak sınavdan sonra rahatladım.'], ['It was my sister who called you.', 'Seni arayan kız kardeşimdi.'], ['What I need is a long holiday.', 'İhtiyacım olan şey uzun bir tatil.']],
q: [['Rarely ___ such a talented student.', ['I have met', 'have I met', 'I met', 'did I met'], 1, 'Rarely başta → devrik: have I met.'],
['Not until the 20th century ___ women allowed to vote in many countries.', ['were', 'they were', 'was', 'had'], 0, 'Not until → devrik: were women allowed.'],
['___ was the storm that all flights were cancelled.', ['Such', 'So strong', 'Too strong', 'Very strong'], 1, 'So + sıfat başta → devrik + that.']] });
