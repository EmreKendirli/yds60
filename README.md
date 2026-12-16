# YDS60 · 4 Aylık İngilizce Planım

Sıfırdan YDS'ye hazırlanmak için 120 günlük çalışma uygulaması: her gün 20 yeni kelime (toplam ~2000), aralıklı tekrar, 47 gramer/strateji konusu ve video linkleri, YDS tarzı mini testler, cümle kurma + çeviri, telaffuz pratiği.

## Kullanım

| Nerede | Nasıl |
|---|---|
| **Android telefon** | [Son APK'yı indir](https://github.com/EmreKendirli/yds60/releases/latest/download/YDS60.apk), aç, "bilinmeyen kaynaklara izin ver" de ve kur. |
| **Tarayıcı (her cihaz)** | https://emrekendirli.github.io/yds60/ (Chrome'da menü → "Ana ekrana ekle") |
| **Bilgisayar (yerel)** | `baslat.bat` dosyasına çift tıkla (Python gerekir; DeepL çevirisi de çalışır). |

İlerleme her cihazda o cihaza kaydedilir. Cihaz değiştirirken **Ayarlar → Yedekleme** ile taşı.

## Otomatik güncelleme nasıl çalışır?

- APK, uygulama içeriğini GitHub Pages'ten yükler. `www/` klasöründeki bir değişiklik `main` dalına gönderildiğinde **Web (GitHub Pages)** iş akışı siteyi yayınlar; telefon bir sonraki açılışta yeni sürümü kendiliğinden alır. APK'yı yeniden kurmak gerekmez.
- İnternet yokken son açılan sürüm çalışır (service worker önbelleği).
- `android/`, `capacitor.config.json` veya paketler değişirse **Android APK** iş akışı yeni APK'yı derleyip Releases'e koyar. Eski APK'larda uyarı göstermek için `www/js/core.js` içindeki `MIN_SHELL` ve `capacitor.config.json` içindeki `YDS60App/<sayı>` birlikte artırılır.

## Proje yapısı

```
www/                 Web uygulaması (tek kaynak: APK, GitHub Pages, yerel ve claude.ai sürümü)
  data/words*.js     Kelime listesi: kelime|türkçe|örnek cümle (günde 20, sırayla)
  data/grammar*.js   Konu anlatımları, cümle kur cümleleri, test soruları
  data/plan.js       120 günlük plan, fazlar, dinleme rutinleri, kanallar
  js/core.js         Kayıt, aralıklı tekrar (SM-2), ses, çeviri, ortam tespiti
  js/views*.js       Ekranlar
  sw.js              Çevrimdışı önbellek
android/             Capacitor Android projesi (seslendirme, konuşma tanıma, geri tuşu eklentileri)
server.py            Yerel sunucu + DeepL aracısı (baslat.bat ile)
```

## İmza anahtarı

APK her sürümde aynı anahtarla imzalanır (GitHub Secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`). Anahtar depoda **yoktur**; yedeği yalnızca geliştirici bilgisayarındaki `keystore/` klasöründedir. Anahtar kaybolursa yeni APK eskisinin üzerine kurulamaz.
