import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { demoOrder } from '~/data/demo-order'
import type { Address, Credentials, CustomerReview, Order, Registration, StockAlert, SupportTicket, UserProfile } from '~/types/customer'
import type { AccountDriver, CustomerData, FavoriteChanges, Identity } from '~/types/session'
import type { PageResult, ProductCard } from '~/types/catalog'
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
  const supportTickets = ref<SupportTicket[]>([])
  const stockAlerts = ref<StockAlert[]>([])
  const ready = ref(false)
  const mode = ref('local')
  const restoreError = ref('')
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
    supportTickets.value = []
    stockAlerts.value = []
    orders.orders = []
    orders.reviews = []
    const saved = readLocal('guest-cart', guestCart)
    cart.lines = [...saved.lines]
    cart.coupon = saved.coupon
    cart.giftWrap = saved.giftWrap
    favorites.ids = readLocal<number[]>('guest-favorites', [])
    void refreshProducts()
  }

  // Kayıtlı satırlar ürünün kopyasını taşır. Katalogda ad, adres veya fiyat değişince ürün numarasına göre yenilenir.
  async function refreshProducts() {
    const uid = activeIdentity
    const ids = [...new Set([...cart.lines, ...orders.orders.flatMap(order => order.lines)].map(line => line.product.id))]
    if (!ids.length) return
    // Katalog yanıt vermezse kayıtlı bilgiler kullanılır.
    const result = await $fetch<PageResult<ProductCard>>('/api/products', { query:{ ids:ids.join(','), limit:ids.length } }).catch(() => null)
    if (!result || uid !== activeIdentity) return
    const current = new Map(result.items.map(item => [item.id, item]))
    const changed = new Set<'cart' | 'orders'>()
    syncing = true
    try {
      for (const { product } of cart.lines) {
        const item = current.get(product.id)
        if (!item || (item.slug === product.slug && item.name === product.name && item.price === product.price)) continue
        Object.assign(product, { slug:item.slug, name:item.name, price:item.price, color:item.color, images:[item.image] })
        changed.add('cart')
      }
      // Geçmiş siparişte satın alınan ad ve fiyat korunur, yalnızca bağlantı ve görsel güncellenir.
      for (const { product } of orders.orders.flatMap(order => order.lines)) {
        const item = current.get(product.id)
        if (!item || item.slug === product.slug) continue
        Object.assign(product, { slug:item.slug, images:[item.image] })
        changed.add('orders')
      }
    } finally { syncing = false }
    if (changed.size) persist(...changed)
  }

  async function attach(identity: Identity, mergeGuest: boolean, registration?: Registration) {
    const stored = await driver.load(identity)
    const incoming = stored.cart ?? guestCart
    const savedFavorites = stored.favorites ?? []
    const visitor = mergeGuest ? [...cart.lines] : []
    const mergedLines = cart.mergeGuestLines(incoming.lines, visitor)
    const mergedCart = mergedLines.length !== incoming.lines.length
      || mergedLines.some((line, index) => line !== incoming.lines[index])
    const visitorFavorites = mergeGuest ? [...favorites.ids] : []
    const visitorCoupon = mergeGuest ? cart.coupon : ''
    const visitorGiftWrap = mergeGuest && cart.giftWrap
    syncing = true
    try {
      activeIdentity = identity.id
      const defaults = accountDefaults(identity)
      profile.value = { ...defaults, ...stored.profile, id: identity.id, email: identity.email }
      if (registration && !stored.profile) {
        profile.value.phone = registration.phone ?? defaults.phone
        profile.value.birthDate = registration.birthDate ?? defaults.birthDate
        profile.value.permissions = registration.permissions ?? defaults.permissions
      }
      addresses.value = stored.addresses ?? []
      supportTickets.value = stored.supportTickets ?? []
      stockAlerts.value = stored.stockAlerts ?? []
      orders.orders = stored.orders ?? []
      orders.reviews = stored.reviews ?? []
      cart.lines = mergedLines
      cart.coupon = incoming.coupon || visitorCoupon
      cart.giftWrap = incoming.giftWrap || visitorGiftWrap
      favorites.ids = [...new Set([...savedFavorites, ...visitorFavorites])]
      if (mergeGuest) {
        writeLocal('guest-cart', guestCart)
      }
    } finally { syncing = false }
    restoreError.value = ''
    const changed: (keyof Omit<CustomerData, 'favorites'>)[] = []
    if (!stored.profile || stored.profile.email !== identity.email || stored.profile.id !== identity.id) changed.push('profile')
    if (mergedCart || cart.coupon !== incoming.coupon || cart.giftWrap !== incoming.giftWrap) changed.push('cart')
    if (changed.length) persist(...changed)
    if (visitorFavorites.length) {
      const added = visitorFavorites.filter(id => !savedFavorites.includes(id))
      if (added.length) persistFavorites(identity.id, { added, removed: [] }, () => writeLocal('guest-favorites', []))
      else writeLocal('guest-favorites', [])
    }
    void refreshProducts()
  }

  async function init() {
    if (!import.meta.client || ready.value) return
    initialization ??= (async () => {
      try {
        const user = await driver.restore()
        if (user) await attach(user, false)
        else setGuest()
      } catch { restoreError.value = 'Oturum verisi yüklenemedi.'; setGuest() }
      finally { ready.value = true; cart.ready = true }
    })()
    await initialization
  }

  function persist(...fields: (keyof Omit<CustomerData, 'favorites'>)[]) {
    if (syncing) return
    if (!profile.value) {
      if (ready.value && import.meta.client) {
        writeLocal('guest-cart', currentBasket())
      }
      return
    }
    const id = activeIdentity
    if (!id) return
    queue = queue.then(async () => {
      if (profile.value && activeIdentity === id) {
        const data = snapshot(profile.value)
        await driver.write(id, Object.fromEntries(fields.map(field => [field, data[field]])))
        failure.value = ''
      }
    }).catch(() => { failure.value = 'Hesap değişiklikleri kaydedilemedi.' })
  }

  function persistFavorites(uid: string, changes: FavoriteChanges, afterSave?: () => void) {
    queue = queue.then(async () => {
      if (activeIdentity !== uid) return
      await driver.updateFavorites(uid, changes)
      if (activeIdentity !== uid) return
      afterSave?.()
      failure.value = ''
    }).catch(() => { failure.value = 'Favoriler kaydedilemedi.' })
  }

  function currentBasket(): CustomerData['cart'] {
    return { lines: cart.lines, coupon: cart.coupon, giftWrap: cart.giftWrap }
  }

  function snapshot(user: UserProfile): CustomerData {
    return JSON.parse(JSON.stringify({
      profile:user, addresses:addresses.value, cart:currentBasket(), favorites:favorites.ids,
      orders:orders.orders, reviews:orders.reviews, supportTickets:supportTickets.value, stockAlerts:stockAlerts.value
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
      await driver.write(id, { orders:[order, ...data.orders], cart:afterOrder(data.cart, order) })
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
    await attach(await driver.register({ ...data, email: data.email.trim().toLowerCase() }), !profile.value, data)
    await queue
  }
  async function loginDemo() {
    try { await login(demoCredentials) }
    catch {
      try { await register({ ...demoCredentials, firstName: 'Deniz', lastName: 'Örnek', terms: true }) }
      catch { await login(demoCredentials) }
    }
    if (!addresses.value.length) await saveAddress({ id: '', title: 'Ev', name: 'Deniz Örnek', phone: '5550000000', city: 'Bursa', district: 'Osmangazi', street: 'Örnek Mahallesi 1. Sokak No 1', isDefault: true })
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
    return commitAccountChange('profile', current => ({ ...current, ...details }),
      value => { profile.value = value }, 'Profil değişiklikleri kaydedilemedi.')
  }
  function commitAccountChange<Field extends keyof Omit<CustomerData, 'favorites'>>(field: Field, update: (current: CustomerData[Field]) => CustomerData[Field], apply: (value: CustomerData[Field]) => void, errorMessage: string) {
    const uid = activeIdentity
    const saved = queue.then(async () => {
      if (!uid || !profile.value || activeIdentity !== uid) return false
      const next = update(snapshot(profile.value)[field])
      await driver.write(uid, { [field]:next })
      if (activeIdentity !== uid) return false
      syncing = true
      try {
        apply(next)
        failure.value = ''
      } finally { syncing = false }
      return true
    }).catch(() => {
      failure.value = errorMessage
      return false
    })
    queue = saved.then(() => undefined)
    return saved
  }
  function commitAddresses(update: (current: Address[]) => Address[]) {
    return commitAccountChange('addresses', update, value => { addresses.value = value }, 'Adres değişiklikleri kaydedilemedi.')
  }
  function createSupportTicket(details: Omit<SupportTicket, 'id' | 'createdAt'>) {
    const ticket = { ...details, id:crypto.randomUUID(), createdAt:new Date().toISOString() }
    return commitAccountChange('supportTickets', current => [ticket, ...current],
      value => { supportTickets.value = value }, 'Destek talebi kaydedilemedi.')
  }
  function setStockAlert(alert: StockAlert, enabled: boolean) {
    return commitAccountChange('stockAlerts', current => {
      const remaining = current.filter(item => item.productId !== alert.productId || item.size !== alert.size)
      return enabled ? [alert, ...remaining] : remaining
    }, value => { stockAlerts.value = value }, 'Stok bildirimi değiştirilemedi.')
  }
  function commitReviews(update: (current: CustomerReview[]) => CustomerReview[], errorMessage: string) {
    return commitAccountChange('reviews', update, value => { orders.reviews = value }, errorMessage)
  }
  function addReview(details: Omit<CustomerReview, 'id' | 'date'>) {
    const review = { ...details, id: crypto.randomUUID(), date: new Date().toISOString() }
    return commitReviews(current => [review, ...current], 'Yorum kaydedilemedi.')
  }
  function removeReview(id: string) {
    return commitReviews(current => current.filter(review => review.id !== id), 'Yorum silinemedi.')
  }
  async function saveAddress(address: Address) {
    const id = address.id || crypto.randomUUID()
    const saved = await commitAddresses(current => {
      const rest = current.filter(item => item.id !== id).map(item => address.isDefault ? { ...item, isDefault: false } : item)
      return [...rest, { ...address, id, isDefault: address.isDefault || !rest.some(item => item.isDefault) }]
    })
    return saved ? id : null
  }
  function removeAddress(id: string) {
    return commitAddresses(current => {
      const remaining = current.filter(item => item.id !== id)
      return remaining.some(address => address.isDefault)
        ? remaining
        : remaining.map((address, index) => index === 0 ? { ...address, isDefault: true } : address)
    })
  }
  async function deleteAccount(password: string) {
    await queue
    await driver.remove(password)
    syncing = true
    try { setGuest() } finally { syncing = false }
  }
  const watchOptions = { deep:true, flush:'sync' } as const
  watch(profile, () => persist('profile'), watchOptions)
  watch(addresses, () => persist('addresses'), watchOptions)
  watch([() => cart.lines, () => cart.coupon, () => cart.giftWrap], () => persist('cart'), watchOptions)
  watch(() => favorites.ids, (current, previous) => {
    if (syncing) return
    const uid = activeIdentity
    if (!uid) {
      if (ready.value && import.meta.client) writeLocal('guest-favorites', current)
      return
    }
    const added = current.filter(id => !previous.includes(id))
    const removed = previous.filter(id => !current.includes(id))
    if (added.length || removed.length) persistFavorites(uid, { added, removed })
  }, { flush: 'sync' })
  watch(() => orders.orders, () => persist('orders'), watchOptions)
  watch(() => orders.reviews, () => persist('reviews'), watchOptions)
  return {
    profile, addresses, supportTickets, createSupportTicket, stockAlerts, setStockAlert, ready, mode, restoreError, failure, init, setDriver, login, register, loginDemo, logout, updateProfile, placeOrder, saveAddress,
    removeAddress, addReview, removeReview, deleteAccount, reset: (email: string) => driver.reset(email),
    completeReset: (email: string, code: string, next: string) => driver.completeReset?.(email, code, next), password: (current: string, next: string) => driver.password(current, next)
  }
})
