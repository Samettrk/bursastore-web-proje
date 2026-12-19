export const money = (value: number) => new Intl.NumberFormat('tr-TR', { style:'currency', currency:'TRY' }).format(value)
export const dateLabel = (value: string) => new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeZone: 'Europe/Istanbul' }).format(new Date(value))

export const printFee = 249
export const lineTotal = (unitPrice: number, quantity: number, personalized: boolean) =>
  (unitPrice + (personalized ? printFee : 0)) * quantity

export const installmentPlans = [
  { count:1, rate:0 }, { count:2, rate:0 }, { count:3, rate:.039 }, { count:6, rate:.079 }, { count:9, rate:.119 }
]
export const installmentFee = (amount: number, rate: number) => Math.round(amount * rate * 100) / 100
export const demoGiftCodes = [
  { code:'BURSA10', title:'%10 indirim', minimum:0, rate:.10, amount:0 },
  { code:'TIMSAH100', title:'100 TL indirim', minimum:1000, rate:0, amount:100 }
]

const prefix = 'bursa-course:'
export function readLocal<T>(key: string, fallback: T): T {
  if (!import.meta.client) return fallback
  try {
    const value = localStorage.getItem(prefix + key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}
export function writeLocal<T>(key: string, value: T): boolean {
  if (!import.meta.client) return false
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value))
    return true
  } catch { return false }
}
export function safeRedirect(value: unknown, fallback = '/hesabim'): string {
  return typeof value === 'string' && /^\/(?![\/\\])/.test(value) && !value.includes('\\') ? value : fallback
}
