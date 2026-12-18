<script setup lang="ts">
import type { Banner, Campaign } from '~/types/catalog'
usePageMeta('Ana Sayfa', 'Yeşil beyaz forma, giyim ve taraftar aksesuarları. BursaStore eğitim mağazası.')
const requestFetch = useRequestFetch()
const { data, status, error, refresh } = await useAsyncData('shop-home', async () => {
  const [slides, sections] = await Promise.all([requestFetch<Banner[]>('/api/banners'), requestFetch<Campaign[]>('/api/home')])
  return { slides, sections }
})
</script>
<template>
  <div class="home">
    <h1 class="sr-only">BursaStore Demo</h1>
    <div class="container">
      <StatePanel v-if="status === 'pending'" title="Vitrin yükleniyor" loading><BaseSkeleton width="100%" height="110px" /></StatePanel>
      <StatePanel v-else-if="error" title="Vitrin yüklenemedi" error><BaseButton @click="refresh()">Tekrar Dene</BaseButton></StatePanel>
      <HeroCampaign v-else-if="data?.slides.length" :slides="data.slides" />
      <StatePanel v-else-if="!data?.sections.some(section => section.products.length)" title="Şu anda vitrinde ürün yok" />
    </div>
    <nav class="container container--narrow home-links" aria-label="Vitrin kısayolları"><BaseLink to="/en-cok-satanlar">En Çok Satanlar</BaseLink><BaseLink to="/kategori/ev-tekstili/koltuk">VIP Koltuklar</BaseLink></nav>
    <section v-for="section in data?.sections.filter(section => section.products.length) ?? []" :id="section.id" :key="section.id" class="container collection" :class="{ 'container--narrow':!section.wide }">
      <div class="between"><h2>{{ section.title }}</h2><NuxtLink :to="section.to">Tümünü Gör <BaseIcon name="chevron-right" :size="14" /></NuxtLink></div>
      <CatalogGrid :products="section.products" carousel :per-view="section.perView" />
    </section>
  </div>
</template>
<style scoped>
.home-links { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }.home-links a { border-radius:30px; background:#eef4ec; color:#164b31; padding:7px 13px; font-weight:750; font-size:12px; }
.collection { margin-block:24px 42px; scroll-margin-top:14px; }
.collection .between { margin-bottom:18px; padding-right:80px; }
.collection h2 { font-size:clamp(18px,2vw,25px); }
.collection a { display:inline-flex; align-items:center; color:#13723d; font-weight:700; }
@media(max-width:640px) { .collection .between { padding-right:0; margin-bottom:11px; } .collection { margin-block:20px 30px; } }
</style>
