import type { Address, ShippingOption } from '~/types/customer'

export const domesticCountry = 'Türkiye'

function normalizePlace(value: string) {
  return value.trim().toLocaleLowerCase('tr')
}

export function isDomesticAddress(address: Pick<Address, 'country'>) {
  return ['türkiye', 'turkiye'].includes(normalizePlace(address.country || domesticCountry))
}

export function addressLocation(address: Address) {
  return [address.district, address.city, address.country || domesticCountry].join(' / ')
}

export function sameShippingDestination(current: Address, saved: Address) {
  return current.id === saved.id
    && normalizePlace(current.country || domesticCountry) === normalizePlace(saved.country || domesticCountry)
    && normalizePlace(current.city) === normalizePlace(saved.city)
    && normalizePlace(current.district) === normalizePlace(saved.district)
}

export function deliveryOptions(address: Address, quantity: number, domesticFree: boolean): ShippingOption[] {
  if (!isDomesticAddress(address)) {
    return [{
      id:'yurtdisi', name:'Yurt Dışı Kargo', price:590 + Math.max(0, quantity - 1) * 120, estimate:'5–12 iş günü'
    }]
  }
  return [
    { id:'yurtici', name:'Yurtiçi Kargo', price:domesticFree ? 0 : 115, estimate:'1–3 iş günü' },
    { id:'pickup', name:'Mağazadan teslim', price:0, estimate:'1 iş günü' }
  ]
}
