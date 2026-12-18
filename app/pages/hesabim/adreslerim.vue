<script setup lang="ts">
import { ref } from 'vue'
import type { Address } from '~/types/customer'
definePageMeta({layout:'account',middleware:'auth'})
const auth = useAuthStore(), ui = useUiStore()
const edit = ref<Address>(), show = ref(false), deleting = ref<Address>()
function open(address?: Address) { edit.value = address; show.value = true }
function save(address: Address) { auth.saveAddress(address); show.value = false; ui.notify('Adres kaydedildi.') }
function remove() { if (deleting.value) { auth.removeAddress(deleting.value.id); deleting.value = undefined } }
</script>
<template>
  <AccountFrame title="Adreslerim">
    <div class="row"><BaseButton @click="open()"><template #leading><BaseIcon name="plus" :size="20" /></template>Yeni Adres Ekle</BaseButton></div>
    <StatePanel v-if="!auth.addresses.length" title="Kayıtlı adresiniz yok" />
    <AddressCard v-for="address in auth.addresses" :key="address.id" :address="address">
      <div class="row"><BaseButton variant="secondary" @click="open(address)">Düzenle</BaseButton><BaseButton v-if="!address.isDefault" variant="secondary" @click="save({...address,isDefault:true})">Varsayılan Yap</BaseButton><BaseButton variant="danger" @click="deleting = address">Sil</BaseButton></div>
    </AddressCard>
    <ShopDialog v-if="show" :title="edit ? 'Adresi Düzenle' : 'Adres Ekle'" @close="show = false"><AddressEditor prefix="account-address" :value="edit" @save="save" /></ShopDialog>
    <ShopDialog v-if="deleting" title="Adresi Sil" @close="deleting = undefined"><p>{{ deleting.title }} adresi silinsin mi?</p><BaseButton variant="danger" @click="remove">Adresi Sil</BaseButton></ShopDialog>
  </AccountFrame>
</template>
