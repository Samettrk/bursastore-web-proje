<script setup lang="ts">
// BaseLogo (Atom): Site logosu. Resmi logo görseli yerine yazı tipiyle oluşturulmuş demo logo.
defineProps({
  size: { type: String, default: 'md' } // sm | md | lg
})
</script>

<template>
  <NuxtLink to="/" class="logo" :class="`logo--${size}`" aria-label="BursaStore Demo ana sayfa">
    <span>BURSASTORE</span>
    <span v-if="size === 'md'" class="logo__caption">DERS PROJESİ</span>
  </NuxtLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-family: var(--font-logo);
  color: var(--color-logo);
  letter-spacing: 0.5px;
  line-height: 1;
  white-space: nowrap;
}
.logo__caption {
  font: 700 9px/1 var(--font-body, system-ui);
  letter-spacing: 0.14em;
}
.logo--sm { font-size: 36px; }
.logo--md { font-size: 46px; }
.logo--lg { font-size: 64px; }
@media (max-width: 1024px) {
  .logo--md { font-size: 44px; }
}
@media (max-width: 600px) {
  .logo--md { font-size: 38px; }
}
</style>
