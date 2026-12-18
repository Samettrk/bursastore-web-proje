<script setup lang="ts">
import { watch } from 'vue'
const route = useRoute()
const ui = useUiStore()
watch(() => route.fullPath, () => ui.show(null))
</script>
<template><div class="site-layout"><StoreHeader /><main id="main-content" class="container container--narrow checkout-layout"><slot /></main><StoreFooter /><MobileTabBar /></div></template>
