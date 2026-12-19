<script setup lang="ts">
defineSlots<{ default(): unknown }>()
</script>
<template><div class="site-layout"><StoreHeader /><main id="main-content" class="container container--narrow checkout-layout"><slot /></main><StoreFooter /><MobileTabBar class="checkout-mobile-tabs" /></div></template>
<style scoped>
@media(max-width:700px) {
  .site-layout:has(:deep(.mobile-cart-actions)) { padding-bottom:calc(84px + env(safe-area-inset-bottom)); }
  .site-layout:has(:deep(.mobile-cart-actions)) .checkout-mobile-tabs { display:none; }
}
</style>
