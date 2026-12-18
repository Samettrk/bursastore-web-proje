<script setup lang="ts">
import type { Brand } from '~/types/catalog'
usePageMeta('Markalar', 'Sekiz örnek markanın taraftar ürünlerini keşfedin.')
const { data, pending, error, refresh } = await useFetch<Brand[]>('/api/brands')
</script>
<template>
  <div class="container container--narrow page-shell flow">
    <BreadcrumbTrail :items="[{label:'Markalar'}]" /><h1>Markalar</h1>
    <StatePanel v-if="pending" title="Markalar yükleniyor" loading />
    <StatePanel v-else-if="error" title="Markalar yüklenemedi" error><BaseButton @click="refresh()">Tekrar Dene</BaseButton></StatePanel>
    <StatePanel v-else-if="!data?.length" title="Marka bulunamadı" />
    <div v-else class="brand-grid"><NuxtLink v-for="brand in data" :key="brand.slug" :to="'/markalar/' + brand.slug" class="sheet flow"><BaseIcon name="tag" /><h2>{{ brand.name }}</h2><p>{{ brand.description }}</p></NuxtLink></div>
  </div>
</template>
<style scoped>.brand-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr)); gap:12px; }.brand-grid a:hover { border-color:#168746; }</style>
