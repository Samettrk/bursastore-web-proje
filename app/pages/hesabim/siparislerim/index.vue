<script setup lang="ts">
import { ref } from 'vue'
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Siparişlerim', 'BursaStore eğitim hesabı.')
const orders = useOrdersStore()
const selected = ref('Tamamlanan Siparişler')
const groups = ['Tamamlanan Siparişler','Ödeme Talep Edilen Siparişler','Ödemesiz Siparişler']
</script>
<template>
  <AccountFrame title="Siparişlerim">
    <div class="row" role="group" aria-label="Sipariş grubu">
      <BaseButton v-for="group in groups" :key="group" :variant="selected === group ? 'primary' : 'secondary'" :aria-pressed="selected === group" @click="selected = group">{{ group }}</BaseButton>
    </div>
    <template v-if="selected === 'Tamamlanan Siparişler'">
      <OrderListItem v-for="order in orders.orders" :key="order.id" :order="order" />
      <StatePanel v-if="!orders.orders.length" title="Siparişiniz yok"><BaseButton to="/">Alışverişe Başla</BaseButton></StatePanel>
    </template>
    <StatePanel v-else title="Bu grupta siparişiniz yok" />
  </AccountFrame>
</template>
