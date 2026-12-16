import type { ReactNode } from 'react'
import type { JenisHiasan, JenisSuasana } from '../lib/dunia'
import '../permainan.css'

// Hiasan dunia permainan, digambar sendiri sebagai SVG (tanpa aset luar).
// Kelas "daun" bergoyang, "apung" naik turun, "nyala" berkelip.
const GAMBAR: Record<JenisHiasan, ReactNode> = {
  palem: (
    <>
      <path d="M30 60 C28 44 32 34 35 26" stroke="#a16207" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g className="daun" fill="#16a34a">
        <path d="M35 26 C26 14 12 16 6 28 C18 22 26 24 35 26 Z" />
        <path d="M35 26 C44 14 56 18 60 30 C50 24 42 24 35 26 Z" />
        <path d="M35 26 C32 10 22 4 14 8 C24 12 30 18 35 26 Z" fill="#15803d" />
        <path d="M35 26 C38 10 48 4 56 10 C46 12 40 18 35 26 Z" fill="#15803d" />
      </g>
      <circle cx="32" cy="29" r="3.5" fill="#b45309" />
      <circle cx="38" cy="30" r="3.5" fill="#b45309" />
    </>
  ),
  tenda: (
    <>
      <path d="M32 14 L60 60 H4 Z" fill="#f43f5e" />
      <path d="M32 14 L44 60 H20 Z" fill="#fff1f2" />
      <path d="M32 30 L39 60 H25 Z" fill="#9f1239" />
      <path d="M32 14 V4 l10 4 -10 4" fill="#facc15" stroke="#a16207" strokeWidth="2" />
    </>
  ),
  rumah: (
    <>
      <path d="M10 34 h44 v26 h-44 Z" fill="#fff7ed" stroke="#c2410c" strokeWidth="2.5" />
      <path d="M14 34 C14 10 50 10 50 34 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
      <path d="M26 60 v-12 a6 6 0 0 1 12 0 v12 Z" fill="#c2410c" />
      <rect x="15" y="42" width="7" height="8" rx="3.5" fill="#fbbf24" />
      <rect x="42" y="42" width="7" height="8" rx="3.5" fill="#fbbf24" />
    </>
  ),
  lentera: (
    <>
      <path
        d="M24 60 V10 h16 v8"
        stroke="#7c2d12"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M34 18 h12 l3 8 -3 12 h-12 l-3 -12 Z" fill="#9a3412" />
      <path className="nyala" d="M36 22 h8 l2 5 -2 8 h-8 l-2 -8 Z" fill="#fef08a" />
    </>
  ),
  sekolah: (
    <>
      <path d="M6 34 h52 v26 H6 Z" fill="#fef9c3" stroke="#b45309" strokeWidth="2.5" />
      <path d="M18 34 L32 18 L46 34 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 18 V4" stroke="#7f1d1d" strokeWidth="2" />
      <path d="M33 4 h11 v4 h-11 Z" fill="#ef4444" />
      <path d="M33 8 h11 v4 h-11 Z" fill="#fff" />
      <rect x="27" y="46" width="10" height="14" fill="#b45309" />
      <path d="M11 41 h10 v8 h-10 Z M43 41 h10 v8 h-10 Z" fill="#38bdf8" />
    </>
  ),
  pohon: (
    <>
      <rect x="28" y="38" width="8" height="22" rx="3" fill="#92400e" />
      <g className="daun">
        <circle cx="32" cy="22" r="17" fill="#22c55e" />
        <circle cx="20" cy="32" r="11" fill="#16a34a" />
        <circle cx="44" cy="32" r="11" fill="#16a34a" />
      </g>
    </>
  ),
  semak: (
    <>
      <circle cx="20" cy="49" r="11" fill="#15803d" />
      <circle cx="44" cy="49" r="11" fill="#15803d" />
      <circle cx="32" cy="43" r="14" fill="#16a34a" />
      <g fill="#f9a8d4">
        <circle cx="24" cy="42" r="3" />
        <circle cx="38" cy="38" r="3" />
        <circle cx="43" cy="50" r="3" />
      </g>
    </>
  ),
  masjid: (
    <>
      <path d="M4 26 h7 v34 h-7 Z M53 26 h7 v34 h-7 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
      <path d="M3 26 L7.5 15 L12 26 Z M52 26 L56.5 15 L61 26 Z" fill="#14b8a6" stroke="#0f766e" strokeWidth="1.5" />
      <path d="M14 38 h36 v22 h-36 Z" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
      <path d="M17 38 C13 24 27 22 32 12 C37 22 51 24 47 38 Z" fill="#14b8a6" stroke="#0f766e" strokeWidth="2.5" />
      <path d="M33.5 3.5 a4 4 0 1 0 2.5 6 a3.3 3.3 0 0 1 -2.5 -6 Z" fill="#facc15" />
      <path d="M26 60 v-9 a6 6 0 0 1 12 0 v9 Z" fill="#0f766e" />
    </>
  ),
  roket: (
    <g className="apung">
      <path className="nyala" d="M25 48 h14 l-7 15 Z" fill="#fb923c" />
      <path d="M22 34 L10 48 L22 47 Z M42 34 L54 48 L42 47 Z" fill="#ef4444" />
      <path d="M32 2 C44 14 45 32 40 49 H24 C19 32 20 14 32 2 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M32 2 C37 7 40 12 41.5 17 H22.5 C24 12 27 7 32 2 Z" fill="#ef4444" />
      <circle cx="32" cy="27" r="6" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
    </g>
  ),
  planet: (
    <g className="apung">
      <circle cx="32" cy="32" r="17" fill="#fb923c" />
      <path d="M17 25 q15 7 30 0 M16 35 q16 8 32 1" stroke="#fdba74" strokeWidth="4" fill="none" />
      <ellipse
        cx="32"
        cy="33"
        rx="29"
        ry="8"
        fill="none"
        stroke="#fde68a"
        strokeWidth="4"
        strokeDasharray="96 60"
        strokeDashoffset="20"
        transform="rotate(-14 32 33)"
      />
    </g>
  ),
  bulan: (
    <g className="apung">
      <path d="M40 6 a26 26 0 1 0 16 38 a21 21 0 0 1 -16 -38 Z" fill="#fde047" stroke="#eab308" strokeWidth="2" />
      <path className="nyala" d="M51 12 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#fff" />
    </g>
  ),
  jamur: (
    <>
      <path d="M24 36 h16 l3 22 q-11 4 -22 0 Z" fill="#fef3c7" stroke="#d6b36a" strokeWidth="2" />
      <path d="M6 38 C6 12 58 12 58 38 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
      <g fill="#fff">
        <circle cx="20" cy="29" r="4.5" />
        <circle cx="35" cy="24" r="5" />
        <circle cx="48" cy="32" r="3.5" />
      </g>
    </>
  ),
  buku: (
    <g className="apung">
      <path d="M32 22 C24 14 12 14 4 18 V52 C12 48 24 48 32 55 C40 48 52 48 60 52 V18 C52 14 40 14 32 22 Z" fill="#2563eb" />
      <path d="M32 24 C25 17 15 17 8 20 V47 C15 44 25 44 32 50 C39 44 49 44 56 47 V20 C49 17 39 17 32 24 Z" fill="#fff" />
      <path d="M32 24 V50" stroke="#94a3b8" strokeWidth="2" />
      <path
        d="M13 26 q7 -2 14 2 M13 33 q7 -2 14 2 M37 28 q7 -4 14 -2 M37 35 q7 -4 14 -2"
        stroke="#f59e0b"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  ),
  bunga: (
    <>
      <path d="M32 60 V34 M32 52 q-12 0 -13 -10 q12 0 13 10 M32 48 q11 0 12 -9 q-11 0 -12 9" stroke="#15803d" strokeWidth="3.5" fill="#22c55e" />
      <g className="daun" fill="#f472b6">
        <circle cx="32" cy="12" r="7.5" />
        <circle cx="42" cy="19" r="7.5" />
        <circle cx="38" cy="30" r="7.5" />
        <circle cx="26" cy="30" r="7.5" />
        <circle cx="22" cy="19" r="7.5" />
        <circle cx="32" cy="22" r="7" fill="#facc15" />
      </g>
    </>
  ),
  karang: (
    <>
      <path
        d="M20 60 V36 M20 46 H11 V36 M20 42 H29 V30"
        stroke="#f43f5e"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M46 60 q-6 -8 0 -15 q6 -7 0 -14" stroke="#15803d" strokeWidth="5" fill="none" strokeLinecap="round" />
      <g className="apung">
        <path d="M26 13 L14 6 V21 Z" fill="#ea580c" />
        <ellipse cx="36" cy="13" rx="13" ry="9" fill="#fb923c" />
        <path d="M34 5 q4 8 0 16" stroke="#fff" strokeWidth="3" fill="none" />
        <circle cx="43" cy="11" r="2" fill="#1e293b" />
      </g>
    </>
  ),
  gunung: (
    <>
      <path d="M2 60 L24 18 L42 60 Z" fill="#64748b" />
      <path d="M24 18 L33 36 L27 33 L22 38 L16 34 Z" fill="#fff" />
      <path d="M26 60 L45 28 L62 60 Z" fill="#475569" />
      <path d="M45 28 L52 41 L46 39 L40 41 L38 40 Z" fill="#fff" />
    </>
  ),
  joglo: (
    <>
      <path d="M12 38 h40 v20 h-40 Z" fill="#fef3c7" stroke="#78350f" strokeWidth="2.5" />
      <path d="M2 40 L16 28 L22 12 H42 L48 28 L62 40 Z" fill="#b45309" stroke="#78350f" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M16 28 H48" stroke="#78350f" strokeWidth="2.5" />
      <path d="M19 40 v18 M45 40 v18" stroke="#78350f" strokeWidth="4" />
      <rect x="27" y="44" width="10" height="15" fill="#78350f" />
    </>
  ),
  bendera: (
    <>
      <path d="M16 60 V5" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      <g className="kibar">
        <path d="M18 8 q10 -5 20 0 t20 0 V20 q-10 5 -20 0 t-20 0 Z" fill="#dc2626" />
        <path d="M18 20 q10 -5 20 0 t20 0 V32 q-10 5 -20 0 t-20 0 Z" fill="#fff" stroke="#e2e8f0" strokeWidth="1" />
      </g>
    </>
  ),
  balon: (
    <g className="apung">
      <path d="M32 2 C50 2 56 18 49 29 L38 43 H26 L15 29 C8 18 14 2 32 2 Z" fill="#f43f5e" />
      <path d="M32 2 C40 10 41 30 36 43 H28 C23 30 24 10 32 2 Z" fill="#fde047" />
      <path d="M27 43 L28 50 M37 43 L36 50" stroke="#78350f" strokeWidth="1.5" />
      <rect x="25" y="49" width="14" height="10" rx="3" fill="#b45309" />
    </g>
  ),
  permen: (
    <>
      <path d="M32 60 V34" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="32" cy="22" r="18" fill="#ec4899" />
      <path
        d="M32 22 m0 -3 a5 5 0 0 1 4 8 a9 9 0 0 1 -14 -6 a12 12 0 0 1 20 -8 a14 14 0 0 1 2 16"
        stroke="#fff"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
  menara: (
    <>
      <path d="M22 20 h20 v40 h-20 Z" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
      <path d="M19 20 L32 2 L45 20 Z" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="32" cy="31" r="7.5" fill="#fff" stroke="#92400e" strokeWidth="2.5" />
      <path d="M32 26.5 V31 L35.5 33" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M27 60 v-8 a5 5 0 0 1 10 0 v8 Z" fill="#92400e" />
    </>
  ),
}

export function Hiasan({ jenis }: { jenis: JenisHiasan }) {
  return (
    <svg className="hiasan" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      {!['roket', 'planet', 'bulan', 'balon', 'buku'].includes(jenis) && (
        <ellipse cx="32" cy="60" rx="24" ry="3.5" fill="#000" opacity="0.1" />
      )}
      {GAMBAR[jenis]}
    </svg>
  )
}

// Benda kecil yang bergerak di latar: awan, bintang berkelip, gelembung, atau kelopak jatuh.
export function Suasana({ jenis, banyak = 8 }: { jenis: JenisSuasana; banyak?: number }) {
  return (
    <div className={`suasana suasana-${jenis}`} aria-hidden="true">
      {Array.from({ length: jenis === 'bintang' ? banyak * 3 : banyak }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 7) % 96}%`,
            top: `${(i * 53 + 11) % 94}%`,
            scale: `${0.6 + ((i * 7) % 5) / 6}`,
            animationDelay: `${-((i * 1.7) % 9).toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  )
}
