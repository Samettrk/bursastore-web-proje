export const money = (value: number) => new Intl.NumberFormat('tr-TR', { style:'currency', currency:'TRY' }).format(value)
export const dateLabel = (value: string) => new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeZone: 'Europe/Istanbul' }).format(new Date(value))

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
export function writeLocal<T>(key: string, value: T): void {
  if (!import.meta.client) return
  try { localStorage.setItem(prefix + key, JSON.stringify(value)) } catch { /* storage unavailable */ }
}
export function safeRedirect(value: unknown, fallback = '/hesabim'): string {
  return typeof value === 'string' && /^\/(?![\/\\])/.test(value) && !value.includes('\\') ? value : fallback
}
