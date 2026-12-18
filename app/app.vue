<script setup lang="ts">
const catalog = useCatalogStore()
await callOnce('shop-navigation', async () => { try { await catalog.load() } catch { /* Pages display their own data errors. */ } })
useHead({ titleTemplate: title => title ? `${title} | BursaStore Demo` : 'BursaStore Demo' })
</script>
<template>
  <NuxtLoadingIndicator color="#169247" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
  <GlobalOverlays />
</template>
