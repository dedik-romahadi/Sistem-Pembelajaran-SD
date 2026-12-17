import { useId } from 'react'
import type { Bentuk, Tingkat } from '../lib/trofi'

// Warna tiap tingkat: terang, tengah, gelap.
const WARNA: Record<Tingkat, [string, string, string]> = {
  perunggu: ['#fbd3a8', '#d98a45', '#8a4b1c'],
  perak: ['#ffffff', '#c9d1dc', '#6b7686'],
  emas: ['#fff6b0', '#fbbf24', '#b45309'],
  berlian: ['#ecfeff', '#67e8f9', '#7c3aed'],
}
const ABU: [string, string, string] = ['#f1f5f9', '#cbd5e1', '#94a3b8']

// Gambar satu trofi. Trofi yang belum didapat tampil abu-abu dengan gembok.
export function Piala({
  bentuk,
  tingkat,
  ikon,
  terkunci = false,
  ukuran = 72,
}: {
  bentuk: Bentuk
  tingkat: Tingkat
  ikon: string
  terkunci?: boolean
  ukuran?: number
}) {
  const id = useId().replace(/:/g, '')
  const [terang, tengah, gelap] = terkunci ? ABU : WARNA[tingkat]
  const isi = `url(#${id}-g)`
  const garis = { stroke: gelap, strokeWidth: 3, strokeLinejoin: 'round' as const }
  const lambang = terkunci ? '🔒' : ikon

  return (
    <svg
      className={`piala piala-${bentuk} ${terkunci ? 'terkunci' : `tingkat-${tingkat}`}`}
      viewBox="0 0 100 110"
      width={ukuran}
      height={ukuran * 1.1}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={terang} />
          <stop offset="0.55" stopColor={tengah} />
          <stop offset="1" stopColor={gelap} />
        </linearGradient>
        <radialGradient id={`${id}-m`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor={terang} />
        </radialGradient>
      </defs>

      {bentuk === 'piala' && (
        <>
          <path d="M24 24 C6 24 6 50 28 54" fill="none" {...garis} strokeWidth={6} />
          <path d="M76 24 C94 24 94 50 72 54" fill="none" {...garis} strokeWidth={6} />
          <path d="M20 12 H80 V40 C80 60 67 72 50 72 C33 72 20 60 20 40 Z" fill={isi} {...garis} />
          <rect x="44" y="71" width="12" height="12" fill={tengah} {...garis} />
          <rect x="30" y="82" width="40" height="9" rx="3" fill={isi} {...garis} />
          <rect x="22" y="90" width="56" height="15" rx="4" fill={gelap} />
          <rect x="34" y="94" width="32" height="6" rx="2" fill={terang} opacity="0.7" />
          <circle cx="50" cy="40" r="17" fill={`url(#${id}-m)`} {...garis} strokeWidth={2} />
          <path d="M27 18 C27 34 30 46 38 56" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          <text x="50" y="41" fontSize="20" textAnchor="middle" dominantBaseline="central">
            {lambang}
          </text>
        </>
      )}

      {bentuk === 'medali' && (
        <>
          <path d="M26 2 H44 L58 44 H40 Z" fill={terkunci ? '#94a3b8' : '#ef4444'} />
          <path d="M74 2 H56 L42 44 H60 Z" fill={terkunci ? '#cbd5e1' : '#3b82f6'} />
          <path d="M33 2 H37 L51 44 H47 Z" fill="#fff" opacity="0.5" />
          <circle cx="50" cy="70" r="34" fill={isi} {...garis} />
          <circle cx="50" cy="70" r="25" fill={`url(#${id}-m)`} stroke={tengah} strokeWidth="3" strokeDasharray="4 3" />
          <path d="M26 58 A26 26 0 0 1 44 40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <text x="50" y="71" fontSize="26" textAnchor="middle" dominantBaseline="central">
            {lambang}
          </text>
        </>
      )}

      {bentuk === 'perisai' && (
        <>
          <path d="M50 4 L90 16 V50 C90 78 72 96 50 106 C28 96 10 78 10 50 V16 Z" fill={isi} {...garis} />
          <path
            d="M50 15 L80 24 V50 C80 71 67 85 50 94 C33 85 20 71 20 50 V24 Z"
            fill={`url(#${id}-m)`}
            stroke={tengah}
            strokeWidth="3"
          />
          <path d="M26 28 V50 C26 62 30 70 36 77" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <text x="50" y="56" fontSize="30" textAnchor="middle" dominantBaseline="central">
            {lambang}
          </text>
        </>
      )}

      {bentuk === 'bintang' && (
        <>
          <path
            d="M50 4 L62 36 L96 38 L70 60 L79 94 L50 76 L21 94 L30 60 L4 38 L38 36 Z"
            fill={isi}
            {...garis}
          />
          <circle cx="50" cy="56" r="20" fill={`url(#${id}-m)`} stroke={tengah} strokeWidth="3" />
          <path d="M44 14 L38 34" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
          <text x="50" y="57" fontSize="22" textAnchor="middle" dominantBaseline="central">
            {lambang}
          </text>
        </>
      )}
    </svg>
  )
}
