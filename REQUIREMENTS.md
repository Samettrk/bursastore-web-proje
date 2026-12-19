# PDF teslim kontrolü

Bu tablo, Web Programlama dönem projesi gereksinimleriyle BursaStore Demo’yu karşılaştırır. Test ayrıntıları ve kapsam sınırları [nihai denetimde](FINAL-REVIEW.md) yer alır.

| PDF | Gereksinim | Son durum |
| --- | --- | --- |
| 1–2 | Vue 3 Composition API, Nuxt 3, Vue Router, strict TypeScript, Pinia, Express, Firebase ve Atomic Design | Vue dosyalarında TypeScript script setup kullanılır ve strict typecheck başarılıdır. |
| 2 | Hedef site ve öğretim üyesi onayı | BursaStore seçildi. Öğretim üyesinin onayı doğrulanmadı. [Onay isteği taslağı](teslim/SAVUNMA.md). |
| 2 | Eğitim amaçlı benzer arayüz, ödeme/kargo/stok simülasyonu | Temsilî canlı ekranlar ve yerel akışlar karşılaştırıldı. Gerçek hedefin hesaba özel veya ödeme ekranları canlı hesapla denenmedi. |
| 2 | Logo, ürün fotoğrafı, metin ve API kullanımı | Başlıkta metin tabanlı demo logosu ve özgün favicon var. 1.870 yerel WebP görsel, yapay zekâyla üretilen özgün fotoğraf örneklerinden hazırlandı. Ürün fotoğrafları ve kapaklar resmî arma, üretici logosu ve harici görsel bağlantısı içermez. Ürün açıklamaları eğitim amaçlı örnek metinlerdir. |
| 2–3 | 15 sayfa, 4 layout, 15 atom, 12 molekül, 8 organizma | 28 sayfa dosyası, 4 layout, 16 bağımsız atom, 15 molekül ve 17 organizma. |
| 3 | 5 store, 6 composable, 3 middleware, 4 dinamik/iç içe rota | 6 store, 6 composable, 3 middleware ve en az 7 ilgili rota. |
| 3 | 12 Express ucu, en az 2 uçta sorgu seçenekleri, 4 Firestore koleksiyonu | 16 Express ucu. Ürün listesi ve aramada arama, filtre, sıralama ve sayfalama. Canlı Firestore’da 6 koleksiyon. |
| 3 | 12 TS tipi, 3 ekran boyutu, 4 form, 50 commit | 27 merkezi tip/arayüz. Mobil, tablet ve masaüstü. Giriş, kayıt, adres ve ödeme doğrulamaları. 50 anlamlı commit eşiği karşılandı. |
| 3 | Atomic Design bağımlılıkları | Atomlar bağımsız, moleküller props/emit, layout’lar yerleşim ve slot tabanlı. Sayfalar katalog verisini yükler. |
| 3–4 | 6 SSR, 4 SSG ve 2 CSR, README gerekçesi | Route kuralları eşikleri karşılıyor. Kullanım Koşulları dahil 10 bilgi rotası statik HTML olarak üretildi. |
| 4 | SEO, Open Graph, hydration, yükleme/hata/boş ve derleme | SSR sayfalarında başlık, açıklama ve Open Graph üretildi. Kategori API hatası ile gerçek 404 ayrıldı ve yeniden deneme test edildi. Ürün renk seçenekleri için bekleme ve hata durumu eklendi. |
| 4 | Express ve yerel JSON, tipli veri, CORS, hata yanıtları, örnek katalog | Asgari 100 ürün, 10 kategori ve 8 marka. Projede 424 ürün, 15 ana kategori ve kapağı ile çalışan kataloğu bulunan 8 farklı kurgu marka var. Tipli istemci sözleşmeleri, CORS, 400/404 ve dosya yolu denetimleri başarılı. |
| 4 | Firebase Auth, kullanıcıya özel kurallar, örnek kullanıcı ve sipariş | Canlı Spark projesinde e-posta/parola ve UID kapsamı test edildi. Son üretim derlemesinde profil ve siparişin sayfa yenilemesinden sonra geri yüklendiği doğrulandı. Teslim hesabının giriş bilgileri yerel ve Git dışında. |
| 4 | Env örneği, gizli anahtarlar, 1–2 komutla çalışma | `.env.example` takipte, canlı yapılandırma yerelde. Katalog ve web iki komutla başlar. |
| 5 | Alışveriş sayfaları | Ana sayfa, kategori, arama, ürün galeri/beden/yorum/benzer ürün, marka, mağaza ve kampanya var. |
| 5 | Satın alma ve kimlik | Sepet, adres → kargo → ödeme, sipariş onayı, giriş, kayıt ve parola sıfırlama var. Sipariş ve sepet değişikliği birlikte kaydedilir. Kayıt hatasında sepet korunur ve ödeme yeniden denenebilir. |
| 5 | Hesap, bilgi ve hata ekranları | Profil, sipariş listesi/detayı, adres, favori, değerlendirme, 10 bilgi rotası, 404 ve genel hata görünümü var. |
| 5 | Modal, çekmece ve bildirimler | Mini sepet, mobil menü ve filtre, adres ekleme/düzenleme, giriş, hızlı ürün önizleme ve toast var. |
| 5 | Yapay zekâ kuralları, doğrulama ve savunma | `AGENTS.md`, `AI-LOG.md` ve test kanıtları hazır. [Savunma notu](teslim/SAVUNMA.md) hazır. Sözlü savunmayı öğrenci yapar. |
| 5–6 | Öğretim üyesine erişilebilir Git bağlantısı | [Depo](https://github.com/Samettrk/bursastore-web-proje) özel. GitHub denetiminde sahibi dışında doğrudan erişim ve bekleyen davet bulunmadı. Öğretim üyesi erişimini depo sahibi vermeli. |
| 6 | README, örnek JSON/env, 3–5 dakika demo, en çok 2 sayfa rapor | README, JSON ve env örneği hazır. [3:39 video](teslim/BURSASTORE-DEMO.mp4) canlı hedefin logosuz giriş formunu demo ile yan yana gösterir ve simüle alışveriş akışını içerir. [Rapor](teslim/KISA-RAPOR.pdf) 1 sayfa. |
| 6 | Temiz kurulum ve bonuslar | Temiz `npm ci`, typecheck ve Express denetimi tamamlandı. Mevcut Vite ve Nitro uyarıları raporda kayıtlı. Bonuslar zorunlu değildir. |
| 7 | Son teslim kontrol listesi | [Nihai denetimde](FINAL-REVIEW.md#yedinci-sayfanın-teslim-kontrolü) her madde ayrı satırda. |
