'use strict';
/* T(id,{title, yt: Türkçe video araması, yten: İngilizce video araması, html: anlatım, s: [[EN,TR]] cümle kur, q: [[soru,[şıklar],doğruIndex,açıklama]] }) */

T('t01', { title: 'Alfabe, sesler ve telaffuzun temeli', yt: 'ingilizce alfabe ve telaffuz sıfırdan', yten: 'english alphabet and sounds for beginners',
html: `<p>İngilizce <b>yazıldığı gibi okunmaz</b>. Türkçede her harf tek ses verir, İngilizcede ise aynı harf farklı sesler verebilir: <code>cat</code> (ket), <code>car</code> (kaar), <code>cake</code> (keyk).</p>
<ul><li><b>th</b>: dili dişlerin arasına koy. <code>think</code> (sert, "s" gibi), <code>this</code> (yumuşak, "z" gibi).</li>
<li><b>w</b> dudaklar yuvarlak, "v" değil: <code>west ≠ vest</code>.</li>
<li>Kelimenin sonundaki <b>e</b> genelde okunmaz: <code>make, time, home</code>.</li>
<li>Uzun-kısa ses farkı anlam değiştirir: <code>ship / sheep</code>, <code>live / leave</code>.</li></ul>
<p>Bugün her kelimeyi 🔊 ile dinle, sonra Telaffuz ekranında kendin söyle. İlk ay hedefin <b>kulak alışkanlığı</b>.</p>`,
s: [['Hello, my name is Emre.', 'Merhaba, benim adım Emre.'], ['Nice to meet you.', 'Tanıştığıma memnun oldum.'], ['How are you today?', 'Bugün nasılsın?'], ['I am fine, thank you.', 'İyiyim, teşekkür ederim.'], ['I want to learn English.', 'İngilizce öğrenmek istiyorum.'], ['See you tomorrow.', 'Yarın görüşürüz.']],
q: [['"think" kelimesinin başındaki ses nasıl çıkarılır?', ['Dudaklar yuvarlanır', 'Dil dişlerin arasına konur', 'T harfi gibi okunur', 'Hiç okunmaz'], 1, 'th sesi için dil ucu dişlerin arasına konur.'],
['Hangisinde sondaki "e" okunmaz?', ['the', 'be', 'make', 'he'], 2, 'make, time, home gibi kelimelerde sondaki e sessizdir.'],
['"ship" ve "sheep" kelimeleri için hangisi doğru?', ['Aynı okunur', 'Sesli harf uzunluğu farklı', 'Anlamları aynı', 'İkisi de fiil'], 1, 'ship (gemi) kısa i, sheep (koyun) uzun i.']] });

T('t02', { title: 'To be: am / is / are', yt: 'ingilizce to be am is are konu anlatımı', yten: 'verb to be am is are beginner',
html: `<p><b>to be</b> = "olmak". Türkçedeki <b>-im, -sin, -dir</b> eklerinin karşılığı.</p>
<ul><li><code>I am</code> (I'm) · <code>he / she / it is</code> (he's) · <code>you / we / they are</code> (they're)</li>
<li>Olumsuz: <code>is not</code> = isn't, <code>are not</code> = aren't, <code>I am not</code>.</li>
<li>Soru: fiil başa gelir. <code>Are you a student?</code> → Yes, I am. / No, I'm not.</li>
<li>Geçmiş: <code>was</code> (I/he/she/it), <code>were</code> (you/we/they).</li></ul>
<p>Türkçede "Ben öğrenciyim" derken fiil yok gibi görünür, İngilizcede <b>mutlaka</b> am/is/are kullanılır: <code>I am a student</code>.</p>`,
s: [['I am a student.', 'Ben bir öğrenciyim.'], ['She is very tired today.', 'O bugün çok yorgun.'], ['They are not at home.', 'Onlar evde değil.'], ['Are you ready for the exam?', 'Sınava hazır mısın?'], ['My brother is a doctor.', 'Erkek kardeşim bir doktor.'], ['We were happy yesterday.', 'Dün mutluyduk.'], ['The weather is cold.', 'Hava soğuk.']],
q: [['My parents ___ teachers.', ['is', 'am', 'are', 'be'], 2, 'parents çoğul → are.'],
['___ she your sister?', ['Are', 'Is', 'Am', 'Be'], 1, 'she → is; soru olduğu için başa gelir.'],
['I ___ not hungry.', ['is', 'are', 'am', 'be'], 2, 'I → am.'],
['They ___ at school yesterday.', ['are', 'was', 'were', 'is'], 2, 'yesterday → geçmiş; they → were.'],
['It ___ a beautiful day.', ['are', 'is', 'am', 'were'], 1, 'it → is.']] });

