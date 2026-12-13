# Sistem Pembelajaran SD

Aplikasi web pembelajaran untuk Sekolah Dasar (kelas 1–6, fase A–C Kurikulum Merdeka).
Dibangun dengan Vite + React + TypeScript, data akun dan nilai di Firebase, disajikan lewat GitHub Pages.

## Fitur

- **Materi per kelas & mata pelajaran**: Matematika, Bahasa Indonesia, IPAS, Pendidikan Pancasila, Bahasa Inggris.
- **Latihan interaktif satu soal per layar**: bilah kemajuan, umpan balik langsung (benar/salah, pembahasan),
  efek bunyi, dan konfeti saat nilai sempurna.
- **Bacakan teks**: materi dan soal bisa dibacakan dalam bahasa Indonesia (Web Speech API bawaan peramban).
- **Gamifikasi**: 1–3 bintang per modul (nilai terbaik disimpan), lencana, dan streak hari belajar.
- **Maskot Owi** (SVG buatan sendiri), tema ceria dengan animasi; menghormati pengaturan *kurangi gerakan*.
- **Akun tiga peran**: siswa, guru, orang tua (orang tua bisa menghubungkan beberapa anak).
- **Rapor & progres**: siswa melihat nilai, bintang, dan lencananya; orang tua melihat nilai anaknya;
  guru melihat rekap semua siswa.

Aset pihak ketiga: font Nunito (SIL OFL 1.1, lewat `@fontsource-variable/nunito`), `canvas-confetti` (ISC).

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
| `users` | `{uid}` | `nama`, `peran` (`siswa`/`guru`/`ortu`), `kelas`, `anakUids` (kode siswa anak, maks. 10), `streakHari`, `streakTerakhir` |
| `hasil` | `{uid}_{modulId}` | nilai **terbaik** per modul: `uid`, `nama`, `kelas`, `modulId`, `skor`, `total`, `waktu` |

Jangan menyimpan data pribadi siswa di repositori ini; repo bersifat publik.
