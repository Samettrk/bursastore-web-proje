<script setup lang="ts">
defineProps<{ title: string }>()
const auth = useAuthStore()
const links = [
  {path:'/hesabim',label:'Hesap Özeti',icon:'home'},{path:'/hesabim/bilgilerim',label:'Üyelik Bilgilerim',icon:'user'},
  {path:'/hesabim/adreslerim',label:'Adreslerim',icon:'map-pin'},{path:'/hesabim/siparislerim',label:'Siparişlerim',icon:'box'},
  {path:'/hesabim/iade-taleplerim',label:'İade Taleplerim',icon:'refresh'},{path:'/hesabim/destek-taleplerim',label:'Destek Taleplerim',icon:'headset'},
  {path:'/hesabim/hediye-ceklerim',label:'Hediye Çeklerim',icon:'gift'},{path:'/hesabim/para-puanlarim',label:'Para Puanlarım',icon:'tag'},
  {path:'/favorilerim',label:'Favorilerim',icon:'star'},{path:'/hesabim/yorumlarim',label:'Yorumlarım',icon:'list'}
]
async function logout() { await auth.logout(); await navigateTo('/') }
</script>
<template>
  <div class="flow">
    <BreadcrumbTrail :items="[{label:'Hesabım',to:'/hesabim'},{label:title}]" />
    <div class="account-columns">
      <nav class="sheet flow account-nav" aria-label="Hesap menüsü">
        <NuxtLink v-for="link in links" :key="link.path" :to="link.path"><BaseIcon :name="link.icon" :size="17" />{{ link.label }}</NuxtLink>
        <button type="button" @click="logout"><BaseIcon name="logout" :size="17" />Çıkış Yap</button>
      </nav>
      <section class="flow">
        <h1>{{ title }}</h1>
        <p v-if="auth.failure" role="alert" class="field-error">{{ auth.failure }}</p>
        <slot />
      </section>
    </div>
  </div>
</template>
<style scoped>
.account-columns { display:grid; grid-template-columns:minmax(175px,230px) minmax(0,1fr); align-items:start; gap:20px; }.account-nav { padding:12px; gap:5px; }.account-nav :is(a,button) { display:flex; align-items:center; gap:7px; padding:8px; background:none; border:0; text-align:left; border-radius:8px; }.account-nav a.router-link-exact-active,.account-nav a:hover,.account-nav button:hover { background:var(--color-primary-light); color:var(--color-primary-dark); }
@media(max-width:720px) { .account-columns { grid-template-columns:1fr; }.account-nav { display:flex; flex-wrap:wrap; } }
</style>
