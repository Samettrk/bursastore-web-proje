import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { catalogQueryKeys, type CatalogChange, type PageResult, type ProductCard, type ProductQuery } from '~/types/catalog'

export async function useProductList(defaults: MaybeRefOrGetter<ProductQuery> = {}, endpoint = '/api/products') {
  const route = useRoute()
  const query = computed(() => {
    const values = Object.fromEntries(catalogQueryKeys.flatMap(key => typeof route.query[key] === 'string' && route.query[key] ? [[key, route.query[key]]] : []))
    return { ...toValue(defaults), ...values }
  })
  const result = await useFetch<PageResult<ProductCard>>(endpoint, { query, deep: false })
  function change(values: CatalogChange) {
    return navigateTo({ query: { ...route.query, page: undefined, ...values } })
  }
  return { ...result, query, change }
}
