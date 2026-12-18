import type { Address, Order } from '~/types/customer'

export function demoOrder(address: Address): Order {
  return {
    id:'BS-DEMO-001', createdAt:'2026-11-20T12:00:00+03:00', address:{ ...address },
    shipping:{ id:'yurtici', name:'Yurtiçi Kargo', price:115, estimate:'1–3 iş günü' },
    lines:[{
      key:'demo-sample', size:'S', quantity:1, max:1, personalization:null,
      product:{ id:1,slug:'nb-2026-2027-700-yil-fetih-formasi',name:'700. Yıl Demo Forması',price:2599,images:['/images/jerseys/nb-2026-2027-700-yil-fetih-formasi-1.webp'] }
    }],
    total:2714, method:'demo-card', status:'Teslim edildi'
  }
}
