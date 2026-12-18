<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { PaymentMethod } from '~/types/customer'
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
usePageMeta('Ödeme','Demo ödeme yöntemini seçin ve örnek siparişi onaylayın.')
const draft = useCheckoutDraft(), cart = useCartStore(), orders = useOrdersStore()
const form = reactive<{method:PaymentMethod; accepted:boolean; holder:string; installments:string}>({method:'demo-card',accepted:false,holder:'',installments:'1'})
const { errors, validate } = useFormValidation(form)
const working = ref(false)
const shippingPrice = computed(() => cart.subtotal - cart.discount >= 3500 ? 0 : (shippingOptions.find(option => option.id === draft.shipping.value?.id)?.price ?? 0))
onMounted(async () => {
  draft.restore()
  if (!draft.address.value) { await navigateTo('/siparis/teslimat'); return }
  if (!draft.shipping.value) await navigateTo('/siparis/kargo')
})
async function submit() {
  if (working.value || !draft.address.value || !draft.shipping.value || !cart.count) return
  if (!validate({accepted:()=>form.accepted?'':'Sipariş koşullarını kabul edin.',holder:()=>form.method !== 'demo-card' || form.holder.trim().length >= 4?'':'Örnek kart sahibi adını yazın.'})) return
  working.value = true
  const order = orders.place({
    address:{...draft.address.value},
    shipping:{...draft.shipping.value,price:shippingPrice.value},
    lines:JSON.parse(JSON.stringify(cart.lines)),
    total:cart.total + shippingPrice.value, method:form.method
  })
  cart.clear(); draft.clear()
  await navigateTo('/siparis/sonuc/' + order.id)
}
</script>
<template>
  <div class="flow">
    <CheckoutSteps :step="3" /><h1>Ödeme</h1>
    <div class="split">
      <form class="sheet form-stack" novalidate @submit.prevent="submit">
        <h2>Ödeme Yöntemi</h2>
        <BaseRadio v-model="form.method" value="demo-card" name="payment">Demo Kart</BaseRadio>
        <BaseRadio v-model="form.method" value="transfer" name="payment">Havale / EFT</BaseRadio>
        <BaseRadio v-model="form.method" value="cash" name="payment">Kapıda Ödeme</BaseRadio>
        <template v-if="form.method === 'demo-card'">
          <p>Örnek kart kullanılır. Kart numarası veya banka bilgisi girmeyin.</p>
          <FormField id="card-holder" label="Örnek kart sahibi" :error="errors.holder"><BaseInput id="card-holder" v-model="form.holder" placeholder="Deniz Örnek" /></FormField>
          <FormField id="installments" label="Taksit"><BaseSelect id="installments" v-model="form.installments" :options="[{value:'1',label:'Tek çekim'},{value:'2',label:'2 taksit'},{value:'3',label:'3 taksit'}]" /></FormField>
        </template>
        <p v-else-if="form.method === 'transfer'">Havale kaydı simüle edilir. Bir banka hesabına para göndermeyin.</p>
        <p v-else>Kapıda ödeme seçimi örnek siparişe işlenir.</p>
        <BaseCheckbox v-model="form.accepted">Mesafeli Satış Sözleşmesini okudum ve kabul ediyorum.</BaseCheckbox>
        <BaseLink to="/mesafeli-satis-sozlesmesi">Sözleşmeyi aç</BaseLink>
        <p v-if="errors.accepted" role="alert" class="field-error">{{ errors.accepted }}</p>
        <div class="row"><BaseButton to="/siparis/kargo" variant="secondary">Kargoya Dön</BaseButton><BaseButton type="submit" :loading="working">Siparişi Onayla</BaseButton></div>
      </form>
      <BasketSummary :shipping="shippingPrice" />
    </div>
  </div>
</template>
