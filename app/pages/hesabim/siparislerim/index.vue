<script setup lang="ts">
definePageMeta({layout:'account',middleware:'auth'})
const orders = useOrdersStore()
</script>
<template><AccountFrame title="Siparişlerim"><OrderListItem v-for="order in orders.orders" :key="order.id" :order="order" /><StatePanel v-if="!orders.orders.length" title="Siparişiniz yok"><BaseButton to="/">Alışverişe Başla</BaseButton></StatePanel></AccountFrame></template>
