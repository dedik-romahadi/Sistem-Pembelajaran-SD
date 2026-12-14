import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { OwiBicara } from '../components/Maskot'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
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
        <p>Mau belajar apa hari ini?</p>
      </OwiBicara>
      {mapelAda.length === 0 && <p className="kosong">Materi untuk kelas ini sedang disiapkan. Coba lagi nanti, ya!</p>}
      <div className="kisi kisi-mapel">
        {mapelAda.map((m, i) => {
          const daftar = MODUL[`${kelas}-${m.id}`] ?? []
          const dapat = daftar.reduce((s, d) => s + bintangModul(d.id), 0)
          const selesai = daftar.filter((d) => nilaiModul(d.id)).length
          return (
            <Link
              key={m.id}
              to={`/kelas/${kelas}/${m.id}`}
              className="kartu kartu-3d kartu-mapel"
              style={{ '--warna': m.warna, animationDelay: `${i * 60}ms` } as CSSProperties}
            >
              <span className="ikon-mapel">{m.ikon}</span>
              <strong>{m.nama}</strong>
              <small>
                {selesai
                    ? `${selesai} dari ${daftar.length} modul selesai`
                    : `${daftar.length} modul`}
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
