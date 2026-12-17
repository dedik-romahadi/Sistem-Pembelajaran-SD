import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { PembaruAplikasi, PitaOffline, TombolPasang } from './components/Aplikasi'
import { Koin } from './components/Koin'
import { Owi } from './components/Maskot'
import { PerayaanTrofi } from './components/PerayaanTrofi'
import { AuthProvider, useAuth } from './lib/auth'
import { firebaseAktif } from './lib/firebase'
import { usePermainan } from './lib/permainan'
import { ProgresProvider, useProgres } from './lib/progres'
import { aturSuara, bunyi, suaraAktif } from './lib/suara'
import Beranda from './pages/Beranda'

// Halaman selain beranda dimuat saat dibuka, supaya halaman pertama lebih ringan.
const HalamanKelas = lazy(() => import('./pages/HalamanKelas'))
const HalamanMapel = lazy(() => import('./pages/HalamanMapel'))
const HalamanModul = lazy(() => import('./pages/HalamanModul'))
const HalamanUlang = lazy(() => import('./pages/HalamanUlang'))
const KamarOwi = lazy(() => import('./pages/KamarOwi'))
const LemariTrofi = lazy(() => import('./pages/LemariTrofi'))
const Masuk = lazy(() => import('./pages/Masuk'))
const Rapor = lazy(() => import('./pages/Rapor'))

const LABEL_PERAN = { siswa: 'Siswa', guru: 'Guru', ortu: 'Orang Tua' }

function TombolSuara() {
  const [aktif, setAktif] = useState(suaraAktif())
  return (
    <button
      type="button"
      className="ikon-bulat"
      aria-pressed={aktif}
      title={aktif ? 'Matikan efek suara' : 'Nyalakan efek suara'}
      aria-label={aktif ? 'Matikan efek suara' : 'Nyalakan efek suara'}
      onClick={() => {
        aturSuara(!aktif)
        setAktif(!aktif)
        if (!aktif) bunyi('klik')
      }}
    >
      {aktif ? '🔊' : '🔇'}
    </button>
  )
}

function Kepala() {
  const { profil, memuat, keluar } = useAuth()
  const { totalBintang, streak } = useProgres()
  const { siswa, koin, hadiahSiap } = usePermainan()
  const navigasi = useNavigate()

  async function keluarAkun() {
    await keluar()
    navigasi('/masuk', { replace: true })
  }

  return (
    <header className="kepala">
      <Link to="/" className="logo">
        <Owi ukuran={40} />
        <span>Ayo Belajar!</span>
      </Link>
      {siswa && (
        <Link
          to="/owi"
          className="lencana-kepala tautan-koin"
          title="Kamar Owi"
          aria-label={`Kamar Owi, ${koin} koin${hadiahSiap ? ', ada hadiah misi harian' : ''}`}
        >
          <Koin /> <b>{koin}</b>
          {hadiahSiap > 0 && <i aria-hidden="true">🎁</i>}
        </Link>
      )}
      <nav>
        {profil?.peran === 'siswa' && (
          <>
            <span className="lencana-kepala" title="Bintang terkumpul">
              ⭐ <b>{totalBintang}</b>
            </span>
            <span className={`lencana-kepala ${streak ? 'api' : ''}`} title="Hari belajar berturut-turut">
              🔥 <b>{streak}</b>
            </span>
          </>
        )}
        <TombolPasang />
        <TombolSuara />
        {profil && <NavLink to="/rapor">Rapor</NavLink>}
        {profil ? (
          <>
            <span className="pengguna">
              {profil.nama} · {LABEL_PERAN[profil.peran]}
            </span>
            <button className="tombol kecil" onClick={() => void keluarAkun()}>
              Keluar
            </button>
          </>
        ) : memuat ? null : (
          <Link to="/masuk" className="tombol kecil">
            Masuk
          </Link>
        )}
      </nav>
    </header>
  )
}

function Memuat() {
  return (
    <div className="memuat">
      <Owi suasana="berpikir" ukuran={72} />
      <p>Memuat…</p>
    </div>
  )
}

// Halaman yang hanya bisa dibuka setelah masuk. Tamu diarahkan ke halaman Masuk,
// lalu dikembalikan ke halaman tujuannya setelah berhasil masuk.
function Terlindungi({ children }: { children: ReactNode }) {
  const { profil, memuat } = useAuth()
  const lokasi = useLocation()
  if (memuat) return <Memuat />
  return profil ? children : <Navigate to="/masuk" replace state={{ dari: lokasi.pathname }} />
}

const lindungi = (halaman: ReactNode) => <Terlindungi>{halaman}</Terlindungi>

function Isi() {
  const lokasi = useLocation()
  // Halaman baru selalu dibuka dari atas.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [lokasi.pathname])
  return (
    // `key` membuat animasi masuk diputar setiap pindah halaman.
    <main key={lokasi.pathname} className="isi halaman-masuk">
      <Suspense fallback={<Memuat />}>
        <Routes location={lokasi}>
          <Route path="/" element={<Beranda />} />
          <Route path="/kelas/:kelas" element={lindungi(<HalamanKelas />)} />
          <Route path="/kelas/:kelas/:mapel" element={lindungi(<HalamanMapel />)} />
          <Route path="/kelas/:kelas/:mapel/ulang" element={lindungi(<HalamanUlang />)} />
          <Route path="/modul/:id" element={lindungi(<HalamanModul />)} />
          <Route path="/owi" element={lindungi(<KamarOwi />)} />
          <Route path="/trofi" element={lindungi(<LemariTrofi />)} />
          <Route path="/masuk" element={<Masuk />} />
          <Route path="/rapor" element={lindungi(<Rapor />)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ProgresProvider>
        <HashRouter>
          <div className="langit" aria-hidden="true">
            <span className="awan a1" />
            <span className="awan a2" />
            <span className="awan a3" />
          </div>
          <Kepala />
          {!firebaseAktif && <div className="pita-demo">Mode demo: data hanya tersimpan di peramban ini.</div>}
          <PitaOffline />
          <Isi />
          <PembaruAplikasi />
          <PerayaanTrofi />
        </HashRouter>
      </ProgresProvider>
    </AuthProvider>
  )
}
