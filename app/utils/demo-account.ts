import type { Credentials } from '~/types/customer'
import type { AccountDriver, CustomerData, DemoAccount, Identity } from '~/types/session'
import { readLocal, writeLocal } from './shop'
import { applyFavoriteChanges } from './favorite-ids'

export const demoCredentials = { email: 'demo@bursastore.example', password: 'BursaDemo2026!' }

async function digest(password: string, salt: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bytes = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: encoder.encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256)
  return Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, '0')).join('')
}

export function demoAccountDriver(): AccountDriver {
  let challenge: { email:string; code:string; expires:number; attempts:number } | undefined
  const accounts = () => readLocal<DemoAccount[]>('accounts', [])
  const current = () => accounts().find(account => account.id === readLocal<string | null>('session', null))
  const setSession = (id: string | null) => writeLocal('session', id)
  function identity({ id, email, firstName, lastName }: DemoAccount): Identity { return { id, email, firstName, lastName } }
  return {
    async restore() { const account = current(); return account ? identity(account) : null },
    async login({ email, password }: Credentials) {
      const account = accounts().find(item => item.email === email)
      if (!account || await digest(password, account.salt) !== account.hash) throw Error('Giriş bilgileri eşleşmedi.')
      setSession(account.id)
      return identity(account)
    },
    async register(data) {
      if (accounts().some(item => item.email === data.email)) throw Error('E-posta kayıtlı.')
      const salt = crypto.randomUUID()
      const id = crypto.randomUUID()
      const account = { id, email: data.email, firstName: data.firstName, lastName: data.lastName, salt, hash: await digest(data.password, salt) }
      if (accounts().some(item => item.email === data.email)) throw Error('E-posta kayıtlı.')
      writeLocal('accounts', [...accounts(), account])
      setSession(id)
      return identity(account)
    },
    async logout() { setSession(null) },
    async reset(email) {
      const code = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0]! % 900000)
      challenge = { email:email.trim().toLowerCase(), code, expires:Date.now() + 300000, attempts:0 }
      return code
    },
    async completeReset(email, code, next) {
      if (!challenge || challenge.email !== email.trim().toLowerCase() || Date.now() > challenge.expires || challenge.attempts++ >= 5 || challenge.code !== code) throw Error('Kod geçersiz.')
      const account = accounts().find(item => item.email === challenge?.email)
      challenge = undefined
      if (!account) return
      const salt = crypto.randomUUID()
      const hash = await digest(next, salt)
      writeLocal('accounts', accounts().map(item => item.id === account.id ? { ...item, salt, hash } : item))
      if (current()?.id === account.id) setSession(null)
    },
    async password(currentPassword, next) {
      const account = current()
      if (!account || await digest(currentPassword, account.salt) !== account.hash) throw Error('Mevcut şifre hatalı.')
      const hash = await digest(next, account.salt)
      writeLocal('accounts', accounts().map(item => item.id === account.id ? { ...item, hash } : item))
    },
    async remove(password) {
      const account = current()
      if (!account || await digest(password, account.salt) !== account.hash) throw Error('Şifre doğrulanamadı.')
      writeLocal('accounts', accounts().filter(item => item.id !== account.id))
      writeLocal('customer:' + account.id, null)
      setSession(null)
    },
    async load(user) { return readLocal<Partial<CustomerData>>('customer:' + user.id, {}) },
    async write(uid, changes) {
      const key = 'customer:' + uid
      const saved = readLocal<Partial<CustomerData>>(key, {})
      if (!writeLocal(key, { ...saved, ...changes })) throw Error('Tarayıcı depolaması kullanılamıyor.')
    },
    async updateFavorites(uid, changes) {
      const key = 'customer:' + uid
      const saved = readLocal<Partial<CustomerData>>(key, {})
      const favorites = applyFavoriteChanges(saved.favorites ?? [], changes)
      if (!writeLocal(key, { ...saved, favorites })) throw Error('Tarayıcı depolaması kullanılamıyor.')
    }
  }
}
