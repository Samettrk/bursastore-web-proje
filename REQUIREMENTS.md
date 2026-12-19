# PDF teslim kontrolü

Bu tablo, Web Programlama dönem projesi gereksinimleriyle BursaStore Demo’yu karşılaştırır. Test ayrıntıları ve kapsam sınırları [nihai denetimde](FINAL-REVIEW.md) yer alır.

| PDF | Gereksinim | Son durum |
| --- | --- | --- |
| 1–2 | Vue 3 Composition API, Nuxt 3, Vue Router, strict TypeScript, Pinia, Express, Firebase ve Atomic Design | Vue dosyalarında TypeScript script setup kullanılır ve strict typecheck başarılıdır. |
| 2 | Hedef site ve öğretim üyesi onayı | BursaStore seçildi. Öğretim üyesinin onayı doğrulanmadı. [Onay isteği taslağı](teslim/SAVUNMA.md). |
| 2 | Eğitim amaçlı benzer arayüz, ödeme/kargo/stok simülasyonu | Hesap, adres, kargo ve ödeme ekranları açık canlı oturumda incelendi. Canlı inceleme ödeme onayından önce bitti. Yerel ödeme, kargo ve stok işlemleri simüle edilir. |
| 2 | Logo, ürün fotoğrafı, metin ve API kullanımı | Başlıkta metin tabanlı demo logosu ve özgün favicon var. 1.870 yerel WebP görsel, yapay zekâyla üretilen özgün fotoğraf örneklerinden hazırlandı. Ürün fotoğrafları ve kapaklar resmî arma, üretici logosu ve harici görsel bağlantısı içermez. Ürün adları, açıklamaları ve fiyatları eğitim için yazılmış kurgusal bilgilerdir. |
| 2–3 | 15 sayfa, 4 layout, 15 atom, 12 molekül, 8 organizma | 29 sayfa dosyası, 4 layout, 16 bağımsız atom, 15 molekül ve 18 organizma. |
| 3 | 5 store, 6 composable, 3 middleware, 4 dinamik/iç içe rota | 6 store, 6 composable, 3 middleware ve en az 7 ilgili rota. |
| 3 | 12 Express ucu, en az 2 uçta sorgu seçenekleri, 4 Firestore koleksiyonu | 16 Express ucu. Ürün listesi ve aramada arama, filtre, sıralama ve sayfalama. Canlı Firestore’da 6 koleksiyon. |
| 3 | 12 TS tipi, 3 ekran boyutu, 4 form, 50 commit | 31 merkezi tip/arayüz. Mobil, tablet ve masaüstü. Giriş, kayıt, adres ve ödeme doğrulamaları. 50 commit eşiği aşıldı. |
| 3 | Atomic Design bağımlılıkları | Atomlar bağımsız, moleküller props/emit, layout’lar yerleşim ve slot tabanlı. Sayfalar katalog verisini yükler. |
| 3–4 | 6 SSR, 4 SSG ve 2 CSR, README gerekçesi | Route kuralları eşikleri karşılıyor. Kullanım Koşulları dahil 10 bilgi rotası statik HTML olarak üretildi. |
| 4 | SEO, Open Graph, hydration, yükleme/hata/boş ve derleme | SSR sayfalarında başlık, açıklama ve Open Graph üretildi. Kategori API hatası ile gerçek 404 ayrıldı ve yeniden deneme test edildi. Ürün renk seçenekleri için bekleme ve hata durumu eklendi. |
| 4 | Express ve yerel JSON, tipli veri, CORS, hata yanıtları, örnek katalog | Asgari 100 ürün, 10 kategori ve 8 marka. Projede 424 ürün, 15 ana kategori ve kapağı ile çalışan kataloğu bulunan 8 farklı kurgu marka var. Tipli istemci sözleşmeleri, CORS, 400/404 ve dosya yolu denetimleri başarılı. |
| 4 | Firebase Auth, kullanıcıya özel kurallar, örnek kullanıcı ve sipariş | Canlı Firebase Auth ile kayıt ve giriş, Cloud Firestore’dan profil ve sepet okuma ve yeni oturumda sepetin geri yüklenmesi doğrulandı. Canlı testte sipariş listesi boş kaldı. Örnek sipariş ve UID yalıtımı emülatörde sınandı. Teslim hesabının giriş bilgileri yerel ve Git dışında. |
| 4 | Env örneği, gizli anahtarlar, 1–2 komutla çalışma | `.env.example` takipte, canlı yapılandırma yerelde. Katalog ve web iki komutla başlar. |
| 5 | Alışveriş sayfaları | Ana sayfa, kategori, arama, ürün galeri/beden/yorum/benzer ürün, marka, mağaza ve kampanya var. |
| 5 | Satın alma ve kimlik | Sepet, adres → kargo → ödeme, sipariş onayı, giriş, kayıt ve parola sıfırlama var. Sipariş ve sepet değişikliği birlikte kaydedilir. Kayıt hatasında sepet korunur ve ödeme yeniden denenebilir. |
| 5 | Hesap, bilgi ve hata ekranları | Profil, sipariş listesi/detayı, adres, favori, değerlendirme, 10 bilgi rotası, 404 ve genel hata görünümü var. |
| 5 | Modal, çekmece ve bildirimler | Mini sepet, mobil menü ve filtre, adres ekleme/düzenleme, giriş, hızlı ürün önizleme ve toast var. |
| 5 | Yapay zekâ kuralları, doğrulama ve savunma | `AGENTS.md`, `AI-LOG.md` ve test kanıtları hazır. [Savunma notu](teslim/SAVUNMA.md) hazır. Sözlü savunmayı öğrenci yapar. |
| 5–6 | Öğretim üyesine erişilebilir Git bağlantısı | [Depo](https://github.com/Samettrk/bursastore-web-proje) özel. GitHub denetiminde sahibi dışında doğrudan erişim ve bekleyen davet bulunmadı. Öğretim üyesi erişimini depo sahibi vermeli. |
| 6 | README, örnek JSON/env, 3–5 dakika demo, en çok 2 sayfa rapor | README, JSON ve env örneği hazır. [3:39 video](teslim/BURSASTORE-DEMO.mp4) önceki yerel proje ile demoyu yan yana gösterir ve simüle alışveriş akışını içerir. Canlı hedefle yan yana karşılaştırma eksik. [Rapor](teslim/KISA-RAPOR.pdf) 1 sayfa. |
| 6 | Temiz kurulum ve bonuslar | Temiz `npm ci`, typecheck ve Express denetimi tamamlandı. Mevcut Vite ve Nitro uyarıları raporda kayıtlı. Bonuslar zorunlu değildir. |
| 7 | Son teslim kontrol listesi | [Nihai denetimde](FINAL-REVIEW.md#yedinci-sayfanın-teslim-kontrolü) her madde ayrı satırda. |

## 19 Aralık 2026 yeniden denetimi

| Alan | Bulgular |
| --- | --- |
| Üst kategori menüsü, PDF s. 2 ve 5 | PDF, hedefin açılır menülerini ve genel bileşen davranışını kapsar. Fareyle üzerine gelince panel açılmasını ayrıca zorunlu tutmaz. Kullanıcının hedef sitedeki gözlemi uygulandı. Masaüstünde ana kategori tıklama veya Enter ile açılıyor. Alt kategoriler kategori sayfasında ve mobil menüde erişilebilir. |
| Ana sayfa, liste, ürün, görseller | Hedefin herkese açık ana sayfa, Forma listesi ve ürün kayıtlarında vitrin, sezon/beden seçenekleri, galeri ve forma baskısı görüldü. Yerel katalogdaki çocuk ve bebek bedenleri filtreye eklendi. Üç ekran boyutunda 120 yerel ekran ile 1.870 yerel katalog görselinin yüklenmesi kontrol edildi. Örnek fotoğraf ve kampanyalar kullanılıyor. |
| Sepet, ödeme, hesap | Mini sepet, kupon, giriş, teslimat, kargo, simüle ödeme, sipariş, favori, yorum ve adres akışlarının yerel karşılıkları var. Adres formu kayıt onayını bekliyor ve geçici hatada düzenlemeleri koruyor. Hedefin herkese açık üyelik sayfası giriş, kayıt ve parola yenileme bağlantılarını gösteriyor. Hedefin güncel misafir sepeti, oturuma özel panelleri ve ödeme ekranları doğrudan karşılaştırılamadı. |
| Hedefe benzerlik ve teslim | Tarayıcıda hedef alan adı DNS hatası verdi. Herkese açık kaynaklar ve depodaki giriş ekranı kaydı incelendi. Hover karşılaştırması kullanıcının gözlemine dayanıyor. Tüm hedef ekranlarının ve mobil davranışlarının eşdeğerliği doğrulanamadı. Öğretim üyesi hedef onayı, özel depo erişimi ve sözlü savunma ayrıca doğrulanmalı. |

Temiz `npm ci`, strict TypeScript, `nuxt build`, `nuxt generate`, 16 Express ucu, 523 rota ve sekiz Playwright senaryosu geçti. Playwright senaryolarından biri Firebase emülatöründe çalıştı. Ayrı emülatör testi altı koleksiyonda UID erişim kurallarını denetledi. Kısa rapor bir sayfa, demoyu gösteren video 3 dakika 39 saniye.

Hedef kayıtları [ana sayfa](https://www.bursastore.com/), [Forma](https://www.bursastore.com/forma), [örnek ürün](https://www.bursastore.com/nb-2026-2027-vizyon-forma), [üyelik](https://www.bursastore.com/UyeGiris) ve [SSS](https://www.bursastore.com/sik-sorulan-sorular) sayfalarından incelendi.

## Canlı sepet ve üyelik karşılaştırması

| Adım | Canlı BursaStore | Yerel demo |
| --- | --- | --- |
| Ürün → mini sepet | M beden Vizyon Forma eklenince beden, adet ve ara toplamla birlikte alışverişe devam ve ödeme geçişi sunuldu. | Mini sepette ürün sayısı, satır bilgileri, ara toplam, sepete gitme, alışverişe devam ve teslimata geçiş bulunur. |
| Dolu sepet | Adet alanı düzenlenebiliyor. 2.599 TL tutarında ücretsiz kargoya 901 TL kaldı. Adet ikiye çıkınca toplam 5.198 TL oldu ve ücretsiz kargo uygulandı. Hediye çeki bir pencerede açılıyor. Mobilde toplam ve tamamlama düğmesi ekranın altında sabit kalıyor. | Adet klavyeyle veya düğmelerle değiştirilebilir, stok sınırı uygulanır. Kargo eşiği sepet, kargo ve ödeme ekranlarında aynı hesaplamayı kullanır. Hediye çeki pencerede doğrulanır ve uygulanmış çek kaldırılabilir. Mobilde toplam ve siparişe geçiş sabit alt çubukta erişilebilir. |
| Üyelik ve hesap girişi | Giriş/kayıt sekmeleri görüldü. Kayıtta telefon, doğum tarihi, e-posta ve SMS tercihleri ile üyelik ve kişisel veri bağlantıları var. Favoriler bağlantısı girişe yönlendirdi. | Yerel üyelik ekranları aynı tür alanları ve tercihleri sunar. Favoriler listesini giriş korur. Misafirken işaretlenen ürünler girişte hesaba eklenir. |
| Ödemeye geçiş | Mini sepet ve sepetin tamamlama düğmeleri giriş ekranına yönlendirdi. Giriş bağlantısında siparişe dönüş adresi korundu. | Sepet giriş sonrasında adres → kargo → ödeme akışına devam eder. Yeni üyelik ve parola yenileme bağlantıları da dönüş adresini korur. |
| Giriş sonrası | Hesap içi ekranlar ve canlı adres, kargo, ödeme ve sipariş adımlarını görmek için test hesabıyla oturum açmak gerekiyor. | Profil, adres, kargo ve simüle ödeme yerel test akışında çalışır. Ödeme yöntemleri ve ücretler demo verisidir. |

Canlı oturumda ödeme veya sipariş gönderilmedi. Kaynaklar [Vizyon Forma](https://www.bursastore.com/nb-2026-2027-vizyon-forma), [sepet](https://www.bursastore.com/checkout), [üyelik](https://www.bursastore.com/UyeGiris) ve [parola yenileme](https://www.bursastore.com/SifremiUnuttum).

Son yerel üretim derlemesinde dokuz Chrome senaryosu geçti. Mobil senaryo dolu sepette adet girişi, ücretsiz kargo, sabit ödeme bağlantısı ve yeni üyelikten sonra siparişe dönüşü doğruladı. Firebase emülatörü senaryosu üyelik alanlarını, kaydedilen adresi, simüle kart/taksit ödemesini ve siparişin yenilemeden sonra geri gelmesini denetledi. TypeScript, build ve generate tamamlandı.

## Canlı oturumda hesap ve ödeme karşılaştırması

| Adım | Canlı BursaStore | Yerel demo |
| --- | --- | --- |
| Hesap | Üyelik bilgileri, adres defteri, üç sipariş grubu, destek talepleri, hediye çekleri, para puanları ve iade talepleri görüldü. Canlı hesapta sipariş detayı gösterilecek kayıt bulunmuyordu. | Hesapta bu bölümlerin demo karşılıkları var. Destek talepleri kullanıcının kendi hesabına kaydedilir. Puan ekranı boş demo bakiyesi gösterir. İade talepleri örnek siparişlerden gelir. |
| Adres | Ülke, il, ilçe, posta kodu ve bireysel/kurumsal fatura tipi gösteriliyor. Kurumsal fatura seçildiğinde firma ve vergi alanları açılıyor. Kasada ayrı fatura adresi seçilebiliyor. | Türkiye örneğinde il ve bağlı ilçe önerileri, posta kodu doğrulaması, örnek kurumsal fatura alanları ve bağımsız fatura adresi seçimi eklendi. Teslimat ve fatura adresi ayrı ayrı sipariş detayında saklanır. |
| Kargo | Bursa/Nilüfer test adresi ve incelenen sepet için Yurtiçi Kargo ile mağazadan teslim seçenekleri listelendi. Bu sepette ikisi de ücretsizdi. | Yerel kargo adımında bu iki seçenek bulunur. Mağazadan teslim ücretsizdir. Yurtiçi Kargo için demo ücreti ve sepetin ücretsiz kargo eşiği uygulanır. |
| Ödeme | Bu sepette kart yöntemi, ön bilgilendirme ve sözleşme bağlantıları ile son ödeme düğmesi görüldü. | PDF’nin adres → kargo → ödeme sırası korunur. Ön bilgilendirme, sözleşme, sipariş özeti ve kart/taksit simülasyonu vardır. Havale ve kapıda ödeme seçenekleri yerel simülasyondur. |

Eğitim kapsamında bireysel kimlik numarası, canlı kart numarası/CVV, destek dosyası yükleme ve gerçek ödül puanı işlemleri yerel demoda kullanılmaz. Canlı adımları açmak için kullanıcının açık izniyle bir sentetik adres kaydedildi. Canlı sipariş veya ödeme gönderilmedi. [Hesabım](https://www.bursastore.com/Hesabim.aspx/) · [Ödeme](https://www.bursastore.com/checkout?step=payment)

Son doğrulamada 9 Chrome senaryosu geçti. Firebase emülatörü, demo destek kaydı, bağımsız kurumsal fatura adresi, kargo, simüle kart/taksit ve sipariş detayını sayfa yenilemesiyle doğruladı. Dört yeni hesap ekranı 390, 820 ve 1440 piksel genişlikte açıldı. Strict TypeScript, build, generate, Express ve UID erişim denetimleri geçti.

## Canlı Firebase testi

Chrome’da `cloud` moduyla geçici sentetik hesap açıldı. E-posta ve parola ile kayıt ve giriş gerçek Firebase Authentication uçlarında çalıştı. Profil ve sepet belgeleri Cloud Firestore sunucusundan doğrudan okundu. Ürün, yeni Chrome oturumunda giriş yapıldığında sepette tekrar göründü. Sipariş belgesindeki liste boş kaldı ve ödeme adımına geçilmedi. Test hesabı ve altı Firestore belgesi silindi. Belgelerin artık bulunmadığı ve test hesabıyla tekrar giriş yapılamadığı doğrulandı.

## Claude Code ile bağımsız denetim

Depo temiz bir klasöre klonlandı. `npm install`, strict typecheck, `nuxt build`, `nuxt generate`, 16 Express ucu ve Firebase emülatörü testleri yeniden çalıştırıldı. 44 rota üç ekran boyutunda hem üretim hem geliştirme modunda açıldı. Konsol, yatay taşma, kırık görsel ve SEO etiketleri kontrol edildi.

| Bulgu | Düzeltme |
| --- | --- |
| `npm run dev` modunda sepet, teslimat ve ödeme sayfaları tek kök öğe uyarısı veriyordu. | Pencereler sayfa köküne alındı. `scripts/check-components.mjs` artık her sayfada tek kök arar. |
| Express kapalıyken derlenen statik sayfalarda kategori menüsü boş kalıyordu. | Menü boşsa tarayıcıda yeniden yüklenir. |
| Dört yerleşim birbirinin neredeyse aynısıydı. | Hesap menüsü `account`, adım göstergesi `checkout` yerleşimine taşındı. |
| Ürün konum yolunda `ev-tekstili` gibi ham adresler görünüyordu. | Kategori adları gösterilir. |
| Pencere kapanınca klavye odağı kayboluyordu. Liste araçları dar ekranda üç satıra bölünüyordu. | Odak açan düğmeye döner. Araçlar tek satırda kalır. |

Bu denetimin sonunda 11 Playwright senaryosu geçti. Biri Firebase emülatöründedir.

### Kurgusal ürün bilgileri

Denetim, bazı ürün ad, adres ve fiyatlarının hedef siteyle aynı olduğunu gösterdi. 424 ürünün adı, adresi ve fiyatı kurgusal karşılıklarıyla değiştirildi. 1.842 ürün görselinin dosya adı yeni adreslere uyarlandı. Ürün numaraları, kategoriler, beden ve stok bilgileri korundu.

- Kayıtlı sepetler ürünü numarasıyla bulur ve güncel ad ile fiyatı gösterir. Geçmiş siparişlerde satın alınan ad ve fiyat kalır, bağlantı ve görsel yenilenir.
- `server-api/smoke.mjs` gerçek kulüp, üretici ve oyuncu adlarını reddeder. Vitrin ve kategori listelerinin katalogda bulunan ürünlere bağlandığını da denetler.
- 491 katalog rotası ve bu sayfalardaki 1.871 görsel 200 yanıtı verdi. 12 Playwright senaryosu geçti.
- Karşılaştırma galerisindeki 120 proje görüntüsü yenilendi. Önceki yerel sitenin arşiv görüntüleri eski adları gösterir.

## Son teslim durumu

PDF’nin sayısal eşikleri ve çekirdek ekranları karşılanıyor. Tam hedef eşdeğerliği temsilî ekranların ötesinde doğrulanmadı. Özel GitHub deposunda öğretim üyesi erişimi hâlâ sağlanmalı. Hedef site onayı ve sözlü savunma ders tesliminin açık maddeleri. [Son teslim denetimi](FINAL-REVIEW.md#açık-teslim-maddeleri)
