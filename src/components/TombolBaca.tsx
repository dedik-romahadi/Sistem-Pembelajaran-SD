import { useEffect, useState } from 'react'
import { bacakan, hentikanBacaan, ttsDidukung } from '../lib/suara'

// Tombol 🔊 untuk membacakan teks dalam bahasa Indonesia; klik lagi untuk berhenti.
export function TombolBaca({ teks, label = 'Bacakan' }: { teks: string; label?: string }) {
  const [membaca, setMembaca] = useState(false)

  useEffect(() => () => hentikanBacaan(), [])

  if (!ttsDidukung) return null

  function klik() {
    if (membaca) {
      hentikanBacaan()
      setMembaca(false)
      return
    }
    setMembaca(true)
    bacakan(teks, () => setMembaca(false))
  }

  return (
    <button
      type="button"
      className={`tombol-baca ${membaca ? 'membaca' : ''}`}
      onClick={klik}
      aria-pressed={membaca}
      title={membaca ? 'Berhenti membaca' : label}
    >
      <span aria-hidden="true">{membaca ? '⏹' : '🔊'}</span>
      <span>{membaca ? 'Berhenti' : label}</span>
    </button>
  )
}
