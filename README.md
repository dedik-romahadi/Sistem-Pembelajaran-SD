# Sistem Pembelajaran SD

Aplikasi web pembelajaran untuk Sekolah Dasar (kelas 1–6, fase A–C Kurikulum Merdeka).
Dibangun dengan Vite + React + TypeScript, data akun dan nilai di Firebase, disajikan lewat GitHub Pages.

## Fitur

- **Materi per kelas & mata pelajaran**: Matematika, Bahasa Indonesia, IPAS, Pendidikan Pancasila, Bahasa Inggris.
- **Latihan interaktif**: soal pilihan ganda dengan koreksi otomatis dan pembahasan.
- **Akun tiga peran**: siswa, guru, orang tua.
- **Rapor & progres**: siswa melihat nilainya, orang tua melihat nilai anaknya, guru melihat rekap semua siswa.

## Menjalankan di komputer

```bash
npm install
npm run dev
```

Tanpa konfigurasi Firebase, aplikasi berjalan dalam **mode demo**: masuk cukup dengan nama dan peran,
data tersimpan di `localStorage` peramban.

## Menghubungkan Firebase

1. Buat proyek di Firebase Console, aktifkan **Authentication → Email/Password** dan **Firestore**.
2. Salin `.env.example` menjadi `.env.local`, isi nilainya dari *Project settings → Your apps (Web)*.
3. Terapkan aturan keamanan: `firebase deploy --only firestore:rules` (berkas `firestore.rules`).
4. Akun guru: daftarkan seperti biasa, lalu ubah field `peran` menjadi `guru` di dokumen `users/{uid}` lewat Console.
5. Untuk build GitHub Pages, isi nilai yang sama sebagai *Actions secrets* di repo.

## Menambah materi

Semua materi ada di [`src/data/kurikulum.ts`](src/data/kurikulum.ts). Tambahkan modul ke kunci
`"<kelas>-<idMapel>"`, misalnya `"2-mat"`, dengan `id` modul yang unik.

## Struktur data Firestore

| Koleksi | Dokumen | Isi |
|---|---|---|
| `users` | `{uid}` | `nama`, `peran` (`siswa`/`guru`/`ortu`), `kelas`, `anakUid` |
| `hasil` | `{uid}_{modulId}` | `uid`, `nama`, `kelas`, `modulId`, `skor`, `total`, `waktu` |

Jangan menyimpan data pribadi siswa di repositori ini; repo bersifat publik.
