import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Modul } from '../data/kurikulum'
import type { JenisHiasan, Wilayah } from '../lib/dunia'
import { useProgres } from '../lib/progres'
import { bunyi } from '../lib/suara'
import { Bintang } from './Bintang'
import { Owi } from './Maskot'
import { Teks } from './Teks'
import '../permainan.css'

// Ukuran peta (px). Posisi mendatar memakai persen agar peta mengikuti lebar layar.
const KEPALA = 185 // dari atas wilayah ke pos pertama
const JARAK = 165 // antarpos
const KAKI = 85 // dari pos terakhir ke batas wilayah
const ISTANA = 230
const KIRI = 28
const KANAN = 72

// "Pakaian (اَلْمَلَابِسُ)" -> nama Indonesia dan nama Arab di baris terpisah.
function pisahJudul(judul: string) {
  const m = judul.match(/^(.*?)\s*\(([^)]*[؀-ۿ][^)]*)\)\s*$/)
  return m ? { nama: m[1], arab: m[2] } : { nama: judul, arab: '' }
}

type Bagian = { w: Wilayah; atas: number; tinggi: number; pos: { m: Modul; i: number; x: number; y: number }[] }

function susunPeta(modul: Modul[], wilayah: Wilayah[]) {
  const bagian: Bagian[] = []
  let atas = 0
  let i = 0
  wilayah.forEach((w, k) => {
    // Modul yang tidak kebagian wilayah masuk ke wilayah terakhir.
    const n = k === wilayah.length - 1 ? modul.length - i : Math.min(w.jumlah, modul.length - i)
    const mulai = i
    const pos = modul
      .slice(i, i + n)
      .map((m, j) => ({ m, i: mulai + j, x: (mulai + j) % 2 ? KANAN : KIRI, y: KEPALA + j * JARAK }))
    const tinggi = KEPALA + Math.max(0, n - 1) * JARAK + KAKI
    bagian.push({ w, atas, tinggi, pos })
    atas += tinggi
    i += n
  })
  const titik = bagian.flatMap((b) => b.pos.map((p) => ({ x: p.x, y: b.atas + p.y })))
  titik.push({ x: 50, y: atas + 110 })
  return { bagian, titik, tinggi: atas + ISTANA }
}

