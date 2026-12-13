import { HashRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { AuthProvider, useAuth } from './lib/auth'
import { firebaseAktif } from './lib/firebase'
import Beranda from './pages/Beranda'
import HalamanKelas from './pages/HalamanKelas'
import HalamanMapel from './pages/HalamanMapel'
import HalamanModul from './pages/HalamanModul'
import Masuk from './pages/Masuk'
import Rapor from './pages/Rapor'

const LABEL_PERAN = { siswa: 'Siswa', guru: 'Guru', ortu: 'Orang Tua' }

function Kepala() {
  const { profil, keluar } = useAuth()
  const navigasi = useNavigate()

  async function keluarAkun() {
    await keluar()
    navigasi('/masuk', { replace: true })
  }

  return (
    <header className="kepala">
      <Link to="/" className="logo">
        🎒 Ayo Belajar!
      </Link>
      <nav>
        {profil && <Link to="/rapor">Rapor</Link>}
        {profil ? (
          <>
            <span className="pengguna">
              {profil.nama} · {LABEL_PERAN[profil.peran]}
            </span>
            <button className="tombol kecil" onClick={() => void keluarAkun()}>
              Keluar
            </button>
          </>
        ) : (
          <Link to="/masuk" className="tombol kecil">
            Masuk
          </Link>
        )}
      </nav>
    </header>
  )
}

function Terlindungi({ children }: { children: ReactNode }) {
  const { profil, memuat } = useAuth()
  if (memuat) return <p className="isi">Memuat…</p>
  return profil ? children : <Navigate to="/masuk" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Kepala />
        {!firebaseAktif && (
          <div className="pita-demo">Mode demo: data hanya tersimpan di peramban ini.</div>
        )}
        <main className="isi">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/kelas/:kelas" element={<HalamanKelas />} />
            <Route path="/kelas/:kelas/:mapel" element={<HalamanMapel />} />
            <Route path="/modul/:id" element={<HalamanModul />} />
            <Route path="/masuk" element={<Masuk />} />
            <Route
              path="/rapor"
              element={
                <Terlindungi>
                  <Rapor />
                </Terlindungi>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </HashRouter>
    </AuthProvider>
  )
}
