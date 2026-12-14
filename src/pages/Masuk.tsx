import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { DAFTAR_KELAS } from '../data/kurikulum'
import { useAuth, type Peran } from '../lib/auth'
import { pesanGalat } from '../lib/pesanGalat'
import { firebaseAktif } from '../lib/firebase'

export default function Masuk() {
  const { profil, masuk, daftar, masukDemo } = useAuth()
  const navigasi = useNavigate()
  // Halaman yang tadi ingin dibuka sebelum diminta masuk.
  const dari = (useLocation().state as { dari?: string } | null)?.dari
  const [mode, setMode] = useState<'masuk' | 'daftar'>(firebaseAktif ? 'masuk' : 'daftar')
  const [email, setEmail] = useState('')
  const [sandi, setSandi] = useState('')
  const [nama, setNama] = useState('')
  const [peran, setPeran] = useState<Peran>('siswa')
  const [kelas, setKelas] = useState(1)
  const [anak, setAnak] = useState('')
  const [galat, setGalat] = useState('')
  const [memproses, setMemproses] = useState(false)

  async function kirim(e: FormEvent) {
    e.preventDefault()
    if (memproses) return
    setGalat('')
    setMemproses(true)
    const data = {
      nama,
      peran,
      kelas: peran === 'siswa' ? kelas : undefined,
      kodeAnak: peran === 'ortu' ? anak : undefined,
    }
    try {
      if (!firebaseAktif) masukDemo(data)
      else if (mode === 'masuk') await masuk(email, sandi)
      else await daftar(email, sandi, data)
      navigasi(dari ?? '/', { replace: true })
    } catch (err) {
      setGalat(pesanGalat(err))
      setMemproses(false)
    }
  }

  // Pengguna yang sudah masuk tidak perlu melihat formulir ini lagi.
  if (profil && !memproses) return <Navigate to={dari ?? '/'} replace />

  const isianProfil = mode === 'daftar'
  // Di mode demo, guru boleh dipilih agar fitur rapor guru bisa dicoba.
  const peranTersedia: Peran[] = firebaseAktif ? ['siswa', 'ortu'] : ['siswa', 'guru', 'ortu']

  return (
    <form className="formulir" onSubmit={(e) => void kirim(e)} aria-busy={memproses}>
      <h1>{mode === 'masuk' ? 'Masuk' : firebaseAktif ? 'Daftar Akun' : 'Masuk (Mode Demo)'}</h1>
      {dari && (
        <p className="ajak-masuk">
          🔒 Masuk dulu, ya, sebelum belajar. Setelah masuk, kamu langsung kembali ke halaman tadi.
        </p>
      )}

      {firebaseAktif && (
        <>
          <label>
            Email
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Kata sandi
            <input type="password" required minLength={6} value={sandi} onChange={(e) => setSandi(e.target.value)} />
          </label>
        </>
      )}

      {isianProfil && (
        <>
          <label>
            Nama
            <input required value={nama} onChange={(e) => setNama(e.target.value)} />
          </label>
          <label>
            Saya adalah
            <select value={peran} onChange={(e) => setPeran(e.target.value as Peran)}>
              {peranTersedia.map((p) => (
                <option key={p} value={p}>
                  {p === 'siswa' ? 'Siswa' : p === 'guru' ? 'Guru' : 'Orang tua'}
                </option>
              ))}
            </select>
          </label>
          {peran === 'siswa' && (
            <label>
              Kelas
              <select value={kelas} onChange={(e) => setKelas(Number(e.target.value))}>
                {DAFTAR_KELAS.map((k) => (
                  <option key={k.nomor} value={k.nomor}>
                    Kelas {k.nomor}
                  </option>
                ))}
              </select>
            </label>
          )}
          {peran === 'ortu' && (
            <label>
              {firebaseAktif ? 'Kode siswa anak (opsional)' : 'Nama anak (opsional)'}
              <input value={anak} onChange={(e) => setAnak(e.target.value)} />
              <small className="petunjuk">
                Boleh dikosongkan. Anak bisa dihubungkan nanti dari halaman Rapor, termasuk lebih dari satu anak.
              </small>
            </label>
          )}
        </>
      )}

      {galat && <p className="galat">{galat}</p>}
      <button className="tombol" type="submit" disabled={memproses}>
        {memproses ? (
          <>
            <span className="pemutar" aria-hidden="true" />
            {mode === 'masuk' ? 'Sedang masuk…' : 'Membuat akun…'}
          </>
        ) : mode === 'masuk' ? (
          'Masuk'
        ) : firebaseAktif ? (
          'Daftar'
        ) : (
          'Mulai'
        )}
      </button>

      {firebaseAktif && (
        <button type="button" className="tautan" disabled={memproses} onClick={() => setMode(mode === 'masuk' ? 'daftar' : 'masuk')}>
          {mode === 'masuk' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
        </button>
      )}
    </form>
  )
}
