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
  const subtotal = computed(() => lines.value.reduce((total, line) => total + lineTotal(line.product.price, line.quantity, Boolean(line.personalization)), 0))
  const discount = computed(() => {
    const offer = demoGiftCodes.find(item => item.code === coupon.value)
    if (!offer || subtotal.value < offer.minimum) return 0
    return offer.amount || Math.round(subtotal.value * offer.rate * 100) / 100
  })
  const total = computed(() => subtotal.value - discount.value + (giftWrap.value ? 49 : 0))
  const shippingRemaining = computed(() => Math.max(0, Math.round((3500 - subtotal.value + discount.value) * 100) / 100))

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

  function quantityLimit(line: CartItem) {
    const otherQuantity = lines.value.filter(item => item.key !== line.key && item.product.id === line.product.id && item.size === line.size).reduce((sum, item) => sum + item.quantity, 0)
    return Math.max(1, line.max - otherQuantity)
  }

  function mergeGuestLines(saved: CartItem[], visitor: CartItem[]) {
    const merged = [...saved]
    for (const line of visitor) {
      const used = merged.filter(item => item.product.id === line.product.id && item.size === line.size)
        .reduce((sum, item) => sum + item.quantity, 0)
      const quantity = Math.min(line.quantity, line.max - used)
      if (quantity <= 0) continue
      const index = merged.findIndex(item => item.key === line.key)
      if (index === -1) merged.push({ ...line, quantity })
      else merged[index] = { ...line, quantity: merged[index]!.quantity + quantity }
    }
    return merged
  }
  function update(key: string, quantity: number) {
    const line = lines.value.find(item => item.key === key)
    if (!line || !Number.isInteger(quantity) || quantity < 1) return
    if (quantity <= quantityLimit(line)) line.quantity = quantity
  }
  function remove(key: string) { lines.value = lines.value.filter(line => line.key !== key) }
  function clear() { lines.value = []; coupon.value = ''; giftWrap.value = false }
  function applyCoupon(value: string) {
    const code = value.trim().toUpperCase()
    const offer = demoGiftCodes.find(item => item.code === code)
    if (!offer || subtotal.value < offer.minimum) return false
    coupon.value = code
    return true
  }
  return { lines, coupon, giftWrap, ready, count, subtotal, discount, total, shippingRemaining, quantityLimit, mergeGuestLines, add, update, remove, clear, applyCoupon }
})
