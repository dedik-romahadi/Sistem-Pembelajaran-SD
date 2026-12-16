import { useEffect, useState } from 'react'
import type { HasilKuis } from '../lib/hasil'
import { hitungBintang } from '../lib/nilai'
import { DAFTAR_KOSTUM, hitungSaldo } from '../lib/permainan'
import { ambilProfilAnak, type ProfilAnak } from '../lib/siswa'
import { Koin } from './Koin'
import { Owi } from './Maskot'
import '../permainan.css'

// Untuk orang tua: Owi berkostum milik anak, saldo koinnya, dan kostum yang sudah dibeli (hanya melihat).
// Pasang dengan `key={uid}` agar data anak lain tidak sempat tampil saat berganti anak.
export function PermainanAnak({ uid, hasil }: { uid: string; hasil: HasilKuis[] }) {
  const [profil, setProfil] = useState<ProfilAnak | null>(null)

  useEffect(() => {
    let batal = false
    ambilProfilAnak(uid)
      .then((p) => !batal && setProfil(p))
      .catch((e: unknown) => console.warn('Koin dan kostum anak belum bisa dimuat:', e))
    return () => {
      batal = true
    }
  }, [uid])

  if (!profil) return null
  const { nama, permainan } = profil
  const bintang = hasil.reduce((n, h) => n + hitungBintang(h.skor, h.total), 0)
  const milik = DAFTAR_KOSTUM.filter((k) => permainan?.kostum?.includes(k.id))
  const pakai = permainan?.pakai ?? {}

  return (
    <section className="permainan-anak">
      <div className="owi-anak">
        <Owi suasana="senang" ukuran={110} pakaian={pakai} />
      </div>
      <div>
        <h2>Owi milik {nama}</h2>
        <p className="koin-anak">
          <Koin ukuran={26} /> <b>{hitungSaldo(permainan, bintang)}</b> koin
        </p>
        {milik.length === 0 ? (
          <p className="catatan">Belum membeli kostum.</p>
        ) : (
          <>
            <p className="catatan">
              Kostum: {milik.length} dari {DAFTAR_KOSTUM.length}
            </p>
            <ul>
              {milik.map((k) => (
                <li key={k.id} className={pakai[k.slot] === k.id ? 'dipakai' : ''}>
                  {k.nama}
                  {pakai[k.slot] === k.id && ' ✔ dipakai'}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
