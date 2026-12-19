# PDF teslim kontrolü

20 Aralık 2026 tarihli denetim, dersin yedi sayfalık gereksinim belgesini ve güncel BursaStore Demo’yu kapsar. Son test sonuçları ve ders tesliminde açık kalan işlemler [nihai denetimde](FINAL-REVIEW.md) yer alır.

| PDF | Gereksinim | Son durum |
| --- | --- | --- |
| 1–2 | Vue 3 Composition API, Nuxt 3, Vue Router, strict TypeScript, Pinia, Express, Firebase ve Atomic Design | 84 Vue dosyası ve strict TypeScript doğrulandı. |
| 2 | Hedef site ve öğretim üyesi onayı | Hedef BursaStore. Yazılı öğretim üyesi onayı bekleniyor. [Onay isteği taslağı](teslim/SAVUNMA.md) |
| 2 | Eğitim amaçlı arayüz ve örnek katalog | Ödeme, kargo ve stok simüle edilir. Ürün adları, açıklamaları ve fiyatları kurgudur. Yerel görseller arasında özgün örnek çekimler ve beş yeni örnek ürünün paylaştığı temsilî görsel bulunur. |
| 2–3 | 15 sayfa, 4 layout, 15 atom, 12 molekül, 8 organizma | 29 sayfa dosyası, 4 layout, 16 atom, 15 molekül ve 18 organizma. |
| 3 | 5 store, 6 composable, 3 middleware, 4 dinamik/iç içe rota | 6 store, 7 composable, 3 middleware. Ürün, kategori, koleksiyon, marka, hesap siparişi ve sipariş sonucu dinamik rotalara örnektir. |
| 3 | 12 Express ucu, en az 2 uçta sorgu seçenekleri, 4 Firestore koleksiyonu | 16 Express ucu ve 6 Firestore koleksiyonu. Ürün listesi ve arama filtreleme, sıralama ve sayfalama destekler. |
| 3 | 12 TypeScript tipi/arayüz, 3 ekran boyutu, 4 doğrulamalı form, 50 commit | 32 merkezi tip/arayüz, 3 ekran boyutu ve doğrulamalı giriş, kayıt, adres ve ödeme formları mevcut. Git geçmişi 50 commit eşiğini aşıyor. |
| 3 | Atomic Design bağımlılıkları | Atomlar bağımsızdır. Moleküller props, emit ve slot kullanır. Kart ve sepet satırındaki etkileşimli molekülleri üst katman bir araya getirir. Layout’lar yerleşim sağlar, sayfalar veriyi yükler. |
| 3–4 | 6 SSR, 4 SSG, 2 CSR ve README gerekçesi | Route kuralları eşikleri karşılıyor. On bilgi rotası statik HTML olarak üretildi. [Render modu tablosu](README.md#sayfa-envanteri-ve-render-modu) |
| 4 | SEO, Open Graph, yükleme, hata, boş durum ve derleme | Herkese açık 501 rotanın ilk HTML’sinde başlık, açıklama ve Open Graph etiketleri doğrulandı. Kategori yükleme hatasında yeniden deneme, geçersiz adreste 404 gösterilir. TypeScript, SSR derlemesi, statik üretim ve tarayıcı hydration kontrolleri geçti. |
| 4 | Express, tipli yanıt, örnek katalog ve CORS | 429 ürün, 15 ana kategori, 37 alt kategori ve 8 kurgu marka. CORS, 400/404, filtre seçenekleri, arama, sıralama ve sayfalama sınandı. |
| 4 | Firebase Auth, UID kuralları, örnek kullanıcı ve sipariş | Firebase emülatöründe örnek alışveriş ve altı koleksiyonda UID yalıtımı yeniden doğrulandı. Önceki bulut denetiminde Auth, profil ve sepet geri yüklemesi doğrulanmıştı. |
| 4 | Env örneği ve çalıştırma | Temiz `npm ci` tamamlandı. `.env.example` takipte. Yerel demo için Express ve Nuxt iki komutla başlar. |
| 5 | Zorunlu sayfa ve pencere listesi | Katalog, ürün, kimlik, sepet, üç adımlı ödeme, sipariş onayı, özel hesap, bilgi, hata ve 404 ekranları mevcut. Mini sepet, hızlı önizleme, masaüstü alt kategori menüsü, mobil menü ve filtre, adres penceresi, giriş ve toast bağlı. |
| 5 | Yapay zekâ günlüğü ve savunma | `AGENTS.md` ve 29 kayıtlı `AI-LOG.md` hazır. Öğrenci sözlü savunmayı teslimden sonra yapar. [Savunma notu](teslim/SAVUNMA.md) |
| 5–6 | Öğretim üyesine erişilebilir Git bağlantısı | Özel GitHub deposuna öğretim üyesi erişimi bekleniyor. [Teslim deposu](https://github.com/Samettrk/bursastore-web-proje) |
| 6 | README, örnek veri, 3–5 dakika video ve en çok 2 sayfa rapor | README ve yerel JSON/env örneği hazır. 3:20 videonun 13 bölümü canlı hedef referansını ve projeyi yan yana gösteriyor. Kategori, arama, ürün, giriş, sepet ve teslimat karşılaştırılıyor. Ödeme ve sipariş onayı demo hesabında gösteriliyor. Kısa rapor bir A4 sayfa. [Videoyu indir](teslim/BURSASTORE-DEMO.mp4?raw=true) · [Raporu oku](teslim/KISA-RAPOR.md) · [PDF’yi indir](teslim/KISA-RAPOR.pdf?raw=true) |
| 7 | Teslim öncesi kontrol listesi | Açık kalan ders adımları ve doğrulama sonuçları kayda alındı. [Son teslim denetimi](FINAL-REVIEW.md) |

## Hedef site kapsamı

| Alan | Son karşılaştırma |
| --- | --- |
| Vitrin, liste ve ürün | Kategori, arama, beden, sıralama, sayfalama, ürün açıklaması, yorum ve ödeme seçeneklerinin yerel karşılıkları incelendi. Ürün sayfasındaki Son Baktıklarınız bölümü eklendi. Hızlı önizleme beden, adet ve baskı seçimiyle tamamlandı. [Forma listesi](https://www.bursastore.com/forma) · [Hedef ürün sayfası](https://www.bursastore.com/nb-2026-2027-yesil-forma) |
| Giriş, üyelik ve parola | Hedefin giriş, kayıt ve parola sıfırlama ekranları yerel örnek akışlarla eşlendi. Hesap rotaları oturum koruması kullanır. [Hedef giriş](https://www.bursastore.com/UyeGiris) · [Hedef parola sıfırlama](https://www.bursastore.com/SifremiUnuttum) |
| Sepet, teslimat ve hesap | Yerel ve Firebase emülatörü sipariş akışları uçtan uca doğrulandı. Önceki canlı oturum incelemesi adres, fatura, kargo, üyelik, sipariş grupları ve ödeme adımlarını ödeme onayına kadar kapsıyordu. Canlı ödeme sonrası durumlar bu denetimde doğrulanmadı. [Hedef sepet](https://www.bursastore.com/checkout) · [Hedef hesap](https://www.bursastore.com/Hesabim.aspx/) |
| Yardım ve bilgilendirme | Hedef alt menüsündeki bilgi ve iletişim sayfalarının proje karşılıkları incelendi. Demo bültenine aboneliği iptal etme ve tercihi yenileme sonrası koruma eklendi. [Hedef ana sayfa](https://www.bursastore.com/) · [Hedef yardım](https://www.bursastore.com/sik-sorulan-sorular) |

Videoda canlı hedefe ait herkese açık kesitler ve demo akışı yan yana gösterilir. Canlı oturumun tüm sayfa, ürün ve ödeme sonrası durumları için eşdeğerlik doğrulanmadı. [Video akışı](teslim/README.md#video-akışı) · [Karşılaştırma galerisi](teslim/karsilastirma/README.md)
