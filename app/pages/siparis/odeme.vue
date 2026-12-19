<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { CartItem, PaymentMethod } from '~/types/customer'
definePageMeta({layout:'checkout',checkoutStep:3,middleware:['auth','cart-not-empty']})
usePageMeta('Ödeme','Demo ödeme yöntemini seçin ve örnek siparişi onaylayın.')
const draft = useCheckoutDraft(), cart = useCartStore(), auth = useAuthStore()
const form = reactive<{method:PaymentMethod; accepted:boolean; holder:string; installments:string}>({method:'demo-card',accepted:false,holder:'',installments:'1'})
const { errors, validate } = useFormValidation(form)
const working = ref(false), disclosure = ref(false)
const saveError = ref('')
const shippingPrice = computed(() => cart.shippingRemaining ? shippingOptions.find(option => option.id === draft.shipping.value?.id)?.price ?? 0 : 0)
const paymentFee = computed(() => form.method === 'cash' ? 49.9 : form.method === 'demo-card' ? installmentFee(cart.total + shippingPrice.value, installmentPlans.find(plan => String(plan.count) === form.installments)?.rate ?? 0) : 0)
const total = computed(() => Math.round((cart.total + shippingPrice.value + paymentFee.value) * 100) / 100)
const feeLabel = computed(() => form.method === 'cash' ? 'Kapıda Ödeme Hizmet Bedeli' : 'Taksit Vade Farkı')
onMounted(async () => {
  draft.restore()
  if (draft.needsAddress.value) { await navigateTo('/siparis/teslimat'); return }
  if (!draft.shipping.value) await navigateTo('/siparis/kargo')
})
async function submit() {
  if (working.value || draft.needsAddress.value || !draft.address.value || !draft.shipping.value || !cart.count) return
  if (!validate({accepted:()=>form.accepted?'':'Sipariş koşullarını kabul edin.',holder:()=>form.method !== 'demo-card' || form.holder.trim().length >= 4?'':'Örnek kart sahibi adını yazın.'})) return
  working.value = true
  saveError.value = ''
  const order = await auth.placeOrder({
    address:{...draft.address.value},
    ...(draft.billingAddress.value ? { billingAddress:{...draft.billingAddress.value} } : {}),
    shipping:{...draft.shipping.value,price:shippingPrice.value},
    lines:JSON.parse(JSON.stringify(cart.lines)) as CartItem[],
    total:total.value, method:form.method, note:draft.note.value, paymentFee:paymentFee.value, installments:form.method === 'demo-card' ? Number(form.installments) : 1
  })
  if (!order) {
    saveError.value = 'Sipariş kaydedilemedi. Sepetiniz hazır, tekrar deneyin.'
    working.value = false
    return
  }
  draft.clear()
  await navigateTo('/siparis/sonuc/' + order.id)
}
</script>
<template>
  <div class="flow">
    <h1>Ödeme</h1>
    <div class="split">
      <form class="sheet form-stack" novalidate @submit.prevent="submit">
        <div v-if="draft.address.value && draft.shipping.value" class="flow">
          <p>Teslimat · {{ draft.address.value.title }} · {{ draft.shipping.value.name }}</p>
          <p>Fatura · {{ draft.billingAddress.value?.title ?? draft.address.value.title }}</p>
          <BaseLink to="/siparis/teslimat">Adresleri Değiştir</BaseLink>
        </div>
        <h2>Ödeme Yöntemi</h2>
        <BaseRadio v-model="form.method" value="demo-card" name="payment">Demo Kart</BaseRadio>
        <BaseRadio v-model="form.method" value="transfer" name="payment">Havale / EFT</BaseRadio>
        <BaseRadio v-model="form.method" value="cash" name="payment">Kapıda Ödeme</BaseRadio>
        <template v-if="form.method === 'demo-card'">
          <p>Örnek kart kullanılır. Kart numarası veya banka bilgisi girmeyin.</p>
          <FormField id="card-holder" label="Örnek kart sahibi" :error="errors.holder"><BaseInput id="card-holder" v-model="form.holder" placeholder="Deniz Örnek" /></FormField>
          <FormField id="installments" label="Taksit"><BaseSelect id="installments" v-model="form.installments" :options="installmentPlans.map(plan => ({value:String(plan.count),label: plan.count === 1 ? 'Tek çekim' : plan.count + ' taksit'}))" /></FormField>
        </template>
        <p v-else-if="form.method === 'transfer'">Havale kaydı simüle edilir. Bir banka hesabına para göndermeyin.</p>
        <p v-else>Kapıda ödeme seçimi örnek siparişe işlenir.</p>
        <BaseCheckbox v-model="form.accepted">Mesafeli Satış Sözleşmesini okudum ve kabul ediyorum. Ön bilgilendirmeyi okudum.</BaseCheckbox>
        <BaseButton variant="secondary" @click="disclosure = true">Ön Bilgilendirme Formu</BaseButton>
        <BaseLink to="/mesafeli-satis-sozlesmesi">Sözleşmeyi aç</BaseLink>
        <p v-if="errors.accepted" role="alert" class="field-error">{{ errors.accepted }}</p>
        <p v-if="saveError" role="alert" class="field-error">{{ saveError }}</p>
        <div class="row"><BaseButton to="/siparis/kargo" variant="secondary">Kargoya Dön</BaseButton><BaseButton type="submit" :loading="working">Siparişi Onayla</BaseButton></div>
      </form>
      <BasketSummary :shipping="shippingPrice" :payment-fee="paymentFee" :fee-label="feeLabel" />
    </div>
    <ShopDialog v-if="disclosure" title="Ön Bilgilendirme Formu" @close="disclosure = false">
      <p>Örnek teslimat · {{ draft.shipping.value?.name }} · {{ draft.address.value?.district }} / {{ draft.address.value?.city }}</p>
      <p v-if="draft.billingAddress.value">Örnek fatura · {{ draft.billingAddress.value.title }} · {{ draft.billingAddress.value.district }} / {{ draft.billingAddress.value.city }}</p>
      <BasketSummary :shipping="shippingPrice" :payment-fee="paymentFee" :fee-label="feeLabel" />
      <p>Bu işlem örnek sipariş kaydı oluşturur.</p>
    </ShopDialog>
  </div>
</template>
