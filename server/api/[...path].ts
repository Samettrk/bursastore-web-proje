export default defineEventHandler(event => {
  const origin = useRuntimeConfig(event).catalogOrigin || 'http://127.0.0.1:3001'
  const { pathname, search } = getRequestURL(event)
  return proxyRequest(event, new URL(pathname + search, origin).href)
})
