import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<number[]>([])
  const has = (id: number) => ids.value.includes(id)
  function toggle(id: number) {
    ids.value = has(id) ? ids.value.filter(item => item !== id) : [id, ...ids.value]
    return has(id)
  }
  return { ids, has, toggle }
})
