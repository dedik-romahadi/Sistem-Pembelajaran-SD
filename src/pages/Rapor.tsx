import { useEffect, useState, type FormEvent } from 'react'
import { cariModul, DAFTAR_KELAS, MODUL } from '../data/kurikulum'
import { MAKS_ANAK, useAuth, type Profil } from '../lib/auth'
import { pesanGalat } from '../lib/pesanGalat'
import { firebaseAktif } from '../lib/firebase'
import { ambilHasil, type HasilKuis } from '../lib/hasil'
import { ambilDaftarSiswa, ubahKelasSiswa, type RingkasSiswa } from '../lib/siswa'
import { hitungBintang, hitungLencana, streakSaatIni } from '../lib/nilai'
import { Bintang } from '../components/Bintang'
import { PermainanAnak } from '../components/PermainanAnak'

function persen(h: HasilKuis) {
  return Math.round((h.skor / h.total) * 100)
}

function rataRata(hasil: HasilKuis[]) {
  return hasil.length ? Math.round(hasil.reduce((s, h) => s + persen(h), 0) / hasil.length) : 0
}

function TabelNilai({ hasil, denganNama }: { hasil: HasilKuis[]; denganNama: boolean }) {
  const urut = [...hasil].sort((a, b) => a.nama.localeCompare(b.nama) || b.waktu - a.waktu)
  return (
    <table className="tabel">
      <thead>
        <tr>
          {denganNama && <th>Nama</th>}
          <th>Kelas</th>
          <th>Modul</th>
          <th>Skor</th>
          <th>Nilai</th>
          <th>Bintang</th>
          <th>Tanggal</th>
        </tr>
      </thead>
      <tbody>
        {urut.map((h) => (
          <tr key={`${h.uid}-${h.modulId}`}>
            {denganNama && <td>{h.nama}</td>}
            <td>{h.kelas}</td>
            <td>{cariModul(h.modulId)?.modul.judul ?? h.modulId}</td>
            <td>
              {h.skor}/{h.total}
            </td>
            <td className={persen(h) >= 70 ? 'lulus' : 'remedi'}>{persen(h)}</td>
            <td>
              <Bintang jumlah={hitungBintang(h.skor, h.total)} />
            </td>
            <td>{new Date(h.waktu).toLocaleDateString('id-ID')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function RaporOrtu({ profil }: { profil: Profil }) {
  const { hubungkanAnak, lepasAnak } = useAuth()
  const [hasil, setHasil] = useState<HasilKuis[] | null>(null)
  const [dipilih, setDipilih] = useState<string | null>(null)
  const [kode, setKode] = useState('')
  const [pesan, setPesan] = useState('')
  const [galat, setGalat] = useState('')
  const [memproses, setMemproses] = useState(false)

  useEffect(() => {
    Promise.all((profil.anakUids ?? []).map((u) => ambilHasil(profil, u)))
      .then((daftar) => setHasil(daftar.flat()))
      .catch(() => setGalat('Rapor gagal dimuat.'))
  }, [profil])

  const daftarAnak = profil.anakUids ?? []
  const aktif = dipilih && daftarAnak.includes(dipilih) ? dipilih : (daftarAnak[0] ?? null)
  const namaAnak = (uid: string, i: number) => hasil?.find((h) => h.uid === uid)?.nama ?? `Anak ${i + 1}`
  const hasilAnak = (hasil ?? []).filter((h) => h.uid === aktif)

  async function tambah(e: FormEvent) {
    e.preventDefault()
    if (memproses) return
    setGalat('')
    setPesan('')
    setMemproses(true)
    try {
      await hubungkanAnak(kode)
      setKode('')
      setPesan('Anak berhasil dihubungkan.')
    } catch (err) {
      setGalat(pesanGalat(err))
    } finally {
      setMemproses(false)
    }
  }

  async function lepas(uid: string, nama: string) {
    if (!window.confirm(`Lepaskan ${nama} dari akun ini? Nilai anak tidak terhapus.`)) return
    setGalat('')
    setPesan('')
    setMemproses(true)
    try {
      await lepasAnak(uid)
    } catch (err) {
      setGalat(pesanGalat(err))
    } finally {
      setMemproses(false)
    }
  }

  return (
    <>
      <h1>Rapor Anak</h1>

      {daftarAnak.length > 0 && (
        <div className="pilih-anak" role="tablist">
          {daftarAnak.map((u, i) => (
            <span key={u} className={`chip ${u === aktif ? 'aktif' : ''}`}>
              <button role="tab" aria-selected={u === aktif} onClick={() => setDipilih(u)}>
                {namaAnak(u, i)}
              </button>
              <button className="lepas" disabled={memproses} aria-label={`Lepaskan ${namaAnak(u, i)}`} onClick={() => void lepas(u, namaAnak(u, i))}>
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {aktif && hasil && <PermainanAnak key={aktif} uid={aktif} hasil={hasilAnak} />}

      {daftarAnak.length === 0 ? (
        <p className="kosong">Belum ada anak yang terhubung. Tambahkan dengan kode siswa di bawah.</p>
      ) : !hasil ? (
        <p>Memuat rapor…</p>
      ) : hasilAnak.length === 0 ? (
        <p className="kosong">
          Belum ada latihan yang dikerjakan. Kalau anak sudah mengerjakan latihan tetapi nilainya tidak muncul,
          periksa kembali kode siswanya.
        </p>
      ) : (
        <>
          <div className="ringkasan">
            <div className="kartu">
              <strong>{hasilAnak.length}</strong>
              <span>latihan dikerjakan</span>
            </div>
            <div className="kartu">
              <strong>{rataRata(hasilAnak)}</strong>
              <span>rata-rata nilai</span>
            </div>
          </div>
          <TabelNilai hasil={hasilAnak} denganNama={false} />
        </>
      )}

      {daftarAnak.length < MAKS_ANAK && (
        <form className="hubungkan" onSubmit={(e) => void tambah(e)}>
          <h2>Hubungkan Anak</h2>
          <p className="catatan">
            {firebaseAktif
              ? 'Minta anak masuk ke akunnya, buka halaman Rapor, lalu salin kode siswanya ke sini.'
              : 'Mode demo: tulis nama anak persis seperti saat anak masuk.'}
          </p>
          <div className="baris">
            <input
              required
              aria-label={firebaseAktif ? 'Kode siswa' : 'Nama anak'}
              placeholder={firebaseAktif ? 'Kode siswa' : 'Nama anak'}
              value={kode}
              onChange={(e) => setKode(e.target.value)}
            />
            <button className="tombol" type="submit" disabled={memproses}>
              {memproses ? (
                <>
                  <span className="pemutar" aria-hidden="true" />
                  Menghubungkan…
                </>
              ) : (
                'Hubungkan'
              )}
            </button>
          </div>
        </form>
      )}
      {pesan && <p>{pesan}</p>}
      {galat && <p className="galat">{galat}</p>}
    </>
  )
}

// Khusus guru: daftar semua siswa beserta tombol untuk mengubah kelasnya.
function DaftarSiswa() {
  const [daftar, setDaftar] = useState<RingkasSiswa[] | null>(null)
  const [diubah, setDiubah] = useState<string | null>(null)
  const [pilihan, setPilihan] = useState(1)
  const [menyimpan, setMenyimpan] = useState(false)
  const [pesan, setPesan] = useState('')
  const [galat, setGalat] = useState('')

  useEffect(() => {
    ambilDaftarSiswa()
      .then(setDaftar)
      .catch((err) => setGalat(pesanGalat(err)))
  }, [])

  function mulaiUbah(s: RingkasSiswa) {
    setDiubah(s.uid)
    setPilihan(s.kelas ?? 1)
    setPesan('')
    setGalat('')
  }

  async function simpan(s: RingkasSiswa) {
    if (menyimpan) return
    setMenyimpan(true)
    setGalat('')
    try {
      await ubahKelasSiswa(s.uid, pilihan)
      setDaftar((lama) => (lama ?? []).map((x) => (x.uid === s.uid ? { ...x, kelas: pilihan } : x)))
      setPesan(`Kelas ${s.nama} diubah menjadi Kelas ${pilihan}. Perubahan terlihat saat siswa membuka situs lagi.`)
      setDiubah(null)
    } catch (err) {
      setGalat(pesanGalat(err))
    } finally {
      setMenyimpan(false)
    }
  }

  return (
    <section className="kartu-polos daftar-siswa">
      <h2>👩‍🏫 Daftar Siswa</h2>
      {!daftar ? (
        galat ? null : <p>Memuat daftar siswa…</p>
      ) : daftar.length === 0 ? (
        <p className="kosong">Belum ada siswa terdaftar.</p>
      ) : (
        <table className="tabel">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kelas</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {daftar.map((s) => (
              <tr key={s.uid}>
                <td>{s.nama}</td>
                <td>
                  {diubah === s.uid ? (
                    <select
                      aria-label={`Kelas baru untuk ${s.nama}`}
                      value={pilihan}
                      disabled={menyimpan}
                      onChange={(e) => setPilihan(Number(e.target.value))}
                    >
                      {DAFTAR_KELAS.map((k) => (
                        <option key={k.nomor} value={k.nomor}>
                          Kelas {k.nomor}
                        </option>
                      ))}
                    </select>
                  ) : s.kelas ? (
                    `Kelas ${s.kelas}`
                  ) : (
                    '–'
                  )}
                </td>
                <td className="aksi-siswa">
                  {diubah === s.uid ? (
                    <>
                      <button className="tombol kecil" disabled={menyimpan} onClick={() => void simpan(s)}>
                        {menyimpan ? 'Menyimpan…' : 'Simpan'}
                      </button>
                      <button className="tautan" disabled={menyimpan} onClick={() => setDiubah(null)}>
                        Batal
                      </button>
                    </>
                  ) : (
                    <button className="tombol kecil" disabled={menyimpan} onClick={() => mulaiUbah(s)}>
                      ✏️ Ubah kelas
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {pesan && <p className="berhasil">{pesan}</p>}
      {galat && <p className="galat">{galat}</p>}
    </section>
  )
}

function RaporSiswaGuru({ profil }: { profil: Profil }) {
  const [hasil, setHasil] = useState<HasilKuis[] | null>(null)
  const [tersalin, setTersalin] = useState(false)
  const [galat, setGalat] = useState('')

  useEffect(() => {
    ambilHasil(profil)
      .then(setHasil)
      .catch(() => setGalat('Rapor gagal dimuat.'))
  }, [profil])

  if (galat) return <p className="galat">{galat}</p>
  if (!hasil) return <p>Memuat rapor…</p>

  // Progres siswa: berapa modul di kelasnya yang sudah dikerjakan.
  const modulKelas =
    profil.peran === 'siswa'
      ? Object.entries(MODUL)
          .filter(([k]) => k.startsWith(`${profil.kelas}-`))
          .flatMap(([, d]) => d)
      : []

  return (
    <>
      <h1>{profil.peran === 'guru' ? 'Rekap Nilai Semua Siswa' : 'Rapor Saya'}</h1>

      {profil.peran === 'siswa' && firebaseAktif && (
        <p className="catatan kode-siswa">
          Kode siswa untuk orang tua: <code>{profil.uid}</code>
          <button
            type="button"
            className="tombol kecil"
            onClick={() => void navigator.clipboard?.writeText(profil.uid).then(() => setTersalin(true))}
          >
            {tersalin ? '✔ Tersalin' : '📋 Salin'}
          </button>
        </p>
      )}

      <div className="ringkasan">
        <div className="kartu">
          <strong>{hasil.length}</strong>
          <span>latihan dikerjakan</span>
        </div>
        <div className="kartu">
          <strong>{rataRata(hasil)}</strong>
          <span>rata-rata nilai</span>
        </div>
        {profil.peran === 'siswa' && (
          <>
            <div className="kartu">
              <strong>⭐ {hasil.reduce((t, h) => t + hitungBintang(h.skor, h.total), 0)}</strong>
              <span>bintang terkumpul</span>
            </div>
            <div className="kartu">
              <strong>🔥 {streakSaatIni(profil.streakHari, profil.streakTerakhir)}</strong>
              <span>hari belajar berturut-turut</span>
            </div>
          </>
        )}
        {profil.peran === 'siswa' && modulKelas.length > 0 && (
          <div className="kartu">
            <strong>
              {modulKelas.filter((m) => hasil.some((h) => h.modulId === m.id)).length}/{modulKelas.length}
            </strong>
            <span>modul kelas {profil.kelas} selesai</span>
          </div>
        )}
      </div>

      {profil.peran === 'siswa' && (
        <section className="kartu-polos">
          <h2>🏅 Lencana</h2>
          <div className="kisi-lencana">
            {hitungLencana(hasil, streakSaatIni(profil.streakHari, profil.streakTerakhir)).map((l) => (
              <div key={l.id} className={`lencana ${l.didapat ? 'didapat' : ''}`} title={l.syarat}>
                <span className="ikon-lencana">{l.didapat ? l.ikon : '🔒'}</span>
                <strong>{l.nama}</strong>
                <small>{l.syarat}</small>
              </div>
            ))}
          </div>
        </section>
      )}

      {profil.peran === 'guru' && <DaftarSiswa />}

      {hasil.length === 0 ? (
        <p className="kosong">Belum ada latihan yang dikerjakan.</p>
      ) : (
        <TabelNilai hasil={hasil} denganNama={profil.peran !== 'siswa'} />
      )}
    </>
  )
}

export default function Rapor() {
  const { profil } = useAuth()
  if (!profil) return null
  return profil.peran === 'ortu' ? <RaporOrtu profil={profil} /> : <RaporSiswaGuru profil={profil} />
}
