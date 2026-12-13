import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { useAuth } from './auth'
import { firebaseAktif, muatFirebase, tulisLatar } from './firebase'

// Daftar soal yang pernah dijawab salah. Soal keluar dari daftar begitu dijawab benar,
// baik di latihan biasa maupun latihan ulang.
// - Salinan di perangkat (localStorage) dipakai tampilan agar langsung muncul dan tetap ada saat offline.
// - Bila masuk dengan akun Firebase, daftar juga disimpan di `users/{uid}.soalSalah` sehingga ikut
//   ke perangkat lain. Perubahan dikirim dengan arrayUnion/arrayRemove agar dua perangkat tidak
//   saling menimpa, dan saat offline masuk antrean lalu terkirim otomatis.
const PERISTIWA = 'sd-salah-berubah'

function kunci(uid: string | undefined) {
  return `sd-salah:${uid ?? 'tamu'}`
}

function kunciSinkron(uid: string) {
  return `sd-salah-sinkron:${uid}`
}

function baca(uid: string | undefined): string[] {
  try {
    return JSON.parse(localStorage.getItem(kunci(uid)) ?? '[]') as string[]
  } catch {
    return []
  }
}

function tulis(uid: string | undefined, daftar: string[]) {
  localStorage.setItem(kunci(uid), JSON.stringify(daftar))
  window.dispatchEvent(new Event(PERISTIWA))
}

function pakaiAkun(uid: string | undefined): uid is string {
  return firebaseAktif && !!uid
}

async function kirimKeAkun(uid: string, tambah: string[], hapus: string[]) {
  const fb = await muatFirebase()
  const ref = fb.doc(fb.db, 'users', uid)
  if (tambah.length) await tulisLatar(fb.updateDoc(ref, { soalSalah: fb.arrayUnion(...tambah) }))
  if (hapus.length) await tulisLatar(fb.updateDoc(ref, { soalSalah: fb.arrayRemove(...hapus) }))
}

export function catatJawaban(uid: string | undefined, soalId: string, benar: boolean) {
  const sekarang = baca(uid)
  const ada = sekarang.includes(soalId)
  if (benar === !ada) return // tidak ada perubahan
  tulis(uid, benar ? sekarang.filter((x) => x !== soalId) : [...sekarang, soalId])
  if (pakaiAkun(uid)) {
    kirimKeAkun(uid, benar ? [] : [soalId], benar ? [soalId] : []).catch((e: unknown) =>
      console.warn('Daftar soal salah belum tersimpan di akun:', e),
    )
  }
}

// Saat pengguna masuk, samakan salinan perangkat dengan daftar di akun (sekali per sesi masuk).
// Pertama kali di sebuah perangkat, soal salah yang sudah tercatat di perangkat itu digabungkan
// ke akun; sesudahnya daftar di akun yang dipakai.
let uidTersinkron: string | null = null

export function useSinkronSoalSalah() {
  const { profil } = useAuth()
  const uid = pakaiAkun(profil?.uid) ? profil.uid : undefined
  const dariAkun = profil?.soalSalah

  useEffect(() => {
    if (!uid) {
      uidTersinkron = null
      return
    }
    if (uidTersinkron === uid) return
    uidTersinkron = uid
    const akun = dariAkun ?? []
    let gabungan = akun
    if (!localStorage.getItem(kunciSinkron(uid))) {
      const hanyaDiPerangkat = baca(uid).filter((id) => !akun.includes(id))
      gabungan = [...akun, ...hanyaDiPerangkat]
      if (hanyaDiPerangkat.length) {
        kirimKeAkun(uid, hanyaDiPerangkat, []).catch((e: unknown) =>
          console.warn('Daftar soal salah belum tersimpan di akun:', e),
        )
      }
      localStorage.setItem(kunciSinkron(uid), '1')
    }
    tulis(uid, gabungan)
  }, [uid, dariAkun])
}

function langgan(ubah: () => void) {
  const saatStorage = (e: StorageEvent) => {
    if (e.key?.startsWith('sd-salah:')) ubah()
  }
  window.addEventListener(PERISTIWA, ubah)
  window.addEventListener('storage', saatStorage)
  return () => {
    window.removeEventListener(PERISTIWA, ubah)
    window.removeEventListener('storage', saatStorage)
  }
}

// Daftar id soal salah milik pengguna yang sedang masuk (atau tamu).
export function useSoalSalah(): string[] {
  const { profil } = useAuth()
  const uid = profil?.uid
  const mentah = useSyncExternalStore(langgan, () => localStorage.getItem(kunci(uid)) ?? '[]')
  return useMemo(() => {
    try {
      return JSON.parse(mentah) as string[]
    } catch {
      return []
    }
  }, [mentah])
}