T('t03', { title: 'Zamirler ve iyelik: I-me-my-mine', yt: 'ingilizce zamirler iyelik sıfatları konu anlatımı', yten: 'subject object possessive pronouns',
html: `<table><tr><th>Özne</th><th>Nesne</th><th>İyelik sıfatı</th><th>İyelik zamiri</th></tr>
<tr><td>I (ben)</td><td>me (beni/bana)</td><td>my (benim)</td><td>mine (benimki)</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
<p><code>This is my book. → This book is mine.</code> İyelik sıfatından sonra isim gelir, zamirden sonra gelmez. Dönüşlü: myself, yourself, himself, herself, itself, ourselves, themselves.</p>`,
s: [['This is my phone.', 'Bu benim telefonum.'], ['Please call me tonight.', 'Lütfen bu akşam beni ara.'], ['Their house is very big.', 'Onların evi çok büyük.'], ['Is this bag yours?', 'Bu çanta seninki mi?'], ['I love them very much.', 'Onları çok seviyorum.'], ['She did it herself.', 'Onu kendisi yaptı.']],
q: [['Can you help ___ ?', ['I', 'my', 'me', 'mine'], 2, 'Fiilden sonra nesne zamiri: me.'],
['This car is ___ .', ['our', 'ours', 'us', 'we'], 1, 'Sonra isim gelmiyor → iyelik zamiri ours.'],
['The dog is eating ___ food.', ['it\'s', 'its', 'it', 'his'], 1, 'its = onun (cansız/hayvan). it\'s = it is.'],
['___ name is Ali.', ['He', 'Him', 'His', 'Her'], 2, 'İsimden önce iyelik sıfatı: His.']] });

T('t04', { title: 'İsimler: tekil/çoğul, a / an / the', yt: 'ingilizce a an the artikeller tekil çoğul konu anlatımı', yten: 'articles a an the beginner',
html: `<ul><li><b>a / an</b> = bir (tekil, sayılabilir, ilk kez söz edilen). Ünlü <b>sesle</b> başlayana <code>an</code>: an apple, an hour (h okunmaz), ama a university (yu sesi).</li>
<li><b>the</b> = belirli olan, bilinen, tek olan: <code>the sun</code>, <code>the book on the table</code>.</li>
<li>Çoğul: genelde <code>-s</code> (books), <code>-es</code> (boxes, watches), <code>-ies</code> (city → cities).</li>
<li>Düzensiz çoğullar: man→men, woman→women, child→children, person→people, foot→feet, tooth→teeth, mouse→mice.</li>
<li>Genel konuşurken artikel yok: <code>Dogs are loyal.</code> <code>Water is important.</code></li></ul>`,
s: [['I have a car and a bike.', 'Bir arabam ve bir bisikletim var.'], ['She is eating an apple.', 'O bir elma yiyor.'], ['The children are in the garden.', 'Çocuklar bahçede.'], ['The sun is very hot today.', 'Güneş bugün çok sıcak.'], ['Many people live in big cities.', 'Birçok insan büyük şehirlerde yaşar.'], ['He is an honest man.', 'O dürüst bir adam.']],
q: [['She is ___ engineer.', ['a', 'an', 'the', '-'], 1, 'engineer ünlü sesle başlıyor → an.'],
['I saw ___ university near the sea.', ['a', 'an', 'the', 'some'], 0, 'university "yu" sesiyle başlar → a.'],
['There are three ___ in the room.', ['child', 'childs', 'children', 'childrens'], 2, 'child → children (düzensiz).'],
['___ moon goes around the Earth.', ['A', 'An', 'The', '-'], 2, 'Tek olan şeyler: the moon, the sun.']] });

