import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { firebaseAktif, muatFirebase, tulisLatar } from './firebase'
import { tanggalLokal } from './nilai'
import type { Permainan, UbahPermainan } from './permainan'

export type Peran = 'siswa' | 'guru' | 'ortu'

export type Profil = {
  uid: string
  nama: string
  peran: Peran
  kelas?: number // untuk siswa
  anakUids?: string[] // untuk orang tua: kode siswa anak-anaknya (boleh kosong)
  streakHari?: number // untuk siswa: jumlah hari belajar berturut-turut
  streakTerakhir?: string // tanggal terakhir belajar, YYYY-MM-DD (waktu lokal)
  soalSalah?: string[] // id soal yang terakhir dijawab salah (disinkronkan oleh ./ulang)
  soalTerakhir?: Record<string, string[]> // per modul: id soal di paket latihan terakhir (lihat ./paket)
  permainan?: Permainan // untuk siswa: koin, kostum Owi, dan misi harian (lihat ./permainan)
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
  ubahPermainan: (ubah: (kini: Permainan) => UbahPermainan | null) => void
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
  // Profil paling baru, termasuk perubahan yang belum sempat digambar ulang. Dipakai agar dua perubahan
  // berurutan (mis. koin lalu streak di akhir misi) tidak saling menimpa. Selalu diubah bersama state lewat
  // `gantiProfil`, tidak lewat effect: effect induk berjalan sesudah effect anak, sehingga bisa mengembalikan
  // salinan ini ke profil lama tepat setelah anak (mis. pencatat trofi) mengubahnya.
  const terkini = useRef(profil)

  useEffect(() => {
    if (!firebaseAktif) return
    let berhenti: (() => void) | undefined
    let batal = false
    void muatFirebase().then((fb) => {
      if (batal) return
      berhenti = fb.onAuthStateChanged(fb.auth, async (pengguna) => {
        if (!pengguna) {
          gantiProfil(null)
        } else {
          // Selama profil dibaca, anggap masih memuat agar halaman tidak sempat menganggap pengguna tamu.
          setMemuat(true)
          const ref = fb.doc(fb.db, 'users', pengguna.uid)
          // Offline: pakai salinan profil di cache perangkat.
          const snap = await fb.getDoc(ref).catch(() => fb.getDocFromCache(ref)).catch(() => null)
          // Saat baru daftar, dokumen profil bisa belum tersimpan ketika ini berjalan;
          // pertahankan profil yang sudah diisi oleh daftar().
          const lama = terkini.current
          gantiProfil(
            snap?.exists() ? normalkan(snap.data(), pengguna.uid) : lama?.uid === pengguna.uid ? lama : null,
          )
        }
        setMemuat(false)
      })
    })
    return () => {
      batal = true
      berhenti?.()
    }
  }, [])

  function simpanDemo(p: Profil) {
    localStorage.setItem(KUNCI_DEMO, JSON.stringify(p))
    gantiProfil(p)
  }

  function gantiProfil(p: Profil | null) {
    terkini.current = p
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

    if (!firebaseAktif) {
      simpanDemo({ ...profil, anakUids: baru })
      return
    }
    const fb = await muatFirebase()
    const ref = fb.doc(fb.db, 'users', profil.uid)
    await fb.updateDoc(ref, { anakUids: tambah ? fb.arrayUnion(tambah) : fb.arrayRemove(lepas) })
    gantiProfil({ ...profil, anakUids: baru })
  }

  const nilai: AuthNilai = {
    profil,
    memuat,
    async masuk(email, sandi) {
      const fb = await muatFirebase()
      const kred = await fb.signInWithEmailAndPassword(fb.auth, email, sandi)
      // Baca profil sebelum selesai, supaya halaman berikutnya langsung tahu pengguna sudah masuk.
      const ref = fb.doc(fb.db, 'users', kred.user.uid)
      const snap = await fb.getDoc(ref).catch(() => fb.getDocFromCache(ref)).catch(() => null)
      if (snap?.exists()) gantiProfil(normalkan(snap.data(), kred.user.uid))
    },
    async daftar(email, sandi, data) {
      // Akun guru tidak bisa dibuat sendiri; peran guru diberikan admin di Firestore.
      if (data.peran === 'guru') throw new Error('Akun guru dibuat oleh admin sekolah.')
      const fb = await muatFirebase()
      const kred = await fb.createUserWithEmailAndPassword(fb.auth, email, sandi)
      const baru: Omit<Profil, 'uid'> = { nama: data.nama, peran: data.peran }
      if (data.peran === 'siswa' && data.kelas !== undefined) baru.kelas = data.kelas
      if (data.peran === 'ortu') {
        const kode = bersihkanKode(data.kodeAnak ?? '')
        baru.anakUids = kode ? [kode] : []
      }
      await fb.setDoc(fb.doc(fb.db, 'users', kred.user.uid), baru)
      gantiProfil({ uid: kred.user.uid, ...baru })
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
      if (firebaseAktif) {
        const fb = await muatFirebase()
        await fb.signOut(fb.auth)
      }
      localStorage.removeItem(KUNCI_DEMO)
      gantiProfil(null)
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
      const profil = terkini.current
      if (!profil || profil.peran !== 'siswa') return
      const hariIni = tanggalLokal(new Date())
      if (profil.streakTerakhir === hariIni) return
      const kemarin = tanggalLokal(new Date(Date.now() - 864e5))
      const streakHari = profil.streakTerakhir === kemarin ? (profil.streakHari ?? 0) + 1 : 1
      const baru = { ...profil, streakHari, streakTerakhir: hariIni }
      if (!firebaseAktif) {
        simpanDemo(baru)
        return
      }
      // Tetap tercatat walau offline: terkirim otomatis saat tersambung.
      gantiProfil(baru)
      const fb = await muatFirebase()
      await tulisLatar(fb.updateDoc(fb.doc(fb.db, 'users', profil.uid), { streakHari, streakTerakhir: hariIni }))
    },
    // Ubah koin, kostum, atau misi harian. Koin dan kostum dikirim sebagai penambahan (increment/arrayUnion)
    // sehingga dua perangkat tidak saling menimpa; saat offline masuk antrean.
    ubahPermainan(ubah) {
      const p = terkini.current
      if (!p || p.peran !== 'siswa') return
      const lama = p.permainan ?? {}
      const u = ubah(lama)
      if (!u) return
      const permainan: Permainan = { ...lama }
      if (u.koin) permainan.koin = (lama.koin ?? 0) + u.koin
      if (u.kostum) permainan.kostum = [...(lama.kostum ?? []), u.kostum]
      if (u.pakai) permainan.pakai = u.pakai
      if (u.harian) permainan.harian = u.harian
      if (u.trofi?.length) permainan.trofi = [...new Set([...(lama.trofi ?? []), ...u.trofi])]
      const baru = { ...p, permainan }
      if (!firebaseAktif) {
        simpanDemo(baru)
        return
      }
      gantiProfil(baru)
      muatFirebase()
        .then((fb) =>
          tulisLatar(
            fb.updateDoc(fb.doc(fb.db, 'users', p.uid), {
              ...(u.koin && { 'permainan.koin': fb.increment(u.koin) }),
              ...(u.kostum && { 'permainan.kostum': fb.arrayUnion(u.kostum) }),
              ...(u.pakai && { 'permainan.pakai': u.pakai }),
              ...(u.harian && { 'permainan.harian': u.harian }),
              ...(u.trofi?.length && { 'permainan.trofi': fb.arrayUnion(...u.trofi) }),
            }),
          ),
        )
        .catch((e: unknown) => console.warn('Koin, kostum, atau trofi belum tersimpan di akun:', e))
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
