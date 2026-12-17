import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Suasana } from '../components/Hiasan'
import { Koin } from '../components/Koin'
import { Owi, OwiBicara } from '../components/Maskot'
import { Piala } from '../components/Piala'
import { bunyi } from '../lib/suara'
import { DAFTAR_SERI, NAMA_TINGKAT, trofiTerdekat, useTrofi, type Tingkat, type Trofi } from '../lib/trofi'
import '../trofi.css'

const IKON_TINGKAT: Record<Tingkat, string> = { perunggu: '🥉', perak: '🥈', emas: '🥇', berlian: '💎' }

function sisa(t: Trofi) {
  return `Tinggal ${(t.target - t.capai).toLocaleString('id-ID')} ${t.satuan} lagi`
}

function Kemajuan({ t }: { t: Trofi }) {
  return (
    <div
      className="bar-trofi"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={t.target}
      aria-valuenow={t.capai}
      aria-label={`${t.capai} dari ${t.target} ${t.satuan}`}
    >
      <span style={{ width: `${(t.capai / t.target) * 100}%` }} />
    </div>
  )
}

function Rincian({ t }: { t: Trofi }) {
  return (
    <div className={`rincian-trofi ${t.didapat ? 'didapat' : ''}`} aria-live="polite">
      {/* Trofi yang belum didapat tetap tampil berwarna, supaya anak tahu hadiah yang dikejarnya. */}
      <Piala bentuk={t.bentuk} tingkat={t.tingkat} ikon={t.ikon} ukuran={84} />
      <div>
        <h3>
          {t.nama}{' '}
          <span className={`chip-tingkat tingkat-${t.tingkat}`}>{NAMA_TINGKAT[t.tingkat]}</span>
        </h3>
        <p>{t.syarat}.</p>
        {t.didapat ? (
          <p className="sudah">✔ Sudah didapat · hadiah {t.hadiah} koin</p>
        ) : (
          <>
            <Kemajuan t={t} />
            <p className="catatan">
              {t.capai.toLocaleString('id-ID')} / {t.target.toLocaleString('id-ID')} · {sisa(t)} · hadiah {t.hadiah}{' '}
              <Koin ukuran={16} />
            </p>
          </>
        )}
      </div>
    </div>
  )
}

// Lemari Trofi: semua trofi siswa dikelompokkan per rak, lengkap dengan kemajuan menuju trofi berikutnya.
export default function LemariTrofi() {
  const { siswa, daftar } = useTrofi()
  const [dipilih, setDipilih] = useState<string | null>(null)

  if (!siswa) {
    return (
      <OwiBicara suasana="senang" ukuran={100}>
        <h1>Lemari Trofi</h1>
        <p>Di sini siswa mengumpulkan trofi dari kebiasaan belajarnya. Masuk dengan akun siswa untuk melihatnya.</p>
      </OwiBicara>
    )
  }

  const didapat = daftar.filter((t) => t.didapat)
  const terdekat = trofiTerdekat(daftar)
  const perTingkat = (Object.keys(IKON_TINGKAT) as Tingkat[]).map((k) => ({
    tingkat: k,
    jumlah: didapat.filter((t) => t.tingkat === k).length,
    semua: daftar.filter((t) => t.tingkat === k).length,
  }))

  return (
    <>
      <p className="remah">
        <Link to="/">Beranda</Link> › Lemari Trofi
      </p>

      <section className="panggung-trofi">
        <Suasana jenis="bintang" banyak={6} />
        <div className="owi-trofi">
          <Owi suasana="semangat" ukuran={110} />
        </div>
        <div className="ringkas-trofi">
          <h1>Lemari Trofi</h1>
          <p className="jumlah-trofi">
            <b>{didapat.length}</b> / {daftar.length} trofi
          </p>
          <div className="bar-trofi besar" aria-hidden="true">
            <span style={{ width: `${(didapat.length / Math.max(1, daftar.length)) * 100}%` }} />
          </div>
          <ul className="hitung-tingkat">
            {perTingkat
              .filter((x) => x.semua > 0)
              .map((x) => (
                <li key={x.tingkat} className={`tingkat-${x.tingkat}`} title={NAMA_TINGKAT[x.tingkat]}>
                  {IKON_TINGKAT[x.tingkat]} <b>{x.jumlah}</b>/{x.semua}
                </li>
              ))}
          </ul>
        </div>
      </section>

      {terdekat.length > 0 && (
        <section className="hampir-trofi">
          <h2>🎯 Hampir dapat!</h2>
          <ul>
            {terdekat.map((t) => (
              <li key={t.id}>
                <Piala bentuk={t.bentuk} tingkat={t.tingkat} ikon={t.ikon} ukuran={56} />
                <div>
                  <strong>{t.nama}</strong>
                  <small>{sisa(t)}</small>
                  <Kemajuan t={t} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {DAFTAR_SERI.map((s) => {
        const isi = daftar.filter((t) => t.seri === s.id)
        if (!isi.length) return null
        const pilihan = isi.find((t) => t.id === dipilih)
        return (
          <section key={s.id} className="rak-trofi">
            <header>
              <h2>
                <span aria-hidden="true">{s.ikon}</span> {s.nama}
              </h2>
              <span className="hitung-rak">
                {isi.filter((t) => t.didapat).length}/{isi.length}
              </span>
            </header>
            <p className="catatan">{s.ajakan}</p>
            <ul>
              {isi.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`slot-trofi ${t.didapat ? 'didapat' : ''} tingkat-${t.tingkat}`}
                    aria-pressed={dipilih === t.id}
                    aria-label={`${t.nama}, ${NAMA_TINGKAT[t.tingkat]}, ${t.didapat ? 'sudah didapat' : 'belum didapat'}`}
                    onClick={() => {
                      bunyi('klik')
                      setDipilih(dipilih === t.id ? null : t.id)
                    }}
                  >
                    <span className="kilau-trofi">
                      <Piala bentuk={t.bentuk} tingkat={t.tingkat} ikon={t.ikon} terkunci={!t.didapat} ukuran={68} />
                    </span>
                    <strong>{t.nama}</strong>
                    {!t.didapat && <Kemajuan t={t} />}
                  </button>
                </li>
              ))}
            </ul>
            {pilihan && <Rincian t={pilihan} />}
          </section>
        )
      })}

      <section className="cara-koin">
        <h2>Tentang trofi</h2>
        <ul>
          <li>Trofi didapat otomatis saat syaratnya terpenuhi, lalu tersimpan selamanya.</li>
          <li>
            Setiap trofi memberi koin: Perunggu 10, Perak 20, Emas 40, Berlian 80. Koinnya bisa dipakai di{' '}
            <Link to="/owi">Kamar Owi</Link>.
          </li>
          <li>Ketuk sebuah trofi untuk melihat syarat dan kemajuannya.</li>
        </ul>
      </section>
    </>
  )
}
