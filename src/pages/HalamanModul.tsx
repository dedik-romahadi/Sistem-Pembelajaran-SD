import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cariModul } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import { simpanHasil } from '../lib/hasil'

export default function HalamanModul() {
  const { id } = useParams()
  const { profil } = useAuth()
  const data = id ? cariModul(id) : null
  const [jawaban, setJawaban] = useState<Record<number, number>>({})
  const [selesai, setSelesai] = useState(false)
  const [pesan, setPesan] = useState('')

  if (!data) return <p>Modul tidak ditemukan.</p>
  const { modul, kelas, mapel } = data
  const skor = modul.kuis.filter((s, i) => jawaban[i] === s.jawaban).length
  const lengkap = Object.keys(jawaban).length === modul.kuis.length

  async function periksa() {
    setSelesai(true)
    if (profil?.peran !== 'siswa') {
      setPesan(profil ? '' : 'Masuk sebagai siswa agar nilaimu tersimpan di rapor.')
      return
    }
    try {
      await simpanHasil({
        uid: profil.uid,
        nama: profil.nama,
        kelas,
        modulId: modul.id,
        skor,
        total: modul.kuis.length,
        waktu: Date.now(),
      })
      setPesan('Nilai tersimpan di rapor. ✅')
    } catch {
      setPesan('Nilai gagal disimpan. Coba lagi nanti.')
    }
  }

  function ulangi() {
    setJawaban({})
    setSelesai(false)
    setPesan('')
  }

  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> ›{' '}
        <Link to={`/kelas/${kelas}/${mapel.id}`}>{mapel.nama}</Link>
      </p>
      <h1>{modul.judul}</h1>

      <section className="materi">
        <h2>📚 Materi</h2>
        {modul.materi.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="kuis">
        <h2>✏️ Latihan</h2>
        {modul.kuis.map((s, i) => (
          <fieldset key={i} className="soal">
            <legend>
              {i + 1}. {s.pertanyaan}
            </legend>
            {s.pilihan.map((p, j) => {
              const kelasPilihan = selesai
                ? j === s.jawaban
                  ? 'benar'
                  : jawaban[i] === j
                    ? 'salah'
                    : ''
                : ''
              return (
                <label key={j} className={`pilihan ${kelasPilihan}`}>
                  <input
                    type="radio"
                    name={`soal-${i}`}
                    checked={jawaban[i] === j}
                    disabled={selesai}
                    onChange={() => setJawaban({ ...jawaban, [i]: j })}
                  />
                  {p}
                </label>
              )
            })}
            {selesai && s.pembahasan && <p className="pembahasan">💡 {s.pembahasan}</p>}
          </fieldset>
        ))}

        {selesai ? (
          <div className="hasil">
            <p className="skor">
              Skor kamu: {skor} dari {modul.kuis.length} {skor === modul.kuis.length ? '🎉' : ''}
            </p>
            {pesan && <p>{pesan}</p>}
            <button className="tombol" onClick={ulangi}>
              Coba Lagi
            </button>
          </div>
        ) : (
          <button className="tombol" disabled={!lengkap} onClick={() => void periksa()}>
            Periksa Jawaban
          </button>
        )}
      </section>
    </>
  )
}
