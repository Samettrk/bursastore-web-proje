<script setup lang="ts">
// BaseTextarea (Atom): Çok satırlı metin alanı (iletişim formu, yorum, sipariş notu).
defineProps({
  modelValue: { type: String, default: '' },
  id: { type: String, default: undefined },
  placeholder: { type: String, default: '' },
  rows: { type: Number, default: 4 },
  maxlength: { type: Number, default: undefined },
  invalid: { type: Boolean, default: false },
  describedby: { type: String, default: undefined }
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <textarea
    :id="id"
    class="textarea"
    :class="{ 'textarea--invalid': invalid }"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :maxlength="maxlength"
    :aria-invalid="invalid ? 'true' : undefined"
    :aria-describedby="describedby"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  resize: vertical;
  font-size: 14px;
  outline: 0;
  transition: border-color var(--transition), box-shadow var(--transition);
}
.textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(22, 146, 71, 0.12);
}
.textarea--invalid {
  border-color: var(--color-danger);
}
</style>
