<script setup lang="ts">
defineSlots<{ default(): unknown }>()
</script>
<template><div class="site-layout"><StoreHeader /><main id="main-content" class="container container--narrow checkout-layout"><slot /></main><StoreFooter /><MobileTabBar /></div></template>
