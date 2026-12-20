<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import type { ColorChoice, Product } from '~/types/catalog'
import type { Personalization } from '~/types/customer'
const props = defineProps<{ product: Product; quick?: boolean; colors?: ColorChoice[]; colorsPending?: boolean; colorsFailed?: boolean }>()
const emit = defineEmits<{ personalize: [value: Personalization | null]; retryColors: [] }>()
const cart = useCartStore(), favorites = useFavoritesStore(), ui = useUiStore()
const auth = useAuthStore()
const route = useRoute()
const formId = useId()
const size = ref(''), quantity = ref(1), name = ref(''), number = ref(''), error = ref(''), chart = ref(false)
const printMode = ref<'plain' | 'preset' | 'custom'>('plain')
const productDialog = ref<'stock' | 'phone' | 'video' | null>(null)
const alertSize = ref(''), savingAlert = ref(false), alertError = ref('')
const unavailableSizes = computed(() => props.product.sizes
  .filter(item => item.stock <= 0).map(item => ({ value:item.label, label:item.label })))
const canTrackStock = computed(() => !props.product.archive && (props.product.stock <= 0 || unavailableSizes.value.length > 0))
const alreadyTracking = computed(() => auth.stockAlerts.some(item => item.productId === props.product.id && item.size === alertSize.value))
const preset = ref('')
const printPresets = [
  { value:'asli', label:'Aslı · 16', name:'ASLI', number:'16' },
  { value:'toprak', label:'Toprak · 8', name:'TOPRAK', number:'8' }
]
const stock = computed(() => props.product.sizes.find(item => item.label === size.value)?.stock ?? (props.product.sizes.length ? 0 : props.product.stock))
const imprint = computed<Personalization | null>(() => {
  if (printMode.value === 'custom') return { name:name.value.trim().toLocaleUpperCase('tr'), number:number.value }
  if (printMode.value !== 'preset') return null
  const choice = printPresets.find(item => item.value === preset.value)
  return choice ? { name:choice.name, number:choice.number } : null
})
watch(imprint, value => emit('personalize',value))
watch(() => props.product.slug, () => { size.value = ''; quantity.value = 1; printMode.value = 'plain'; preset.value = ''; name.value = ''; number.value = ''; error.value = '' })
function add() {
  error.value = ''
  if (props.product.sizes.length && !size.value) { error.value = 'Lütfen beden seçin.'; return }
  if (printMode.value === 'preset' && !imprint.value) { error.value = 'Bir örnek forma baskısı seçin.'; return }
  if (imprint.value && (!/^[\p{L} ]{1,10}$/u.test(imprint.value.name) || !/^\d{1,2}$/.test(imprint.value.number))) { error.value = 'Baskı için 1–10 harf ve 1–2 haneli numara yazın.'; return }
  if (!cart.add(props.product,size.value,quantity.value,imprint.value)) { error.value = 'Seçilen adet stok sınırını aşıyor.'; return }
  ui.notify('Ürün sepetinize eklendi.')
  ui.show('cart')
}
async function share() {
  if (navigator.share) {
    try { await navigator.share({ title:props.product.name, url:location.href }); return } catch (error) { if (error instanceof DOMException && error.name === 'AbortError') return }
  }
  await navigator.clipboard.writeText(location.href)
  ui.notify('Ürün bağlantısı kopyalandı.')
}
function openStockAlert() {
  alertSize.value = unavailableSizes.value[0]?.value ?? ''
  alertError.value = ''
  productDialog.value = 'stock'
}
async function saveStockAlert() {
  if (!auth.profile || savingAlert.value || !canTrackStock.value) return
  if (unavailableSizes.value.length && !unavailableSizes.value.some(item => item.value === alertSize.value)) return
  const { id:productId, slug, name: productName } = props.product
  savingAlert.value = true
  alertError.value = ''
  const saved = await auth.setStockAlert({ productId, slug, name:productName, size:alertSize.value }, true)
  savingAlert.value = false
  if (!saved) { alertError.value = 'Bildirim kaydedilemedi. Tekrar deneyin.'; return }
  ui.notify('Stok bildirimi hesabınıza eklendi.')
}
</script>
<template>
  <section class="purchase flow">
    <BaseBadge v-if="product.archive">Katalog Arşivi</BaseBadge>
    <component :is="quick ? 'h3' : 'h1'" class="product-name">{{ product.name }}</component>
    <div class="row">
      <BaseRating :model-value="product.rating" />
      <span v-if="quick">{{ product.reviews.length }} değerlendirme</span>
      <a v-else href="#yorumlar">{{ product.reviews.length }} değerlendirme</a>
    </div>
    <BasePrice :value="product.price" :old-value="product.oldPrice || undefined" size="lg" />
    <p v-if="product.color">Renk · <strong>{{ product.color }}</strong></p>
    <p v-if="colorsPending" role="status">Renk seçenekleri yükleniyor…</p>
    <div v-else-if="colorsFailed" class="row">
      <p role="alert">Renk seçenekleri yüklenemedi.</p>
      <BaseButton variant="secondary" @click="emit('retryColors')">Tekrar Dene</BaseButton>
    </div>
    <nav v-else-if="colors?.length" class="row color-options" aria-label="Renk seçenekleri">
      <NuxtLink v-for="item in colors" :key="item.slug" :to="'/urun/' + item.slug" :aria-current="item.slug === product.slug ? 'page' : undefined">
        <BaseImage :src="item.image" alt="" fit="contain" /><span>{{ item.label }}</span>
      </NuxtLink>
    </nav>
    <p v-if="product.slug.startsWith('kisiye-ozel-') && !product.personalizable">Çerçeve baskısı için isteğinizi teslimat adımındaki sipariş notuna ekleyin.</p>
    <div v-if="product.sizes.length" class="flow">
      <div class="between"><strong>Beden Seçiniz</strong><button v-if="!quick" class="plain-button" type="button" @click="chart = true"><BaseIcon name="ruler" :size="15" /> Beden Tablosu</button></div>
      <VariantPills :variants="product.sizes" :selected="size" @select="size = $event; quantity = 1; error = ''" />
    </div>
    <fieldset v-if="product.personalizable && product.stock > 0" class="sheet form-stack">
      <legend>Forma baskısı</legend>
      <BaseRadio v-model="printMode" value="plain" :name="formId + '-shirt-print'">Baskısız forma</BaseRadio>
      <BaseRadio v-model="printMode" value="preset" :name="formId + '-shirt-print'">Hazır örnek baskı (+{{ printFee }} TL)</BaseRadio>
      <BaseRadio v-model="printMode" value="custom" :name="formId + '-shirt-print'">Kendim Tasarlamak istiyorum (+{{ printFee }} TL)</BaseRadio>
      <FormField v-if="printMode === 'preset'" :id="formId + '-preset'" label="Örnek baskı">
        <BaseSelect :id="formId + '-preset'" v-model="preset" :options="printPresets" placeholder="Örnek baskı seçin" />
      </FormField>
      <div v-if="printMode === 'custom'" class="flow">
        <BaseLabel :for="formId + '-name'">Baskı adı</BaseLabel><BaseInput :id="formId + '-name'" v-model="name" maxlength="10" show-counter />
        <BaseLabel :for="formId + '-number'">Baskı numarası</BaseLabel><BaseInput :id="formId + '-number'" v-model="number" maxlength="2" inputmode="numeric" />
      </div>
    </fieldset>
    <p v-if="stock > 0 && stock <= 3">Stokta {{ stock }} adet kaldı.</p>
    <output v-if="product.stock > 0 && (quantity > 1 || printMode !== 'plain')" class="row" aria-label="Ürün toplamı">
      Ürün toplamı <strong>{{ money(lineTotal(product.price, quantity, printMode !== 'plain')) }}</strong>
    </output>
    <div class="row">
      <QuantityStepper v-if="product.stock > 0" :value="quantity" :max="Math.max(stock,1)" @change="quantity = $event" />
      <BaseButton :disabled="product.stock <= 0" :loading="product.stock > 0 && !cart.ready" @click="add"><template #leading><BaseIcon name="bag" :size="20" /></template>{{ product.stock <= 0 ? 'Stokta Yok' : quick ? 'Hızlı Sepete Ekle' : 'Sepete Ekle' }}</BaseButton>
      <FavoriteToggle :active="favorites.has(product.id)" :disabled="!cart.ready" @toggle="ui.notify(favorites.toggle(product.id) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')" />
      <button v-if="!quick" class="circle-button" type="button" aria-label="Ürünü paylaş" @click="share"><BaseIcon name="share" :size="18" /></button>
    </div>
    <p v-if="error" class="field-error" role="alert">{{ error }}</p>
    <div v-if="!quick && !product.archive" class="row">
      <BaseButton v-if="product.video" variant="secondary" @click="productDialog = 'video'">Ürün Videosu</BaseButton>
      <BaseButton v-if="canTrackStock" variant="secondary" @click="openStockAlert">Gelince Haber Ver</BaseButton>
      <BaseButton v-if="product.stock > 0" variant="secondary" @click="productDialog = 'phone'">Telefonla Sipariş</BaseButton>
    </div>
    <p><BaseIcon name="truck" :size="18" /> Türkiye içi gönderimde 3.500 TL ve üzeri sepetlerde kargo ücretsiz.</p>
  </section>
  <ShopDialog v-if="chart" title="Beden Tablosu" @close="chart = false">
    <p>Örnek ölçüler cm cinsindendir.</p>
    <table><thead><tr><th>Beden</th><th>Göğüs</th><th>Boy</th></tr></thead><tbody><tr v-for="(item,i) in product.sizes" :key="item.label"><th>{{ item.label }}</th><td>{{ 83 + i * 5 }}</td><td>{{ 60 + i * 2 }}</td></tr></tbody></table>
  </ShopDialog>
  <ShopDialog v-if="productDialog === 'stock'" title="Stok Bildirimi" @close="!savingAlert && (productDialog = null)">
    <p>{{ product.name }} için stok durumunu hesabınızdan takip edin.</p>
    <template v-if="auth.profile">
      <FormField v-if="unavailableSizes.length" :id="formId + '-alert-size'" label="Stok beklenen beden">
        <BaseSelect :id="formId + '-alert-size'" v-model="alertSize" :options="unavailableSizes" :disabled="savingAlert" />
      </FormField>
      <div v-if="alreadyTracking" class="flow">
        <p role="status">Bu ürün için stok bildiriminiz kayıtlı.</p>
        <BaseLink to="/hesabim/stok-bildirimlerim">Stok Bildirimlerim</BaseLink>
      </div>
      <BaseButton v-else :loading="savingAlert" @click="saveStockAlert">Bildirimi Kaydet</BaseButton>
      <p v-if="alertError" role="alert" class="field-error">{{ alertError }}</p>
    </template>
    <BaseLink v-else :to="{ path:'/giris', query:{next:route.path} }">Stok bildirimi için giriş yap</BaseLink>
  </ShopDialog>
  <ShopDialog v-if="productDialog === 'phone'" title="Telefonla Sipariş" @close="productDialog = null">
    <p><strong>{{ product.name }}</strong> · Ürün no {{ product.id }}<template v-if="size"> · Beden {{ size }}</template></p>
    <p>Eğitim demosunda telefon görüşmesi yerine ürün bilgilerini iletişim formuna ekleyebilirsiniz.</p>
    <BaseLink :to="{ path:'/bize-ulasin', query:{urun:String(product.id), ad:product.name, ...(size ? {beden:size} : {})} }">Demo sipariş isteğini aç</BaseLink>
  </ShopDialog>
  <ShopDialog v-if="productDialog === 'video' && product.video" title="Ürün Videosu" @close="productDialog = null">
    <video :src="product.video" :poster="product.images[0]" controls playsinline preload="metadata" />
    <p>{{ product.name }} için sessiz ürün tanıtımı.</p>
  </ShopDialog>
</template>
<style scoped>
.color-options a { display:grid; justify-items:center; width:85px; padding:4px; text-align:center; border:1px solid var(--color-border); border-radius:9px; font-size:11px; } .color-options a[aria-current] { border-color:#12763b; }
.purchase { align-content:start; } .purchase .product-name { font-size:clamp(22px,3vw,37px); line-height:1.1; }.plain-button { display:inline-flex; align-items:center; gap:4px; border:0; padding:0; background:none; color:#0b6337; }.purchase > p:last-child { display:flex; gap:6px; align-items:center; }.purchase > :deep(.badge) { justify-self:start; }
table { width:100%; text-align:left; } td,th { padding:5px; border-bottom:1px solid var(--color-border); }
video { width:100%; max-height:65dvh; background:var(--color-primary-light); }
</style>
