import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { arrayRemove, arrayUnion, doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { auth, db, firebaseAktif } from './firebase'
import { tanggalLokal } from './nilai'

export type Peran = 'siswa' | 'guru' | 'ortu'

export type Profil = {
  uid: string
  nama: string
  peran: Peran
  kelas?: number // untuk siswa
  anakUids?: string[] // untuk orang tua: kode siswa anak-anaknya (boleh kosong)
  streakHari?: number // untuk siswa: jumlah hari belajar berturut-turut
  streakTerakhir?: string // tanggal terakhir belajar, YYYY-MM-DD (waktu lokal)
}

type DataDaftar = { nama: string; peran: Peran; kelas?: number; kodeAnak?: string }

type AuthNilai = {
  profil: Profil | null
  memuat: boolean
  masuk: (email: string, sandi: string) => Promise<void>
  daftar: (email: string, sandi: string, data: DataDaftar) => Promise<void>
  masukDemo: (data: DataDaftar) => void
  keluar: () => Promise<void>
  hubungkanAnak: (kode: string) => Promise<void>
  lepasAnak: (uid: string) => Promise<void>
  catatAktivitas: () => Promise<void>
}

const AuthContext = createContext<AuthNilai | null>(null)
const KUNCI_DEMO = 'sd-demo-profil'
export const MAKS_ANAK = 10

function uidDemo(nama: string) {
  return 'demo-' + nama.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

// Profil lama menyimpan satu `anakUid`; ubah ke bentuk daftar `anakUids`.
function normalkan(data: Record<string, unknown>, uid: string): Profil {
  const p = { uid, ...data } as Profil & { anakUid?: string }
  if (p.anakUid) {
    p.anakUids = Array.from(new Set([...(p.anakUids ?? []), p.anakUid]))
    delete p.anakUid
  }
  return p
}

function bersihkanKode(kode: string) {
  return kode.trim()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // Mode demo: profil langsung dibaca dari localStorage, tanpa menunggu.
  const [profil, setProfil] = useState<Profil | null>(() => {
    if (firebaseAktif) return null
    const tersimpan = localStorage.getItem(KUNCI_DEMO)
    if (!tersimpan) return null
    const data = JSON.parse(tersimpan) as Profil
    return normalkan(data, data.uid)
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
        // Saat baru daftar, dokumen profil bisa belum tersimpan ketika ini berjalan;
        // pertahankan profil yang sudah diisi oleh daftar().
        setProfil((lama) =>
          snap.exists() ? normalkan(snap.data(), pengguna.uid) : lama?.uid === pengguna.uid ? lama : null,
        )
      }
      setMemuat(false)
    })
  }, [])

  function simpanDemo(p: Profil) {
    localStorage.setItem(KUNCI_DEMO, JSON.stringify(p))
    setProfil(p)
  }

  async function ubahDaftarAnak(tambah: string | null, lepas: string | null) {
    if (!profil || profil.peran !== 'ortu') throw new Error('Hanya akun orang tua yang bisa menghubungkan anak.')
    const sekarang = profil.anakUids ?? []
    let baru = sekarang
    if (tambah) {
      if (sekarang.includes(tambah)) throw new Error('Anak ini sudah terhubung.')
      if (sekarang.length >= MAKS_ANAK) throw new Error(`Maksimal ${MAKS_ANAK} anak per akun.`)
      baru = [...sekarang, tambah]
    }
    if (lepas) baru = sekarang.filter((u) => u !== lepas)

    if (!firebaseAktif || !db) {
      simpanDemo({ ...profil, anakUids: baru })
      return
    }
    const ref = doc(db, 'users', profil.uid)
    await updateDoc(ref, { anakUids: tambah ? arrayUnion(tambah) : arrayRemove(lepas) })
    setProfil({ ...profil, anakUids: baru })
  }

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
      const baru: Omit<Profil, 'uid'> = { nama: data.nama, peran: data.peran }
      if (data.peran === 'siswa' && data.kelas !== undefined) baru.kelas = data.kelas
      if (data.peran === 'ortu') {
        const kode = bersihkanKode(data.kodeAnak ?? '')
        baru.anakUids = kode ? [kode] : []
      }
      await setDoc(doc(db, 'users', kred.user.uid), baru)
      setProfil({ uid: kred.user.uid, ...baru })
    },
    masukDemo(data) {
      const p: Profil = { uid: uidDemo(data.nama), nama: data.nama, peran: data.peran }
      if (data.peran === 'siswa') p.kelas = data.kelas
      if (data.peran === 'ortu') {
        const kode = bersihkanKode(data.kodeAnak ?? '')
        p.anakUids = kode ? [uidDemo(kode)] : []
      }
      simpanDemo(p)
    },
    async keluar() {
      if (auth) await signOut(auth)
      localStorage.removeItem(KUNCI_DEMO)
      setProfil(null)
    },
    async hubungkanAnak(kode) {
      const bersih = bersihkanKode(kode)
      if (!bersih) throw new Error('Kode siswa belum diisi.')
      // Di mode demo, "kode" anak adalah namanya.
      await ubahDaftarAnak(firebaseAktif ? bersih : uidDemo(bersih), null)
    },
    async lepasAnak(uid) {
      await ubahDaftarAnak(null, uid)
    },
    // Dipanggil setiap siswa menyelesaikan latihan: perbarui hitungan hari belajar berturut-turut.
    async catatAktivitas() {
      if (!profil || profil.peran !== 'siswa') return
      const hariIni = tanggalLokal(new Date())
      if (profil.streakTerakhir === hariIni) return
      const kemarin = tanggalLokal(new Date(Date.now() - 864e5))
      const streakHari = profil.streakTerakhir === kemarin ? (profil.streakHari ?? 0) + 1 : 1
      const baru = { ...profil, streakHari, streakTerakhir: hariIni }
      if (!firebaseAktif || !db) {
        simpanDemo(baru)
        return
      }
      await updateDoc(doc(db, 'users', profil.uid), { streakHari, streakTerakhir: hariIni })
      setProfil(baru)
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
