import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

// Konfigurasi dibaca dari variabel lingkungan (.env.local atau secret GitHub Actions).
// Bila belum diisi, aplikasi berjalan dalam MODE DEMO: data disimpan di localStorage peramban.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseAktif = Boolean(config.apiKey && config.projectId)

let app: FirebaseApp | null = null
export let auth: Auth | null = null
export let db: Firestore | null = null

if (firebaseAktif) {
  app = initializeApp(config)
  auth = getAuth(app)
  db = getFirestore(app)
}
