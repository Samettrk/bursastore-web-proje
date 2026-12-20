# BursaStore Demo · Nihai denetim

20 Aralık 2026 tarihli teslim denetimi, ders belgesinin yedi sayfasını ve temiz kurulumdan üretilen BursaStore Demo’yu kapsar. Yerel alışveriş ile Firebase emülatörü akışları, Nuxt’un üretim ve statik çıktılarında yeniden sınandı. [PDF gereksinim tablosu](REQUIREMENTS.md)

## Düzeltilen hatalar

| Alan | Düzeltme |
| --- | --- |
| Kategori adresleri | `/kategori` ve `/kategori/` HTTP 404 döndürüyor. Geçersiz alt kategori ve fazla adres parçaları da 404 olarak sınandı. Geçici Express hatasında yeniden deneme kullanılabiliyor. |
| Statik sunumda 404 | `npm run api -- --static`, bilinmeyen sayfalara ve bulunamayan katalog kayıtlarına HTTP 404 ile hata sayfasını döndürüyor. Geçerli katalog, sepet ve özel hesap rotaları tarayıcıda açılıyor. |
| Filtreler | Beden, renk, özellik, sezon ve etiket seçenekleri ilgili katalog listesinden geliyor. Sabit ve karşılıksız seçenekler kaldırıldı. Yeşil ve mavi tonları ile eşdeğer yeşil-beyaz yazımları aynı filtre altında eşleşiyor. |
| Alt kategoriler | Boş sıralama kayıtlarında ürün kategorileri kullanılır. Bebek kundağı, yeni doğan seti, önlük, örgü eldiven ve futbol topu için kurgusal ürün eklendi. Tüm 37 alt kategoride en az bir katalog kaydı dönüyor. Bazı alt kategoriler mevcut arşiv ürünlerini gösteriyor. |
| Arama ve oturum penceresi | Masaüstünde ve mobilde öneri seçimi paneli kapatıyor. Rota değişiminde erken açılan pencerenin kapanmasına yol açan zamanlama giderildi. |
| Kargo ve sipariş | Bilgi sayfası sipariş ekranındaki iki kargo seçeneğiyle uyumlu. Hesap sayfaları başlık ve açıklama aldı. Sipariş detayı kişiselleştirilmiş forma baskısını gösteriyor. |
| Bileşenler | Favori düğmesinin `disabled` özelliği açıkça tanımlı. Sepet satırı ve ürün kartındaki molekül bağımlılıkları üst bileşenden sağlanan slotlar üzerinden kuruldu. |
| Teslim dosyaları | Önceki yerel uygulamanın ekranları galeriden çıkarıldı. Video, canlı mağazanın güncel tarayıcı ekranlarını ve demo alışverişini gösteriyor. Rapor ve test sayıları yeniden doğrulandı. |
| Son Baktıklarınız | Son altı ürün, tarayıcı sekmesinin oturumu boyunca en yeni önce olacak biçimde gösteriliyor. Açık ürün listeden çıkarılıyor. Kart bilgileri yerel Express kataloğundan geliyor. |
| Hızlı önizleme ve bülten | Önizleme beden, adet ve baskıyla sepete eklemeyi destekliyor. Ürün yükleme hatası yeniden denenebiliyor. Demo bülten tercihinin iptali sayfa yenilemesinden sonra korunuyor. |
| Kategori menüsü ve arama | Masaüstünde alt kategoriler klavyeyle açılıyor. Escape menüyü kapatıp odağı düğmeye döndürüyor. Arama önerileri yalnızca alandaki güncel sorguyla eşleştiğinde gösteriliyor. |
| Ürün ve sepet tutarı | Seçilen adet ve forma baskısının toplamı ürün sayfası ve hızlı önizlemede gösteriliyor. Önizleme ve sepet aynı fiyat hesabını kullanıyor. |
| Özel hesap verisi | Profil ve yorum değişiklikleri kalıcı yazma tamamlanınca ekrana işleniyor. Başarısız yorum kaydında metin korunuyor. Firebase kitaplıkları emülatör ve bulut modunda yükleniyor. |
| Kimlik sayfalarının SEO etiketleri | Giriş, kayıt ve şifre sıfırlama sayfaları ilk HTML’de sayfaya özel başlık, açıklama ve Open Graph etiketleri sunuyor. Sunucu çıktısı Firebase ayarlarını çalışma anında okuyor. `nuxt generate` üç sayfayı da statik HTML olarak üretiyor. |
| Firebase oturum yükleme hatası | Firebase oturumu yüklenemediğinde sepet, mini sepet ve kimlik formları hata mesajı gösteriyor. Korumalı rotadan girişe yönlendirilirken dönüş adresi korunuyor. |
| İki oturumda sepet ve favoriler | Sepet ve favori değişiklikleri kendi Firestore belgelerine yazılıyor. Sipariş oluşturma ve sepetten düşme tek Firestore yazma grubu olarak kaydediliyor. Aynı hesapla iki ayrı tarayıcı oturumu açıldığında sepet ve favori kayıtları sayfa yenilemesinden sonra birlikte görüldü. |
| Aynı anda açık iki oturumda favoriler | Firestore işlemi güncel kayda ürün bazındaki ekleme ve çıkarma değişikliklerini uygular. İki oturumun aynı favori belgesine yaptığı değişiklikler yeniden yükleme sonrasında sınandı. |
| Misafir sepetini hesaba taşıma | Girişte aynı ürün ve beden için adetler stok sınırına kadar birleşir. Birleşen adet sayfa yenilemesinden sonra korunur. |
| Tiplerin konumu | Uygulama tipleri `app/types` altında yer alır. Express’in 16 katalog ucunun yanıt sözleşmesi `app/types/catalog.ts` içindedir ve `npm run typecheck` ile denetlenir. |

