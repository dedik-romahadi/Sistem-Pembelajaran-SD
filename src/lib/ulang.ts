import { useMemo, useSyncExternalStore } from 'react'
import { useAuth } from './auth'

// Daftar soal yang pernah dijawab salah, per pengguna, disimpan di perangkat (localStorage).
// Soal keluar dari daftar begitu dijawab benar, baik di latihan biasa maupun latihan ulang.
const PERISTIWA = 'sd-salah-berubah'

function kunci(uid: string | undefined) {
  return `sd-salah:${uid ?? 'tamu'}`
}

function baca(uid: string | undefined): string[] {
  try {
    return JSON.parse(localStorage.getItem(kunci(uid)) ?? '[]') as string[]
  } catch {
    return []
  }
}

export function catatJawaban(uid: string | undefined, soalId: string, benar: boolean) {
  const sekarang = baca(uid)
  const ada = sekarang.includes(soalId)
  if (benar === !ada) return // tidak ada perubahan
  const baru = benar ? sekarang.filter((x) => x !== soalId) : [...sekarang, soalId]
  localStorage.setItem(kunci(uid), JSON.stringify(baru))
  window.dispatchEvent(new Event(PERISTIWA))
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
