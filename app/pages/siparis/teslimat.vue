<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Address } from '~/types/customer'
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
usePageMeta('Teslimat Adresi','Örnek sipariş için teslimat adresini seçin.')
const auth = useAuthStore(), draft = useCheckoutDraft(), ui = useUiStore()
const selected = ref(''), billing = ref(''), separateBilling = ref(false), message = ref(''), error = ref('')
const editor = ref<'delivery' | 'billing' | null>(null)
const saving = ref(false), addressError = ref('')
const billingOptions = computed(() => auth.addresses.filter(item => item.id !== selected.value).map(item => ({ value:item.id, label:`${item.title} · ${item.district} / ${item.city}` })))
onMounted(() => {
  draft.restore()
  selected.value = draft.address.value?.id ?? auth.addresses.find(item => item.isDefault)?.id ?? ''
  billing.value = draft.billingAddress.value?.id ?? ''
  separateBilling.value = Boolean(draft.billingAddressId.value)
  message.value = draft.note.value
})
function open(target: 'delivery' | 'billing') { addressError.value = ''; editor.value = target }
function chooseDelivery(id: string) {
  selected.value = id
  if (billing.value === id) billing.value = ''
}
async function save(address: Address) {
  if (saving.value) return
  addressError.value = ''
  saving.value = true
  const id = await auth.saveAddress(address)
  saving.value = false
  if (!id) { addressError.value = 'Adres kaydedilemedi. Tekrar deneyin.'; return }
  if (editor.value === 'billing') billing.value = id
  else chooseDelivery(id)
  error.value = ''
  ui.notify(editor.value === 'billing' ? 'Fatura adresi kaydedildi.' : 'Teslimat adresi kaydedildi.')
  editor.value = null
}
function next() {
  const address = auth.addresses.find(item => item.id === selected.value)
  if (!address) { error.value = 'Teslimat adresi seçin.'; return }
  if (separateBilling.value && !billingOptions.value.some(option => option.value === billing.value)) { error.value = 'Fatura adresi seçin.'; return }
  draft.setAddress(address,message.value,separateBilling.value ? billing.value : '')
  return navigateTo('/siparis/kargo')
}
</script>
<template>
  <div class="flow">
    <CheckoutSteps :step="1" /><h1>Teslimat Adresi</h1>
    <div class="split">
      <section class="flow">
        <AddressCard v-for="address in auth.addresses" :key="address.id" :address="address"><BaseRadio :model-value="selected" name="shipping-address" :value="address.id" @update:model-value="chooseDelivery(address.id)">Bu adresi seç</BaseRadio></AddressCard>
        <StatePanel v-if="!auth.addresses.length" title="Kayıtlı adresiniz yok" />
        <BaseCheckbox v-model="separateBilling">Fatura adresim farklı olsun</BaseCheckbox>
        <div v-if="separateBilling" class="sheet flow">
          <FormField id="billing-address" label="Fatura adresi"><BaseSelect id="billing-address" v-model="billing" :options="billingOptions" placeholder="Fatura adresi seçin" /></FormField>
          <BaseButton variant="secondary" @click="open('billing')">Yeni Fatura Adresi Ekle</BaseButton>
        </div>
        <FormField id="checkout-note" label="Sipariş Notu (isteğe bağlı)"><BaseTextarea id="checkout-note" v-model="message" :maxlength="200" /></FormField>
        <div class="row"><BaseButton variant="secondary" @click="open('delivery')"><template #leading><BaseIcon name="plus" :size="20" /></template>Yeni Adres Ekle</BaseButton><BaseButton @click="next"><template #trailing><BaseIcon name="arrow-right" :size="20" /></template>Kargoya Geç</BaseButton></div>
        <p v-if="error" role="alert" class="field-error">{{ error }}</p>
      </section>
      <BasketSummary />
    </div>
  </div>
  <ShopDialog v-if="editor" :title="editor === 'delivery' ? 'Teslimat Adresi Ekle' : 'Fatura Adresi Ekle'" @close="!saving && (editor = null)">
    <AddressEditor :prefix="editor" :saving="saving" @save="save" />
    <p v-if="addressError" role="alert" class="field-error">{{ addressError }}</p>
  </ShopDialog>
</template>
