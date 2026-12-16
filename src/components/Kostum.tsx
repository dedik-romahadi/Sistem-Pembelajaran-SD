import type { ReactNode } from 'react'

// Gambar kostum Owi (karya sendiri), memakai koordinat SVG Owi (viewBox 0 0 120 120) di Maskot.tsx.
// Mata Owi di (42,46) dan (78,46); paruh sampai y = 68; puncak kepala sekitar y = 22.
function bintang(cx: number, cy: number, r: number) {
  return (
    Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5
      const j = i % 2 ? r * 0.55 : r
      return `${i ? 'L' : 'M'}${(cx + j * Math.cos(a)).toFixed(1)} ${(cy + j * Math.sin(a)).toFixed(1)}`
    }).join(' ') + ' Z'
  )
}

function bunga(x: number, y: number, warna: string) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2
        return <circle key={i} cx={x + 5 * Math.cos(a)} cy={y + 5 * Math.sin(a)} r="4.2" fill={warna} />
      })}
      <circle cx={x} cy={y} r="3.4" fill="#facc15" />
    </>
  )
}

// Digambar paling depan, ikut bergerak bersama kepala.
export const KOSTUM_KEPALA: Record<string, ReactNode> = {
  pesta: (
    <>
      <path d="M41 28 L60 -16 L79 28 Q60 35 41 28 Z" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52.5 2 L70 8 L74 17 L47.5 13 Z M44.5 20 L77 24.5 L79 28 Q60 35 41 28 Z" fill="#fde047" />
      <circle cx="60" cy="-16" r="6" fill="#f472b6" />
    </>
  ),
  peci: (
    <>
      <path d="M37 29 L41 5 Q60 -2 79 5 L83 29 Q60 36 37 29 Z" fill="#1f2937" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M41 5 Q60 12 79 5" stroke="#475569" strokeWidth="2" fill="none" />
      <path d="M38 22 Q60 29 82 22" stroke="#475569" strokeWidth="2" fill="none" />
    </>
  ),
  bunga: (
    <>
      <path d="M28 30 Q60 8 92 30" stroke="#16a34a" strokeWidth="5" fill="none" strokeLinecap="round" />
      {bunga(31, 27, '#f472b6')}
      {bunga(45, 20, '#fff')}
      {bunga(60, 17, '#f43f5e')}
      {bunga(75, 20, '#fff')}
      {bunga(89, 27, '#f472b6')}
    </>
  ),
  koki: (
    <>
      <g fill="#fff" stroke="#cbd5e1" strokeWidth="2.5">
        <circle cx="44" cy="2" r="13" />
        <circle cx="76" cy="2" r="13" />
        <circle cx="60" cy="-5" r="15" />
      </g>
      <path d="M42 4 H78 V28 Q60 34 42 28 Z" fill="#fff" />
      <path d="M42 14 V28 Q60 34 78 28 V14 Q60 20 42 14 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  petualang: (
    <>
      <ellipse cx="60" cy="26" rx="40" ry="8" fill="#a16207" stroke="#713f12" strokeWidth="2.5" />
      <path d="M39 25 C38 -2 52 -4 60 2 C68 -4 82 -2 81 25 Q60 32 39 25 Z" fill="#ca8a04" stroke="#713f12" strokeWidth="2.5" />
      <path d="M39 17 Q60 24 81 17 V25 Q60 32 39 25 Z" fill="#7c2d12" />
    </>
  ),
  wisuda: (
    <>
      <path d="M40 12 V27 Q60 35 80 27 V12 Z" fill="#1e3a8a" stroke="#172554" strokeWidth="2.5" />
      <path d="M60 -10 L102 7 L60 22 L18 7 Z" fill="#2563eb" stroke="#172554" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 6 L94 12 V26" stroke="#facc15" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90 25 h8 l2 11 h-12 Z" fill="#facc15" />
    </>
  ),
  astronaut: (
    <>
      <path d="M60 -2 V-13" stroke="#94a3b8" strokeWidth="3" />
      <circle cx="60" cy="-15" r="4" fill="#ef4444" />
      <circle cx="60" cy="44" r="46" fill="#bae6fd" fillOpacity="0.28" stroke="#f8fafc" strokeWidth="6" />
      <circle cx="60" cy="44" r="49.5" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M24 34 Q30 14 48 8" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M34 82 Q60 98 86 82 L89 90 Q60 107 31 90 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  mahkota: (
    <>
      <path
        d="M38 29 L32 -1 L48 13 L60 -9 L72 13 L88 -1 L82 29 Q60 36 38 29 Z"
        fill="#facc15"
        stroke="#a16207"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M37 22 Q60 29 83 22" stroke="#a16207" strokeWidth="2" fill="none" />
      <circle cx="60" cy="15" r="4.5" fill="#ef4444" />
      <circle cx="46" cy="18" r="3" fill="#38bdf8" />
      <circle cx="74" cy="18" r="3" fill="#38bdf8" />
      <g fill="#fef08a" stroke="#a16207" strokeWidth="1.5">
        <circle cx="32" cy="-2" r="3.5" />
        <circle cx="60" cy="-10" r="3.5" />
        <circle cx="88" cy="-2" r="3.5" />
      </g>
    </>
  ),
}

