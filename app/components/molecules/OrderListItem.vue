<script setup lang="ts">
import type { Order } from '~/types/customer'
defineProps<{ order: Order }>()
</script>
<template><article class="sheet flow"><div class="between"><h2>{{ order.id }}</h2><BaseBadge>{{ order.status }}</BaseBadge></div><p>{{ dateLabel(order.createdAt) }} · {{ order.lines.length }} kalem</p><div class="between"><BasePrice :value="order.total" /><BaseButton :to="'/hesabim/siparislerim/' + order.id" variant="secondary">Sipariş Detayı</BaseButton></div></article></template>
