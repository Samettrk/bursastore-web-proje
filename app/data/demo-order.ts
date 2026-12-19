import type { Address, Order } from '~/types/customer'

export function demoOrder(address: Address): Order {
  return {
    id:'BS-DEMO-001', createdAt:'2026-11-20T12:00:00+03:00', address:{ ...address },
    shipping:{ id:'yurtici', name:'Yurtiçi Kargo', price:115, estimate:'1–3 iş günü' },
    lines:[{
      key:'demo-sample', size:'S', quantity:1, max:1, personalization:null,
      product:{ id:1,slug:'uluabat-mavi-forma',name:'Uluabat Mavi Forma',price:2450,images:['/images/jerseys/uluabat-mavi-forma-1.webp'] }
    }],
    total:2565, method:'demo-card', status:'Teslim edildi'
  }
}
