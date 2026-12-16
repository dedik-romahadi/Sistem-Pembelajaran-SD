import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Hiasan, Suasana } from '../components/Hiasan'
import { OwiBicara } from '../components/Maskot'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { duniaMapel } from '../lib/dunia'
import { useProgres } from '../lib/progres'

export default function HalamanKelas() {
  const { kelas } = useParams()
  const { bintangModul, nilaiModul } = useProgres()
  // Hanya mapel yang sudah punya modul di kelas ini; mapel tanpa buku tidak ditampilkan.
  const mapelAda = DAFTAR_MAPEL.filter((m) => (MODUL[`${kelas}-${m.id}`] ?? []).length > 0)
  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › Kelas {kelas}
      </p>
      <PilihAnak />
      <OwiBicara suasana="senang" ukuran={80}>
        <h1>Kelas {kelas}</h1>
        <p>Mau menjelajah dunia mana hari ini?</p>
      </OwiBicara>
      {mapelAda.length === 0 && <p className="kosong">Materi untuk kelas ini sedang disiapkan. Coba lagi nanti, ya!</p>}
      <div className="kisi kisi-dunia">
        {mapelAda.map((m, i) => {
          const daftar = MODUL[`${kelas}-${m.id}`] ?? []
          const dapat = daftar.reduce((s, d) => s + bintangModul(d.id), 0)
          const dunia = duniaMapel(kelas!, m.id, daftar.length)
          const [w] = dunia.wilayah
          const selesai = daftar.filter((d) => nilaiModul(d.id)).length
          return (
            <Link
              key={m.id}
              to={`/kelas/${kelas}/${m.id}`}
              className="kartu-3d kartu-dunia"
              style={{ '--warna': m.warna, '--atas': w.atas, '--bawah': w.bawah, animationDelay: `${i * 60}ms` } as CSSProperties}
            >
              <span className="pemandangan" aria-hidden="true">
                <Suasana jenis={w.suasana} banyak={5} />
                {w.hiasan.map((h) => (
                  <Hiasan key={h} jenis={h} />
                ))}
              </span>
              <strong>
                {m.ikon} {m.nama}
              </strong>
              <em>{dunia.nama}</em>
              <small>
                📍 {selesai}/{daftar.length} pos · ⭐ {dapat}/{daftar.length * 3}
              </small>
              <div className="bilah-mini" aria-label={`${dapat} dari ${daftar.length * 3} bintang`}>
                <div style={{ width: `${(dapat / (daftar.length * 3)) * 100}%` }} />
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
