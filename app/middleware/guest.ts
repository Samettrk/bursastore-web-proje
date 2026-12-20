export default defineNuxtRouteMiddleware(async to => {
  if (import.meta.server) return
  const auth = useAuthStore()
  const nuxtApp = useNuxtApp()
  if (nuxtApp.isHydrating && nuxtApp.payload.serverRendered) {
    const router = useRouter()
    onNuxtReady(async () => {
      await auth.init()
      const current = router.currentRoute.value
      if (auth.profile && current.path === to.path) await router.replace(safeRedirect(current.query.next))
    })
    return
  }
  await auth.init()
  if (auth.profile) return navigateTo(safeRedirect(to.query.next))
})
