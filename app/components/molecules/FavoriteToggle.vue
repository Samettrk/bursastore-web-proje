<script setup lang="ts">
defineProps<{ active: boolean; disabled?: boolean }>()
const emit = defineEmits<{ toggle: [] }>()
</script>
<template>
  <button type="button" class="circle-button favorite" :aria-label="active ? 'Favoriden çıkar' : 'Favorilere ekle'" :aria-pressed="active" :disabled="disabled" @click="emit('toggle')">
    <BaseIcon :name="active ? 'star-filled' : 'star'" :size="21" />
  </button>
</template>
<style scoped>
.favorite[aria-pressed="true"] { color:var(--color-primary) }
</style>
