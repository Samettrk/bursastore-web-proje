# BursaStore Demo kısa proje raporu

[Tek sayfalık PDF’yi indir](KISA-RAPOR.pdf?raw=true)

## Amaç ve mimari

Proje, taraftar mağazasının alışveriş akışını örnek verilerle uygular. 429 ürün, 15 ana kategori ve sekiz kurgu marka Express’in okuduğu yerel JSON dosyalarından gelir. Nuxt 3 ve Vue 3 uygulaması strict TypeScript ve Pinia kullanır. Katalog sunucuda, bilgi sayfaları statik HTML olarak, hesap ve sepet tarayıcıda oluşturulur. Firebase Auth oturumu doğrular ve Firestore kuralları hesap verilerini UID ile ayırır.

## Karşılaşılan zorluklar

Boş sıralama listeleri bazı alt kategorilerin ürünlerini gizliyordu. Sıralı liste olmadığında kategori üyeliği kullanıldı ve boş kalan beş alt kategori için kurgusal ürün yazıldı. Filtre seçenekleri katalog verisine bağlandı. Sipariş kaydı başarısız olduğunda sepet korunuyor ve ödeme yeniden denenebiliyor. Hızlı önizleme beden ve baskı seçimiyle tamamlandı, Son Baktıklarınız bölümü ve demo bülten iptali eklendi.

Giriş, kayıt ve şifre sıfırlama sayfalarının ilk HTML’ine sayfaya özel başlık, açıklama ve Open Graph etiketleri eklendi. Firebase oturumu yüklenemediğinde sepet, mini sepet ve kimlik formları hata mesajı gösteriyor. Korumalı sayfadan girişe yönlendirilirken dönüş adresi korunuyor.

İki açık oturumda sepet güncellemesinin favorileri silebildiği görüldü. Sepet ve favori yazmaları ayrıldı ve her iki kaydın da sayfa yenilemesinden sonra korunduğu emülatörde doğrulandı.

## Yapay zekânın katkısı ve sınırı

Codex ve Claude Code, gereksinim denetimi, bileşen ve veri düzeltmeleri, testler ve teslim dosyalarında kullanıldı. ImageGen katalog ve vitrin görsellerini üretti. Üretilen ilk akışta ürün değişince eski geçmiş kartları görünüyordu. Geçmiş isteği geçerli ürün numaralarına bağlandı, eski istekler iptal edildi ve tarayıcı testi tekrarlandı. [Yapay zekâ kullanım günlüğü](../AI-LOG.md)

## Doğrulama ve teslim

Temiz kurulum, strict TypeScript, SSR ve statik derlemeler ile 16 Express ucu doğrulandı. Son sürümde 20 Playwright testi geçti. 4:04 video ve 174 ekranlık galeri filtre çekmecesini, stok bildirimini ve adres seçiminden sipariş kaydına kadar yurt dışı kargo demosunu gösterir. [Doğrulama ayrıntıları](../FINAL-REVIEW.md)

## Ders tesliminde açık kalanlar

Hedef site onayı ve öğretim üyesinin özel depoya erişimi bu denetimde doğrulanamadı. Sözlü savunma teslimden sonra öğrenci tarafından yapılır. Canlı mağazayla karşılaştırma, gereksinim tablosunda listelenen ekran ve akışlarla sınırlı.
