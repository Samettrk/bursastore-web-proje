<script setup lang="ts">
defineSlots<{ default(): unknown }>()
const route = useRoute()
</script>
<template>
  <div class="site-layout">
    <a class="skip-link" href="#main-content">İçeriğe geç</a>
    <StoreHeader />
    <main id="main-content" tabindex="-1" class="container container--narrow checkout-layout">
      <CheckoutSteps v-if="route.meta.checkoutStep !== undefined" class="checkout-progress" :step="route.meta.checkoutStep" />
      <slot />
    </main>
    <StoreFooter />
    <MobileTabBar class="checkout-mobile-tabs" />
  </div>
</template>
<style scoped>
.checkout-layout > .checkout-progress { margin-bottom:14px; }
@media(max-width:700px) {
  .site-layout:has(:deep(.mobile-cart-actions)) { padding-bottom:calc(84px + env(safe-area-inset-bottom)); }
  .site-layout:has(:deep(.mobile-cart-actions)) .checkout-mobile-tabs { display:none; }
}
</style>
