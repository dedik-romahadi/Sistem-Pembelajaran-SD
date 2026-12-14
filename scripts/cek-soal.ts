// Pemeriksa bank soal Bahasa Indonesia kelas 3.
// Jalankan: node scripts/cek-soal.ts            (semua bab)
//           node scripts/cek-soal.ts tempat-umum (satu bab)
// Memeriksa bentuk setiap soal, jawaban yang mungkin, soal ganda, dan sebaran jenis soal.
import { MODUL_BIND_3 } from '../src/data/bind-kelas3.ts'
import type { Soal } from '../src/data/kurikulum.ts'
import { cekSoal, hitung, kunci, lapor, sebaran } from './cek-umum.ts'

const SLUG = ['tempat-umum', 'kalimat-ejaan', 'tokoh-pendapat', 'berbakti', 'peristiwa'] as const
const TARGET_TAMBAHAN = 180

const pilih = process.argv[2]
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
    hitung.galat++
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

  sebaran(tambahan)
}

console.log(hitung.galat ? `\n${hitung.galat} masalah ditemukan.` : '\nSemua soal lolos pemeriksaan.')
process.exitCode = hitung.galat ? 1 : 0
