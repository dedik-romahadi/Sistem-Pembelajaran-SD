// Tampilan permainan (peta petualangan + misi 4 babak). Mata pelajaran yang tidak terdaftar di sini
// tetap memakai daftar modul dan kuis biasa.
export type JenisHiasan = 'palem' | 'tenda' | 'rumah' | 'lentera' | 'sekolah' | 'pohon' | 'semak'

export type Wilayah = {
  nama: string
  ikon: string
  jumlah: number // banyaknya modul di wilayah ini, menurut urutan modul
  atas: string // warna latar atas
  bawah: string // warna latar bawah
  hiasan: JenisHiasan[]
}

const DUNIA: Record<string, Wilayah[]> = {
  '2-arab': [
    { nama: 'Oasis Keluarga', ikon: '🌴', jumlah: 5, atas: '#d9f99d', bawah: '#86efac', hiasan: ['palem', 'tenda', 'semak'] },
    { nama: 'Kampung Rumah', ikon: '🏠', jumlah: 4, atas: '#fde68a', bawah: '#fdba74', hiasan: ['rumah', 'lentera', 'palem'] },
    { nama: 'Kota Sekolah', ikon: '🏫', jumlah: 4, atas: '#bae6fd', bawah: '#a5b4fc', hiasan: ['sekolah', 'pohon', 'semak'] },
  ],
}

export function duniaMapel(kelas: string | number | undefined, mapel: string | undefined): Wilayah[] | null {
  return DUNIA[`${kelas}-${mapel}`] ?? null
}

export const SOAL_PER_BABAK = 5
