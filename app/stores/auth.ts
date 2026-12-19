import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { demoOrder } from '~/data/demo-order'
import type { Address, Credentials, Order, Registration, UserProfile } from '~/types/customer'
import type { AccountDriver, CustomerData, Identity } from '~/types/session'
import { demoAccountDriver, demoCredentials } from '~/utils/demo-account'

const guestCart: CustomerData['cart'] = { lines: [], coupon: '', giftWrap: false }
function afterOrder(basket: CustomerData['cart'], order: Order): CustomerData['cart'] {
  const quantities = new Map(order.lines.map(line => [line.key, line.quantity]))
  const lines = basket.lines.flatMap(line => {
    const quantity = line.quantity - (quantities.get(line.key) ?? 0)
    return quantity > 0 ? [{ ...line, quantity }] : []
  })
  return lines.length ? { ...basket, lines } : guestCart
}
const accountDefaults = (identity: Identity): UserProfile => ({
  id: identity.id, email: identity.email, firstName: identity.firstName ?? '', lastName: identity.lastName ?? '',
  phone: '', birthDate: '', permissions: { email: false, sms: false }
})

export const useAuthStore = defineStore('auth', () => {
  const profile = ref<UserProfile | null>(null)
  const addresses = ref<Address[]>([])
  const ready = ref(false)
  const mode = ref('local')
  const failure = ref('')
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const orders = useOrdersStore()
  let driver: AccountDriver = demoAccountDriver()
  let initialization: Promise<void> | undefined
  let syncing = false
  let activeIdentity: string | undefined
  let queue = Promise.resolve()
  let orderPending = false

  function setDriver(next: AccountDriver, nextMode: string) { driver = next; mode.value = nextMode }
  function setGuest() {
    activeIdentity = undefined
    profile.value = null
    addresses.value = []
    orders.orders = []
    orders.reviews = []
    const saved = readLocal('guest-cart', guestCart)
    cart.lines = [...saved.lines]
    cart.coupon = saved.coupon
    cart.giftWrap = saved.giftWrap
    favorites.ids = readLocal<number[]>('guest-favorites', [])
  }

  async function attach(identity: Identity, mergeGuest: boolean) {
    const stored = await driver.load(identity)
    const incoming = stored.cart ?? guestCart
    const visitor = mergeGuest ? [...cart.lines] : []
    const visitorFavorites = mergeGuest ? [...favorites.ids] : []
    const visitorCoupon = mergeGuest ? cart.coupon : ''
    const visitorGiftWrap = mergeGuest && cart.giftWrap
    syncing = true
    try {
      activeIdentity = identity.id
      profile.value = { ...accountDefaults(identity), ...stored.profile, id: identity.id, email: identity.email }
      addresses.value = stored.addresses ?? []
      orders.orders = stored.orders ?? []
      orders.reviews = stored.reviews ?? []
      cart.lines = [...incoming.lines, ...visitor.filter(line => !incoming.lines.some(other => other.key === line.key))]
      cart.coupon = incoming.coupon || visitorCoupon
      cart.giftWrap = incoming.giftWrap || visitorGiftWrap
      favorites.ids = [...new Set([...(stored.favorites ?? []), ...visitorFavorites])]
      if (mergeGuest) {
        writeLocal('guest-cart', guestCart)
        writeLocal('guest-favorites', [])
      }
    } finally { syncing = false }
    persist()
  }

  async function init() {
    if (!import.meta.client || ready.value) return
    initialization ??= (async () => {
      try {
        const user = await driver.restore()
        if (user) await attach(user, false)
        else setGuest()
      } catch { failure.value = 'Oturum verisi yüklenemedi.'; setGuest() }
      finally { ready.value = true; cart.ready = true }
    })()
    await initialization
  }

  function persist() {
    if (syncing) return
    if (!profile.value) {
      if (ready.value && import.meta.client) {
        writeLocal('guest-cart', currentBasket())
        writeLocal('guest-favorites', favorites.ids)
      }
      return
    }
    const id = activeIdentity
    queue = queue.then(async () => {
      if (profile.value && activeIdentity === id) {
        await driver.write(snapshot(profile.value))
        failure.value = ''
      }
    }).catch(() => { failure.value = 'Hesap değişiklikleri kaydedilemedi.' })
  }

  function currentBasket(): CustomerData['cart'] {
    return { lines: cart.lines, coupon: cart.coupon, giftWrap: cart.giftWrap }
  }

  function snapshot(user: UserProfile): CustomerData {
    return JSON.parse(JSON.stringify({
      profile:user, addresses:addresses.value, cart:currentBasket(), favorites:favorites.ids,
      orders:orders.orders, reviews:orders.reviews
    })) as CustomerData
  }

  async function placeOrder(details: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order | null> {
    const id = activeIdentity
    if (!profile.value || !id || orderPending) return null
    orderPending = true
    const order = orders.createOrder(details)
    const saved = queue.then(async () => {
      if (!profile.value || activeIdentity !== id) return null
      const data = snapshot(profile.value)
      await driver.write({ ...data, orders:[order, ...data.orders], cart:afterOrder(data.cart, order) })
      if (activeIdentity !== id) return null
      const basket = afterOrder(currentBasket(), order)
      syncing = true
      try {
        orders.orders = [order, ...orders.orders]
        cart.lines = basket.lines
        cart.coupon = basket.coupon
        cart.giftWrap = basket.giftWrap
        failure.value = ''
      } finally { syncing = false }
      return order
    }).catch(() => {
      failure.value = 'Sipariş kaydedilemedi.'
      return null
    }).finally(() => { orderPending = false })
    queue = saved.then(() => undefined)
    return saved
  }

  async function login(data: Credentials) {
    await init()
    await attach(await driver.login({ ...data, email: data.email.trim().toLowerCase() }), !profile.value)
  }
  async function register(data: Registration) {
    await init()
    await attach(await driver.register({ ...data, email: data.email.trim().toLowerCase() }), !profile.value)
  }
  async function loginDemo() {
    try { await login(demoCredentials) }
    catch {
      try { await register({ ...demoCredentials, firstName: 'Deniz', lastName: 'Örnek', terms: true }) }
      catch { await login(demoCredentials) }
    }
    if (!addresses.value.length) saveAddress({ id: '', title: 'Ev', name: 'Deniz Örnek', phone: '5550000000', city: 'Bursa', district: 'Osmangazi', street: 'Örnek Mahallesi 1. Sokak No 1', isDefault: true })
    const address = addresses.value[0]
    if (address && !orders.get('BS-DEMO-001')) orders.orders = [demoOrder(address), ...orders.orders]
  }
  async function logout() {
    await queue
    await driver.logout()
    syncing = true
    try { setGuest() } finally { syncing = false }
  }
  async function updateProfile(details: Pick<UserProfile, 'firstName' | 'lastName' | 'phone' | 'birthDate' | 'permissions'>) {
    if (!profile.value) return false
    const id = profile.value.id
    profile.value = { ...profile.value, ...details }
    await queue
    return profile.value?.id === id && !failure.value
  }
  function saveAddress(address: Address) {
    const id = address.id || crypto.randomUUID()
    const rest = addresses.value.filter(item => item.id !== id).map(item => address.isDefault ? { ...item, isDefault: false } : item)
    addresses.value = [...rest, { ...address, id, isDefault: address.isDefault || !rest.some(item => item.isDefault) }]
  }
  function removeAddress(id: string) {
    addresses.value = addresses.value.filter(item => item.id !== id)
    const first = addresses.value[0]
    if (first && !addresses.value.some(address => address.isDefault)) first.isDefault = true
  }
  async function deleteAccount(password: string) {
    await queue
    await driver.remove(password)
    syncing = true
    try { setGuest() } finally { syncing = false }
  }
  watch([profile, addresses, () => cart.lines, () => cart.coupon, () => cart.giftWrap, () => favorites.ids, () => orders.orders, () => orders.reviews], persist, { deep: true, flush: 'sync' })
  return {
    profile, addresses, ready, mode, failure, init, setDriver, login, register, loginDemo, logout, updateProfile, placeOrder, saveAddress,
    removeAddress, deleteAccount, reset: (email: string) => driver.reset(email),
    completeReset: (email: string, code: string, next: string) => driver.completeReset?.(email, code, next), password: (current: string, next: string) => driver.password(current, next)
  }
})
