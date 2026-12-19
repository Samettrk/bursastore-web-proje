<script setup lang="ts">
import { computed, watch } from 'vue'
import type { ProductCard, PageResult } from '~/types/catalog'
const favorites = useFavoritesStore(), auth = useAuthStore()
definePageMeta({middleware:'auth'})
usePageMeta('Favorilerim','Favori taraftar ürünlerinizi inceleyin.')
const ids = computed(() => favorites.ids.join(','))
const { data, pending, error, execute } = useFetch<PageResult<ProductCard>>('/api/products', {
  query:{ ids,limit:500 }, server:false, immediate:false, watch:false
})
watch([ids, () => auth.ready], ([value, ready]) => { if (value && ready) void execute() }, {immediate:true})
</script>
<template>
  <div class="container container--narrow page-shell flow">
    <BreadcrumbTrail :items="[{label:'Favorilerim'}]" /><h1>Favorilerim</h1>
    <StatePanel v-if="!auth.ready || (ids && pending)" title="Favoriler yükleniyor" loading />
    <StatePanel v-else-if="!ids" title="Favori ürününüz yok"><BaseButton to="/">Alışverişe Başla</BaseButton></StatePanel>
    <StatePanel v-else-if="error" title="Favoriler yüklenemedi" error><BaseButton @click="execute()">Tekrar Dene</BaseButton></StatePanel>
    <CatalogGrid v-else-if="data?.items.length" :products="data.items" />
    <StatePanel v-else title="Favori ürünü bulunamadı" />
  </div>
</template>
