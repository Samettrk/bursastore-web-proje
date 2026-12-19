<script setup lang="ts">
defineSlots<{ default(): unknown }>()
</script>
<template>
  <div class="site-layout">
    <a class="skip-link" href="#main-content">İçeriğe geç</a>
    <StoreHeader />
    <main id="main-content" tabindex="-1" class="container container--narrow account-layout"><AccountNav /><slot /></main>
    <StoreFooter />
    <MobileTabBar />
  </div>
</template>
<style scoped>
.account-layout { display:grid; grid-template-columns:minmax(175px,230px) minmax(0,1fr); align-items:start; align-content:start; gap:20px; }
@media(max-width:720px) { .account-layout { grid-template-columns:minmax(0,1fr); } }
</style>
