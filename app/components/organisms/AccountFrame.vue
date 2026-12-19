<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ title: string }>()
const auth = useAuthStore()
const trail = computed(() => props.title === 'Hesabım' ? [{label:props.title}] : [{label:'Hesabım',to:'/hesabim'},{label:props.title}])
</script>
<template>
  <section class="flow account-frame">
    <BreadcrumbTrail :items="trail" />
    <h1>{{ title }}</h1>
    <p v-if="auth.failure" role="alert" class="field-error">{{ auth.failure }}</p>
    <slot />
  </section>
</template>
<style scoped>.account-frame { min-width:0; }.account-frame > :deep(.breadcrumb) { margin:0; }</style>
