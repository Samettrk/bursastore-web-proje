<script setup lang="ts">
usePageMeta('Katalog Arşivi','Geçmiş sezon ve örnek katalog kayıtları.')
const { data, pending, error, refresh, query, change } = await useProductList({archive:'1'})
</script>
<template>
  <div class="container page-shell flow">
    <BreadcrumbTrail :items="[{label:'Katalog Arşivi'}]" /><h1>Katalog Arşivi</h1>
    <CatalogListing :data="data" :pending="pending" :error="Boolean(error)" :query="query" @change="change" @retry="refresh()" />
  </div>
</template>
