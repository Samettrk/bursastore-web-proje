<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import type { ColorChoice, Product } from '~/types/catalog'
import type { Personalization } from '~/types/customer'
const props = defineProps<{ product: Product; quick?: boolean; colors?: ColorChoice[]; colorsPending?: boolean; colorsFailed?: boolean }>()
const emit = defineEmits<{ personalize: [value: Personalization | null]; retryColors: [] }>()
const cart = useCartStore(), favorites = useFavoritesStore(), ui = useUiStore()
const formId = useId()
const size = ref(''), quantity = ref(1), name = ref(''), number = ref(''), error = ref(''), chart = ref(false)
const printMode = ref<'plain' | 'preset' | 'custom'>('plain')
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
    <p><BaseIcon name="truck" :size="18" /> 3.500 TL ve üzeri sepetlerde kargo ücretsiz.</p>
  </section>
  <ShopDialog v-if="chart" title="Beden Tablosu" @close="chart = false">
    <p>Örnek ölçüler cm cinsindendir.</p>
    <table><thead><tr><th>Beden</th><th>Göğüs</th><th>Boy</th></tr></thead><tbody><tr v-for="(item,i) in product.sizes" :key="item.label"><th>{{ item.label }}</th><td>{{ 83 + i * 5 }}</td><td>{{ 60 + i * 2 }}</td></tr></tbody></table>
  </ShopDialog>
</template>
<style scoped>
.color-options a { display:grid; justify-items:center; width:85px; padding:4px; text-align:center; border:1px solid var(--color-border); border-radius:9px; font-size:11px; } .color-options a[aria-current] { border-color:#12763b; }
.purchase { align-content:start; } .purchase .product-name { font-size:clamp(22px,3vw,37px); line-height:1.1; }.plain-button { display:inline-flex; align-items:center; gap:4px; border:0; padding:0; background:none; color:#0b6337; }.purchase > p:last-child { display:flex; gap:6px; align-items:center; }.purchase > :deep(.badge) { justify-self:start; }
table { width:100%; text-align:left; } td,th { padding:5px; border-bottom:1px solid var(--color-border); }
</style>
