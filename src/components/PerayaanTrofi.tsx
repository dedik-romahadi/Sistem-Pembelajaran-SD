import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { bunyi } from '../lib/suara'
import { NAMA_TINGKAT, useTrofi, type Trofi } from '../lib/trofi'
import { Koin } from './Koin'
import { Piala } from './Piala'
import '../trofi.css'

// Mencatat trofi yang baru didapat (beserta hadiah koinnya) ke akun siswa, lalu merayakannya.
// Dipasang sekali di App, jadi trofi tercatat di halaman mana pun syaratnya terpenuhi.
export function PerayaanTrofi() {
  const { ubahPermainan } = useAuth()
  const { siswa, daftar } = useTrofi()
  const [antre, setAntre] = useState<Trofi[]>([])
  const [tampil, setTampil] = useState(false)
  const tombol = useRef<HTMLButtonElement>(null)

  // Berjalan ulang setiap daftar trofi berubah; trofi yang sudah tercatat dilewati, jadi aman diulang.
  useEffect(() => {
    if (!siswa) return
    let dicatat: Trofi[] = []
    ubahPermainan((kini) => {
      const sudah = new Set(kini.trofi ?? [])
      dicatat = daftar.filter((t) => t.didapat && !sudah.has(t.id))
      if (!dicatat.length) return null
      return { trofi: dicatat.map((t) => t.id), koin: dicatat.reduce((n, t) => n + t.hadiah, 0) }
    })
    // Trofi baru saja tersimpan ke akun; antrekan untuk dirayakan.
    // oxlint-disable-next-line react/set-state-in-effect
    if (dicatat.length) setAntre((lama) => [...lama, ...dicatat.filter((t) => !lama.some((x) => x.id === t.id))])
  }, [siswa, daftar, ubahPermainan])

  // Beri jeda agar layar hasil latihan sempat terlihat dulu.
  useEffect(() => {
    if (!antre.length || tampil) return
    const jeda = setTimeout(() => setTampil(true), 1200)
    return () => clearTimeout(jeda)
  }, [antre.length, tampil])

  const buka = tampil && antre.length > 0
  useEffect(() => {
    if (!buka) return
    bunyi('sempurna')
    tombol.current?.focus()
  }, [buka])

  if (!buka) return null

  const tutup = () => {
    setTampil(false)
    setAntre([])
  }
  const utama = [...antre].sort((a, b) => b.hadiah - a.hadiah)[0]
  const koin = antre.reduce((n, t) => n + t.hadiah, 0)
  const lain = antre.filter((t) => t !== utama)

  return (
    <div className="layar-trofi" role="dialog" aria-modal="true" aria-labelledby="judul-trofi-baru" onClick={tutup}>
      <div className="kartu-trofi-baru" onClick={(e) => e.stopPropagation()}>
        <div className="konfeti" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
        <p className="pita-trofi-baru">{antre.length > 1 ? `${antre.length} trofi baru!` : 'Trofi baru!'}</p>
        <div className="sorot-trofi">
          <span className="sinar" aria-hidden="true" />
          <Piala bentuk={utama.bentuk} tingkat={utama.tingkat} ikon={utama.ikon} ukuran={130} />
        </div>
        <h2 id="judul-trofi-baru">{utama.nama}</h2>
        <p className={`chip-tingkat tingkat-${utama.tingkat}`}>{NAMA_TINGKAT[utama.tingkat]}</p>
        <p className="syarat-trofi">{utama.syarat}</p>
        {lain.length > 0 && (
          <ul className="trofi-lain" aria-label="Trofi lain yang didapat">
            {lain.slice(0, 6).map((t) => (
              <li key={t.id} title={t.nama}>
                <Piala bentuk={t.bentuk} tingkat={t.tingkat} ikon={t.ikon} ukuran={44} />
                <span className="sr">{t.nama}</span>
              </li>
            ))}
            {lain.length > 6 && <li className="lebih">+{lain.length - 6}</li>}
          </ul>
        )}
        <p className="hadiah-trofi">
          +{koin} <Koin ukuran={24} />
        </p>
        <div className="baris-tombol">
          <Link to="/trofi" className="tombol" onClick={tutup}>
            🏆 Lihat Lemari
          </Link>
          <button ref={tombol} type="button" className="tombol tombol-kedua" onClick={tutup}>
            Hore!
          </button>
        </div>
      </div>
    </div>
  )
}
