<script setup lang="ts">
import { computed } from 'vue'
definePageMeta({layout:'checkout',middleware:'auth'})
usePageMeta('Sipariş Onayı','Örnek siparişinizin onay sayfası.')
const route = useRoute(), store = useOrdersStore()
const order = computed(() => store.get(String(route.params.id)))
</script>
<template>
  <div class="flow">
    <CheckoutSteps :step="4" />
    <StatePanel v-if="order" title="Siparişiniz Alındı" :message="'Sipariş numarası ' + order.id">
      <p>Ödenecek tutar {{ money(order.total) }} · {{ order.shipping.name }}</p>
      <div class="row"><BaseButton :to="'/hesabim/siparislerim/' + order.id">Sipariş Detayı</BaseButton><BaseButton to="/" variant="secondary">Alışverişe Devam Et</BaseButton></div>
    </StatePanel>
    <StatePanel v-else title="Sipariş bulunamadı"><BaseButton to="/hesabim/siparislerim">Siparişlerim</BaseButton></StatePanel>
  </div>
</template>
