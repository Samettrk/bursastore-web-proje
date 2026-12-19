# Yapay zekâ kullanım günlüğü

Bu oturumda Codex ile geliştirme, PowerShell ve Node.js ile veri/derleme, Poppler ile PDF incelemesi, Playwright ile tarayıcı denetimi yapıldı. Önceki yerel Bursestore sitesi de yapay zekâ kullanılarak geliştirilmişti. Eski proje, bileşen örnekleri, tasarım değişkenleri, yerel özgün görseller ve katalog envanteri için referans olarak kullanıldı. Bu depoda yeni Nuxt 3 ve Express temelinin üzerine işlevler aşamalı olarak uygulandı.

| İşlem | İstem veya amaç | Çıktı ve sonradan yapılan düzeltme |
| --- | --- | --- |
| 1 | PDF’nin yedi sayfasını eksiksiz incele. | Poppler ile yedi sayfa görüntülendi. PDF içeriği sayısal ve işlevsel teslim kriterlerine dönüştürüldü. |
| 2 | Eski projeye dokunmadan ayrı bir depo başlat. | Çalışma klasöründe `web proje` kuruldu. Git tarihi doğal gelişim sırasıyla kayıt altına alındı. |
| 3 | Katalog, kategori ve arşivi koru. | Yerel 424 kaydın ürün, marka, galeri ve kategori ilişkileri denetlendi. Sekiz örnek marka eklendi, açıklamalar demo metniyle oluşturuldu. |
| 4 | Kaynak ve telif kurallarını uygula. | Önceki görsel envanterinde özgün olarak belgelenmiş yerel varlıkların kullanılan dosyaları seçildi. Resmî hedefe otomatik istek gönderen eski betikler yeni projeye alınmadı. |
| 5 | Express ile tipli katalog uçları kur. | JSON sorgu motoru, SSR vekili ve CORS/hata testleri eklendi. Ayrı renk varyantı ucu son denetimde eklendi. |
| 6 | Atomic Design katmanlarını ayrı tut. | Bazı mevcut temel görsel atomlar TS’ye taşındı. Katalog, satır, filtre, galeri, modal ve form bileşenleri yeni veri sözleşmelerine bağlandı. |
| 7 | Kullanıcı akışlarını proje kurallarına uyarla. | Sentetik hesap, adres, kargo, ödeme ve sipariş işlemleri eklendi. Eski referanstaki kodlu parola sıfırlama ve ödeme ayrıntıları ikinci turda tamamlandı. |
| 8 | Firestore’u UID temelli tasarla. | İstemci eklentisi, yerel ve Firebase sürücüleri ile altı koleksiyonun sahiplik kuralları yazıldı. Emülatör ve bulut sonuçları nihai raporda ayrı belirtilir. |
| 9 | Strict TS ve SSR hatalarını düzelt. | useFetch dönüşünün asenkron açılması, route bağlamı ve atom prop tipleri düzeltildi. Strict TypeScript derlemesi geçti. |
| 10 | İki yerel uygulamayı aynı boyutta karşılaştır. | 506 ortak HTTP rotası ve üç boyutta ekran görüntüleri alındı. İlk karşılaştırmada Nuxt 3 public dizini ayarı ve logo iç içe bağlantısı düzeltildi. |
| 11 | Tarayıcı iş akışlarını denetle. | Arama/filtre, ürün/galeri, ödeme, kayıt, iletişim ve mobil gezinme için Playwright senaryoları yazıldı. İlk testte erken hydration ve belirsiz alan seçicileri belirlendi, testler sayfa hazır durumunu bekleyecek biçimde düzenlendi. |
| 12 | Teslimde gerçek doğrulama ve sınırlamaları belirt. | Temiz kurulum, typecheck, build, generate, Express, tarayıcı sonuçları, yerel Git geçmişi ve açık dış bağımlılıklar nihai değerlendirmeye yazıldı. |
| 13 | Teslimi logo, ürün görseli ve Atomic Design şartlarına göre düzelt. | Raster katalog görsellerinde görülen marka işaretleri örnek çizimlerle değiştirildi. Galeri adresleri korundu. Beş atomun bileşen bağımlılığı kaldırıldı, rota yan etkisi ortak panel bileşeninde bırakıldı, kampanya verisi sayfalara taşındı ve anasayfaya boş vitrin görünümü eklendi. |
| 14 | Teslim ekranlarında arka plan görsellerini de doğrula. | Forma ve Outlet kapaklarının katalogda tanımlı olduğu, ancak dosyalarının eksik kaldığı görüldü. İki örnek kapak eklendi. API denetimine tüm katalog görsel yolları, ekran denetimine CSS arka planları dahil edildi. |
| 15 | Özel GitHub teslimi ve canlı hedef ekranlarıyla karşılaştırma. | Herkese açık hedef ekranları tarayıcıdan incelendi. Hazır örnek forma baskısı ve ürün ödeme tablosu eklendi. Aynı taksit tanımları ödeme adımında kullanıldı. Savunma notu ve hedef site onayı taslağı teslim dosyalarına eklendi. |
| 16 | Canlı Firebase kurulumu ve erişim doğrulaması. | Spark planında web uygulaması, e-posta/parola girişi ve Frankfurt Firestore kuruldu. Depodaki UID kuralları yayımlandı. Canlı SDK ve Playwright testleri çalıştırıldı, örnek hesaplar silindi ve yerel yapılandırma Git dışında bırakıldı. |
| 17 | PDF’yi son kez madde madde denetle ve görselleri kontrol et. | Kullanım Koşulları için SSG rota ve gezinme bağlantısı eklendi. Canlı teslim hesabı ile örnek sipariş doğrulandı. Görseller ve PDF eşikleri yeniden denetlendi. Canlı testte profil yazımı bitmeden görünen başarı bildirimi, Firestore onayını bekleyecek şekilde düzeltildi. Video, canlı hedefin logosuz giriş formu ile proje formunun yan yana görüntüsünü içerecek şekilde güncellendi. |
| 18 | Fotoğraf gerçekçiliğinde katalog, galeri, kategori, marka ve kampanya görselleri üret. | ImageGen ile stüdyo ürün fotoğrafları, ön ve arka forma çekimleri, kategori ve sekiz kurgu marka için ayrı editoryal kapaklar, kampanya fotoğrafları üretildi. Ürün ailesi, tip, renk ve desen eşleşmelerinden WebP renk ve kadraj varyantları hazırlandı. PDF’nin örnek veri ve telif şartları yeniden kontrol edildi. |

Görsel üretim istemlerinde açık stüdyo fonu, görünür kumaş dokusu ve dikişler, eşleşen ön ve arka forma çekimleri, doğal ışıklı spor giyim sahneleri ve özgün geometrik desenler istendi. İstemler resmî arma, üretici logosu, sponsor metni ve filigranı dışladı. Marka kapaklarının sahneleri her kurgu marka için ayrı tanımlandı.

Öğretmen onayı ve öğrencinin sözlü savunması insan tarafından yapılır. Çalışmaya gerçek kişisel veri ve canlı servis anahtarı eklenmedi.
