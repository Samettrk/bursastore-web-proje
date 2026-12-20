export interface Variant { label: string; stock: number }
export interface Review { author: string; rating: number; date: string; comment: string }
export interface ProductCard {
  id: number
  slug: string
  name: string
  brand: string
  price: number
  oldPrice: number | null
  categories: string[]
  season: string | null
  color: string | null
  stock: number
  sizes: Variant[]
  features: string[]
  tags: string[]
  rating: number
  sales: number
  createdAt: string
  personalizable: boolean
  archive: boolean
  image: string
  hoverImage: string | null
}
export interface Product extends Omit<ProductCard, 'image' | 'hoverImage'> {
  primaryCategory: string
  description: string
  details: string[]
  images: string[]
  video?: string
  reviews: Review[]
}
export interface ColorChoice { slug: string; label: string; image: string; stock: number }
export interface CategoryChild { slug: string; name: string }
export interface Category extends CategoryChild {
  title: string
  description: string
  children?: CategoryChild[]
  image?: string
}
export interface Banner {
  id: string
  title: string
  eyebrow: string
  subtitle: string
  image: string
  to: string
  cta: string
}
export interface Brand extends CategoryChild {
  description: string
  image: string
}
export interface Campaign { id: string; title: string; to: string; wide?: boolean; perView: number; products: ProductCard[] }
export interface ProductFacets { sizes: string[]; colors: string[]; features: string[]; seasons: string[]; tags: string[] }
export interface PageResult<T> { items: T[]; total: number; page: number; limit: number; sizes: string[]; facets: ProductFacets }
export interface ProductQuery {
  category?: string
  brand?: string
  q?: string
  ids?: string
  archive?: string
  sort?: string
  size?: string
  color?: string
  feature?: string
  tag?: string
  season?: string
  available?: string
  min?: number
  max?: number
  page?: number
  limit?: number
}
export const catalogQueryKeys = ['q', 'sort', 'size', 'color', 'feature', 'tag', 'season', 'available', 'min', 'max', 'page'] as const satisfies readonly (keyof ProductQuery)[]
export type CatalogChange = Partial<Record<typeof catalogQueryKeys[number], string | undefined>>

export interface ApiError { code: string; message: string }

export interface CatalogResponses {
  '/health': { status: 'ok' }
  '/products': PageResult<ProductCard>
  '/products/:slug': Product
  '/products/:slug/colors': ColorChoice[]
  '/products/:slug/related': ProductCard[]
  '/categories': Category[]
  '/categories/:slug': Category
  '/brands': Brand[]
  '/brands/:slug': Brand
  '/brands/:slug/products': PageResult<ProductCard>
  '/campaigns': Campaign[]
  '/campaigns/:slug': Campaign
  '/banners': Banner[]
  '/home': Campaign[]
  '/search': PageResult<ProductCard>
  '/suggestions': PageResult<ProductCard>
}
