import { firebaseAktif, muatFirebase } from './firebase'
import type { HasilKuis } from './hasil'
import type { Permainan } from './permainan'

// Data siswa untuk guru: daftar semua siswa dan pengubahan kelasnya.
// Aturan Firestore hanya mengizinkan akun guru membaca semua profil dan mengubah field `kelas` siswa.
export type RingkasSiswa = { uid: string; nama: string; kelas?: number }

const KUNCI_DEMO_KELAS = 'sd-demo-kelas'

function kelasDemo(): Record<string, number> {
  return JSON.parse(localStorage.getItem(KUNCI_DEMO_KELAS) ?? '{}') as Record<string, number>
}

export async function ambilDaftarSiswa(): Promise<RingkasSiswa[]> {
  if (!firebaseAktif) {
    // Mode demo tidak punya daftar akun; siswa diambil dari nilai yang tersimpan di peramban.
    const hasil = JSON.parse(localStorage.getItem('sd-demo-hasil') ?? '[]') as HasilKuis[]
    const ubahan = kelasDemo()
    const peta = new Map<string, RingkasSiswa>()
    for (const h of hasil) peta.set(h.uid, { uid: h.uid, nama: h.nama, kelas: ubahan[h.uid] ?? h.kelas })
    return urutkan([...peta.values()])
  }
  const fb = await muatFirebase()
  const snap = await fb.getDocs(fb.query(fb.collection(fb.db, 'users'), fb.where('peran', '==', 'siswa')))
  return urutkan(
    snap.docs.map((d) => {
      const data = d.data() as { nama?: string; kelas?: number }
      return { uid: d.id, nama: data.nama ?? '(tanpa nama)', kelas: data.kelas }
    }),
  )
}

export async function ubahKelasSiswa(uid: string, kelas: number): Promise<void> {
  if (!Number.isInteger(kelas) || kelas < 1 || kelas > 6) throw new Error('Kelas harus 1 sampai 6.')
  if (!firebaseAktif) {
    localStorage.setItem(KUNCI_DEMO_KELAS, JSON.stringify({ ...kelasDemo(), [uid]: kelas }))
    return
  }
  const fb = await muatFirebase()
  await fb.updateDoc(fb.doc(fb.db, 'users', uid), { kelas })
}

// Untuk orang tua: koin dan kostum satu anak yang terhubung. Mode demo hanya menyimpan satu profil, jadi kosong.
export type ProfilAnak = {
  nama: string
  kelas?: number
  streakHari?: number
  streakTerakhir?: string
  permainan?: Permainan
}

export async function ambilProfilAnak(uid: string): Promise<ProfilAnak | null> {
  if (!firebaseAktif) return null
  const fb = await muatFirebase()
  const snap = await fb.getDoc(fb.doc(fb.db, 'users', uid))
  if (!snap.exists()) return null
  const { nama, kelas, streakHari, streakTerakhir, permainan } = snap.data() as ProfilAnak
  return { nama, kelas, streakHari, streakTerakhir, permainan }
}

function urutkan(daftar: RingkasSiswa[]) {
  return daftar.sort((a, b) => (a.kelas ?? 0) - (b.kelas ?? 0) || a.nama.localeCompare(b.nama, 'id'))
}
