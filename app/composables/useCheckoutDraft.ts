import { computed } from 'vue'
import type { Address, CheckoutDraft, ShippingOption } from '~/types/customer'
export const shippingOptions: ShippingOption[] = [
  { id:'yurtici',name:'Yurtiçi Kargo',price:115,estimate:'1–3 iş günü' },
  { id:'pickup',name:'Mağazadan teslim',price:0,estimate:'1 iş günü' }
]
export function useCheckoutDraft() {
  const address = useState<Address | null>('checkoutAddress', () => null)
  const billingAddressId = useState<string>('checkoutBillingAddressId', () => '')
  const shipping = useState<ShippingOption | null>('checkoutShipping', () => null)
  const note = useState<string>('checkoutNote', () => '')
  const auth = useAuthStore()
  const billingAddress = computed(() => auth.addresses.find(item => item.id === billingAddressId.value))
  const needsAddress = computed(() => !address.value || Boolean(billingAddressId.value && !billingAddress.value))
  const key = () => 'checkout:' + (auth.profile?.id ?? 'guest')
  function restore() {
    const data = readLocal<CheckoutDraft>(key(), {address:null,shipping:null})
    address.value = auth.addresses.find(item => item.id === data.address?.id) ?? null
    billingAddressId.value = data.billingAddressId ?? ''
    const sameDestination = address.value && address.value.city.toLocaleLowerCase('tr') === data.address?.city.toLocaleLowerCase('tr')
      && address.value.district.toLocaleLowerCase('tr') === data.address?.district.toLocaleLowerCase('tr')
    shipping.value = sameDestination && shippingOptions.some(option => option.id === data.shipping?.id) ? data.shipping : null
    note.value = data.note ?? ''
  }
  function setAddress(value: Address, message = '', billingId = '') {
    address.value = value
    billingAddressId.value = billingId
    shipping.value = null
    note.value = message.trim().slice(0,200)
    save()
  }
  function setShipping(value: ShippingOption) { shipping.value = value; save() }
  function save() { writeLocal<CheckoutDraft>(key(), {address:address.value,shipping:shipping.value,billingAddressId:billingAddressId.value,note:note.value}) }
  function clear() { address.value = null; billingAddressId.value = ''; shipping.value = null; note.value = ''; save() }
  return { address, billingAddress, billingAddressId, needsAddress, shipping, note, restore, setAddress, setShipping, clear }
}