export function PetaPetualangan({ modul, wilayah }: { modul: Modul[]; wilayah: Wilayah[] }) {
  const { hasil, nilaiModul, bintangModul } = useProgres()
  const posOwi = useRef<HTMLLIElement>(null)
  const { bagian, titik, tinggi: tinggiPeta } = susunPeta(modul, wilayah)

  const selesai = modul.filter((m) => nilaiModul(m.id)).length
  const bintang = modul.reduce((n, m) => n + bintangModul(m.id), 0)
  // Owi berdiri di pos yang terakhir dikerjakan (atau pos pertama bila belum ada).
  const terakhir = hasil
    .filter((h) => modul.some((m) => m.id === h.modulId))
    .reduce<(typeof hasil)[number] | null>((a, h) => (!a || h.waktu > a.waktu ? h : a), null)
  const iOwi = terakhir ? modul.findIndex((m) => m.id === terakhir.modulId) : 0
  // Saran pos berikutnya: pos kosong pertama sesudah Owi, lalu pos kosong mana pun. Semua pos tetap terbuka.
  const kosong = modul.map((m, i) => (nilaiModul(m.id) ? -1 : i)).filter((i) => i >= 0)
  const iSaran = kosong.find((i) => i >= iOwi) ?? kosong[0] ?? -1

  // Setelah ada kemajuan, gulir pelan ke pos Owi agar anak langsung melihat tempat terakhirnya.
  const kunciOwi = terakhir?.modulId
  useEffect(() => {
    if (!kunciOwi) return
    const pelan = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(
      () => posOwi.current?.scrollIntoView({ behavior: pelan ? 'smooth' : 'auto', block: 'center' }),
      500,
    )
    return () => window.clearTimeout(t)
  }, [kunciOwi])

  return (
    <>
      <div className="papan-kemajuan">
        <span>
          📍 <b>{selesai}</b>/{modul.length} pos
        </span>
        <span className="papan-bilah" aria-hidden="true">
          <span style={{ width: `${(bintang / (modul.length * 3)) * 100}%` }} />
        </span>
        <span>
          ⭐ <b>{bintang}</b>/{modul.length * 3}
        </span>
      </div>

      <div className="peta">
        <svg
          className="peta-jalan"
          viewBox={`0 0 100 ${tinggiPeta}`}
          preserveAspectRatio="none"
          style={{ height: tinggiPeta }}
          aria-hidden="true"
        >
          {['tepi', 'badan', 'garis'].map((lapis) =>
            titik.slice(1).map((b, k) => {
              const a = titik[k]
              const t = (a.y + b.y) / 2
              return (
                <path
                  key={`${lapis}${k}`}
                  className={`jalan-${lapis} ${nilaiModul(modul[k].id) ? 'lewat' : ''}`}
                  d={`M${a.x} ${a.y} C${a.x} ${t} ${b.x} ${t} ${b.x} ${b.y}`}
                  vectorEffect="non-scaling-stroke"
                />
              )
            }),
          )}
        </svg>

        {bagian.map(({ w, tinggi, pos }) => (
          <section
            key={w.nama}
            className="wilayah"
            style={{ height: tinggi, '--atas': w.atas, '--bawah': w.bawah } as CSSProperties}
          >
            <h2 className="papan-wilayah">
              <span aria-hidden="true">{w.ikon}</span> {w.nama}
            </h2>
            {pos.slice(0, -1).map((p, j) => (
              <div key={p.m.id} className="hiasan-baris" style={{ top: p.y + JARAK / 2 }} aria-hidden="true">
                <Hiasan jenis={w.hiasan[j % w.hiasan.length]} />
                <Hiasan jenis={w.hiasan[(j + 1) % w.hiasan.length]} />
              </div>
            ))}
            <ol>
              {pos.map(({ m, i: n, x, y }) => {
                const { nama, arab } = pisahJudul(m.judul)
                const nilai = nilaiModul(m.id)
                const status = nilai ? 'selesai' : n === iSaran ? 'saran' : ''
                return (
                  <li
                    key={m.id}
                    ref={n === iOwi ? posOwi : undefined}
                    className={`pos ${x === KIRI ? 'pos-kiri' : 'pos-kanan'} ${status}`}
                    style={{ top: y, '--x': `${x}%` } as CSSProperties}
                  >
                    <Link to={`/modul/${m.id}`} onClick={() => bunyi('klik')}>
                      <span className="pos-bulat" aria-hidden="true">
                        {m.gambar ?? n + 1}
                        <b>{nilai ? '✔' : n + 1}</b>
                      </span>
                      <span className="pos-papan">
                        {status === 'saran' && <em>Ayo ke sini!</em>}
                        <strong>{nama}</strong>
                        {arab && <Teks>{arab}</Teks>}
                        {nilai ? (
                          <>
                            <Bintang jumlah={bintangModul(m.id)} />
                            <small>
                              Terbaik {nilai.skor}/{nilai.total}
                            </small>
                          </>
                        ) : (
                          status !== 'saran' && <small>Belum dijelajahi</small>
                        )}
                      </span>
                    </Link>
                    {n === iOwi && (
                      <div className="pos-owi">
                        <Owi suasana="semangat" ukuran={64} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        ))}

        <div className="istana" style={{ height: ISTANA }}>
          <Istana menyala={selesai === modul.length} />
          <p>
            {selesai === modul.length
              ? 'Hebat! Kamu sudah sampai di Istana Bintang!'
              : `Istana Bintang: ${modul.length - selesai} pos lagi!`}
          </p>
        </div>
      </div>
    </>
  )
}

function Istana({ menyala }: { menyala: boolean }) {
  return (
    <svg className={menyala ? 'menyala' : ''} viewBox="0 0 200 130" width="200" height="130" aria-hidden="true">
      <g stroke="#6b21a8" strokeWidth="3" strokeLinejoin="round">
        <path d="M22 56 h28 v70 h-28 Z M150 56 h28 v70 h-28 Z" fill="#e9d5ff" />
        <path d="M18 56 L36 24 L54 56 Z M146 56 L164 24 L182 56 Z" fill="#f472b6" />
        <path d="M50 74 h100 v52 h-100 Z" fill="#f5f3ff" />
        <path d="M70 74 C62 44 92 40 100 18 C108 40 138 44 130 74 Z" fill="#facc15" />
        <path d="M84 126 v-22 a16 16 0 0 1 32 0 v22 Z" fill="#7e22ce" />
      </g>
      <path className="bintang-istana" d="M100 48 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 Z" fill="#fff" />
      <g fill="#a855f7">
        <rect x="31" y="72" width="10" height="16" rx="5" />
        <rect x="159" y="72" width="10" height="16" rx="5" />
        <rect x="62" y="90" width="10" height="16" rx="5" />
        <rect x="128" y="90" width="10" height="16" rx="5" />
      </g>
    </svg>
  )
}

// Hiasan peta, digambar sendiri sebagai SVG (tanpa aset luar).
function Hiasan({ jenis }: { jenis: JenisHiasan }) {
  return (
    <svg className={`hiasan hiasan-${jenis}`} viewBox="0 0 64 64" width="64" height="64">
      <ellipse cx="32" cy="60" rx="24" ry="3.5" fill="#000" opacity="0.1" />
      {jenis === 'palem' && (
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
      )}
      {jenis === 'tenda' && (
        <>
          <path d="M32 14 L60 60 H4 Z" fill="#f43f5e" />
          <path d="M32 14 L44 60 H20 Z" fill="#fff1f2" />
          <path d="M32 30 L39 60 H25 Z" fill="#9f1239" />
          <path d="M32 14 V4 l10 4 -10 4" fill="#facc15" stroke="#a16207" strokeWidth="2" />
        </>
      )}
      {jenis === 'rumah' && (
        <>
          <path d="M10 34 h44 v26 h-44 Z" fill="#fff7ed" stroke="#c2410c" strokeWidth="2.5" />
          <path d="M14 34 C14 10 50 10 50 34 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
          <path d="M26 60 v-12 a6 6 0 0 1 12 0 v12 Z" fill="#c2410c" />
          <rect x="15" y="42" width="7" height="8" rx="3.5" fill="#fbbf24" />
          <rect x="42" y="42" width="7" height="8" rx="3.5" fill="#fbbf24" />
        </>
      )}
      {jenis === 'lentera' && (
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
          <path className="nyala-lentera" d="M36 22 h8 l2 5 -2 8 h-8 l-2 -8 Z" fill="#fef08a" />
        </>
      )}
      {jenis === 'sekolah' && (
        <>
          <path d="M6 34 h52 v26 H6 Z" fill="#fef9c3" stroke="#b45309" strokeWidth="2.5" />
          <path d="M18 34 L32 18 L46 34 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 18 V4" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M33 4 h11 v4 h-11 Z" fill="#ef4444" />
          <path d="M33 8 h11 v4 h-11 Z" fill="#fff" />
          <rect x="27" y="46" width="10" height="14" fill="#b45309" />
          <g fill="#38bdf8">
            <rect x="11" y="41" width="10" height="8" rx="1.5" />
            <rect x="43" y="41" width="10" height="8" rx="1.5" />
          </g>
        </>
      )}
      {jenis === 'pohon' && (
        <>
          <rect x="28" y="38" width="8" height="22" rx="3" fill="#92400e" />
          <g className="daun">
            <circle cx="32" cy="22" r="17" fill="#22c55e" />
            <circle cx="20" cy="32" r="11" fill="#16a34a" />
            <circle cx="44" cy="32" r="11" fill="#16a34a" />
          </g>
        </>
      )}
      {jenis === 'semak' && (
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
      )}
    </svg>
  )
}
