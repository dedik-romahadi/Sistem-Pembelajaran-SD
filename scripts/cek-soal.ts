// Pemeriksa bank soal Bahasa Indonesia kelas 3.
// Jalankan: node scripts/cek-soal.ts            (semua bab)
//           node scripts/cek-soal.ts tempat-umum (satu bab)
// Memeriksa bentuk setiap soal, jawaban yang mungkin, soal ganda, dan sebaran jenis soal.
import { MODUL_BIND_3 } from '../src/data/bind-kelas3.ts'
import type { Soal } from '../src/data/kurikulum.ts'

const SLUG = ['tempat-umum', 'kalimat-ejaan', 'tokoh-pendapat', 'berbakti', 'peristiwa'] as const
const TARGET_TAMBAHAN = 180

const pilih = process.argv[2]
let galat = 0
const lapor = (bab: string, no: number, pesan: string) => {
  galat++
  console.log(`  ✖ ${bab} #${no}: ${pesan}`)
}

const norm = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

function kunci(s: Soal): string {
  const isi = (() => {
    switch (s.jenis) {
      case 'susun':
        return s.kata.join(' ')
      case 'urutkan':
        return s.langkah.join(' ')
      case 'pasangkan':
        return s.pasangan.flat().join(' ')
      case 'ketuk':
        return s.kalimat
      default:
        return ''
    }
  })()
  return norm(`${s.bacaan ?? ''} ${s.pertanyaan} ${isi}`)
}