export const KOSTUM_MATA: Record<string, ReactNode> = {
  bulat: (
    <g fill="none" stroke="#6d28d9" strokeWidth="4.5">
      <circle cx="41" cy="46" r="17" fill="#ddd6fe" fillOpacity="0.35" />
      <circle cx="79" cy="46" r="17" fill="#ddd6fe" fillOpacity="0.35" />
      <path d="M57 43 Q60 40 63 43" />
    </g>
  ),
  hitam: (
    <>
      <path d="M22 38 Q60 32 98 38" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M24 37 H58 V47 a17 16 0 0 1 -34 0 Z M62 37 H96 V47 a17 16 0 0 1 -34 0 Z" fill="#111827" />
      <path d="M30 42 L38 54 M68 42 L76 54" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  bintang: (
    <>
      <path d="M54 46 H66" stroke="#be185d" strokeWidth="5" />
      <path
        d={`${bintang(39, 47, 23)} ${bintang(81, 47, 23)}`}
        fill="#f472b6"
        stroke="#be185d"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M33 45 L39 38 M75 45 L81 38" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
}

// Di depan dada, di belakang kepala.
export const KOSTUM_BADAN: Record<string, ReactNode> = {
  kupu: (
    <>
      <path
        d="M60 83 L39 73 Q36 83 39 93 Z M60 83 L81 73 Q84 83 81 93 Z"
        fill="#ef4444"
        stroke="#991b1b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="83" r="5.5" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />
    </>
  ),
  syal: (
    <>
      <path d="M72 84 L82 112 L94 107 L86 80 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M78.5 102 L91 97" stroke="#fff" strokeWidth="4" />
      <path d="M21 70 Q60 92 99 70 L97 82 Q60 106 23 82 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M37 78 L36 91 M52 83 L51 95 M68 83 L69 95 M83 78 L84 91" stroke="#fff" strokeWidth="4" />
    </>
  ),
  medali: (
    <>
      <path d="M36 72 L58 94 M84 72 L62 94" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="97" r="12" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
      <path d={bintang(60, 97, 7.5)} fill="#fff" />
    </>
  ),
  jubah: (
    <>
      <path d="M24 70 Q60 92 96 70" stroke="#facc15" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d={bintang(60, 83, 8)} fill="#facc15" stroke="#a16207" strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
}

// Di belakang badan dan sayap.
export const KOSTUM_BELAKANG: Record<string, ReactNode> = {
  jubah: (
    <path
      d="M30 50 C6 66 -2 94 2 114 Q16 108 30 114 Q45 108 60 114 Q75 108 90 114 Q104 108 118 114 C122 94 114 66 90 50 Z"
      fill="#dc2626"
      stroke="#991b1b"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  ),
}
