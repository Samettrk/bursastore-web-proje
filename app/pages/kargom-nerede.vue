<script setup lang="ts">
import { ref } from 'vue'
import type { Order } from '~/types/customer'
usePageMeta('Kargom Nerede?','Örnek sipariş numaranızla kargo durumunu sorgulayın.')
const auth = useAuthStore(), orders = useOrdersStore()
const id = ref(''), email = ref(''), result = ref<Order>(), status = ref('')
async function track() {
  await auth.init()
  result.value = auth.profile?.email.toLowerCase() === email.value.trim().toLowerCase() ? orders.get(id.value.trim().toUpperCase()) : undefined
  status.value = result.value ? 'Sipariş bulundu.' : 'Bu oturum için sipariş bulunamadı.'
}
</script>
<template>
  <div class="container container--narrow page-shell flow">
    <BreadcrumbTrail :items="[{label:'Kargom Nerede?'}]" /><h1>Kargom Nerede?</h1>
    <form class="sheet form-stack" @submit.prevent="track">
      <FormField id="tracking-id" label="Sipariş Numarası"><BaseInput id="tracking-id" v-model="id" required /></FormField>
      <FormField id="tracking-email" label="E-posta"><BaseInput id="tracking-email" v-model="email" required type="email" /></FormField>
      <BaseButton type="submit">Siparişi Sorgula</BaseButton><p v-if="status" role="status">{{ status }}</p>
      <div v-if="result" class="row"><BaseBadge>{{ result.status }}</BaseBadge><strong>{{ result.shipping.name }}</strong><BaseLink :to="'/hesabim/siparislerim/' + result.id">Sipariş detayı</BaseLink></div>
    </form>
  </div>
</template>
