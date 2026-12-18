<script setup lang="ts">
import type { Variant } from '~/types/catalog'
defineProps<{ variants: Variant[]; selected: string }>()
const emit = defineEmits<{ select: [value: string] }>()
</script>
<template>
  <div class="row" aria-label="Beden seçenekleri">
    <button v-for="variant in variants" :key="variant.label" type="button" class="variant" :disabled="variant.stock <= 0" :aria-pressed="variant.label === selected" @click="emit('select', variant.label)">{{ variant.label }}</button>
  </div>
</template>
<style scoped>
.variant { min-width:43px; border-radius:8px; border:1px solid var(--color-border-strong); background:white; padding:8px; }.variant[aria-pressed="true"] { color:white; background:#13723d; }.variant:disabled { opacity:.45; text-decoration:line-through; cursor:default; }
</style>
