import { Link, useParams } from 'react-router-dom'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'

export default function HalamanKelas() {
  const { kelas } = useParams()
  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › Kelas {kelas}
      </p>
      <h1>Kelas {kelas}: Pilih Mata Pelajaran</h1>
      <div className="kisi">
        {DAFTAR_MAPEL.map((m) => {
          const jumlah = MODUL[`${kelas}-${m.id}`]?.length ?? 0
          return (
            <Link
              key={m.id}
              to={`/kelas/${kelas}/${m.id}`}
              className="kartu kartu-mapel"
              style={{ borderColor: m.warna }}
            >
              <span className="ikon">{m.ikon}</span>
              <strong>{m.nama}</strong>
              <small>{jumlah ? `${jumlah} modul` : 'Segera hadir'}</small>
            </Link>
          )
        })}
      </div>
    </>
  )
}
