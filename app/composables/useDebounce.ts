import { shallowRef, watch } from 'vue'
import type { Ref } from 'vue'

export function useDebounce<T>(source: Ref<T>, delay = 230) {
  const value = shallowRef<T>(source.value)
  watch(source, (next, _previous, cleanup) => {
    const timer = setTimeout(() => { value.value = next }, delay)
    cleanup(() => clearTimeout(timer))
  })
  return value
}
