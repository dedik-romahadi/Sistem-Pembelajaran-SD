import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useAuth } from '../lib/auth'
import type { Pakaian } from '../lib/permainan'
import { bunyi } from '../lib/suara'
import { KOSTUM_BADAN, KOSTUM_BELAKANG, KOSTUM_KEPALA, KOSTUM_MATA } from './Kostum'

export type Suasana = 'senang' | 'semangat' | 'berpikir' | 'sedih'

// Maskot burung hantu "Owi", digambar sebagai SVG (karya sendiri, tanpa aset luar).
// Bagian tubuhnya dikelompokkan agar bisa bergerak sendiri-sendiri lewat CSS:
// bernapas, berkedip, melirik, mengepak/melambai, dan menggerakkan jambul.
// Saat diketuk, Owi melompat berputar, ber-"hu-hu", dan memunculkan kilau.
// Owi memakai kostum pilihan siswa yang sedang masuk, kecuali `pakaian` diisi (mis. saat mencoba kostum).
export function Owi({
  suasana = 'senang',
  ukuran = 96,
  pakaian,
}: {
  suasana?: Suasana
  ukuran?: number
  pakaian?: Pakaian
}) {
  const { profil } = useAuth()
  const { kepala, mata, badan } = pakaian ?? profil?.permainan?.pakai ?? {}
  const [hore, setHore] = useState(0)
  const pewaktu = useRef<number | undefined>(undefined)
  // Jeda acak agar beberapa Owi di satu halaman tidak berkedip bersamaan.
  const [jeda] = useState(() => `${-(Math.random() * 4).toFixed(2)}s`)

  useEffect(() => () => window.clearTimeout(pewaktu.current), [])

  function ketuk() {
    bunyi('owi')
    setHore((n) => n + 1)
    window.clearTimeout(pewaktu.current)
    pewaktu.current = window.setTimeout(() => setHore(0), 1000)
  }

  const mulut =
    suasana === 'sedih' ? (
      <path d="M52 74 q8 -6 16 0" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : suasana === 'berpikir' ? (
      <path d="M54 73 h12" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
    ) : null
  const pupil = suasana === 'berpikir' ? { dx: 3, dy: -3 } : { dx: 0, dy: 0 }

  return (
    <svg
      className={`owi owi-${suasana} ${hore ? 'owi-hore' : ''}`}
      style={{ '--jeda': jeda } as CSSProperties}
      width={ukuran}
      height={ukuran}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Owi, maskot burung hantu"
      onClick={ketuk}
    >
      {/* bayangan di lantai */}
      <ellipse className="owi-bayangan" cx="60" cy="117" rx="26" ry="3" fill="#000" opacity="0.12" />
      <g className="owi-reaksi" key={hore}>
        <g className="owi-tubuh">
          {badan && KOSTUM_BELAKANG[badan]}
          {/* sayap (di belakang badan) */}
          <ellipse className="owi-sayap owi-sayap-kiri" cx="22" cy="72" rx="10" ry="22" fill="#92400e" />
          <ellipse className="owi-sayap owi-sayap-kanan" cx="98" cy="72" rx="10" ry="22" fill="#92400e" />
          {/* badan */}
          <ellipse cx="60" cy="66" rx="40" ry="44" fill="#b45309" />
          <ellipse cx="60" cy="80" rx="26" ry="26" fill="#fde68a" />
          {/* motif bulu dada */}
          <path d="M48 78 q4 4 8 0 M64 78 q4 4 8 0 M56 90 q4 4 8 0" stroke="#d97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {badan && KOSTUM_BADAN[badan]}
          <g className="owi-kepala">
            {/* jambul telinga */}
            <path className="owi-jambul owi-jambul-kiri" d="M28 30 L22 8 L44 22 Z" fill="#92400e" />
            <path className="owi-jambul owi-jambul-kanan" d="M92 30 L98 8 L76 22 Z" fill="#92400e" />
            {/* mata */}
            <g className="owi-mata">
              <circle cx="42" cy="46" r="17" fill="#fff" stroke="#92400e" strokeWidth="3" />
              <circle cx="78" cy="46" r="17" fill="#fff" stroke="#92400e" strokeWidth="3" />
              {suasana === 'senang' || suasana === 'semangat' ? (
                <>
                  <path d="M33 48 q9 -10 18 0" stroke="#1f2937" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                  <path d="M69 48 q9 -10 18 0" stroke="#1f2937" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <g className="owi-pupil">
                  <circle cx={42 + pupil.dx} cy={47 + pupil.dy} r="7" fill="#1f2937" />
                  <circle cx={78 + pupil.dx} cy={47 + pupil.dy} r="7" fill="#1f2937" />
                  <circle cx={44 + pupil.dx} cy={44 + pupil.dy} r="2.2" fill="#fff" />
                  <circle cx={80 + pupil.dx} cy={44 + pupil.dy} r="2.2" fill="#fff" />
                </g>
              )}
              {/* kelopak untuk berkedip (hanya pada mata terbuka) */}
              {suasana !== 'senang' && suasana !== 'semangat' && (
                <g className="owi-kelopak">
                  <circle cx="42" cy="46" r="17" fill="#d97706" stroke="#92400e" strokeWidth="3" />
                  <circle cx="78" cy="46" r="17" fill="#d97706" stroke="#92400e" strokeWidth="3" />
                </g>
              )}
            </g>
            {/* paruh */}
            <path d="M54 58 L66 58 L60 68 Z" fill="#f97316" />
            {mulut}
            {/* pipi */}
            <circle className="owi-pipi" cx="30" cy="62" r="5" fill="#fb7185" opacity="0.5" />
            <circle className="owi-pipi" cx="90" cy="62" r="5" fill="#fb7185" opacity="0.5" />
            {mata && KOSTUM_MATA[mata]}
            {kepala && KOSTUM_KEPALA[kepala]}
          </g>
          {/* kaki */}
          <path d="M48 108 l-4 6 M52 108 v7 M56 108 l4 6" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
          <path d="M64 108 l-4 6 M68 108 v7 M72 108 l4 6" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      {/* kilau saat diketuk */}
      {hore > 0 && (
        <g className="owi-kilau" key={`k${hore}`} aria-hidden="true">
          <path className="kilau-1" d="M14 30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 Z" fill="#facc15" />
          <path className="kilau-2" d="M100 22 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 Z" fill="#f472b6" />
          <path className="kilau-3" d="M104 70 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 Z" fill="#38bdf8" />
        </g>
      )}
    </svg>
  )
}

export function OwiBicara({
  suasana,
  ukuran,
  children,
}: {
  suasana?: Suasana
  ukuran?: number
  children: ReactNode
}) {
  return (
    <div className="owi-bicara">
      <Owi suasana={suasana} ukuran={ukuran} />
      <div className="gelembung" aria-live="polite">
        {children}
      </div>
    </div>
  )
}
