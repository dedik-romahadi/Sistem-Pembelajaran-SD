// Modul ringan: hanya memeriksa konfigurasi. Pustaka Firebase (±600 kB) ada di ./fb.ts dan
// dimuat terpisah lewat muatFirebase(), sehingga halaman pertama tampil tanpa menunggunya.
// Bila konfigurasi kosong, aplikasi berjalan dalam MODE DEMO: data disimpan di localStorage peramban.
export const firebaseAktif = Boolean(import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_PROJECT_ID)

let janji: Promise<typeof import('./fb')> | null = null

export function muatFirebase() {
  if (!firebaseAktif) return Promise.reject(new Error('Firebase belum dikonfigurasi.'))
  janji ??= import('./fb')
  return janji
}

// Mulai memuat sedini mungkin di latar belakang (tidak menghalangi tampilan pertama).
if (firebaseAktif) void muatFirebase()

// Saat offline, janji tulis Firestore baru selesai ketika server menerima datanya, padahal datanya
// sudah aman di antrean cache perangkat. Tunggu sebentar saja: true = sudah diterima server,
// false = masih antre dan akan terkirim otomatis begitu tersambung.
export async function tulisLatar(tulis: Promise<unknown>, batasMs = 4000): Promise<boolean> {
  const antre = new Promise<false>((ok) => setTimeout(() => ok(false), navigator.onLine ? batasMs : 0))
  return Promise.race([tulis.then(() => true as const), antre])
}
