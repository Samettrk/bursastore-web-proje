<script setup lang="ts">
// BaseCheckbox (Atom): Onay kutusu. İki şekilde v-model ile çalışır:
//  1) Boolean: <BaseCheckbox v-model="kabulEdildi" />
//  2) Dizi:    <BaseCheckbox v-model="secilenBedenler" value="M" />  (filtrelerde kullanılır)
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: [Boolean, Array], default: false },
  value: { type: [String, Number], default: undefined },
  id: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  invalid: { type: Boolean, default: false },
  describedby: { type: String, default: undefined }
})
const emit = defineEmits(['update:modelValue'])

const isChecked = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue.includes(props.value) : props.modelValue
)

function toggle (event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  if (Array.isArray(props.modelValue)) {
    // Dizi modunda değeri ekle veya çıkar (orijinal diziyi değiştirmeden yeni dizi üret)
    const next = checked
      ? [...props.modelValue, props.value]
      : props.modelValue.filter((item) => item !== props.value)
    emit('update:modelValue', next)
  } else {
    emit('update:modelValue', checked)
  }
}
</script>

<template>
  <label class="checkbox" :class="{ 'checkbox--disabled': disabled, 'checkbox--invalid': invalid }">
    <input
      :id="id"
      class="checkbox__input"
      type="checkbox"
      :checked="isChecked"
      :disabled="disabled"
      :aria-invalid="invalid ? 'true' : undefined"
      :aria-describedby="describedby"
      @change="toggle"
    >
    <span class="checkbox__box" aria-hidden="true" />
    <span v-if="$slots.default" class="checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  line-height: 1.45;
}
.checkbox__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.checkbox__box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: 6px;
  background: #fff;
  color: var(--color-text);
  transition: border-color var(--transition), background var(--transition);
}
.checkbox:hover .checkbox__box {
  border-color: var(--color-text);
}
.checkbox__input:focus-visible + .checkbox__box {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.checkbox__input:checked + .checkbox__box {
  border-color: var(--color-text);
}
.checkbox__input:checked + .checkbox__box::after {
  content: "";
  width: 10px;
  height: 6px;
  border: solid currentColor;
  border-width: 0 0 2px 2px;
  transform: translateY(-1px) rotate(-45deg);
}
.checkbox--invalid .checkbox__box {
  border-color: var(--color-danger);
}
.checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.checkbox__label {
  padding-top: 1px;
}
</style>
