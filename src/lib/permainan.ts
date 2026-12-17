import { MODUL } from '../data/kurikulum'
import { useAuth } from './auth'
import { hitungBintang, tanggalLokal } from './nilai'
import { SOAL_PER_LATIHAN } from './paket'
import { useProgres } from './progres'

// Koin, kostum Owi, dan misi harian (khusus siswa). Disimpan di `users/{uid}.permainan`.
// Saldo = koin terkumpul + 10 × bintang − harga kostum yang dimiliki. Karena saldo dihitung, bukan disimpan,
// bintang lama otomatis bernilai koin dan dua perangkat tidak bisa saling menimpa saldo.
export type SlotKostum = 'kepala' | 'mata' | 'badan'
export type Pakaian = Partial<Record<SlotKostum, string | null>>

export type Harian = {
  tgl: string // YYYY-MM-DD (waktu lokal); data hari lain diabaikan
  selesai: number // misi yang diselesaikan
  benar: number // jawaban benar
  kombo: number // kombo terpanjang
  bintang: number // bintang terbanyak dalam satu misi
  dunia: string[] // `${kelas}-${mapel}` yang dijelajahi
  klaim: string[] // misi harian yang hadiahnya sudah diambil
  ulang?: number // soal yang pernah salah lalu dijawab benar di Latihan Ulang
}

export type Permainan = { koin?: number; kostum?: string[]; pakai?: Pakaian; harian?: Harian; trofi?: string[] }

// Perubahan yang dikirim ke penyimpanan: `koin`, `kostum`, dan `trofi` menambah, sisanya mengganti.
export type UbahPermainan = { koin?: number; kostum?: string; pakai?: Pakaian; harian?: Harian; trofi?: string[] }

export const KOIN_PER_BINTANG = 10
export const BONUS_LENGKAP = 15

export type Kostum = { id: string; nama: string; slot: SlotKostum; harga: number }

export const DAFTAR_KOSTUM: Kostum[] = [
  { id: 'pesta', nama: 'Topi Pesta', slot: 'kepala', harga: 40 },
  { id: 'peci', nama: 'Peci', slot: 'kepala', harga: 50 },
  { id: 'bunga', nama: 'Mahkota Bunga', slot: 'kepala', harga: 60 },
  { id: 'koki', nama: 'Topi Koki', slot: 'kepala', harga: 70 },
  { id: 'petualang', nama: 'Topi Petualang', slot: 'kepala', harga: 90 },
  { id: 'wisuda', nama: 'Topi Wisuda', slot: 'kepala', harga: 120 },
  { id: 'astronaut', nama: 'Helm Astronaut', slot: 'kepala', harga: 180 },
  { id: 'mahkota', nama: 'Mahkota Emas', slot: 'kepala', harga: 250 },
  { id: 'bulat', nama: 'Kacamata Bulat', slot: 'mata', harga: 40 },
  { id: 'hitam', nama: 'Kacamata Hitam', slot: 'mata', harga: 80 },
  { id: 'bintang', nama: 'Kacamata Bintang', slot: 'mata', harga: 120 },
  { id: 'kupu', nama: 'Dasi Kupu-Kupu', slot: 'badan', harga: 30 },
  { id: 'syal', nama: 'Syal Hangat', slot: 'badan', harga: 50 },
  { id: 'medali', nama: 'Medali Juara', slot: 'badan', harga: 100 },
  { id: 'jubah', nama: 'Jubah Pahlawan', slot: 'badan', harga: 150 },
]

export const NAMA_SLOT: Record<SlotKostum, string> = { kepala: '🎩 Topi', mata: '👓 Kacamata', badan: '🧣 Pakaian' }

function harianKini(p: Permainan | undefined): Harian {
  const tgl = tanggalLokal(new Date())
  return p?.harian?.tgl === tgl
    ? p.harian
    : { tgl, selesai: 0, benar: 0, kombo: 0, bintang: 0, dunia: [], klaim: [] }
}

export type MisiHarian = {
  id: string
  ikon: string
  teks: string
  target: number
  hadiah: number
  capai: number
  status: 'jalan' | 'siap' | 'diambil'
}

