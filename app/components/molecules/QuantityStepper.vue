<script setup lang="ts">
defineProps<{ value: number; max: number }>()
const emit = defineEmits<{ change: [value: number] }>()
</script>
<template>
  <div class="quantity" aria-label="Ürün adedi">
    <button type="button" aria-label="Azalt" :disabled="value <= 1" @click="emit('change', value - 1)"><BaseIcon name="minus" :size="16" /></button>
    <output aria-label="Adet">{{ value }}</output>
    <button type="button" aria-label="Artır" :disabled="value >= max" @click="emit('change', value + 1)"><BaseIcon name="plus" :size="16" /></button>
  </div>
</template>
<style scoped>
.quantity { display:inline-flex; align-items:center; border:1px solid var(--color-border-strong); border-radius:30px; flex:none }
.quantity button { padding:8px; background:white; border:0; border-radius:50%; }
.quantity button:disabled { opacity:.45; cursor:default }
.quantity output { min-width:24px; text-align:center }
</style>
