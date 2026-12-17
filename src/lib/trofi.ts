import { useMemo } from 'react'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { useAuth } from './auth'
import type { HasilKuis } from './hasil'
import { hitungBintang, tanggalLokal } from './nilai'
import { SOAL_PER_LATIHAN } from './paket'
import { useProgres } from './progres'
import { DAFTAR_KOSTUM, KOIN_PER_BINTANG, type Permainan } from './permainan'

// Trofi siswa. Syaratnya dihitung dari nilai, streak, dan data permainan. Trofi yang sudah didapat dicatat di
// `users/{uid}.permainan.trofi`, jadi trofi yang syaratnya sementara (streak, kombo, misi hari ini) tidak hilang.
export type Tingkat = 'perunggu' | 'perak' | 'emas' | 'berlian'
export type Bentuk = 'piala' | 'medali' | 'perisai' | 'bintang'

export type Trofi = {
  id: string
  seri: string
  ikon: string
  nama: string
  syarat: string
  tingkat: Tingkat
  bentuk: Bentuk
  target: number
  capai: number // kemajuan saat ini, paling besar `target`
  satuan: string // mis. "latihan", untuk teks "Tinggal 3 latihan lagi"
  hadiah: number // koin saat trofi didapat
  didapat: boolean
}

export type Seri = { id: string; nama: string; ikon: string; ajakan: string }

export const DAFTAR_SERI: Seri[] = [
  { id: 'latihan', nama: 'Rajin Berlatih', ikon: '📚', ajakan: 'Selesaikan latihan di modul yang berbeda.' },
  { id: 'bintang', nama: 'Kolektor Bintang', ikon: '⭐', ajakan: 'Kumpulkan bintang dari setiap latihan.' },
  { id: 'sempurna', nama: 'Nilai Sempurna', ikon: '💯', ajakan: 'Jawab benar semua soal dalam satu latihan.' },
  { id: 'semangat', nama: 'Semangat Setiap Hari', ikon: '🔥', ajakan: 'Belajar setiap hari tanpa terputus.' },
  { id: 'mapel', nama: 'Jagoan Pelajaran', ikon: '🎓', ajakan: 'Tamatkan semua modul satu pelajaran.' },
  { id: 'misi', nama: 'Misi dan Kombo', ikon: '🎯', ajakan: 'Jawab benar berturut-turut dan tuntaskan misi harian.' },
  { id: 'owi', nama: 'Gaya Owi', ikon: '🎩', ajakan: 'Belikan kostum untuk Owi di Kamar Owi.' },
  { id: 'koin', nama: 'Harta Karun', ikon: '💰', ajakan: 'Kumpulkan koin dari belajar.' },
  { id: 'istimewa', nama: 'Momen Istimewa', ikon: '🌈', ajakan: 'Trofi kejutan untuk kebiasaan baik.' },
]

export const NAMA_TINGKAT: Record<Tingkat, string> = {
  perunggu: 'Perunggu',
  perak: 'Perak',
  emas: 'Emas',
  berlian: 'Berlian',
}

const HADIAH: Record<Tingkat, number> = { perunggu: 10, perak: 20, emas: 40, berlian: 80 }
const URUT_TINGKAT: Tingkat[] = ['perunggu', 'perak', 'emas', 'berlian']

export type DataTrofi = {
  hasil: HasilKuis[] // nilai terbaik per modul milik siswa ini
  kelas?: number
  streak: number // hari belajar berturut-turut saat ini
  permainan?: Permainan
}

type Anak = Omit<Trofi, 'seri' | 'hadiah' | 'didapat' | 'capai' | 'bentuk'> & {
  capai: number
  bentuk?: Bentuk
}

// Satu seri bertingkat: trofi ke-i memakai tingkat ke-i. Tingkat yang targetnya melebihi `batas`
// (mis. jumlah modul di kelas itu) tidak ditampilkan karena belum mungkin dicapai.
function tangga(
  dasar: { id: string; satuan: string; capai: number; bentuk: Bentuk; batas?: number },
  anak: { target: number; ikon: string; nama: string; syarat: string }[],
): Anak[] {
  return anak.flatMap((a, i) =>
    dasar.batas !== undefined && a.target > dasar.batas
      ? []
      : [{ ...a, id: `${dasar.id}-${a.target}`, tingkat: URUT_TINGKAT[i], satuan: dasar.satuan, capai: dasar.capai, bentuk: dasar.bentuk }],
  )
}

