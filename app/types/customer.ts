import type { Product } from './catalog'

export type Invoice = { kind: 'individual' } | { kind: 'company'; company: string; taxOffice: string; taxNumber: string }

export interface Address {
  id: string
  title: string
  name: string
  phone: string
  country?: string
  city: string
  district: string
  street: string
  isDefault: boolean
  postalCode?: string
  invoice?: Invoice
}
export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  birthDate: string
  permissions: { email: boolean; sms: boolean }
}
export interface Credentials { email: string; password: string }
export interface Registration extends Credentials, Partial<Pick<UserProfile, 'phone' | 'birthDate' | 'permissions'>> {
  firstName: string
  lastName: string
  terms: boolean
}
export interface Personalization { name: string; number: string }
export interface CartItem {
  key: string
  product: Pick<Product, 'id' | 'slug' | 'name' | 'price' | 'images'> & { color?: string | null }
  size: string
  quantity: number
  max: number
  personalization: Personalization | null
}
export interface ShippingOption { id: string; name: string; price: number; estimate: string }
export interface CheckoutDraft { address: Address | null; shipping: ShippingOption | null; billingAddressId?: string; note?: string }
export type PaymentMethod = 'demo-card' | 'transfer' | 'cash'
export type OrderStatus = 'Hazırlanıyor' | 'Kargoda' | 'Teslim edildi' | 'İptal edildi' | 'İade talebi'
export interface Order {
  id: string
  createdAt: string
  address: Address
  billingAddress?: Address
  shipping: ShippingOption
  lines: CartItem[]
  total: number
  method: PaymentMethod
  status: OrderStatus
  note?: string
  returnReason?: string
  paymentFee?: number
  installments?: number
}
export interface CustomerReview { id: string; slug: string; name: string; rating: number; comment: string; date: string }
export interface SupportTicket { id: string; category: string; subject: string; message: string; createdAt: string }
export interface StockAlert { productId: number; slug: string; name: string; size: string }
