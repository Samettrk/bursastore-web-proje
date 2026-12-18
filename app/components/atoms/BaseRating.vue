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
      <BaseIcon :name="(hovered || Math.round(modelValue)) >= star ? 'star-filled' : 'star'" :size="size" />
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
