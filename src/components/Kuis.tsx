import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type {
  Gerak,
  Soal,
  SoalBenarSalah,
  SoalIsian,
  SoalKetuk,
  SoalPasangkan,
  SoalPilihan,
} from '../data/kurikulum'
import { hitungBintang } from '../lib/nilai'
import { SOAL_PER_BABAK, type JenisSuasana } from '../lib/dunia'
import { bunyi, bunyiKombo, hentikanBacaan } from '../lib/suara'
import { Bintang } from './Bintang'
import { Koin } from './Koin'
import { OwiBicara } from './Maskot'
import { JalurMisi, JedaBabak, PetiHarta } from './Misi'
import { TombolBaca } from './TombolBaca'
import { Teks } from './Teks'
import { acakPosisiJawaban, ingatPosisiJawaban } from '../lib/posisi'

const HURUF = ['A', 'B', 'C', 'D', 'E']
const PUJIAN = ['Hebat! 🎉', 'Pintar sekali! ⭐', 'Betul! Kamu keren! 👏', 'Mantap! 💪']
const SEMANGAT = ['Belum tepat, tidak apa-apa!', 'Hampir! Ayo coba pahami lagi.', 'Tetap semangat, ya!']
const GERAK: Gerak[] = ['melayang', 'goyang', 'lompat', 'denyut']

const LABEL_JENIS: Record<string, string> = {
  pilihan: '🔘 Pilihan Ganda',
  gambar: '🖼️ Pilih Gambar',
  benarSalah: '⚖️ Benar atau Salah?',
  isian: '⌨️ Isian Singkat',
  susun: '🧩 Susun Kata',
  urutkan: '🔢 Urutkan',
  pasangkan: '🔗 Pasangkan',
  ketuk: '👆 Temukan Kesalahan',
}

function jenisSoal(s: Soal) {
  if (s.jenis && s.jenis !== 'pilihan') return s.jenis
  return s.ikonPilihan ? 'gambar' : 'pilihan'
}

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

// Urutan acak 0..n-1 yang tidak sama dengan urutan aslinya.
function kocok(n: number) {
  const urut = [...Array(n).keys()]
  if (n < 2) return urut
  for (;;) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[urut[i], urut[j]] = [urut[j], urut[i]]
    }
    if (urut.some((x, i) => x !== i)) return urut
  }
}

// Huruf besar/kecil, spasi berlebih, spasi di sekitar tanda hubung, dan titik di akhir diabaikan.
function normalkan(t: string) {
  return t
    .toLowerCase()
    .trim()
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/[.!]+$/, '')
}

function teksJawaban(s: Soal): string {
  switch (s.jenis) {
    case 'susun':
      return s.kata.join(' ')
    case 'urutkan':
      return s.langkah.map((l, i) => `${i + 1}) ${l}`).join('  ')
    case 'benarSalah':
      return s.jawaban ? 'Benar' : 'Salah'
    case 'isian':
      return s.jawaban[0]
    case 'pasangkan':
      return s.pasangan.map(([a, b]) => `${a} – ${b}`).join('; ')
    case 'ketuk':
      return `"${s.kalimat.split(' ')[s.salah]}" seharusnya "${s.perbaikan}"`
    default:
      return s.pilihan[s.jawaban]
  }
}

function teksDibacakan(s: Soal): string {
  const awal = s.bacaan ? `${s.bacaan.replace(/\n/g, '. ')}. ` : ''
  switch (s.jenis) {
    case 'susun':
      return `${awal}${s.pertanyaan} Kata-katanya: ${s.kata.join(', ')}.`
    case 'urutkan':
      return `${awal}${s.pertanyaan} ${s.langkah.join(' ')}`
    case 'benarSalah':
      return `${awal}Benar atau salah? ${s.pertanyaan}`
    case 'isian':
      return `${awal}${s.pertanyaan.replace(/\.\.\.+/g, 'titik-titik')}`
    case 'pasangkan':
      return `${awal}${s.pertanyaan} ${s.pasangan.map(([a]) => a).join(', ')}.`
    case 'ketuk':
      return `${awal}${s.pertanyaan} ${s.kalimat}`
    default:
      return `${awal}${s.pertanyaan}. Pilihan: ${s.pilihan.map((p, i) => `${HURUF[i]}, ${p}`).join('. ')}.`
  }
}

