export default defineNuxtRouteMiddleware(async to => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (auth.profile) return navigateTo(safeRedirect(to.query.next))
})
