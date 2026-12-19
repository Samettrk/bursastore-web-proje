<script setup lang="ts">
import { ref } from 'vue'
const email = ref('')
const done = ref(false)
const sections = [
  { title:'Kategoriler', links:[['Forma','/kategori/forma'],['Erkek','/kategori/erkek'],['Kadın','/kategori/kadin'],['Çocuk','/kategori/cocuk'],['Bebek','/kategori/bebek'],['Markalar','/markalar'],['Katalog Arşivi','/katalog-arsivi']] },
  { title:'Kurumsal', links:[['Hakkımızda','/hakkimizda'],['Bize Ulaşın','/bize-ulasin'],['Mağazalarımız','/magazalarimiz'],['Kargom Nerede?','/kargom-nerede']] },
  { title:'Müşteri Hizmetleri', links:[['Sık Sorulan Sorular','/sik-sorulan-sorular'],['İade ve Değişim','/iade-ve-degisim'],['Sipariş ve Teslimat','/siparis-ve-teslimat'],['Gizlilik ve Güvenlik','/gizlilik-ve-guvenlik'],['KVKK','/kvkk'],['Üyelik Sözleşmesi','/uyelik-sozlesmesi'],['Kullanım Koşulları','/kullanim-kosullari'],['Mesafeli Satış Sözleşmesi','/mesafeli-satis-sozlesmesi']] }
]
function subscribe() { writeLocal('newsletter', email.value.trim()); done.value = true }
</script>
<template>
  <footer class="footer">
    <div class="container container--narrow">
      <div class="perks">
        <p><BaseIcon name="truck" /> 3.500 TL üzeri ücretsiz kargo</p>
        <p><BaseIcon name="shield" /> Güvenli alışveriş demosu</p>
        <p><BaseIcon name="refresh" /> İade ve değişim</p>
      </div>
      <div class="footer-grid">
        <section v-for="section in sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <NuxtLink v-for="[label, path] in section.links" :key="path" :to="path || '/'">{{ label }}</NuxtLink>
        </section>
        <section>
          <h2>Bülten</h2>
          <form class="form-stack" @submit.prevent="subscribe">
            <BaseLabel for="newsletter">E-posta adresiniz</BaseLabel>
            <input id="newsletter" v-model="email" type="email" required autocomplete="email" />
            <BaseButton type="submit">Abone ol</BaseButton>
            <p v-if="done" role="status">Demo aboneliği kaydedildi.</p>
          </form>
        </section>
      </div>
      <div class="footer-end"><BaseLogo /><p>Web Programlama dersi eğitim projesi · Bursa</p></div>
    </div>
  </footer>
</template>
<style scoped>
.footer { background:#eff4ef; margin-top:55px; padding:20px 0 30px; }
.perks,.footer-end { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; align-items:center; border-bottom:1px solid #d9e3da; padding:14px 0; }
.perks p { display:flex; gap:8px; align-items:center; }
.footer-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:24px; margin-top:22px; }
.footer-grid h2 { font-size:16px; margin-bottom:10px; }
.footer-grid a { display:block; margin:6px 0; }
.footer-grid a:hover { text-decoration:underline; }
.footer-end { border:0; border-top:1px solid #d9e3da; margin-top:30px; }
@media(max-width:700px) { .footer-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; } .perks { display:grid; } .footer { padding-bottom:75px; } }
</style>
