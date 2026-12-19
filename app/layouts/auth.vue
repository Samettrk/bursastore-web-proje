<script setup lang="ts">
defineSlots<{ default(): unknown }>()
</script>
<template>
  <div class="site-layout">
    <a class="skip-link" href="#main-content">İçeriğe geç</a>
    <StoreHeader />
    <main id="main-content" tabindex="-1" class="container auth-layout"><slot /></main>
    <StoreFooter />
    <MobileTabBar />
  </div>
</template>
