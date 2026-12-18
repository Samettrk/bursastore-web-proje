export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await useAuthStore().init()
  if (!useCartStore().count) return navigateTo('/sepet')
})
