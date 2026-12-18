import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Category } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  let request: Promise<Category[]> | undefined
  async function load() {
    if (categories.value.length) return categories.value
    request ??= useRequestFetch()<Category[]>('/api/categories').finally(() => { request = undefined })
    categories.value = await request
    return categories.value
  }
  return { categories, load }
})