export function hitungTrofi({ hasil, kelas, streak, permainan }: DataTrofi): Trofi[] {
  const dicatat = new Set(permainan?.trofi ?? [])
  const bintang = (h: HasilKuis) => hitungBintang(h.skor, h.total)
  const totalBintang = hasil.reduce((n, h) => n + bintang(h), 0)
  const sempurna = hasil.filter((h) => h.total > 0 && h.skor === h.total).length

  // Pelajaran yang punya modul di kelas siswa.
  const mapelKelas = DAFTAR_MAPEL.map((m) => ({ mapel: m, modul: MODUL[`${kelas}-${m.id}`] ?? [] })).filter(
    (x) => x.modul.length > 0,
  )
  const jumlahModul = mapelKelas.reduce((n, x) => n + x.modul.length, 0) || 1
  const nilaiModul = new Map(hasil.map((h) => [h.modulId, h]))
  const mapelDicoba = mapelKelas.filter((x) => x.modul.some((m) => nilaiModul.has(m.id))).length
  const kuisTerpanjang = Math.max(
    1,
    ...mapelKelas.flatMap((x) => x.modul.map((m) => Math.min(m.kuis.length, SOAL_PER_LATIHAN))),
  )

  const hariIni = tanggalLokal(new Date())
  const harian = permainan?.harian?.tgl === hariIni ? permainan.harian : undefined
  const kostum = permainan?.kostum?.length ?? 0
  const koinTerkumpul = (permainan?.koin ?? 0) + totalBintang * KOIN_PER_BINTANG
  const jam = (h: HasilKuis) => new Date(h.waktu).getHours()
  const hari = (h: HasilKuis) => new Date(h.waktu).getDay()

  const seri: Record<string, Anak[]> = {
    latihan: tangga({ id: 'latihan', satuan: 'latihan', capai: hasil.length, bentuk: 'piala', batas: jumlahModul }, [
      { target: 1, ikon: '🌱', nama: 'Langkah Pertama', syarat: 'Selesaikan 1 latihan' },
      { target: 5, ikon: '📚', nama: 'Rajin Berlatih', syarat: 'Selesaikan latihan di 5 modul' },
      { target: 10, ikon: '🏃', nama: 'Pejuang Latihan', syarat: 'Selesaikan latihan di 10 modul' },
      { target: 20, ikon: '🏆', nama: 'Juara Latihan', syarat: 'Selesaikan latihan di 20 modul' },
    ]),
    bintang: tangga(
      { id: 'bintang', satuan: 'bintang', capai: totalBintang, bentuk: 'bintang', batas: jumlahModul * 3 },
      [
        { target: 10, ikon: '⭐', nama: 'Pengumpul Bintang', syarat: 'Kumpulkan 10 bintang' },
        { target: 25, ikon: '🌟', nama: 'Kolektor Bintang', syarat: 'Kumpulkan 25 bintang' },
        { target: 45, ikon: '✨', nama: 'Bintang Kelas', syarat: 'Kumpulkan 45 bintang' },
        { target: 65, ikon: '🌠', nama: 'Raja Bintang', syarat: 'Kumpulkan 65 bintang' },
      ],
    ),
    sempurna: tangga({ id: 'sempurna', satuan: 'nilai sempurna', capai: sempurna, bentuk: 'medali', batas: jumlahModul }, [
      { target: 1, ikon: '💯', nama: 'Nilai Sempurna', syarat: 'Raih nilai 100 di 1 latihan' },
      { target: 3, ikon: '🎯', nama: 'Tepat Sasaran', syarat: 'Raih nilai 100 di 3 latihan' },
      { target: 8, ikon: '🧠', nama: 'Otak Cemerlang', syarat: 'Raih nilai 100 di 8 latihan' },
      { target: 15, ikon: '👑', nama: 'Master Sempurna', syarat: 'Raih nilai 100 di 15 latihan' },
    ]),
    semangat: tangga({ id: 'semangat', satuan: 'hari', capai: streak, bentuk: 'perisai' }, [
      { target: 3, ikon: '🔥', nama: 'Semangat 3 Hari', syarat: 'Belajar 3 hari berturut-turut' },
      { target: 7, ikon: '📅', nama: 'Seminggu Penuh', syarat: 'Belajar 7 hari berturut-turut' },
      { target: 14, ikon: '💪', nama: 'Dua Minggu Hebat', syarat: 'Belajar 14 hari berturut-turut' },
      { target: 30, ikon: '🦸', nama: 'Sebulan Juara', syarat: 'Belajar 30 hari berturut-turut' },
    ]),
    mapel: [
      {
        id: 'jelajah-2',
        ikon: '🧭',
        nama: 'Penjelajah',
        syarat: 'Berlatih di 2 pelajaran',
        tingkat: 'perunggu' as Tingkat,
        target: 2,
        capai: mapelDicoba,
        satuan: 'pelajaran',
        bentuk: 'bintang' as Bentuk,
      },
      ...(mapelKelas.length > 2
        ? [
            {
              id: 'jelajah-semua',
              ikon: '🗺️',
              nama: 'Penjelajah Hebat',
              syarat: `Berlatih di semua ${mapelKelas.length} pelajaran`,
              tingkat: 'perak' as Tingkat,
              target: mapelKelas.length,
              capai: mapelDicoba,
              satuan: 'pelajaran',
              bentuk: 'bintang' as Bentuk,
            },
          ]
        : []),
      ...mapelKelas.flatMap(({ mapel, modul }) => [
        {
          id: `tamat-${mapel.id}`,
          ikon: mapel.ikon,
          nama: `Tamat ${mapel.nama}`,
          syarat: `Selesaikan semua ${modul.length} modul ${mapel.nama}`,
          tingkat: 'perak' as Tingkat,
          target: modul.length,
          capai: modul.filter((m) => nilaiModul.has(m.id)).length,
          satuan: 'modul',
        },
        {
          id: `raja-${mapel.id}`,
          ikon: mapel.ikon,
          nama: `Bintang ${mapel.nama}`,
          syarat: `Raih 3 bintang di semua modul ${mapel.nama}`,
          tingkat: 'emas' as Tingkat,
          target: modul.length,
          capai: modul.filter((m) => {
            const h = nilaiModul.get(m.id)
            return h && bintang(h) === 3
          }).length,
          satuan: 'modul',
        },
      ]),
    ],
    misi: [
      ...tangga(
        {
          id: 'kombo',
          satuan: 'jawaban benar beruntun',
          capai: harian?.kombo ?? 0,
          bentuk: 'piala',
          batas: kuisTerpanjang,
        },
        [
          { target: 5, ikon: '⚡', nama: 'Kombo 5', syarat: 'Jawab benar 5 soal berturut-turut dalam satu misi' },
          { target: 10, ikon: '🚀', nama: 'Kombo 10', syarat: 'Jawab benar 10 soal berturut-turut dalam satu misi' },
          { target: 20, ikon: '☄️', nama: 'Kombo Sempurna', syarat: 'Jawab benar 20 soal berturut-turut dalam satu misi' },
        ],
      ),
      {
        id: 'misi-tuntas',
        ikon: '🎁',
        nama: 'Misi Tuntas',
        syarat: 'Ambil hadiah ketiga misi harian dalam satu hari',
        tingkat: 'emas',
        target: 3,
        capai: harian?.klaim.length ?? 0,
        satuan: 'hadiah misi hari ini',
      },
    ],
    owi: tangga({ id: 'kostum', satuan: 'kostum', capai: kostum, bentuk: 'medali' }, [
      { target: 1, ikon: '🎀', nama: 'Kostum Pertama', syarat: 'Beli 1 kostum untuk Owi' },
      { target: 4, ikon: '🎩', nama: 'Owi Bergaya', syarat: 'Beli 4 kostum untuk Owi' },
      { target: 8, ikon: '🕶️', nama: 'Owi Modis', syarat: 'Beli 8 kostum untuk Owi' },
      { target: DAFTAR_KOSTUM.length, ikon: '🦉', nama: 'Lemari Owi Penuh', syarat: `Beli semua ${DAFTAR_KOSTUM.length} kostum Owi` },
    ]),
    koin: tangga({ id: 'koin', satuan: 'koin', capai: koinTerkumpul, bentuk: 'bintang' }, [
      { target: 100, ikon: '🐷', nama: 'Celengan Penuh', syarat: 'Kumpulkan 100 koin dari belajar' },
      { target: 300, ikon: '👛', nama: 'Dompet Tebal', syarat: 'Kumpulkan 300 koin dari belajar' },
      { target: 600, ikon: '💰', nama: 'Peti Harta', syarat: 'Kumpulkan 600 koin dari belajar' },
      { target: 1000, ikon: '💎', nama: 'Raja Koin', syarat: 'Kumpulkan 1.000 koin dari belajar' },
    ]),
    istimewa: [
      {
        id: 'pagi',
        ikon: '🌅',
        nama: 'Burung Pagi',
        syarat: 'Selesaikan latihan sebelum pukul 07.00',
        tingkat: 'perunggu',
        target: 1,
        capai: hasil.some((h) => jam(h) >= 4 && jam(h) < 7) ? 1 : 0,
        satuan: 'latihan pagi',
        bentuk: 'perisai',
      },
      {
        id: 'pekan',
        ikon: '🎈',
        nama: 'Akhir Pekan Ceria',
        syarat: 'Selesaikan latihan pada hari Sabtu atau Minggu',
        tingkat: 'perunggu',
        target: 1,
        capai: hasil.some((h) => hari(h) === 0 || hari(h) === 6) ? 1 : 0,
        satuan: 'latihan akhir pekan',
        bentuk: 'perisai',
      },
      {
        id: 'bangkit-1',
        ikon: '🌻',
        nama: 'Pantang Menyerah',
        syarat: 'Perbaiki 1 soal yang pernah salah di Latihan Ulang',
        tingkat: 'perak',
        target: 1,
        capai: harian?.ulang ?? 0,
        satuan: 'soal diperbaiki',
        bentuk: 'perisai',
      },
      {
        id: 'bangkit-10',
        ikon: '🦁',
        nama: 'Berani Mencoba Lagi',
        syarat: 'Perbaiki 10 soal yang pernah salah dalam satu hari',
        tingkat: 'emas',
        target: 10,
        capai: harian?.ulang ?? 0,
        satuan: 'soal diperbaiki hari ini',
        bentuk: 'perisai',
      },
    ],
  }

  const bentukSeri: Record<string, Bentuk> = { mapel: 'medali', misi: 'piala', istimewa: 'perisai' }
  return DAFTAR_SERI.flatMap((s) =>
    (seri[s.id] ?? []).map((a): Trofi => {
      const didapat = dicatat.has(a.id) || a.capai >= a.target
      return {
        ...a,
        seri: s.id,
        bentuk: a.bentuk ?? bentukSeri[s.id] ?? 'piala',
        capai: didapat ? a.target : Math.min(a.capai, a.target),
        hadiah: HADIAH[a.tingkat],
        didapat,
      }
    }),
  )
}

// Trofi yang belum didapat dan paling dekat tercapai, untuk menyemangati.
export function trofiTerdekat(daftar: Trofi[], banyak = 2): Trofi[] {
  return daftar
    .filter((t) => !t.didapat && t.capai > 0)
    .sort((a, b) => b.capai / b.target - a.capai / a.target || a.target - a.capai - (b.target - b.capai))
    .slice(0, banyak)
}

// Trofi siswa yang sedang masuk (kosong untuk guru, orang tua, dan tamu).
export function useTrofi() {
  const { profil } = useAuth()
  const { hasil, streak } = useProgres()
  const siswa = profil?.peran === 'siswa' ? profil : null
  const kelas = siswa?.kelas
  const permainan = siswa?.permainan
  const daftar = useMemo(
    () => (siswa ? hitungTrofi({ hasil, kelas, streak, permainan }) : []),
    [siswa, hasil, kelas, streak, permainan],
  )
  return { siswa: !!siswa, daftar }
}
