<script setup lang="ts">
import { onMounted } from 'vue'
onMounted(() => { document.documentElement.dataset.shopReady = 'true' })
const catalog = useCatalogStore()
await callOnce('shop-navigation', async () => { try { await catalog.load() } catch { /* Pages display their own data errors. */ } })
useHead({ titleTemplate: title => title ? `${title} | BursaStore Demo` : 'BursaStore Demo' })
</script>
<template>
  <NuxtLoadingIndicator color="#169247" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
  <GlobalOverlays />
</template>
