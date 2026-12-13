import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { useProgres } from '../lib/progres'

// Untuk akun orang tua: menunjukkan progres anak mana yang sedang ditampilkan
// di halaman belajar, dan memilih anak lain bila lebih dari satu.
export function PilihAnak() {
  const { profil } = useAuth()
  const { daftarAnak, anakDilihat, pilihAnak } = useProgres()
  if (profil?.peran !== 'ortu') return null

  if (daftarAnak.length === 0) {
    return (
      <p className="pita-anak pita-teks">
        👀 Hubungkan anak di <Link to="/rapor">Rapor</Link> untuk melihat bintang dan modul yang sudah dikerjakannya.
      </p>
    )
  }

  return (
    <div className="pita-anak">
      <span>👀 Progres yang ditampilkan:</span>
      {daftarAnak.length === 1 ? (
        <b>{anakDilihat?.nama}</b>
      ) : (
        <span className="pilih-anak" role="tablist" aria-label="Pilih anak">
          {daftarAnak.map((a) => (
            <span key={a.uid} className={`chip ${a.uid === anakDilihat?.uid ? 'aktif' : ''}`}>
              <button role="tab" aria-selected={a.uid === anakDilihat?.uid} onClick={() => pilihAnak(a.uid)}>
                {a.nama}
              </button>
            </span>
          ))}
        </span>
      )}
    </div>
  )
}
