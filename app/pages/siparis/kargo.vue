<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
const draft = useCheckoutDraft(), cart = useCartStore()
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
usePageMeta('Kargo Seçimi','Örnek siparişiniz için kargo yöntemini seçin.')
const choice = ref('yurtici')
const options = computed(() => shippingOptions.filter(option => option.id !== 'bursa' || draft.address.value?.city.toLocaleLowerCase('tr') === 'bursa'))
const selected = computed(() => options.value.find(option => option.id === choice.value) ?? options.value[0])
const price = computed(() => cart.subtotal - cart.discount >= 3500 ? 0 : selected.value?.price ?? 0)
onMounted(async () => {
  draft.restore()
  if (!draft.address.value) { await navigateTo('/siparis/teslimat'); return }
  choice.value = draft.shipping.value?.id ?? 'yurtici'
})
function next() {
  if (!selected.value || !draft.address.value) return
  draft.setShipping({ ...selected.value, price:price.value })
  return navigateTo('/siparis/odeme')
}
</script>
<template>
  <div class="flow"><CheckoutSteps :step="2" /><h1>Kargo Seçimi</h1>
    <div class="split">
      <div class="sheet form-stack">
        <BaseRadio v-for="option in options" :key="option.id" v-model="choice" :value="option.id" name="cargo">{{ option.name }} · {{ option.estimate }} · {{ money(cart.subtotal - cart.discount >= 3500 ? 0 : option.price) }}</BaseRadio>
        <div class="row"><BaseButton to="/siparis/teslimat" variant="secondary">Adrese Dön</BaseButton><BaseButton @click="next">Ödemeye Geç</BaseButton></div>
      </div>
      <BasketSummary :shipping="price" />
    </div>
  </div>
</template>
