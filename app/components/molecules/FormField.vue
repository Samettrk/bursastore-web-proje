<script setup lang="ts">
defineProps<{ id: string; label: string; error?: string }>()
</script>
<template>
  <div class="field">
    <BaseLabel :for="id">{{ label }}</BaseLabel><slot :error-id="error ? id + '-error' : undefined" />
    <p v-if="error" :id="id + '-error'" class="field-error" role="alert">{{ error }}</p>
  </div>
</template>
<style scoped>.field { display:grid; gap:4px; min-width:0; }</style>
