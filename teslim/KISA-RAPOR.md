# BursaStore Demo kısa proje raporu

[Tek sayfalık PDF’yi indir](KISA-RAPOR.pdf?raw=true)

## Amaç ve mimari

Proje, taraftar mağazasının alışveriş akışını örnek verilerle uygular. 429 ürün, 15 ana kategori ve sekiz kurgu marka Express’in okuduğu yerel JSON dosyalarından gelir. Nuxt 3 ve Vue 3 uygulaması strict TypeScript ve Pinia kullanır. Katalog sunucuda, bilgi sayfaları statik HTML olarak, hesap ve sepet tarayıcıda oluşturulur. Firebase Auth oturumu doğrular ve Firestore kuralları hesap verilerini UID ile ayırır.

## Karşılaşılan zorluklar

Boş sıralama listeleri bazı alt kategorilerin ürünlerini gizliyordu. Sıralı liste olmadığında kategori üyeliği kullanıldı ve boş kalan beş alt kategori için kurgusal ürün yazıldı. Filtre seçenekleri katalog verisine bağlandı. Sipariş kaydı başarısız olduğunda sepet korunuyor ve ödeme yeniden denenebiliyor. Hızlı önizleme beden ve baskı seçimiyle tamamlandı, Son Baktıklarınız bölümü ve demo bülten iptali eklendi.

## Yapay zekânın katkısı ve sınırı

Codex gereksinim denetimi, bileşen ve veri düzeltmeleri, testler ve teslim dosyalarında kullanıldı. ImageGen katalog ve vitrin fotoğraflarının örneklerini üretti. İlk uygulamada ürün geçişi sırasında eski geçmiş kartları görünüyordu. Geçmiş isteği geçerli ürün numaralarına bağlandı, eski istekler iptal edildi ve tarayıcı testi tekrarlandı. [Yapay zekâ kullanım günlüğü](../AI-LOG.md)

## Doğrulama ve teslim

Temiz kurulum, strict TypeScript, SSR derlemesi, statik üretim, 16 Express ucu ve 15 Playwright senaryosu geçti. Bir senaryo Firebase emülatöründe çalıştı. 3 dakika 20 saniyelik videonun 13 bölümünde canlı BursaStore referansı ve demo yan yana görünür. Karşılaştırma kategori, arama, ürün, giriş, sepet ve teslimatı kapsar. Ödeme ve sipariş onayı demo hesabında gösterilir. [Doğrulama ayrıntıları](../FINAL-REVIEW.md)

## Ders tesliminde açık kalanlar

Öğretim üyesinin hedef onayı ve özel depoya erişimi bekleniyor. Öğrenci sözlü savunmayı teslimden sonra yapacak. Canlı ödeme sonrası ve oturuma özel durumların tamamı doğrulanmadı.
