<script setup lang="ts">
withDefaults(defineProps<{ title: string; message?: string; loading?: boolean; error?: boolean }>(), { message: '' })
</script>
<template>
  <section class="state-panel" :role="error ? 'alert' : 'status'">
    <BaseSpinner v-if="loading" />
    <BaseIcon v-else :name="error ? 'alert' : 'box'" :size="32" />
    <h2>{{ title }}</h2>
    <p v-if="message">{{ message }}</p>
    <slot />
  </section>
</template>
<style scoped>
.state-panel { display:grid; justify-items:center; text-align:center; gap:10px; border:1px solid var(--color-border); padding:38px 15px; border-radius:20px; background:#fff; }
.state-panel :deep(.base-icon) { color:var(--color-primary) }
</style>
