import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CustomerReview, Order } from '../types/customer'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const reviews = ref<CustomerReview[]>([])
  const get = (id: string) => orders.value.find(order => order.id === id)
  function place(order: Omit<Order, 'id' | 'createdAt' | 'status'>) {
    const result: Order = { ...order, id: 'BS-' + crypto.randomUUID().slice(0, 8).toUpperCase(), createdAt: new Date().toISOString(), status: 'Hazırlanıyor' }
    orders.value = [result, ...orders.value]
    return result
  }
  function cancel(id: string) {
    const order = get(id)
    if (!order || order.status !== 'Hazırlanıyor') return false
    order.status = 'İptal edildi'
    return true
  }
  function returnOrder(id: string, note: string) {
    const order = get(id)
    if (!order || order.status !== 'Teslim edildi' || note.trim().length < 5 || !order.lines.some(line => !line.personalization)) return false
    order.status = 'İade talebi'
    order.returnReason = note.trim()
    return true
  }
  function addReview(review: Omit<CustomerReview, 'id' | 'date'>) {
    reviews.value = [{ ...review, id: crypto.randomUUID(), date: new Date().toISOString() }, ...reviews.value]
  }
  return { orders, reviews, get, place, cancel, returnOrder, addReview }
})
