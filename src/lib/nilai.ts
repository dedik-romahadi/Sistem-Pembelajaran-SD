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
