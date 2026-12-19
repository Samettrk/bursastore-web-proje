<script setup lang="ts">
const props = withDefaults(defineProps<{ label?: string; suggestions?: { slug: string; name: string }[] }>(), { label: 'Arama', suggestions: () => [] })
const value = defineModel<string>({ default: '' })
const emit = defineEmits<{ search: [value: string]; select: [] }>()
</script>
<template>
  <form class="search-box" role="search" @submit.prevent="emit('search', value.trim())">
    <BaseInput v-model="value" :aria-label="props.label" :placeholder="props.label" rounded type="search" maxlength="100" />
    <button type="submit" class="search-submit" aria-label="Ara"><BaseIcon name="search" :size="22" /></button>
    <ul v-if="suggestions.length && value.trim().length > 1" class="suggestions">
      <li v-for="item in suggestions" :key="item.slug"><NuxtLink :to="'/urun/' + item.slug" @click="emit('select')">{{ item.name }}</NuxtLink></li>
    </ul>
  </form>
</template>
<style scoped>
.search-box { position:relative; min-width:0; }
.search-box :deep(input) { padding-right:42px; }
.search-submit { position:absolute; right:12px; top:50%; transform:translateY(-50%); border:0; padding:0; background:transparent }
.suggestions { position:absolute; width:max-content; min-width:100%; max-width:min(82vw,350px); top:100%; z-index:55; right:0; padding:10px; border:1px solid var(--color-border); background:white; border-radius:12px; list-style:none; box-shadow:var(--shadow-md) }
.suggestions a { display:block; padding:8px; }
.suggestions a:hover { background:var(--color-topbar) }
</style>
