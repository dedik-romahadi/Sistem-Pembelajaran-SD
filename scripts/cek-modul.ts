// Pemeriksa satu modul utuh (materi + bank soal) yang disimpan sebagai file sendiri.
// Jalankan: node scripts/cek-modul.ts src/data/kelas3/mat/bilangan.ts
// File harus mengekspor `MODUL_INI: Modul` dengan TARGET soal.
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import type { Modul } from '../src/data/kurikulum.ts'
import { cekSoal, hitung, kunci, lapor, sebaran } from './cek-umum.ts'

const TARGET = 200
const berkas = process.argv[2]
if (!berkas) throw new Error('Sebutkan file modul, mis. src/data/kelas3/mat/bilangan.ts')
const { MODUL_INI: m } = (await import(pathToFileURL(resolve(berkas)).href)) as { MODUL_INI: Modul }
const id = m?.id ?? '(tanpa id)'
if (!m) lapor(berkas, 0, 'tidak mengekspor MODUL_INI')
else {
  if (!/^k[23]-[a-z]+-[a-z0-9-]+$/.test(m.id)) lapor(id, 0, 'id modul harus berbentuk k2-<mapel>-<nama> atau k3-<mapel>-<nama>')
  if (!m.judul?.trim() || !m.ringkasan?.trim() || !m.gambar?.trim()) lapor(id, 0, 'judul, ringkasan, dan gambar wajib diisi')
  if (!Array.isArray(m.materi) || m.materi.length < 4 || m.materi.length > 10) lapor(id, 0, 'materi harus 4–10 paragraf')
  console.log(`\n${id}: ${m.kuis.length} soal, ${m.materi.length} paragraf materi`)
  if (m.kuis.length !== TARGET) lapor(id, 0, `jumlah soal ${m.kuis.length}, harus ${TARGET}`)
  m.kuis.forEach((s, i) => cekSoal(s, id, i + 1))
  const terlihat = new Map<string, number>()
  m.kuis.forEach((s, i) => {
    const k = kunci(s)
    const ada = terlihat.get(k)
    if (ada) lapor(id, i + 1, `sama dengan soal #${ada}`)
    else terlihat.set(k, i + 1)
  })
  sebaran(m.kuis)
}
console.log(hitung.galat ? `\n${hitung.galat} masalah ditemukan.` : '\nSemua soal lolos pemeriksaan.')
process.exitCode = hitung.galat ? 1 : 0
