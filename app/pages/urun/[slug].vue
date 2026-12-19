<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import type { ColorChoice, PageResult, Product, ProductCard } from '~/types/catalog'
import type { Personalization } from '~/types/customer'
const route = useRoute()
definePageMeta({ key: route => route.path })
const slug = computed(() => String(route.params.slug))
const url = computed(() => '/api/products/' + encodeURIComponent(slug.value))
const { data:product, pending, error, refresh } = await useFetch<Product>(url)
if (error.value?.statusCode === 404) throw createError({ statusCode:404,message:'Ürün bulunamadı',fatal:true })
const colorsUrl = computed(() => url.value + '/colors')
const { data:colors, pending:colorsPending, error:colorsError, refresh:refreshColors } = useFetch<ColorChoice[]>(colorsUrl,{lazy:true})
const relatedUrl = computed(() => url.value + '/related')
const { data: related, pending: relatedPending, error: relatedError, refresh: refreshRelated } = useFetch<ProductCard[]>(relatedUrl, { lazy:true })
const recentIds = useRecentlyViewed(() => product.value?.id)
const recent = shallowRef<ProductCard[]>([])
const recentStatus = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
const recentAttempt = ref(0)
watch([() => recentIds.value.join(','), recentAttempt], async ([ids], _previous, onCleanup) => {
  if (!ids) {
    recent.value = []
    recentStatus.value = 'idle'
    return
  }
  const request = new AbortController()
  onCleanup(() => request.abort())
  recentStatus.value = 'pending'
  try {
    const data = await $fetch<PageResult<ProductCard>>('/api/products', {
      query:{ ids, limit:ids.split(',').length }, signal:request.signal
    })
    if (request.signal.aborted) return
    recent.value = data.items
    recentStatus.value = 'success'
  } catch {
    if (!request.signal.aborted) recentStatus.value = 'error'
  }
}, { immediate:true })
const catalog = useCatalogStore()
const index = ref(0), personalization = ref<Personalization | null>(null)
const title = computed(() => product.value?.name ?? 'Ürün Detayı')
const trail = computed(() => {
  const [rootSlug, childSlug] = product.value?.primaryCategory.split('/') ?? []
  const root = catalog.categories.find(item => item.slug === rootSlug)
  const child = root?.children?.find(item => item.slug === childSlug)
  return [
    ...(root ? [{ label:root.title, to:'/kategori/' + root.slug }] : []),
    ...(root && child ? [{ label:child.name, to:'/kategori/' + root.slug + '/' + child.slug }] : []),
    { label:title.value }
  ]
})
usePageMeta(title, () => product.value?.description ?? 'Taraftar ürününün fiyatını, bedenlerini ve görsellerini inceleyin.', () => product.value?.images[0] ?? '/images/placeholder.svg')
function updatePrint(value: Personalization | null) { personalization.value = value; if (value && product.value && product.value.images.length > 1) index.value = 1 }
</script>
<template>
  <div class="container page-shell flow">
    <BreadcrumbTrail :items="trail" />
    <StatePanel v-if="pending" title="Ürün yükleniyor" loading />
    <StatePanel v-else-if="error || !product" title="Ürün yüklenemedi" error><BaseButton @click="refresh()">Tekrar Dene</BaseButton></StatePanel>
    <template v-else>
      <div class="detail-columns">
        <DetailGallery v-model="index" :images="product.images" :title="product.name" :personalization="personalization" />
        <PurchasePanel :product="product" :colors="colors ?? []" :colors-pending="colorsPending" :colors-failed="Boolean(colorsError)" @personalize="updatePrint" @retry-colors="refreshColors()" />
      </div>
      <div class="sheet product-details">
        <details open><summary>Ürün Açıklaması</summary><p>{{ product.description }}</p></details>
        <details><summary>Ürün Özellikleri</summary><ul><li v-for="detail in product.details" :key="detail">{{ detail }}</li></ul></details>
        <details>
          <summary>Ödeme Seçenekleri</summary>
          <p>Örnek kart planları tek ürün fiyatı üzerinden hesaplanır. Sipariş tutarı sepetteki ürün, indirim ve kargoya göre değişir.</p>
          <table class="payment-plans">
            <thead><tr><th scope="col">Plan</th><th scope="col">Örnek toplam</th></tr></thead>
            <tbody>
              <tr v-for="plan in installmentPlans" :key="plan.count">
                <th scope="row">{{ plan.count === 1 ? 'Tek çekim' : plan.count + ' taksit' }}</th>
                <td>{{ money(product.price + installmentFee(product.price, plan.rate)) }}</td>
              </tr>
            </tbody>
          </table>
        </details>
        <details><summary>Teslimat ve İade</summary><p>Kargo ve iade işlemleri simülasyondur. <NuxtLink to="/iade-ve-degisim">İade ve değişim</NuxtLink></p></details>
      </div>
      <ProductReviews :slug="product.slug" :reviews="product.reviews" />
      <section class="flow">
        <h2>Benzer Ürünler</h2>
        <StatePanel v-if="relatedPending" title="Öneriler yükleniyor" loading />
        <StatePanel v-else-if="relatedError" title="Öneriler yüklenemedi" error><BaseButton @click="refreshRelated()">Tekrar Dene</BaseButton></StatePanel>
        <CatalogGrid v-else-if="related?.length" :products="related" carousel />
        <p v-else>Benzer ürün bulunamadı.</p>
      </section>
      <section v-if="recentIds.length" class="flow" aria-labelledby="recent-products-title">
        <h2 id="recent-products-title">Son Baktıklarınız</h2>
        <StatePanel v-if="recentStatus === 'pending'" title="Son bakılan ürünler yükleniyor" loading />
        <StatePanel v-else-if="recentStatus === 'error'" title="Son bakılan ürünler yüklenemedi" error><BaseButton @click="recentAttempt++">Tekrar Dene</BaseButton></StatePanel>
        <CatalogGrid v-else-if="recent.length" :products="recent" carousel />
        <p v-else>Son baktığınız ürünler katalogda bulunamadı.</p>
      </section>
    </template>
  </div>
</template>
<style scoped>
.detail-columns { display:grid; grid-template-columns:minmax(0,1.18fr) minmax(0,1fr); gap:clamp(16px,4vw,56px); }
.payment-plans { width:100%; text-align:left; margin-top:12px; border-collapse:collapse; }
.payment-plans th,.payment-plans td { padding:8px 6px; border-bottom:1px solid var(--color-border); }
.product-details details { border-bottom:1px solid var(--color-border); padding:10px 0; }.product-details summary { cursor:pointer; font-weight:800; margin-bottom:5px; }
@media(max-width:740px) { .detail-columns { grid-template-columns:1fr; } }
</style>
