import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore'
import { db, firebaseAktif } from './firebase'
import type { Profil } from './auth'

export type HasilKuis = {
  uid: string
  nama: string
  kelas: number
  modulId: string
  skor: number
  total: number
  waktu: number // epoch ms
}

const KUNCI_DEMO = 'sd-demo-hasil'

function bacaDemo(): HasilKuis[] {
  return JSON.parse(localStorage.getItem(KUNCI_DEMO) ?? '[]') as HasilKuis[]
}

// Satu dokumen per siswa per modul berisi NILAI TERBAIK; percobaan yang lebih rendah tidak menimpa.
// Mengembalikan nilai yang kini tersimpan dan apakah percobaan ini menjadi yang terbaik.
export async function simpanHasil(h: HasilKuis): Promise<{ tersimpan: HasilKuis; terbaikBaru: boolean }> {
  if (!firebaseAktif || !db) {
    const semua = bacaDemo()
    const lama = semua.find((x) => x.uid === h.uid && x.modulId === h.modulId)
    if (lama && lama.skor > h.skor) return { tersimpan: lama, terbaikBaru: false }
    const lain = semua.filter((x) => x !== lama)
    localStorage.setItem(KUNCI_DEMO, JSON.stringify([...lain, h]))
    return { tersimpan: h, terbaikBaru: true }
  }
  const ref = doc(db, 'hasil', `${h.uid}_${h.modulId}`)
  // Aturan Firestore menolak membaca dokumen yang belum ada (resource == null),
  // jadi galat izin di sini berarti siswa belum punya nilai untuk modul ini.
  let lama: HasilKuis | null = null
  try {
    const snap = await getDoc(ref)
    lama = snap.exists() ? (snap.data() as HasilKuis) : null
  } catch (err) {
    if ((err as { code?: string }).code !== 'permission-denied') throw err
  }
  if (lama && lama.skor > h.skor) return { tersimpan: lama, terbaikBaru: false }
  await setDoc(ref, h)
  return { tersimpan: h, terbaikBaru: true }
}

// Siswa melihat nilainya sendiri, orang tua melihat nilai satu anak yang dipilih, guru melihat semua.
export async function ambilHasil(profil: Profil, uidAnak?: string): Promise<HasilKuis[]> {
  const uidSasaran = profil.peran === 'siswa' ? profil.uid : profil.peran === 'ortu' ? uidAnak : null
  if (profil.peran === 'ortu' && (!uidSasaran || !profil.anakUids?.includes(uidSasaran))) return []

  if (!firebaseAktif || !db) {
    const semua = bacaDemo()
    return uidSasaran ? semua.filter((h) => h.uid === uidSasaran) : semua
  }
  const kol = collection(db, 'hasil')
  const q = uidSasaran ? query(kol, where('uid', '==', uidSasaran)) : kol
  const snap = await getDocs(q)
  return snap.docs.map((d) => d.data() as HasilKuis)
}
