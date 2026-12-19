<script setup lang="ts">
import { ref } from 'vue'
import type { PageResult, ProductCard, ProductQuery } from '~/types/catalog'
import type { CatalogChange } from '~/composables/useProductList'
defineProps<{ data?: PageResult<ProductCard> | null; pending?: boolean; error?: boolean; query: ProductQuery }>()
const emit = defineEmits<{ change: [filter: CatalogChange]; retry: [] }>()
const showing = ref(false), dense = ref(false)
const sorts = [{value:'default',label:'Önerilen'},{value:'price-asc',label:'Fiyat artan'},{value:'price-desc',label:'Fiyat azalan'},{value:'newest',label:'En yeniler'},{value:'bestsellers',label:'Çok satanlar'},{value:'rating',label:'En yüksek puan'},{value:'name-asc',label:'Ürün adı A–Z'},{value:'name-desc',label:'Ürün adı Z–A'},{value:'stock',label:'Önce stoktakiler'}]
</script>
<template>
  <div class="listing">
    <aside class="desktop-filters sheet"><FilterForm :filter="query" :sizes="data?.sizes ?? []" @apply="emit('change',$event)" /></aside>
    <div class="listing-results">
      <div class="between listing-tools">
        <p aria-live="polite">{{ data?.total ?? 0 }} ürün</p>
        <div class="row">
          <BaseButton class="mobile-filter" variant="secondary" @click="showing = true"><template #leading><BaseIcon name="filter" :size="20" /></template>Filtrele</BaseButton>
          <BaseSelect aria-label="Sırala" :model-value="query.sort || 'default'" :options="sorts" @update:model-value="emit('change', { sort: $event === 'default' ? undefined : $event })" />
          <button class="circle-button" type="button" aria-label="Izgara düzenini değiştir" :aria-pressed="dense" @click="dense = !dense"><BaseIcon :name="dense ? 'grid-3' : 'grid-4'" :size="17" /></button>
        </div>
      </div>
      <StatePanel v-if="pending" title="Ürünler yükleniyor" loading />
      <StatePanel v-else-if="error" title="Ürünler yüklenemedi" error><BaseButton @click="emit('retry')">Tekrar Dene</BaseButton></StatePanel>
      <StatePanel v-else-if="!data?.items.length" title="Ürün bulunamadı" message="Filtreleri değiştirip tekrar deneyin." />
      <template v-else>
        <CatalogGrid :products="data.items" :dense="dense" />
        <PageLinks :page="data.page" :pages="Math.ceil(data.total / data.limit)" @page="emit('change', {page: String($event)})" />
      </template>
    </div>
  </div>
  <ShopDialog v-if="showing" title="Ürün filtreleri" drawer @close="showing = false"><FilterForm :filter="query" :sizes="data?.sizes ?? []" @apply="showing = false; emit('change', $event)" /></ShopDialog>
</template>
<style scoped>
.listing { display:grid; grid-template-columns:minmax(185px,230px) minmax(0,1fr); gap:24px; align-items:start; margin-top:14px; }
.listing-results { min-width:0; }.listing-tools { margin-bottom:13px; }.listing-tools > .row { flex-wrap:nowrap; min-width:0; }.listing-tools :deep(.select) { width:auto; min-width:0; flex:1 1 170px; }.mobile-filter { display:none; }
@media(max-width:850px) { .listing { grid-template-columns:1fr; } .desktop-filters { display:none; } .mobile-filter { display:inline-flex; } }
</style>