T('t05', { title: 'There is / There are, some / any', yt: 'there is there are some any konu anlatımı', yten: 'there is there are some any',
html: `<p><b>There is / are</b> = "... var". Tekil ve sayılamayanlarla <code>there is</code>, çoğulla <code>there are</code>.</p>
<ul><li><code>There is a book on the desk.</code> · <code>There are two cats in the garden.</code></li>
<li>Olumsuz: <code>There isn't / aren't</code> = yok. Soru: <code>Is there...? Are there...?</code></li>
<li>Geçmiş: <code>there was / there were</code>.</li>
<li><b>some</b>: olumlu cümlede "biraz/birkaç". <b>any</b>: soru ve olumsuzda. <code>There is some milk. Is there any milk? There isn't any milk.</code></li>
<li>Rica ve teklifte soru olsa da <code>some</code>: <code>Would you like some tea?</code></li></ul>`,
s: [['There is a cat under the table.', 'Masanın altında bir kedi var.'], ['There are many books in my room.', 'Odamda çok kitap var.'], ['Is there a bank near here?', 'Buralarda bir banka var mı?'], ['There isn\'t any water in the bottle.', 'Şişede hiç su yok.'], ['There were a lot of people at the party.', 'Partide çok insan vardı.'], ['Would you like some coffee?', 'Biraz kahve ister misin?']],
q: [['There ___ two hospitals in our town.', ['is', 'are', 'be', 'has'], 1, 'two hospitals çoğul → are.'],
['Is there ___ sugar in the kitchen?', ['some', 'any', 'a', 'many'], 1, 'Soru cümlesi → any.'],
['There ___ an accident yesterday.', ['is', 'are', 'was', 'were'], 2, 'Tekil + geçmiş → was.'],
['I bought ___ apples.', ['any', 'some', 'a', 'an'], 1, 'Olumlu cümle → some.']] });

T('t06', { title: 'Geniş zaman (Present Simple)', yt: 'ingilizce geniş zaman present simple konu anlatımı', yten: 'present simple tense explained',
html: `<p>Alışkanlıklar, genel gerçekler, rutinler: <code>I work every day. Water boils at 100°C.</code></p>
<ul><li>he / she / it ile fiile <b>-s</b> eklenir: <code>She works. He goes. It watches.</code></li>
<li>Olumsuz: <code>don't</code> / <code>doesn't</code> + yalın fiil: <code>He doesn't like coffee.</code> (likes değil!)</li>
<li>Soru: <code>Do you...? Does she...?</code> <code>Where do you live?</code></li>
<li>Sıklık zarfları: always, usually, often, sometimes, rarely, never. Fiilden önce, be'den sonra gelir: <code>I usually walk. She is always late.</code></li>
<li>İpuçları: every day, on Mondays, once a week, generally.</li></ul>`,
s: [['I get up at seven every morning.', 'Her sabah yedide kalkarım.'], ['She works in a hospital.', 'O bir hastanede çalışır.'], ['He doesn\'t eat meat.', 'O et yemez.'], ['Do you speak English?', 'İngilizce konuşur musun?'], ['Water boils at one hundred degrees.', 'Su yüz derecede kaynar.'], ['We usually watch films on Sundays.', 'Pazar günleri genelde film izleriz.'], ['Where does your sister live?', 'Kız kardeşin nerede yaşıyor?']],
q: [['My father ___ to work by bus.', ['go', 'goes', 'going', 'is go'], 1, 'he/she/it → fiil + s/es.'],
['___ your brother play football?', ['Do', 'Is', 'Does', 'Are'], 2, 'brother = he → Does.'],
['She doesn\'t ___ fish.', ['likes', 'like', 'liking', 'liked'], 1, 'doesn\'t sonrası yalın fiil.'],
['The sun ___ in the east.', ['rise', 'rises', 'is rising', 'rose'], 1, 'Genel gerçek → present simple, it → rises.'],
['They ___ late for class.', ['never are', 'are never', 'never is', 'is never'], 1, 'Sıklık zarfı be fiilinden sonra gelir.']] });

