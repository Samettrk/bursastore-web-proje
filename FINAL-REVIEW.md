# BursaStore Demo · Nihai denetim

20 Aralık 2026 tarihli denetimde ders gereksinimleri, bildirilen hatalar ve proje davranışı güncel üretim çıktısında karşılaştırıldı. [PDF gereksinim tablosu](REQUIREMENTS.md)

## Düzeltilen hatalar

| Alan | Düzeltme |
| --- | --- |
| Kategori adresleri | `/kategori` ve `/kategori/` HTTP 404 döndürüyor. Geçersiz alt kategori ve fazla adres parçaları da 404 olarak sınandı. Geçici Express hatasında yeniden deneme kullanılabiliyor. |
| Filtreler | Beden, renk, özellik, sezon ve etiket seçenekleri ilgili katalog listesinden geliyor. Sabit ve karşılıksız seçenekler kaldırıldı. Yeşil ve mavi tonları ile eşdeğer yeşil-beyaz yazımları aynı filtre altında eşleşiyor. |
| Alt kategoriler | Boş sıralama kayıtlarında ürün kategorileri kullanılır. Bebek kundağı, yeni doğan seti, önlük, örgü eldiven ve futbol topu için kurgusal ürün eklendi. Tüm 37 alt kategoride en az bir katalog kaydı dönüyor. Bazı alt kategoriler mevcut arşiv ürünlerini gösteriyor. |
| Arama ve oturum penceresi | Masaüstünde ve mobilde öneri seçimi paneli kapatıyor. Rota değişiminde erken açılan pencerenin kapanmasına yol açan zamanlama giderildi. |
| Kargo ve sipariş | Bilgi sayfası sipariş ekranındaki iki kargo seçeneğiyle uyumlu. Hesap sayfaları başlık ve açıklama aldı. Sipariş detayı kişiselleştirilmiş forma baskısını gösteriyor. |
| Bileşenler | Favori düğmesinin `disabled` özelliği açıkça tanımlı. Sepet satırı ve ürün kartındaki molekül bağımlılıkları üst bileşenden sağlanan slotlar üzerinden kuruldu. |
| Teslim dosyaları | Önceki yerel uygulamanın ekranları galeriden çıkarıldı. Video canlı hedeften alınan iki ekran kesitini ve güncel demo alışverişini gösteriyor. Rapor ve test sayıları yeniden doğrulandı. |
| Son Baktıklarınız | Son altı ürün, tarayıcı sekmesinin oturumu boyunca en yeni önce olacak biçimde gösteriliyor. Açık ürün listeden çıkarılıyor. Kart bilgileri yerel Express kataloğundan geliyor. |
| Hızlı önizleme ve bülten | Önizleme beden, adet ve baskıyla sepete eklemeyi destekliyor. Ürün yükleme hatası yeniden denenebiliyor. Demo bülten tercihinin iptali sayfa yenilemesinden sonra korunuyor. |

## Son doğrulama

| Denetim | Sonuç |
| --- | --- |
| Kurulum ve derleme | Temiz `npm ci`, 84 Vue dosyası, strict TypeScript, `nuxt generate` ve `nuxt build` başarılı. `.output` güncel SSR çıktısını içerir. |
| Express ve katalog | 16 GET ucu, CORS, 400/404, fiyat sırası, filtre ve sayfalama geçti. 353 etkin ve 76 arşiv ürünü ile 1.871 yerel WebP dosyası doğrulandı. |
| Tarayıcı | Chrome’da **15 senaryo geçti**. 14’ü yerel demo, biri Firebase emülatörü. Son bakılan ürünler, bedenli hızlı alışveriş, bülten iptali, filtre, mobil düzen, hesap ve sipariş hatasından toparlanma sınandı. |
| Firebase | Emülatörde profil, adres, sepet ve sipariş kalıcılığı sınandı. Ayrı kurallar testi altı koleksiyonda UID yalıtımını doğruladı. |
| HTTP ve görseller | 518 rota kontrol edildi. 515 rota HTTP 200, üç geçersiz rota HTTP 404 verdi. 390, 820 ve 1440 piksel genişlikte 126 ekran görüntüsünde görünür görsel hatası veya yatay taşma kaydedilmedi. |
| Teslim | H.264 video 3:20 ve baştan sona çözüldü. Kısa rapor bir A4 sayfa. |

[Karşılaştırma galerisi](teslim/karsilastirma/index.html) · [Demo videosu](teslim/BURSASTORE-DEMO.mp4) · [Kısa rapor](teslim/KISA-RAPOR.pdf)

## Açık teslim maddeleri

- Öğretim üyesinin hedef site onayı ve özel GitHub deposuna öğretim üyesi erişimi bekleniyor. [Savunma ve onay taslağı](teslim/SAVUNMA.md)
- Sözlü savunma, dersin teslim sonrası adımıdır.
- Canlı hedefle görsel karşılaştırma giriş formu ve Forma liste kontrollerini örnekliyor. Hedefin tüm sayfa ve pencere durumlarının eşdeğerliği doğrulanmadı.
