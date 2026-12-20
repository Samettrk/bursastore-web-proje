<script setup lang="ts">
import { computed, watch } from 'vue'
import type { Product } from '~/types/catalog'
const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()
const previewSlug = computed(() => ui.overlay === 'quick' ? ui.preview?.slug : undefined)
const { data:previewProduct, status:previewStatus, execute:loadPreview, clear:clearPreview } = useFetch<Product>(
  () => '/api/products/' + encodeURIComponent(previewSlug.value ?? ''),
  { immediate:false, server:false, watch:false, key:'quick-product-preview' }
)
watch(previewSlug, slug => {
  clearPreview()
  if (slug) void loadPreview()
}, { flush:'sync' })
const router = useRouter()
watch(() => router.currentRoute.value.fullPath, () => ui.show(null), { flush:'sync' })
</script>
<template>
  <ShopDialog v-if="ui.overlay === 'cart'" title="Sepetim" drawer @close="ui.show(null)">
    <StatePanel v-if="auth.restoreError" :title="auth.restoreError" error />
    <StatePanel v-if="!cart.ready" title="Sepet yükleniyor" loading />
    <StatePanel v-else-if="!cart.count && !auth.restoreError" title="Sepetiniz boş" />
    <template v-else-if="cart.count">
      <p aria-live="polite">Toplam {{ cart.count }} ürün</p>
      <CartLine v-for="line in cart.lines" :key="line.key" :line="line" @remove="cart.remove(line.key)">
        <template #quantity><QuantityStepper :value="line.quantity" :max="cart.quantityLimit(line)" editable @change="cart.update(line.key,$event)" /></template>
      </CartLine>
      <div class="between"><strong>Ara toplam</strong><BasePrice :value="cart.subtotal" /></div>
      <div class="row"><BaseButton to="/sepet" variant="secondary" @click="ui.show(null)">Sepete Git</BaseButton><BaseButton to="/siparis/teslimat" @click="ui.show(null)">Siparişi Tamamla</BaseButton></div>
      <BaseButton variant="secondary" @click="ui.show(null)">Alışverişe Devam Et</BaseButton>
    </template>
  </ShopDialog>
  <ShopDialog v-if="ui.overlay === 'login'" title="Üye Girişi" @close="ui.show(null)"><AccountForm prefix="modal-auth" mode="login" @success="ui.show(null)" /></ShopDialog>
  <ShopDialog v-if="ui.overlay === 'quick' && ui.preview" title="Hızlı Ürün Önizleme" @close="ui.show(null)">
    <div class="split quick-preview">
      <BaseImage class="preview-image" :src="ui.preview.image" :alt="ui.preview.name" fit="contain" eager />
      <div class="flow">
        <PurchasePanel v-if="previewProduct?.slug === ui.preview.slug" :product="previewProduct" quick />
        <StatePanel v-else-if="previewStatus === 'error'" title="Ürün bilgileri yüklenemedi" error>
          <BaseButton variant="secondary" @click="loadPreview()">Tekrar Dene</BaseButton>
        </StatePanel>
        <StatePanel v-else title="Ürün bilgileri yükleniyor" loading />
        <BaseButton variant="secondary" :to="'/urun/' + ui.preview.slug">Ürünü İncele</BaseButton>
      </div>
    </div>
  </ShopDialog>
  <Teleport to="body"><div class="toast-region" role="status" aria-live="polite"><p v-if="ui.notice"><BaseIcon name="check-circle" :size="17" /> {{ ui.notice }}</p></div></Teleport>
</template>
<style scoped>
.quick-preview { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }.toast-region { position:fixed; right:20px; bottom:76px; z-index:120; pointer-events:none; }.toast-region p { color:white; background:#11442d; padding:11px 16px; border-radius:20px; display:flex; gap:8px; align-items:center; box-shadow:var(--shadow-md); }
@media(max-width:560px) { .quick-preview { grid-template-columns:1fr; }.preview-image { max-width:210px; justify-self:center; } }
</style>
