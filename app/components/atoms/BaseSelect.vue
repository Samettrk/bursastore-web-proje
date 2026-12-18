<script setup lang="ts">
import type { PropType } from 'vue'
// BaseSelect (Atom): Açılır seçim kutusu (sıralama, il seçimi, taksit seçimi).
// options: [{ value: 'price-asc', label: 'Fiyata Göre (Artan)' }]
defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array as PropType<{ value: string | number; label: string }[]>, required: true },
  id: { type: String, default: undefined },
  placeholder: { type: String, default: '' },
  icon: { type: String, default: '' },
  invalid: { type: Boolean, default: false },
  rounded: { type: Boolean, default: false },
  ariaLabel: { type: String, default: undefined },
  describedby: { type: String, default: undefined }
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="select" :class="{ 'select--invalid': invalid, 'select--rounded': rounded, 'select--icon': icon }">
    <BaseIcon v-if="icon" :name="icon" :size="20" class="select__icon" />
    <select
      :id="id"
      class="select__field"
      :value="modelValue"
      :aria-label="ariaLabel"
      :aria-invalid="invalid ? 'true' : undefined"
      :aria-describedby="describedby"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <BaseIcon name="chevron-down" :size="18" class="select__arrow" />
  </div>
</template>

<style scoped>
.select {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}
.select__field {
  width: 100%;
  height: 48px;
  padding: 0 40px 0 14px;
  appearance: none;
  background: #fff;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  font-size: 14px;
  cursor: pointer;
  outline: 0;
}
.select__field:focus {
  border-color: var(--color-primary);
}
.select--rounded .select__field {
  border-radius: var(--radius-pill);
  border-color: var(--color-border);
  padding-left: 20px;
  font-weight: 500;
  font-size: 15px;
  height: 50px;
}
.select--icon .select__field {
  padding-left: 50px;
}
.select__icon {
  position: absolute;
  left: 18px;
  pointer-events: none;
}
.select__arrow {
  position: absolute;
  right: 14px;
  pointer-events: none;
  color: var(--color-muted);
}
.select--invalid .select__field {
  border-color: var(--color-danger);
}
</style>
