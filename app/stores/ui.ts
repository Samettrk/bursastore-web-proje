import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import type { ProductCard } from '../types/catalog'

export type Overlay = 'menu' | 'search' | 'cart' | 'login' | 'quick' | null

export const useUiStore = defineStore('ui', () => {
  const overlay = ref<Overlay>(null)
  const preview = shallowRef<ProductCard | null>(null)
  const notice = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined

  function show(value: Overlay) { overlay.value = value }
  function quick(product: ProductCard) { preview.value = product; show('quick') }
  function notify(message: string) {
    notice.value = message
    if (timer) clearTimeout(timer)
    if (import.meta.client) timer = setTimeout(() => { notice.value = '' }, 3500)
  }
  return { overlay, preview, notice, show, quick, notify }
})
