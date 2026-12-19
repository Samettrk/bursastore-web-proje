<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ProductCard } from '~/types/catalog'
const ui = useUiStore()
const auth = useAuthStore()
const catalog = useCatalogStore()
const basket = useCartStore()
const router = useRouter()
const query = ref('')
const debounced = useDebounce(query)
const found = ref<{ term: string; items: ProductCard[] }>()
const suggestions = computed(() => found.value?.term === query.value.trim() ? found.value.items : [])
const focused = ref(false)
const notice = ref(true)
const expandedCategory = ref<string>()
const desktopNav = ref<HTMLElement>()
watch(debounced, async (value, _previous, onCleanup) => {
  const term = value.trim()
  if (term.length < 2) return
  const request = new AbortController()
  onCleanup(() => request.abort())
  const result = await $fetch<{ items: ProductCard[] }>('/api/suggestions', {
    query: { q: term }, signal: request.signal
  }).catch(() => undefined)
  if (!request.signal.aborted) found.value = result && { term, items: result.items }
})

watch(() => router.currentRoute.value.fullPath, () => {
  focused.value = false
  expandedCategory.value = undefined
}, { flush:'sync' })

function closeCategoryOnFocusOut(event: FocusEvent) {
  if (!desktopNav.value?.contains(event.relatedTarget as Node | null)) expandedCategory.value = undefined
}

function closeCategoryOnEscape(event: KeyboardEvent) {
  if (!expandedCategory.value) return
  event.preventDefault()
  desktopNav.value?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
  expandedCategory.value = undefined
}

function dismissSearch() {
  focused.value = false
  ui.show(null)
}

function search(value: string) {
  dismissSearch()
  return navigateTo({ path: '/arama', query: value ? { q: value } : {} })
}
function account() {
  if (auth.profile) return navigateTo('/hesabim')
  ui.show('login')
}
</script>
<template>
  <header class="store-header">
    <p v-if="notice" class="demo-strip"><BaseIcon name="info" :size="15" /> <span><strong>Eğitim amaçlı demo</strong> · Sepet ve ödeme simülasyondur.</span><button type="button" aria-label="Bilgiyi kapat" @click="notice = false"><BaseIcon name="close" :size="16" /></button></p>
    <div class="container utility">
      <BaseLink to="/magazalarimiz"><BaseIcon name="map-pin" :size="17" /> Mağazalarımız</BaseLink>
      <p><BaseIcon name="truck" :size="22" /> 3.500 TL ÜZERİ ALIŞVERİŞİNİZDE ÜCRETSİZ KARGO İMKANI</p>
      <NuxtLink to="/kargom-nerede"><BaseIcon name="package-search" :size="17" /> Kargom Nerede?</NuxtLink>
    </div>
    <div class="container">
      <div class="bar">
        <div class="compact">
          <button class="circle-button" type="button" aria-label="Menüyü aç" @click="ui.show('menu')"><BaseIcon name="menu" /></button>
          <button class="circle-button" type="button" aria-label="Aramayı aç" @click="ui.show('search')"><BaseIcon name="search" /></button>
        </div>
        <BaseLogo class="brand" />
        <nav ref="desktopNav" aria-label="Kategoriler" class="desktop-nav" @focusout="closeCategoryOnFocusOut" @keydown.esc="closeCategoryOnEscape">
          <div v-for="category in catalog.categories" :key="category.slug" class="nav-category">
            <NuxtLink class="nav-item" :class="{ outlet: category.slug === 'outlet' }" :to="'/kategori/' + category.slug" @click="expandedCategory = undefined">{{ category.name }}</NuxtLink>
            <template v-if="category.children?.length">
              <button type="button" class="nav-toggle" :aria-label="`${category.title} alt kategorileri`" :aria-expanded="expandedCategory === category.slug" :aria-controls="`desktop-category-${category.slug}`" @click="expandedCategory = expandedCategory === category.slug ? undefined : category.slug">
                <BaseIcon :name="expandedCategory === category.slug ? 'chevron-up' : 'chevron-down'" :size="12" />
              </button>
              <ul v-show="expandedCategory === category.slug" :id="`desktop-category-${category.slug}`" class="nav-children">
                <li v-for="child in category.children" :key="child.slug">
                  <NuxtLink :to="`/kategori/${category.slug}/${child.slug}`" @click="expandedCategory = undefined">{{ child.name }}</NuxtLink>
                </li>
              </ul>
            </template>
          </div>
        </nav>
        <div class="header-search" @focusin="focused = true" @focusout="focused = ($event.currentTarget as HTMLElement).contains($event.relatedTarget as Node | null)">
          <SearchBox v-model="query" :suggestions="focused ? suggestions : []" @search="search" @select="dismissSearch" />
        </div>
        <div class="header-actions">
          <button class="circle-button" type="button" :disabled="!auth.ready" :aria-label="auth.profile ? 'Hesabım' : 'Üye girişi'" @click="account"><BaseIcon name="user" /></button>
          <NuxtLink class="circle-button header-favorite" aria-label="Favorilerim" to="/favorilerim"><BaseIcon name="star" /></NuxtLink>
          <button class="circle-button bag" type="button" aria-label="Sepet çekmecesini aç" @click="ui.show('cart')"><BaseIcon name="bag" /><span>{{ basket.count }}</span></button>
        </div>
      </div>
    </div>
    <ShopDialog v-if="ui.overlay === 'menu'" title="Kategoriler" drawer @close="ui.show(null)">
      <nav class="mobile-categories" aria-label="Mobil kategoriler">
        <details v-for="category in catalog.categories" :key="category.slug">
          <summary>{{ category.title }}</summary>
          <NuxtLink :to="'/kategori/' + category.slug">Tüm {{ category.title }} Ürünleri</NuxtLink>
          <NuxtLink v-for="child in category.children" :key="child.slug" :to="'/kategori/' + category.slug + '/' + child.slug">{{ child.name }}</NuxtLink>
        </details>
        <NuxtLink to="/markalar">Markalar</NuxtLink><NuxtLink to="/magazalarimiz">Mağazalarımız</NuxtLink>
      </nav>
    </ShopDialog>
    <ShopDialog v-if="ui.overlay === 'search'" title="Ürün ara" @close="dismissSearch"><SearchBox v-model="query" :suggestions="suggestions" @search="search" @select="dismissSearch" /></ShopDialog>
  </header>
