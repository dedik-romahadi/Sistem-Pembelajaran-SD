# Sistem Pembelajaran SD

Aplikasi web pembelajaran untuk Sekolah Dasar (kelas 1–6, fase A–C Kurikulum Merdeka).
Dibangun dengan Vite + React + TypeScript, data akun dan nilai di Firebase, disajikan lewat GitHub Pages.

## Fitur

- **Materi per kelas & mata pelajaran**: Matematika, Bahasa Indonesia, IPAS, Pendidikan Pancasila, Bahasa Inggris.
- **Latihan interaktif satu soal per layar**: bilah kemajuan, umpan balik langsung (benar/salah, pembahasan),
  efek bunyi, dan konfeti saat nilai sempurna.
- **Delapan jenis soal**: pilihan ganda, pilih gambar, benar atau salah, isian singkat, susun kata,
  urutkan kalimat/langkah, pasangkan, dan temukan kesalahan; setiap soal punya ilustrasi beranimasi.
- **Bank soal Bahasa Indonesia Kelas 3**: 1.000 soal dalam 5 modul, 200 soal per modul (adab di tempat
  umum, kalimat dan ejaan, tokoh cerita dan pendapat, berbakti dan fabel, peristiwa dan pantun). Soal,
  cerita, puisi, dan pantun ditulis sendiri mengikuti cakupan materi kelas 3, bukan disalin dari buku.
  20 soal pertama ada di `src/data/bind-kelas3.ts`, 180 soal tambahan per modul di `src/data/bank/`.
  Periksa format, sebaran jenis, dan soal kembar dengan `node scripts/cek-soal.ts [nama-bab]`.
- **Bahasa Arab Kelas 2**: 13 modul tematik (perkenalan, anggota badan, pakaian, keluarga, pekerjaan,
  kamar tidur, ruang keluarga, dapur, kamar mandi, kelas, kantor, kantin, halaman sekolah), masing-masing
  berisi materi dan 200 soal (2.600 soal). Cakupan dan ejaan Arabnya mengikuti buku pegangan sekolah,
  tetapi semua materi dan soal ditulis sendiri; buku tidak disalin dan tidak disimpan di repo. Satu file
  per modul di `src/data/kelas2/arab/<bab>.ts`, dimuat oleh `kurikulum.ts`. Periksa dengan
  `node scripts/cek-modul.ts <file>`.
- **Matematika, PAI, dan Bahasa Arab Kelas 3**: 18 modul, masing-masing berisi materi dan 200 soal
  (3.600 soal). Matematika ada 4 modul (bilangan cacah sampai 10.000, penjumlahan dan pengurangan,
  perkalian dan pembagian, pengukuran), PAI ada 6 modul (ibadah, hati, amalan hati, ibadah perkataan,
  taharah, salat), dan Bahasa Arab ada 8 modul (ke masjid, di masjid 1 dan 2, tempat wudu, pasar 1 dan 2,
  restoran, klinik). Cakupannya mengikuti buku pegangan sekolah, tetapi semua materi dan soal ditulis
  sendiri; buku tidak disalin dan tidak disimpan di repo. Satu file per modul di
  `src/data/kelas3/<mapel>/<bab>.ts` (ekspor `MODUL_INI`), dimuat otomatis oleh `kurikulum.ts`; urutan
  bab diatur di `URUTAN_KELAS3`. Periksa dengan `node scripts/cek-modul.ts <file>`.
- **Teks Arab**: potongan huruf Arab di dalam kalimat Indonesia ditampilkan dengan komponen `Teks`
  (`<bdi dir="rtl">`), sehingga tanda baca dan angka di sekitarnya tidak terbalik arah.
- **Latihan selalu berganti soal**: modul yang punya lebih dari 20 soal menampilkan 20 soal acak setiap
  latihan. Soal dari latihan sebelumnya tidak dipakai lagi dan soal yang paling jarang muncul didahulukan,
  sehingga 10 latihan berturut-turut menampilkan seluruh 200 soal. Paket terakhir disimpan di perangkat
  dan, untuk siswa, di akun (`soalTerakhir`), jadi tetap berganti walau pindah perangkat.
- **Ulangi soal yang salah**: soal yang dijawab salah dicatat dan bisa diulang dari hasil latihan, halaman
  modul, atau halaman mata pelajaran. Dengan akun, daftarnya tersimpan di akun sehingga ikut di semua
  perangkat (mode demo: hanya di perangkat itu). Soal yang sudah benar keluar dari daftar;
  latihan ulang tidak mengubah nilai rapor.
- **Bacakan teks**: materi dan soal bisa dibacakan dalam bahasa Indonesia (Web Speech API bawaan peramban).
- **Tampilan permainan** di semua kelas dan mapel: tiap mapel punya dunianya sendiri (peta petualangan), latihan
  berupa misi per babak dengan kombo dan peti harta. Modul baru otomatis masuk ke peta; dunia diatur di `src/lib/dunia.ts`.
