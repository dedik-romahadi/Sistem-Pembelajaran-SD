// Struktur kurikulum: kelas → mata pelajaran → modul (materi + kuis).
// Isi di bawah adalah CONTOH awal; tambahkan modul baru dengan pola yang sama.

import { MODUL_BIND_3 } from './bind-kelas3'
import { TAMBAHAN as BIND3_BERBAKTI } from './bank/bind3-berbakti'
import { TAMBAHAN as BIND3_KALIMAT } from './bank/bind3-kalimat-ejaan'
import { TAMBAHAN as BIND3_PERISTIWA } from './bank/bind3-peristiwa'
import { TAMBAHAN as BIND3_TEMPAT } from './bank/bind3-tempat-umum'
import { TAMBAHAN as BIND3_TOKOH } from './bank/bind3-tokoh-pendapat'

// Bank soal tambahan Bahasa Indonesia kelas 3 (180 soal per bab) disambung SETELAH 20 soal awal,
// sehingga id soal lama (`${modulId}-1` … `-20`) tidak berubah.
const BANK_BIND_3: Record<string, Soal[]> = {
  'k3-bind-tempat-umum': BIND3_TEMPAT,
  'k3-bind-kalimat-ejaan': BIND3_KALIMAT,
  'k3-bind-tokoh-pendapat': BIND3_TOKOH,
  'k3-bind-berbakti': BIND3_BERBAKTI,
  'k3-bind-peristiwa': BIND3_PERISTIWA,
}

export type Gerak = 'melayang' | 'goyang' | 'lompat' | 'denyut' | 'geser'

type SoalDasar = {
  id?: string // diisi otomatis: `${modulId}-${nomor}`
  pertanyaan: string
  bacaan?: string // teks pendek yang dibaca sebelum menjawab (boleh berbaris)
  gambar?: string // ilustrasi emoji
  gerak?: Gerak // animasi ilustrasi
  pembahasan?: string
}

// Pilihan ganda (bawaan). Bila `ikonPilihan` diisi, pilihan tampil sebagai kartu bergambar.
export type SoalPilihan = SoalDasar & {
  jenis?: 'pilihan'
  pilihan: string[]
  jawaban: number // indeks pilihan yang benar
  ikonPilihan?: string[]
}

// Susun kata: ketuk kata/frasa sesuai urutan kalimat yang benar.
export type SoalSusun = SoalDasar & { jenis: 'susun'; kata: string[] }

// Urutkan: ketuk kalimat/langkah sesuai urutan yang benar.
export type SoalUrutkan = SoalDasar & { jenis: 'urutkan'; langkah: string[] }

// Benar atau salah: `pertanyaan` berisi pernyataan.
export type SoalBenarSalah = SoalDasar & { jenis: 'benarSalah'; jawaban: boolean }

// Isian singkat: semua jawaban yang diterima (huruf besar/kecil dan titik di akhir diabaikan).
export type SoalIsian = SoalDasar & { jenis: 'isian'; jawaban: string[]; petunjuk?: string }

// Pasangkan kiri–kanan. Teks di kolom kanan harus berbeda semua.
export type SoalPasangkan = SoalDasar & { jenis: 'pasangkan'; pasangan: [string, string][] }

// Temukan kesalahan: ketuk kata yang salah dalam kalimat (dipisah spasi).
export type SoalKetuk = SoalDasar & { jenis: 'ketuk'; kalimat: string; salah: number; perbaikan: string }

export type Soal = SoalPilihan | SoalSusun | SoalUrutkan | SoalBenarSalah | SoalIsian | SoalPasangkan | SoalKetuk

export type Modul = {
  id: string // unik di seluruh aplikasi, mis. "k1-mat-bilangan"
  judul: string
  gambar?: string // emoji sampul modul
  ringkasan: string
  materi: string[] // paragraf materi
  kuis: Soal[]
}

export type Mapel = {
  id: string
  nama: string
  ikon: string
  warna: string
}

export type Kelas = {
  nomor: number
  fase: 'A' | 'B' | 'C' // fase Kurikulum Merdeka
}

