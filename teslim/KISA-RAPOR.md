# BursaStore Demo kısa proje raporu

[Tek sayfalık PDF’yi indir](KISA-RAPOR.pdf?raw=true)

## Amaç ve mimari

Proje, taraftar mağazasının alışveriş akışını örnek verilerle uygular. 429 ürün, 15 ana kategori ve sekiz kurgu marka Express’in okuduğu yerel JSON dosyalarından gelir. Nuxt 3 ve Vue 3 uygulaması strict TypeScript ve Pinia kullanır. Katalog sunucuda, bilgi sayfaları statik HTML olarak, hesap ve sepet tarayıcıda oluşturulur. Firebase Auth oturumu doğrular ve Firestore kuralları hesap verilerini UID ile ayırır.

## Karşılaşılan zorluklar

Boş sıralama listeleri bazı alt kategorilerin ürünlerini gizliyordu. Sıralı liste olmadığında kategori üyeliği kullanıldı ve boş kalan beş alt kategori için kurgusal ürün yazıldı. Filtre seçenekleri katalog verisine bağlandı. Sipariş kaydı başarısız olduğunda sepet korunuyor ve ödeme yeniden denenebiliyor. Hızlı önizleme beden ve baskı seçimiyle tamamlandı, Son Baktıklarınız bölümü ve demo bülten iptali eklendi.

Giriş, kayıt ve şifre sıfırlama sayfalarının ilk HTML’ine sayfaya özel başlık, açıklama ve Open Graph etiketleri eklendi. Firebase oturumu yüklenemediğinde sepet, mini sepet ve kimlik formları hata mesajı gösteriyor. Korumalı sayfadan girişe yönlendirilirken dönüş adresi korunuyor.

İki açık oturum aynı favori listesini yazınca ilk değişiklik kayboluyordu. Firestore işlemi artık ekleme ve çıkarma işlemlerini güncel belgeye ürün bazında uyguluyor. Kayıtların yenilemeden sonra korunduğu emülatörde doğrulandı.

## Yapay zekânın katkısı ve sınırı

Codex ve Claude Code, gereksinim denetimi, bileşen ve veri düzeltmeleri, testler ve teslim dosyalarında kullanıldı. ImageGen katalog ve vitrin görsellerini üretti. Üretilen ilk akışta ürün değişince eski geçmiş kartları görünüyordu. Geçmiş isteği geçerli ürün numaralarına bağlandı, eski istekler iptal edildi ve tarayıcı testi tekrarlandı. [Yapay zekâ kullanım günlüğü](../AI-LOG.md)

## Doğrulama ve teslim

Temiz kurulum, Node.js 22.12.0 ile strict TypeScript, 16 tipli Express ucu ve 536 rota doğrulandı. SSR ve statik çıktılarda Playwright testleri 21/21 geçti. 4 dakika 4 saniyelik videoda hedef sitenin logoları ve ürün görselleri maskeli. Video ve 174 ekranlık galeri alışveriş akışını gösterir. [Doğrulama ayrıntıları](../FINAL-REVIEW.md)

Bağımlılık uyarıları 14’ten 4’e düştü. Kalan dört orta önem dereceli kayıt için npm Nuxt 4.7.1 öneriyor. Dersin Nuxt 3 şartı nedeniyle 3.21.11 korundu. Yüksek ve kritik kayıt sayısı 0. [Bağımlılık denetimi](../FINAL-REVIEW.md#bağımlılık-denetimi)

## Ders tesliminde açık kalanlar

Hedef site onayı ve öğretim üyesinin özel depoya erişimi bu denetimde doğrulanamadı. Sözlü savunma teslimden sonra öğrenci tarafından yapılır. Canlı mağazayla karşılaştırma, gereksinim tablosunda listelenen ekran ve akışlarla sınırlı.