T('t07', { title: 'Şimdiki zaman (Present Continuous)', yt: 'present continuous şimdiki zaman konu anlatımı', yten: 'present continuous tense explained',
html: `<p>Şu an olan veya geçici durumlar: <b>am/is/are + fiil-ing</b>. <code>I am studying now.</code></p>
<ul><li>Olumsuz: <code>She isn't sleeping.</code> Soru: <code>Are you listening?</code></li>
<li>Yakın gelecek planı: <code>I'm meeting Ali tomorrow.</code></li>
<li>İpuçları: now, right now, at the moment, currently, Look!, Listen!</li>
<li><b>Durum fiilleri</b> -ing almaz: know, like, love, want, need, believe, understand, belong. <code>I know</code> (I am knowing değil).</li>
<li>-ing yazımı: make→making, run→running, sit→sitting, lie→lying.</li></ul>`,
s: [['I am reading a book now.', 'Şu an bir kitap okuyorum.'], ['She is talking on the phone.', 'O telefonda konuşuyor.'], ['They aren\'t watching TV at the moment.', 'Şu anda televizyon izlemiyorlar.'], ['What are you doing?', 'Ne yapıyorsun?'], ['It is raining outside.', 'Dışarıda yağmur yağıyor.'], ['We are meeting our friends tomorrow.', 'Yarın arkadaşlarımızla buluşuyoruz.']],
q: [['Look! The baby ___ .', ['sleeps', 'is sleeping', 'sleep', 'slept'], 1, 'Look! → şu an oluyor.'],
['I ___ the answer.', ['am knowing', 'know', 'knowing', 'am know'], 1, 'know durum fiili, -ing almaz.'],
['Listen! Someone ___ the piano.', ['plays', 'is playing', 'play', 'played'], 1, 'Listen! → şimdiki zaman.'],
['Water ___ at 0°C.', ['is freezing', 'freezes', 'freeze', 'froze'], 1, 'Genel gerçek → present simple.']] });

T('t08', { title: 'Sıfatlar ve zarflar', yt: 'ingilizce sıfat ve zarf adjective adverb konu anlatımı', yten: 'adjectives and adverbs difference',
html: `<ul><li><b>Sıfat</b> ismi niteler ve isimden önce gelir: <code>a fast car</code>. be/look/seem/feel'den sonra da sıfat: <code>She looks happy.</code></li>
<li><b>Zarf</b> fiili, sıfatı ya da cümleyi niteler. Genelde sıfat + <b>-ly</b>: quick → quickly, careful → carefully, easy → easily.</li>
<li>Düzensiz: good → <b>well</b>, fast → fast, hard → hard (hardly = neredeyse hiç!), late → late (lately = son zamanlarda).</li>
<li>-ed / -ing sıfatlar: <code>I am bored</code> (ben sıkıldım) · <code>The film is boring</code> (film sıkıcı).</li>
<li>YDS'de çok çıkar: "very, quite, extremely, highly, fairly" gibi derece zarfları.</li></ul>`,
s: [['She is a careful driver.', 'O dikkatli bir sürücüdür.'], ['She drives carefully.', 'O dikkatli araba sürer.'], ['He speaks English very well.', 'O çok iyi İngilizce konuşur.'], ['The film was really boring.', 'Film gerçekten sıkıcıydı.'], ['I was bored during the lesson.', 'Ders boyunca sıkıldım.'], ['You look tired today.', 'Bugün yorgun görünüyorsun.']],
q: [['He plays the guitar very ___ .', ['good', 'well', 'goodly', 'best'], 1, 'Fiili nitelediği için zarf: well.'],
['The news was ___ . Everyone was shocked.', ['surprised', 'surprising', 'surprise', 'surprisingly'], 1, 'Şeyin özelliği → -ing.'],
['She answered the question ___ .', ['correct', 'correctly', 'corrects', 'correction'], 1, 'Fiili niteleyen zarf.'],
['I ___ know him. We met only once.', ['hard', 'hardly', 'harder', 'hardest'], 1, 'hardly = neredeyse hiç.']] });

