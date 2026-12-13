// Ubah kode galat Firebase menjadi pesan yang mudah dipahami.
export function pesanGalat(err: unknown): string {
  const kode = (err as { code?: string })?.code ?? ''
  const daftar: Record<string, string> = {
    'auth/email-already-in-use': 'Email ini sudah terdaftar. Silakan masuk.',
    'auth/invalid-email': 'Format email tidak valid.',
    'auth/weak-password': 'Kata sandi minimal 6 karakter.',
    'auth/invalid-credential': 'Email atau kata sandi salah.',
    'auth/wrong-password': 'Email atau kata sandi salah.',
    'auth/user-not-found': 'Email atau kata sandi salah.',
    'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.',
    'auth/network-request-failed': 'Koneksi internet bermasalah. Periksa jaringan lalu coba lagi.',
    'permission-denied': 'Akses ditolak. Coba keluar lalu masuk lagi.',
    unavailable: 'Server sedang tidak bisa dihubungi. Coba lagi sebentar lagi.',
  }
  if (daftar[kode]) return daftar[kode]
  return err instanceof Error ? err.message : 'Terjadi kesalahan.'
}
