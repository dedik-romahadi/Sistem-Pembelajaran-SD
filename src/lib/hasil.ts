import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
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

// Satu dokumen per siswa per modul; percobaan baru menimpa nilai lama.
export async function simpanHasil(h: HasilKuis) {
  if (!firebaseAktif || !db) {
    const semua = bacaDemo().filter((x) => !(x.uid === h.uid && x.modulId === h.modulId))
    localStorage.setItem(KUNCI_DEMO, JSON.stringify([...semua, h]))
    return
  }
  await setDoc(doc(db, 'hasil', `${h.uid}_${h.modulId}`), h)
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