T('t09', { title: 'Can / Could: yetenek, izin, rica', yt: 'can could konu anlatımı ingilizce', yten: 'can could ability permission',
html: `<ul><li><b>can</b> + yalın fiil: yetenek / olasılık / izin. <code>I can swim. Can I sit here?</code></li>
<li>Olumsuz: <code>can't (cannot)</code>. Soru: <code>Can you help me?</code></li>
<li><b>could</b>: geçmişte yetenek (<code>I could run fast when I was young</code>) ve kibar rica (<code>Could you open the window?</code>).</li>
<li><b>be able to</b>: can'in olmadığı zamanlarda kullanılır: <code>I will be able to speak English.</code></li>
<li>Modal fiiller -s almaz ve sonrasında <b>to kullanılmaz</b>: <code>She can drive</code> (cans / can to drive değil).</li></ul>`,
s: [['I can speak a little English.', 'Biraz İngilizce konuşabiliyorum.'], ['Can you help me, please?', 'Bana yardım eder misin lütfen?'], ['She couldn\'t sleep last night.', 'Dün gece uyuyamadı.'], ['Could you repeat that, please?', 'Bunu tekrar eder misiniz lütfen?'], ['You will be able to pass the exam.', 'Sınavı geçebileceksin.'], ['We can\'t park here.', 'Buraya park edemeyiz.']],
q: [['She ___ speak three languages.', ['cans', 'can', 'can to', 'is can'], 1, 'Modal fiil -s ve to almaz.'],
['When I was five, I ___ read.', ['can', 'could', 'can\'t to', 'am able'], 1, 'Geçmişte yetenek → could.'],
['In the future, robots will ___ do our jobs.', ['can', 'could', 'be able to', 'able'], 2, 'will\'den sonra can kullanılamaz → be able to.'],
['___ you pass me the salt, please?', ['Could', 'Must', 'Should', 'Need'], 0, 'Kibar rica → Could you...?']] });

T('t10', { title: 'Geçmiş zaman: was / were', yt: 'was were geçmiş zaman konu anlatımı', yten: 'was were past simple to be',
html: `<ul><li>I / he / she / it → <b>was</b> · you / we / they → <b>were</b>.</li>
<li>Olumsuz: wasn't / weren't. Soru: <code>Were you at home?</code></li>
<li><code>There was / There were</code> = vardı.</li>
<li>Kalıplar: <code>be born</code> (doğmak): <code>I was born in 2000.</code></li>
<li>Zaman ifadeleri: yesterday, last week, two days ago, in 2010, when I was a child.</li></ul>`,
s: [['I was at home yesterday.', 'Dün evdeydim.'], ['They were very tired after the trip.', 'Yolculuktan sonra çok yorgunlardı.'], ['Where were you last night?', 'Dün gece neredeydin?'], ['The exam wasn\'t difficult.', 'Sınav zor değildi.'], ['I was born in Ankara.', 'Ankara\'da doğdum.'], ['There were five students in the class.', 'Sınıfta beş öğrenci vardı.']],
q: [['We ___ in London last summer.', ['was', 'were', 'are', 'be'], 1, 'we → were.'],
['___ she at the meeting?', ['Were', 'Was', 'Is', 'Did'], 1, 'she + geçmiş → Was.'],
['I ___ born in 1999.', ['am', 'was', 'were', 'did'], 1, 'be born → I was born.'],
['There ___ many problems last year.', ['was', 'were', 'is', 'are'], 1, 'Çoğul + geçmiş → were.']] });

