import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { OwiBicara } from '../components/Maskot'
import { MisiHarian } from '../components/MisiHarian'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_KELAS, MODUL } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import { useProgres } from '../lib/progres'

const WARNA_KELAS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7']

function salam() {
  const jam = new Date().getHours()
  if (jam < 11) return 'Selamat pagi'
  if (jam < 15) return 'Selamat siang'
  if (jam < 18) return 'Selamat sore'
  return 'Selamat malam'
}

export default function Beranda() {
  const { profil, memuat } = useAuth()
  const { bintangModul } = useProgres()
  const siswa = profil?.peran === 'siswa' ? profil : null
  const lihatBintang = !!siswa || profil?.peran === 'ortu'

  function bintangKelas(nomor: number) {
    const modul = Object.entries(MODUL)
      .filter(([k]) => k.startsWith(`${nomor}-`))
      .flatMap(([, d]) => d)
    return { dapat: modul.reduce((s, m) => s + bintangModul(m.id), 0), maks: modul.length * 3 }
  }

  return (
    <>
      <section className="sambutan">
        <OwiBicara suasana="semangat" ukuran={120}>
          <h1>
            {salam()}
            {profil ? `, ${profil.nama.split(' ')[0]}` : ''}! 👋
          </h1>
          <p>
            {siswa
              ? `Yuk lanjut belajar di Kelas ${siswa.kelas}. Kumpulkan bintang sebanyak-banyaknya!`
              : profil
                ? 'Aku Owi. Pilih kelas, baca materinya, lalu jawab latihan untuk dapat bintang!'
                : 'Aku Owi. Masuk dulu, ya, lalu pilih kelasmu, baca materinya, dan jawab latihan untuk dapat bintang!'}
          </p>
          {!profil && !memuat && (
            <Link to="/masuk" className="tombol">
              Masuk Sekarang&nbsp;➜
            </Link>
          )}
          {siswa && (
            <div className="tombol-sambutan">
              <Link to={`/kelas/${siswa.kelas}`} className="tombol">
                Lanjut ke Kelas {siswa.kelas}
              </Link>
              <Link to="/owi" className="tombol tombol-kedua">
                🎩 Dandani Owi
              </Link>
              <Link to="/trofi" className="tombol tombol-kedua">
                🏆 Lemari Trofi
              </Link>
            </div>
          )}
        </OwiBicara>
      </section>

      <MisiHarian />

      <h2 className="judul-bagian">Pilih Kelas</h2>
      <PilihAnak />
      <div className="kisi kisi-kelas">
        {DAFTAR_KELAS.map((k, i) => {
          const b = bintangKelas(k.nomor)
          return (
            <Link
              key={k.nomor}
              to={`/kelas/${k.nomor}`}
              className={`kartu kartu-3d kartu-kelas ${siswa?.kelas === k.nomor ? 'kelasku' : ''}`}
              style={{ '--warna': WARNA_KELAS[i], animationDelay: `${i * 60}ms` } as CSSProperties}
            >
              <span className="angka-kelas">{k.nomor}</span>
              <span className="nama-kelas">Kelas {k.nomor}</span>
              <small>Fase {k.fase}</small>
              {lihatBintang && b.maks > 0 && (
                <small className="bintang-mini">
                  ⭐ {b.dapat}/{b.maks}
                </small>
              )}
              {!profil && !memuat && <small className="kunci-kelas">🔒 Masuk dulu</small>}
              {siswa?.kelas === k.nomor && <span className="pita-kelasku">Kelasku</span>}
            </Link>
          )
        })}
      </div>
    </>
  )
}
