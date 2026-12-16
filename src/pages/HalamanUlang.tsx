import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Kuis } from '../components/Kuis'
import { OwiBicara } from '../components/Maskot'
import { DAFTAR_MAPEL, MODUL, type Soal } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import { usePermainan } from '../lib/permainan'
import { bunyi } from '../lib/suara'
import { catatJawaban, useSoalSalah } from '../lib/ulang'

// Menu "Ulangi Soal yang Salah": kumpulan soal yang pernah dijawab salah dari semua modul
// satu mata pelajaran di satu kelas. Nilai latihan ulang tidak mengubah rapor.
export default function HalamanUlang() {
  const { kelas, mapel } = useParams()
  const { profil } = useAuth()
  const { catatPerbaikan } = usePermainan()
  const navigasi = useNavigate()
  const idSalah = useSoalSalah()
  // Daftar soal dibekukan saat latihan dimulai, agar tidak berubah ketika soal dijawab benar.
  const [latihan, setLatihan] = useState<Soal[] | null>(null)
  const info = DAFTAR_MAPEL.find((m) => m.id === mapel)
  const modul = MODUL[`${kelas}-${mapel}`] ?? []
  if (!info) return <p>Mata pelajaran tidak ditemukan.</p>

  const perModul = modul
    .map((m) => ({ modul: m, soal: m.kuis.filter((s) => s.id && idSalah.includes(s.id)) }))
    .filter((x) => x.soal.length > 0)
  const semua = perModul.flatMap((x) => x.soal)
  const kembali = `/kelas/${kelas}/${mapel}`

  return (
    <div style={{ '--warna': info.warna } as CSSProperties}>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> ›{' '}
        <Link to={kembali}>{info.nama}</Link> › Ulangi Soal
      </p>
      <h1 className="judul-mapel">
        <span className="ikon-mapel">🔁</span> Ulangi Soal yang Salah
      </h1>

      <section className="kartu-polos">
        {latihan ? (
          <Kuis
            soal={latihan}
            onJawab={(s, benar) => {
              if (!s.id) return
              if (benar && idSalah.includes(s.id)) catatPerbaikan()
              catatJawaban(profil?.uid, s.id, benar)
            }}
            onKembali={() => navigasi(kembali)}
            labelKembali={`${info.ikon} Kembali ke ${info.nama}`}
          />
        ) : semua.length === 0 ? (
          <div className="ajak-kuis">
            <OwiBicara suasana="semangat" ukuran={90}>
              <h2>Hebat! 🎉</h2>
              <p>Tidak ada soal yang perlu diulang. Semua soal yang pernah salah sudah kamu jawab dengan benar.</p>
            </OwiBicara>
            <Link to={kembali} className="tombol tombol-besar">
              {info.ikon} Kembali ke {info.nama}
            </Link>
          </div>
        ) : (
          <div className="ajak-kuis">
            <OwiBicara suasana="berpikir" ukuran={90}>
              <h2>Ada {semua.length} soal yang belum tepat</h2>
              <p>Yuk, coba lagi! Soal yang kamu jawab benar akan keluar dari daftar ini.</p>
            </OwiBicara>
            <ul className="rincian-ulang">
              {perModul.map(({ modul: m, soal }) => (
                <li key={m.id}>
                  <span>{m.gambar ?? '📘'}</span> {m.judul} <b>{soal.length} soal</b>
                </li>
              ))}
            </ul>
            <button
              className="tombol tombol-besar tombol-ulang"
              onClick={() => {
                bunyi('klik')
                setLatihan(semua)
              }}
            >
              🔁 Mulai Ulangi {semua.length} Soal
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
