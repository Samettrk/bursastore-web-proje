import { computed, onMounted, toValue, watch } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

const storageKey = 'bursa-course:recent-products'
const limit = 6

export function useRecentlyViewed(productId: MaybeRefOrGetter<number | undefined>) {
  const viewed = useState<number[]>(storageKey, () => [])
  const restored = useState(storageKey + ':restored', () => false)

  onMounted(() => {
    if (restored.value) return
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? '[]')
      if (Array.isArray(saved)) {
        viewed.value = [...new Set(saved.filter((id): id is number =>
          typeof id === 'number' && Number.isSafeInteger(id) && id > 0
        ))].slice(0, limit + 1)
      }
    } catch { /* Keep the in-memory list when storage is unavailable. */ }
    restored.value = true
  })

  watch([restored, () => toValue(productId)], ([ready, id]) => {
    if (!ready || id === undefined) return
    viewed.value = [id, ...viewed.value.filter(previous => previous !== id)].slice(0, limit + 1)
    try { sessionStorage.setItem(storageKey, JSON.stringify(viewed.value)) }
    catch { /* The current tab can still use the in-memory list. */ }
  }, { immediate:true })

  return computed(() => viewed.value.filter(id => id !== toValue(productId)).slice(0, limit))
}
