import type { CSSProperties } from 'react'
import type { Soal } from '../data/kurikulum'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Bintang } from '../components/Bintang'
import { Kuis, type HasilMain } from '../components/Kuis'
import { OwiBicara } from '../components/Maskot'
import { PilihAnak } from '../components/PilihAnak'
import { TombolBaca } from '../components/TombolBaca'
import { Teks } from '../components/Teks'
import { cariModul, MODUL } from '../data/kurikulum'
import { catatJawaban, useSoalSalah } from '../lib/ulang'
import { catatPaket, modulBerpaket, pilihPaket, SOAL_PER_LATIHAN } from '../lib/paket'
import { useAuth } from '../lib/auth'
import { duniaMapel, SOAL_PER_BABAK, wilayahModul } from '../lib/dunia'
import { usePermainan } from '../lib/permainan'
import { useProgres } from '../lib/progres'
import { bunyi } from '../lib/suara'

export default function HalamanModul() {
  const { id } = useParams()
  const { profil } = useAuth()
  const { bintangModul, nilaiModul, catat, anakDilihat } = useProgres()
  const { catatMisi, catatPerbaikan, hadiahSiap } = usePermainan()
  const ortu = profil?.peran === 'ortu'
  const navigasi = useNavigate()
  const [mulai, setMulai] = useState<'penuh' | 'ulang' | null>(null)
  const [paket, setPaket] = useState<Soal[]>([])
  const idSalah = useSoalSalah()
  const data = id ? cariModul(id) : null

  if (!data) return <p>Modul tidak ditemukan.</p>
  const { modul, kelas, mapel } = data
  const terbaik = bintangModul(modul.id)
  const nilai = nilaiModul(modul.id)
  const soalSalah = modul.kuis.filter((s) => s.id && idSalah.includes(s.id))
  const berpaket = modulBerpaket(modul)
  const semapel = MODUL[`${kelas}-${mapel.id}`]
  const wilayah = wilayahModul(duniaMapel(kelas, mapel.id, semapel.length), semapel.indexOf(modul))
  const jumlahSoal = Math.min(modul.kuis.length, SOAL_PER_LATIHAN)

  // Ambil paket soal baru (berbeda dari latihan sebelumnya) dan catat agar tidak terulang berikutnya.
  function paketBaru() {
    const p = pilihPaket(modul, profil?.uid, profil?.soalTerakhir?.[modul.id])
    catatPaket(modul.id, p, profil?.uid, profil?.peran === 'siswa')
    return p
  }

  async function simpan(skor: number, { kombo, beriKoin }: HasilMain): Promise<string> {
    if (profil?.peran !== 'siswa') {
      return profil ? 'Nilai hanya disimpan untuk akun siswa.' : 'Masuk sebagai siswa agar bintangmu tersimpan di rapor.'
    }
    beriKoin(catatMisi({ skor, total: jumlahSoal, kombo, dunia: `${kelas}-${mapel.id}`, bintangLama: terbaik }))
    const r = await catat({
      uid: profil.uid,
      nama: profil.nama,
      kelas,
      modulId: modul.id,
      skor,
      total: jumlahSoal,
      waktu: Date.now(),
    })
    if (!r.terbaikBaru) return 'Nilai terbaikmu sebelumnya tetap disimpan. Ayo coba lagi!'
    return r.antre
      ? 'Bintang disimpan di perangkat dan dikirim ke rapor saat internet tersambung. 📶'
      : 'Bintang tersimpan di rapor. ✅'
  }

  return (
    <div style={{ '--warna': mapel.warna, '--atas': wilayah.atas, '--bawah': wilayah.bawah } as CSSProperties}>
      <p className="remah">
        <Link to="/">Beranda</Link> › <Link to={`/kelas/${kelas}`}>Kelas {kelas}</Link> ›{' '}
        <Link to={`/kelas/${kelas}/${mapel.id}`}>{mapel.nama}</Link>
      </p>
      <h1 className="judul-mapel">
        <span className="ikon-mapel">{modul.gambar ?? mapel.ikon}</span> {modul.judul}
      </h1>
      <PilihAnak />

      <section className="materi kartu-polos">
        <div className="kepala-bagian">
          <h2>📚 Materi</h2>
          <TombolBaca teks={`${modul.judul}. ${modul.materi.join(' ')}`} label="Bacakan materi" />
        </div>
        <ol className="paragraf-materi">
          {modul.materi.map((p, i) => (
            <li key={i}><Teks>{p}</Teks></li>
          ))}
        </ol>
      </section>

      <section className="kuis kartu-polos">
        {mulai ? (
          <Kuis
            key={mulai}
            soal={mulai === 'ulang' ? soalSalah : paket}
            ambilSoalBaru={mulai === 'penuh' && berpaket ? paketBaru : undefined}
            onSelesai={mulai === 'penuh' ? simpan : undefined}
            onJawab={(s, benar, ulang) => {
              if (!s.id) return
              if (ulang && benar && idSalah.includes(s.id)) catatPerbaikan()
              catatJawaban(profil?.uid, s.id, benar)
            }}
            kabar={
              hadiahSiap > 0 && (
                <Link to="/owi" className="kabar-hadiah">
                  🎁 Ambil hadiah misi harian
                </Link>
              )
            }
            misi={wilayah.suasana}
            labelKembali="🗺️ Kembali ke Peta"
            onKembali={() => navigasi(`/kelas/${kelas}/${mapel.id}`)}
          />
        ) : (
          <div className="ajak-kuis">
            <OwiBicara suasana="semangat" ukuran={90}>
              <h2>🗺️ Misi Peti Harta</h2>
              <p>
                Bantu Owi mencapai peti harta!{' '}
                {jumlahSoal > SOAL_PER_BABAK
                  ? `Ada ${Math.ceil(jumlahSoal / SOAL_PER_BABAK)} babak, tiap babak ${SOAL_PER_BABAK} soal.`
                  : `Ada ${jumlahSoal} soal.`}
                {berpaket && ' Kalau mengulang, soalnya berganti.'}
              </p>
              {nilai && (
                <p className="lencana-selesai">
                  ✔ Sudah dikerjakan · {ortu ? `nilai terbaik ${anakDilihat?.nama ?? 'anak'}` : 'nilai terbaikmu'}{' '}
                  {nilai.skor}/{nilai.total}
                  {!ortu && terbaik === 0 && '. Jawab minimal satu soal dengan benar untuk dapat bintang!'}
                </p>
              )}
              {terbaik > 0 && <Bintang jumlah={terbaik} />}
            </OwiBicara>
            <div className="baris-tombol">
              <button
                className="tombol tombol-besar"
                onClick={() => {
                  bunyi('klik')
                  setPaket(paketBaru())
                  setMulai('penuh')
                }}
              >
                {ortu ? 'Coba' : nilai ? 'Ulangi' : 'Mulai'} Misi{' '}
                {nilai && !ortu ? '🔄' : '🚀'}
              </button>
              {soalSalah.length > 0 && (
                <button
                  className="tombol tombol-besar tombol-ulang"
                  onClick={() => {
                    bunyi('klik')
                    setMulai('ulang')
                  }}
                >
                  🔁 Ulangi {soalSalah.length} Soal yang Salah
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
