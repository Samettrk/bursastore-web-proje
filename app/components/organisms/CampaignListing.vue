<script setup lang="ts">
import { computed } from 'vue'
import type { Campaign } from '~/types/catalog'
const props = defineProps<{ slug: string }>()
const endpoint = computed(() => '/api/campaigns/' + encodeURIComponent(props.slug))
const { data, pending, error, refresh } = await useFetch<Campaign>(endpoint)
if (error.value?.statusCode === 404) throw createError({statusCode:404,statusMessage:'Koleksiyon bulunamadı',fatal:true})
usePageMeta(() => data.value?.title ?? 'Koleksiyon', 'BursaStore demo vitrininden seçili taraftar ürünleri.')
</script>
<template>
  <div class="container container--narrow flow page-shell">
    <BreadcrumbTrail :items="[{label:data?.title || 'Koleksiyon'}]" /><h1>{{ data?.title || 'Koleksiyon' }}</h1>
    <StatePanel v-if="pending" title="Koleksiyon yükleniyor" loading />
    <StatePanel v-else-if="error" title="Koleksiyon yüklenemedi" error><BaseButton @click="refresh()">Tekrar Dene</BaseButton></StatePanel>
    <CatalogGrid v-else-if="data?.products.length" :products="data.products" /><StatePanel v-else title="Bu koleksiyonda ürün yok" />
  </div>
</template>