- **Gamifikasi**: 1–3 bintang per modul (nilai terbaik disimpan), streak hari belajar, dan **Lemari Trofi**
  (`#/trofi`): ±40 trofi dalam 9 rak (latihan, bintang, nilai sempurna, semangat harian, jagoan per
  pelajaran, misi & kombo, gaya Owi, koin, momen istimewa), 4 bentuk dan 4 tingkat (perunggu, perak, emas,
  berlian). Trofi tercatat otomatis di `users/{uid}.permainan.trofi`, memberi koin (10/20/40/80), dan
  dirayakan dengan layar "Trofi baru!". Target yang belum mungkin dicapai di kelas itu disembunyikan.
- **Koin, Kamar Owi, dan misi harian** (khusus siswa): 1 koin per jawaban benar di misi atau per soal salah yang
  diperbaiki, 10 koin per bintang, dan hadiah tiga misi harian. Koin dipakai membeli kostum Owi di `#/owi`.
  Orang tua melihat koin, kostum, dan trofi anaknya di Rapor.
  Harga, hadiah, dan daftar misi ada di `src/lib/permainan.ts`; gambar kostum di `src/components/Kostum.tsx`.
- **Maskot Owi** (SVG buatan sendiri), tema ceria dengan animasi; menghormati pengaturan *kurangi gerakan*.
- **Akun tiga peran**: siswa, guru, orang tua (orang tua bisa menghubungkan beberapa anak).
- **Wajib masuk sebelum belajar**: tamu hanya melihat beranda; halaman kelas, materi, latihan, dan rapor
  mengarahkan ke halaman Masuk, lalu kembali ke halaman tujuan setelah berhasil masuk.
- **Rapor & progres**: siswa melihat nilai, bintang, dan trofinya; orang tua melihat nilai anaknya
  di Rapor, dan saat membuka halaman kelas/mapel/modul ikut melihat tanda ✔ dan bintang anak yang dipilih;
  guru melihat rekap semua siswa.

- **Bisa dipasang & dipakai offline (PWA)**: tombol 📲 Pasang (Chrome/Edge), atau *Add to Home Screen* di iPhone.
  Semua halaman, materi, dan latihan tersimpan di perangkat sejak kunjungan pertama; nilai yang dikerjakan saat
  offline disimpan di cache Firestore dan dikirim otomatis saat tersambung. Versi baru tidak dimuat paksa:
  muncul ajakan *Muat Ulang*.
- **Ringan**: pustaka Firebase dimuat terpisah di latar belakang, halaman selain beranda dimuat saat dibuka.

Aset pihak ketiga: font Nunito (SIL OFL 1.1, lewat `@fontsource-variable/nunito`), `canvas-confetti` (ISC), `vite-plugin-pwa` (MIT). Ikon aplikasi dan maskot Owi dibuat sendiri.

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
- **Ubah kelas siswa:** hanya akun guru, lewat Rapor → *Daftar Siswa* → **Ubah kelas**. Aturan Firestore
  mengizinkan guru mengubah field `kelas` (1–6) saja pada akun siswa; siswa dan orang tua tidak bisa
  mengubah kelas, termasuk kelasnya sendiri.
- **Mode demo lokal** (tanpa Firebase): buat `.env.local` berisi keempat variabel `VITE_FIREBASE_*` dengan nilai kosong.
- **Uji dengan Firebase Emulator** (tanpa menyentuh data asli; butuh Java dan `firebase-tools`):
  buat `.env.local` berisi `VITE_FIREBASE_API_KEY=demo-key`, `VITE_FIREBASE_AUTH_DOMAIN=demo-sd.firebaseapp.com`,
  `VITE_FIREBASE_PROJECT_ID=demo-sd`, `VITE_FIREBASE_APP_ID=demo-app`, `VITE_FIREBASE_EMULATOR=1`, lalu jalankan
  `npx firebase emulators:start --only auth,firestore --project demo-sd` dan `npm run dev`.
  Emulator memakai `firestore.rules`, jadi aturan keamanan ikut teruji. Di Windows dengan Java 21+, bila emulator
  Firestore gagal dengan *Unable to establish loopback connection*, set
  `JAVA_TOOL_OPTIONS=-Djdk.net.unixdomain.tmpdir=C:\Users\Public\jtmp` (folder pendek tanpa spasi, buat dulu).

## Menambah materi

Semua materi ada di [`src/data/kurikulum.ts`](src/data/kurikulum.ts). Tambahkan modul ke kunci
`"<kelas>-<idMapel>"`, misalnya `"2-mat"`, dengan `id` modul yang unik.

## Struktur data Firestore

| Koleksi | Dokumen | Isi |
|---|---|---|
| `users` | `{uid}` | `nama`, `peran` (`siswa`/`guru`/`ortu`), `kelas`, `anakUids` (kode siswa anak, maks. 10), `streakHari`, `streakTerakhir`, `soalSalah` (id soal yang terakhir dijawab salah), `soalTerakhir` (per modul: id soal paket latihan terakhir), `permainan` (`koin`, `kostum`, `pakai`, `harian`, `trofi`; saldo dihitung: koin + 10 × bintang − harga kostum) |
| `hasil` | `{uid}_{modulId}` | nilai **terbaik** per modul: `uid`, `nama`, `kelas`, `modulId`, `skor`, `total`, `waktu` |

Jangan menyimpan data pribadi siswa di repositori ini; repo bersifat publik.
