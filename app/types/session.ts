import type { Address, CartItem, Credentials, CustomerReview, Order, Registration, StockAlert, SupportTicket, UserProfile } from './customer'

export interface CustomerData {
  profile: UserProfile
  addresses: Address[]
  cart: { lines: CartItem[]; coupon: string; giftWrap: boolean }
  favorites: number[]
  orders: Order[]
  reviews: CustomerReview[]
  supportTickets: SupportTicket[]
  stockAlerts: StockAlert[]
}
export type CustomerProfileDocument = UserProfile & { supportTickets?: SupportTicket[]; stockAlerts?: StockAlert[] }
export interface Identity {
  id: string
  email: string
  firstName?: string
  lastName?: string
}
export interface DemoAccount extends Identity {
  salt: string
  hash: string
}
export interface FavoriteChanges {
  added: number[]
  removed: number[]
}
export interface AccountDriver {
  restore(): Promise<Identity | null>
  login(data: Credentials): Promise<Identity>
  register(data: Registration): Promise<Identity>
  logout(): Promise<void>
  reset(email: string): Promise<string | void>
  completeReset?(email: string, code: string, next: string): Promise<void>
  password(current: string, next: string): Promise<void>
  remove(password: string): Promise<void>
  load(identity: Identity): Promise<Partial<CustomerData>>
  write(uid: string, changes: Partial<Omit<CustomerData, 'favorites'>>): Promise<void>
  updateFavorites(uid: string, changes: FavoriteChanges): Promise<void>
}
