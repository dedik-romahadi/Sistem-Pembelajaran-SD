import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db, firebaseAktif } from './firebase'

export type Peran = 'siswa' | 'guru' | 'ortu'

export type Profil = {
  uid: string
  nama: string
  peran: Peran
  kelas?: number // untuk siswa
  anakUid?: string // untuk orang tua: kode siswa anaknya
}

type DataDaftar = { nama: string; peran: Peran; kelas?: number; anakUid?: string }

type AuthNilai = {
  profil: Profil | null
  memuat: boolean
  masuk: (email: string, sandi: string) => Promise<void>
  daftar: (email: string, sandi: string, data: DataDaftar) => Promise<void>
  masukDemo: (data: DataDaftar) => void
  keluar: () => Promise<void>
}

const AuthContext = createContext<AuthNilai | null>(null)
const KUNCI_DEMO = 'sd-demo-profil'

function uidDemo(nama: string) {
  return 'demo-' + nama.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Mode demo: profil langsung dibaca dari localStorage, tanpa menunggu.
  const [profil, setProfil] = useState<Profil | null>(() => {
    if (firebaseAktif) return null
    const tersimpan = localStorage.getItem(KUNCI_DEMO)
    return tersimpan ? (JSON.parse(tersimpan) as Profil) : null
  })
  const [memuat, setMemuat] = useState(firebaseAktif)

  useEffect(() => {
    if (!auth || !db) return
    const firestore = db
    return onAuthStateChanged(auth, async (pengguna) => {
      if (!pengguna) {
        setProfil(null)
      } else {
        const snap = await getDoc(doc(firestore, 'users', pengguna.uid))
        setProfil(snap.exists() ? ({ uid: pengguna.uid, ...snap.data() } as Profil) : null)
      }
      setMemuat(false)
    })
  }, [])

  const nilai: AuthNilai = {
    profil,
    memuat,
    async masuk(email, sandi) {
      if (!auth) throw new Error('Firebase belum dikonfigurasi.')
      await signInWithEmailAndPassword(auth, email, sandi)
    },
    async daftar(email, sandi, data) {
      if (!auth || !db) throw new Error('Firebase belum dikonfigurasi.')
      // Akun guru tidak bisa dibuat sendiri; peran guru diberikan admin di Firestore.
      if (data.peran === 'guru') throw new Error('Akun guru dibuat oleh admin sekolah.')
      const kred = await createUserWithEmailAndPassword(auth, email, sandi)
      const baru = { ...data }
      if (baru.kelas === undefined) delete baru.kelas
      if (!baru.anakUid) delete baru.anakUid
      await setDoc(doc(db, 'users', kred.user.uid), baru)
      setProfil({ uid: kred.user.uid, ...baru })
    },
    masukDemo(data) {
      const p: Profil = { uid: uidDemo(data.nama), ...data }
      if (p.peran === 'ortu' && p.anakUid) p.anakUid = uidDemo(p.anakUid)
      localStorage.setItem(KUNCI_DEMO, JSON.stringify(p))
      setProfil(p)
    },
    async keluar() {
      if (auth) await signOut(auth)
      localStorage.removeItem(KUNCI_DEMO)
      setProfil(null)
    },
  }

  return <AuthContext.Provider value={nilai}>{children}</AuthContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return ctx
}
