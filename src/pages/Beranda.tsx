import { Link } from 'react-router-dom'
import { DAFTAR_KELAS } from '../data/kurikulum'

export default function Beranda() {
  return (
    <>
      <section className="sambutan">
        <h1>Ayo Belajar! 🌟</h1>
        <p>Pilih kelasmu untuk mulai membaca materi dan mengerjakan latihan.</p>
      </section>
      <div className="kisi">
        {DAFTAR_KELAS.map((k) => (
          <Link key={k.nomor} to={`/kelas/${k.nomor}`} className="kartu kartu-kelas">
            <span className="angka-kelas">{k.nomor}</span>
            <span>Kelas {k.nomor}</span>
            <small>Fase {k.fase}</small>
          </Link>
        ))}
      </div>
    </>
  )
}
