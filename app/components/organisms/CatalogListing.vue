<script setup lang="ts">
import { ref } from 'vue'
import type { PageResult, ProductCard, ProductQuery } from '~/types/catalog'
import type { CatalogChange } from '~/composables/useProductList'
const props = defineProps<{ data?: PageResult<ProductCard> | null; pending?: boolean; error?: boolean; query: ProductQuery }>()
const emit = defineEmits<{ change: [filter: CatalogChange]; retry: [] }>()
const showing = ref(false), dense = ref(false)
const activeFilters = computed(() => {
  const { size, color, feature, tag, season, available, min, max } = props.query
  return [size, color, feature, season, available, min, max].filter(Boolean).length + (tag?.split(',').filter(Boolean).length ?? 0)
})
const sorts = [{value:'default',label:'Önerilen'},{value:'price-asc',label:'Fiyat artan'},{value:'price-desc',label:'Fiyat azalan'},{value:'newest',label:'En yeniler'},{value:'bestsellers',label:'Çok satanlar'},{value:'rating',label:'En yüksek puan'},{value:'name-asc',label:'Ürün adı A–Z'},{value:'name-desc',label:'Ürün adı Z–A'},{value:'stock',label:'Önce stoktakiler'}]
</script>
<template>
  <div class="listing">
    <div class="listing-results">
      <div class="listing-tools sheet">
        <div class="row filter-actions">
          <BaseButton variant="secondary" aria-haspopup="dialog" :aria-expanded="showing" @click="showing = true">
            <template #leading><BaseIcon name="filter" :size="20" /></template>Filtrele<span v-if="activeFilters"> ({{ activeFilters }})</span>
          </BaseButton>
          <p aria-live="polite">{{ data?.total ?? 0 }} ürün</p>
        </div>
        <div class="row result-actions">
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
  <ShopDialog v-if="showing" title="Ürün filtreleri" drawer @close="showing = false"><FilterForm :filter="query" :facets="data?.facets" @apply="showing = false; emit('change', $event)" /></ShopDialog>
</template>
<style scoped>
.listing { margin-top:14px; }
.listing-tools { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px 20px; margin-bottom:13px; padding:10px; }
.listing-tools > .row { flex-wrap:nowrap; min-width:0; }
.listing-tools :deep(.select) { width:auto; min-width:0; flex:1 1 160px; }
@media(max-width:500px) {
  .filter-actions { justify-content:space-between; width:100%; }
  .result-actions { width:100%; }
}
</style>
