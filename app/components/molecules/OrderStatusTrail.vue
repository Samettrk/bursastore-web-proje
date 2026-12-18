<script setup lang="ts">
import type { OrderStatus } from '~/types/customer'
const props = defineProps<{ status: OrderStatus }>()
const steps: OrderStatus[] = ['Hazırlanıyor','Kargoda','Teslim edildi']
const index = computed(() => steps.indexOf(props.status))
</script>
<template>
  <ol v-if="index >= 0" class="status-steps" aria-label="Kargo aşamaları">
    <li v-for="(step,i) in steps" :key="step" :aria-current="i === index ? 'step' : undefined" :class="{ complete:i <= index }"><BaseIcon :name="i <= index ? 'check-circle' : 'clock'" :size="17" />{{ step }}</li>
  </ol>
</template>
<style scoped>.status-steps { display:flex; gap:12px; flex-wrap:wrap; list-style:none; padding:0; margin:0; }.status-steps li { color:#53534f; display:flex; align-items:center; gap:3px; }.status-steps .complete { color:#116b3a; }.status-steps li[aria-current] { font-weight:800; }</style>
