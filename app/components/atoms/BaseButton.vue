<script setup lang="ts">
// BaseButton (Atom): Projedeki tüm butonların temel bileşeni.
// "to" verilirse NuxtLink (sayfa bağlantısı), verilmezse <button> olarak çizilir.
// Bu seçim Vue'nun Dynamic Component özelliği (<component :is>) ile yapılır.
import { computed, resolveComponent } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v: string) => ['primary', 'outline', 'secondary', 'ghost', 'dark', 'danger', 'light', 'soft'].includes(v)
  },
  size: { type: String, default: 'md' }, // sm | md | lg
  to: { type: [String, Object], default: null },
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false }, // Tam genişlik
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  icon: { type: String, default: '' },
  iconLeft: { type: String, default: '' }, // Sol ikon adı
  iconRight: { type: String, default: '' },
  round: { type: Boolean, default: false } // Sadece ikon içeren yuvarlak buton
})

const emit = defineEmits(['click'])

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.to ? NuxtLink : 'button'))

function handleClick (event: MouseEvent) {
  // Yükleniyor veya pasif durumdayken tıklama olayını üst bileşene iletme
  if (props.disabled || props.loading) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :type="to ? undefined : type"
    :disabled="to ? undefined : disabled || loading"
    :aria-disabled="disabled || loading ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--round': round, 'is-loading': loading }]"
    @click="handleClick"
  >
    <BaseSpinner v-if="loading" :size="16" class="btn__spinner" />
    <BaseIcon v-else-if="icon || iconLeft" :name="icon || iconLeft" :size="size === 'sm' ? 16 : 20" />
    <span v-if="$slots.default" class="btn__text"><slot /></span>
    <BaseIcon v-if="iconRight && !loading" :name="iconRight" :size="18" />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  transition: background-color var(--transition), color var(--transition), border-color var(--transition), box-shadow var(--transition), transform var(--transition);
  user-select: none;
}
.btn:active:not(:disabled) {
  transform: translateY(1px);
}
.btn:disabled,
.btn[aria-disabled='true'] {
  cursor: not-allowed;
  opacity: 0.6;
}

/* Boyutlar */
.btn--sm { height: 36px; padding: 0 16px; font-size: 13px; }
.btn--md { height: 44px; padding: 0 24px; font-size: 14px; }
.btn--lg { height: 50px; padding: 0 32px; font-size: 16px; }
.btn--block { display: flex; width: 100%; }
.btn--round { padding: 0; aspect-ratio: 1; }
.btn--round.btn--sm { width: 36px; }
.btn--round.btn--md { width: 44px; }
.btn--round.btn--lg { width: 50px; }

/* Renk varyantları */
.btn--primary { background: var(--color-primary); color: #fff; }
.btn--primary:hover:not(:disabled) { background: var(--color-primary-dark); }

.btn--outline,.btn--secondary { background: #fff; color: var(--color-primary); border-color: var(--color-primary); }
.btn--outline:hover:not(:disabled) { background: var(--color-primary); color: #fff; }

.btn--ghost { background: transparent; color: var(--color-text); border-color: var(--color-border); font-weight: 500; }
.btn--ghost:hover:not(:disabled) { border-color: var(--color-text); }

.btn--dark { background: var(--color-text); color: #fff; }
.btn--dark:hover:not(:disabled) { background: #000; }

.btn--danger { background: var(--color-danger); color: #fff; }
.btn--danger:hover:not(:disabled) { filter: brightness(0.92); }

.btn--light { background: #fff; color: var(--color-text); border-color: var(--color-border); font-weight: 500; }
.btn--light:hover:not(:disabled) { background: var(--color-bg-soft); }

.btn--soft { background: var(--color-primary-light); color: var(--color-primary); }
.btn--soft:hover:not(:disabled) { background: #d6eddf; }

.btn__text {
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
