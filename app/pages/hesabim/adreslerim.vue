<script setup lang="ts">
import { ref } from 'vue'
import type { Address } from '~/types/customer'
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Adreslerim', 'BursaStore eğitim hesabı.')
const auth = useAuthStore(), ui = useUiStore()
const edit = ref<Address>(), show = ref(false), deleting = ref<Address>()
const saving = ref(false), error = ref('')
function open(address?: Address) { error.value = ''; edit.value = address; show.value = true }
function confirmDelete(address: Address) { error.value = ''; deleting.value = address }
async function save(address: Address) {
  if (saving.value) return
  error.value = ''
  saving.value = true
  const id = await auth.saveAddress(address)
  saving.value = false
  if (!id) { error.value = 'Adres kaydedilemedi. Tekrar deneyin.'; return }
  show.value = false
  ui.notify('Adres kaydedildi.')
}
async function remove() {
  if (!deleting.value || saving.value) return
  error.value = ''
  saving.value = true
  const removed = await auth.removeAddress(deleting.value.id)
  saving.value = false
  if (!removed) { error.value = 'Adres silinemedi. Tekrar deneyin.'; return }
  deleting.value = undefined
}
</script>
<template>
  <AccountFrame title="Adreslerim">
    <div class="row"><BaseButton @click="open()"><template #leading><BaseIcon name="plus" :size="20" /></template>Yeni Adres Ekle</BaseButton></div>
    <StatePanel v-if="!auth.addresses.length" title="Kayıtlı adresiniz yok" />
    <AddressCard v-for="address in auth.addresses" :key="address.id" :address="address">
      <div class="row"><BaseButton variant="secondary" :disabled="saving" @click="open(address)">Düzenle</BaseButton><BaseButton v-if="!address.isDefault" variant="secondary" :disabled="saving" @click="save({...address,isDefault:true})">Varsayılan Yap</BaseButton><BaseButton variant="danger" :disabled="saving" @click="confirmDelete(address)">Sil</BaseButton></div>
    </AddressCard>
    <p v-if="error && !show && !deleting" role="alert" class="field-error">{{ error }}</p>
    <ShopDialog v-if="show" :title="edit ? 'Adresi Düzenle' : 'Adres Ekle'" @close="!saving && (show = false)">
      <AddressEditor prefix="account-address" :value="edit" :saving="saving" @save="save" />
      <p v-if="error" role="alert" class="field-error">{{ error }}</p>
    </ShopDialog>
    <ShopDialog v-if="deleting" title="Adresi Sil" @close="!saving && (deleting = undefined)">
      <p>{{ deleting.title }} adresi silinsin mi?</p><BaseButton variant="danger" :loading="saving" @click="remove">Adresi Sil</BaseButton>
      <p v-if="error" role="alert" class="field-error">{{ error }}</p>
    </ShopDialog>
  </AccountFrame>
</template>
