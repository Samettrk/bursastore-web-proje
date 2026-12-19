<script setup lang="ts">
import { computed } from 'vue'
import type { Category } from '~/types/catalog'
const route = useRoute()
const catalog = useCatalogStore()
definePageMeta({ key: route => route.path })
const parts = computed(() => {
  const slug = route.params.slug
  return Array.isArray(slug) ? slug : slug ? [slug] : []
})
if (!parts.value[0] || parts.value.length > 2) {
  throw createError({ statusCode:404, message:'Kategori bulunamadı', fatal:true })
}
const endpoint = computed(() => '/api/categories/' + encodeURIComponent(parts.value[0] ?? ''))
const { data:root, pending:categoryPending, error:categoryError, refresh:refreshCategory } = await useFetch<Category>(endpoint)
const child = computed(() => root.value?.children?.find(item => item.slug === parts.value[1]))
if (categoryError.value?.statusCode === 404 || (root.value && parts.value.length === 2 && !child.value)) {
  throw createError({ statusCode:404, message:'Kategori bulunamadı', fatal:true })
}
const key = computed(() => parts.value.join('/'))
const title = computed(() => child.value?.name ?? root.value?.title ?? 'Kategori')
const description = computed(() => root.value?.description ?? 'BursaStore demo kataloğu.')
const cover = computed(() => root.value?.image || '/images/placeholder.svg')
usePageMeta(title, description, cover)
const { data, pending, error, refresh, query, change } = await useProductList(() => ({ category:key.value }))
async function retryCategory() {
  await refreshCategory()
  if (categoryError.value?.statusCode === 404 || (root.value && parts.value.length === 2 && !child.value)) {
    showError({ statusCode:404, message:'Kategori bulunamadı' })
    return
  }
  if (root.value) await Promise.allSettled([catalog.load(), refresh()])
}
</script>
<template>
  <div class="container page-shell">
    <BreadcrumbTrail :items="child ? [{ label:root?.title || 'Kategori', to:'/kategori/' + root?.slug }, {label:title}] : [{label:title}]" />
    <StatePanel v-if="categoryPending" title="Kategori yükleniyor" loading />
    <StatePanel v-else-if="categoryError || !root" title="Kategori yüklenemedi" error><BaseButton @click="retryCategory">Tekrar Dene</BaseButton></StatePanel>
    <template v-else>
      <CatalogCover :title="title" :description="description" :image="root.image" />
      <nav v-if="root.children?.length" class="row child-links" aria-label="Alt kategoriler">
        <NuxtLink v-for="item in root.children" :key="item.slug" :to="'/kategori/' + root.slug + '/' + item.slug">{{ item.name }}</NuxtLink>
      </nav>
      <CatalogListing :data="data" :pending="pending" :error="Boolean(error)" :query="query" @change="change" @retry="refresh()" />
    </template>
  </div>
</template>
<style scoped>
.child-links { padding:14px 0 0; }.child-links a { padding:6px 12px; border:1px solid var(--color-border-strong); border-radius:28px; background:white; font-size:12px; font-weight:750; }.child-links a.router-link-active { background:#e9f4e9; color:#13723d; }
</style>
