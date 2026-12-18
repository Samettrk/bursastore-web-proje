import { defineStore } from 'pinia'
import type { CartItem, Personalization } from '../types/customer'
import type { Product } from '../types/catalog'
import { computed, ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartItem[]>([])
  const coupon = ref('')
  const giftWrap = ref(false)
  const ready = ref(false)
  const count = computed(() => lines.value.reduce((total, line) => total + line.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((total, line) => total + (line.product.price + (line.personalization ? 249 : 0)) * line.quantity, 0))
  const discount = computed(() => coupon.value === 'BURSA10' ? Math.round(subtotal.value * 10) / 100 : coupon.value === 'TIMSAH100' && subtotal.value >= 1000 ? 100 : 0)
  const total = computed(() => subtotal.value - discount.value + (giftWrap.value ? 49 : 0))

  function add(product: Product, size: string, quantity: number, personalization: Personalization | null = null) {
    const max = product.sizes.length ? product.sizes.find(s => s.label === size)?.stock ?? 0 : product.stock
    const key = JSON.stringify([product.id, size, personalization?.name ?? '', personalization?.number ?? ''])
    const existing = lines.value.find(line => line.key === key)
    const used = lines.value.filter(line => line.product.id === product.id && line.size === size).reduce((sum, line) => sum + line.quantity, 0)
    if (!Number.isInteger(quantity) || quantity < 1 || quantity + used > max) return false
    if (existing) existing.quantity += quantity
    else {
      const { id, slug, name, price, images, color } = product
      lines.value.push({ key, product: { id, slug, name, price, images, color }, size, quantity, max, personalization })
    }
    return true
  }

  function update(key: string, quantity: number) {
    const line = lines.value.find(item => item.key === key)
    if (!line || !Number.isInteger(quantity) || quantity < 1) return
    const otherQuantity = lines.value.filter(item => item.key !== key && item.product.id === line.product.id && item.size === line.size).reduce((sum, item) => sum + item.quantity, 0)
    if (otherQuantity + quantity <= line.max) line.quantity = quantity
  }
  function remove(key: string) { lines.value = lines.value.filter(line => line.key !== key) }
  function clear() { lines.value = []; coupon.value = ''; giftWrap.value = false }
  function applyCoupon(value: string) {
    const code = value.trim().toUpperCase()
    if (!['BURSA10', 'TIMSAH100'].includes(code)) return false
    if (code === 'TIMSAH100' && subtotal.value < 1000) return false
    coupon.value = code
    return true
  }
  return { lines, coupon, giftWrap, ready, count, subtotal, discount, total, add, update, remove, clear, applyCoupon }
})