function Ilustrasi({ soal, nomor }: { soal: Soal; nomor: number }) {
  if (!soal.gambar) return null
  const gerak = soal.gerak ?? GERAK[nomor % GERAK.length]
  return (
    <div className={`ilustrasi gerak-${gerak}`} aria-hidden="true">
      {[...new Intl.Segmenter('id', { granularity: 'grapheme' }).segment(soal.gambar)].map((g, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.18}s` }}>
          {g.segment}
        </span>
      ))}
    </div>
  )
}

export type HadiahKoin = { koin: number; benar: number; bintangBaru: number }
// Data tambahan saat latihan penuh selesai; `beriKoin` menampilkan koin yang didapat di layar hasil.
export type HasilMain = { kombo: number; beriKoin: (h: HadiahKoin | null) => void }

type Props = {
  soal: Soal[]
  // Ada = latihan penuh yang nilainya disimpan. Tidak ada = latihan ulang (nilai tidak disimpan).
  onSelesai?: (skor: number, hasil: HasilMain) => Promise<string>
  // `ulang` = dijawab di latihan ulang (bukan latihan penuh yang dinilai).
  onJawab?: (soal: Soal, benar: boolean, ulang: boolean) => void
  onKembali: () => void
  labelKembali?: string
  // Bila ada, "Latihan Lagi" mengambil paket soal baru (bank soal besar) alih-alih mengulang soal yang sama.
  ambilSoalBaru?: () => Soal[]
  // Tampilan permainan: jalur misi, jeda tiap babak, kombo, dan peti harta (tidak untuk latihan ulang).
  // Nilainya suasana latar jalur misi.
  misi?: JenisSuasana
  // Pesan tambahan di layar hasil (mis. hadiah misi harian siap diambil).
  kabar?: ReactNode
}

export function Kuis({ soal, onSelesai, onJawab, onKembali, labelKembali = '📚 Pilih Modul Lain', ambilSoalBaru, misi, kabar }: Props) {
  const [daftar, setDaftar] = useState(() => acakPosisiJawaban(soal))
  const [modeUlang, setModeUlang] = useState(!onSelesai)
  const [indeks, setIndeks] = useState(0)
  const [terjawab, setTerjawab] = useState(false)
  const [tepat, setTepat] = useState(false)
  const [benar, setBenar] = useState(0)
  const [salahRun, setSalahRun] = useState<Soal[]>([])
  const [selesai, setSelesai] = useState(false)
  const [pesanSimpan, setPesanSimpan] = useState('')
  const [umpan, setUmpan] = useState('')
  const [riwayat, setRiwayat] = useState<boolean[]>([])
  const [kombo, setKombo] = useState(0)
  const [komboTerbaik, setKomboTerbaik] = useState(0)
  const [jeda, setJeda] = useState(false)
  const [petiTerbuka, setPetiTerbuka] = useState(false)
  const [hadiah, setHadiah] = useState<HadiahKoin | null>(null)
  const tombolLanjut = useRef<HTMLButtonElement>(null)
  const wadah = useRef<HTMLDivElement>(null)

  const s = daftar[indeks]
  const bermisi = !!misi && !modeUlang
  const kemajuan = ((indeks + (terjawab ? 1 : 0)) / daftar.length) * 100

  // Ingat posisi jawaban yang tampil, agar latihan berikutnya memindahkannya.
  useEffect(() => ingatPosisiJawaban(daftar), [daftar])

  useEffect(() => {
    if (terjawab) tombolLanjut.current?.focus({ preventScroll: true })
  }, [terjawab])

  // Gulir agar soal (atau layar hasil) terlihat penuh setiap berganti.
  useEffect(() => {
    wadah.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [indeks, selesai, daftar, jeda, petiTerbuka])

  function nilai(ok: boolean) {
    hentikanBacaan()
    setTerjawab(true)
    setTepat(ok)
    onJawab?.(s, ok, modeUlang)
    setRiwayat((r) => [...r, ok])
    const beruntun = ok ? kombo + 1 : 0
    setKombo(beruntun)
    setKomboTerbaik((k) => Math.max(k, beruntun))
    if (ok) {
      setBenar((b) => b + 1)
      setUmpan(acak(PUJIAN))
      if (bermisi && beruntun >= 2) bunyiKombo(beruntun)
      else bunyi('benar')
      // Setiap 5 jawaban benar beruntun dirayakan.
      if (bermisi && beruntun % 5 === 0) void konfeti()
    } else {
      setSalahRun((l) => [...l, s])
      setUmpan(acak(SEMANGAT))
      bunyi('salah')
    }
  }

  function bersihkanJawaban() {
    setTerjawab(false)
    setTepat(false)
  }

  async function lanjut() {
    hentikanBacaan()
    if (indeks + 1 < daftar.length) {
      setIndeks(indeks + 1)
      bersihkanJawaban()
      if (bermisi && (indeks + 1) % SOAL_PER_BABAK === 0) {
        setJeda(true)
        bunyi('selesai')
      }
      return
    }
    setSelesai(true)
    const sempurna = benar === daftar.length
    // Pada misi, perayaan menunggu peti harta dibuka.
    bunyi(sempurna && !bermisi ? 'sempurna' : 'selesai')
    if (sempurna && !bermisi) void konfeti()
    if (modeUlang || !onSelesai) {
      setPesanSimpan('Latihan ulang tidak mengubah nilai di rapor. Soal yang sudah benar keluar dari daftar ulang.')
      return
    }
    setPesanSimpan('Menyimpan nilai…')
    setPesanSimpan(await onSelesai(benar, { kombo: komboTerbaik, beriKoin: setHadiah }).catch(() => 'Nilai gagal disimpan. Coba lagi nanti.'))
  }

  function mulaiDari(baru: Soal[], ulang: boolean) {
    setDaftar(acakPosisiJawaban(baru))
    setModeUlang(ulang)
    setIndeks(0)
    bersihkanJawaban()
    setBenar(0)
    setSalahRun([])
    setSelesai(false)
    setPesanSimpan('')
    setRiwayat([])
    setKombo(0)
    setKomboTerbaik(0)
    setJeda(false)
    setPetiTerbuka(false)
    setHadiah(null)
  }

  if (selesai && bermisi && benar > 0 && !petiTerbuka) {
    return (
      <div className="kuis-main" ref={wadah}>
        <PetiHarta
          onTerbuka={() => {
            setPetiTerbuka(true)
            void konfeti()
          }}
        />
      </div>
    )
  }

  if (jeda) {
    return (
      <div className="kuis-main" ref={wadah}>
        <JedaBabak
          babak={indeks / SOAL_PER_BABAK}
          jumlahBabak={Math.ceil(daftar.length / SOAL_PER_BABAK)}
          riwayat={riwayat.slice(-SOAL_PER_BABAK)}
          onLanjut={() => {
            bunyi('klik')
            setJeda(false)
          }}
        />
      </div>
    )
  }

  if (selesai) {
    const bintang = hitungBintang(benar, daftar.length)
    const sempurna = benar === daftar.length
    return (
      <div className="kuis-hasil muncul" ref={wadah}>
        <OwiBicara suasana={sempurna || bintang >= 2 ? 'semangat' : 'senang'} ukuran={110}>
          {sempurna
            ? modeUlang
              ? 'Hebat! Semua soal yang tadi salah sekarang sudah benar!'
              : 'Luar biasa! Semua jawabanmu benar!'
            : bintang >= 2
              ? 'Bagus sekali! Sedikit lagi sempurna.'
              : 'Terus berlatih, kamu pasti bisa!'}
        </OwiBicara>
        {!modeUlang && <Bintang jumlah={bintang} ukuran="besar" animasi />}
        <p className="skor-besar">
          {benar} <span>dari {daftar.length} benar</span>
        </p>
        {hadiah && hadiah.koin > 0 && (
          <div className="koin-didapat">
            <strong>
              <Koin ukuran={34} /> +{hadiah.koin} koin
            </strong>
            <small>
              {hadiah.benar} jawaban benar{hadiah.bintangBaru > 0 && ` dan ${hadiah.bintangBaru} bintang baru`}
            </small>
          </div>
        )}
        {kabar}
        {bermisi && komboTerbaik >= 2 && (
          <p className="catatan">🔥 Kombo terpanjang: {komboTerbaik} jawaban benar beruntun</p>
        )}
        {pesanSimpan && <p className="catatan">{pesanSimpan}</p>}

        {salahRun.length > 0 && (
          <details className="daftar-salah">
            <summary>📝 Lihat {salahRun.length} soal yang salah</summary>
            <ol>
              {salahRun.map((x) => (
                <li key={x.id}>
                  <span><Teks>{x.pertanyaan}</Teks></span>
                  <small>
                    Jawaban benar: <b><Teks>{teksJawaban(x)}</Teks></b>
                  </small>
                </li>
              ))}
            </ol>
          </details>
        )}

        <div className="baris-tombol">
          {salahRun.length > 0 && (
            <button className="tombol tombol-ulang" onClick={() => mulaiDari(salahRun, true)}>
              🔁 Ulangi {salahRun.length} Soal yang Salah
            </button>
          )}
          <button
            className="tombol tombol-kedua"
            onClick={() => mulaiDari(ambilSoalBaru ? ambilSoalBaru() : soal, !onSelesai)}
          >
            {ambilSoalBaru ? '🔄 Latihan Lagi (Soal Baru)' : '🔄 Ulangi Semua'}
          </button>
          <button className="tombol tombol-kedua" onClick={onKembali}>
            {labelKembali}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="kuis-main" ref={wadah}>
      {modeUlang && <p className="pita-ulang">🔁 Latihan ulang soal yang salah</p>}
      {bermisi ? (
        <JalurMisi
          suasana={misi}
          total={daftar.length}
          riwayat={riwayat}
          // Benar: Owi langsung maju. Belum tepat: Owi menunggu sampai pembahasannya dibaca.
          posisi={indeks + (terjawab && tepat ? 1 : 0)}
          nomor={indeks + 1}
          kombo={kombo}
        />
      ) : (
        <>
          <div
            className="kemajuan"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={daftar.length}
            aria-valuenow={indeks + (terjawab ? 1 : 0)}
            aria-label="Kemajuan latihan"
          >
            <div className="kemajuan-isi" style={{ width: `${kemajuan}%` }} />
          </div>
          <p className="nomor-soal">
            Soal {indeks + 1} dari {daftar.length}
          </p>
        </>
      )}

      <div key={`${indeks}-${s.id}`} className="kartu-soal muncul-geser">
        <span className={`label-jenis jenis-${jenisSoal(s)}`}>{LABEL_JENIS[jenisSoal(s)]}</span>
        <Ilustrasi soal={s} nomor={indeks} />
        {s.bacaan && <blockquote className="bacaan"><Teks>{s.bacaan}</Teks></blockquote>}
        <div className="kepala-soal">
          <h3><Teks>{s.pertanyaan}</Teks></h3>
          <TombolBaca teks={teksDibacakan(s)} label="Dengarkan" />
        </div>

        <Jawaban soal={s} terjawab={terjawab} tepat={tepat} onJawab={nilai} />

        {terjawab && (
          <div className={`umpan-balik ${tepat ? 'benar' : 'salah'}`} role="status">
            <strong>{umpan}</strong>
            {bermisi && kombo >= 2 && <span className="lencana-kombo">🔥 Kombo {kombo}!</span>}
            {!tepat && (
              <span>
                Jawaban yang benar: <b><Teks>{teksJawaban(s)}</Teks></b>
              </span>
            )}
            {s.pembahasan && <span>💡 <Teks>{s.pembahasan}</Teks></span>}
            <button ref={tombolLanjut} className="tombol" onClick={() => void lanjut()}>
              {indeks + 1 < daftar.length ? 'Lanjut ➜' : 'Lihat Hasil 🏁'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

type PropsJawaban<T> = { soal: T; terjawab: boolean; tepat: boolean; onJawab: (benar: boolean) => void }

function Jawaban({ soal, ...p }: PropsJawaban<Soal>) {
  switch (soal.jenis) {
    case 'susun':
      return <Susun item={soal.kata} {...p} />
    case 'urutkan':
      return <Susun item={soal.langkah} vertikal {...p} />
    case 'benarSalah':
      return <BenarSalah soal={soal} {...p} />
    case 'isian':
      return <Isian soal={soal} {...p} />
    case 'pasangkan':
      return <Pasangkan soal={soal} {...p} />
    case 'ketuk':
      return <Ketuk soal={soal} {...p} />
    default:
      return <PilihanGanda soal={soal} {...p} />
  }
}

function PilihanGanda({ soal, terjawab, onJawab }: PropsJawaban<SoalPilihan>) {
  const [pilihan, setPilihan] = useState<number | null>(null)
  const bergambar = !!soal.ikonPilihan
  return (
    <div className={bergambar ? 'kisi-gambar' : 'daftar-pilihan'}>
      {soal.pilihan.map((p, j) => {
        const status = !terjawab ? '' : j === soal.jawaban ? 'benar' : j === pilihan ? 'salah' : 'pudar'
        return (
          <button
            key={j}
            type="button"
            className={`${bergambar ? 'pilihan-gambar' : 'pilihan-besar'} ${status}`}
            onClick={() => {
              if (terjawab) return
              setPilihan(j)
              onJawab(j === soal.jawaban)
            }}
            disabled={terjawab}
            aria-pressed={pilihan === j}
            aria-label={`${HURUF[j]}. ${p}`}
          >
            {bergambar ? (
              <span className="ikon-pilihan">{soal.ikonPilihan![j]}</span>
            ) : (
              <span className="huruf">{HURUF[j]}</span>
            )}
            <span><Teks>{p}</Teks></span>
            {status === 'benar' && <span className="tanda">✔</span>}
            {status === 'salah' && <span className="tanda">✖</span>}
          </button>
        )
      })}
    </div>
  )
}

function BenarSalah({ soal, terjawab, onJawab }: PropsJawaban<SoalBenarSalah>) {
  const [pilihan, setPilihan] = useState<boolean | null>(null)
  return (
    <div className="kisi-bs">
      {[true, false].map((nilai) => {
        const status = !terjawab ? '' : nilai === soal.jawaban ? 'benar' : nilai === pilihan ? 'salah' : 'pudar'
        return (
          <button
            key={String(nilai)}
            type="button"
            className={`tombol-bs ${nilai ? 'bs-benar' : 'bs-salah'} ${status}`}
            disabled={terjawab}
            aria-pressed={pilihan === nilai}
            onClick={() => {
              setPilihan(nilai)
              onJawab(nilai === soal.jawaban)
            }}
          >
            <span className="ikon-bs">{nilai ? '👍' : '👎'}</span>
            {nilai ? 'Benar' : 'Salah'}
          </button>
        )
      })}
    </div>
  )
}

function Isian({ soal, terjawab, tepat, onJawab }: PropsJawaban<SoalIsian>) {
  const [isi, setIsi] = useState('')
  const masukan = useRef<HTMLInputElement>(null)
  useEffect(() => masukan.current?.focus({ preventScroll: true }), [])
  function kirim(e: FormEvent) {
    e.preventDefault()
    if (!isi.trim() || terjawab) return
    onJawab(soal.jawaban.some((j) => normalkan(j) === normalkan(isi)))
  }
  return (
    <form className="isian" onSubmit={kirim}>
      <input
        ref={masukan}
        className={terjawab ? (tepat ? 'benar' : 'salah') : ''}
        value={isi}
        onChange={(e) => setIsi(e.target.value)}
        disabled={terjawab}
        placeholder={soal.petunjuk ?? 'Ketik jawabanmu'}
        aria-label="Jawabanmu"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      {!terjawab && (
        <button type="submit" className="tombol" disabled={!isi.trim()}>
          ✅ Periksa
        </button>
      )}
    </form>
  )
}

// Susun kata (mendatar) dan urutkan kalimat (menurun) memakai mekanisme yang sama.
function Susun({
  item,
  vertikal = false,
  terjawab,
  tepat,
  onJawab,
}: Omit<PropsJawaban<unknown>, 'soal'> & { item: string[]; vertikal?: boolean }) {
  const urutan = useMemo(() => kocok(item.length), [item])
  const [susunan, setSusunan] = useState<number[]>([])
  const lengkap = susunan.length === item.length
  return (
    <div className={`susun ${vertikal ? 'vertikal' : ''}`}>
      <div className={`baris-susun ${terjawab ? (tepat ? 'benar' : 'salah') : ''}`} aria-label="Susunan jawabanmu">
        {susunan.length === 0 && (
          <span className="petunjuk-susun">
            {vertikal ? 'Ketuk kalimat di bawah mulai dari yang pertama 👇' : 'Ketuk kata di bawah sesuai urutan kalimat 👇'}
          </span>
        )}
        {susunan.map((i, n) => (
          <button
            key={i}
            type="button"
            className="keping terpasang"
            disabled={terjawab}
            onClick={() => {
              bunyi('klik')
              setSusunan((l) => l.filter((x) => x !== i))
            }}
            aria-label={`Lepas: ${item[i]}`}
          >
            {vertikal && <b className="nomor-keping">{n + 1}</b>}
            <Teks>{item[i]}</Teks>
          </button>
        ))}
      </div>
      <div className="bank-kata">
        {urutan.map((i) => {
          const dipakai = susunan.includes(i)
          return (
            <button
              key={i}
              type="button"
              className={`keping ${dipakai ? 'dipakai' : ''}`}
              disabled={terjawab || dipakai}
              onClick={() => {
                bunyi('klik')
                setSusunan((l) => [...l, i])
              }}
            >
              <Teks>{item[i]}</Teks>
            </button>
          )
        })}
      </div>
      {!terjawab && (
        <div className="baris-tombol">
          <button type="button" className="tombol tombol-kedua" disabled={susunan.length === 0} onClick={() => setSusunan([])}>
            ↩️ Ulang
          </button>
          <button
            type="button"
            className="tombol"
            disabled={!lengkap}
            // Kata yang sama boleh tertukar tempat: bandingkan teksnya, bukan indeksnya.
            onClick={() => onJawab(susunan.map((i) => item[i]).join('\n') === item.join('\n'))}
          >
            ✅ Periksa
          </button>
        </div>
      )}
    </div>
  )
}

function Pasangkan({ soal, terjawab, onJawab }: PropsJawaban<SoalPasangkan>) {
  const kanan = useMemo(() => kocok(soal.pasangan.length), [soal])
  const [dipilih, setDipilih] = useState<number | null>(null)
  const [cocok, setCocok] = useState<number[]>([])
  const [keliru, setKeliru] = useState<number | null>(null) // indeks kanan yang salah dipasangkan

  function pilihKanan(k: number) {
    if (dipilih === null || terjawab) return
    if (k === dipilih) {
      bunyi('klik')
      const baru = [...cocok, k]
      setCocok(baru)
      setDipilih(null)
      if (baru.length === soal.pasangan.length) onJawab(true)
    } else {
      setKeliru(k)
      onJawab(false)
    }
  }

  // Setelah salah, tampilkan semua pasangan yang benar dengan nomor yang sama.
  const tampilSemua = terjawab
  const nomor = (i: number) => (tampilSemua || cocok.includes(i) ? i + 1 : null)

  return (
    <div className="pasangkan">
      <p className="petunjuk-susun">Ketuk satu kotak di kiri, lalu pasangannya di kanan.</p>
      <div className="kolom-pasangan">
        <div className="kolom">
          {soal.pasangan.map(([kiri], i) => {
            const n = nomor(i)
            return (
              <button
                key={i}
                type="button"
                className={`keping-pasang ${dipilih === i ? 'dipilih' : ''} ${n ? 'cocok' : ''}`}
                disabled={terjawab || cocok.includes(i)}
                onClick={() => {
                  bunyi('klik')
                  setDipilih(i)
                }}
              >
                {n && <b className="nomor-keping">{n}</b>}
                <Teks>{kiri}</Teks>
              </button>
            )
          })}
        </div>
        <div className="kolom">
          {kanan.map((i) => {
            const n = nomor(i)
            return (
              <button
                key={i}
                type="button"
                className={`keping-pasang kanan ${n ? 'cocok' : ''} ${keliru === i ? 'keliru' : ''}`}
                disabled={terjawab || cocok.includes(i) || dipilih === null}
                onClick={() => pilihKanan(i)}
              >
                {n && <b className="nomor-keping">{n}</b>}
                <Teks>{soal.pasangan[i][1]}</Teks>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Ketuk({ soal, terjawab, onJawab }: PropsJawaban<SoalKetuk>) {
  const [pilihan, setPilihan] = useState<number | null>(null)
  const kata = soal.kalimat.split(' ')
  return (
    <div className="kalimat-ketuk">
      {kata.map((k, i) => {
        const status = !terjawab ? '' : i === soal.salah ? 'target' : i === pilihan ? 'salah' : ''
        return (
          <button
            key={i}
            type="button"
            className={`kata-ketuk ${status}`}
            disabled={terjawab}
            onClick={() => {
              setPilihan(i)
              onJawab(i === soal.salah)
            }}
          >
            {k}
            {status === 'target' && <small className="perbaikan">→ {soal.perbaikan}</small>}
          </button>
        )
      })}
    </div>
  )
}
