import { firebaseAktif, muatFirebase, tulisLatar } from './firebase'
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
// Mengembalikan nilai yang kini tersimpan, apakah percobaan ini menjadi yang terbaik,
// dan apakah masih antre (offline) menunggu dikirim ke server.
export type HasilSimpan = { tersimpan: HasilKuis; terbaikBaru: boolean; antre?: boolean }

export async function simpanHasil(h: HasilKuis): Promise<HasilSimpan> {
  if (!firebaseAktif) {
    const semua = bacaDemo()
    const lama = semua.find((x) => x.uid === h.uid && x.modulId === h.modulId)
    if (lama && lama.skor > h.skor) return { tersimpan: lama, terbaikBaru: false }
    const lain = semua.filter((x) => x !== lama)
    localStorage.setItem(KUNCI_DEMO, JSON.stringify([...lain, h]))
    return { tersimpan: h, terbaikBaru: true }
  }
  const fb = await muatFirebase()
  const ref = fb.doc(fb.db, 'hasil', `${h.uid}_${h.modulId}`)
  // Aturan Firestore menolak membaca dokumen yang belum ada (resource == null),
  // jadi galat izin di sini berarti siswa belum punya nilai untuk modul ini.
  // Saat offline, nilai lama dibaca dari cache perangkat.
  let lama: HasilKuis | null = null
  try {
    const snap = await fb.getDoc(ref).catch((err: { code?: string }) => {
      if (err.code === 'permission-denied') throw err
      return fb.getDocFromCache(ref)
    })
    lama = snap.exists() ? (snap.data() as HasilKuis) : null
  } catch (err) {
    const kode = (err as { code?: string }).code
    if (kode !== 'permission-denied' && kode !== 'unavailable') throw err
  }
  if (lama && lama.skor > h.skor) return { tersimpan: lama, terbaikBaru: false }
  const terkirim = await tulisLatar(fb.setDoc(ref, h))
  return { tersimpan: h, terbaikBaru: true, antre: !terkirim }
}

// Siswa melihat nilainya sendiri, orang tua melihat nilai satu anak yang dipilih, guru melihat semua.
export async function ambilHasil(profil: Profil, uidAnak?: string): Promise<HasilKuis[]> {
  const uidSasaran = profil.peran === 'siswa' ? profil.uid : profil.peran === 'ortu' ? uidAnak : null
  if (profil.peran === 'ortu' && (!uidSasaran || !profil.anakUids?.includes(uidSasaran))) return []

  if (!firebaseAktif) {
    const semua = bacaDemo()
    return uidSasaran ? semua.filter((h) => h.uid === uidSasaran) : semua
  }
  const fb = await muatFirebase()
  const kol = fb.collection(fb.db, 'hasil')
  const q = uidSasaran ? fb.query(kol, fb.where('uid', '==', uidSasaran)) : kol
  const snap = await fb.getDocs(q)
  return snap.docs.map((d) => d.data() as HasilKuis)
}
