<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ProductCard } from '~/types/catalog'
const ui = useUiStore()
const auth = useAuthStore()
const catalog = useCatalogStore()
const basket = useCartStore()
const query = ref('')
const debounced = useDebounce(query)
const suggestUrl = computed(() => '/api/suggestions?q=' + encodeURIComponent(debounced.value))
const { data: found, execute } = useFetch<{ items: ProductCard[] }>(suggestUrl, { immediate:false, watch:false, server:false })
const focused = ref(false)
const notice = ref(true)
watch(debounced, value => { if (value.trim().length > 1) void execute() })

function search(value: string) {
  focused.value = false
  ui.show(null)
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
        <NuxtLink to="/" class="brand" aria-label="BursaStore Demo anasayfa"><BaseLogo /></NuxtLink>
        <nav aria-label="Kategoriler" class="desktop-nav">
          <div v-for="category in catalog.categories" :key="category.slug" class="nav-item">
            <NuxtLink :to="'/kategori/' + category.slug" :class="{ outlet: category.slug === 'outlet' }">{{ category.name }}</NuxtLink>
            <div v-if="category.children?.length" class="mega">
              <NuxtLink :to="'/kategori/' + category.slug"><strong>Tüm {{ category.title }} Ürünleri</strong></NuxtLink>
              <NuxtLink v-for="child in category.children" :key="child.slug" :to="'/kategori/' + category.slug + '/' + child.slug">{{ child.name }}</NuxtLink>
            </div>
          </div>
        </nav>
        <div class="header-search" @focusin="focused = true" @focusout="focused = ($event.currentTarget as HTMLElement).contains($event.relatedTarget as Node | null)">
          <SearchBox v-model="query" :suggestions="focused ? found?.items ?? [] : []" @search="search" />
        </div>
        <div class="header-actions">
          <button class="circle-button" type="button" :aria-label="auth.profile ? 'Hesabım' : 'Üye girişi'" @click="account"><BaseIcon name="user" /></button>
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
    <ShopDialog v-if="ui.overlay === 'search'" title="Ürün ara" @close="ui.show(null)"><SearchBox v-model="query" :suggestions="found?.items" @search="search" /></ShopDialog>
  </header>
</template>
<style scoped>
.store-header { padding-bottom:10px; position:relative; z-index:30; }
.demo-strip { background:#0b5537; color:white; display:flex; align-items:center; justify-content:center; gap:9px; min-height:30px; padding:4px 38px; text-align:center; font-size:12px; margin:0; position:relative }
.demo-strip button { color:inherit; background:none; border:0; position:absolute; right:8px; top:50%; transform:translateY(-50%); padding:3px; }
.utility { display:flex; align-items:center; justify-content:space-between; min-height:50px; padding-inline:40px; font-size:12px }
.utility p,.utility a { display:flex; align-items:center; gap:8px; }
.bar { min-height:var(--header-height); background:white; border-radius:70px; box-shadow:var(--shadow-sm); display:flex; align-items:center; gap:14px; padding:0 clamp(12px,3vw,44px); }
.brand { flex:none; white-space:nowrap; }
.desktop-nav { display:flex; justify-content:space-between; align-items:stretch; flex:1; align-self:stretch; gap:7px; font-size:clamp(9px,.77vw,12px); font-weight:800; }
.nav-item { position:relative; display:flex; align-items:center; text-align:center; line-height:1.22; }
.nav-item a:hover,.nav-item a.router-link-active { color:var(--color-primary); }
.outlet { color:var(--color-danger); }
.mega { display:none; position:absolute; min-width:185px; top:100%; left:-9px; z-index:51; background:white; box-shadow:var(--shadow-md); text-align:left; border-radius:12px; border:1px solid var(--color-border); padding:8px; }
.nav-item:hover .mega,.nav-item:focus-within .mega { display:grid; }
.mega a { padding:9px; }
.header-search { width:clamp(115px,10.5vw,155px); flex:none; }
.header-actions,.compact { display:flex; align-items:center; gap:8px; }
.compact { display:none; }
.bag { position:relative; }
.bag span { color:white; background:#168746; position:absolute; min-width:17px; height:17px; border-radius:50%; font-size:10px; top:-3px; right:-4px; display:grid; place-items:center; }
.mobile-categories { display:grid; gap:12px; }
.mobile-categories details { border-bottom:1px solid var(--color-border); padding-bottom:8px; }
.mobile-categories a { display:block; padding:6px; }
@media(max-width:1190px) { .desktop-nav,.header-search { display:none } .compact { display:flex } .bar { justify-content:space-between } }
@media(max-width:700px) { .utility { justify-content:center; padding:0; font-size:10px; min-height:36px } .utility a,.header-favorite { display:none } .bar { gap:7px; min-height:66px; padding:0 10px; } .header-actions,.compact { gap:4px } .bar .circle-button { width:37px; height:37px } .brand :deep(.logo) { font-size:clamp(24px,8.8vw,38px) } }
</style>
