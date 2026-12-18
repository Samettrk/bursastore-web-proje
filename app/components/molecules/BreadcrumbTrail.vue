<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>
<template>
  <nav aria-label="Konum" class="breadcrumb">
    <NuxtLink to="/">Anasayfa</NuxtLink>
    <template v-for="item in items" :key="item.label">
      <BaseIcon name="chevron-right" :size="14" />
      <BaseLink v-if="item.to" :to="item.to">{{ item.label }}</BaseLink>
      <span v-else aria-current="page">{{ item.label }}</span>
    </template>
  </nav>
</template>
<style scoped>
.breadcrumb { display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:12px; color:var(--color-text-soft); margin:12px 0 23px }
</style>
