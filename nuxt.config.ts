export default defineNuxtConfig({
  compatibilityDate: '2026-12-18',
  srcDir: 'app/',
  serverDir: 'server/',
  modules: ['@pinia/nuxt'],
  typescript: { strict: true },
  runtimeConfig: { catalogOrigin: 'http://127.0.0.1:3001', public: { firebase: { mode: 'local', apiKey: '', authDomain: '', projectId: '', appId: '', authEmulator: 'http://127.0.0.1:9099', firestoreEmulator: '127.0.0.1:8080' } } },
  devtools: { enabled: false },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['@fontsource-variable/manrope', '@fontsource/bebas-neue', '~/assets/css/variables.css', '~/assets/css/base.css', '~/assets/css/shop.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'BursaStore Demo',
      meta: [
        { name: 'description', content: 'Yeşil beyaz taraftar ürünlerini keşfedin. Eğitim amaçlı mağaza demosu.' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#169247' }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  }
})
