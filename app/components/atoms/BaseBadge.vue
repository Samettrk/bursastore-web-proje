<script setup lang="ts">
// BaseBadge (Atom): "Yeni", "%20", "Tükendi" gibi küçük etiketler ve sayaç rozetleri.
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v: string) => ['primary', 'danger', 'dark', 'muted', 'warning', 'count', 'outline'].includes(v)
  },
  size: { type: String, default: 'md' } // sm | md
})
</script>

<template>
  <span class="badge" :class="[`badge--${variant}`, `badge--${size}`]">
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-pill);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}
.badge--md { height: 38px; padding: 0 12px; font-size: 15px; }
.badge--sm { height: 24px; padding: 0 10px; font-size: 12px; }
.badge--primary { background: var(--color-primary); color: #fff; }
.badge--danger { background: var(--color-danger); color: #fff; }
.badge--dark { background: var(--color-text); color: #fff; }
.badge--muted { background: var(--color-bg-soft); color: var(--color-muted); }
.badge--warning { background: var(--color-warning-soft); color: #9a5b00; }
.badge--outline { background: #fff; color: var(--color-primary); border: 1px solid var(--color-primary); }
/* Header sepet sayacı gibi küçük yuvarlak sayaç */
.badge--count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 11px;
  font-weight: 700;
  background: var(--color-primary);
  color: #fff;
}
</style>
