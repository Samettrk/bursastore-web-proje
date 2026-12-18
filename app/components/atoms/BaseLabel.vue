<script setup lang="ts">
// BaseLabel (Atom): Form alanlarının etiketi. "required" ise yanında * gösterilir.
defineProps({
  for: { type: String, default: undefined },
  required: { type: Boolean, default: false }
})
</script>

<template>
  <label class="label" :for="$props.for">
    <slot />
    <span v-if="required" class="label__required" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.label {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 6px;
}
.label__required {
  color: var(--color-danger);
  margin-left: 2px;
}
</style>
