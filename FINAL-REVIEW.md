# BursaStore Demo · Nihai değerlendirme

Bu rapor, önceki yerel Bursestore uygulamasını, yeni `web proje` deposunu ve öğretmenin yedi sayfalık gereksinim belgesini birlikte değerlendirir. Karşılaştırma önceki projenin mevcut yerel üretim çıktısı ile yapıldı. Yeni uygulama Nuxt 3, Vue 3 Composition API, strict TypeScript, Pinia, Express ve Firebase SDK kullanır.

## Son doğrulama

| Kontrol | Sonuç |
| --- | --- |
| Git | 75 anlamlı commit. Aşamaların kontrolleri [PROGRESS.md](PROGRESS.md) içinde. |
| Temiz kurulum | Ayrı Git kopyasında `npm ci`, `npm run typecheck`, `npm run build` ve `npm run generate` başarılı. Son yapılandırma ile build ve generate tekrarlandı. |
| Render | Üretim SSR HTML’sinde ürün başlığı, statik HTML’de on bilgi rotası, statik Express sunumunda dinamik kategori ve ürün gezinmesi tarayıcıda doğrulandı. |
| Express | 16 GET ucu. Türkçe arama, filtre, sayfalama, fiyat sırası, CORS, 400 ve 404 denetimleri başarılı. |
| Veri | 424 ürün, 15 ana kategori, alt kategorilerle 52 katalog rotası, sekiz örnek marka, dokuz vitrin ve beş banner. Katalog 348 etkin ve 76 arşiv kaydı içerir. Kullanılan ürün görselleri katalog ve galeri adresleri korunarak yeniden üretildi. Kategori kapakları ve bannerlar dahil 1.854 dosyanın üretim sunucusundaki HTTP yanıtı, MIME türü ve dosya içeriği doğrulandı. |
| Firebase | Auth ve Firestore emülatörlerinde e-posta/parola ve 6 koleksiyon doğrulandı. İkinci hesabın birinci hesaba ait okuma ve yazma denemeleri erişim kuralları tarafından engellendi. Kayıt, profil yazma, yenileme sonrası oturum geri yükleme ve hesabı silme emülatör ve canlı Firebase ile Playwright üzerinden doğrulandı. Canlı SDK testi tüm 6 koleksiyonda erişimi, oturumsuz ve ikinci hesaptan erişim reddini de doğruladı. |
| Playwright | 6/6 senaryo geçti. Arama, filtre, sıralama, sayfalama, hızlı bakış, favoriler, galeri, beden/baskı, mini sepet, hızlı sepet, adres, kargo, ödeme, onay, takip, iptal/iade, kayıt, parola sıfırlama, yorum, iletişim, menü, 404 ve yatay taşma kapsandı. |
| Rota karşılaştırması | 506 ortak HTTP rota çifti. 501 rotada iki proje 200, bilinmeyen rotada iki proje 404 verdi. Eski derlemede 404 olan 4 ürün yeni projede 200 döndü. Bunlar `cocuk-bere-yun-siyah`, `cocuk-bere-yun-yesil`, `anahtarlik-beyaz` ve `masa-bayrak`. |
| Görsel karşılaştırma | 390 × 844, 820 × 1180 ve 1440 × 900 boyutlarında seçilen ekranlardan 225 görüntü. 105 referans ve 120 güncel görüntü. Referans ekranlarında güncel örnek görseller veya yer tutucular kullanıldı. Kayıt altına alınan ekranlarda ilk görünümde kırık görsel veya yatay taşma bulunmadı. 997 SVG’de gömülü ya da harici fotoğraf bağlantısı yok. Forma, anahtarlık, banner ve kategori örnekleri görsel olarak kontrol edildi. |
| Video ve kısa rapor | [3 dakika 39 saniyelik yan yana demo](teslim/BURSASTORE-DEMO.mp4) oynatılabilir H.264 MP4. [Kısa rapor](teslim/KISA-RAPOR.pdf) bir A4 sayfa. |
| Derleme uyarıları | Vite büyük istemci paketi uyarısı ve Nitro prerender sırasında bir cache-driver yoluna ilişkin uyarı üretti. Build, generate, statik uygulama ve üretim SSR çalıştı. |

Canlı BursaStore’un ana sayfası, Forma kategorisi, ürün detayı, üyelik ve iletişim ekranları [ayrı tabloda](teslim/karsilastirma/index.html) kaynak bağlantılarıyla karşılaştırıldı. Ödeme ve oturuma özel adımlar demo ortamında yürütüldü. Ürün detayındaki hazır örnek baskı ve taksit tablosu bu incelemeden sonra eklendi. Demo videosu canlı hedefin logosuz giriş formu ile uygulamanın girişini yan yana açar.

