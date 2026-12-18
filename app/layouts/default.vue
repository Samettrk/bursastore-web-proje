<script setup lang="ts">
import { watch } from 'vue'
const ui = useUiStore()
const route = useRoute()
watch(() => route.fullPath, () => ui.show(null))
</script>
<template>
  <div class="site-layout">
    <a class="skip-link" href="#main-content">İçeriğe geç</a>
    <StoreHeader />
    <main id="main-content" tabindex="-1"><slot /></main>
    <StoreFooter />
    <MobileTabBar />
  </div>
</template>
