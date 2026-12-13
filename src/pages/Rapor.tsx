import { useEffect, useState } from 'react'
import { cariModul, MODUL } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import { firebaseAktif } from '../lib/firebase'
import { ambilHasil, type HasilKuis } from '../lib/hasil'

function persen(h: HasilKuis) {
  return Math.round((h.skor / h.total) * 100)
}

export default function Rapor() {
  const { profil } = useAuth()
  const [hasil, setHasil] = useState<HasilKuis[] | null>(null)
  const [galat, setGalat] = useState('')

  useEffect(() => {
    if (!profil) return
    ambilHasil(profil)
      .then(setHasil)
      .catch(() => setGalat('Rapor gagal dimuat.'))
  }, [profil])

  if (!profil) return null
  if (galat) return <p className="galat">{galat}</p>
  if (!hasil) return <p>Memuat rapor…</p>

  const judul =
    profil.peran === 'guru' ? 'Rekap Nilai Semua Siswa' : profil.peran === 'ortu' ? 'Rapor Anak' : 'Rapor Saya'

  // Progres siswa: berapa modul di kelasnya yang sudah dikerjakan.
  const modulKelas =
    profil.peran === 'siswa'
      ? Object.entries(MODUL)
          .filter(([k]) => k.startsWith(`${profil.kelas}-`))
          .flatMap(([, d]) => d)
      : []

  const urut = [...hasil].sort((a, b) => a.nama.localeCompare(b.nama) || b.waktu - a.waktu)
  const rata = hasil.length ? Math.round(hasil.reduce((s, h) => s + persen(h), 0) / hasil.length) : 0

  return (
    <>
      <h1>{judul}</h1>

      {profil.peran === 'siswa' && firebaseAktif && (
        <p className="catatan">
          Kode siswa untuk orang tua: <code>{profil.uid}</code>
        </p>
      )}

      <div className="ringkasan">
        <div className="kartu">
          <strong>{hasil.length}</strong>
          <span>latihan dikerjakan</span>
        </div>
        <div className="kartu">
          <strong>{rata}</strong>
          <span>rata-rata nilai</span>
        </div>
        {profil.peran === 'siswa' && modulKelas.length > 0 && (
          <div className="kartu">
            <strong>
              {modulKelas.filter((m) => hasil.some((h) => h.modulId === m.id)).length}/{modulKelas.length}
            </strong>
            <span>modul kelas {profil.kelas} selesai</span>
          </div>
        )}
      </div>

      {hasil.length === 0 ? (
        <p className="kosong">
          {profil.peran === 'ortu' && !profil.anakUid ? 'Kode siswa anak belum diisi.' : 'Belum ada latihan yang dikerjakan.'}
        </p>
      ) : (
        <table className="tabel">
          <thead>
            <tr>
              {profil.peran !== 'siswa' && <th>Nama</th>}
              <th>Kelas</th>
              <th>Modul</th>
              <th>Skor</th>
              <th>Nilai</th>
              <th>Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {urut.map((h) => (
              <tr key={`${h.uid}-${h.modulId}`}>
                {profil.peran !== 'siswa' && <td>{h.nama}</td>}
                <td>{h.kelas}</td>
                <td>{cariModul(h.modulId)?.modul.judul ?? h.modulId}</td>
                <td>
                  {h.skor}/{h.total}
                </td>
                <td className={persen(h) >= 70 ? 'lulus' : 'remedi'}>{persen(h)}</td>
                <td>{new Date(h.waktu).toLocaleDateString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
