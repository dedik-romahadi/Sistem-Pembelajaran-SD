import { useEffect, useRef, useState } from 'react'
import type { Soal } from '../data/kurikulum'
import { hitungBintang } from '../lib/nilai'
import { bunyi, hentikanBacaan } from '../lib/suara'
import { Bintang } from './Bintang'
import { OwiBicara } from './Maskot'
import { TombolBaca } from './TombolBaca'

const HURUF = ['A', 'B', 'C', 'D', 'E']
const PUJIAN = ['Hebat! 🎉', 'Pintar sekali! ⭐', 'Betul! Kamu keren! 👏', 'Mantap! 💪']
const SEMANGAT = ['Belum tepat, tidak apa-apa!', 'Hampir! Ayo coba pahami lagi.', 'Tetap semangat, ya!']

async function konfeti() {
  const { default: confetti } = await import('canvas-confetti')
  const warna = ['#f59e0b', '#ef4444', '#22c55e', '#3b82f6', '#a855f7']
  const opsi = { particleCount: 90, spread: 75, colors: warna, disableForReducedMotion: true }
  void confetti({ ...opsi, origin: { x: 0.2, y: 0.7 }, angle: 60 })
  void confetti({ ...opsi, origin: { x: 0.8, y: 0.7 }, angle: 120 })
}

function acak<T>(daftar: T[]) {
  return daftar[Math.floor(Math.random() * daftar.length)]
}

export function Kuis({
  soal,
  onSelesai,
  onKembali,
}: {
  soal: Soal[]
  onSelesai: (skor: number) => Promise<string>
  onKembali: () => void
}) {
  const [indeks, setIndeks] = useState(0)
  const [pilihan, setPilihan] = useState<number | null>(null)
  const [benar, setBenar] = useState(0)
  const [selesai, setSelesai] = useState(false)
  const [pesanSimpan, setPesanSimpan] = useState('')
  const [umpan, setUmpan] = useState('')
  const tombolLanjut = useRef<HTMLButtonElement>(null)
  const wadah = useRef<HTMLDivElement>(null)

  const s = soal[indeks]
  const terjawab = pilihan !== null
  const tepat = pilihan === s?.jawaban
  const kemajuan = ((indeks + (terjawab ? 1 : 0)) / soal.length) * 100

  useEffect(() => {
    if (terjawab) tombolLanjut.current?.focus({ preventScroll: true })
  }, [terjawab])

  // Gulir agar soal (atau layar hasil) terlihat penuh setiap berganti.
  useEffect(() => {
    wadah.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [indeks, selesai])

  function pilih(j: number) {
    if (terjawab) return
    hentikanBacaan()
    setPilihan(j)
    if (j === s.jawaban) {
      setBenar((b) => b + 1)
      setUmpan(acak(PUJIAN))
      bunyi('benar')
    } else {
      setUmpan(acak(SEMANGAT))
      bunyi('salah')
    }
  }

  async function lanjut() {
    hentikanBacaan()
    if (indeks + 1 < soal.length) {
      setIndeks(indeks + 1)
      setPilihan(null)
      return
    }
    setSelesai(true)
    const sempurna = benar === soal.length
    bunyi(sempurna ? 'sempurna' : 'selesai')
    if (sempurna) void konfeti()
    setPesanSimpan('Menyimpan nilai…')
    setPesanSimpan(await onSelesai(benar).catch(() => 'Nilai gagal disimpan. Coba lagi nanti.'))
  }

  function ulangi() {
    setIndeks(0)
    setPilihan(null)
    setBenar(0)
    setSelesai(false)
    setPesanSimpan('')
  }

  if (selesai) {
    const bintang = hitungBintang(benar, soal.length)
    const sempurna = benar === soal.length
    return (
      <div className="kuis-hasil muncul" ref={wadah}>
        <OwiBicara suasana={bintang >= 2 ? 'semangat' : 'senang'} ukuran={110}>
          {sempurna
            ? 'Luar biasa! Semua jawabanmu benar!'
            : bintang >= 2
              ? 'Bagus sekali! Sedikit lagi sempurna.'
              : 'Terus berlatih, kamu pasti bisa!'}
        </OwiBicara>
        <Bintang jumlah={bintang} ukuran="besar" animasi />
        <p className="skor-besar">
          {benar} <span>dari {soal.length} benar</span>
        </p>
        {pesanSimpan && <p className="catatan">{pesanSimpan}</p>}
        <div className="baris-tombol">
          <button className="tombol" onClick={ulangi}>
            🔁 Coba Lagi
          </button>
          <button className="tombol tombol-kedua" onClick={onKembali}>
            📚 Pilih Modul Lain
          </button>
        </div>
      </div>
    )
  }

  const teksSoal = `${s.pertanyaan}. Pilihan: ${s.pilihan.map((p, i) => `${HURUF[i]}, ${p}`).join('. ')}.`

  return (
    <div className="kuis-main" ref={wadah}>
      <div className="kemajuan" role="progressbar" aria-valuemin={0} aria-valuemax={soal.length} aria-valuenow={indeks + (terjawab ? 1 : 0)} aria-label="Kemajuan latihan">
        <div className="kemajuan-isi" style={{ width: `${kemajuan}%` }} />
      </div>
      <p className="nomor-soal">
        Soal {indeks + 1} dari {soal.length}
      </p>

      <div key={indeks} className="kartu-soal muncul-geser">
        <div className="kepala-soal">
          <h3>{s.pertanyaan}</h3>
          <TombolBaca teks={teksSoal} label="Dengarkan" />
        </div>
        <div className="daftar-pilihan">
          {s.pilihan.map((p, j) => {
            const status = !terjawab ? '' : j === s.jawaban ? 'benar' : j === pilihan ? 'salah' : 'pudar'
            return (
              <button
                key={j}
                type="button"
                className={`pilihan-besar ${status}`}
                onClick={() => pilih(j)}
                disabled={terjawab}
                aria-pressed={pilihan === j}
                aria-label={`${HURUF[j]}. ${p}`}
              >
                <span className="huruf">{HURUF[j]}</span>
                <span>{p}</span>
                {status === 'benar' && <span className="tanda">✔</span>}
                {status === 'salah' && <span className="tanda">✖</span>}
              </button>
            )
          })}
        </div>

        {terjawab && (
          <div className={`umpan-balik ${tepat ? 'benar' : 'salah'}`} role="status">
            <strong>{umpan}</strong>
            {!tepat && (
              <span>
                Jawaban yang benar: <b>{s.pilihan[s.jawaban]}</b>
              </span>
            )}
            {s.pembahasan && <span>💡 {s.pembahasan}</span>}
            <button ref={tombolLanjut} className="tombol" onClick={() => void lanjut()}>
              {indeks + 1 < soal.length ? 'Lanjut ➜' : 'Lihat Hasil 🏁'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
