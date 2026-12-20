<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PageResult, ProductCard } from '~/types/catalog'
import type { StockAlert } from '~/types/customer'

definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Stok Bildirimlerim','Takip ettiğiniz ürün ve bedenlerin güncel stok durumunu görün.')
const auth = useAuthStore()
const ids = computed(() => [...new Set(auth.stockAlerts.map(alert => alert.productId))].join(','))
const { data, pending, error, refresh } = useFetch<PageResult<ProductCard>>('/api/products', {
  query: computed(() => ({ ids:ids.value || '0', limit:Math.max(1, auth.stockAlerts.length) })),
  server:false
})
const products = computed(() => new Map(data.value?.items.map(product => [product.id, product])))
const removing = ref(false), removalError = ref('')
function status(alert: StockAlert) {
  const product = products.value.get(alert.productId)
  if (!product) return 'Ürün bulunamadı'
  const stock = alert.size ? product.sizes.find(item => item.label === alert.size)?.stock : product.stock
  return stock ? 'Stokta' : 'Stok bekleniyor'
}
async function remove(alert: StockAlert) {
  if (removing.value) return
  removing.value = true
  removalError.value = ''
  if (!await auth.setStockAlert(alert, false)) removalError.value = 'Bildirim kaldırılamadı. Tekrar deneyin.'
  removing.value = false
}
</script>

<template>
  <AccountFrame title="Stok Bildirimlerim">
    <StatePanel v-if="!auth.stockAlerts.length" title="Takip ettiğiniz ürün yok" />
    <template v-else>
      <p>Stok durumu bu sayfa açıldığında güncellenir. Bildirimler demo hesabınızda görünür.</p>
      <StatePanel v-if="pending" title="Stok durumu yükleniyor" loading />
      <StatePanel v-else-if="error" title="Stok durumu yüklenemedi" error><BaseButton @click="refresh()">Tekrar Dene</BaseButton></StatePanel>
      <p v-if="removalError" class="field-error" role="alert">{{ removalError }}</p>
      <article v-for="alert in auth.stockAlerts" :key="`${alert.productId}:${alert.size}`" class="sheet flow">
        <div class="between">
          <h2><BaseLink :to="'/urun/' + (products.get(alert.productId)?.slug ?? alert.slug)">{{ alert.name }}</BaseLink></h2>
          <BaseBadge v-if="!pending && !error">{{ status(alert) }}</BaseBadge>
        </div>
        <p v-if="alert.size">Beden · {{ alert.size }}</p>
        <div><BaseButton variant="secondary" :disabled="removing" @click="remove(alert)">Bildirimi Kaldır</BaseButton></div>
      </article>
    </template>
  </AccountFrame>
</template>
