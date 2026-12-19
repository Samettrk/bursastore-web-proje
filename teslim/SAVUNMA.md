# BursaStore Demo · Sözlü savunma

## Gösterim akışı

1. Ana sayfadaki kampanyayı değiştir, **forma** araması yap ve sıralamayı değiştir. Kategori sayfasında filtreyi uygula.
2. Bir forma aç. Beden tablosunu, hazır baskıyı ve özel baskıyı göster. Ödeme seçeneklerini aç, ardından sepete geç.
3. Örnek kullanıcıyla giriş yap, adres ve kargo seç. Kapıda ödeme ile simüle siparişi tamamla ve siparişi hesapta aç.
4. Bir katalog sayfasının ilk HTML’si, statik bilgi sayfası ve istemcide açılan sepet arasındaki farkı açıkla.

## Kod üzerinden anlatım

| Konu | Açılacak dosya | Açıklanacak karar |
|---|---|---|
| SSR, SSG ve CSR | [nuxt.config.ts](../nuxt.config.ts) | Katalogda görünür ilk HTML, bilgi sayfalarında statik üretim, hesap ve sepet ekranlarında oturuma göre istemci render’ı. |
| Katalog verisi | [Express rotaları](../server-api/app.mjs) ve [katalog sorguları](../server-api/catalog.mjs) | Yerel JSON’dan arama, filtre, sıralama ve sayfalama. |
| İki veri kaynağı | [Firebase istemcisi](../app/plugins/firebase.client.ts) ve [Firestore kuralları](../firestore.rules) | Express herkese açık kataloğu verir. Firebase Auth oturumu doğrular ve Firestore verisini kullanıcı kimliğine göre ayırır. |
| Bileşen katmanları | [Satın alma paneli](../app/components/organisms/PurchasePanel.vue) ve [Beden seçenekleri](../app/components/molecules/VariantPills.vue) | Panel sepet durumunu kullanır. Beden seçenekleri veriyi props ile alır ve seçimi emit ile iletir. |
| Yapay zekâ ve kontrol | [AI-LOG.md](../AI-LOG.md) ve [nihai denetim](../FINAL-REVIEW.md) | İlk sürümdeki görsel ve katman sorunları, nasıl yakalandıkları ve hangi testlerin düzeltmeyi doğruladığı. |

Canlı kod değişikliği istenirse ürün sayfasındaki örnek ödeme açıklamasını düzenleyip tarayıcıda kontrol et. Ürün fiyatı ve ödeme hesapları değiştirilmeden metin güncellenebilir.

## Ders teslimi

- Hedef site için öğretim üyesinin yazılı onayını al.
- Öğretim üyesinin GitHub kullanıcı adıyla özel depoya erişim daveti gönder ve davetin kabul edildiğini kontrol et.
- Teslimden sonra sözlü savunmada demo akışını, render seçimlerini ve Firestore UID kurallarını açıkla.

## Hedef site onayı için mesaj taslağı

Hocam merhaba, Web Programlama dönem projem için BursaStore’u hedef site olarak seçtim. Çok kategorili katalog, ürün varyantları, forma baskısı ve sipariş akışlarını eğitim amaçlı örnek verilerle uyguladım. BursaStore’u hedef site olarak kullanmamı onaylar mısınız? Özel GitHub deposuna erişim verebilmem için GitHub kullanıcı adınızı da paylaşabilir misiniz?

Proje deposu: https://github.com/Samettrk/bursastore-web-proje