## Son doğrulama

| Denetim | Sonuç |
| --- | --- |
| Kurulum ve derleme | Temiz kopyada `npm ci` tamamlandı. Node.js 22.12.0 ile 85 Vue dosyası, strict TypeScript, `nuxt build` ve `nuxt generate` doğrulandı. Statik çıktıda on bilgi ve üç kimlik sayfası HTML olarak üretildi. |
| Express ve katalog | 16 GET ucu, CORS, 400/404, fiyat sırası, filtre ve sayfalama geçti. 353 etkin ve 76 arşiv ürünü ile 1.871 yerel WebP dosyası doğrulandı. |
| Tarayıcı | Chrome ile **SSR’de 22/22 ve statik çıktıda 22/22 Playwright testi** geçti. Her koşuda 19 yerel demo ve üç Firebase emülatörü senaryosu çalıştı. Arama, filtre, oturum, sepet, adres, yurt içi ve yurt dışı sipariş, hata ekranları ve hesap akışları sınandı. |
| Firebase | Emülatörde profil, yorum, adres, sepet, favori ve sipariş kalıcılığı sınandı. Ayrı kurallar testi altı koleksiyonda UID yalıtımını doğruladı. İki oturum testi eski sürümde favori kaybını yeniden üretti ve düzeltmeden sonra geçti. |
| HTTP ve görseller | Üretim ve statik sunumda 536 rota kontrol edildi. Yönlendirmeler takip edildiğinde her iki sunumda 528 rota HTTP 200, sekiz geçersiz rota HTTP 404 verdi. Herkese açık SSR rotalarının ilk HTML’sinde başlık, açıklama ve Open Graph etiketleri denetlendi. 390, 820 ve 1440 pikselde 174 ekran kontrolünde yatay taşma, yüklenmeyen görünür görsel veya Vue uyarısı görülmedi. |
| Bağımlılık uyumu | Node.js 22.12.0’da SVGO’nun ESM ve CommonJS çıkışları ile PostCSS üzerinden SVG optimizasyonu önceki çıktıyla eşleşti. Archiver dosya deseniyle doğru girdiyi seçti ve ZIP’ten çıkarılan içeriğin kaynakla aynı olduğu doğrulandı. |
| Teslim | 4:04 videoda hedef ile demo ekranları yan yana gösteriliyor. Ana sayfa, forma kategorisi ve aramada geniş referans çekimleri kullanılıyor. Filtre, stok bildirimi ve yurt dışı sipariş akışı gösteriliyor. Galeride üç ekran boyutunda 174 görüntü var. Kısa rapor bir A4 sayfa. |

[Karşılaştırma galerisi](teslim/karsilastirma/README.md) · [Demo videosunu indir](teslim/BURSASTORE-DEMO.mp4?raw=true) · [Kısa raporu oku](teslim/KISA-RAPOR.md) · [PDF’yi indir](teslim/KISA-RAPOR.pdf?raw=true)

## Bağımlılık denetimi

`npm audit --omit=dev` sonucu 14 orta önem dereceli paket kaydından 4’e düştü. Tam `npm audit` de 4 orta önem dereceli kayıt bildirdi. Her iki sonuçta yüksek ve kritik kayıt sayısı 0. `archiver@8.0.0` altında `readdir-glob` 4.0.0’a, `svgo@4.1.0` altında `css-select` 7.0.0’a ve `css-what` 8.1.0’a sabitlendi. Böylece arşivleme ve SVG işleme zincirlerine bağlı 10 kayıt giderildi. [Bağımlılık kısıtları](package.json) · [npm overrides belgeleri](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#overrides)

Kalan kayıtlar `nuxt`, `@nuxt/nitro-server`, `@nuxt/schema` ve `@nuxt/vite-builder` paketlerine ait. Denetim tarihinde npm’in `3x` etiketi 3.21.11’i gösteriyordu ve dört kayıt için de önerilen çözüm Nuxt 4.7.1’e yükseltmekti. Ders belgesi Nuxt 3’ü zorunlu tuttuğu için Nuxt 3.21.11 korundu. Nuxt çekirdeği ile ona bağlı iç paketleri aynı sürüm hattında tutmak için bu paketlere ayrı ayrı Nuxt 4 sürümü zorlanmadı. [Nuxt 3.21.11 sürümü](https://github.com/nuxt/nuxt/releases/tag/v3.21.11) · [Nuxt 4.7.1 sürümü](https://github.com/nuxt/nuxt/releases/tag/v4.7.1)

## Açık teslim maddeleri

- Öğretim üyesinin hedef site onayı ve özel GitHub deposuna erişimi bu denetimde doğrulanamadı. [Savunma ve onay taslağı](teslim/SAVUNMA.md)
- Sözlü savunma, dersin teslim sonrası adımıdır.
- Hedef mağazayla eşdeğerlik, gereksinim tablosunda belirtilen ekran ve akışlarla sınırlı. Sipariş onayı ve sipariş kaydı eğitim projesinin demo oturumunda gösteriliyor.
- Bu denetimde Firebase Auth ve Firestore yerel emülatörlerde sınandı. Bulut ortamı doğrulaması önceki denetime aittir.
