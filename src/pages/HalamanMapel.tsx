import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { OwiBicara } from '../components/Maskot'
import { PetaPetualangan } from '../components/PetaPetualangan'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { duniaMapel } from '../lib/dunia'
import { useSoalSalah } from '../lib/ulang'

export default function HalamanMapel() {
  const { kelas, mapel } = useParams()
  const info = DAFTAR_MAPEL.find((m) => m.id === mapel)
  const daftar = MODUL[`${kelas}-${mapel}`] ?? []
  const idSalah = useSoalSalah()
  const jumlahSalah = daftar.reduce((n, m) => n + m.kuis.filter((s) => s.id && idSalah.includes(s.id)).length, 0)

  if (!info) return <p>Mata pelajaran tidak ditemukan.</p>
  const dunia = duniaMapel(kelas!, info.id, daftar.length)

  return (
    <div style={{ '--warna': info.warna } as CSSProperties}>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> › {info.nama}
      </p>
      <h1 className="judul-mapel">
        <span className="ikon-mapel">{info.ikon}</span> {info.nama} · Kelas {kelas}
      </h1>
      {daftar.length > 0 && <p className="nama-dunia">🗺️ {dunia.nama}</p>}
      <PilihAnak />
      {daftar.length === 0 ? (
        <OwiBicara suasana="berpikir" ukuran={90}>
          Materi untuk mata pelajaran ini sedang disiapkan. Coba mata pelajaran lain dulu, ya!
        </OwiBicara>
      ) : (
        <>
        {jumlahSalah > 0 && (
          <Link to={`/kelas/${kelas}/${mapel}/ulang`} className="kartu kartu-3d kartu-ulang">
            <span className="ikon-ulang">🔁</span>
            <span className="isi-modul">
              <strong>Ulangi Soal yang Salah</strong>
              <span>Ada {jumlahSalah} soal yang belum tepat. Yuk, coba lagi sampai benar!</span>
            </span>
            <span className="tombol kecil-isi">Mulai</span>
          </Link>
        )}
        <PetaPetualangan key={`${kelas}-${mapel}`} modul={daftar} wilayah={dunia.wilayah} />
        </>
      )}
    </div>
  )
}
