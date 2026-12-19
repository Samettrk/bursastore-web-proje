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
    <div v-else class="brand-grid">
      <NuxtLink v-for="brand in data" :key="brand.slug" :to="'/markalar/' + brand.slug" class="sheet brand-card">
        <BaseImage :src="brand.image" alt="" ratio="16 / 9" fit="cover" />
        <div class="brand-copy"><h2>{{ brand.name }}</h2><p>{{ brand.description }}</p></div>
      </NuxtLink>
    </div>
  </div>
</template>
<style scoped>
.brand-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
.brand-card { overflow:hidden; padding:0; }
.brand-card:hover, .brand-card:focus-visible { border-color:#168746; }
.brand-copy { padding:18px; }
.brand-copy h2 { margin-bottom:4px; }
@media(max-width:920px) { .brand-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }
@media(max-width:620px) {
  .brand-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .brand-copy { padding:12px; }
  .brand-copy h2 { font-size:clamp(15px,4.6vw,20px); }
}
</style>
