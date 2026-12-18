<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
defineProps<{ campaign: Campaign | null | undefined; pending: boolean; failed: boolean }>()
const emit = defineEmits<{ retry: [] }>()
</script>
<template>
  <div class="container container--narrow flow page-shell">
    <BreadcrumbTrail :items="[{label:campaign?.title || 'Koleksiyon'}]" /><h1>{{ campaign?.title || 'Koleksiyon' }}</h1>
    <StatePanel v-if="pending" title="Koleksiyon yükleniyor" loading />
    <StatePanel v-else-if="failed" title="Koleksiyon yüklenemedi" error><BaseButton @click="emit('retry')">Tekrar Dene</BaseButton></StatePanel>
    <CatalogGrid v-else-if="campaign?.products.length" :products="campaign.products" /><StatePanel v-else title="Bu koleksiyonda ürün yok" />
  </div>
</template>
