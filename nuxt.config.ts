export default defineNuxtConfig({
  compatibilityDate: '2026-12-18',
  srcDir: 'app/',
  dir: { public: '../public' },
  serverDir: 'server/',
  modules: ['@pinia/nuxt'],
  typescript: { strict: true },
  runtimeConfig: { catalogOrigin: 'http://127.0.0.1:3001', public: { firebase: { mode: 'local', apiKey: '', authDomain: '', projectId: '', appId: '', authEmulator: 'http://127.0.0.1:9099', firestoreEmulator: '127.0.0.1:8080' } } },
  routeRules: {
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/markalar': { ssr: true },
    '/markalar/**': { ssr: true },
    '/koleksiyon/**': { ssr: true },
    '/en-cok-satanlar': { ssr: true },
    '/katalog-arsivi': { ssr: true },
    '/magazalarimiz': { ssr: true },
    '/kargom-nerede': { ssr: true },
    '/giris': { ssr: true },
    '/uye-ol': { ssr: true },
    '/sifremi-unuttum': { ssr: true },
    '/hakkimizda': { prerender: true },
    '/sik-sorulan-sorular': { prerender: true },
    '/bize-ulasin': { prerender: true },
    '/gizlilik-ve-guvenlik': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/uyelik-sozlesmesi': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/mesafeli-satis-sozlesmesi': { prerender: true },
    '/siparis-ve-teslimat': { prerender: true },
    '/kvkk': { prerender: true },
    '/sepet': { ssr: false },
    '/siparis/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/favorilerim': { ssr: false }
  },
  nitro: { prerender: { crawlLinks: false, failOnError: true } },
  hooks: {
    'nitro:init'(nitro) {
      // Sunucu çıktısında kimlik sayfaları çalışma anındaki Firebase ayarlarını alır.
      if (nitro.options.static) nitro.options.prerender.routes.push('/giris', '/uye-ol', '/sifremi-unuttum')
    }
  },
  devtools: { enabled: false },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['@fontsource-variable/manrope', '@fontsource/bebas-neue', '~/assets/css/variables.css', '~/assets/css/base.css', '~/assets/css/shop.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'BursaStore Demo',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [
        { name: 'description', content: 'Yeşil beyaz taraftar ürünlerini keşfedin. Eğitim amaçlı mağaza demosu.' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#169247' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  }
})
