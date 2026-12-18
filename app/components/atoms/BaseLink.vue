<script setup lang="ts">
// BaseLink (Atom): İç bağlantılar için NuxtLink, dış bağlantılar için <a> etiketi kullanır.
// Dış bağlantılar yeni sekmede ve güvenli (rel="noopener") açılır.
import { computed, resolveComponent } from 'vue'

const props = defineProps({
  to: { type: [String, Object], required: true },
  variant: { type: String, default: 'default' } // default | underline | muted | primary
})

const isExternal = computed(() => typeof props.to === 'string' && /^(https?:|mailto:|tel:)/.test(props.to))
const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <component
    :is="isExternal ? 'a' : NuxtLink"
    :href="isExternal ? to : undefined"
    :to="isExternal ? undefined : to"
    :target="isExternal && to.startsWith('http') ? '_blank' : undefined"
    :rel="isExternal && to.startsWith('http') ? 'noopener noreferrer' : undefined"
    class="link"
    :class="`link--${variant}`"
  >
    <slot />
  </component>
</template>

<style scoped>
.link {
  transition: color var(--transition), opacity var(--transition);
}
.link--default:hover { color: var(--color-primary); }
.link--underline { text-decoration: underline; text-underline-offset: 3px; }
.link--underline:hover { color: var(--color-primary); }
.link--muted { color: var(--color-muted); }
.link--muted:hover { color: var(--color-text); }
.link--primary { color: var(--color-primary); font-weight: 600; }
.link--primary:hover { text-decoration: underline; }
</style>
