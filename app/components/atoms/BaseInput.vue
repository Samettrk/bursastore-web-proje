<script setup lang="ts">
// BaseInput (Atom): Metin, e-posta, şifre, telefon gibi tüm input alanları.
// v-model desteği: "modelValue" prop'u ile değer alınır, "update:modelValue" olayı ile üst bileşene gönderilir.
import { ref, computed } from 'vue'
import type { InputHTMLAttributes, PropType } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  id: { type: String, default: undefined },
  name: { type: String, default: undefined },
  list: { type: String, default: undefined },
  placeholder: { type: String, default: '' },
  invalid: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  maxlength: { type: [Number, String], default: undefined },
  autocomplete: { type: String, default: undefined },
  inputmode: { type: String as PropType<InputHTMLAttributes['inputmode']>, default: undefined },
  describedby: { type: String, default: undefined },
  ariaLabel: { type: String, default: undefined },
  showCounter: { type: Boolean, default: false }, // "0 / 10" karakter sayacı
  rounded: { type: Boolean, default: false } // Hap biçimli (arama, bülten)
})

const emit = defineEmits(['update:modelValue', 'blur', 'enter', 'focus'])

// Şifre alanında göz ikonuna basınca şifreyi göster/gizle
const isPasswordVisible = ref(false)
const currentType = computed(() => (props.type === 'password' && isPasswordVisible.value ? 'text' : props.type))
const length = computed(() => String(props.modelValue ?? '').length)

function onInput (event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="input" :class="{ 'input--invalid': invalid, 'input--disabled': disabled, 'input--rounded': rounded }">
    <span v-if="$slots.prefix" class="input__affix"><slot name="prefix" /></span>
    <input
      :id="id"
      class="input__field"
      :type="currentType"
      :name="name"
      :list="list"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :aria-label="ariaLabel"
      :aria-invalid="invalid ? 'true' : undefined"
      :aria-describedby="describedby"
      @input="onInput"
      @blur="emit('blur', $event)"
      @focus="emit('focus', $event)"
      @keydown.enter="emit('enter', $event)"
    >
    <span v-if="showCounter && maxlength" class="input__counter">{{ length }} / {{ maxlength }}</span>
    <button
      v-if="type === 'password'"
      type="button"
      class="input__toggle"
      :aria-label="isPasswordVisible ? 'Şifreyi gizle' : 'Şifreyi göster'"
      @click="isPasswordVisible = !isPasswordVisible"
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path v-if="isPasswordVisible" d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-4.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.9 0 3.6-.6 5-1.4" />
        <template v-else><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></template>
      </svg>
    </button>
    <span v-if="$slots.suffix" class="input__affix"><slot name="suffix" /></span>
  </div>
</template>

<style scoped>
.input {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 48px;
  padding: 0 14px;
  background: #fff;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition), box-shadow var(--transition);
}
.input:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(22, 146, 71, 0.12);
}
.input--rounded {
  border-radius: var(--radius-pill);
  padding: 0 6px 0 20px;
}
.input--invalid {
  border-color: var(--color-danger);
}
.input--invalid:focus-within {
  box-shadow: 0 0 0 3px rgba(215, 33, 40, 0.12);
}
.input--disabled {
  background: var(--color-bg-soft);
}
.input__field {
  flex: 1;
  min-width: 0;
  height: 46px;
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 14px;
}
.input__field::placeholder {
  color: var(--color-muted);
}
.input__counter {
  font-size: 12px;
  color: var(--color-muted);
  white-space: nowrap;
}
.input__toggle {
  display: inline-flex;
  border: 0;
  padding: 4px;
  background: transparent;
  color: var(--color-muted);
}
.input__toggle:hover {
  color: var(--color-text);
}
.input__affix {
  display: inline-flex;
  align-items: center;
  color: var(--color-muted);
}
</style>
