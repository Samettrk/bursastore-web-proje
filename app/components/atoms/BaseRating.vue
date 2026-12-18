<script setup lang="ts">
// BaseRating (Atom): Yıldızlı puan gösterimi. "interactive" ise kullanıcı puan seçebilir (yorum formu).
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  interactive: { type: Boolean, default: false },
  size: { type: Number, default: 18 }
})
const emit = defineEmits(['update:modelValue'])

const hovered = ref(0)

function select (value: number) {
  if (props.interactive) emit('update:modelValue', value)
}
</script>

<template>
  <div
    class="rating"
    :role="interactive ? 'radiogroup' : 'img'"
    :aria-label="interactive ? 'Puan seçin' : `5 üzerinden ${modelValue} puan`"
    @mouseleave="hovered = 0"
  >
    <component
      :is="interactive ? 'button' : 'span'"
      v-for="star in 5"
      :key="star"
      class="rating__star"
      :type="interactive ? 'button' : undefined"
      :role="interactive ? 'radio' : undefined"
      :aria-checked="interactive ? String(modelValue === star) : undefined"
      :aria-label="interactive ? `${star} yıldız` : undefined"
      @click="select(star)"
      @mouseenter="interactive && (hovered = star)"
    >
      <svg aria-hidden="true" :width="size" :height="size" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" :fill="(hovered || Math.round(modelValue)) >= star ? 'currentColor' : 'none'">
        <path d="M12 2.8l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.6l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
    </component>
  </div>
</template>

<style scoped>
.rating {
  display: inline-flex;
  gap: 2px;
  color: var(--color-star);
}
.rating__star {
  display: inline-flex;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}
button.rating__star {
  cursor: pointer;
}
</style>
