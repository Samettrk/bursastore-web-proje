<script setup lang="ts">
defineProps<{ step: number }>()
const steps = ['Sepet','Adres','Kargo','Ödeme','Onay']
</script>
<template><ol class="steps" aria-label="Sipariş adımları"><li v-for="(label,i) in steps" :key="label" :aria-current="step === i ? 'step' : undefined" :class="{ done:step > i }"><span>{{ i + 1 }}</span>{{ label }}</li></ol></template>
<style scoped>
.steps { list-style:none; border-bottom:1px solid var(--color-border); padding:8px 0 13px; margin:0; display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:4px; }.steps li { display:grid; justify-items:center; gap:4px; color:#545d58; font-size:12px; }.steps span { display:grid; place-items:center; width:29px; height:29px; border-radius:50%; background:#eef1ee; font-weight:800; }.steps li[aria-current] { color:#0b5530; font-weight:800; }.steps li[aria-current] span,.steps .done span { color:white; background:#12753d; }
</style>
