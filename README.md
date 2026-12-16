# YDS60 · 4 Aylık İngilizce Planım

Sıfırdan YDS'ye hazırlanmak için 120 günlük çalışma uygulaması (Android): her gün 20 yeni kelime (toplam ~2000), aralıklı tekrar, 47 gramer/strateji konusu ve video linkleri, YDS tarzı mini testler, cümle kurma + çeviri, telaffuz pratiği (telefonun konuşma tanıma ve seslendirme servisleriyle).

**Bildirimler:** her akşam seçilen saatte (varsayılan 20:00) o günün planıyla hatırlatma (görevler bittiyse o gün gelmez) ve yanlış yapılan kelimelerin 10 dakikalık bekleme süresi dolunca "şimdi sor" bildirimi. Ayarlar → Bildirimler'den açılıp kapatılır.

Uygulamanın tüm kodu APK'nın içindedir: web sitesi ya da sunucu yoktur, internetsiz de çalışır (yalnızca çeviri, video linkleri ve güncelleme kontrolü internet ister).

## Kurulum

1. Telefonda **[YDS60.apk](https://github.com/EmreKendirli/yds60/releases/latest/download/YDS60.apk)** dosyasını indir.
2. Aç; Android sorarsa "Bu kaynaktan yüklemeye izin ver" de ve **Yükle**'ye bas.

## Güncelleme nasıl çalışır?

- `main` dalına yapılan her gönderimde **Android APK** iş akışı uygulamayı derler, imzalar ve Releases'e yeni sürüm (`v1.<n>`) olarak koyar.
- Uygulama açılışta (ve arka plandan dönünce, en fazla 3 saatte bir) GitHub'daki son sürüme bakar. Yeni sürüm varsa **Bugün** ekranında **Güncelle** düğmesi çıkar; inen dosya açılıp **Güncelle**'ye basılır. İlerleme silinmez, çünkü her sürüm aynı anahtarla imzalanır.
- Elle kontrol: **Ayarlar → Güncellemeleri kontrol et**.

## Bilgisayarda

`baslat.bat` dosyasına çift tıkla (Python gerekir). Uygulama tarayıcıda açılır; DeepL çevirisi de çalışır. İlerleme her cihazda o cihaza kaydedilir; taşımak için **Ayarlar → Yedekleme**.

## Proje yapısı

```
www/                 Uygulama kodu (APK'nın içine gömülür)
  data/words*.js     Kelime listesi: kelime|türkçe|örnek cümle (günde 20, sırayla)
  data/grammar*.js   Konu anlatımları, cümle kur cümleleri, test soruları
  data/plan.js       120 günlük plan, fazlar, dinleme rutinleri, kanallar
  js/core.js         Kayıt, aralıklı tekrar (SM-2), ses, çeviri, ortam tespiti
  js/views*.js       Ekranlar, güncelleme kontrolü
android/             Capacitor Android projesi (seslendirme, konuşma tanıma, uygulama eklentileri)
server.py            Bilgisayarda yerel sunucu + DeepL aracısı (baslat.bat ile)
```

## İmza anahtarı

APK her sürümde aynı anahtarla imzalanır (GitHub Secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`). Anahtar depoda **yoktur**; yedeği geliştirici bilgisayarındaki `keystore/` klasöründedir. Anahtar kaybolursa yeni APK eskisinin üzerine kurulamaz.
