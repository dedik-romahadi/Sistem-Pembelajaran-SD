import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { OwiBicara } from '../components/Maskot'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { useProgres } from '../lib/progres'

export default function HalamanKelas() {
  const { kelas } = useParams()
  const { bintangModul, nilaiModul } = useProgres()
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
      <div className="kisi kisi-mapel">
        {DAFTAR_MAPEL.map((m, i) => {
          const daftar = MODUL[`${kelas}-${m.id}`] ?? []
          const dapat = daftar.reduce((s, d) => s + bintangModul(d.id), 0)
          const selesai = daftar.filter((d) => nilaiModul(d.id)).length
          return (
            <Link
              key={m.id}
              to={`/kelas/${kelas}/${m.id}`}
              className={`kartu kartu-3d kartu-mapel ${daftar.length ? '' : 'kosong-mapel'}`}
              style={{ '--warna': m.warna, animationDelay: `${i * 60}ms` } as CSSProperties}
            >
              <span className="ikon-mapel">{m.ikon}</span>
              <strong>{m.nama}</strong>
              <small>
                {daftar.length === 0
                  ? 'Segera hadir'
                  : selesai
                    ? `${selesai} dari ${daftar.length} modul selesai`
                    : `${daftar.length} modul`}
              </small>
              {daftar.length > 0 && (
                <div className="bilah-mini" aria-label={`${dapat} dari ${daftar.length * 3} bintang`}>
                  <div style={{ width: `${(dapat / (daftar.length * 3)) * 100}%` }} />
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </>
  )
}