T('t11', { title: 'Geçmiş zaman (Past Simple): düzenli/düzensiz fiiller', yt: 'past simple geçmiş zaman düzensiz fiiller konu anlatımı', yten: 'past simple regular irregular verbs',
html: `<p>Geçmişte olup bitmiş eylemler. Düzenli fiillere <b>-ed</b>: work→worked, study→studied, stop→stopped.</p>
<ul><li>Düzensiz fiiller ezberlenir: go→went, see→saw, eat→ate, take→took, make→made, buy→bought, think→thought, write→wrote, come→came, give→gave.</li>
<li>Olumsuz ve soruda <b>did</b> + yalın fiil: <code>I didn't go. Did you see it?</code> (went kullanılmaz!)</li>
<li>-ed okunuşu: /t/ (worked), /d/ (played), /ɪd/ (wanted, needed).</li>
<li>İpuçları: yesterday, ago, last..., in 1990, when.</li></ul>
<p>💡 Videolarda "irregular verbs list" aratıp her gün 10 düzensiz fiil ezberle.</p>`,
s: [['I watched a film last night.', 'Dün gece bir film izledim.'], ['She went to Istanbul two years ago.', 'İki yıl önce İstanbul\'a gitti.'], ['We didn\'t see him at school.', 'Onu okulda görmedik.'], ['Did you buy a new phone?', 'Yeni bir telefon aldın mı?'], ['He wrote a long letter to his mother.', 'Annesine uzun bir mektup yazdı.'], ['They came home very late.', 'Eve çok geç geldiler.'], ['What did you eat for breakfast?', 'Kahvaltıda ne yedin?']],
q: [['I ___ to the cinema yesterday.', ['go', 'goes', 'went', 'gone'], 2, 'yesterday → past simple: went.'],
['Did she ___ the email?', ['sent', 'send', 'sends', 'sending'], 1, 'did sonrası yalın fiil.'],
['They ___ a new house last year.', ['buyed', 'bought', 'buy', 'brought'], 1, 'buy → bought (bring → brought ile karıştırma).'],
['He didn\'t ___ anything.', ['say', 'said', 'says', 'saying'], 0, 'didn\'t + yalın fiil.']] });

T('t12', { title: 'Gelecek zaman: will / be going to', yt: 'will be going to gelecek zaman farkı konu anlatımı', yten: 'will vs going to future',
html: `<ul><li><b>will</b> + yalın fiil: anlık karar, tahmin, söz, teklif. <code>I'll help you. It will rain tomorrow.</code> Olumsuz: <code>won't</code>.</li>
<li><b>be going to</b> + yalın fiil: önceden yapılmış plan ya da kanıta dayalı tahmin. <code>I'm going to study medicine. Look at the clouds, it's going to rain.</code></li>
<li>Kesinleşmiş planlarda şimdiki zaman: <code>I'm flying to Izmir tomorrow.</code></li>
<li>Zaman bağlacından sonra will kullanılmaz: <code>When I <b>finish</b> school, I will travel.</code> (when I will finish değil). YDS'de sık çıkan bir tuzak.</li></ul>`,
s: [['I will call you tomorrow.', 'Yarın seni arayacağım.'], ['It is going to rain soon.', 'Birazdan yağmur yağacak.'], ['We are going to visit our grandparents.', 'Büyükannemizleri ziyaret edeceğiz.'], ['She won\'t come to the party.', 'O partiye gelmeyecek.'], ['When I finish school, I will travel.', 'Okulu bitirince seyahat edeceğim.'], ['I think you will pass the exam.', 'Bence sınavı geçeceksin.']],
q: [['The phone is ringing. I ___ answer it.', ['am going to', 'will', 'am', 'was'], 1, 'Anlık karar → will.'],
['I have bought the tickets. I ___ travel next week.', ['will', 'am going to', 'would', 'was'], 1, 'Önceden plan → going to.'],
['When she ___ , we will start dinner.', ['will arrive', 'arrives', 'arrived', 'is going to arrive'], 1, 'Zaman bağlacından sonra present simple.'],
['Don\'t worry, I ___ tell anyone.', ['don\'t', 'won\'t', 'am not', 'didn\'t'], 1, 'Söz → won\'t.']] });

