// Tampilan permainan: setiap mata pelajaran punya "dunia" sendiri yang berlaku untuk semua kelas.
// Modul dibagi rata ke wilayah-wilayahnya. Kelas tertentu boleh punya dunia khusus (lihat DUNIA_KHUSUS).
export type JenisHiasan =
  | 'palem' | 'tenda' | 'rumah' | 'lentera' | 'sekolah' | 'pohon' | 'semak' | 'masjid' | 'roket' | 'planet' | 'bulan'
  | 'jamur' | 'buku' | 'bunga' | 'karang' | 'gunung' | 'joglo' | 'bendera' | 'balon' | 'permen' | 'menara'

export type JenisSuasana = 'awan' | 'bintang' | 'gelembung' | 'kelopak'

export type Wilayah = {
  nama: string
  ikon: string
  jumlah: number // banyaknya modul di wilayah ini, menurut urutan modul
  atas: string // warna latar atas
  bawah: string // warna latar bawah
  suasana: JenisSuasana // benda kecil yang bergerak di latar
  hiasan: [JenisHiasan, JenisHiasan, JenisHiasan]
}

export type Dunia = { nama: string; wilayah: Wilayah[] }

type Rancangan = { nama: string; wilayah: (Omit<Wilayah, 'jumlah'> & { jumlah?: number })[] }

const DUNIA_MAPEL: Record<string, Rancangan> = {
  mat: {
    nama: 'Angkasa Angka',
    wilayah: [
      { nama: 'Bulan Bilangan', ikon: '🌕', atas: '#312e81', bawah: '#4338ca', suasana: 'bintang', hiasan: ['roket', 'bulan', 'planet'] },
      { nama: 'Planet Hitung', ikon: '🪐', atas: '#581c87', bawah: '#7e22ce', suasana: 'bintang', hiasan: ['planet', 'roket', 'bulan'] },
      { nama: 'Galaksi Juara', ikon: '🌌', atas: '#1e3a8a', bawah: '#0e7490', suasana: 'bintang', hiasan: ['bulan', 'planet', 'roket'] },
    ],
  },
  bind: {
    nama: 'Hutan Cerita',
    wilayah: [
      { nama: 'Hutan Kata', ikon: '🍄', atas: '#bbf7d0', bawah: '#4ade80', suasana: 'kelopak', hiasan: ['jamur', 'pohon', 'buku'] },
      { nama: 'Desa Dongeng', ikon: '🏡', atas: '#fed7aa', bawah: '#fda4af', suasana: 'awan', hiasan: ['buku', 'rumah', 'bunga'] },
      { nama: 'Puncak Pujangga', ikon: '⛰️', atas: '#bae6fd', bawah: '#93c5fd', suasana: 'awan', hiasan: ['gunung', 'buku', 'pohon'] },
    ],
  },
  ipas: {
    nama: 'Dunia Alam',
    wilayah: [
      { nama: 'Kebun Tumbuh', ikon: '🌻', atas: '#d9f99d', bawah: '#86efac', suasana: 'kelopak', hiasan: ['bunga', 'pohon', 'semak'] },
      { nama: 'Laut Biru', ikon: '🐠', atas: '#7dd3fc', bawah: '#38bdf8', suasana: 'gelembung', hiasan: ['karang', 'gunung', 'palem'] },
      { nama: 'Lembah Gunung', ikon: '🌋', atas: '#fde68a', bawah: '#fca5a5', suasana: 'awan', hiasan: ['gunung', 'semak', 'pohon'] },
    ],
  },
  pp: {
    nama: 'Petualangan Nusantara',
    wilayah: [
      { nama: 'Desa Rukun', ikon: '🤝', atas: '#fef08a', bawah: '#bef264', suasana: 'awan', hiasan: ['joglo', 'bendera', 'pohon'] },
      { nama: 'Pulau Bhinneka', ikon: '🏝️', atas: '#a5f3fc', bawah: '#67e8f9', suasana: 'awan', hiasan: ['palem', 'joglo', 'bendera'] },
      { nama: 'Kota Garuda', ikon: '🦅', atas: '#fecaca', bawah: '#fdba74', suasana: 'kelopak', hiasan: ['bendera', 'gunung', 'joglo'] },
    ],
  },
  bing: {
    nama: 'Wonder Land',
    wilayah: [
      { nama: 'Balloon Bay', ikon: '🎈', atas: '#c7d2fe', bawah: '#a5f3fc', suasana: 'awan', hiasan: ['balon', 'semak', 'menara'] },
      { nama: 'Candy Street', ikon: '🍭', atas: '#fbcfe8', bawah: '#ddd6fe', suasana: 'gelembung', hiasan: ['permen', 'bunga', 'balon'] },
      { nama: 'Clock City', ikon: '🕰️', atas: '#fde68a', bawah: '#fdba74', suasana: 'awan', hiasan: ['menara', 'permen', 'balon'] },
    ],
  },
  pai: {
    nama: 'Negeri Cahaya',
    wilayah: [
      { nama: 'Taman Ibadah', ikon: '🕌', atas: '#99f6e4', bawah: '#6ee7b7', suasana: 'kelopak', hiasan: ['masjid', 'bunga', 'palem'] },
      { nama: 'Kampung Berkah', ikon: '🏮', atas: '#fde68a', bawah: '#fcd34d', suasana: 'awan', hiasan: ['lentera', 'rumah', 'masjid'] },
      { nama: 'Malam Seribu Bintang', ikon: '✨', atas: '#134e4a', bawah: '#1e3a8a', suasana: 'bintang', hiasan: ['bulan', 'masjid', 'lentera'] },
    ],
  },
  arab: {
    nama: 'Negeri Padang Pasir',
    wilayah: [
      { nama: 'Oasis Hijau', ikon: '🌴', atas: '#d9f99d', bawah: '#86efac', suasana: 'kelopak', hiasan: ['palem', 'tenda', 'semak'] },
      { nama: 'Kampung Lentera', ikon: '🏮', atas: '#fde68a', bawah: '#fdba74', suasana: 'awan', hiasan: ['rumah', 'lentera', 'palem'] },
      { nama: 'Kota Biru', ikon: '🌙', atas: '#bae6fd', bawah: '#a5b4fc', suasana: 'awan', hiasan: ['rumah', 'pohon', 'semak'] },
    ],
  },
}

