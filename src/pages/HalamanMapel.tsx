import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Bintang } from '../components/Bintang'
import { OwiBicara } from '../components/Maskot'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { useProgres } from '../lib/progres'

export default function HalamanMapel() {
  const { kelas, mapel } = useParams()
  const { bintangModul } = useProgres()
  const info = DAFTAR_MAPEL.find((m) => m.id === mapel)
  const daftar = MODUL[`${kelas}-${mapel}`] ?? []

  if (!info) return <p>Mata pelajaran tidak ditemukan.</p>

  return (
    <div style={{ '--warna': info.warna } as CSSProperties}>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> › {info.nama}
      </p>
      <h1 className="judul-mapel">
        <span className="ikon-mapel">{info.ikon}</span> {info.nama} · Kelas {kelas}
      </h1>
      {daftar.length === 0 ? (
        <OwiBicara suasana="berpikir" ukuran={90}>
          Materi untuk mata pelajaran ini sedang disiapkan. Coba mata pelajaran lain dulu, ya!
        </OwiBicara>
      ) : (
        <ol className="jalur-modul">
          {daftar.map((m, i) => {
            const b = bintangModul(m.id)
            return (
              <li key={m.id} style={{ animationDelay: `${i * 80}ms` }}>
                <Link to={`/modul/${m.id}`} className="kartu kartu-3d kartu-modul">
                  <span className={`nomor-modul ${b ? 'selesai' : ''}`}>{b ? '✔' : i + 1}</span>
                  <span className="isi-modul">
                    <strong>{m.judul}</strong>
                    <span>{m.ringkasan}</span>
                    <small>✏️ {m.kuis.length} soal latihan</small>
                  </span>
                  <span className="aksi-modul">
                    <Bintang jumlah={b} />
                    <span className="tombol kecil-isi">{b ? 'Ulangi' : 'Mulai'}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