export const DAFTAR_KELAS: Kelas[] = [
  { nomor: 1, fase: 'A' },
  { nomor: 2, fase: 'A' },
  { nomor: 3, fase: 'B' },
  { nomor: 4, fase: 'B' },
  { nomor: 5, fase: 'C' },
  { nomor: 6, fase: 'C' },
]

export const DAFTAR_MAPEL: Mapel[] = [
  { id: 'mat', nama: 'Matematika', ikon: '🔢', warna: '#2563eb' },
  { id: 'bind', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#dc2626' },
  { id: 'ipas', nama: 'IPAS', ikon: '🌱', warna: '#16a34a' },
  { id: 'pp', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#b45309' },
  { id: 'bing', nama: 'Bahasa Inggris', ikon: '🔤', warna: '#7c3aed' },
  { id: 'pai', nama: 'Pendidikan Agama Islam', ikon: '🕌', warna: '#0d9488' },
  { id: 'arab', nama: 'Bahasa Arab', ikon: '🌙', warna: '#be185d' },
]

// Modul kelas 3 yang tiap babnya disimpan sebagai file sendiri: src/data/kelas3/<mapel>/<nama>.ts
// (mengekspor MODUL_INI). Urutan bab mengikuti buku pegangan sekolah.
const BERKAS_KELAS3 = import.meta.glob<{ MODUL_INI: Modul }>('./kelas3/*/*.ts', { eager: true })
const URUTAN_KELAS3: Record<string, string[]> = {
  mat: ['bilangan', 'tambah-kurang', 'kali-bagi', 'pengukuran'],
  pai: ['ibadah', 'hati', 'amalan-hati', 'ibadah-lisan', 'taharah', 'salat'],
  arab: ['ke-masjid', 'di-masjid-1', 'wudu', 'di-masjid-2', 'pasar-1', 'pasar-2', 'restoran', 'klinik'],
}
function modulKelas3(mapel: string): Modul[] {
  return URUTAN_KELAS3[mapel].flatMap((nama) => BERKAS_KELAS3[`./kelas3/${mapel}/${nama}.ts`]?.MODUL_INI ?? [])
}

// Modul kelas 2: src/data/kelas2/<mapel>/<nama>.ts (mengekspor MODUL_INI), urutan mengikuti buku pegangan.
const BERKAS_KELAS2 = import.meta.glob<{ MODUL_INI: Modul }>('./kelas2/*/*.ts', { eager: true })
const URUTAN_KELAS2: Record<string, string[]> = {
  arab: [
    'perkenalan', 'anggota-badan', 'pakaian', 'keluarga', 'pekerjaan', 'kamar-tidur', 'ruang-keluarga',
    'dapur', 'kamar-mandi', 'kelas', 'kantor', 'kantin', 'halaman-sekolah',
  ],
}
function modulKelas2(mapel: string): Modul[] {
  return URUTAN_KELAS2[mapel].flatMap((nama) => BERKAS_KELAS2[`./kelas2/${mapel}/${nama}.ts`]?.MODUL_INI ?? [])
}

// Kunci: `${kelas}-${mapelId}`
export const MODUL: Record<string, Modul[]> = {
  '2-arab': modulKelas2('arab'),
  '3-mat': modulKelas3('mat'),
  '3-pai': modulKelas3('pai'),
  '3-arab': modulKelas3('arab'),
  '3-bind': MODUL_BIND_3.map((m) => ({ ...m, kuis: [...m.kuis, ...(BANK_BIND_3[m.id] ?? [])] })),
  '1-mat': [
    {
      id: 'k1-mat-bilangan',
      judul: 'Mengenal Bilangan 1 sampai 10',
      ringkasan: 'Membilang benda dan menulis lambang bilangan.',
      materi: [
        'Bilangan dipakai untuk menghitung banyak benda. Kita mulai dari 1, 2, 3, sampai 10.',
        'Coba hitung jarimu satu per satu. Satu tangan punya 5 jari. Dua tangan punya 10 jari.',
        'Bilangan yang lebih besar berarti bendanya lebih banyak. 7 lebih banyak daripada 4.',
      ],
      kuis: [
        { pertanyaan: '🍎🍎🍎 Ada berapa apel?', pilihan: ['2', '3', '4'], jawaban: 1 },
        { pertanyaan: 'Berapa jumlah jari pada satu tangan?', pilihan: ['5', '10', '4'], jawaban: 0 },
        {
          pertanyaan: 'Mana yang lebih banyak?',
          pilihan: ['4', '7', 'Sama banyak'],
          jawaban: 1,
          pembahasan: '7 lebih besar daripada 4.',
        },
      ],
    },
  ],
  '1-bind': [
    {
      id: 'k1-bind-vokal',
      judul: 'Huruf Vokal',
      ringkasan: 'Mengenal huruf a, i, u, e, o.',
      materi: [
        'Huruf vokal ada lima: a, i, u, e, o.',
        'Setiap kata dalam bahasa Indonesia memiliki huruf vokal. Contoh: b-a-j-u, b-u-k-u.',
      ],
      kuis: [
        { pertanyaan: 'Manakah huruf vokal?', pilihan: ['b', 'a', 'k'], jawaban: 1 },
        { pertanyaan: 'Huruf vokal pada kata "buku" adalah …', pilihan: ['b dan k', 'u', 'a'], jawaban: 1 },
      ],
    },
  ],
  '4-ipas': [
    {
      id: 'k4-ipas-tumbuhan',
      judul: 'Bagian Tubuh Tumbuhan',
      ringkasan: 'Akar, batang, daun, bunga, dan fungsinya.',
      materi: [
        'Akar menyerap air dan zat hara dari tanah serta menahan tumbuhan agar tidak roboh.',
        'Batang mengangkut air dari akar ke daun. Daun membuat makanan melalui fotosintesis dengan bantuan cahaya matahari.',
        'Bunga adalah alat perkembangbiakan tumbuhan.',
      ],
      kuis: [
        { pertanyaan: 'Bagian tumbuhan yang menyerap air dari tanah adalah …', pilihan: ['Daun', 'Akar', 'Bunga'], jawaban: 1 },
        { pertanyaan: 'Fotosintesis terjadi di …', pilihan: ['Daun', 'Batang', 'Akar'], jawaban: 0 },
        { pertanyaan: 'Fungsi bunga adalah …', pilihan: ['Mengangkut air', 'Perkembangbiakan', 'Menyimpan udara'], jawaban: 1 },
      ],
    },
  ],
  '5-mat': [
    {
      id: 'k5-mat-pecahan',
      judul: 'Penjumlahan Pecahan',
      ringkasan: 'Menjumlahkan pecahan berpenyebut sama dan berbeda.',
      materi: [
        'Jika penyebutnya sama, jumlahkan pembilangnya saja: 1/5 + 2/5 = 3/5.',
        'Jika penyebutnya berbeda, samakan dulu penyebutnya dengan KPK. Contoh: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.',
      ],
      kuis: [
        { pertanyaan: '2/7 + 3/7 = …', pilihan: ['5/14', '5/7', '6/7'], jawaban: 1 },
        {
          pertanyaan: '1/2 + 1/4 = …',
          pilihan: ['2/6', '3/4', '2/4'],
          jawaban: 1,
          pembahasan: '1/2 = 2/4, jadi 2/4 + 1/4 = 3/4.',
        },
      ],
    },
  ],
}


// Beri id tetap pada setiap soal dan buat indeks id → soal.
const INDEKS_SOAL = new Map<string, { soal: Soal; modulId: string }>()
for (const daftar of Object.values(MODUL)) {
  for (const m of daftar) {
    m.kuis.forEach((s, i) => {
      s.id ??= `${m.id}-${i + 1}`
      INDEKS_SOAL.set(s.id, { soal: s, modulId: m.id })
    })
  }
}

export function cariSoal(id: string) {
  return INDEKS_SOAL.get(id) ?? null
}

export function cariModul(id: string): { modul: Modul; kelas: number; mapel: Mapel } | null {
  for (const [kunci, daftar] of Object.entries(MODUL)) {
    const modul = daftar.find((m) => m.id === id)
    if (modul) {
      const [kelas, mapelId] = kunci.split('-')
      const mapel = DAFTAR_MAPEL.find((m) => m.id === mapelId)!
      return { modul, kelas: Number(kelas), mapel }
    }
  }
  return null
}
