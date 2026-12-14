import type { Soal } from '../data/kurikulum'

// Posisi jawaban benar pada pilihan ganda (dan pilih gambar) diacak setiap kali soal dikerjakan.
// Posisi terakhir tiap soal disimpan di perangkat, sehingga saat diulang jawabannya selalu pindah tempat.
const KUNCI = 'sd-posisi-jawaban'

function baca(): Record<string, number> {
  try {
    return (JSON.parse(localStorage.getItem(KUNCI) ?? 'null') as Record<string, number> | null) ?? {}
  } catch {
    return {}
  }
}

function acakUrutan(n: number) {
  const urut = [...Array(n).keys()]
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[urut[i], urut[j]] = [urut[j], urut[i]]
  }
  return urut
}

/** Salinan daftar soal dengan urutan pilihan diacak; posisi jawaban benar selalu berbeda dari sebelumnya. */
export function acakPosisiJawaban(daftar: Soal[]): Soal[] {
  const riwayat = baca()
  return daftar.map((s) => {
    if ((s.jenis ?? 'pilihan') !== 'pilihan' || !('pilihan' in s) || s.pilihan.length < 2) return s
    const n = s.pilihan.length
    const sebelumnya = s.id ? riwayat[s.id] : undefined
    // Posisi baru untuk jawaban benar: acak, tetapi tidak sama dengan posisi terakhir.
    const calon = [...Array(n).keys()].filter((i) => i !== (sebelumnya ?? -1))
    const posisiBaru = calon[Math.floor(Math.random() * calon.length)]
    // Pilihan lain diacak mengisi posisi sisanya.
    const lain = acakUrutan(n).filter((i) => i !== s.jawaban)
    const urutan = Array<number>(n)
    urutan[posisiBaru] = s.jawaban
    for (let i = 0, k = 0; i < n; i++) if (i !== posisiBaru) urutan[i] = lain[k++]
    return {
      ...s,
      pilihan: urutan.map((i) => s.pilihan[i]),
      jawaban: posisiBaru,
      ...(s.ikonPilihan && { ikonPilihan: urutan.map((i) => s.ikonPilihan![i]) }),
    }
  })
}

/** Simpan posisi jawaban yang benar-benar ditampilkan (dipanggil sesudah render, bukan saat mengacak). */
export function ingatPosisiJawaban(daftar: Soal[]) {
  const riwayat = baca()
  for (const s of daftar) if (s.id && (s.jenis ?? 'pilihan') === 'pilihan' && 'pilihan' in s) riwayat[s.id] = s.jawaban
  try {
    localStorage.setItem(KUNCI, JSON.stringify(riwayat))
  } catch {
    // Penyimpanan penuh atau diblokir: pengacakan tetap jalan, hanya tanpa ingatan posisi.
  }
}
