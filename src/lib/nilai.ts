import { cariModul } from '../data/kurikulum'
import type { HasilKuis } from './hasil'

export function persen(skor: number, total: number) {
  return total ? Math.round((skor / total) * 100) : 0
}

// 3 bintang: ≥ 90; 2 bintang: ≥ 60; 1 bintang: ada jawaban benar.
export function hitungBintang(skor: number, total: number) {
  const p = persen(skor, total)
  if (p >= 90) return 3
  if (p >= 60) return 2
  return skor > 0 ? 1 : 0
}

export function tanggalLokal(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const h = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${h}`
}

// Streak masih berlaku bila terakhir belajar hari ini atau kemarin.
export function streakSaatIni(hari?: number, terakhir?: string) {
  if (!hari || !terakhir) return 0
  const kemarin = tanggalLokal(new Date(Date.now() - 864e5))
  return terakhir === tanggalLokal(new Date()) || terakhir === kemarin ? hari : 0
}

export type Lencana = {
  id: string
  ikon: string
  nama: string
  syarat: string
  didapat: boolean
}

export function hitungLencana(hasil: HasilKuis[], streak: number): Lencana[] {
  const totalBintang = hasil.reduce((s, h) => s + hitungBintang(h.skor, h.total), 0)
  const mapel = new Set(hasil.map((h) => cariModul(h.modulId)?.mapel.id).filter(Boolean))
  return [
    { id: 'pertama', ikon: '🌱', nama: 'Langkah Pertama', syarat: 'Selesaikan 1 latihan', didapat: hasil.length >= 1 },
    {
      id: 'sempurna',
      ikon: '💯',
      nama: 'Nilai Sempurna',
      syarat: 'Jawab benar semua soal dalam 1 latihan',
      didapat: hasil.some((h) => h.skor === h.total),
    },
    { id: 'bintang', ikon: '🌟', nama: 'Kolektor Bintang', syarat: 'Kumpulkan 10 bintang', didapat: totalBintang >= 10 },
    { id: 'penjelajah', ikon: '🧭', nama: 'Penjelajah', syarat: 'Berlatih di 3 mata pelajaran', didapat: mapel.size >= 3 },
    { id: 'streak', ikon: '🔥', nama: 'Semangat 3 Hari', syarat: 'Belajar 3 hari berturut-turut', didapat: streak >= 3 },
    { id: 'rajin', ikon: '📚', nama: 'Rajin Berlatih', syarat: 'Selesaikan 5 latihan', didapat: hasil.length >= 5 },
  ]
}
