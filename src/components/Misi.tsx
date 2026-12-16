import { useEffect, useRef, useState } from 'react'
import { SOAL_PER_BABAK, type JenisSuasana } from '../lib/dunia'
import { bunyi } from '../lib/suara'
import { Suasana } from './Hiasan'
import { Owi } from './Maskot'
import '../permainan.css'

// Jalur misi di atas soal: satu petak per soal, jeda tiap babak, dan peti harta di ujung.
// Petak hijau = benar, petak jingga = nanti dipelajari lagi.
export function JalurMisi({
  suasana,
  total,
  riwayat,
  posisi,
  nomor,
  kombo,
}: {
  suasana: JenisSuasana
  total: number
  riwayat: boolean[]
  posisi: number
  nomor: number
  kombo: number
}) {
  return (
    <div className="misi">
      <Suasana jenis={suasana} banyak={4} />
      <div
        className="misi-jalur"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={riwayat.length}
        aria-label="Kemajuan misi"
      >
        <div className="misi-owi" style={{ left: `calc((100% - 46px) * ${posisi / total})` }} aria-hidden="true">
          <span key={posisi}>
            <Owi suasana="semangat" ukuran={44} />
          </span>
        </div>
        <div className="misi-petak" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <i
              key={i}
              className={`${i < riwayat.length ? (riwayat[i] ? 'benar' : 'belum') : ''} ${(i + 1) % SOAL_PER_BABAK === 0 ? 'ujung' : ''}`}
            />
          ))}
        </div>
        <Peti terbuka={false} ukuran={40} />
      </div>
      <p className="misi-info">
        <span className="nama-babak">
          🚩 {total > SOAL_PER_BABAK && `Babak ${Math.ceil(nomor / SOAL_PER_BABAK)} · `}Soal {nomor}/{total}
        </span>
        {kombo >= 2 && (
          <span key={kombo} className="lencana-kombo">
            🔥 <span className="kata-kombo">Kombo</span> {kombo}
          </span>
        )}
      </p>
    </div>
  )
}

export function JedaBabak({
  babak,
  jumlahBabak,
  riwayat,
  onLanjut,
}: {
  babak: number
  jumlahBabak: number
  riwayat: boolean[]
  onLanjut: () => void
}) {
  const tombol = useRef<HTMLButtonElement>(null)
  useEffect(() => tombol.current?.focus({ preventScroll: true }), [])
  const benar = riwayat.filter(Boolean).length
  return (
    <div className="jeda-babak muncul">
      <Owi suasana="semangat" ukuran={120} />
      <h2>Babak {babak} selesai! 🚩</h2>
      <div className="koin-babak" role="img" aria-label={`${benar} dari ${riwayat.length} benar`}>
        {riwayat.map((b, i) => (
          <span key={i} className={b ? 'nyala' : ''} style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
            ★
          </span>
        ))}
      </div>
      <p>
        {benar === riwayat.length
          ? 'Wah, semuanya benar!'
          : benar > 0
            ? `${benar} jawaban benar. Teruskan!`
            : 'Tidak apa-apa, kita belajar bersama!'}{' '}
        Peti harta tinggal {jumlahBabak - babak} babak lagi.
      </p>
      <button ref={tombol} className="tombol tombol-besar" onClick={onLanjut}>
        Lanjut ke Babak {babak + 1}
      </button>
    </div>
  )
}

// Peti harta di akhir misi: diketuk, lalu terbuka dan menampilkan hasil.
export function PetiHarta({ onTerbuka }: { onTerbuka: () => void }) {
  const [dibuka, setDibuka] = useState(false)
  const tombol = useRef<HTMLButtonElement>(null)
  const pewaktu = useRef<number | undefined>(undefined)
  useEffect(() => {
    tombol.current?.focus({ preventScroll: true })
    return () => window.clearTimeout(pewaktu.current)
  }, [])
  return (
    <div className="peti-harta muncul">
      <h2>Owi menemukan peti harta!</h2>
      <button
        ref={tombol}
        type="button"
        className={dibuka ? 'dibuka' : ''}
        onClick={() => {
          if (dibuka) return
          setDibuka(true)
          bunyi('sempurna')
          pewaktu.current = window.setTimeout(onTerbuka, 1200)
        }}
      >
        <Peti terbuka={dibuka} ukuran={190} />
        <span>{dibuka ? 'Wow! ✨' : 'Ketuk untuk membuka'}</span>
      </button>
    </div>
  )
}

function Peti({ terbuka, ukuran }: { terbuka: boolean; ukuran: number }) {
  return (
    <svg
      className={`peti ${terbuka ? 'terbuka' : ''}`}
      viewBox="0 0 120 110"
      width={ukuran}
      height={(ukuran * 110) / 120}
      aria-hidden="true"
    >
      <g stroke="#78350f" strokeWidth="3.5" strokeLinejoin="round">
        {terbuka ? (
          <path d="M14 58 L8 34 H112 L106 58 Z" fill="#78350f" />
        ) : (
          <path d="M14 58 v-12 C14 28 26 22 40 22 h40 C94 22 106 28 106 46 v12 Z" fill="#d97706" />
        )}
      </g>
      {terbuka && (
        <g className="isi-peti">
          <path d="M60 58 L18 -10 L102 -10 Z" fill="#fef08a" opacity="0.6" />
          <path
            d="M60 -6 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2 Z"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="2"
          />
          <path
            d="M30 24 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 Z M90 24 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 Z"
            fill="#fbbf24"
            stroke="#ca8a04"
            strokeWidth="1.5"
          />
        </g>
      )}
      <g stroke="#78350f" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M14 58 h92 v40 a5 5 0 0 1 -5 5 h-82 a5 5 0 0 1 -5 -5 Z" fill="#b45309" />
        <path d="M28 60 v41 M92 60 v41" stroke="#facc15" strokeWidth="7" />
        <rect x="50" y="52" width="20" height="22" rx="4" fill="#facc15" />
      </g>
      <circle cx="60" cy="61" r="3.5" fill="#78350f" />
      <path d="M60 62 v7" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