T('t13', { title: 'Soru kelimeleri ve soru kurma', yt: 'ingilizce soru kelimeleri wh questions konu anlatımı', yten: 'wh questions how to ask questions',
html: `<p>What (ne), Where (nerede), When (ne zaman), Who (kim), Whose (kimin), Which (hangi), Why (neden), How (nasıl).</p>
<ul><li>How many (kaç, sayılabilir), How much (ne kadar), How often (ne sıklıkla), How long (ne kadar süre), How far (ne kadar uzak), How old (kaç yaşında).</li>
<li>Kuruluş: Soru kelimesi + yardımcı fiil + özne + fiil. <code>Where do you live? What did she say? Why are you crying?</code></li>
<li><b>Özne</b> sorulursa yardımcı fiil yok: <code>Who called you?</code> (Who did call değil).</li>
<li>Diyalog sorularında bu kalıpları tanımak çok önemli.</li></ul>`,
s: [['Where do you live?', 'Nerede yaşıyorsun?'], ['What time does the lesson start?', 'Ders saat kaçta başlıyor?'], ['How many brothers do you have?', 'Kaç erkek kardeşin var?'], ['Why did you leave early?', 'Neden erken ayrıldın?'], ['Who called you this morning?', 'Bu sabah seni kim aradı?'], ['How often do you go to the gym?', 'Ne sıklıkla spor salonuna gidersin?']],
q: [['___ is your birthday? — In May.', ['Where', 'When', 'Who', 'What'], 1, 'Zaman → When.'],
['___ water do you drink every day?', ['How many', 'How much', 'How often', 'How long'], 1, 'water sayılamaz → How much.'],
['___ broke the window? — Tom did.', ['Who', 'Whom', 'Whose', 'Which'], 0, 'Özne sorusu → Who (+ fiil).'],
['___ do you visit your parents? — Twice a month.', ['How long', 'How often', 'How far', 'How much'], 1, 'Sıklık → How often.']] });

T('t14', { title: 'Edatlar: in / on / at (yer ve zaman)', yt: 'in on at prepositions zaman yer edatları konu anlatımı', yten: 'prepositions in on at time and place',
html: `<table><tr><th></th><th>Zaman</th><th>Yer</th></tr>
<tr><td><b>at</b></td><td>saat, an: at 5 o'clock, at night, at the weekend</td><td>nokta: at the door, at school, at home</td></tr>
<tr><td><b>on</b></td><td>gün ve tarih: on Monday, on 3 May, on my birthday</td><td>yüzey: on the table, on the wall, on the bus</td></tr>
<tr><td><b>in</b></td><td>ay, yıl, mevsim, yüzyıl: in May, in 2027, in summer, in the morning</td><td>iç, şehir, ülke: in the box, in Izmir, in Turkey</td></tr></table>
<p>Diğerleri: under (altında), next to (yanında), between (arasında), behind (arkasında), in front of (önünde), during (süresince), for (süre), since (-den beri), until (-e kadar), by (en geç).</p>`,
s: [['The meeting is at ten o\'clock.', 'Toplantı saat onda.'], ['My birthday is on the fifth of June.', 'Doğum günüm beş Haziran\'da.'], ['I was born in 2001.', '2001\'de doğdum.'], ['The keys are on the table.', 'Anahtarlar masanın üstünde.'], ['She lives in a small town.', 'O küçük bir kasabada yaşıyor.'], ['The cat is sleeping under the bed.', 'Kedi yatağın altında uyuyor.']],
q: [['I usually get up ___ 7 a.m.', ['in', 'on', 'at', 'by'], 2, 'Saat → at.'],
['The shop is closed ___ Sundays.', ['in', 'on', 'at', 'for'], 1, 'Günler → on.'],
['He lived in Germany ___ 2015.', ['on', 'at', 'in', 'since'], 2, 'Yıl → in. (since 2015 da olabilirdi ama "lived" geçmiş zaman since ile uyumsuz.)'],
['I have lived here ___ ten years.', ['since', 'for', 'during', 'ago'], 1, 'Süre → for.']] });

