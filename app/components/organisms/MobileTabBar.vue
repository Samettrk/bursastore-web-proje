<script setup lang="ts">
import { computed } from 'vue'
const auth = useAuthStore()
const links = computed(() => [
  { to:'/', icon:'home', label:'Anasayfa' }, { to:'/favorilerim', icon:'heart', label:'Favorilerim' },
  { to:'/sepet', icon:'bag', label:'Sepetim' }, { to:auth.profile ? '/hesabim' : '/giris', icon:'user', label:auth.profile ? 'Hesabım' : 'Üye Girişi' }
])
</script>
<template>
  <nav class="mobile-tabs" aria-label="Hızlı gezinme">
    <NuxtLink v-for="link in links" :key="link.to" :to="link.to"><BaseIcon :name="link.icon" :size="21" />{{ link.label }}</NuxtLink>
  </nav>
</template>
<style scoped>
.mobile-tabs { display:none }
@media(max-width:700px) {
  .mobile-tabs { z-index:32; display:grid; grid-template-columns:repeat(4,1fr); position:fixed; inset:auto 0 0; background:white; border-top:1px solid var(--color-border); padding:7px 0 max(7px,env(safe-area-inset-bottom)); }
  .mobile-tabs a { display:grid; justify-items:center; gap:3px; font-size:11px; text-align:center; }
  .mobile-tabs a.router-link-exact-active { color:var(--color-primary-dark); font-weight:800; }
}
</style>
