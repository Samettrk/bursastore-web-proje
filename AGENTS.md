# Bursestore eğitim projesi

- Nuxt 3, Vue Composition API, Pinia, strict TypeScript, Express ve Firebase kullan.
- Bileşenlerde `<script setup lang="ts">` kullan. Tipleri `app/types` altında tanımla ve açık `any` kullanma.
- Atomlar bağımsız, moleküller props ve emit tabanlı, organizmalar gerekirse store tabanlı olmalı. Layout'lar yerleşim ve slot sağlar. Sayfalar veri yükler.
- Katalog için yerel JSON ve Express kullan. Özel kullanıcı verisinde Firebase erişimini UID ile sınırla.
- Gerçek ödeme, resmi API istekleri, scraping, resmi logo veya lisanssız ürün görseli kullanma.
- Bileşenleri PascalCase, composable ve store erişimlerini use önekiyle isimlendir.
- İşlevsel değişikliği ilgili testle doğrula. Test edilmemiş çalışmayı tamamlanmış olarak kaydetme.
- Yerel Bursestore kaynaklarının değişikliklerini bu depoda yap. Gerçek kullanıcı verisini ve anahtarları commit etme.
