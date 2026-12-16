import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Suasana } from '../components/Hiasan'
import { Koin } from '../components/Koin'
import { Owi, OwiBicara } from '../components/Maskot'
import { MisiHarian } from '../components/MisiHarian'
import { DAFTAR_KOSTUM, KOIN_PER_BINTANG, NAMA_SLOT, usePermainan, type Kostum, type SlotKostum } from '../lib/permainan'
import { bunyi } from '../lib/suara'

// Kamar Owi: coba, beli, dan pakai kostum dengan koin dari belajar.
export default function KamarOwi() {
  const { siswa, koin, milik, pakai, beli, gantiPakaian } = usePermainan()
  const [dicoba, setDicoba] = useState<Kostum | null>(null)
  const [pesan, setPesan] = useState('')
  const panggung = useRef<HTMLElement>(null)

  if (!siswa) {
    return (
      <OwiBicara suasana="senang" ukuran={100}>
        <h1>Kamar Owi</h1>
        <p>Di sini siswa mendandani Owi dengan koin dari hasil belajarnya. Masuk dengan akun siswa untuk mencobanya.</p>
      </OwiBicara>
    )
  }

  function pilih(k: Kostum) {
    bunyi('klik')
    setPesan('')
    if (milik.includes(k.id)) {
      setDicoba(null)
      gantiPakaian(k)
    } else {
      setDicoba(dicoba?.id === k.id ? null : k)
    }
    const atas = panggung.current?.getBoundingClientRect().top ?? 0
    if (atas < 0) panggung.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const kurang = dicoba ? dicoba.harga - koin : 0

  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › Kamar Owi
      </p>
      <section className="panggung-owi" ref={panggung}>
        <Suasana jenis="bintang" banyak={6} />
        <h1>Kamar Owi</h1>
        <p className="saldo">
          <Koin ukuran={26} /> <b>{koin}</b> koin
        </p>
        <Owi key={dicoba?.id ?? 'milik'} suasana="semangat" ukuran={170} pakaian={dicoba ? { ...pakai, [dicoba.slot]: dicoba.id } : pakai} />
        <div className="papan-kostum" aria-live="polite">
          {dicoba ? (
            <>
              <p>
                Owi mencoba <b>{dicoba.nama}</b>.
                {kurang > 0 && ` Kumpulkan ${kurang} koin lagi, ya!`}
              </p>
              <div className="baris-tombol">
                {kurang <= 0 && (
                  <button
                    type="button"
                    className="tombol"
                    onClick={() => {
                      beli(dicoba)
                      bunyi('sempurna')
                      setPesan(`Yeay! ${dicoba.nama} jadi milik Owi.`)
                      setDicoba(null)
                    }}
                  >
                    Beli {dicoba.harga} <Koin />
                  </button>
                )}
                <button type="button" className="tombol tombol-kedua" onClick={() => setDicoba(null)}>
                  Lepas
                </button>
              </div>
            </>
          ) : (
            <p>{pesan || 'Ketuk kostum di bawah untuk mencobanya!'}</p>
          )}
        </div>
      </section>

      {(Object.keys(NAMA_SLOT) as SlotKostum[]).map((slot) => (
        <section key={slot} className="rak-kostum">
          <h2>{NAMA_SLOT[slot]}</h2>
          <ul>
            {DAFTAR_KOSTUM.filter((k) => k.slot === slot).map((k) => {
              const punya = milik.includes(k.id)
              const dipakai = punya && pakai[slot] === k.id
              return (
                <li key={k.id}>
                  <button
                    type="button"
                    className={`kotak-kostum ${punya ? 'punya' : ''} ${dipakai ? 'dipakai' : ''} ${dicoba?.id === k.id ? 'dicoba' : ''}`}
                    aria-pressed={dipakai || dicoba?.id === k.id}
                    onClick={() => pilih(k)}
                  >
                    <span className="contoh-kostum" aria-hidden="true">
                      <Owi ukuran={84} pakaian={{ [slot]: k.id }} />
                    </span>
                    <strong>{k.nama}</strong>
                    {punya ? (
                      <small>{dipakai ? '✔ Dipakai' : 'Pakai'}</small>
                    ) : (
                      <small className={koin >= k.harga ? 'cukup' : ''}>
                        {k.harga} <Koin ukuran={17} />
                      </small>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <MisiHarian />
      <section className="cara-koin">
        <h2>Cara mendapat koin</h2>
        <ul>
          <li>Jawab benar 1 soal di misi: 1 koin.</li>
          <li>Dapat 1 bintang baru: {KOIN_PER_BINTANG} koin.</li>
          <li>Perbaiki 1 soal yang pernah salah: 1 koin.</li>
          <li>Selesaikan misi hari ini, lalu ambil hadiahnya.</li>
        </ul>
      </section>
    </>
  )
}
