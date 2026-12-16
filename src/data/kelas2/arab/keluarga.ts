import type { Modul } from '../../kurikulum'

// Bahasa Arab kelas 2: Keluarga. Cakupan mengikuti buku pegangan sekolah; semua materi dan soal ditulis sendiri.
export const MODUL_INI: Modul = {
  id: 'k2-arab-keluarga',
  judul: 'Keluarga (اَلْأُسْرَةُ)',
  gambar: '👨‍👩‍👧',
  ringkasan: 'Anggota keluarga, kata ganti kepemilikan -ِي (ku) dan -َكَ/-ِكِ (mu), serta percakapan memperkenalkan anggota keluarga.',
  materi: [
    "Keluarga dalam bahasa Arab disebut أُسْرَةٌ. Di dalam keluarga ada ayah, ibu, dan anak-anak. Ayah disebut أَبٌ dan ibu disebut أُمٌّ. Anak laki-laki disebut اِبْنٌ dan anak perempuan disebut بِنْتٌ.",
    "Ada juga saudara. Saudara laki-laki disebut أَخٌ dan saudari (saudara perempuan) disebut أُخْتٌ. Orang tua dari ayah atau ibu kita adalah جَدٌّ (kakek) dan جَدَّةٌ (nenek). Anak dari anak kita adalah حَفِيْدٌ (cucu laki-laki) dan حَفِيْدَةٌ (cucu perempuan).",
    "Saudara orang tua punya nama sendiri. Saudara ayah: عَمٌّ (paman dari ayah) dan عَمَّةٌ (bibi dari ayah). Saudara ibu: خَالٌ (paman dari ibu) dan خَالَةٌ (bibi dari ibu). Ingat, pihak ayah dan pihak ibu punya kata yang berbeda.",
    "Untuk mengatakan \"-ku\", tambahkan huruf ي di akhir kata. Contoh: أُسْرَةٌ menjadi أُسْرَتِي (keluargaku), أَبٌ menjadi أَبِي (ayahku), أُمٌّ menjadi أُمِّي (ibuku), جَدٌّ menjadi جَدِّي (kakekku), dan جَدَّةٌ menjadi جَدَّتِي (nenekku). Begitu juga أُخْتِي (saudariku) dan أَخِي (saudaraku).",
    "Untuk mengatakan \"-mu\", tambahkan ــكَ saat berbicara kepada anak laki-laki, dan ــكِ saat berbicara kepada anak perempuan. Contoh: أُسْرَتُكَ / أُسْرَتُكِ (keluargamu), أُمُّكَ / أُمُّكِ (ibumu), جَدُّكَ / جَدُّكِ (kakekmu), جَدَّتُكَ / جَدَّتُكِ (nenekmu), dan أُخْتُكَ / أُخْتُكِ (saudarimu).",
    "Saat memperkenalkan keluarga, kita memakai هُوَ (dia laki-laki) dan هِيَ (dia perempuan). Contoh: هُوَ أَخِي (Dia saudaraku) dan هِيَ أُخْتِي (Dia saudariku). Untuk bertanya, ucapkan مَنْ هُوَ؟ atau مَنْ هِيَ؟ (Siapa dia?).",
    "Dalam percakapan, kita mulai dengan salam: اَلسَّلَامُ عَلَيْكُمْ, dijawab وَعَلَيْكُمُ السَّلَامُ. Lalu sambut teman dengan أَهْلًا، يَا ... ! (Selamat datang, wahai ...!). Kepada teman laki-laki kita berkata أَهْلًا بِكَ، يَا ... ! dan kepada teman perempuan أَهْلًا بِكِ، يَا ... ! Setelah memperkenalkan keluarga, tanyakan nama dengan مَا اسْمُهُ؟ (untuk laki-laki) atau مَا اسْمُهَا؟ (untuk perempuan), dan jawab dengan اِسْمُهُ ... atau اِسْمُهَا ... Ungkapan مَا شَاءَ اللّٰهُ berarti \"Masya Allah\" dan خَيْرًا berarti \"baiklah\"."
  ],
  kuis: [
    {
      "gambar": "❓",
      "pertanyaan": "Kata أَبٌ artinya ...",
      "pilihan": [
        "ayah",
        "ibu",
        "saudara laki-laki",
        "cucu perempuan"
      ],
      "jawaban": 0
    },
    {
      "gambar": "🔤",
      "pertanyaan": "Kata أُمٌّ artinya ...",
      "pilihan": [
        "anak laki-laki",
        "ibu",
        "saudari",
        "paman dari ayah"
      ],
      "jawaban": 1,
      "pembahasan": "أُمٌّ artinya ibu."
    },
    {
      "gambar": "📖",
      "pertanyaan": "Kata اِبْنٌ artinya ...",
      "pilihan": [
        "anak perempuan",
        "kakek",
        "anak laki-laki",
        "bibi dari ayah"
      ],
      "jawaban": 2
    },
    {
      "gambar": "📝",
      "pertanyaan": "Kata بِنْتٌ artinya ...",
      "pilihan": [
        "saudara laki-laki",
        "nenek",
        "paman dari ibu",
        "anak perempuan"
      ],
      "jawaban": 3,
      "pembahasan": "بِنْتٌ artinya anak perempuan."
    },
    {
      "gambar": "💬",
      "pertanyaan": "Kata أَخٌ artinya ...",
      "pilihan": [
        "saudara laki-laki",
        "saudari",
        "cucu laki-laki",
        "bibi dari ibu"
      ],
      "jawaban": 0
    },
    {
      "gambar": "🗣️",
      "pertanyaan": "Kata أُخْتٌ artinya ...",
      "pilihan": [
        "kakek",
        "saudari",
        "cucu perempuan",
        "ayah"
      ],
      "jawaban": 1,
      "pembahasan": "أُخْتٌ artinya saudari."
    },
    {
      "gambar": "🧠",
      "pertanyaan": "Kata جَدٌّ artinya ...",
      "pilihan": [
        "nenek",
        "paman dari ayah",
        "kakek",
        "ibu"
      ],
      "jawaban": 2
    },
    {
      "gambar": "✏️",
      "pertanyaan": "Kata جَدَّةٌ artinya ...",
      "pilihan": [
        "cucu laki-laki",
        "bibi dari ayah",
        "anak laki-laki",
        "nenek"
      ],
      "jawaban": 3,
      "pembahasan": "جَدَّةٌ artinya nenek."
    },
    {
      "gambar": "🔎",
      "pertanyaan": "Kata حَفِيْدٌ artinya ...",
      "pilihan": [
        "cucu laki-laki",
        "cucu perempuan",
        "paman dari ibu",
        "anak perempuan"
      ],
      "jawaban": 0
    },
    {
      "gambar": "🎯",
      "pertanyaan": "Kata حَفِيْدَةٌ artinya ...",
      "pilihan": [
        "paman dari ayah",
        "cucu perempuan",
        "bibi dari ibu",
        "saudara laki-laki"
      ],
      "jawaban": 1,
      "pembahasan": "حَفِيْدَةٌ artinya cucu perempuan."
    },
    {
      "gambar": "🧩",
      "pertanyaan": "Kata عَمٌّ artinya ...",
      "pilihan": [
        "bibi dari ayah",
        "ayah",
        "paman dari ayah",
        "saudari"
      ],
      "jawaban": 2
    },
    {
      "gambar": "⭐",
      "pertanyaan": "Kata عَمَّةٌ artinya ...",
      "pilihan": [
        "paman dari ibu",
        "ibu",
        "kakek",
        "bibi dari ayah"
      ],
      "jawaban": 3,
      "pembahasan": "عَمَّةٌ artinya bibi dari ayah."
    },
    {
      "gambar": "📚",
      "pertanyaan": "Kata خَالٌ artinya ...",
      "pilihan": [
        "paman dari ibu",
        "bibi dari ibu",
        "anak laki-laki",
        "nenek"
      ],
      "jawaban": 0
    },
    {
      "gambar": "🤔",
      "pertanyaan": "Kata خَالَةٌ artinya ...",
      "pilihan": [
        "ayah",
        "bibi dari ibu",
        "anak perempuan",
        "cucu laki-laki"
      ],
      "jawaban": 1,
      "pembahasan": "خَالَةٌ artinya bibi dari ibu."
    },
    {
      "gambar": "👂",
      "pertanyaan": "Bahasa Arab untuk \"ayah\" adalah ...",
      "pilihan": [
        "بِنْتٌ",
        "جَدٌّ",
        "أَبٌ",
        "عَمَّةٌ"
      ],
      "jawaban": 2,
      "pembahasan": "\"ayah\" dalam bahasa Arab adalah أَبٌ."
    },
    {
      "gambar": "❓",
      "pertanyaan": "Bahasa Arab untuk \"ibu\" adalah ...",
      "pilihan": [
        "أَخٌ",
        "جَدَّةٌ",
        "خَالٌ",
        "أُمٌّ"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🔤",
      "pertanyaan": "Bahasa Arab untuk \"anak laki-laki\" adalah ...",
      "pilihan": [
        "اِبْنٌ",
        "أُخْتٌ",
        "حَفِيْدٌ",
        "خَالَةٌ"
      ],
      "jawaban": 0,
      "pembahasan": "\"anak laki-laki\" dalam bahasa Arab adalah اِبْنٌ."
    },
    {
      "gambar": "📖",
      "pertanyaan": "Bahasa Arab untuk \"anak perempuan\" adalah ...",
      "pilihan": [
        "جَدٌّ",
        "بِنْتٌ",
        "حَفِيْدَةٌ",
        "أَبٌ"
      ],
      "jawaban": 1
    },
    {
      "gambar": "📝",
      "pertanyaan": "Bahasa Arab untuk \"saudara laki-laki\" adalah ...",
      "pilihan": [
        "جَدَّةٌ",
        "عَمٌّ",
        "أَخٌ",
        "أُمٌّ"
      ],
      "jawaban": 2,
      "pembahasan": "\"saudara laki-laki\" dalam bahasa Arab adalah أَخٌ."
    },
    {
      "gambar": "💬",
      "pertanyaan": "Bahasa Arab untuk \"saudari\" adalah ...",
      "pilihan": [
        "حَفِيْدٌ",
        "عَمَّةٌ",
        "اِبْنٌ",
        "أُخْتٌ"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🗣️",
      "pertanyaan": "Bahasa Arab untuk \"kakek\" adalah ...",
      "pilihan": [
        "جَدٌّ",
        "حَفِيْدَةٌ",
        "خَالٌ",
        "بِنْتٌ"
      ],
      "jawaban": 0,
      "pembahasan": "\"kakek\" dalam bahasa Arab adalah جَدٌّ."
    },
    {
      "gambar": "🧠",
      "pertanyaan": "Bahasa Arab untuk \"nenek\" adalah ...",
      "pilihan": [
        "عَمٌّ",
        "جَدَّةٌ",
        "خَالَةٌ",
        "أَخٌ"
      ],
      "jawaban": 1
    },
    {
      "gambar": "✏️",
      "pertanyaan": "Bahasa Arab untuk \"cucu laki-laki\" adalah ...",
      "pilihan": [
        "عَمَّةٌ",
        "أَبٌ",
        "حَفِيْدٌ",
        "أُخْتٌ"
      ],
      "jawaban": 2,
      "pembahasan": "\"cucu laki-laki\" dalam bahasa Arab adalah حَفِيْدٌ."
    },
    {
      "gambar": "🔎",
      "pertanyaan": "Bahasa Arab untuk \"cucu perempuan\" adalah ...",
      "pilihan": [
        "خَالٌ",
        "أُمٌّ",
        "جَدٌّ",
        "حَفِيْدَةٌ"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🎯",
      "pertanyaan": "Bahasa Arab untuk \"paman dari ayah\" adalah ...",
      "pilihan": [
        "عَمٌّ",
        "خَالَةٌ",
        "اِبْنٌ",
        "جَدَّةٌ"
      ],
      "jawaban": 0,
      "pembahasan": "\"paman dari ayah\" dalam bahasa Arab adalah عَمٌّ."
    },
    {
      "gambar": "🧩",
      "pertanyaan": "Bahasa Arab untuk \"bibi dari ayah\" adalah ...",
      "pilihan": [
        "أَبٌ",
        "عَمَّةٌ",
        "بِنْتٌ",
        "حَفِيْدٌ"
      ],
      "jawaban": 1
    },
    {
      "gambar": "⭐",
      "pertanyaan": "Bahasa Arab untuk \"paman dari ibu\" adalah ...",
      "pilihan": [
        "أُمٌّ",
        "أَخٌ",
        "خَالٌ",
        "حَفِيْدَةٌ"
      ],
      "jawaban": 2,
      "pembahasan": "\"paman dari ibu\" dalam bahasa Arab adalah خَالٌ."
    },
    {
      "gambar": "📚",
      "pertanyaan": "Bahasa Arab untuk \"bibi dari ibu\" adalah ...",
      "pilihan": [
        "اِبْنٌ",
        "أُخْتٌ",
        "عَمٌّ",
        "خَالَةٌ"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🤔",
      "pertanyaan": "Kata أَبِي artinya ...",
      "pilihan": [
        "ayahku",
        "kakekku",
        "saudariku",
        "saudarimu"
      ],
      "jawaban": 0,
      "pembahasan": "Huruf ي di akhir kata menunjukkan \"ku\": أَبِي artinya ayahku."
    },
    {
      "gambar": "👂",
      "pertanyaan": "Kata أُمِّي artinya ...",
      "pilihan": [
        "nenekku",
        "ibuku",
        "saudaraku",
        "keluargamu"
      ],
      "jawaban": 1
    },
    {
      "gambar": "❓",
      "pertanyaan": "Kata جَدِّي artinya ...",
      "pilihan": [
        "saudariku",
        "keluargaku",
        "kakekku",
        "ibumu"
      ],
      "jawaban": 2,
      "pembahasan": "Huruf ي di akhir kata menunjukkan \"ku\": جَدِّي artinya kakekku."
    },
    {
      "gambar": "🔤",
      "pertanyaan": "Kata جَدَّتِي artinya ...",
      "pilihan": [
        "saudaraku",
        "ayahku",
        "kakekmu",
        "nenekku"
      ],
      "jawaban": 3
    },
    {
      "gambar": "📖",
      "pertanyaan": "Kata أُخْتِي artinya ...",
      "pilihan": [
        "saudariku",
        "keluargaku",
        "ibuku",
        "nenekmu"
      ],
      "jawaban": 0,
      "pembahasan": "Huruf ي di akhir kata menunjukkan \"ku\": أُخْتِي artinya saudariku."
    },
    {
      "gambar": "📝",
      "pertanyaan": "Kata أَخِي artinya ...",
      "pilihan": [
        "ayahku",
        "saudaraku",
        "kakekku",
        "saudarimu"
      ],
      "jawaban": 1
    },
    {
      "gambar": "💬",
      "pertanyaan": "Kata أُسْرَتِي artinya ...",
      "pilihan": [
        "ibuku",
        "nenekku",
        "keluargaku",
        "keluargamu"
      ],
      "jawaban": 2,
      "pembahasan": "Huruf ي di akhir kata menunjukkan \"ku\": أُسْرَتِي artinya keluargaku."
    },
    {
      "gambar": "🗣️",
      "pertanyaan": "Bahasa Arab untuk \"ayahku\" adalah ...",
      "pilihan": [
        "أَبٌ",
        "جَدِّي",
        "جَدَّتُكَ",
        "أَبِي"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🧠",
      "pertanyaan": "Bahasa Arab untuk \"ibuku\" adalah ...",
      "pilihan": [
        "أُمِّي",
        "أُمٌّ",
        "جَدَّتِي",
        "أُخْتُكَ"
      ],
      "jawaban": 0
    },
    {
      "gambar": "✏️",
      "pertanyaan": "Bahasa Arab untuk \"kakekku\" adalah ...",
      "pilihan": [
        "جَدٌّ",
        "جَدِّي",
        "أُخْتِي",
        "أُسْرَتُكَ"
      ],
      "jawaban": 1
    },
    {
      "gambar": "🔎",
      "pertanyaan": "Bahasa Arab untuk \"nenekku\" adalah ...",
      "pilihan": [
        "جَدَّةٌ",
        "أَخِي",
        "جَدَّتِي",
        "أُمُّكَ"
      ],
      "jawaban": 2
    },
    {
      "gambar": "🎯",
      "pertanyaan": "Bahasa Arab untuk \"saudariku\" adalah ...",
      "pilihan": [
        "أُخْتٌ",
        "أُسْرَتِي",
        "جَدُّكَ",
        "أُخْتِي"
      ],
      "jawaban": 3
    },
    {
      "gambar": "🧩",
      "pertanyaan": "Bahasa Arab untuk \"saudaraku\" adalah ...",
      "pilihan": [
        "أَخِي",
        "أَخٌ",
        "أَبِي",
        "جَدَّتُكَ"
      ],
      "jawaban": 0
    },
    {
      "gambar": "⭐",
      "pertanyaan": "Bahasa Arab untuk \"keluargaku\" adalah ...",
      "pilihan": [
        "أُسْرَةٌ",
        "أُسْرَتِي",
        "أُمِّي",
        "أُخْتُكَ"
      ],
      "jawaban": 1
    },
    {
      "gambar": "📚",
      "pertanyaan": "Kata أُمُّكَ artinya ...",
      "pilihan": [
        "ibuku",
        "nenekku",
        "ibumu",
        "kakekmu"
      ],
      "jawaban": 2
    },
    {
      "gambar": "🤔",
      "pertanyaan": "Kata جَدُّكَ artinya ...",
      "pilihan": [
        "kakekku",
        "saudariku",
        "nenekmu",
        "kakekmu"
      ],
      "jawaban": 3,
      "pembahasan": "Huruf ك di akhir kata menunjukkan \"mu\" (kamu): جَدُّكَ artinya kakekmu."
    },
    {
      "gambar": "👂",
      "pertanyaan": "Kata جَدَّتُكَ artinya ...",
      "pilihan": [
        "nenekmu",
        "nenekku",
        "saudaraku",
        "saudarimu"
      ],
      "jawaban": 0
    },
    {
      "gambar": "❓",
      "pertanyaan": "Kata أُخْتُكَ artinya ...",
      "pilihan": [
        "saudariku",
        "saudarimu",
        "keluargaku",
        "keluargamu"
      ],
      "jawaban": 1,
      "pembahasan": "Huruf ك di akhir kata menunjukkan \"mu\" (kamu): أُخْتُكَ artinya saudarimu."
    },
    {
      "gambar": "🔤",
      "pertanyaan": "Kata أُسْرَتُكَ artinya ...",
      "pilihan": [
        "saudaraku",
        "ayahku",
        "keluargamu",
        "ibumu"
      ],
      "jawaban": 2
    },
    {
      "gambar": "📖",
      "pertanyaan": "Kamu berbicara kepada seorang anak laki-laki. Kata \"ibumu\" ditulis ...",
      "pilihan": [
        "أُمُّكِ",
        "أُمِّي",
        "أُمٌّ",
        "أُمُّكَ"
      ],
      "jawaban": 3,
      "pembahasan": "Untuk anak laki-laki dipakai ــكَ, jadi ibumu ditulis أُمُّكَ."
    },
    {
      "gambar": "📝",
      "pertanyaan": "Kamu berbicara kepada seorang anak laki-laki. Kata \"kakekmu\" ditulis ...",
      "pilihan": [
        "جَدُّكَ",
        "جَدُّكِ",
        "جَدِّي",
        "جَدٌّ"
      ],
      "jawaban": 0,
      "pembahasan": "Untuk anak laki-laki dipakai ــكَ, jadi kakekmu ditulis جَدُّكَ."
    },
    {
      "gambar": "💬",
      "pertanyaan": "Kamu berbicara kepada seorang anak laki-laki. Kata \"nenekmu\" ditulis ...",
      "pilihan": [
        "جَدَّتُكِ",
        "جَدَّتُكَ",
        "جَدَّتِي",
        "جَدَّةٌ"
      ],
      "jawaban": 1,
      "pembahasan": "Untuk anak laki-laki dipakai ــكَ, jadi nenekmu ditulis جَدَّتُكَ."
    },
    {
      "gambar": "🗣️",
      "pertanyaan": "Kamu berbicara kepada seorang anak laki-laki. Kata \"saudarimu\" ditulis ...",
      "pilihan": [
        "أُخْتُكِ",
        "أُخْتِي",
        "أُخْتُكَ",
        "أُخْتٌ"
      ],
      "jawaban": 2,
      "pembahasan": "Untuk anak laki-laki dipakai ــكَ, jadi saudarimu ditulis أُخْتُكَ."
    },
    {
      "gambar": "🧠",
      "pertanyaan": "Kamu berbicara kepada seorang anak laki-laki. Kata \"keluargamu\" ditulis ...",
      "pilihan": [
        "أُسْرَتُكِ",
        "أُسْرَتِي",
        "أُسْرَةٌ",
        "أُسْرَتُكَ"
      ],
      "jawaban": 3,
      "pembahasan": "Untuk anak laki-laki dipakai ــكَ, jadi keluargamu ditulis أُسْرَتُكَ."
    },
    {
      "gambar": "✏️",
      "pertanyaan": "Kamu berbicara kepada seorang anak perempuan. Kata \"ibumu\" ditulis ...",
      "pilihan": [
        "أُمُّكِ",
        "أُمُّكَ",
        "أُمِّي",
        "أُمٌّ"
      ],
      "jawaban": 0,
      "pembahasan": "Untuk anak perempuan dipakai ــكِ, jadi ibumu ditulis أُمُّكِ."
    },
    {
      "gambar": "🔎",
      "pertanyaan": "Kamu berbicara kepada seorang anak perempuan. Kata \"kakekmu\" ditulis ...",
      "pilihan": [
        "جَدُّكَ",
        "جَدُّكِ",
        "جَدِّي",
        "جَدٌّ"
      ],
      "jawaban": 1,
      "pembahasan": "Untuk anak perempuan dipakai ــكِ, jadi kakekmu ditulis جَدُّكِ."
    },
    {
      "gambar": "🎯",
      "pertanyaan": "Kamu berbicara kepada seorang anak perempuan. Kata \"nenekmu\" ditulis ...",
      "pilihan": [
        "جَدَّتُكَ",
        "جَدَّتِي",
        "جَدَّتُكِ",
        "جَدَّةٌ"
      ],
      "jawaban": 2,
      "pembahasan": "Untuk anak perempuan dipakai ــكِ, jadi nenekmu ditulis جَدَّتُكِ."
    },
    {
      "gambar": "🧩",
      "pertanyaan": "Kamu berbicara kepada seorang anak perempuan. Kata \"saudarimu\" ditulis ...",
      "pilihan": [
        "أُخْتُكَ",
        "أُخْتِي",
        "أُخْتٌ",
        "أُخْتُكِ"
      ],
      "jawaban": 3,
      "pembahasan": "Untuk anak perempuan dipakai ــكِ, jadi saudarimu ditulis أُخْتُكِ."
    },
    {
      "gambar": "⭐",
      "pertanyaan": "Kamu berbicara kepada seorang anak perempuan. Kata \"keluargamu\" ditulis ...",
      "pilihan": [
        "أُسْرَتُكِ",
        "أُسْرَتُكَ",
        "أُسْرَتِي",
        "أُسْرَةٌ"
      ],
      "jawaban": 0,
      "pembahasan": "Untuk anak perempuan dipakai ــكِ, jadi keluargamu ditulis أُسْرَتُكِ."
    },
    {
      "gambar": "📚",
      "pertanyaan": "Amir menunjuk saudara laki-lakinya. Lengkapi jawabannya!",
      "bacaan": "مُحَمَّدٌ: مَنْ هُوَ؟\nعَامِرٌ: هُوَ ....",
      "pilihan": [
        "أُخْتِي",
        "أَخِي",
        "أُمِّي",
        "جَدَّتِي"
      ],
      "jawaban": 1,
      "pembahasan": "Untuk laki-laki dipakai هُوَ, jadi jawabannya هُوَ أَخِي (Dia saudaraku)."
    },
    {
      "gambar": "🤔",
      "pertanyaan": "Maryam menunjuk ibunya. Lengkapi jawabannya!",
      "bacaan": "خَنْسَاءُ: مَنْ هِيَ؟\nمَرْيَمُ: هِيَ ....",
      "pilihan": [
        "أَبِي",
        "جَدِّي",
        "أُمِّي",
        "أَخِي"
      ],
      "jawaban": 2
    },
    {
      "gambar": "👂",
      "pertanyaan": "Pilih jawaban salam yang tepat!",
      "bacaan": "مَرْيَمُ: اَلسَّلَامُ عَلَيْكُمْ.\nخَنْسَاءُ: ....",
      "pilihan": [
        "مَنْ هُوَ؟",
        "مَا اسْمُهَا؟",
        "خَيْرًا، يَا مَرْيَمُ.",
        "وَعَلَيْكُمُ السَّلَامُ."
      ],
      "jawaban": 3,
      "pembahasan": "Salam اَلسَّلَامُ عَلَيْكُمْ dijawab dengan وَعَلَيْكُمُ السَّلَامُ."
    },
    {
      "gambar": "❓",
      "pertanyaan": "Amir menyambut Muhammad yang datang ke rumahnya. Kalimat yang tepat adalah ...",
      "pilihan": [
        "أَهْلًا بِكَ، يَا مُحَمَّدُ!",
        "أَهْلًا بِكِ، يَا مُحَمَّدُ!",
        "مَا اسْمُهَا؟",
        "هِيَ أُمِّي."
      ],
      "jawaban": 0,
      "pembahasan": "Muhammad laki-laki, jadi dipakai بِكَ."
    },
    {
      "gambar": "🔤",
      "pertanyaan": "Khansa menyambut Maryam yang datang ke rumahnya. Kalimat yang tepat adalah ...",
      "pilihan": [
        "أَهْلًا بِكَ، يَا مَرْيَمُ!",
        "أَهْلًا بِكِ، يَا مَرْيَمُ!",
        "مَنْ هُوَ؟",
        "هُوَ أَبِي."
      ],
      "jawaban": 1,
      "pembahasan": "Maryam perempuan, jadi dipakai بِكِ."
    },
    {
      "gambar": "📖",
      "pertanyaan": "Kamu ingin bertanya nama seorang anak laki-laki. Kalimat yang tepat adalah ...",
      "pilihan": [
        "مَا اسْمُهَا؟",
        "هُوَ أَخِي.",
        "مَا اسْمُهُ؟",
        "أَهْلًا، يَا عَامِرُ!"
      ],
      "jawaban": 2
    },
    {
      "gambar": "📝",
      "pertanyaan": "Kamu ingin bertanya nama seorang anak perempuan. Kalimat yang tepat adalah ...",
      "pilihan": [
        "مَا اسْمُهُ؟",
        "هِيَ أُخْتِي.",
        "خَيْرًا، يَا خَنْسَاءُ.",
        "مَا اسْمُهَا؟"
      ],
      "jawaban": 3
    },
    {
      "gambar": "💬",
      "pertanyaan": "Seorang teman bertanya tentang anak perempuan: مَا اسْمُهَا؟ Jawaban yang cocok adalah ...",
      "pilihan": [
        "اِسْمُهَا فَاطِمَةُ.",
        "اِسْمُهُ فَاطِمَةُ.",
        "هُوَ أَبِي.",
        "أَهْلًا بِكَ."
      ],
      "jawaban": 0
    },
    {
      "gambar": "🗣️",
      "pertanyaan": "Seorang teman menunjuk kakekmu dan bertanya: مَنْ هُوَ؟ Jawaban yang tepat adalah ...",
      "pilihan": [
        "هِيَ جَدِّي.",
        "هُوَ جَدِّي.",
        "هُوَ جَدَّتِي.",
        "هِيَ جَدَّتِي."
      ],
      "jawaban": 1
    },
    {
      "gambar": "🧠",
      "pertanyaan": "Seorang teman menunjuk nenekmu dan bertanya: مَنْ هِيَ؟ Jawaban yang tepat adalah ...",
      "pilihan": [
        "هُوَ جَدَّتِي.",
        "هِيَ جَدِّي.",
        "هِيَ جَدَّتِي.",
        "هُوَ جَدِّي."
      ],
      "jawaban": 2
    },
    {
      "gambar": "✏️",
      "pertanyaan": "Kalimat خَيْرًا، يَا عَامِرُ. artinya ...",
      "pilihan": [
        "Siapa dia, Amir?",
        "Selamat datang, Amir.",
        "Ini keluarga Amir.",
        "Baiklah, wahai Amir."
      ],
      "jawaban": 3
    },
    {
      "gambar": "🔎",
      "pertanyaan": "Kalimat مَنْ هُوَ؟ artinya ...",
      "pilihan": [
        "Siapa dia? (untuk laki-laki)",
        "Siapa dia? (untuk perempuan)",
        "Siapa namanya? (untuk laki-laki)",
        "Siapa namamu?"
      ],
      "jawaban": 0
    },
    {
      "gambar": "🎯",
      "pertanyaan": "Kalimat مَنْ هِيَ؟ artinya ...",
      "pilihan": [
        "Siapa dia? (untuk laki-laki)",
        "Siapa dia? (untuk perempuan)",
        "Siapa namanya? (untuk perempuan)",
        "Selamat datang!"
      ],
      "jawaban": 1
    },
    {
      "gambar": "🧩",
      "pertanyaan": "Kalimat مَا اسْمُهُ؟ artinya ...",
      "pilihan": [
        "Siapa namanya? (untuk perempuan)",
        "Siapa dia? (untuk laki-laki)",
        "Siapa namanya? (untuk laki-laki)",
        "Dia saudaraku."
      ],
      "jawaban": 2
    },
    {
      "gambar": "⭐",
      "pertanyaan": "Kalimat هِيَ أُخْتِي. artinya ...",
      "pilihan": [
        "Dia saudaraku.",
        "Dia ibuku.",
        "Dia nenekku.",
        "Dia saudariku."
      ],
      "jawaban": 3
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Pilih gambar untuk kata أَبٌ!",
      "pilihan": [
        "Ayah",
        "Ibu",
        "Anak perempuan",
        "Nenek"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👨",
        "👩",
        "👧",
        "👵"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Pilih gambar untuk kata أُمٌّ!",
      "pilihan": [
        "Anak laki-laki",
        "Ibu",
        "Kakek",
        "Keluarga"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👦",
        "👩",
        "👴",
        "👨‍👩‍👧‍👦"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Pilih gambar untuk kata اِبْنٌ!",
      "pilihan": [
        "Anak perempuan",
        "Nenek",
        "Anak laki-laki",
        "Ayah"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👧",
        "👵",
        "👦",
        "👨"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Pilih gambar untuk kata بِنْتٌ!",
      "pilihan": [
        "Kakek",
        "Keluarga",
        "Ibu",
        "Anak perempuan"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👴",
        "👨‍👩‍👧‍👦",
        "👩",
        "👧"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Pilih gambar untuk kata جَدٌّ!",
      "pilihan": [
        "Kakek",
        "Nenek",
        "Ayah",
        "Anak laki-laki"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👴",
        "👵",
        "👨",
        "👦"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Pilih gambar untuk kata جَدَّةٌ!",
      "pilihan": [
        "Keluarga",
        "Nenek",
        "Ibu",
        "Anak perempuan"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👨‍👩‍👧‍👦",
        "👵",
        "👩",
        "👧"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Pilih gambar untuk kata أُسْرَةٌ!",
      "pilihan": [
        "Ayah",
        "Anak laki-laki",
        "Keluarga",
        "Kakek"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👨",
        "👦",
        "👨‍👩‍👧‍👦",
        "👴"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Gambar mana yang cocok dengan kata أَبٌ?",
      "pilihan": [
        "Anak laki-laki",
        "Kakek",
        "Keluarga",
        "Ayah"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👦",
        "👴",
        "👨‍👩‍👧‍👦",
        "👨"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Gambar mana yang cocok dengan kata أُمٌّ?",
      "pilihan": [
        "Ibu",
        "Anak perempuan",
        "Nenek",
        "Ayah"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👩",
        "👧",
        "👵",
        "👨"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Gambar mana yang cocok dengan kata اِبْنٌ?",
      "pilihan": [
        "Kakek",
        "Anak laki-laki",
        "Keluarga",
        "Ibu"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👴",
        "👦",
        "👨‍👩‍👧‍👦",
        "👩"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Gambar mana yang cocok dengan kata بِنْتٌ?",
      "pilihan": [
        "Nenek",
        "Ayah",
        "Anak perempuan",
        "Anak laki-laki"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👵",
        "👨",
        "👧",
        "👦"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Gambar mana yang cocok dengan kata جَدٌّ?",
      "pilihan": [
        "Keluarga",
        "Ibu",
        "Anak perempuan",
        "Kakek"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👨‍👩‍👧‍👦",
        "👩",
        "👧",
        "👴"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Gambar mana yang cocok dengan kata جَدَّةٌ?",
      "pilihan": [
        "Nenek",
        "Ayah",
        "Anak laki-laki",
        "Kakek"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👵",
        "👨",
        "👦",
        "👴"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Gambar mana yang cocok dengan kata أُسْرَةٌ?",
      "pilihan": [
        "Ibu",
        "Keluarga",
        "Anak perempuan",
        "Nenek"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👩",
        "👨‍👩‍👧‍👦",
        "👧",
        "👵"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Pilih gambar yang menunjukkan \"ayah\"!",
      "pilihan": [
        "اِبْنٌ",
        "بِنْتٌ",
        "أَبٌ",
        "أُسْرَةٌ"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👦",
        "👧",
        "👨",
        "👨‍👩‍👧‍👦"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Pilih gambar yang menunjukkan \"ibu\"!",
      "pilihan": [
        "بِنْتٌ",
        "جَدٌّ",
        "أَبٌ",
        "أُمٌّ"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👧",
        "👴",
        "👨",
        "👩"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Pilih gambar yang menunjukkan \"anak laki-laki\"!",
      "pilihan": [
        "اِبْنٌ",
        "جَدٌّ",
        "جَدَّةٌ",
        "أُمٌّ"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👦",
        "👴",
        "👵",
        "👩"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Pilih gambar yang menunjukkan \"anak perempuan\"!",
      "pilihan": [
        "جَدَّةٌ",
        "بِنْتٌ",
        "أُسْرَةٌ",
        "اِبْنٌ"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👵",
        "👧",
        "👨‍👩‍👧‍👦",
        "👦"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Pilih gambar yang menunjukkan \"kakek\"!",
      "pilihan": [
        "أُسْرَةٌ",
        "أَبٌ",
        "جَدٌّ",
        "بِنْتٌ"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👨‍👩‍👧‍👦",
        "👨",
        "👴",
        "👧"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Pilih gambar yang menunjukkan \"nenek\"!",
      "pilihan": [
        "أَبٌ",
        "أُمٌّ",
        "جَدٌّ",
        "جَدَّةٌ"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👨",
        "👩",
        "👴",
        "👵"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Pilih gambar yang menunjukkan \"keluarga\"!",
      "pilihan": [
        "أُسْرَةٌ",
        "أُمٌّ",
        "اِبْنٌ",
        "جَدَّةٌ"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👨‍👩‍👧‍👦",
        "👩",
        "👦",
        "👵"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata أُمِّي?",
      "pilihan": [
        "Ayah",
        "Ibu",
        "Kakek",
        "Nenek"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👨",
        "👩",
        "👴",
        "👵"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata أَبِي?",
      "pilihan": [
        "Anak laki-laki",
        "Nenek",
        "Ayah",
        "Keluarga"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👦",
        "👵",
        "👨",
        "👨‍👩‍👧‍👦"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata جَدِّي?",
      "pilihan": [
        "Anak laki-laki",
        "Keluarga",
        "Ayah",
        "Kakek"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👦",
        "👨‍👩‍👧‍👦",
        "👨",
        "👴"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata جَدَّتِي?",
      "pilihan": [
        "Nenek",
        "Anak perempuan",
        "Ayah",
        "Ibu"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👵",
        "👧",
        "👨",
        "👩"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata أُسْرَتِي?",
      "pilihan": [
        "Kakek",
        "Keluarga",
        "Ibu",
        "Anak laki-laki"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👴",
        "👨‍👩‍👧‍👦",
        "👩",
        "👦"
      ]
    },
    {
      "gambar": "🖼️❓",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata أُمُّكَ?",
      "pilihan": [
        "Keluarga",
        "Anak perempuan",
        "Ibu",
        "Kakek"
      ],
      "jawaban": 2,
      "ikonPilihan": [
        "👨‍👩‍👧‍👦",
        "👧",
        "👩",
        "👴"
      ]
    },
    {
      "gambar": "🖼️🎯",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata جَدُّكِ?",
      "pilihan": [
        "Ayah",
        "Anak perempuan",
        "Nenek",
        "Kakek"
      ],
      "jawaban": 3,
      "ikonPilihan": [
        "👨",
        "👧",
        "👵",
        "👴"
      ]
    },
    {
      "gambar": "🖼️",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata جَدَّتُكَ?",
      "pilihan": [
        "Nenek",
        "Ibu",
        "Kakek",
        "Keluarga"
      ],
      "jawaban": 0,
      "ikonPilihan": [
        "👵",
        "👩",
        "👴",
        "👨‍👩‍👧‍👦"
      ]
    },
    {
      "gambar": "🖼️🔎",
      "pertanyaan": "Gambar mana yang dimaksud oleh kata أُسْرَتُكِ?",
      "pilihan": [
        "Anak laki-laki",
        "Keluarga",
        "Nenek",
        "Ayah"
      ],
      "jawaban": 1,
      "ikonPilihan": [
        "👦",
        "👨‍👩‍👧‍👦",
        "👵",
        "👨"
      ]
    },
    {
      "jenis": "benarSalah",
      "gambar": "📚",
      "pertanyaan": "Kata أُمٌّ artinya ibu.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🤔",
      "pertanyaan": "Kata جَدٌّ artinya nenek.",
      "jawaban": false,
      "pembahasan": "جَدٌّ artinya kakek. Nenek adalah جَدَّةٌ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "👂",
      "pertanyaan": "Kata جَدَّةٌ artinya nenek.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "❓",
      "pertanyaan": "Kata أَخٌ artinya saudari.",
      "jawaban": false,
      "pembahasan": "أَخٌ artinya saudara laki-laki. Saudari adalah أُخْتٌ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🔤",
      "pertanyaan": "Kata عَمٌّ artinya paman dari pihak ayah.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "📖",
      "pertanyaan": "Kata خَالٌ artinya paman dari pihak ayah.",
      "jawaban": false,
      "pembahasan": "خَالٌ adalah paman dari pihak ibu. Paman dari pihak ayah adalah عَمٌّ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "📝",
      "pertanyaan": "Kata خَالَةٌ artinya bibi dari pihak ibu.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "💬",
      "pertanyaan": "Kata عَمَّةٌ artinya bibi dari pihak ibu.",
      "jawaban": false,
      "pembahasan": "عَمَّةٌ adalah bibi dari pihak ayah. Bibi dari pihak ibu adalah خَالَةٌ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🗣️",
      "pertanyaan": "Kata أَبِي artinya ayahku.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🧠",
      "pertanyaan": "Kata أُمِّي artinya ayahku.",
      "jawaban": false,
      "pembahasan": "أُمِّي artinya ibuku. Ayahku adalah أَبِي."
    },
    {
      "jenis": "benarSalah",
      "gambar": "✏️",
      "pertanyaan": "Kata جَدَّتِي artinya nenekku.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🔎",
      "pertanyaan": "Kata جَدِّي artinya nenekku.",
      "jawaban": false,
      "pembahasan": "جَدِّي artinya kakekku. Nenekku adalah جَدَّتِي."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🎯",
      "pertanyaan": "Kata أُسْرَةٌ artinya keluarga, dan أُسْرَتِي artinya keluargaku.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🧩",
      "pertanyaan": "Kata أُسْرَتُكَ artinya keluargaku.",
      "jawaban": false,
      "pembahasan": "أُسْرَتُكَ artinya keluargamu. Keluargaku adalah أُسْرَتِي."
    },
    {
      "jenis": "benarSalah",
      "gambar": "⭐",
      "pertanyaan": "Kata أُمُّكِ dipakai untuk berbicara kepada anak perempuan.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "📚",
      "pertanyaan": "Kata أُمُّكِ dipakai untuk berbicara kepada anak laki-laki.",
      "jawaban": false,
      "pembahasan": "Untuk anak laki-laki dipakai أُمُّكَ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🤔",
      "pertanyaan": "Kata أُخْتُكَ artinya saudarimu.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "👂",
      "pertanyaan": "Kata جَدُّكَ artinya kakekku.",
      "jawaban": false,
      "pembahasan": "جَدُّكَ artinya kakekmu. Kakekku adalah جَدِّي."
    },
    {
      "jenis": "benarSalah",
      "gambar": "❓",
      "pertanyaan": "Kata حَفِيْدَةٌ artinya cucu perempuan.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🔤",
      "pertanyaan": "Kata حَفِيْدٌ artinya cucu perempuan.",
      "jawaban": false,
      "pembahasan": "حَفِيْدٌ artinya cucu laki-laki. Cucu perempuan adalah حَفِيْدَةٌ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "📖",
      "pertanyaan": "Kalimat هِيَ أُخْتِي. artinya \"Dia saudariku.\"",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "📝",
      "pertanyaan": "Kalimat هُوَ أَخِي. dipakai untuk menunjuk seorang perempuan.",
      "jawaban": false,
      "pembahasan": "هُوَ dipakai untuk laki-laki, sedangkan perempuan memakai هِيَ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "💬",
      "pertanyaan": "Kalimat مَنْ هُوَ؟ dipakai untuk menanyakan seorang laki-laki.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🗣️",
      "pertanyaan": "Kalimat مَا اسْمُهَا؟ dipakai untuk menanyakan nama seorang laki-laki.",
      "jawaban": false,
      "pembahasan": "مَا اسْمُهَا؟ untuk anak perempuan. Untuk laki-laki dipakai مَا اسْمُهُ؟"
    },
    {
      "jenis": "benarSalah",
      "gambar": "🧠",
      "pertanyaan": "Kata بِنْتٌ artinya anak perempuan.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "✏️",
      "pertanyaan": "Kata اِبْنٌ artinya anak perempuan.",
      "jawaban": false,
      "pembahasan": "اِبْنٌ artinya anak laki-laki. Anak perempuan adalah بِنْتٌ."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🔎",
      "pertanyaan": "Salam اَلسَّلَامُ عَلَيْكُمْ dijawab dengan وَعَلَيْكُمُ السَّلَامُ.",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "🎯",
      "pertanyaan": "Salam اَلسَّلَامُ عَلَيْكُمْ dijawab dengan مَنْ هُوَ؟",
      "jawaban": false,
      "pembahasan": "Salam dijawab dengan وَعَلَيْكُمُ السَّلَامُ. مَنْ هُوَ؟ adalah pertanyaan \"Siapa dia?\"."
    },
    {
      "jenis": "benarSalah",
      "gambar": "🧩",
      "pertanyaan": "Pada kata أُمِّي, huruf ي di akhir kata menunjukkan \"ku\" (aku).",
      "jawaban": true
    },
    {
      "jenis": "benarSalah",
      "gambar": "⭐",
      "pertanyaan": "Pada kata أَبِي, huruf ي di akhir kata menunjukkan \"mu\" (kamu).",
      "jawaban": false,
      "pembahasan": "Huruf ي di akhir kata menunjukkan \"ku\" (aku). Jadi أَبِي artinya ayahku."
    },
    {
      "jenis": "isian",
      "gambar": "📚",
      "pertanyaan": "Dalam bahasa Indonesia, أَبٌ artinya ....",
      "jawaban": [
        "ayah",
        "bapak"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🤔",
      "pertanyaan": "Dalam bahasa Indonesia, جَدَّةٌ artinya ....",
      "jawaban": [
        "nenek"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "👂",
      "pertanyaan": "Dalam bahasa Indonesia, أُخْتٌ artinya ....",
      "jawaban": [
        "saudari",
        "saudara perempuan"
      ],
      "petunjuk": "Ketik artinya"
    },
    {
      "jenis": "isian",
      "gambar": "❓",
      "pertanyaan": "Dalam bahasa Indonesia, أَخٌ artinya ....",
      "jawaban": [
        "saudara",
        "saudara laki-laki",
        "saudara laki laki"
      ],
      "petunjuk": "Ketik artinya"
    },
    {
      "jenis": "isian",
      "gambar": "🔤",
      "pertanyaan": "Kata عَمٌّ adalah paman dari pihak .... (ayah atau ibu)",
      "jawaban": [
        "ayah",
        "bapak"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "📖",
      "pertanyaan": "Kata خَالٌ adalah paman dari pihak .... (ayah atau ibu)",
      "jawaban": [
        "ibu"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "📝",
      "pertanyaan": "Kata عَمَّةٌ adalah bibi dari pihak .... (ayah atau ibu)",
      "jawaban": [
        "ayah",
        "bapak"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "💬",
      "pertanyaan": "Kata خَالَةٌ adalah bibi dari pihak .... (ayah atau ibu)",
      "jawaban": [
        "ibu"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🗣️",
      "pertanyaan": "Dalam bahasa Indonesia, أُمِّي artinya ....",
      "jawaban": [
        "ibuku"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🧠",
      "pertanyaan": "Dalam bahasa Indonesia, جَدِّي artinya ....",
      "jawaban": [
        "kakekku"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "✏️",
      "pertanyaan": "Dalam bahasa Indonesia, أُسْرَتِي artinya ....",
      "jawaban": [
        "keluargaku"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🔎",
      "pertanyaan": "Dalam bahasa Indonesia, أَخِي artinya ....",
      "jawaban": [
        "saudaraku"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🎯",
      "pertanyaan": "Dalam bahasa Indonesia, أُمُّكَ artinya ....",
      "jawaban": [
        "ibumu"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🧩",
      "pertanyaan": "Dalam bahasa Indonesia, جَدَّتُكِ artinya ....",
      "jawaban": [
        "nenekmu"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "⭐",
      "pertanyaan": "Kata حَفِيْدٌ artinya cucu .... (laki-laki atau perempuan)",
      "jawaban": [
        "laki-laki",
        "laki laki",
        "lakilaki"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "📚",
      "pertanyaan": "Kata بِنْتٌ artinya anak ....",
      "jawaban": [
        "perempuan"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🤔",
      "pertanyaan": "Kata أَبٌ adalah anggota keluarga laki-laki atau perempuan?",
      "jawaban": [
        "laki-laki",
        "laki laki",
        "lakilaki"
      ],
      "petunjuk": "Ketik laki-laki atau perempuan"
    },
    {
      "jenis": "isian",
      "gambar": "👂",
      "pertanyaan": "Kata جَدَّةٌ adalah anggota keluarga laki-laki atau perempuan?",
      "jawaban": [
        "perempuan"
      ],
      "petunjuk": "Ketik laki-laki atau perempuan"
    },
    {
      "jenis": "isian",
      "gambar": "❓",
      "pertanyaan": "Dalam bahasa Indonesia, أُسْرَةٌ artinya ....",
      "jawaban": [
        "keluarga"
      ],
      "petunjuk": "Ketik satu kata"
    },
    {
      "jenis": "isian",
      "gambar": "🔤",
      "pertanyaan": "Dalam bahasa Indonesia, هُوَ artinya \"dia\" untuk ....",
      "jawaban": [
        "laki-laki",
        "laki laki",
        "lakilaki"
      ],
      "petunjuk": "Ketik laki-laki atau perempuan"
    },
    {
      "jenis": "isian",
      "gambar": "📖",
      "pertanyaan": "Dalam bahasa Indonesia, هِيَ artinya \"dia\" untuk ....",
      "jawaban": [
        "perempuan"
      ],
      "petunjuk": "Ketik laki-laki atau perempuan"
    },
    {
      "jenis": "isian",
      "gambar": "📝",
      "pertanyaan": "Dalam bahasa Indonesia, أَهْلًا artinya ....",
      "jawaban": [
        "selamat datang"
      ],
      "petunjuk": "Ketik dua kata"
    },
    {
      "jenis": "urutkan",
      "gambar": "💬",
      "pertanyaan": "Urutkan percakapan Muhammad dan Amir tentang kakek!",
      "langkah": [
        "مُحَمَّدٌ: اَلسَّلَامُ عَلَيْكُمْ.",
        "عَامِرٌ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا مُحَمَّدُ! مَنْ هُوَ؟",
        "مُحَمَّدٌ: هُوَ جَدِّي.",
        "عَامِرٌ: مَا شَاءَ اللّٰهُ، مَا اسْمُهُ؟",
        "مُحَمَّدٌ: اِسْمُهُ عُمَرُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "🗣️",
      "pertanyaan": "Urutkan percakapan Maryam dan Khansa tentang nenek!",
      "langkah": [
        "مَرْيَمُ: اَلسَّلَامُ عَلَيْكُمْ.",
        "خَنْسَاءُ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا مَرْيَمُ! مَنْ هِيَ؟",
        "مَرْيَمُ: هِيَ جَدَّتِي.",
        "خَنْسَاءُ: مَا شَاءَ اللّٰهُ، مَا اسْمُهَا؟",
        "مَرْيَمُ: اِسْمُهَا فَاطِمَةُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "🧠",
      "pertanyaan": "Urutkan percakapan Amir dan Muhammad tentang ibu!",
      "langkah": [
        "عَامِرٌ: اَلسَّلَامُ عَلَيْكُمْ.",
        "مُحَمَّدٌ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا عَامِرُ! مَنْ هِيَ؟",
        "عَامِرٌ: هِيَ أُمِّي.",
        "مُحَمَّدٌ: مَا شَاءَ اللّٰهُ، مَا اسْمُهَا؟",
        "عَامِرٌ: اِسْمُهَا عَائِشَةُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "✏️",
      "pertanyaan": "Urutkan percakapan Khansa dan Maryam tentang ayah!",
      "langkah": [
        "خَنْسَاءُ: اَلسَّلَامُ عَلَيْكُمْ.",
        "مَرْيَمُ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا خَنْسَاءُ! مَنْ هُوَ؟",
        "خَنْسَاءُ: هُوَ أَبِي.",
        "مَرْيَمُ: مَا شَاءَ اللّٰهُ، مَا اسْمُهُ؟",
        "خَنْسَاءُ: اِسْمُهُ أَحْمَدُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "🔎",
      "pertanyaan": "Urutkan percakapan Muhammad dan Amir tentang saudara laki-laki!",
      "langkah": [
        "مُحَمَّدٌ: اَلسَّلَامُ عَلَيْكُمْ.",
        "عَامِرٌ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا مُحَمَّدُ! مَنْ هُوَ؟",
        "مُحَمَّدٌ: هُوَ أَخِي.",
        "عَامِرٌ: مَا شَاءَ اللّٰهُ، مَا اسْمُهُ؟",
        "مُحَمَّدٌ: اِسْمُهُ يُوْسُفُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "🎯",
      "pertanyaan": "Urutkan percakapan Maryam dan Khansa tentang saudari!",
      "langkah": [
        "مَرْيَمُ: اَلسَّلَامُ عَلَيْكُمْ.",
        "خَنْسَاءُ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا مَرْيَمُ! مَنْ هِيَ؟",
        "مَرْيَمُ: هِيَ أُخْتِي.",
        "خَنْسَاءُ: مَا شَاءَ اللّٰهُ، مَا اسْمُهَا؟",
        "مَرْيَمُ: اِسْمُهَا زَيْنَبُ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "🧩",
      "pertanyaan": "Urutkan percakapan Amir dan Muhammad saat memperkenalkan saudaranya!",
      "langkah": [
        "عَامِرٌ: اَلسَّلَامُ عَلَيْكُمْ.",
        "مُحَمَّدٌ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا عَامِرُ! مَنْ هُوَ؟",
        "عَامِرٌ: هُوَ أَخِي.",
        "مُحَمَّدٌ: مَا شَاءَ اللّٰهُ، مَا اسْمُهُ؟",
        "عَامِرٌ: اِسْمُهُ عَلِيٌّ."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "⭐",
      "pertanyaan": "Urutkan percakapan Khansa dan Maryam saat memperkenalkan saudarinya!",
      "langkah": [
        "خَنْسَاءُ: اَلسَّلَامُ عَلَيْكُمْ.",
        "مَرْيَمُ: وَعَلَيْكُمُ السَّلَامُ. أَهْلًا، يَا خَنْسَاءُ! مَنْ هِيَ؟",
        "خَنْسَاءُ: هِيَ أُخْتِي.",
        "مَرْيَمُ: مَا شَاءَ اللّٰهُ، مَا اسْمُهَا؟",
        "خَنْسَاءُ: اِسْمُهَا سَلْمَى."
      ],
      "pembahasan": "Percakapan dimulai dengan salam. Setelah salam dijawab, teman bertanya \"siapa dia\", lalu ada jawaban, pertanyaan nama, dan nama."
    },
    {
      "jenis": "urutkan",
      "gambar": "📚",
      "pertanyaan": "Urutkan anggota keluarga laki-laki dari yang paling tua!",
      "langkah": [
        "جَدٌّ",
        "أَبٌ",
        "اِبْنٌ",
        "حَفِيْدٌ"
      ],
      "pembahasan": "Urutannya: kakek, ayah, anak laki-laki, cucu laki-laki."
    },
    {
      "jenis": "urutkan",
      "gambar": "🤔",
      "pertanyaan": "Urutkan anggota keluarga perempuan dari yang paling tua!",
      "langkah": [
        "جَدَّةٌ",
        "أُمٌّ",
        "بِنْتٌ",
        "حَفِيْدَةٌ"
      ],
      "pembahasan": "Urutannya: nenek, ibu, anak perempuan, cucu perempuan."
    },
    {
      "jenis": "urutkan",
      "gambar": "👂",
      "pertanyaan": "Urutkan dari yang paling muda ke yang paling tua!",
      "langkah": [
        "حَفِيْدٌ",
        "اِبْنٌ",
        "أَبٌ",
        "جَدٌّ"
      ]
    },
    {
      "jenis": "urutkan",
      "gambar": "❓",
      "pertanyaan": "Urutkan dari yang paling muda ke yang paling tua (perempuan)!",
      "langkah": [
        "حَفِيْدَةٌ",
        "بِنْتٌ",
        "أُمٌّ",
        "جَدَّةٌ"
      ]
    },
    {
      "jenis": "urutkan",
      "gambar": "🔤",
      "pertanyaan": "Urutkan generasi dari kakek sampai cucu!",
      "langkah": [
        "kakek",
        "ayah",
        "anak laki-laki",
        "cucu laki-laki"
      ],
      "pembahasan": "Kakek, lalu ayah, lalu anak, lalu cucu."
    },
    {
      "jenis": "urutkan",
      "gambar": "📖",
      "pertanyaan": "Urutkan generasi mulai dari cucu sampai nenek!",
      "langkah": [
        "cucu perempuan",
        "anak perempuan",
        "ibu",
        "nenek"
      ],
      "pembahasan": "Cucu, anak, ibu, lalu nenek."
    },
    {
      "jenis": "pasangkan",
      "gambar": "📝",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "أَبٌ",
          "ayah"
        ],
        [
          "أُمٌّ",
          "ibu"
        ],
        [
          "اِبْنٌ",
          "anak laki-laki"
        ],
        [
          "بِنْتٌ",
          "anak perempuan"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "💬",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "أَخٌ",
          "saudara laki-laki"
        ],
        [
          "أُخْتٌ",
          "saudari"
        ],
        [
          "جَدٌّ",
          "kakek"
        ],
        [
          "جَدَّةٌ",
          "nenek"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🗣️",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "حَفِيْدٌ",
          "cucu laki-laki"
        ],
        [
          "حَفِيْدَةٌ",
          "cucu perempuan"
        ],
        [
          "عَمٌّ",
          "paman dari ayah"
        ],
        [
          "عَمَّةٌ",
          "bibi dari ayah"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🧠",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "خَالٌ",
          "paman dari ibu"
        ],
        [
          "خَالَةٌ",
          "bibi dari ibu"
        ],
        [
          "أَبٌ",
          "ayah"
        ],
        [
          "أُخْتٌ",
          "saudari"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "✏️",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "أُمٌّ",
          "ibu"
        ],
        [
          "جَدٌّ",
          "kakek"
        ],
        [
          "عَمَّةٌ",
          "bibi dari ayah"
        ],
        [
          "اِبْنٌ",
          "anak laki-laki"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🔎",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "بِنْتٌ",
          "anak perempuan"
        ],
        [
          "حَفِيْدٌ",
          "cucu laki-laki"
        ],
        [
          "خَالَةٌ",
          "bibi dari ibu"
        ],
        [
          "عَمٌّ",
          "paman dari ayah"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🎯",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "جَدَّةٌ",
          "nenek"
        ],
        [
          "خَالٌ",
          "paman dari ibu"
        ],
        [
          "حَفِيْدَةٌ",
          "cucu perempuan"
        ],
        [
          "أَخٌ",
          "saudara laki-laki"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🧩",
      "pertanyaan": "Pasangkan kata dengan artinya!",
      "pasangan": [
        [
          "أَبٌ",
          "ayah"
        ],
        [
          "جَدَّةٌ",
          "nenek"
        ],
        [
          "بِنْتٌ",
          "anak perempuan"
        ],
        [
          "خَالٌ",
          "paman dari ibu"
        ],
        [
          "حَفِيْدَةٌ",
          "cucu perempuan"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "⭐",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "ayah",
          "أَبٌ"
        ],
        [
          "anak perempuan",
          "بِنْتٌ"
        ],
        [
          "kakek",
          "جَدٌّ"
        ],
        [
          "cucu perempuan",
          "حَفِيْدَةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📚",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "ibu",
          "أُمٌّ"
        ],
        [
          "saudara laki-laki",
          "أَخٌ"
        ],
        [
          "nenek",
          "جَدَّةٌ"
        ],
        [
          "paman dari ayah",
          "عَمٌّ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🤔",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "anak laki-laki",
          "اِبْنٌ"
        ],
        [
          "saudari",
          "أُخْتٌ"
        ],
        [
          "cucu laki-laki",
          "حَفِيْدٌ"
        ],
        [
          "bibi dari ayah",
          "عَمَّةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "👂",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "paman dari ibu",
          "خَالٌ"
        ],
        [
          "bibi dari ibu",
          "خَالَةٌ"
        ],
        [
          "kakek",
          "جَدٌّ"
        ],
        [
          "nenek",
          "جَدَّةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "❓",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "ayah",
          "أَبٌ"
        ],
        [
          "ibu",
          "أُمٌّ"
        ],
        [
          "anak laki-laki",
          "اِبْنٌ"
        ],
        [
          "anak perempuan",
          "بِنْتٌ"
        ],
        [
          "saudara laki-laki",
          "أَخٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🔤",
      "pertanyaan": "Pasangkan arti dengan kata Arabnya!",
      "pasangan": [
        [
          "saudari",
          "أُخْتٌ"
        ],
        [
          "cucu perempuan",
          "حَفِيْدَةٌ"
        ],
        [
          "paman dari ayah",
          "عَمٌّ"
        ],
        [
          "paman dari ibu",
          "خَالٌ"
        ],
        [
          "bibi dari ibu",
          "خَالَةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📖",
      "pertanyaan": "Pasangkan kata \"ku\" dengan artinya!",
      "pasangan": [
        [
          "أَبِي",
          "ayahku"
        ],
        [
          "أُمِّي",
          "ibuku"
        ],
        [
          "جَدِّي",
          "kakekku"
        ],
        [
          "جَدَّتِي",
          "nenekku"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📝",
      "pertanyaan": "Cocokkan kata yang memakai \"ku\" dengan artinya!",
      "pasangan": [
        [
          "أُخْتِي",
          "saudariku"
        ],
        [
          "أَخِي",
          "saudaraku"
        ],
        [
          "أُسْرَتِي",
          "keluargaku"
        ],
        [
          "أَبِي",
          "ayahku"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "💬",
      "pertanyaan": "Hubungkan kata \"ku\" berikut dengan artinya!",
      "pasangan": [
        [
          "أُمِّي",
          "ibuku"
        ],
        [
          "جَدَّتِي",
          "nenekku"
        ],
        [
          "أَخِي",
          "saudaraku"
        ],
        [
          "أُسْرَتِي",
          "keluargaku"
        ],
        [
          "جَدِّي",
          "kakekku"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🗣️",
      "pertanyaan": "Pasangkan kata \"mu\" dengan artinya!",
      "pasangan": [
        [
          "أُمُّكَ",
          "ibumu"
        ],
        [
          "جَدُّكَ",
          "kakekmu"
        ],
        [
          "جَدَّتُكَ",
          "nenekmu"
        ],
        [
          "أُخْتُكَ",
          "saudarimu"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🧠",
      "pertanyaan": "Cocokkan kata yang memakai \"mu\" dengan artinya!",
      "pasangan": [
        [
          "جَدُّكِ",
          "kakekmu"
        ],
        [
          "جَدَّتُكِ",
          "nenekmu"
        ],
        [
          "أُخْتُكِ",
          "saudarimu"
        ],
        [
          "أُسْرَتُكِ",
          "keluargamu"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "✏️",
      "pertanyaan": "Pasangkan kata \"mu\" dengan orang yang diajak bicara!",
      "pasangan": [
        [
          "أُمُّكَ",
          "ibumu, untuk anak laki-laki"
        ],
        [
          "أُمُّكِ",
          "ibumu, untuk anak perempuan"
        ],
        [
          "جَدُّكَ",
          "kakekmu, untuk anak laki-laki"
        ],
        [
          "جَدُّكِ",
          "kakekmu, untuk anak perempuan"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🔎",
      "pertanyaan": "Hubungkan kata dengan orang yang diajak bicara!",
      "pasangan": [
        [
          "جَدَّتُكَ",
          "nenekmu, untuk anak laki-laki"
        ],
        [
          "جَدَّتُكِ",
          "nenekmu, untuk anak perempuan"
        ],
        [
          "أُخْتُكَ",
          "saudarimu, untuk anak laki-laki"
        ],
        [
          "أُخْتُكِ",
          "saudarimu, untuk anak perempuan"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🎯",
      "pertanyaan": "Pasangkan keluarga \"ku\" dengan \"mu\" yang artinya bersesuaian!",
      "pasangan": [
        [
          "أُمِّي",
          "أُمُّكَ"
        ],
        [
          "جَدِّي",
          "جَدُّكَ"
        ],
        [
          "جَدَّتِي",
          "جَدَّتُكَ"
        ],
        [
          "أُخْتِي",
          "أُخْتُكَ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🧩",
      "pertanyaan": "Cocokkan pasangan \"ku\" dan \"mu\" berikut!",
      "pasangan": [
        [
          "أُسْرَتِي",
          "أُسْرَتُكِ"
        ],
        [
          "أُمِّي",
          "أُمُّكِ"
        ],
        [
          "جَدِّي",
          "جَدُّكِ"
        ],
        [
          "جَدَّتِي",
          "جَدَّتُكِ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "⭐",
      "pertanyaan": "Pasangkan kalimat dengan artinya!",
      "pasangan": [
        [
          "مَنْ هُوَ؟",
          "Siapa dia? (laki-laki)"
        ],
        [
          "مَنْ هِيَ؟",
          "Siapa dia? (perempuan)"
        ],
        [
          "مَا اسْمُهُ؟",
          "Siapa namanya? (laki-laki)"
        ],
        [
          "مَا اسْمُهَا؟",
          "Siapa namanya? (perempuan)"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📚",
      "pertanyaan": "Hubungkan kalimat Arab dengan artinya!",
      "pasangan": [
        [
          "هُوَ أَخِي.",
          "Dia saudaraku."
        ],
        [
          "هِيَ أُخْتِي.",
          "Dia saudariku."
        ],
        [
          "هُوَ جَدِّي.",
          "Dia kakekku."
        ],
        [
          "هِيَ جَدَّتِي.",
          "Dia nenekku."
        ],
        [
          "هِيَ أُمِّي.",
          "Dia ibuku."
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🤔",
      "pertanyaan": "Pasangkan ungkapan percakapan dengan artinya!",
      "pasangan": [
        [
          "أَهْلًا",
          "Selamat datang"
        ],
        [
          "خَيْرًا",
          "Baiklah"
        ],
        [
          "يَا",
          "Wahai"
        ],
        [
          "مَا شَاءَ اللّٰهُ",
          "Masya Allah"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "👂",
      "pertanyaan": "Pasangkan kata pada ku dengan kata dasarnya!",
      "pasangan": [
        [
          "أُمِّي",
          "أُمٌّ"
        ],
        [
          "جَدِّي",
          "جَدٌّ"
        ],
        [
          "أَبِي",
          "أَبٌ"
        ],
        [
          "أُخْتِي",
          "أُخْتٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "❓",
      "pertanyaan": "Cocokkan kata ber-\"ku\" dengan kata dasarnya!",
      "pasangan": [
        [
          "جَدَّتِي",
          "جَدَّةٌ"
        ],
        [
          "أَخِي",
          "أَخٌ"
        ],
        [
          "أُسْرَتِي",
          "أُسْرَةٌ"
        ],
        [
          "أَبِي",
          "أَبٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "🔤",
      "pertanyaan": "Pasangkan kata untuk laki-laki dengan kata untuk perempuannya!",
      "pasangan": [
        [
          "أَبٌ",
          "أُمٌّ"
        ],
        [
          "اِبْنٌ",
          "بِنْتٌ"
        ],
        [
          "جَدٌّ",
          "جَدَّةٌ"
        ],
        [
          "أَخٌ",
          "أُخْتٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📖",
      "pertanyaan": "Cocokkan anggota keluarga laki-laki dengan pasangan perempuannya!",
      "pasangan": [
        [
          "حَفِيْدٌ",
          "حَفِيْدَةٌ"
        ],
        [
          "عَمٌّ",
          "عَمَّةٌ"
        ],
        [
          "خَالٌ",
          "خَالَةٌ"
        ],
        [
          "جَدٌّ",
          "جَدَّةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "📝",
      "pertanyaan": "Hubungkan kata yang berlawanan jenis kelaminnya!",
      "pasangan": [
        [
          "اِبْنٌ",
          "بِنْتٌ"
        ],
        [
          "أَخٌ",
          "أُخْتٌ"
        ],
        [
          "عَمٌّ",
          "عَمَّةٌ"
        ],
        [
          "أَبٌ",
          "أُمٌّ"
        ],
        [
          "حَفِيْدٌ",
          "حَفِيْدَةٌ"
        ]
      ]
    },
    {
      "jenis": "pasangkan",
      "gambar": "💬",
      "pertanyaan": "Pasangkan saudara ayah dan saudara ibu dengan artinya!",
      "pasangan": [
        [
          "عَمٌّ",
          "paman dari ayah"
        ],
        [
          "عَمَّةٌ",
          "bibi dari ayah"
        ],
        [
          "خَالٌ",
          "paman dari ibu"
        ],
        [
          "خَالَةٌ",
          "bibi dari ibu"
        ]
      ]
    }
  ],
}