function cekSoal(s: Soal, bab: string, no: number) {
  const teks = (v: unknown) => typeof v === 'string' && v.trim().length > 0
  if (!teks(s.pertanyaan)) lapor(bab, no, 'pertanyaan kosong')
  if (!teks(s.gambar)) lapor(bab, no, 'gambar (emoji) belum diisi')
  if ('id' in s && s.id) lapor(bab, no, 'jangan isi id; id dibuat otomatis')
  switch (s.jenis) {
    case undefined:
    case 'pilihan': {
      const p = s.pilihan
      if (!Array.isArray(p) || p.length < 3 || p.length > 4) lapor(bab, no, 'pilihan harus 3–4 butir')
      else {
        if (new Set(p.map(norm)).size !== p.length) lapor(bab, no, 'ada pilihan kembar')
        if (p.some((x) => !teks(x))) lapor(bab, no, 'ada pilihan kosong')
        if (!Number.isInteger(s.jawaban) || s.jawaban < 0 || s.jawaban >= p.length) lapor(bab, no, 'indeks jawaban di luar pilihan')
        if (s.ikonPilihan && s.ikonPilihan.length !== p.length) lapor(bab, no, 'jumlah ikonPilihan ≠ jumlah pilihan')
      }
      break
    }
    case 'benarSalah':
      if (typeof s.jawaban !== 'boolean') lapor(bab, no, 'jawaban benarSalah harus true/false')
      break
    case 'isian':
      if (!Array.isArray(s.jawaban) || s.jawaban.length === 0 || s.jawaban.some((x) => !teks(x)))
        lapor(bab, no, 'isian butuh minimal satu jawaban')
      if (!/\.\.\.\.|…|___/.test(s.pertanyaan) && !/\?$/.test(s.pertanyaan.trim()))
        lapor(bab, no, 'isian sebaiknya memakai "...." atau diakhiri tanda tanya')
      break
    case 'susun': {
      const k = s.kata
      if (!Array.isArray(k) || k.length < 3 || k.length > 8) lapor(bab, no, 'susun butuh 3–8 kepingan')
      else {
        if (!/^[A-Z"“]/.test(k[0])) lapor(bab, no, 'keping pertama susun harus diawali huruf kapital')
        if (!/[.?!"”]$/.test(k[k.length - 1])) lapor(bab, no, 'keping terakhir susun harus diakhiri tanda baca')
        if (k.some((x) => !teks(x))) lapor(bab, no, 'ada keping kosong')
      }
      break
    }
    case 'urutkan': {
      const l = s.langkah
      if (!Array.isArray(l) || l.length < 3 || l.length > 5) lapor(bab, no, 'urutkan butuh 3–5 langkah')
      else if (new Set(l.map(norm)).size !== l.length) lapor(bab, no, 'ada langkah kembar')
      break
    }
    case 'pasangkan': {
      const ps = s.pasangan
      if (!Array.isArray(ps) || ps.length < 3 || ps.length > 5) lapor(bab, no, 'pasangkan butuh 3–5 pasangan')
      else {
        if (new Set(ps.map(([a]) => norm(a))).size !== ps.length) lapor(bab, no, 'kolom kiri ada yang kembar')
        if (new Set(ps.map(([, b]) => norm(b))).size !== ps.length) lapor(bab, no, 'kolom kanan ada yang kembar')
      }
      break
    }
    case 'ketuk': {
      const kata = s.kalimat.split(' ')
      if (kata.some((k) => k === '')) lapor(bab, no, 'kalimat ketuk punya spasi ganda')
      if (!Number.isInteger(s.salah) || s.salah < 0 || s.salah >= kata.length) lapor(bab, no, 'indeks salah di luar kalimat')
      else if (kata[s.salah] === s.perbaikan)
        lapor(bab, no, 'perbaikan sama dengan kata yang salah')
      if (!teks(s.perbaikan)) lapor(bab, no, 'perbaikan kosong')
      break
    }
    default:
      lapor(bab, no, `jenis tidak dikenal: ${(s as { jenis?: string }).jenis}`)
  }
}

for (const slug of SLUG) {
  if (pilih && pilih !== slug) continue
  const id = `k3-bind-${slug}`
  const modul = MODUL_BIND_3.find((m) => m.id === id)
  if (!modul) throw new Error(`Modul ${id} tidak ditemukan`)
  let tambahan: Soal[] = []
  try {
    tambahan = ((await import(`../src/data/bank/bind3-${slug}.ts`)) as { TAMBAHAN: Soal[] }).TAMBAHAN
  } catch (err) {
    console.log(`\n${id}: file bank belum ada (${(err as Error).message.split('\n')[0]})`)
    galat++
    continue
  }
  console.log(`\n${id}: ${modul.kuis.length} soal awal + ${tambahan.length} soal tambahan`)
  if (tambahan.length !== TARGET_TAMBAHAN) lapor(id, 0, `jumlah soal tambahan ${tambahan.length}, harus ${TARGET_TAMBAHAN}`)
  tambahan.forEach((s, i) => cekSoal(s, id, i + 1))

  // Soal ganda: dibandingkan dengan 20 soal awal dan sesama soal tambahan.
  const terlihat = new Map<string, string>()
  modul.kuis.forEach((s, i) => terlihat.set(kunci(s), `awal #${i + 1}`))
  tambahan.forEach((s, i) => {
    const k = kunci(s)
    const ada = terlihat.get(k)
    if (ada) lapor(id, i + 1, `sama dengan soal ${ada}`)
    else terlihat.set(k, `tambahan #${i + 1}`)
  })

  // Sebaran jenis dan jawaban.
  const jenis: Record<string, number> = {}
  const posisi = [0, 0, 0, 0]
  let benar = 0
  let bs = 0
  for (const s of tambahan) {
    const j = s.jenis ?? (s.ikonPilihan ? 'gambar' : 'pilihan')
    const label = j === 'pilihan' && s.ikonPilihan ? 'gambar' : j
    jenis[label] = (jenis[label] ?? 0) + 1
    if ((s.jenis ?? 'pilihan') === 'pilihan' && 'pilihan' in s) posisi[s.jawaban]++
    if (s.jenis === 'benarSalah') {
      bs++
      if (s.jawaban) benar++
    }
  }
  console.log('  jenis :', JSON.stringify(jenis))
  console.log('  posisi jawaban pilihan (A,B,C,D):', posisi.join(', '))
  console.log(`  benar/salah: ${benar} benar, ${bs - benar} salah`)
}

console.log(galat ? `\n${galat} masalah ditemukan.` : '\nSemua soal lolos pemeriksaan.')
process.exitCode = galat ? 1 : 0
