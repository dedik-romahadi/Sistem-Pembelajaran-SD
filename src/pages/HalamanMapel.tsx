import { Link, useParams } from 'react-router-dom'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'

export default function HalamanMapel() {
  const { kelas, mapel } = useParams()
  const info = DAFTAR_MAPEL.find((m) => m.id === mapel)
  const daftar = MODUL[`${kelas}-${mapel}`] ?? []

  if (!info) return <p>Mata pelajaran tidak ditemukan.</p>

  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> › {info.nama}
      </p>
      <h1>
        {info.ikon} {info.nama} – Kelas {kelas}
      </h1>
      {daftar.length === 0 ? (
        <p className="kosong">Materi untuk mata pelajaran ini sedang disiapkan.</p>
      ) : (
        <ol className="daftar-modul">
          {daftar.map((m) => (
            <li key={m.id}>
              <Link to={`/modul/${m.id}`} className="kartu">
                <strong>{m.judul}</strong>
                <span>{m.ringkasan}</span>
                <small>{m.kuis.length} soal latihan</small>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
