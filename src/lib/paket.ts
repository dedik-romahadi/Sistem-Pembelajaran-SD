import type { Modul, Soal } from '../data/kurikulum'
import { firebaseAktif, muatFirebase, tulisLatar } from './firebase'

// Paket soal untuk satu kali latihan. Bila bank soal sebuah modul lebih banyak dari SOAL_PER_LATIHAN,
// setiap latihan mengambil soal acak yang TIDAK ada di paket sebelumnya, dengan mendahulukan soal
// yang paling jarang muncul. Paket terakhir disimpan di perangkat dan, untuk siswa, juga di akun
// (`users/{uid}.soalTerakhir.{modulId}`), sehingga berlaku walau berganti perangkat.
export const SOAL_PER_LATIHAN = 20

type Riwayat = { terakhir: string[]; dilihat: Record<string, number> }

const kunci = (uid: string | undefined, modulId: string) => `sd-riwayat-soal:${uid ?? 'tamu'}:${modulId}`

function baca(uid: string | undefined, modulId: string): Riwayat {
  try {
    const r = JSON.parse(localStorage.getItem(kunci(uid, modulId)) ?? 'null') as Riwayat | null
    return { terakhir: r?.terakhir ?? [], dilihat: r?.dilihat ?? {} }
  } catch {
    return { terakhir: [], dilihat: {} }
  }
}

function kocok<T>(daftar: T[]): T[] {
  const hasil = [...daftar]
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[hasil[i], hasil[j]] = [hasil[j], hasil[i]]
  }
  return hasil
}

export function modulBerpaket(modul: Modul) {
  return modul.kuis.length > SOAL_PER_LATIHAN
}

// Pilih soal untuk latihan berikutnya. `terakhirAkun` = paket terakhir yang tersimpan di akun.
export function pilihPaket(modul: Modul, uid?: string, terakhirAkun: string[] = []): Soal[] {
  if (!modulBerpaket(modul)) return modul.kuis
  const { terakhir, dilihat } = baca(uid, modul.id)
  const hindari = new Set([...terakhir, ...terakhirAkun])
  // Acak dulu, lalu urutkan stabil: soal di luar paket sebelumnya dulu, kemudian yang paling jarang muncul.
  const urut = kocok(modul.kuis).sort(
    (a, b) =>
      Number(hindari.has(a.id!)) - Number(hindari.has(b.id!)) || (dilihat[a.id!] ?? 0) - (dilihat[b.id!] ?? 0),
  )
  return kocok(urut.slice(0, SOAL_PER_LATIHAN))
}

// Catat paket yang sedang dikerjakan agar latihan berikutnya memakai soal lain.
export function catatPaket(modulId: string, paket: Soal[], uid?: string, simpanKeAkun = false) {
  const ids = paket.map((s) => s.id!).filter(Boolean)
  const r = baca(uid, modulId)
  for (const id of ids) r.dilihat[id] = (r.dilihat[id] ?? 0) + 1
  localStorage.setItem(kunci(uid, modulId), JSON.stringify({ terakhir: ids, dilihat: r.dilihat }))
  if (!simpanKeAkun || !uid || !firebaseAktif) return
  void muatFirebase()
    .then((fb) => tulisLatar(fb.updateDoc(fb.doc(fb.db, 'users', uid), { [`soalTerakhir.${modulId}`]: ids })))
    .catch(() => undefined)
}
