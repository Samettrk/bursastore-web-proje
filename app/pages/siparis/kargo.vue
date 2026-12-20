<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
const draft = useCheckoutDraft()
definePageMeta({layout:'checkout',checkoutStep:2,middleware:['auth','cart-not-empty']})
usePageMeta('Kargo Seçimi','Örnek siparişiniz için kargo yöntemini seçin.')
const choice = ref('')
const selected = computed(() => draft.options.value.find(option => option.id === choice.value))
onMounted(async () => {
  draft.restore()
  if (draft.needsAddress.value) { await navigateTo('/siparis/teslimat'); return }
  choice.value = draft.shipping.value?.id ?? draft.options.value[0]?.id ?? ''
})
function next() {
  if (!selected.value || draft.needsAddress.value) return
  draft.setShipping(selected.value.id)
  return navigateTo('/siparis/odeme')
}
</script>
<template>
  <div class="flow"><h1>Kargo Seçimi</h1>
    <div class="split">
      <div class="sheet form-stack">
        <p v-if="draft.address.value">Teslimat · {{ addressLocation(draft.address.value) }}</p>
        <BaseRadio v-for="option in draft.options.value" :key="option.id" v-model="choice" :value="option.id" name="cargo">{{ option.name }} · {{ option.estimate }} · {{ money(option.price) }}</BaseRadio>
        <p v-if="selected?.id === 'yurtdisi'">Örnek ücret ürün adedine göre hesaplanır. Gümrük masrafları hesaba dahil değildir.</p>
        <div class="row"><BaseButton to="/siparis/teslimat" variant="secondary">Adrese Dön</BaseButton><BaseButton :disabled="!selected" @click="next">Ödemeye Geç</BaseButton></div>
      </div>
      <BasketSummary :shipping="selected?.price" />
    </div>
  </div>
</template>
