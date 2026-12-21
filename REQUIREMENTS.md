# PDF teslim kontrolü

20 Aralık 2026 tarihli denetim, dersin yedi sayfalık gereksinim belgesini ve güncel BursaStore Demo’yu kapsar. Son test sonuçları ve ders tesliminde açık kalan işlemler [nihai denetimde](FINAL-REVIEW.md) yer alır.

| PDF | Gereksinim | Son durum |
| --- | --- | --- |
| 1–2 | Vue 3 Composition API, Nuxt 3, Vue Router, strict TypeScript, Pinia, Express, Firebase ve Atomic Design | 85 Vue dosyası ve strict TypeScript doğrulandı. |
| 2 | Hedef site ve öğretim üyesi onayı | Hedef BursaStore. Yazılı öğretim üyesi onayı bu denetimde doğrulanamadı. [Onay isteği taslağı](teslim/SAVUNMA.md) |
| 2 | Eğitim amaçlı arayüz ve örnek katalog | Ödeme, kargo ve stok simüle edilir. Ürün adları, açıklamaları ve fiyatları kurgudur. Yerel katalogda bebek kundağı, yenidoğan seti, bebek önlüğü, örgü eldiven ve futbol topu için yapay zekâyla üretilmiş özgün ürün görselleri bulunur. |
| 2–3 | 15 sayfa, 4 layout, 15 atom, 12 molekül, 8 organizma | 30 sayfa dosyası, 4 layout, 16 atom, 15 molekül ve 18 organizma. |
| 3 | 5 store, 6 composable, 3 middleware, 4 dinamik/iç içe rota | 6 store, 7 composable, 3 middleware. Ürün, kategori, koleksiyon, marka, hesap siparişi ve sipariş sonucu dinamik rotalara örnektir. |
| 3 | 12 Express ucu, en az 2 uçta sorgu seçenekleri, 4 Firestore koleksiyonu | 16 Express ucu ve 6 Firestore koleksiyonu. Ürün listesi ve arama filtreleme, sıralama ve sayfalama destekler. |
| 3 | 12 TypeScript tipi/arayüz, 3 ekran boyutu, 4 doğrulamalı form, 50 commit | `app/types` altında 41 adlandırılmış tip bildirimi, 3 ekran boyutu ve doğrulamalı giriş, kayıt, adres ve ödeme formları mevcut. Git geçmişi 50 commit eşiğini aşıyor. |
| 3 | Atomic Design bağımlılıkları | Atomlar bağımsızdır. Moleküller props, emit ve slot kullanır. Kart ve sepet satırındaki etkileşimli molekülleri üst katman bir araya getirir. Layout’lar yerleşim sağlar, sayfalar veriyi yükler. |
| 3–4 | 6 SSR, 4 SSG, 2 CSR ve README gerekçesi | Route kuralları eşikleri karşılıyor. `nuxt generate` on bilgi ve üç kimlik sayfasını statik HTML olarak üretti. [Render modu tablosu](README.md#sayfa-envanteri-ve-render-modu) |
| 4 | SEO, Open Graph, yükleme, hata, boş durum ve derleme | SSR ilk HTML’sinde başlık, açıklama ve Open Graph etiketleri doğrulandı. 536 rotanın sekizi iki sunumda da beklendiği gibi HTTP 404 verdi. Firebase oturum hatası sepet ve girişte gösteriliyor. Strict TypeScript ve iki derleme geçti. Playwright sonuçları SSR ve statik sunumda 22/22. |
| 4 | Express, tipli yanıt, örnek katalog ve CORS | Belge en az 100 ürün, 10 kategori ve 8 marka istiyor. Örnek katalogda 429 ürün, 15 ana kategori, 37 alt kategori ve 8 marka var. CORS, 400/404, arama, filtre, sıralama ve sayfalama sınandı. |
| 4 | Firebase Auth, UID kuralları, örnek kullanıcı ve sipariş | Firebase emülatöründe örnek alışveriş ve altı koleksiyonda UID yalıtımı yeniden doğrulandı. Aynı hesabın iki oturumunda sepet ve favori kayıtları birlikte korundu. Önceki bulut denetiminde Auth, profil ve sepet geri yüklemesi doğrulanmıştı. |
| 4 | Env örneği ve çalıştırma | Temiz `npm ci` tamamlandı. `.env.example` takipte. Yerel demo için Express ve Nuxt iki komutla başlar. |
| 5 | Zorunlu sayfa ve pencere listesi | Katalog, ürün, kimlik, sepet, üç adımlı ödeme, sipariş onayı, özel hesap, bilgi, hata ve 404 ekranları mevcut. Mini sepet, hızlı önizleme, masaüstü alt kategori menüsü, mobil menü ve filtre, adres penceresi, giriş ve toast bağlı. Galeride 58 ekranın üç boyuttaki 174 görüntüsü bulunuyor. [Ekran galerisi](teslim/karsilastirma/README.md) |
| 5 | Yapay zekâ günlüğü ve savunma | `AGENTS.md` ve 43 kayıtlı `AI-LOG.md` hazır. Öğrenci sözlü savunmayı teslimden sonra yapar. [Savunma notu](teslim/SAVUNMA.md) |
| 5–6 | Öğretim üyesine erişilebilir Git bağlantısı | Teslim deposu GitHub’da özel olarak bulunuyor. Öğretim üyesinin erişimi bu denetimde doğrulanamadı. [Teslim deposu](https://github.com/Samettrk/bursastore-web-proje) |
| 6 | README, örnek veri, 3–5 dakika video ve en çok 2 sayfa rapor | README ve yerel JSON/env örneği hazır. 4:04 video arama, ürün, sepet ve ödeme adımlarında hedef mağazayla karşılaştırma yapıyor. Filtre çekmecesi, stok bildirimi ve yurt dışı örnek sipariş son sürümden gösteriliyor. Kısa rapor bir A4 sayfa. [Videoyu indir](teslim/BURSASTORE-DEMO.mp4?raw=true) · [Raporu oku](teslim/KISA-RAPOR.md) · [PDF’yi indir](teslim/KISA-RAPOR.pdf?raw=true) |
| 7 | Teslim öncesi kontrol listesi | Açık kalan ders adımları ve doğrulama sonuçları kayda alındı. [Son teslim denetimi](FINAL-REVIEW.md) |

## Hedef site kapsamı

| Alan | Son karşılaştırma |
| --- | --- |
| Vitrin, liste ve ürün | Kategori, arama, beden, sıralama, sayfalama, ürün açıklaması, yorum ve ödeme seçeneklerinin yerel karşılıkları incelendi. Ürün sayfasındaki Son Baktıklarınız bölümü eklendi. Hızlı önizleme beden, adet ve baskı seçimiyle tamamlandı. [Forma listesi](https://www.bursastore.com/forma) · [Hedef ürün sayfası](https://www.bursastore.com/nb-2026-2027-yesil-forma) |
| Giriş, üyelik ve parola | Hedefin giriş, kayıt ve parola sıfırlama ekranları yerel örnek akışlarla eşlendi. Hesap rotaları oturum koruması kullanır. [Hedef giriş](https://www.bursastore.com/UyeGiris) · [Hedef parola sıfırlama](https://www.bursastore.com/SifremiUnuttum) |
| Sepet, teslimat ve hesap | Yerel ve Firebase emülatörü sipariş akışları uçtan uca doğrulandı. Önceki canlı oturum incelemesi adres, fatura, kargo, üyelik, sipariş grupları ve ödeme adımlarını ödeme onayına kadar kapsıyordu. Canlı ödeme sonrası durumlar bu denetimde doğrulanmadı. [Hedef sepet](https://www.bursastore.com/checkout) · [Hedef hesap](https://www.bursastore.com/Hesabim.aspx/) |
| Yardım ve bilgilendirme | Hedef alt menüsündeki bilgi ve iletişim sayfalarının proje karşılıkları incelendi. Demo bültenine aboneliği iptal etme ve tercihi yenileme sonrası koruma eklendi. [Hedef ana sayfa](https://www.bursastore.com/) · [Hedef yardım](https://www.bursastore.com/sik-sorulan-sorular) |

Videoda hedef mağazanın herkese açık ekranları ve oturumla açılan ödeme adımları projeyle yan yana gösterilir. Ana sayfa, forma kategorisi ve arama bölümlerinde güncel geniş ekran çekimleri kullanılır. Ödeme sonrasındaki ekranlar demo oturumundan alınmıştır. [Video akışı](teslim/README.md#video-akışı) · [Karşılaştırma galerisi](teslim/karsilastirma/README.md)

## Sonraki kapsam güncellemesi

Masaüstü ve mobil kataloglar aynı filtre çekmecesini kullanır. Videolu ürün filtresi yerel klibi olan ürünleri listeler. Ürün videosu ve telefonla sipariş pencerelerine ek olarak, tükenen ürün veya beden için hesapta stok bildirimi açılabilir. `/hesabim/stok-bildirimlerim` oturuma özel bir sayfadır. Yurt dışı adreslerinde kargo ücreti ürün adedine göre hesaplanır ve ödeme ile sipariş kaydına taşınır. Teslim videosu ve galeri bu akışları son sürümden gösterir.

Teslim sürümünde hem SSR hem statik çıktıda 22 Playwright testi (19 yerel demo ve 3 Firebase emülatörü) geçti. Her iki sunumda aynı 536 adres kontrol edildi. Bağımlılık denetiminde 14 kayıt 4’e düştü. Dört kayıt için önerilen Nuxt 4 yükseltmesi dersin Nuxt 3 koşuluyla çakışıyor. [Bağımlılık gerekçesi](FINAL-REVIEW.md#bağımlılık-denetimi)
