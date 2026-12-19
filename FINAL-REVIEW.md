# BursaStore Demo · Nihai değerlendirme

Bu rapor, önceki yerel Bursestore uygulamasını, yeni `web proje` deposunu ve öğretmenin yedi sayfalık gereksinim belgesini birlikte değerlendirir. Karşılaştırma önceki projenin mevcut yerel üretim çıktısı ile yapıldı. Yeni uygulama Nuxt 3, Vue 3 Composition API, strict TypeScript, Pinia, Express ve Firebase SDK kullanır.

## Son doğrulama

| Kontrol | Sonuç |
| --- | --- |
| Git | 50 anlamlı commit eşiği karşılandı. Aşamaların kontrolleri [PROGRESS.md](PROGRESS.md) içinde. |
| Temiz kurulum | Ayrı doğrulama klasöründe `npm ci`, `npm run typecheck`, `npm run build` ve `npm run generate` başarılı. |
| Render | Üretim SSR HTML’sinde ürün başlığı, statik HTML’de on bilgi rotası, statik Express sunumunda dinamik kategori ve ürün gezinmesi tarayıcıda doğrulandı. |
| Express | 16 GET ucu. Türkçe arama, filtre, sayfalama, fiyat sırası, CORS, 400 ve 404 denetimleri başarılı. |
| Veri | 424 ürün, 15 ana kategori, alt kategorilerle 52 katalog rotası, sekiz kurgu marka, dokuz vitrin ve beş banner. Katalog 348 etkin ve 76 arşiv kaydı içerir. Ürünler, kategori ve marka kapakları ile kampanyalar için 1.870 yerel WebP görsel hazırlandı. |
| Firebase | Önceki SDK denetimlerinde e-posta/parola, altı koleksiyon, oturumsuz ve başka UID ile erişim reddi doğrulandı. Son üretim derlemesinde canlı Firebase ile kayıt, profil güncelleme, sayfa yenileme, sepet, sipariş saklama ve test hesabını silme tarayıcıda tekrar doğrulandı. |
| Playwright | Altı yerel ve bir canlı Firebase senaryosu geçti. Geçici kategori hatasından toparlanma, sipariş kaydı başarısız olduğunda sepetin korunması ve oturum geri yüklenirken sepet işlemlerinin beklemesi test edildi. |
| Rota karşılaştırması | Güncel üretim sunucusunda 523 HTTP rota ve başlık denetlendi. Önceki yerel uygulama için 506 ortak rotanın karşılaştırma kaydı var. Bu arşivde 501 rotada iki proje 200, bilinmeyen rotada iki proje 404 verdi ve eski derlemede 404 olan dört ürün güncel projede 200 döndü. |
| Görsel karşılaştırma | 390 × 844, 820 × 1180 ve 1440 × 900 boyutlarında 120 güncel ekran ve 105 önceki ekran. Görünür görsel kırılması, yatay taşma ve hydration uyarısı kontrol edildi. 1.870 katalog dosyasının HTTP yanıtı, MIME türü ve WebP içeriği doğrulandı. |
| Video ve kısa rapor | [3 dakika 39 saniyelik yan yana demo](teslim/BURSASTORE-DEMO.mp4) güncel görselleri ve sekiz kurgu markanın kapaklarını gösterir. H.264 MP4 baştan sona çözüldü. [Kısa rapor](teslim/KISA-RAPOR.pdf) güncel ve bir A4 sayfa. |
| Derleme ve bağımlılık uyarıları | Vite istemci paketi boyutunu, Nitro bir cache-driver yolunu bildirdi. `tar` güncellemesi yüksek düzeydeki npm bulgusunu giderdi. Nuxt 3 bağımlılık ağacında 14 orta düzey npm bildirimi sürüyor. PDF, Nuxt 3’ü zorunlu tutuyor. [Nuxt bildirimi](https://github.com/nuxt/nuxt/security/advisories/GHSA-vjh5-4x84-xrqp) |

Canlı BursaStore’un ana sayfası, Forma kategorisi, ürün detayı, üyelik ve iletişim ekranları [ayrı tabloda](teslim/karsilastirma/index.html) kaynak bağlantılarıyla karşılaştırıldı. Ödeme ve oturuma özel adımlar demo ortamında yürütüldü. Ürün detayındaki hazır örnek baskı ve taksit tablosu bu incelemeden sonra eklendi. Demo videosu canlı hedefin logosuz giriş formu ile uygulamanın girişini yan yana açar.

Rota ve ekran görüntüsü verileri [Karşılaştırma görüntüleyicisinde](teslim/karsilastirma/index.html) yer alır. Ortak rota denetimi, 424 ürün rotasının HTTP yanıtını ve başlığını kapsar. Piksel ve tarayıcı etkileşimi denetimleri temsilî ekran ve akışlar üzerinden yürütüldü. Kayıtlı mağaza ürünlerinin her biri için ayrı bir etkileşim senaryosu yoktur.

## Eski ve yeni proje arasındaki farklar

- Başlık ve alt bilgi alanlarında metin tabanlı demo logosu, sekmede yeşil zeminli B simgesi kullanılır. Ürünler ve vitrinlerde yapay zekâ üretimi fotoğraf örnekleri vardır. Ürün sayfası adresleri korunur. Önceden kaydedilmiş sepet ve siparişlerde SVG ürün yolları aynı adlı WebP dosyalarına çözülür.

- Kategori ağacı, ürün bağlantıları, ürün renk aileleri, vitrinler, arşiv, marka/mağaza görünümü ve kullanıcı akışları yeniden yapılandırıldı. Marka örnekleri, koleksiyon atamaları ve dinamik marka rotaları eklendi.
- Yeşil, beyaz ve nötr renk dengesi, Manrope/Bebas Neue tipografisi, hap biçimli gezinme, kampanya yerleşimi, yuvarlak ürün kartları ve mobil alt menü korundu. Kart iç boşlukları, karusel kontrolleri, bazı galeri açıları ve form düzenleri birebir eşleşmez.
- Ödeme akışında kargo ayrı bir sayfadır. Renk, kupon, hediye paketi, sipariş notu, ödeme hizmet bedeli ve örnek taksit gibi işlemler desteklenir. Yerel parola sıfırlama demo koduyla, Firebase modunda Auth sıfırlama e-postasıyla çalışır.
- Eski uygulamanın testlerinde görülen bazı küçük davranışlar farklıdır. Liste ilerlemesi numaralı sayfalama kullanır. Arama önerileri bağlantı odaklamasıyla çalışır. Sipariş iade açıklaması kayıt düzeyindedir. Başlıktaki iletişim bağlantıları ve ödeme formunun görünümü önceki sayfalardan farklıdır.
- Önceki denetimde eksik Nuxt public yolu, iç içe bağlantı kaynaklı hydration uyarıları, strict tip sorunları, renk varyantları, parola sıfırlama, ödeme notu ve hızlı sepet ele alındı. Yerel referansla renk, yerleşim ve akış karşılaştırıldı. Aynı ürün ailesindeki örnek fotoğraflar renk ve detay kadrajı varyantları kullanabilir.

## Yedinci sayfanın teslim kontrolü

| PDF maddesi | Durum ve kanıt |
| --- | --- |
| Öğretim üyesi hedef site onayı | Kullanıcı/öğretim üyesi işlemi. Yazılı onay bu çalışma alanında bulunamadı. |
| 15+ sayfa ve hedef kapsamı | 28 Vue sayfa dosyası, 523 güncel HTTP rota ve önceki yerel sürümle 506 ortak rota kaydı. Canlı hedefin oturum içi sayfaları eğitim demosundaki karşılıkları üzerinden gösterildi. |
| 4+ layout/template | 4 slot yerleşimi. Rota değişiminde pencereyi kapatan kod ortak panel bileşeninde. |
| 15 atom, 12 molekül, 8 organizma | 16 bağımsız atom, 15 molekül ve 17 organizma. Moleküller props/emit üzerinden çalışır. |
| 5+ store, 6+ composable | 6 Pinia store, 6 composable. Auth, cart, favorites, catalog, ui ve orders üretim akışlarında bağlı. |
| 3 middleware, 4 dinamik/iç içe rota | Auth, guest, cart-not-empty. Kategori, ürün, koleksiyon, marka, hesap siparişi, sipariş sonucu ve bilgi rotaları kapsandı. |
| SSR 6, SSG 4, CSR 2 | SSR, SSG ve CSR dağılımı routeRules ve README’de. On bilgi rotası statik üretildi. |
| Build, generate, temiz hydration | Build/generate başarılı. Test edilen ekranlarda hydration ve Vue uyarısı testi geçti. |
| Strict TypeScript | Typecheck başarılı. Uygulama kodunda açık `any` denetimi yapıldı. Merkezi tip sözleşmeleri var. |
| 12+ Express ucu ve sorgu desteği | 16 uç, otomatik sorgu ve kod denetimi. |
| Firebase Auth ve 4+ Firestore koleksiyonu | 6 koleksiyon emülatörde ve canlı Spark projesinde doğrulandı. Bulut yapılandırması yerel .env üzerinden yüklenir. |
| Zorunlu modal ve çekmeceler | Mini sepet, mobil menü/filtre, adres, giriş, hızlı ürün ve toast uygulamada bağlı; temel tarayıcı akışları doğrulandı. |
| Mobil/tablet/masaüstü | Üç ekran boyutunda ekran görüntüsü ve taşma denetimi başarılı. |
| Gizli anahtarlar ve env örneği | Örnek Firebase ayarları ve sentetik demo giriş bilgileri var. Canlı kimlik bilgisi depoda tutulmaz. |
| AGENTS.md ve AI-LOG.md | İkisi hazır. Günlük 19 çalışma kaydı içerir. |
| README, video ve kısa rapor | Özel depoda hazır. Video 3:39, rapor 1 A4. |
| 50 anlamlı commit | 50 commit eşiği karşılandı. |
| Sözlü savunma | Öğrenciye ait ders teslimi adımı. |

Git geçmişi ve teslim dosyaları [özel GitHub deposuna](https://github.com/Samettrk/bursastore-web-proje) yüklendi. Son erişim kontrolünde depo sahibi dışında doğrudan erişim ve bekleyen davet yoktu. Öğretim üyesinin GitHub kullanıcı adı belli olduğunda depo sahibi erişim verecek. Canlı Firebase hesap, profil ve sipariş akışları doğrulandı. Geçici test kayıtları silindi. Teslim için ayrılan sentetik hesap ve örnek sipariş canlı ortamda korunuyor. Giriş bilgileri yerel ve Git dışında.

## Ön öz değerlendirme

| PDF kriteri | Tahmin | Kalan puan riski |
| --- | ---: | --- |
| Mimari ve Atomic Design | 18/20 | Katman sorumlulukları ve yeniden kullanım sözlü savunmada değerlendirilebilir. |
| Nuxt, Router, Pinia, SSR/SSG | 19/20 | Statik dağıtımda dinamik rotalar istemci tarafında açılır. |
| Benzerlik ve kapsam | 16/20 | Bazı yerleşim, etkileşim ve galeri farkları sürüyor. Her ürün için ayrı görsel/etkileşim testi yok. |
| Veri katmanı | 14/15 | Yerel, emülatör ve bulut çalışma biçimleri mevcut. Bulut bağlantısı ve erişim kuralları doğrulandı. |
| TypeScript ve kod kalitesi | 9/10 | İstemci paket boyutu uyarısı. |
| Yapay zekâ kullanımı ve savunma | 7/10 | Yapay zekâ günlüğü tamam. Sözlü savunma öğrenciye ait. |
| Dokümantasyon ve teslim | 4/5 | Özel GitHub deposu mevcut. Öğretim üyesi daveti bekliyor. |
| **Toplam** | **87/100** | Öğretim üyesinin değerlendirmesi farklı olabilir. |

Erişilebilirlik çalışmaları arasında klavye, etiketli alanlar, diyaloglar, azaltılmış hareket tercihi ve ekran boyutu testleri bulunur. Lighthouse eşik puanı ölçülmedi ve bonus puan tahmine eklenmedi.
