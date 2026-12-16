// Efek bunyi dibuat langsung dengan Web Audio (tanpa file suara),
// dan teks dibacakan dengan Web Speech API bawaan peramban (gratis, tanpa server).

const KUNCI_SUARA = 'sd-suara'

export function suaraAktif() {
  return localStorage.getItem(KUNCI_SUARA) !== 'mati'
}

export function aturSuara(aktif: boolean) {
  localStorage.setItem(KUNCI_SUARA, aktif ? 'hidup' : 'mati')
}

let ctx: AudioContext | null = null

function nada(frekuensi: number, mulai: number, durasi: number, tipe: OscillatorType = 'sine', volume = 0.12) {
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const t = ctx.currentTime + mulai
  osc.type = tipe
  osc.frequency.setValueAtTime(frekuensi, t)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + durasi)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + durasi + 0.05)
}

export type JenisBunyi = 'benar' | 'salah' | 'selesai' | 'sempurna' | 'klik' | 'owi'

function siapBunyi() {
  if (!suaraAktif()) return false
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return true
  } catch {
    return false
  }
}

// Jawaban benar beruntun: nadanya naik sedikit demi sedikit (berhenti naik di kombo 8).
export function bunyiKombo(kombo: number) {
  if (!siapBunyi()) return
  const naik = 2 ** (Math.min(kombo, 8) / 12)
  ;[784, 988, 1175].forEach((f, i) => nada(f * naik, i * 0.08, 0.2, 'triangle'))
}

export function bunyi(jenis: JenisBunyi) {
  if (!siapBunyi()) return
  switch (jenis) {
    case 'klik':
      nada(660, 0, 0.06, 'triangle', 0.05)
      break
    case 'benar':
      nada(784, 0, 0.12, 'triangle')
      nada(1047, 0.1, 0.22, 'triangle')
      break
    case 'salah':
      nada(330, 0, 0.16, 'sine', 0.09)
      nada(262, 0.14, 0.26, 'sine', 0.09)
      break
    case 'selesai':
      ;[523, 659, 784].forEach((f, i) => nada(f, i * 0.11, 0.22, 'triangle'))
      break
    case 'owi':
      // "Hu-huu" burung hantu yang lembut.
      nada(587, 0, 0.16, 'sine', 0.08)
      nada(494, 0.2, 0.32, 'sine', 0.08)
      break
    case 'sempurna':
      ;[523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, i * 0.09, 0.28, 'triangle'))
      break
  }
}

export const ttsDidukung = typeof window !== 'undefined' && 'speechSynthesis' in window

function suaraIndonesia() {
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('id'))
}

export function bacakan(teks: string, selesai?: () => void) {
  if (!ttsDidukung) return
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(teks)
  u.lang = 'id-ID'
  u.rate = 0.9
  u.pitch = 1.05
  const suara = suaraIndonesia()
  if (suara) u.voice = suara
  u.onend = () => selesai?.()
  u.onerror = () => selesai?.()
  synth.speak(u)
}

export function hentikanBacaan() {
  if (ttsDidukung) window.speechSynthesis.cancel()
}