// Tiga misi per hari. Pilihannya ditentukan tanggal, jadi sama di semua perangkat dan bergantian tiap hari.
// Kelas yang modulnya baru berisi beberapa soal mendapat target yang lebih kecil.
function misiHari(h: Harian, kelas: number | undefined): MisiHarian[] {
  const mapel = Object.entries(MODUL).filter(([k, d]) => k.startsWith(`${kelas}-`) && d.length > 0)
  const kecil = !mapel.some(([, d]) => d.some((m) => m.kuis.length >= SOAL_PER_LATIHAN))
  const hari = Math.floor(Date.parse(h.tgl) / 864e5)
  const benar = kecil ? 5 : 20
  const kombo = kecil ? 2 : 5
  const kedua = [
    { id: 'benar', ikon: '✅', teks: `Jawab benar ${benar} soal`, target: benar, hadiah: 15, capai: h.benar },
    { id: 'kombo', ikon: '🔥', teks: `Raih kombo ${kombo} jawaban benar`, target: kombo, hadiah: 15, capai: h.kombo },
    { id: 'bintang', ikon: '⭐', teks: 'Raih 2 bintang dalam satu misi', target: 2, hadiah: 15, capai: h.bintang },
  ]
  const ketiga = [
    { id: 'selesai2', ikon: '🚩', teks: 'Selesaikan 2 misi', target: 2, hadiah: 20, capai: h.selesai },
    ...(mapel.length > 1
      ? [{ id: 'dunia', ikon: '🧭', teks: 'Jelajahi 2 dunia berbeda', target: 2, hadiah: 20, capai: h.dunia.length }]
      : []),
  ]
  return [
    { id: 'selesai', ikon: '🗺️', teks: 'Selesaikan 1 misi', target: 1, hadiah: 10, capai: h.selesai },
    kedua[hari % kedua.length],
    ketiga[hari % ketiga.length],
  ].map((m) => ({
    ...m,
    capai: Math.min(m.capai, m.target),
    status: h.klaim.includes(m.id) ? 'diambil' : m.capai >= m.target ? 'siap' : 'jalan',
  }))
}

export function hitungSaldo(p: Permainan | undefined, totalBintang: number) {
  const belanja = DAFTAR_KOSTUM.filter((k) => p?.kostum?.includes(k.id)).reduce((n, k) => n + k.harga, 0)
  return Math.max(0, (p?.koin ?? 0) + totalBintang * KOIN_PER_BINTANG - belanja)
}

export type HasilMisi = { skor: number; total: number; kombo: number; dunia: string; bintangLama: number }

export function usePermainan() {
  const { profil, ubahPermainan } = useAuth()
  const { totalBintang } = useProgres()
  const siswa = profil?.peran === 'siswa'
  const p = siswa ? profil.permainan : undefined
  const misi = siswa ? misiHari(harianKini(p), profil.kelas) : []
  return {
    siswa,
    koin: hitungSaldo(p, totalBintang),
    milik: p?.kostum ?? [],
    pakai: p?.pakai ?? {},
    misi,
    hadiahSiap: misi.filter((m) => m.status === 'siap').length,

    // Misi (latihan penuh) selesai. Mengembalikan koin yang didapat, termasuk dari bintang baru.
    catatMisi(h: HasilMisi) {
      if (!siswa) return null
      const bintang = hitungBintang(h.skor, h.total)
      ubahPermainan((kini) => {
        const a = harianKini(kini)
        return {
          koin: h.skor,
          harian: {
            ...a,
            selesai: a.selesai + 1,
            benar: a.benar + h.skor,
            kombo: Math.max(a.kombo, h.kombo),
            bintang: Math.max(a.bintang, bintang),
            dunia: a.dunia.includes(h.dunia) ? a.dunia : [...a.dunia, h.dunia],
          },
        }
      })
      const bintangBaru = Math.max(0, bintang - h.bintangLama)
      return { benar: h.skor, bintangBaru, koin: h.skor + bintangBaru * KOIN_PER_BINTANG }
    },

    // Soal yang pernah salah kini dijawab benar di latihan ulang.
    catatPerbaikan() {
      if (!siswa) return
      ubahPermainan((kini) => {
        const a = harianKini(kini)
        return { koin: 1, harian: { ...a, benar: a.benar + 1, ulang: (a.ulang ?? 0) + 1 } }
      })
    },

    // Ambil hadiah satu misi harian. Hadiah terakhir hari itu ditambah bonus.
    ambilHadiah(id: string) {
      ubahPermainan((kini) => {
        const a = harianKini(kini)
        const daftar = misiHari(a, profil?.kelas)
        const m = daftar.find((x) => x.id === id)
        if (m?.status !== 'siap') return null
        const lengkap = daftar.every((x) => x.id === id || x.status === 'diambil')
        return { koin: m.hadiah + (lengkap ? BONUS_LENGKAP : 0), harian: { ...a, klaim: [...a.klaim, id] } }
      })
    },

    beli(k: Kostum) {
      ubahPermainan((kini) =>
        kini.kostum?.includes(k.id) || hitungSaldo(kini, totalBintang) < k.harga
          ? null
          : { kostum: k.id, pakai: { ...kini.pakai, [k.slot]: k.id } },
      )
    },

    // Pakai kostum yang dimiliki, atau lepas bila sedang dipakai.
    gantiPakaian(k: Kostum) {
      ubahPermainan((kini) =>
        kini.kostum?.includes(k.id)
          ? { pakai: { ...kini.pakai, [k.slot]: kini.pakai?.[k.slot] === k.id ? null : k.id } }
          : null,
      )
    },
  }
}