// Dunia khusus `${kelas}-${mapel}`: nama wilayah mengikuti isi babnya, `jumlah` menyebut banyak modulnya.
const DUNIA_KHUSUS: Record<string, Rancangan> = {
  '2-arab': {
    nama: 'Negeri Padang Pasir',
    wilayah: [
      { nama: 'Oasis Keluarga', ikon: '🌴', jumlah: 5, atas: '#d9f99d', bawah: '#86efac', suasana: 'kelopak', hiasan: ['palem', 'tenda', 'semak'] },
      { nama: 'Kampung Rumah', ikon: '🏠', jumlah: 4, atas: '#fde68a', bawah: '#fdba74', suasana: 'awan', hiasan: ['rumah', 'lentera', 'palem'] },
      { nama: 'Kota Sekolah', ikon: '🏫', jumlah: 4, atas: '#bae6fd', bawah: '#a5b4fc', suasana: 'awan', hiasan: ['sekolah', 'pohon', 'semak'] },
    ],
  },
  '3-arab': {
    nama: 'Negeri Padang Pasir',
    wilayah: [
      { nama: 'Kampung Masjid', ikon: '🕌', jumlah: 4, atas: '#99f6e4', bawah: '#86efac', suasana: 'kelopak', hiasan: ['masjid', 'palem', 'lentera'] },
      { nama: 'Kota Pasar', ikon: '🛍️', jumlah: 4, atas: '#fde68a', bawah: '#fdba74', suasana: 'awan', hiasan: ['tenda', 'rumah', 'lentera'] },
    ],
  },
}

const MODUL_PER_WILAYAH = 4

// Dunia sebuah mapel dengan `jumlahModul` modul yang sudah dibagi ke wilayahnya.
export function duniaMapel(kelas: string | number, mapel: string, jumlahModul: number): Dunia {
  const r = DUNIA_KHUSUS[`${kelas}-${mapel}`] ?? DUNIA_MAPEL[mapel] ?? DUNIA_MAPEL.bind
  const berjumlah = r.wilayah.every((w) => w.jumlah)
  const n = berjumlah
    ? r.wilayah.length
    : Math.max(1, Math.min(r.wilayah.length, Math.ceil(jumlahModul / MODUL_PER_WILAYAH)))
  const wilayah: Wilayah[] = []
  let sisa = jumlahModul
  for (let i = 0; i < n; i++) {
    // Wilayah terakhir menampung semua modul yang tersisa.
    const jumlah = i === n - 1 ? sisa : Math.min(sisa, r.wilayah[i].jumlah ?? Math.ceil(sisa / (n - i)))
    sisa -= jumlah
    if (jumlah > 0) wilayah.push({ ...r.wilayah[i], jumlah })
  }
  return { nama: r.nama, wilayah }
}

// Wilayah tempat modul ke-`indeks` berada.
export function wilayahModul(dunia: Dunia, indeks: number): Wilayah {
  let batas = 0
  return dunia.wilayah.find((w) => indeks < (batas += w.jumlah)) ?? dunia.wilayah[dunia.wilayah.length - 1]
}

export const SOAL_PER_BABAK = 5
