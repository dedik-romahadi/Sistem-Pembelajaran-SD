import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

// Pita kecil saat perangkat tidak tersambung internet.
export function PitaOffline() {
  const [online, setOnline] = useState(() => navigator.onLine)
  useEffect(() => {
    const nyala = () => setOnline(true)
    const mati = () => setOnline(false)
    window.addEventListener('online', nyala)
    window.addEventListener('offline', mati)
    return () => {
      window.removeEventListener('online', nyala)
      window.removeEventListener('offline', mati)
    }
  }, [])
  if (online) return null
  return (
    <div className="pita-offline" role="status">
      📴 Sedang offline. Materi dan latihan tetap bisa dipakai; nilai dikirim saat internet tersambung.
    </div>
  )
}

type PromptPasang = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

// Tombol "Pasang" muncul bila peramban mendukung pemasangan (Chrome/Edge di Android & laptop).
export function TombolPasang() {
  const [prompt, setPrompt] = useState<PromptPasang | null>(null)
  useEffect(() => {
    const tangkap = (e: Event) => {
      e.preventDefault()
      setPrompt(e as PromptPasang)
    }
    const terpasang = () => setPrompt(null)
    window.addEventListener('beforeinstallprompt', tangkap)
    window.addEventListener('appinstalled', terpasang)
    return () => {
      window.removeEventListener('beforeinstallprompt', tangkap)
      window.removeEventListener('appinstalled', terpasang)
    }
  }, [])
  if (!prompt) return null
  return (
    <button
      type="button"
      className="tombol kecil"
      title="Pasang Ayo Belajar! di perangkat ini"
      onClick={async () => {
        await prompt.prompt()
        await prompt.userChoice
        setPrompt(null)
      }}
    >
      📲 Pasang
    </button>
  )
}

// Mendaftarkan service worker. Versi baru tidak dimuat paksa (agar latihan yang sedang
// dikerjakan tidak hilang); anak/guru memilih sendiri kapan memuat ulang.
export function PembaruAplikasi() {
  const {
    offlineReady: [siapOffline, setSiapOffline],
    needRefresh: [perluMuatUlang, setPerluMuatUlang],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      // Periksa versi baru setiap jam selama aplikasi terbuka.
      if (reg) setInterval(() => void reg.update(), 60 * 60 * 1000)
    },
  })

  useEffect(() => {
    if (!siapOffline) return
    const t = setTimeout(() => setSiapOffline(false), 6000)
    return () => clearTimeout(t)
  }, [siapOffline, setSiapOffline])

  if (perluMuatUlang) {
    return (
      <div className="kabar-aplikasi" role="status">
        <span>✨ Ada versi baru Ayo Belajar!</span>
        <button type="button" className="tombol kecil" onClick={() => void updateServiceWorker(true)}>
          Muat Ulang
        </button>
        <button type="button" className="tautan" onClick={() => setPerluMuatUlang(false)}>
          Nanti
        </button>
      </div>
    )
  }
  if (siapOffline) {
    return (
      <div className="kabar-aplikasi" role="status">
        <span>✅ Ayo Belajar! siap dipakai tanpa internet.</span>
      </div>
    )
  }
  return null
}
