import type { Tingkat, Trofi } from '../lib/trofi'
import { Piala } from './Piala'
import '../trofi.css'

const NILAI: Record<Tingkat, number> = { berlian: 4, emas: 3, perak: 2, perunggu: 1 }

// Deretan trofi yang sudah didapat, yang tingkatnya paling tinggi lebih dulu.
export function RingkasTrofi({ daftar, banyak = 10 }: { daftar: Trofi[]; banyak?: number }) {
  const didapat = daftar.filter((t) => t.didapat).sort((a, b) => NILAI[b.tingkat] - NILAI[a.tingkat])
  if (!didapat.length) return <p className="catatan">Belum ada trofi. Selesaikan latihan pertama untuk mendapatkannya.</p>
  return (
    <ul className="trofi-ringkas">
      {didapat.slice(0, banyak).map((t) => (
        <li key={t.id} title={t.nama}>
          <Piala bentuk={t.bentuk} tingkat={t.tingkat} ikon={t.ikon} ukuran={46} />
          <span className="sr">{t.nama}</span>
        </li>
      ))}
      {didapat.length > banyak && <li className="lebih">+{didapat.length - banyak}</li>}
    </ul>
  )
}