Rota ve ekran görüntüsü verileri [Karşılaştırma görüntüleyicisinde](teslim/karsilastirma/index.html) yer alır. Ortak rota denetimi, 424 ürün rotasının HTTP yanıtını ve başlığını kapsar. Piksel ve tarayıcı etkileşimi denetimleri temsilî ekran ve akışlar üzerinden yürütüldü. Kayıtlı mağaza ürünlerinin her biri için ayrı bir etkileşim senaryosu yoktur.

## Eski ve yeni proje arasındaki farklar

- Başlık ve alt bilgi alanlarında metin tabanlı demo logosu, sekmede yeşil zeminli B simgesi kullanılır. Anahtar ürün ve vitrin görselleri özgün çizim olarak yenilendi. Ürün sayfası adresleri ve galeri dosyalarının yolları korundu.

- Kategori ağacı, ürün bağlantıları, ürün renk aileleri, vitrinler, arşiv, marka/mağaza görünümü ve kullanıcı akışları yeniden yapılandırıldı. Marka örnekleri, koleksiyon atamaları ve dinamik marka rotaları eklendi.
- Yeşil, beyaz ve nötr renk dengesi, Manrope/Bebas Neue tipografisi, hap biçimli gezinme, kampanya yerleşimi, yuvarlak ürün kartları ve mobil alt menü korundu. Kart iç boşlukları, karusel kontrolleri, bazı galeri açıları ve form düzenleri birebir eşleşmez.
- Ödeme akışında kargo ayrı bir sayfadır. Renk, kupon, hediye paketi, sipariş notu, ödeme hizmet bedeli ve örnek taksit gibi işlemler desteklenir. Yerel parola sıfırlama demo koduyla, Firebase modunda Auth sıfırlama e-postasıyla çalışır.
- Eski uygulamanın testlerinde görülen bazı küçük davranışlar farklıdır. Liste ilerlemesi numaralı sayfalama kullanır. Arama önerileri bağlantı odaklamasıyla çalışır. Sipariş iade açıklaması kayıt düzeyindedir. Başlıktaki iletişim bağlantıları ve ödeme formunun görünümü önceki sayfalardan farklıdır.
- Son denetimde eksik Nuxt public yolu, iç içe bağlantı kaynaklı hydration uyarıları, strict tip sorunları, renk varyantları, parola sıfırlama, ödeme notu ve hızlı sepet ele alındı. Yerel referansla renk, yerleşim ve akış karşılaştırılır. Özgün örnek ürün çizimleri renk, desen, açı ve ayrıntı düzeyinde farklılık gösterebilir.

## Yedinci sayfanın teslim kontrolü

| PDF maddesi | Durum ve kanıt |
| --- | --- |
| Öğretim üyesi hedef site onayı | Kullanıcı/öğretim üyesi işlemi. Yazılı onay bu çalışma alanında bulunamadı. |
| 15+ sayfa ve hedef kapsamı | 28 Vue sayfa dosyası, 506 ortak HTTP rota denetimi ve yeni marka/kargo/yorum rotaları. Yukarıda belirtilen davranış farkları mevcut. |
| 4+ layout/template | 4 slot yerleşimi. Rota değişiminde pencereyi kapatan kod ortak panel bileşeninde. |
| 15 atom, 12 molekül, 8 organizma | 16 bağımsız atom, 14 molekül ve 17 organizma. Moleküller props/emit üzerinden çalışır. |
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
| AGENTS.md ve AI-LOG.md | İkisi hazır. Günlük 17 çalışma kaydı içerir. |
| README, video ve kısa rapor | Özel depoda hazır. Video 3:39, rapor 1 A4. |
| 50 anlamlı commit | 75 commit. |
| Sözlü savunma | Öğrenciye ait ders teslimi adımı. |

Git geçmişi ve teslim dosyaları [özel GitHub deposuna](https://github.com/Samettrk/bursastore-web-proje) yüklendi. Öğretim üyesinin GitHub kullanıcı adı belli olduğunda depo sahibi erişim verecek. Canlı Firebase projesinde hesap ve profil akışı uçtan uca doğrulandı. Geçici test kayıtları silindi. Teslim için ayrılan sentetik hesap ve örnek sipariş canlı ortamda korunuyor. Giriş bilgileri yerel ve Git dışında.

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
