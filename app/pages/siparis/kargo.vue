<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
const draft = useCheckoutDraft(), cart = useCartStore()
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
usePageMeta('Kargo Seçimi','Örnek siparişiniz için kargo yöntemini seçin.')
const choice = ref('yurtici')
const selected = computed(() => shippingOptions.find(option => option.id === choice.value) ?? shippingOptions[0])
const price = computed(() => cart.shippingRemaining ? selected.value?.price ?? 0 : 0)
onMounted(async () => {
  draft.restore()
  if (draft.needsAddress.value) { await navigateTo('/siparis/teslimat'); return }
  choice.value = draft.shipping.value?.id ?? 'yurtici'
})
function next() {
  if (!selected.value || draft.needsAddress.value) return
  draft.setShipping({ ...selected.value, price:price.value })
  return navigateTo('/siparis/odeme')
}
</script>
<template>
  <div class="flow"><CheckoutSteps :step="2" /><h1>Kargo Seçimi</h1>
    <div class="split">
      <div class="sheet form-stack">
        <p v-if="draft.address.value">Teslimat · {{ draft.address.value.district }} / {{ draft.address.value.city }}</p>
        <BaseRadio v-for="option in shippingOptions" :key="option.id" v-model="choice" :value="option.id" name="cargo">{{ option.name }} · {{ option.estimate }} · {{ money(cart.shippingRemaining ? option.price : 0) }}</BaseRadio>
        <div class="row"><BaseButton to="/siparis/teslimat" variant="secondary">Adrese Dön</BaseButton><BaseButton @click="next">Ödemeye Geç</BaseButton></div>
      </div>
      <BasketSummary :shipping="price" />
    </div>
  </div>
</template>
