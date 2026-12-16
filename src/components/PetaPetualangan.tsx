import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Modul } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import type { Wilayah } from '../lib/dunia'
import { useProgres } from '../lib/progres'
import { bunyi } from '../lib/suara'
import { Bintang } from './Bintang'
import { Hiasan, Suasana } from './Hiasan'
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
  wilayah.forEach((w) => {
    const n = w.jumlah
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
  const { profil } = useAuth()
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

  // Owi mulai dari pos tempat ia terakhir terlihat di perangkat ini, lalu berjalan ke pos terbarunya.
  const kunciSimpan = `sd-pos-owi:${profil?.uid ?? 'tamu'}:${modul[0].id}`
  const [dilihatDi, setDilihatDi] = useState(() => modul.findIndex((m) => m.id === localStorage.getItem(kunciSimpan)))
  const [berjalan, setBerjalan] = useState(false)
  const titikOwi = titik[dilihatDi >= 0 ? dilihatDi : iOwi]

  // Setelah ada kemajuan, gulir pelan ke pos Owi agar anak langsung melihat tempat terakhirnya.
  const kunciOwi = terakhir?.modulId
  useEffect(() => {
    if (!kunciOwi) return
    const pelan = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pewaktu = [
      window.setTimeout(
        () => posOwi.current?.scrollIntoView({ behavior: pelan ? 'smooth' : 'auto', block: 'center' }),
        500,
      ),
      window.setTimeout(() => {
        setBerjalan(true)
        setDilihatDi(iOwi)
        localStorage.setItem(kunciSimpan, kunciOwi)
      }, 1100),
      window.setTimeout(() => setBerjalan(false), 3000),
    ]
    return () => pewaktu.forEach((t) => window.clearTimeout(t))
  }, [kunciOwi, iOwi, kunciSimpan])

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
            <Suasana jenis={w.suasana} />
            <h2 className="papan-wilayah">
              <span aria-hidden="true">{w.ikon}</span> {w.nama}
              {pos.every((p) => nilaiModul(p.m.id)) && (
                <span className="medali-wilayah" role="img" aria-label="Wilayah selesai dijelajahi">
                  🏅
                </span>
              )}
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
                  </li>
                )
              })}
            </ol>
          </section>
        ))}

        <div
          className={`pos-owi ${berjalan && dilihatDi !== -1 ? 'berjalan' : ''}`}
          style={{ left: `${titikOwi.x}%`, top: titikOwi.y }}
        >
          <Owi suasana="semangat" ukuran={64} />
        </div>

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
