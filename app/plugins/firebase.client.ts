import type { User } from 'firebase/auth'
import type { AccountDriver, CustomerProfileDocument, Identity } from '~/types/session'
import { applyFavoriteChanges } from '~/utils/favorite-ids'

function identity(user: User): Identity { return { id: user.uid, email: user.email ?? '' } }

export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()
  const config = useRuntimeConfig().public.firebase
  onNuxtReady(() => { void authStore.init() })
  if (config.mode === 'local') return

  try {
    const emulator = config.mode === 'emulator'
    const projectId = config.projectId || (emulator ? 'demo-bursastore' : '')
    const apiKey = config.apiKey || (emulator ? 'demo-only' : '')
    if (!projectId || !apiKey) throw Error('Firebase yapılandırması eksik.')

    const [appSdk, authSdk, firestoreSdk] = await Promise.all([
      import('firebase/app'), import('firebase/auth'), import('firebase/firestore')
    ])
    const { initializeApp } = appSdk
    const {
      EmailAuthProvider, connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, getAuth, reauthenticateWithCredential,
      sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updatePassword
    } = authSdk
    const { connectFirestoreEmulator, doc, getDoc, getFirestore, runTransaction, writeBatch } = firestoreSdk
    const app = initializeApp({ projectId, apiKey, authDomain: config.authDomain || projectId + '.firebaseapp.com', appId: config.appId || undefined })
    const auth = getAuth(app)
    const db = getFirestore(app)
    if (emulator) {
      connectAuthEmulator(auth, config.authEmulator, { disableWarnings: true })
      const firestore = new URL('http://' + config.firestoreEmulator)
      connectFirestoreEmulator(db, firestore.hostname, Number(firestore.port))
    }

    const fields = ['addresses', 'cart', 'favorites', 'orders', 'reviews'] as const
    const root = (id: string) => doc(db, 'users', id)
    const detail = (id: string, collection: typeof fields[number]) => doc(db, 'users', id, collection, 'default')
    const driver: AccountDriver = {
      async restore() { await auth.authStateReady(); return auth.currentUser ? identity(auth.currentUser) : null },
      async login(data) { return identity((await signInWithEmailAndPassword(auth, data.email, data.password)).user) },
      async register(data) {
        const user = (await createUserWithEmailAndPassword(auth, data.email, data.password)).user
        return { ...identity(user), firstName: data.firstName, lastName: data.lastName }
      },
      async logout() { await signOut(auth) },
      async reset(email) {
        try { await sendPasswordResetEmail(auth, email) }
        catch (error) { if ((error as { code?: string }).code !== 'auth/user-not-found') throw error }
      },
      async password(current, next) {
        const user = auth.currentUser
        if (!user?.email) throw Error('Oturum gerekli.')
        await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, current))
        await updatePassword(user, next)
      },
      async remove(password) {
        const user = auth.currentUser
        if (!user?.email) throw Error('Oturum gerekli.')
        await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password))
        const batch = writeBatch(db)
        batch.delete(root(user.uid))
        for (const field of fields) batch.delete(detail(user.uid, field))
        await batch.commit()
        await deleteUser(user)
      },
      async load(user) {
        const [profile, ...documents] = await Promise.all([getDoc(root(user.id)), ...fields.map(field => getDoc(detail(user.id, field)))])
        const account = profile.data() as CustomerProfileDocument | undefined
        const { supportTickets, stockAlerts, ...profileData } = account ?? {}
        return {
          profile: account ? profileData as CustomerProfileDocument : undefined,
          supportTickets,
          stockAlerts,
          ...Object.fromEntries(documents.flatMap((snapshot, index) => snapshot.exists() ? [[fields[index], snapshot.data().value]] : []))
        }
      },
      async write(id, changes) {
        if (auth.currentUser?.uid !== id) throw Error('Oturum değişti.')
        const batch = writeBatch(db)
        const { profile, supportTickets, stockAlerts } = changes
        if (profile || supportTickets !== undefined || stockAlerts !== undefined) {
          const account = { ...profile, id,
            ...(supportTickets !== undefined ? { supportTickets } : {}),
            ...(stockAlerts !== undefined ? { stockAlerts } : {}) }
          batch.set(root(id), account, { merge:true })
        }
        for (const field of fields) {
          if (field === 'favorites') continue
          const value = changes[field]
          if (value !== undefined) batch.set(detail(id, field), { value })
        }
        await batch.commit()
      },
      async updateFavorites(id, changes) {
        if (auth.currentUser?.uid !== id) throw Error('Oturum değişti.')
        const reference = detail(id, 'favorites')
        await runTransaction(db, async transaction => {
          const snapshot = await transaction.get(reference)
          const stored: unknown = snapshot.data()?.value
          const ids = Array.isArray(stored) ? stored.filter((value): value is number => typeof value === 'number') : []
          transaction.set(reference, { value: applyFavoriteChanges(ids, changes) }, { merge: true })
        })
      }
    }
    authStore.setDriver(driver, config.mode)
  } catch (error) {
    const unavailable = async (): Promise<never> => { throw error }
    authStore.setDriver({
      restore: unavailable, login: unavailable, register: unavailable, logout: unavailable, reset: unavailable,
      password: unavailable, remove: unavailable, load: unavailable, write: unavailable, updateFavorites: unavailable
    }, config.mode)
  }
})
