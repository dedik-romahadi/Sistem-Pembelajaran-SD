import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from './auth'
import { ambilHasil, simpanHasil, type HasilKuis, type HasilSimpan } from './hasil'
import { hitungBintang, streakSaatIni } from './nilai'
import { useSinkronSoalSalah } from './ulang'

// Progres siswa yang sedang masuk: nilai terbaik per modul, bintang, dan streak.
// Untuk guru, orang tua, atau tamu, daftar hasil kosong.
type ProgresNilai = {
  hasil: HasilKuis[]
  bintangModul: (modulId: string) => number
  // Nilai terbaik modul bila sudah pernah dikerjakan sampai selesai (berapa pun nilainya).
  nilaiModul: (modulId: string) => HasilKuis | undefined
  totalBintang: number
  streak: number
  catat: (h: HasilKuis) => Promise<HasilSimpan>
}

const ProgresContext = createContext<ProgresNilai | null>(null)

export function ProgresProvider({ children }: { children: ReactNode }) {
  const { profil, catatAktivitas } = useAuth()
  const [hasil, setHasil] = useState<HasilKuis[]>([])
  const uidSiswa = profil?.peran === 'siswa' ? profil.uid : null
  useSinkronSoalSalah()

  useEffect(() => {
    if (!uidSiswa) return
    let batal = false
    ambilHasil({ uid: uidSiswa, nama: '', peran: 'siswa' })
      .then((h) => !batal && setHasil(h))
      .catch(() => !batal && setHasil([]))
    return () => {
      batal = true
    }
  }, [uidSiswa])

  const catat = useCallback(
    async (h: HasilKuis) => {
      const r = await simpanHasil(h)
      setHasil((lama) => [...lama.filter((x) => x.modulId !== h.modulId), r.tersimpan])
      await catatAktivitas().catch(() => undefined)
      return r
    },
    [catatAktivitas],
  )

  const nilai = useMemo<ProgresNilai>(() => {
    const milikSiswa = uidSiswa ? hasil.filter((h) => h.uid === uidSiswa) : []
    const perModul = new Map(milikSiswa.map((h) => [h.modulId, h]))
    const peta = new Map(milikSiswa.map((h) => [h.modulId, hitungBintang(h.skor, h.total)]))
    return {
      hasil: milikSiswa,
      bintangModul: (id) => peta.get(id) ?? 0,
      nilaiModul: (id) => perModul.get(id),
      totalBintang: [...peta.values()].reduce((a, b) => a + b, 0),
      streak: streakSaatIni(profil?.streakHari, profil?.streakTerakhir),
      catat,
    }
  }, [hasil, uidSiswa, profil?.streakHari, profil?.streakTerakhir, catat])

  return <ProgresContext.Provider value={nilai}>{children}</ProgresContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useProgres() {
  const ctx = useContext(ProgresContext)
  if (!ctx) throw new Error('useProgres harus dipakai di dalam ProgresProvider')
  return ctx
}
