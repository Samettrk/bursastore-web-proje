<script setup lang="ts">
import { computed } from 'vue'
import type { Category } from '~/types/catalog'
const route = useRoute()
const catalog = useCatalogStore()
const parts = computed(() => Array.isArray(route.params.slug) ? route.params.slug : [String(route.params.slug)])
const root = computed<Category | undefined>(() => catalog.categories.find(category => category.slug === parts.value[0]))
const child = computed(() => root.value?.children?.find(item => item.slug === parts.value[1]))
const key = computed(() => parts.value.join('/'))
const title = computed(() => child.value?.name ?? root.value?.title ?? 'Kategori')
const description = computed(() => root.value?.description ?? 'BursaStore demo kataloğu.')
const cover = computed(() => root.value?.image || '/images/placeholder.svg')
usePageMeta(title, description, cover)
const { data, pending, error, refresh, query, change } = await useProductList(() => ({ category:key.value }))
if (!root.value || parts.value.length > 2 || (parts.value.length === 2 && !child.value)) throw createError({statusCode:404,message:'Kategori bulunamadı',fatal:true})
</script>
<template>
  <div class="container page-shell">
    <BreadcrumbTrail :items="child ? [{ label:root?.title || 'Kategori', to:'/kategori/' + root?.slug }, {label:title}] : [{label:title}]" />
    <CatalogCover :title="title" :description="description" :image="root?.image" />
    <nav v-if="root?.children?.length" class="row child-links" aria-label="Alt kategoriler">
      <NuxtLink v-for="item in root.children" :key="item.slug" :to="'/kategori/' + root.slug + '/' + item.slug">{{ item.name }}</NuxtLink>
    </nav>
    <CatalogListing :data="data" :pending="pending" :error="Boolean(error)" :query="query" @change="change" @retry="refresh()" />
  </div>
</template>
<style scoped>
.child-links { padding:14px 0 0; }.child-links a { padding:6px 12px; border:1px solid var(--color-border-strong); border-radius:28px; background:white; font-size:12px; font-weight:750; }.child-links a.router-link-active { background:#e9f4e9; color:#13723d; }
</style>
