import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Bintang } from '../components/Bintang'
import { OwiBicara } from '../components/Maskot'
import { PetaPetualangan } from '../components/PetaPetualangan'
import { PilihAnak } from '../components/PilihAnak'
import { DAFTAR_MAPEL, MODUL } from '../data/kurikulum'
import { useAuth } from '../lib/auth'
import { duniaMapel } from '../lib/dunia'
import { modulBerpaket, SOAL_PER_LATIHAN } from '../lib/paket'
import { useProgres } from '../lib/progres'
import { useSoalSalah } from '../lib/ulang'

export default function HalamanMapel() {
  const { kelas, mapel } = useParams()
  const { profil } = useAuth()
  const { bintangModul, nilaiModul } = useProgres()
  const ortu = profil?.peran === 'ortu'
  const info = DAFTAR_MAPEL.find((m) => m.id === mapel)
  const daftar = MODUL[`${kelas}-${mapel}`] ?? []
  const dunia = duniaMapel(kelas, mapel)
  const idSalah = useSoalSalah()
  const jumlahSalah = daftar.reduce((n, m) => n + m.kuis.filter((s) => s.id && idSalah.includes(s.id)).length, 0)

  if (!info) return <p>Mata pelajaran tidak ditemukan.</p>

  return (
    <div style={{ '--warna': info.warna } as CSSProperties}>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> › {info.nama}
      </p>
      <h1 className="judul-mapel">
        <span className="ikon-mapel">{info.ikon}</span> {info.nama} · Kelas {kelas}
      </h1>
      <PilihAnak />
      {daftar.length === 0 ? (
        <OwiBicara suasana="berpikir" ukuran={90}>
          Materi untuk mata pelajaran ini sedang disiapkan. Coba mata pelajaran lain dulu, ya!
        </OwiBicara>
      ) : (
        <>
        {jumlahSalah > 0 && (
          <Link to={`/kelas/${kelas}/${mapel}/ulang`} className="kartu kartu-3d kartu-ulang">
            <span className="ikon-ulang">🔁</span>
            <span className="isi-modul">
              <strong>Ulangi Soal yang Salah</strong>
              <span>Ada {jumlahSalah} soal yang belum tepat. Yuk, coba lagi sampai benar!</span>
            </span>
            <span className="tombol kecil-isi">Mulai</span>
          </Link>
        )}
        {dunia ? (
          <PetaPetualangan modul={daftar} wilayah={dunia} />
        ) : (
        <ol className="jalur-modul">
          {daftar.map((m, i) => {
            const b = bintangModul(m.id)
            const nilai = nilaiModul(m.id)
            return (
              <li key={m.id} style={{ animationDelay: `${i * 80}ms` }}>
                <Link to={`/modul/${m.id}`} className="kartu kartu-3d kartu-modul">
                  <span className={`nomor-modul ${nilai ? 'selesai' : ''}`} aria-label={nilai ? 'Sudah dikerjakan' : undefined}>
                    {nilai ? '✔' : (m.gambar ?? i + 1)}
                  </span>
                  <span className="isi-modul">
                    <strong>{m.judul}</strong>
                    <span>{m.ringkasan}</span>
                    <small>
                      {modulBerpaket(m)
                        ? `✏️ ${SOAL_PER_LATIHAN} soal acak tiap latihan · ${m.kuis.length} soal`
                        : `✏️ ${m.kuis.length} soal latihan`}
                      {nilai && (
                        <b className="lencana-selesai">
                          ✔ Sudah dikerjakan · nilai terbaik {nilai.skor}/{nilai.total}
                        </b>
                      )}
                    </small>
                  </span>
                  <span className="aksi-modul">
                    <Bintang jumlah={b} />
                    <span className="tombol kecil-isi">{ortu ? 'Buka' : nilai ? 'Ulangi' : 'Mulai'}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
        )}
        </>
      )}
    </div>
  )
}
