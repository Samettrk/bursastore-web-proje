import { computed } from 'vue'
import type { Address, CheckoutDraft } from '~/types/customer'
export function useCheckoutDraft() {
  const address = useState<Address | null>('checkoutAddress', () => null)
  const billingAddressId = useState<string>('checkoutBillingAddressId', () => '')
  const shippingId = useState('checkoutShippingId', () => '')
  const note = useState<string>('checkoutNote', () => '')
  const auth = useAuthStore()
  const cart = useCartStore()
  const options = computed(() => address.value ? deliveryOptions(address.value, cart.count, !cart.shippingRemaining) : [])
  const shipping = computed(() => options.value.find(option => option.id === shippingId.value) ?? null)
  const billingAddress = computed(() => auth.addresses.find(item => item.id === billingAddressId.value))
  const needsAddress = computed(() => !address.value || Boolean(billingAddressId.value && !billingAddress.value))
  const key = () => 'checkout:' + (auth.profile?.id ?? 'guest')
  function restore() {
    const data = readLocal<CheckoutDraft>(key(), {address:null,shipping:null})
    address.value = auth.addresses.find(item => item.id === data.address?.id) ?? null
    billingAddressId.value = data.billingAddressId ?? ''
    shippingId.value = address.value && data.address && sameShippingDestination(address.value, data.address)
      ? data.shipping?.id ?? '' : ''
    note.value = data.note ?? ''
  }
  function setAddress(value: Address, message = '', billingId = '') {
    address.value = value
    billingAddressId.value = billingId
    shippingId.value = ''
    note.value = message.trim().slice(0,200)
    save()
  }
  function setShipping(id: string) { shippingId.value = id; save() }
  function save() { writeLocal<CheckoutDraft>(key(), {address:address.value,shipping:shipping.value,billingAddressId:billingAddressId.value,note:note.value}) }
  function clear() { address.value = null; billingAddressId.value = ''; shippingId.value = ''; note.value = ''; save() }
  return { address, billingAddress, billingAddressId, needsAddress, options, shipping, note, restore, setAddress, setShipping, clear }
}