T('t15', { title: 'Sayılabilen/sayılamayan: much, many, a lot of, few, little', yt: 'countable uncountable much many few little konu anlatımı', yten: 'much many a few a little countable uncountable',
html: `<ul><li>Sayılabilen: book, apple, idea (çoğul olur). Sayılamayan: water, money, information, advice, news, furniture (çoğul olmaz, a/an almaz).</li>
<li><b>many</b> + sayılabilen çoğul · <b>much</b> + sayılamayan (genelde soru/olumsuz). <b>a lot of</b> her ikisiyle.</li>
<li><b>a few</b> (birkaç, olumlu) / <b>few</b> (çok az, olumsuz anlam) + sayılabilen.</li>
<li><b>a little</b> (biraz) / <b>little</b> (çok az) + sayılamayan.</li>
<li>YDS'de çok çıkar: <code>a number of + çoğul</code> (birçok), <code>the number of</code> (... sayısı), <code>an amount of + sayılamayan</code>.</li></ul>`,
s: [['How many students are in your class?', 'Sınıfında kaç öğrenci var?'], ['I don\'t have much money.', 'Çok param yok.'], ['She has a lot of friends.', 'Onun çok arkadaşı var.'], ['There is a little milk in the fridge.', 'Buzdolabında biraz süt var.'], ['Few people know the truth.', 'Çok az insan gerçeği biliyor.'], ['Can you give me some advice?', 'Bana biraz tavsiye verebilir misin?']],
q: [['How ___ information do you need?', ['many', 'much', 'few', 'a few'], 1, 'information sayılamaz → much.'],
['I have ___ good friends, so I am not lonely.', ['few', 'a few', 'little', 'a little'], 1, 'Olumlu anlam + sayılabilen → a few.'],
['There is ___ hope. The situation is very bad.', ['a little', 'little', 'few', 'a few'], 1, 'Olumsuz anlam + sayılamayan → little.'],
['___ of students has increased this year.', ['A number', 'The number', 'An amount', 'Much'], 1, 'The number of ... has (tekil fiil).']] });

T('t16', { title: 'Karşılaştırma: -er / more / the most', yt: 'comparatives superlatives karşılaştırma konu anlatımı', yten: 'comparatives and superlatives',
html: `<ul><li>Kısa sıfat: <code>tall → taller → the tallest</code>, big → bigger → the biggest, easy → easier → the easiest.</li>
<li>Uzun sıfat: <code>important → more important → the most important</code>.</li>
<li>Düzensiz: good → better → the best · bad → worse → the worst · far → further → the furthest · many/much → more → the most · little → less → the least.</li>
<li><code>than</code> = -den daha: <code>He is older than me.</code></li>
<li>Eşitlik: <code>as tall as</code> (kadar), <code>not as ... as</code>. Pekiştirme: <code>much / far / a lot + comparative</code>: <code>much better</code>.</li></ul>`,
s: [['My brother is taller than me.', 'Erkek kardeşim benden daha uzun.'], ['This is the best day of my life.', 'Bu hayatımın en güzel günü.'], ['English is easier than German.', 'İngilizce Almancadan daha kolay.'], ['Health is more important than money.', 'Sağlık paradan daha önemli.'], ['She is as smart as her sister.', 'O, kız kardeşi kadar zeki.'], ['Today is much colder than yesterday.', 'Bugün dünden çok daha soğuk.']],
q: [['Ankara is ___ than Izmir in winter.', ['cold', 'colder', 'coldest', 'more cold'], 1, 'than → comparative.'],
['This is ___ expensive hotel in the city.', ['more', 'the most', 'most', 'the more'], 1, 'Üstünlük → the most.'],
['His English is ___ than mine.', ['gooder', 'more good', 'better', 'best'], 2, 'good → better.'],
['The test was ___ easier than I expected.', ['very', 'much', 'more', 'most'], 1, 'Comparative pekiştirme → much.']] });
