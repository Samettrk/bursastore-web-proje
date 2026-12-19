<script setup lang="ts">
import { computed, ref, watch } from 'vue'
const route = useRoute()
const term = ref(String(route.query.q ?? ''))
watch(() => route.query.q, value => { term.value = String(value ?? '') })
const title = computed(() => route.query.q ? 'Arama: ' + route.query.q : 'Ürün Ara')
usePageMeta(title, 'Forma, tekstil ve taraftar ürünlerinde arama yapın.')
const { data, pending, error, refresh, query, change } = await useProductList({}, '/api/search')
</script>
<template>
  <div class="container page-shell flow">
    <BreadcrumbTrail :items="[{label:'Arama'}]" /><h1>{{ title }}</h1>
    <SearchBox v-model="term" @search="change({ q:$event || undefined })" />
    <CatalogListing :data="data" :pending="pending" :error="Boolean(error)" :query="query" @change="change" @retry="refresh()" />
  </div>
</template>
