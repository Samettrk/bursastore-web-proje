<script setup lang="ts">
import { watch } from 'vue'
const ui = useUiStore()
const cart = useCartStore()
const previewProduct = ref<import('~/types/catalog').Product | null>(null)
const requestFetch = useRequestFetch()
watch(() => ui.preview?.slug, async (slug, _previous, invalidate) => {
  let active = true
  invalidate(() => { active = false })
  previewProduct.value = null
  if (!slug) return
  try { const item = await requestFetch<import('~/types/catalog').Product>('/api/products/' + encodeURIComponent(slug)); if (active) previewProduct.value = item } catch { /* detail remains available */ }
})
function quickAdd() {
  if (!previewProduct.value || !cart.add(previewProduct.value,'',1)) return
  ui.notify('Ürün sepetinize eklendi.'); ui.show('cart')
}
const route = useRoute()
watch(() => route.fullPath, () => ui.show(null))
</script>
<template>
  <ShopDialog v-if="ui.overlay === 'cart'" title="Sepetim" drawer @close="ui.show(null)">
    <StatePanel v-if="!cart.ready" title="Sepet yükleniyor" loading />
    <StatePanel v-else-if="!cart.count" title="Sepetiniz boş" />
    <template v-else>
      <p aria-live="polite">Toplam {{ cart.count }} ürün</p>
      <CartLine v-for="line in cart.lines" :key="line.key" :line="line" :limit="cart.quantityLimit(line)" @quantity="cart.update(line.key,$event)" @remove="cart.remove(line.key)" />
      <div class="between"><strong>Ara toplam</strong><BasePrice :value="cart.subtotal" /></div>
      <div class="row"><BaseButton to="/sepet" variant="secondary" @click="ui.show(null)">Sepete Git</BaseButton><BaseButton to="/siparis/teslimat" @click="ui.show(null)">Siparişi Tamamla</BaseButton></div>
      <BaseButton variant="secondary" @click="ui.show(null)">Alışverişe Devam Et</BaseButton>
    </template>
  </ShopDialog>
  <ShopDialog v-if="ui.overlay === 'login'" title="Üye Girişi" @close="ui.show(null)"><AccountForm prefix="modal-auth" mode="login" @success="ui.show(null)" /></ShopDialog>
  <ShopDialog v-if="ui.overlay === 'quick' && ui.preview" title="Hızlı Ürün Önizleme" @close="ui.show(null)">
    <div class="split quick-preview">
      <BaseImage :src="ui.preview.image" :alt="ui.preview.name" fit="contain" eager />
      <div class="flow"><h3>{{ ui.preview.name }}</h3><BasePrice :value="ui.preview.price" /><p>{{ ui.preview.color || 'Örnek katalog' }}</p><BaseRating :model-value="ui.preview.rating" /><BaseButton v-if="previewProduct && !previewProduct.sizes.length && previewProduct.stock" :loading="!cart.ready" @click="quickAdd">Hızlı Sepete Ekle</BaseButton><BaseButton :to="'/urun/' + ui.preview.slug">Ürünü İncele</BaseButton></div>
    </div>
  </ShopDialog>
  <Teleport to="body"><div class="toast-region" role="status" aria-live="polite"><p v-if="ui.notice"><BaseIcon name="check-circle" :size="17" /> {{ ui.notice }}</p></div></Teleport>
</template>
<style scoped>
.quick-preview { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }.toast-region { position:fixed; right:20px; bottom:76px; z-index:120; pointer-events:none; }.toast-region p { color:white; background:#11442d; padding:11px 16px; border-radius:20px; display:flex; gap:8px; align-items:center; box-shadow:var(--shadow-md); }
</style>
