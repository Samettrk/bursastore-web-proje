<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Address } from '~/types/customer'
definePageMeta({layout:'checkout',middleware:['auth','cart-not-empty']})
usePageMeta('Teslimat Adresi','Örnek sipariş için teslimat adresini seçin.')
const auth = useAuthStore(), draft = useCheckoutDraft(), ui = useUiStore()
const selected = ref(''), message = ref(''), editor = ref(false), error = ref('')
onMounted(() => { draft.restore(); selected.value = draft.address.value?.id ?? auth.addresses.find(item => item.isDefault)?.id ?? ''; message.value = draft.note.value })
function save(address: Address) {
  auth.saveAddress({ ...address, id:address.id || crypto.randomUUID() })
  selected.value = auth.addresses.at(-1)?.id ?? ''
  editor.value = false
  ui.notify('Teslimat adresi kaydedildi.')
}
function next() {
  const address = auth.addresses.find(item => item.id === selected.value)
  if (!address) { error.value = 'Teslimat adresi seçin.'; return }
  draft.setAddress(address,message.value)
  return navigateTo('/siparis/kargo')
}
</script>
<template>
  <div class="flow">
    <CheckoutSteps :step="1" /><h1>Teslimat Adresi</h1>
    <div class="split">
      <section class="flow">
        <AddressCard v-for="address in auth.addresses" :key="address.id" :address="address"><BaseRadio v-model="selected" name="shipping-address" :value="address.id">Bu adresi seç</BaseRadio></AddressCard>
        <StatePanel v-if="!auth.addresses.length" title="Kayıtlı adresiniz yok" />
        <FormField id="checkout-note" label="Sipariş Notu (isteğe bağlı)"><BaseTextarea id="checkout-note" v-model="message" :maxlength="200" /></FormField>
        <div class="row"><BaseButton variant="secondary" @click="editor = true"><template #leading><BaseIcon name="plus" :size="20" /></template>Yeni Adres Ekle</BaseButton><BaseButton @click="next"><template #trailing><BaseIcon name="arrow-right" :size="20" /></template>Kargoya Geç</BaseButton></div>
        <p v-if="error" role="alert" class="field-error">{{ error }}</p>
      </section>
      <BasketSummary />
    </div>
  </div>
  <ShopDialog v-if="editor" title="Teslimat Adresi Ekle" @close="editor = false"><AddressEditor prefix="delivery" @save="save" /></ShopDialog>
</template>
