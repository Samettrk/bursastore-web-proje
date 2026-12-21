# BursaStore Demo · Web Programlama

[BursaStore](https://www.bursastore.com/), çok kategorili bir taraftar mağazası, sezon koleksiyonları, ürün varyantları, kişiselleştirme ve sipariş akışı sunduğu için seçildi. Eğitim projesinde 429 kurgusal ürün, 15 ana kategori, 37 alt kategori ve sekiz kurgu marka bulunur. Katalog ve kapaklarda yapay zekâyla üretilmiş özgün ürün görselleri kullanılır. Bebek kundağı, yenidoğan seti, bebek önlüğü, örgü eldiven ve futbol topu için ürüne uygun ayrı görseller bulunur. Ödeme, takip ve kargo işlemleri simülasyondur.

## Kurulum

Node.js 22.12 veya üzeri ve npm gerekir. Kurulumda bağımlılıkların sürüm uyarılarını önlemek için Node.js 24.12 veya üzerini kullanın. Son derleme ve sunum denetimi Node.js 22.12.0, tarayıcı testleri Chrome ile yapıldı. `.env.example` varsayılan değerleri gösterir. Yerel mod için bir `.env` oluşturmanız gerekmez.

```powershell
npm ci
npm run api
```

İkinci terminalde aynı klasörden çalıştırın.

```powershell
npm run dev
```

Mağaza [localhost:3000](http://127.0.0.1:3000), Express sağlık ucu [localhost:3001/api/health](http://127.0.0.1:3001/api/health). Site girdilerinde sentetik örnek bilgiler kullanın. Yerel veya emülatör modunda **Demo Kullanıcı ile Giriş** seçeneği bir örnek adres ve teslim edilmiş örnek sipariş ekler. Demo adresi `demo@bursastore.example`, parola `BursaDemo2026!`. Kayıt sayfasında ayrıca farklı örnek hesaplar açılabilir.

Kategori ve arama ekranlarında **Filtrele** düğmesi ürün sonuçlarının üstündedir. Beden, sezon ve fiyat filtreleriyle birlikte birden fazla ürün etiketi seçilebilir. **Videolu Ürünler** etiketi yerel tanıtım klibi olan ürünleri gösterir. Ürün detayından telefonla sipariş demosu için iletişim formu açılabilir ve tükenen beden bir demo hesaba kaydedilebilir.

Yurt dışı gönderimi denemek için teslimat adımında Türkiye dışında bir ülke ve ülke kodlu örnek numara girin. Ücret ilk ürün için 590 TL, her ek ürün için 120 TL olarak simüle edilir. Türkiye içi ücretsiz kargo eşiği yurt dışı gönderimine uygulanmaz.

## Derleme ve statik çıktı

Express çalışırken aşağıdaki komutları çalıştırın.

```powershell
npm run typecheck
npm run build
npm run start
```

Üretim sunucusunu başlatan `npm run start` komutu, varsa kökteki `.env` dosyasını yükler. Bilgisayardaki `.env` bulut moduna ayarlıysa demo hesabını açmak için PowerShell’de `$env:NUXT_PUBLIC_FIREBASE_MODE = 'local'` atayıp sunucuyu başlatın.

Statik sürüm için `npm run generate` çalıştırın. Ardından Express’in aynı portta çalıştığı diğer terminali durdurun ve `npm run api -- --static` ile çıktıyı API ile birlikte sunun. `http://127.0.0.1:3001` adresinde bilgi ve kimlik sayfaları üretilmiş HTML’den, dinamik katalog ve hesap rotaları tarayıcıda açılır. Bilinmeyen adresler HTTP 404 döndürür. SSR gereken değerlendirme için `npm run build` çıktısını kullanın. Statik ve SSR çıktıları aynı `.output` dizinine yazılır.

## Firebase modları

| Mod | Çalışma |
| --- | --- |
| `local` | Varsayılan. Tarayıcıda örnek hesap, ürün favorisi ve sipariş kaydı. Yerel parola sıfırlama adımında demo kodu ekranda görünür. |
| `emulator` | Firebase Auth ve Firestore yerel emülatörleri. Firebase hesabı veya bulut kimlik bilgisi gerekmez. |
| `cloud` | Size ait Firebase projesinde e-posta/şifre oturum açma ve UID ile ayrılmış Firestore kayıtları. |

Emülatör için Java ve Firebase CLI gerekir. Üçüncü terminalde `npx --yes firebase-tools emulators:start --project demo-bursastore --only auth,firestore` çalıştırın. Nuxt terminalinde `$env:NUXT_PUBLIC_FIREBASE_MODE = 'emulator'` atayıp Nuxt’u yeniden başlatın. Varsayılan `localhost` portları Auth için 9099 ve Firestore için 8080’dir. Firebase yapılandırması ile Firestore kuralları repo kökünde yer alır. [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite/install_and_configure), [Firebase Auth Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)

Bulut modunda kendi `.env` dosyanızı örnekten üretin. `NUXT_PUBLIC_FIREBASE_MODE=cloud` ve Firebase web uygulamasının proje kimliğini, API anahtarını, auth domain’ini ve app ID’sini girin. Firebase konsolunda e-posta/parola sağlayıcısını ve Firestore’u etkinleştirin. `firestore.rules` dosyasını kendi projenizde kurun. Servis hesabı anahtarı gerekmez. Ders için ayrılmış canlı örnek hesap ve sipariş mevcut. Proje sahibine ait yerel `.env.teslim-demo` dosyası sentetik hesap bilgilerini içerir. Depoyu klonlayanlar yerel demo hesabıyla aynı akışı çalıştırabilir.

Ders için açılan `bursastore-ders-projesi` Spark projesinde e-posta/parola ve Frankfurt bölgesindeki Firestore Standard doğrulandı. Bulut yapılandırması yerel ve Git tarafından yoksayılan `.env` dosyasındadır. Özel GitHub deposunu klonlayan biri örnek ayarlarla yerel demo modunu kullanabilir.

Firestore’da profil, demo destek talepleri ve stok bildirimleri için temel `users/{uid}` belgesi ve `addresses`, `cart`, `favorites`, `orders`, `reviews` alt koleksiyonları vardır. Kullanıcı yalnızca kendi UID yoluna erişir. Stok bildirimlerinin güncel durumu hesap sayfasında görüntülenir. Misafir sepeti ve favorileri tarayıcıda tutulur. Firebase e-posta sıfırlaması sağlayıcı üzerinden kullanılır.

## Sayfa envanteri ve render modu

| Mod | Rotalar | Gerekçe |
| --- | --- | --- |
| SSR | `/`, `/kategori/**`, `/urun/**`, `/arama`, `/markalar`, `/markalar/**`, `/koleksiyon/**`, `/en-cok-satanlar`, `/katalog-arsivi`, `/magazalarimiz` | Katalog ve kampanyalarda güncel Express verisi ile ilk HTML’yi sunar. |
| SSR | `/kargom-nerede` | İlk HTML yardım ve sorgu formunu sunar. Oturuma özel sonuç tarayıcıda hesaplanır. |
| SSG | `/hakkimizda`, `/sik-sorulan-sorular`, `/bize-ulasin`, `/gizlilik-ve-guvenlik`, `/iade-ve-degisim`, `/uyelik-sozlesmesi`, `/kullanim-kosullari`, `/mesafeli-satis-sozlesmesi`, `/siparis-ve-teslimat`, `/kvkk` | Örnek bilgi metinleri derleme sırasında HTML olarak üretilir. İletişim formu tarayıcıda doğrulanır. |
| SSR / statik çıktı | `/giris`, `/uye-ol`, `/sifremi-unuttum` | SEO etiketleri ve formlar ilk HTML’de yer alır. Sunucu çıktısı Firebase ayarlarını çalışma anında okur. `nuxt generate` statik HTML üretir. Oturum tarayıcıda işlenir. |
| CSR | `/sepet`, `/favorilerim`, `/hesabim`, `/hesabim/bilgilerim`, `/hesabim/adreslerim`, `/hesabim/yorumlarim`, `/hesabim/siparislerim`, `/hesabim/siparislerim/[id]`, `/hesabim/destek-taleplerim`, `/hesabim/hediye-ceklerim`, `/hesabim/para-puanlarim`, `/hesabim/iade-taleplerim`, `/hesabim/stok-bildirimlerim`, `/siparis/teslimat`, `/siparis/kargo`, `/siparis/odeme`, `/siparis/sonuc/[id]` | Oturum, tarayıcı sepeti, kullanıcı bilgisi veya kişisel sipariş verisi gerektirir. |
| Sistem | Bilinmeyen rota, ürün ve kategori için 404. Diğer hatalarda ortak hata görünümü. | HTTP durum kodunu koruyup ana sayfaya dönüş verir. |

## Klasörler ve API

- `app/components/atoms`, `molecules` ve `organisms` arayüz katmanlarını içerir. Dört `app/layouts` düzeni slot tabanlıdır. `app/pages` sayfa rotalarını ve veri yüklemeyi içerir.
- `app/types` katalog, kimlik, sepet ve sipariş sözleşmelerini içerir. `app/stores`, `app/composables` ve `app/middleware` uygulamanın durumunu, paylaşılan davranışını ve rota korumalarını içerir.
- `server-api/data` katalog JSON dosyalarını ve vitrin sıralarını içerir. `server-api/app.mjs` Express API’yi sunar. `server/api/[...path].ts` Nuxt içinden aynı kök altında bir vekil sunar.
- Express uçlarının yanıt sözleşmeleri `app/types/catalog.ts` içinde tanımlıdır. `npm run typecheck` katalog JSON verisini ve Express yanıtlarını da denetler.
- `public/images` yerel WebP katalog, kampanya ve kapak görsellerini içerir. Metin ve görsel adreslerini Express yerel JSON dosyalarından okur.

| GET yolu (`/api` altında) | İşlev |
| --- | --- |
| `/health` | Sağlık denetimi |
| `/products`, `/products/:slug`, `/products/:slug/related`, `/products/:slug/colors` | Ürün listesi, ayrıntı, benzerler, renk ailesi |
| `/categories`, `/categories/:slug` | Kategori ağacı ve üst kategori |
| `/brands`, `/brands/:slug`, `/brands/:slug/products` | Marka listesi, marka ve ürünleri |
| `/campaigns`, `/campaigns/:slug`, `/banners`, `/home` | Vitrinler ve bannerlar |
| `/search`, `/suggestions` | Türkçe katalog araması ve öneriler |

Liste sorguları `q`, `category`, `brand`, `tag`, `size`, `color`, `season`, `feature`, `available`, `min`, `max`, `sort`, `page` ve `limit` kullanabilir. Yanıttaki `facets` alanı kategori, marka veya aramaya uygun filtre seçeneklerini verir. Örnek sorgu `/api/products?category=forma&min=500&sort=price-asc&page=2&limit=12`.

## Test ve teslim

```powershell
node server-api/smoke.mjs
node scripts/check-components.mjs
$env:BASE_URL = 'http://127.0.0.1:3000'
npm run test:e2e -- --project desktop
```

Chrome yerine yüklü Edge için `$env:PLAYWRIGHT_CHANNEL = 'msedge'`. Rota ve ekran denetimi için `BASE_URL` ile üretim sunucusunun adresini ayarlayıp `node scripts/compare-local.mjs` çalıştırın. Sonuçlar `.verification/comparison` altında oluşturulur.

`npm run generate` sonrasında `node server-api/smoke.mjs --static` ile geçerli dinamik adresleri, üretilen bilgi sayfalarını ve HTTP 404 yanıtlarını sınayın.

Firebase denetimi için Auth ve Firestore emülatörlerini başlatın. Emülatör modundaki Nuxt uygulaması `http://127.0.0.1:3000` adresinde çalışıyorsa aşağıdaki komutları kullanın.

```powershell
node scripts/verify-firebase.mjs
$env:FIREBASE_WEB_URL = 'http://127.0.0.1:3000'
npm run test:e2e -- --project firebase
```

Firebase testi geçici bir örnek hesap oluşturup akış sonunda siler. Masaüstü senaryoları yerel demo modunda çalıştırılır.

- [PDF gereksinim denetimi](REQUIREMENTS.md) · [Nihai doğrulama sonuçları](FINAL-REVIEW.md) · [Nuxt 3 bağımlılık denetimi](FINAL-REVIEW.md#bağımlılık-denetimi)
- [Teslim dosyaları](teslim/README.md) · [Kısa raporu oku](teslim/KISA-RAPOR.md) · [PDF’yi indir](teslim/KISA-RAPOR.pdf?raw=true) · [Demo videosunu indir](teslim/BURSASTORE-DEMO.mp4?raw=true) · [Karşılaştırma galerisi](teslim/karsilastirma/README.md)
- [Aşama günlüğü](PROGRESS.md), [yapay zekâ günlüğü](AI-LOG.md) ve [savunma ile onay isteği taslağı](teslim/SAVUNMA.md)
- [Özel GitHub deposu](https://github.com/Samettrk/bursastore-web-proje). Öğretim üyesi erişimini depo sahibi verir. Hedef onayı ve sözlü savunma dersin teslim adımlarıdır.

## Bilinen kapsam sınırları

Hedef mağazayla karşılaştırma, gereksinim tablosunda listelenen ekran ve akışlarla sınırlı. Sipariş onayı ve hesapta sipariş detayı örnek sipariş üzerinden gösterilir. Son bakılanlar sekmenin oturumunda, demo bülten tercihi tarayıcıda tutulur. [Kapsam ve doğrulama](REQUIREMENTS.md)
