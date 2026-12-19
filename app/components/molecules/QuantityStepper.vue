<script setup lang="ts">
const props = defineProps<{ value: number; max: number; editable?: boolean }>()
const emit = defineEmits<{ change: [value: number] }>()
function enterQuantity(event: Event) {
  const field = event.target as HTMLInputElement
  const quantity = field.valueAsNumber
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > props.max) {
    field.value = String(props.value)
    return
  }
  emit('change', quantity)
}
</script>
<template>
  <div class="quantity" aria-label="Ürün adedi">
    <button type="button" aria-label="Azalt" :disabled="value <= 1" @click="emit('change', value - 1)"><BaseIcon name="minus" :size="16" /></button>
    <input v-if="editable" type="number" aria-label="Adet" inputmode="numeric" :value="value" min="1" :max="max" @change="enterQuantity" @keydown.enter.prevent="($event.target as HTMLInputElement).blur()" />
    <output v-else aria-label="Adet">{{ value }}</output>
    <button type="button" aria-label="Artır" :disabled="value >= max" @click="emit('change', value + 1)"><BaseIcon name="plus" :size="16" /></button>
  </div>
</template>
<style scoped>
.quantity { display:inline-flex; align-items:center; border:1px solid var(--color-border-strong); border-radius:30px; flex:none }
.quantity button { padding:8px; background:white; border:0; border-radius:50%; }
.quantity button:disabled { opacity:.45; cursor:default }
.quantity output { min-width:24px; text-align:center }
.quantity input { width:42px; min-height:32px; padding:0; border:0; background:transparent; text-align:center; appearance:textfield; }
.quantity input::-webkit-inner-spin-button,.quantity input::-webkit-outer-spin-button { appearance:none; margin:0; }
</style>
