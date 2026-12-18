<script setup lang="ts">
// BaseRadio (Atom): Tek seçimli seçenek (kargo firması, ödeme yöntemi, adres seçimi).
defineProps({
  modelValue: { type: [String, Number], default: '' },
  value: { type: [String, Number], required: true },
  name: { type: String, required: true },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="radio" :class="{ 'radio--checked': modelValue === value, 'radio--disabled': disabled }">
    <input
      class="radio__input"
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="emit('update:modelValue', value)"
    >
    <span class="radio__dot" aria-hidden="true" />
    <span class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}
.radio__input {
  position: absolute;
  opacity: 0;
}
.radio__dot {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  background: #fff;
  transition: border var(--transition);
}
.radio--checked .radio__dot {
  border: 6px solid var(--color-primary);
}
.radio__input:focus-visible + .radio__dot {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.radio__label {
  flex: 1;
}
.radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
