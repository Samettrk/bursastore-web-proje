<script setup lang="ts">
// BaseSpinner (Atom): Yükleniyor durumunu gösteren dönen halka.
defineProps({
  size: { type: Number, default: 24 },
  label: { type: String, default: 'Yükleniyor' }
})
</script>

<template>
  <span class="spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }">
    <span class="sr-only">{{ label }}</span>
  </span>
</template>

<style scoped>
.spinner {
  display: inline-block;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