</template>
<style scoped>
.store-header { padding-bottom:10px; position:relative; z-index:30; }
.demo-strip { background:#0b5537; color:white; display:flex; align-items:center; justify-content:center; gap:9px; min-height:30px; padding:4px 38px; text-align:center; font-size:12px; margin:0; position:relative }
.demo-strip button { color:inherit; background:none; border:0; position:absolute; right:8px; top:50%; transform:translateY(-50%); padding:3px; }
.utility { display:flex; align-items:center; justify-content:space-between; min-height:50px; padding-inline:40px; font-size:12px }
.utility p,.utility a { display:flex; align-items:center; gap:8px; }
.bar { position:relative; min-height:var(--header-height); background:white; border-radius:70px; box-shadow:var(--shadow-sm); display:flex; align-items:center; gap:8px; padding:0 18px; }
.brand { flex:none; white-space:nowrap; }
.desktop-nav { display:flex; justify-content:space-between; align-items:stretch; flex:1; align-self:stretch; gap:5px; font-size:clamp(9px,.72vw,10px); font-weight:800; }
.nav-category { display:flex; }
.nav-toggle { display:grid; place-items:center; align-self:center; flex:none; width:18px; height:30px; padding:0; border:0; background:transparent; color:var(--color-primary); }
.nav-children { position:absolute; top:100%; left:10%; right:10%; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px 18px; list-style:none; margin:0; padding:18px; border:1px solid var(--color-border); border-radius:16px; background:white; box-shadow:var(--shadow-md); font-size:14px; }
.nav-children a { display:block; padding:8px; border-radius:6px; }
.nav-children a:hover,.nav-children a:focus-visible { background:var(--color-topbar); }
.nav-item { display:flex; align-items:center; text-align:center; line-height:1.22; }
.nav-item:hover,.nav-item.router-link-active { color:var(--color-primary); }
.outlet { color:var(--color-danger); }
.header-search { width:clamp(105px,9vw,130px); flex:none; }
.header-actions,.compact { display:flex; align-items:center; gap:8px; }
.compact { display:none; }
.bag { position:relative; }
.bag span { color:white; background:#168746; position:absolute; min-width:17px; height:17px; border-radius:50%; font-size:10px; top:-3px; right:-4px; display:grid; place-items:center; }
.mobile-categories { display:grid; gap:12px; }
.mobile-categories details { border-bottom:1px solid var(--color-border); padding-bottom:8px; }
.mobile-categories a { display:block; padding:6px; }
@media(max-width:1319px) { .desktop-nav,.header-search { display:none } .compact { display:flex } .bar { justify-content:space-between } }
@media(max-width:700px) { .utility { justify-content:center; padding:0; font-size:10px; min-height:36px } .utility a,.header-favorite { display:none } .bar { gap:7px; min-height:66px; padding:0 10px; } .header-actions,.compact { gap:4px } .bar .circle-button { width:37px; height:37px } .bar .brand { font-size:clamp(24px,8.8vw,38px) } }
</style>
