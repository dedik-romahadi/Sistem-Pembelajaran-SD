import type { ReactNode } from 'react'

export type Suasana = 'senang' | 'semangat' | 'berpikir' | 'sedih'

// Maskot burung hantu "Owi", digambar sebagai SVG (karya sendiri, tanpa aset luar).
export function Owi({ suasana = 'senang', ukuran = 96 }: { suasana?: Suasana; ukuran?: number }) {
  const mulut =
    suasana === 'sedih' ? (
      <path d="M52 74 q8 -6 16 0" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : suasana === 'berpikir' ? (
      <path d="M54 73 h12" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
    ) : null
  const pupil = suasana === 'berpikir' ? { dx: 3, dy: -3 } : { dx: 0, dy: 0 }
  return (
    <svg
      className={`owi owi-${suasana}`}
      width={ukuran}
      height={ukuran}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Owi, maskot burung hantu"
    >
      {/* jambul telinga */}
      <path d="M28 30 L22 8 L44 22 Z" fill="#92400e" />
      <path d="M92 30 L98 8 L76 22 Z" fill="#92400e" />
      {/* badan */}
      <ellipse cx="60" cy="66" rx="40" ry="44" fill="#b45309" />
      <ellipse cx="60" cy="80" rx="26" ry="26" fill="#fde68a" />
      {/* motif bulu dada */}
      <path d="M48 78 q4 4 8 0 M64 78 q4 4 8 0 M56 90 q4 4 8 0" stroke="#d97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* sayap */}
      <ellipse
        className="owi-sayap-kiri"
        cx="22"
        cy="72"
        rx="10"
        ry="22"
        fill="#92400e"
        transform={suasana === 'semangat' ? 'rotate(35 22 60)' : undefined}
      />
      <ellipse
        className="owi-sayap-kanan"
        cx="98"
        cy="72"
        rx="10"
        ry="22"
        fill="#92400e"
        transform={suasana === 'semangat' ? 'rotate(-35 98 60)' : undefined}
      />
      {/* mata */}
      <circle cx="42" cy="46" r="17" fill="#fff" stroke="#92400e" strokeWidth="3" />
      <circle cx="78" cy="46" r="17" fill="#fff" stroke="#92400e" strokeWidth="3" />
      {suasana === 'senang' || suasana === 'semangat' ? (
        <>
          <path d="M33 48 q9 -10 18 0" stroke="#1f2937" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M69 48 q9 -10 18 0" stroke="#1f2937" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle className="owi-pupil" cx={42 + pupil.dx} cy={47 + pupil.dy} r="7" fill="#1f2937" />
          <circle className="owi-pupil" cx={78 + pupil.dx} cy={47 + pupil.dy} r="7" fill="#1f2937" />
          <circle cx={44 + pupil.dx} cy={44 + pupil.dy} r="2.2" fill="#fff" />
          <circle cx={80 + pupil.dx} cy={44 + pupil.dy} r="2.2" fill="#fff" />
        </>
      )}
      {/* paruh */}
      <path d="M54 58 L66 58 L60 68 Z" fill="#f97316" />
      {mulut}
      {/* pipi */}
      <circle cx="30" cy="62" r="5" fill="#fb7185" opacity="0.5" />
      <circle cx="90" cy="62" r="5" fill="#fb7185" opacity="0.5" />
      {/* kaki */}
      <path d="M48 108 l-4 6 M52 108 v7 M56 108 l4 6" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <path d="M64 108 l-4 6 M68 108 v7 M72 108 l4 6" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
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
