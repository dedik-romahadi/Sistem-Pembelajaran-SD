import { BONUS_LENGKAP, usePermainan } from '../lib/permainan'
import { bunyi } from '../lib/suara'
import { Koin } from './Koin'
import '../permainan.css'

async function hujanKoin() {
  const { default: confetti } = await import('canvas-confetti')
  void confetti({
    particleCount: 60,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#facc15', '#fde047', '#f59e0b'],
    shapes: ['circle'],
    disableForReducedMotion: true,
  })
}

// Tiga misi hari ini beserta tombol ambil hadiah. Misi yang terlewat tidak mengurangi apa pun.
export function MisiHarian() {
  const { siswa, misi, ambilHadiah } = usePermainan()
  if (!siswa) return null
  const diambil = misi.filter((m) => m.status === 'diambil').length
  const lengkap = diambil === misi.length
  return (
    <section className="misi-harian">
      <h2>🎯 Misi Hari Ini</h2>
      <ul>
        {misi.map((m) => (
          <li key={m.id} className={m.status}>
            <span className="ikon-misi" aria-hidden="true">
              {m.ikon}
            </span>
            <div className="isi-misi">
              <strong>{m.teks}</strong>
              <span className="bilah-misi" aria-hidden="true">
                <span style={{ width: `${(m.capai / m.target) * 100}%` }} />
              </span>
              <small>
                {m.capai}/{m.target}
              </small>
            </div>
            {m.status === 'siap' ? (
              <button
                type="button"
                className="tombol tombol-hadiah"
                aria-label={`Ambil ${m.hadiah} koin: ${m.teks}`}
                onClick={() => {
                  ambilHadiah(m.id)
                  bunyi('sempurna')
                  void hujanKoin()
                }}
              >
                Ambil {m.hadiah} <Koin />
              </button>
            ) : m.status === 'diambil' ? (
              <span className="sudah-diambil" role="img" aria-label="Hadiah sudah diambil">
                ✔
              </span>
            ) : (
              <span className="nilai-hadiah">
                {m.hadiah} <Koin />
              </span>
            )}
          </li>
        ))}
      </ul>
      <p>
        {lengkap ? (
          'Hebat, semua misi hari ini selesai! Besok ada misi baru.'
        ) : (
          <>
            Ambil ketiga hadiahnya hari ini untuk bonus {BONUS_LENGKAP} <Koin ukuran={17} />
          </>
        )}
      </p>
    </section>
  )
}
