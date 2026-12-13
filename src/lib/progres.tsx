import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from './auth'
import { ambilHasil, simpanHasil, type HasilKuis, type HasilSimpan } from './hasil'
import { hitungBintang, streakSaatIni } from './nilai'
import { useSinkronSoalSalah } from './ulang'

// Progres yang ditampilkan di halaman belajar: nilai terbaik per modul, bintang, dan streak.
// Siswa melihat progresnya sendiri. Orang tua melihat progres satu anak yang dipilih
// (anak yang dihubungkan di Rapor). Untuk guru dan tamu, daftar hasil kosong.
export type Anak = { uid: string; nama: string }

type ProgresNilai = {
  hasil: HasilKuis[]
  bintangModul: (modulId: string) => number
  // Nilai terbaik modul bila sudah pernah dikerjakan sampai selesai (berapa pun nilainya).
  nilaiModul: (modulId: string) => HasilKuis | undefined
  totalBintang: number
  streak: number
  catat: (h: HasilKuis) => Promise<HasilSimpan>
  // Khusus akun orang tua: anak yang terhubung dan anak yang progresnya sedang ditampilkan.
  daftarAnak: Anak[]
  anakDilihat: Anak | null
  pilihAnak: (uid: string) => void
}

const ProgresContext = createContext<ProgresNilai | null>(null)

const kunciAnak = (uidOrtu: string) => `sd-anak-dilihat:${uidOrtu}`

export function ProgresProvider({ children }: { children: ReactNode }) {
  const { profil, catatAktivitas } = useAuth()
  const [hasil, setHasil] = useState<HasilKuis[]>([])
  const uidSiswa = profil?.peran === 'siswa' ? profil.uid : null
  const ortu = profil?.peran === 'ortu' ? profil : null
  const uidAnak = useMemo(() => ortu?.anakUids ?? [], [ortu])
  // Anak terakhir yang dipilih orang tua diingat di perangkat ini.
  const [pilihan, setPilihan] = useState<Record<string, string>>({})
  const dipilih = ortu ? (pilihan[ortu.uid] ?? localStorage.getItem(kunciAnak(ortu.uid))) : null
  useSinkronSoalSalah()

  useEffect(() => {
    let batal = false
    const muat = uidSiswa
      ? ambilHasil({ uid: uidSiswa, nama: '', peran: 'siswa' })
      : ortu && uidAnak.length
        ? Promise.all(uidAnak.map((u) => ambilHasil(ortu, u))).then((d) => d.flat())
        : Promise.resolve([] as HasilKuis[])
    muat.then((h) => !batal && setHasil(h)).catch(() => !batal && setHasil([]))
    return () => {
      batal = true
    }
  }, [uidSiswa, ortu, uidAnak])

  const pilihAnak = useCallback(
    (uid: string) => {
      if (!ortu) return
      setPilihan((lama) => ({ ...lama, [ortu.uid]: uid }))
      localStorage.setItem(kunciAnak(ortu.uid), uid)
    },
    [ortu],
  )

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
    // Nama anak diambil dari nilainya; anak yang belum pernah mengerjakan latihan diberi nama urut.
    const daftarAnak = uidAnak.map((uid, i) => ({
      uid,
      nama: hasil.find((h) => h.uid === uid)?.nama ?? `Anak ${i + 1}`,
    }))
    const anakDilihat = daftarAnak.find((a) => a.uid === dipilih) ?? daftarAnak[0] ?? null
    const uidPemilik = uidSiswa ?? anakDilihat?.uid ?? null
    const milik = uidPemilik ? hasil.filter((h) => h.uid === uidPemilik) : []
    const perModul = new Map(milik.map((h) => [h.modulId, h]))
    const peta = new Map(milik.map((h) => [h.modulId, hitungBintang(h.skor, h.total)]))
    return {
      hasil: milik,
      bintangModul: (id) => peta.get(id) ?? 0,
      nilaiModul: (id) => perModul.get(id),
      totalBintang: [...peta.values()].reduce((a, b) => a + b, 0),
      streak: streakSaatIni(profil?.streakHari, profil?.streakTerakhir),
      catat,
      daftarAnak,
      anakDilihat,
      pilihAnak,
    }
  }, [hasil, uidSiswa, uidAnak, dipilih, profil?.streakHari, profil?.streakTerakhir, catat, pilihAnak])

  return <ProgresContext.Provider value={nilai}>{children}</ProgresContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useProgres() {
  const ctx = useContext(ProgresContext)
  if (!ctx) throw new Error('useProgres harus dipakai di dalam ProgresProvider')
  return ctx
}
