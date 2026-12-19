<script setup lang="ts">
import type { ProductCard } from '~/types/catalog'
defineProps<{ product: ProductCard; favorite: boolean; favoriteDisabled?: boolean }>()
const emit = defineEmits<{ favorite: []; preview: [] }>()
</script>
<template>
  <article class="catalog-card">
    <NuxtLink class="product-media" :to="'/urun/' + product.slug" :aria-label="product.name">
      <BaseImage :src="product.image" :alt="product.name" fit="contain" />
      <BaseImage v-if="product.hoverImage" class="rollover" :src="product.hoverImage" alt="" fit="contain" />
    </NuxtLink>
    <div class="product-badges">
      <BaseBadge v-if="product.tags.includes('yeni')" variant="primary">Yeni</BaseBadge>
      <BaseBadge v-else-if="product.archive">Arşiv</BaseBadge>
      <BaseBadge v-else-if="!product.stock">Tükendi</BaseBadge>
    </div>
    <FavoriteToggle class="card-favorite" :active="favorite" :disabled="favoriteDisabled" @toggle="emit('favorite')" />
    <div class="card-text">
      <NuxtLink :to="'/urun/' + product.slug" class="card-title" :title="product.name">{{ product.name }}</NuxtLink>
      <BasePrice :value="product.price" :old-value="product.oldPrice || undefined" />
      <button type="button" aria-label="Hızlı ürün önizleme" class="preview-button" @click="emit('preview')"><BaseIcon name="eye" :size="16" /> Hızlı Bakış</button>
    </div>
  </article>
</template>
<style scoped>
.catalog-card { min-width:0; position:relative; background:white; border:1px solid #e8e8e8; border-radius:30px; overflow:hidden; padding:10px; height:100%; display:flex; flex-direction:column; }
.product-media { display:block; position:relative; border-radius:22px; overflow:hidden; }
.rollover { position:absolute; inset:0; opacity:0; transition:opacity .22s; }
@media(hover:hover) { .product-media:hover .rollover { opacity:1 } }
.product-badges { position:absolute; top:14px; left:13px; pointer-events:none; }
.card-favorite { position:absolute; top:14px; right:12px; width:37px; height:37px; }
.card-text { display:grid; gap:5px; align-content:start; padding:14px 7px 8px; flex:1; }
.card-title { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:14px; font-weight:800; }
.preview-button { justify-self:start; display:flex; align-items:center; gap:5px; padding:1px 0; background:none; border:0; color:#0b6637; font-size:12px; }
@media(max-width:700px) { .catalog-card { border-radius:23px; padding:7px; } .card-title { font-size:12px; } .card-text { padding:8px 4px; } .card-favorite { height:31px; width:31px; right:8px; top:8px; } .product-badges { top:8px; left:8px; } }
</style>
