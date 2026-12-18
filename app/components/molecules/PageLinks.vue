<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ page: number; pages: number }>()
const emit = defineEmits<{ page: [value: number] }>()
const range = computed(() => Array.from({length:Math.min(5,props.pages)},(_,i) => Math.max(1,Math.min(props.page - 2, props.pages - 4)) + i))
</script>
<template>
  <nav v-if="pages > 1" class="row pager" aria-label="Ürün sayfaları">
    <button class="circle-button" type="button" aria-label="Önceki sayfa" :disabled="page <= 1" @click="emit('page', page - 1)"><BaseIcon name="chevron-left" :size="17" /></button>
    <button v-for="item in range" :key="item" class="circle-button" type="button" :aria-current="page === item ? 'page' : undefined" @click="emit('page', item)">{{ item }}</button>
    <button class="circle-button" type="button" aria-label="Sonraki sayfa" :disabled="page >= pages" @click="emit('page', page + 1)"><BaseIcon name="chevron-right" :size="17" /></button>
  </nav>
</template>
<style scoped>
.pager { justify-content:center; margin-top:20px; }.pager button[aria-current] { color:white; background:#13723d; }.pager button:disabled { opacity:.45; cursor:default; }
</style>
