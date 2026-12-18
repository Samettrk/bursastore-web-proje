import type { Address, ShippingOption } from '~/types/customer'
export const shippingOptions: ShippingOption[] = [
  { id:'yurtici',name:'Yurtiçi Kargo',price:115,estimate:'1–3 iş günü' },
  { id:'aras',name:'Aras Kargo',price:115,estimate:'2–4 iş günü' },
  { id:'bursa',name:'Bursa içi aynı gün',price:149.9,estimate:'Aynı gün' },
  { id:'pickup',name:'Mağazadan teslim',price:0,estimate:'1 iş günü' }
]
export function useCheckoutDraft() {
  const address = useState<Address | null>('checkoutAddress', () => null)
  const shipping = useState<ShippingOption | null>('checkoutShipping', () => null)
  const note = useState<string>('checkoutNote', () => '')
  const auth = useAuthStore()
  const key = () => 'checkout:' + (auth.profile?.id ?? 'guest')
  function restore() {
    const data = readLocal<{ address:Address|null; shipping:ShippingOption|null; note?:string }>(key(), {address:null,shipping:null})
    address.value = data.address && auth.addresses.some(item => item.id === data.address?.id) ? data.address : null
    shipping.value = address.value ? data.shipping : null
    note.value = data.note ?? ''
  }
  function setAddress(value: Address, message = '') { address.value = value; shipping.value = null; note.value = message.trim().slice(0,200); save() }
  function setShipping(value: ShippingOption) { shipping.value = value; save() }
  function save() { writeLocal(key(), {address:address.value,shipping:shipping.value,note:note.value}) }
  function clear() { address.value = null; shipping.value = null; note.value = ''; save() }
  return { address, shipping, note, restore, setAddress, setShipping, clear }
}
