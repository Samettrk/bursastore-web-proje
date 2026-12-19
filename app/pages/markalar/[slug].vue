<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '~/types/catalog'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const endpoint = computed(() => '/api/brands/' + encodeURIComponent(slug.value))
const { data:brand,pending:brandPending,error:brandError,refresh:refreshBrand } = await useFetch<Brand>(endpoint)
if (brandError.value?.statusCode === 404) throw createError({statusCode:404,message:'Marka bulunamadı',fatal:true})
const { data, pending, error, refresh, query, change } = await useProductList(() => ({ brand:slug.value }))
usePageMeta(() => brand.value?.name ?? 'Marka', () => brand.value?.description ?? 'Örnek marka kataloğu.', () => brand.value?.image ?? '/images/brand/emblem.svg')
</script>
<template>
  <div class="container page-shell flow">
    <BreadcrumbTrail :items="[{label:'Markalar',to:'/markalar'},{label:brand?.name || 'Marka'}]" />
    <StatePanel v-if="brandPending" title="Marka yükleniyor" loading />
    <StatePanel v-else-if="brandError" title="Marka yüklenemedi" error><BaseButton @click="refreshBrand()">Tekrar Dene</BaseButton></StatePanel>
    <template v-else-if="brand">
      <CatalogCover :title="brand.name" :description="brand.description" :image="brand.image" />
      <CatalogListing :data="data" :pending="pending" :error="Boolean(error)" :query="query" @change="change" @retry="refresh()" />
    </template>
  </div>
</template>
