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

Aplikasi langsung terhubung ke Firebase. Data yang dibuat saat mencoba di komputer ikut masuk ke database yang sama.

## Firebase

Proyek Firebase: `sistem-pembelajaran-sd` (paket Spark, Firestore di `asia-southeast2` Jakarta,
login Email/Password). Konfigurasi web ada di [`.env`](.env); nilainya memang publik.

- **Aturan keamanan** ada di [`firestore.rules`](firestore.rules). Setelah diubah, salin ke
  Firebase Console → Firestore → Rules → Publish (atau `firebase deploy --only firestore:rules`).
- **Akun guru:** daftar seperti biasa sebagai siswa/orang tua, lalu ubah field `peran` menjadi `guru`
  di dokumen `users/{uid}` lewat Console.
- **Mode demo lokal** (tanpa Firebase): buat `.env.local` berisi keempat variabel `VITE_FIREBASE_*` dengan nilai kosong.

## Menambah materi

Semua materi ada di [`src/data/kurikulum.ts`](src/data/kurikulum.ts). Tambahkan modul ke kunci
`"<kelas>-<idMapel>"`, misalnya `"2-mat"`, dengan `id` modul yang unik.

## Struktur data Firestore

| Koleksi | Dokumen | Isi |
|---|---|---|
| `users` | `{uid}` | `nama`, `peran` (`siswa`/`guru`/`ortu`), `kelas`, `anakUids` (kode siswa anak, maks. 10) |
| `hasil` | `{uid}_{modulId}` | `uid`, `nama`, `kelas`, `modulId`, `skor`, `total`, `waktu` |

Jangan menyimpan data pribadi siswa di repositori ini; repo bersifat publik.
