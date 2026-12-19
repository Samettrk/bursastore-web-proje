<script setup lang="ts">
import { ref } from 'vue'
import type { ProductCard } from '~/types/catalog'
const props = withDefaults(defineProps<{ products: ProductCard[]; carousel?: boolean; perView?: number; dense?: boolean }>(), { perView:4 })
const favorites = useFavoritesStore()
const auth = useAuthStore()
const ui = useUiStore()
const rail = ref<HTMLElement>()
function toggle(id: number) { ui.notify(favorites.toggle(id) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.') }
function scroll(direction: number) { rail.value?.scrollBy({ left: direction * rail.value.clientWidth * .75, behavior:'smooth' }) }
</script>
<template>
  <div class="grid-parent">
    <div v-if="carousel && products.length > 2" class="rail-controls">
      <button class="circle-button" type="button" aria-label="Önceki ürünler" @click="scroll(-1)"><BaseIcon name="chevron-left" :size="18" /></button>
      <button class="circle-button" type="button" aria-label="Sonraki ürünler" @click="scroll(1)"><BaseIcon name="chevron-right" :size="18" /></button>
    </div>
    <div ref="rail" class="product-grid" :class="{ rail:carousel, dense }" :style="{ '--per-view': props.perView }">
      <CatalogCard v-for="product in products" :key="product.id" :product="product" @preview="ui.quick(product)">
        <template #favorite><FavoriteToggle class="card-favorite" :active="favorites.has(product.id)" :disabled="!auth.ready" @toggle="toggle(product.id)" /></template>
      </CatalogCard>
    </div>
  </div>
</template>
<style scoped>
.grid-parent { position:relative; min-width:0; }
.product-grid { --gap:16px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:var(--gap); }
.product-grid.dense { grid-template-columns:repeat(3,minmax(0,1fr)); }
.product-grid.rail { grid-template-columns:none; grid-auto-flow:column; grid-auto-columns:calc((100% - (var(--per-view) - 1)*var(--gap)) / var(--per-view)); overflow:auto; scroll-snap-type:x mandatory; scrollbar-width:thin; padding-bottom:8px; }
.rail > * { scroll-snap-align:start; }
.rail-controls { display:flex; gap:6px; position:absolute; right:0; top:-47px; }
.rail-controls .circle-button { width:32px; height:32px; }
@media(max-width:1000px) { .product-grid { grid-template-columns:repeat(3,minmax(0,1fr)) } .product-grid.rail { grid-auto-columns:calc((100% - 2*var(--gap)) / 3); } }
@media(max-width:640px) { .product-grid,.product-grid.dense { --gap:8px; grid-template-columns:repeat(2,minmax(0,1fr)); } .product-grid.rail { grid-auto-columns:calc((100% - var(--gap))/2); } .rail-controls { display:none; } }
</style>
