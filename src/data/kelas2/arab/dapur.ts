import type { Modul } from '../../kurikulum'

// Bahasa Arab kelas 2: Di Dapur. Cakupan mengikuti buku pegangan sekolah; semua materi dan soal ditulis sendiri.
export const MODUL_INI: Modul = {
  id: 'k2-arab-dapur',
  judul: 'Di Dapur (فِيْ الْمَطْبَخِ)',
  gambar: '🍳',
  ringkasan: 'Peralatan dapur, makanan dan minuman, pertanyaan مَاذَا تَطْبُخُ / تَطْبُخِيْنَ؟ dan jawaban أَنَا أَطْبُخُ ..., serta percakapan di dapur.',
  materi: [
    'Dapur dalam bahasa Arab adalah مَطْبَخٌ. Di dapur, ibu dan ayah memasak makanan untuk keluarga. Ayo kita kenali benda-benda dan makanan yang ada di sana!',
    'Peralatan dapur yang berjenis mudzakkar (laki-laki): كُوْبٌ (gelas), صَحْنٌ (piring), سِكِّيْنٌ (pisau), تِرْمُوْسٌ (termos), مَوْقِدٌ (kompor), غَازٌ (tabung gas), dan طَبَّاخُ الْأَرُزِّ (penanak nasi). Bahan dapur مِلْحٌ (garam) dan سُكَّرٌ (gula) juga mudzakkar.',
    'Peralatan dapur yang berjenis muannats (perempuan): مِصْفَاةٌ (penyaring), مَقْلَاةٌ (wajan), مِلْعَقَةٌ (sendok), شَوْكَةٌ (garpu), مِغْسَلَةٌ (wastafel), ثَلَّاجَةٌ (kulkas), dan مَزْبَلَةٌ (tempat sampah).',
    'Makanan dan minuman mudzakkar: سَمَكٌ (ikan), رُزٌّ (nasi), لَحْمٌ (daging), خُبْزٌ (roti), كَعْكٌ (kue), عَسَلٌ (madu), شَايٌ (teh), حَلِيْبٌ (susu), dan عَصِيْرٌ (jus). Makanan dan minuman muannats: شَعِيْرِيَّةٌ (mie), عَصِيْدَةٌ (bubur), بَيْضَةٌ (telur), مَعْكَرُوْنَةٌ (pasta), فَاكِهَةٌ (buah), dan قَهْوَةٌ (kopi).',
    'Untuk bertanya kepada orang yang sedang memasak, kita berkata مَاذَا تَطْبُخُ؟ kepada laki-laki dan مَاذَا تَطْبُخِيْنَ؟ kepada perempuan. Artinya "Apa yang sedang kamu masak?". Kata مَاذَا berarti apa.',
    'Cara menjawabnya: أَنَا أَطْبُخُ ... artinya "Saya sedang masak ...". Isi titik-titik dengan nama masakan. Tambahkan ال di depan kata masakan dan ubah harakat akhirnya menjadi fathah. Contoh: أَنَا أَطْبُخُ اللَّحْمَ (Saya sedang masak daging) dan أَنَا أَطْبُخُ الشَّعِيْرِيَّةَ (Saya sedang masak mie).',
    'Dalam percakapan di dapur kita juga memakai هَلْ (apakah), أَيْنَ (di mana), يَا أُمِّيْ (wahai ibuku), يَا أَبِيْ (wahai ayahku), dan طَيِّبٌ (baiklah). Contohnya أَيْنَ الصَّحْنُ؟ dijawab الصَّحْنُ فِي الرَّفِّ (Piringnya di rak). Orang tua memanggil anaknya dengan يَا بِنْتِيْ (wahai putriku) atau يَا اِبْنِيْ (wahai putraku), dan kata رَفٌّ berarti rak. Saat makanan terasa nikmat, kita berkata مَا شَاءَ اللّٰهُ! اللَّحْمُ لَذِيْذٌ! Untuk makanan muannats, لَذِيْذٌ menjadi لَذِيْذَةٌ, misalnya الشَّعِيْرِيَّةُ لَذِيْذَةٌ. Setelah dibantu, ucapkan شُكْرًا dan jawabannya عَفْوًا.',
  ],
  kuis: [
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "أَنَا أَطْبُخُ artinya \"Kamu sedang masak\".",
      jawaban: false,
      pembahasan: "أَنَا artinya saya."
    },
    {
      gambar: "🤔",
      pertanyaan: "Kata عَسَلٌ artinya ...",
      pilihan: [
        "roti",
        "termos",
        "madu",
        "penyaring"
      ],
      jawaban: 2,
      pembahasan: "عَسَلٌ artinya madu."
    },
    {
      gambar: "⭐",
      pertanyaan: "Kulit pisang dan kertas bekas dibuang ke ...",
      pilihan: [
        "مَزْبَلَةٌ",
        "ثَلَّاجَةٌ",
        "مِغْسَلَةٌ",
        "صَحْنٌ"
      ],
      jawaban: 0,
      pembahasan: "مَزْبَلَةٌ artinya tempat sampah."
    },
    {
      gambar: "👂",
      pertanyaan: "Bahasa Arab untuk \"ikan\" adalah ...",
      pilihan: [
        "كُوْبٌ",
        "رُزٌّ",
        "سُكَّرٌ",
        "سَمَكٌ"
      ],
      jawaban: 3,
      pembahasan: "\"ikan\" dalam bahasa Arab adalah سَمَكٌ."
    },
    {
      jenis: "pasangkan",
      gambar: "💬",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "شَايٌ",
          "Teh"
        ],
        [
          "سَمَكٌ",
          "Ikan"
        ],
        [
          "صَحْنٌ",
          "Piring"
        ]
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Kalimat مَاذَا تَطْبُخِيْنَ؟ ditanyakan kepada perempuan.",
      jawaban: true
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar untuk kata مِلْعَقَةٌ!",
      pilihan: [
        "Sendok",
        "Susu",
        "Buah",
        "Mie"
      ],
      ikonPilihan: [
        "🥄",
        "🥛",
        "🍎",
        "🍜"
      ],
      jawaban: 0,
      pembahasan: "مِلْعَقَةٌ artinya sendok."
    },
    {
      jenis: "pasangkan",
      gambar: "🧩",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "مِلْحٌ",
          "Garam"
        ],
        [
          "مَزْبَلَةٌ",
          "Tempat sampah"
        ],
        [
          "طَبَّاخُ الْأَرُزِّ",
          "Penanak nasi"
        ]
      ]
    },
    {
      gambar: "✏️",
      pertanyaan: "Bahasa Arab untuk \"termos\" adalah ...",
      pilihan: [
        "عَصِيْرٌ",
        "حَلِيْبٌ",
        "تِرْمُوْسٌ",
        "كَعْكٌ"
      ],
      jawaban: 2,
      pembahasan: "\"termos\" dalam bahasa Arab adalah تِرْمُوْسٌ."
    },
    {
      jenis: "pasangkan",
      gambar: "📝",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "Wajan",
          "مَقْلَاةٌ"
        ],
        [
          "Teh",
          "شَايٌ"
        ],
        [
          "Jus",
          "عَصِيْرٌ"
        ],
        [
          "Mie",
          "شَعِيْرِيَّةٌ"
        ],
        [
          "Kompor",
          "مَوْقِدٌ"
        ]
      ]
    },
    {
      jenis: "pasangkan",
      gambar: "🧩",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Tabung gas",
          "غَازٌ"
        ],
        [
          "Daging",
          "لَحْمٌ"
        ],
        [
          "Bubur",
          "عَصِيْدَةٌ"
        ],
        [
          "Wastafel",
          "مِغْسَلَةٌ"
        ]
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kalimat مَاذَا تَطْبُخُ؟ ditanyakan kepada perempuan.",
      jawaban: false,
      pembahasan: "مَاذَا تَطْبُخُ؟ ditanyakan kepada laki-laki."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "مَزْبَلَةٌ berarti ....",
      jawaban: [
        "tempat sampah",
        "bak sampah",
        "tong sampah"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "urutkan",
      gambar: "📝",
      pertanyaan: "Urutkan percakapan berikut agar menjadi percakapan yang runtut!",
      langkah: [
        "بِنْتٌ: مَاذَا تَطْبُخِيْنَ يَا أُمِّيْ؟",
        "أُمٌّ: أَنَا أَطْبُخُ الرُّزَّ يَا بِنْتِيْ.",
        "بِنْتٌ: مَا شَاءَ اللّٰهُ! الرُّزُّ لَذِيْذٌ!"
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata عَصِيْرٌ artinya kopi.",
      jawaban: false,
      pembahasan: "عَصِيْرٌ artinya jus. Kopi adalah قَهْوَةٌ."
    },
    {
      gambar: "👀",
      pertanyaan: "Pilih gambar untuk kata سِكِّيْنٌ!",
      pilihan: [
        "Daging",
        "Ikan",
        "Pisau",
        "Buah"
      ],
      ikonPilihan: [
        "🥩",
        "🐟",
        "🔪",
        "🍎"
      ],
      jawaban: 2,
      pembahasan: "سِكِّيْنٌ artinya pisau."
    },
    {
      gambar: "📖",
      pertanyaan: "Piring disimpan di ... (menurut percakapan).",
      pilihan: [
        "kulkas",
        "rak",
        "wastafel",
        "kompor"
      ],
      jawaban: 1,
      pembahasan: "الصَّحْنُ فِي الرَّفِّ artinya piring ada di rak."
    },
    {
      gambar: "✏️",
      pertanyaan: "رُزٌّ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "piring",
        "nasi",
        "teh",
        "mie"
      ],
      jawaban: 1
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kata أَيْنَ dipakai untuk menanyakan tempat.",
      jawaban: true
    },
    {
      gambar: "🎯",
      pertanyaan: "Untuk menyimpan susu agar dingin, kita memakai ...",
      pilihan: [
        "مَقْلَاةٌ",
        "مِلْعَقَةٌ",
        "مَوْقِدٌ",
        "ثَلَّاجَةٌ"
      ],
      jawaban: 3,
      pembahasan: "ثَلَّاجَةٌ artinya kulkas."
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata مِلْحٌ artinya garam.",
      jawaban: true
    },
    {
      gambar: "🧩",
      pertanyaan: "Arti مَاذَا تَطْبُخُ؟ adalah ...",
      pilihan: [
        "Di mana piringnya?",
        "Apa yang sedang kamu (laki-laki) masak?",
        "Apakah kamu mau ambilkan piring?",
        "Apa yang sedang kamu (perempuan) masak?"
      ],
      jawaban: 1,
      pembahasan: "مَاذَا تَطْبُخُ؟ ditanyakan kepada laki-laki."
    },
    {
      gambar: "👀",
      pertanyaan: "Pilih gambar untuk kata شَايٌ!",
      pilihan: [
        "Daging",
        "Teh",
        "Buah",
        "Jus"
      ],
      ikonPilihan: [
        "🥩",
        "🍵",
        "🍎",
        "🧃"
      ],
      jawaban: 1
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kata سَمَكٌ termasuk mudzakkar atau muannats? ....",
      jawaban: [
        "mudzakkar",
        "mudzakar",
        "muzakkar",
        "muzakar",
        "mudhakkar",
        "laki-laki"
      ],
      petunjuk: "Ketik mudzakkar atau muannats",
      pembahasan: "سَمَكٌ termasuk mudzakkar."
    },
    {
      gambar: "💬",
      pertanyaan: "Bahasa Arab untuk \"roti\" adalah ...",
      pilihan: [
        "خُبْزٌ",
        "حَلِيْبٌ",
        "عَصِيْرٌ",
        "صَحْنٌ"
      ],
      jawaban: 0,
      pembahasan: "\"roti\" dalam bahasa Arab adalah خُبْزٌ."
    },
    {
      gambar: "🔤",
      pertanyaan: "Ibu berkata, \"اللَّحْمُ لَذِيْذٌ!\" Kata لَذِيْذٌ artinya ...",
      pilihan: [
        "panas",
        "asin",
        "mahal",
        "lezat"
      ],
      jawaban: 3
    },
    {
      gambar: "🧩",
      pertanyaan: "Ibu memasak nasi dengan alat yang bernama ...",
      pilihan: [
        "مِصْفَاةٌ",
        "طَبَّاخُ الْأَرُزِّ",
        "سِكِّيْنٌ",
        "تِرْمُوْسٌ"
      ],
      jawaban: 1,
      pembahasan: "طَبَّاخُ الْأَرُزِّ artinya penanak nasi."
    },
    {
      gambar: "🎯",
      pertanyaan: "Bahasa Arab untuk \"telur\" adalah ...",
      pilihan: [
        "بَيْضَةٌ",
        "مَقْلَاةٌ",
        "قَهْوَةٌ",
        "مِلْعَقَةٌ"
      ],
      jawaban: 0,
      pembahasan: "\"telur\" dalam bahasa Arab adalah بَيْضَةٌ."
    },
    {
      gambar: "📝",
      pertanyaan: "Kata مَاذَا artinya ...",
      pilihan: [
        "apa",
        "di mana",
        "apakah",
        "terima kasih"
      ],
      jawaban: 0
    },
    {
      gambar: "🎯",
      pertanyaan: "ثَلَّاجَةٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "gula",
        "tempat sampah",
        "kulkas",
        "kompor"
      ],
      jawaban: 2,
      pembahasan: "ثَلَّاجَةٌ artinya kulkas."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kata أَطْبُخُ pada kalimat أَنَا أَطْبُخُ artinya saya sedang ....",
      jawaban: [
        "masak",
        "memasak"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "🧠",
      pertanyaan: "Kata طَبَّاخُ الْأَرُزِّ artinya ...",
      pilihan: [
        "wajan",
        "mie",
        "penanak nasi",
        "teh"
      ],
      jawaban: 2,
      pembahasan: "طَبَّاخُ الْأَرُزِّ artinya penanak nasi."
    },
    {
      gambar: "📝",
      pertanyaan: "Kata yang BUKAN alat dapur adalah ...",
      pilihan: [
        "صَحْنٌ",
        "كُوْبٌ",
        "خُبْزٌ",
        "مِلْعَقَةٌ"
      ],
      jawaban: 2,
      pembahasan: "خُبْزٌ artinya roti, yaitu makanan."
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "Kata ثَلَّاجَةٌ termasuk مُؤَنَّثٌ (perempuan).",
      jawaban: true
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Saat menjawab, kata masakan diberi ال di depannya, misalnya اللَّحْمَ.",
      jawaban: true
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "Kata مَوْقِدٌ artinya wajan.",
      jawaban: false,
      pembahasan: "مَوْقِدٌ artinya kompor. Wajan adalah مَقْلَاةٌ."
    },
    {
      jenis: "urutkan",
      gambar: "👂",
      pertanyaan: "Susunlah percakapan ayah dan putra di dapur berikut dengan urutan yang benar!",
      langkah: [
        "اِبْنٌ: أَيْنَ الْمِصْفَاةُ؟",
        "أَبٌ: الْمِصْفَاةُ فِي الرَّفِّ.",
        "اِبْنٌ: طَيِّبٌ، هٰذِهِ مِصْفَاتُكَ يَا أَبِيْ.",
        "أَبٌ: شُكْرًا."
      ]
    },
    {
      jenis: "pasangkan",
      gambar: "📚",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Roti",
          "خُبْزٌ"
        ],
        [
          "Tabung gas",
          "غَازٌ"
        ],
        [
          "Kompor",
          "مَوْقِدٌ"
        ]
      ]
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Pertanyaan مَاذَا تَطْبُخِيْنَ؟ ditujukan kepada seorang ....",
      jawaban: [
        "perempuan",
        "wanita",
        "ibu",
        "putri",
        "anak perempuan",
        "cewek"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "⭐",
      pertanyaan: "Kata قَهْوَةٌ artinya ...",
      pilihan: [
        "buah",
        "tabung gas",
        "kopi",
        "gelas"
      ],
      jawaban: 2,
      pembahasan: "قَهْوَةٌ artinya kopi."
    },
    {
      jenis: "urutkan",
      gambar: "📚",
      pertanyaan: "Susunlah percakapan ibu dan putri di dapur berikut dengan urutan yang benar!",
      langkah: [
        "أُمٌّ: هَلْ تَأْخُذِيْنَ صَحْنًا لِيْ؟",
        "بِنْتٌ: أَيْنَ الصَّحْنُ؟",
        "أُمٌّ: الصَّحْنُ فِي الرَّفِّ."
      ],
      pembahasan: "Ibu meminta tolong lebih dulu, lalu putri bertanya di mana piringnya, dan ibu menjawabnya."
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Kata مَاذَا artinya \"di mana\".",
      jawaban: false,
      pembahasan: "مَاذَا artinya apa. Di mana adalah أَيْنَ."
    },
    {
      gambar: "🎯",
      pertanyaan: "Ucapan مَا شَاءَ اللّٰهُ kita katakan saat ...",
      pilihan: [
        "kagum pada sesuatu yang baik",
        "meminta maaf",
        "berpamitan",
        "merasa marah"
      ],
      jawaban: 0
    },
    {
      gambar: "❓",
      pertanyaan: "Arti kata مَوْقِدٌ adalah ...",
      pilihan: [
        "jus",
        "kopi",
        "sendok",
        "kompor"
      ],
      jawaban: 3
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata مَقْلَاةٌ!",
      pilihan: [
        "Jus",
        "Susu",
        "Bubur",
        "Wajan"
      ],
      ikonPilihan: [
        "🧃",
        "🥛",
        "🥣",
        "🍳"
      ],
      jawaban: 3
    },
    {
      jenis: "pasangkan",
      gambar: "💬",
      pertanyaan: "Pasangkan ungkapan Arab dengan artinya!",
      pasangan: [
        [
          "شُكْرًا",
          "Terima kasih"
        ],
        [
          "عَفْوًا",
          "Sama-sama"
        ],
        [
          "طَيِّبٌ",
          "Baiklah"
        ],
        [
          "لَذِيْذٌ",
          "Lezat"
        ],
        [
          "مَا شَاءَ اللّٰهُ",
          "Masyaallah"
        ]
      ]
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata عَصِيْرٌ!",
      pilihan: [
        "Roti",
        "Telur",
        "Jus",
        "Sendok"
      ],
      ikonPilihan: [
        "🍞",
        "🥚",
        "🧃",
        "🥄"
      ],
      jawaban: 2,
      pembahasan: "عَصِيْرٌ artinya jus."
    },
    {
      gambar: "📚",
      pertanyaan: "Putri bertanya, \"مَاذَا تَطْبُخِيْنَ يَا أُمِّيْ؟\" Jawaban ibu yang tepat adalah ...",
      pilihan: [
        "أَنَا أَطْبُخُ السَّمَكَ",
        "الصَّحْنُ فِي الرَّفِّ",
        "شُكْرًا يَا بِنْتِيْ",
        "أَيْنَ الْمِصْفَاةُ؟"
      ],
      jawaban: 0
    },
    {
      gambar: "📝",
      pertanyaan: "Pasangan kata yang sama-sama penambah rasa pada masakan adalah ...",
      pilihan: [
        "صَحْنٌ dan كُوْبٌ",
        "مِلْحٌ dan سُكَّرٌ",
        "ثَلَّاجَةٌ dan مَوْقِدٌ",
        "لَحْمٌ dan سَمَكٌ"
      ],
      jawaban: 1,
      pembahasan: "مِلْحٌ artinya garam dan سُكَّرٌ artinya gula."
    },
    {
      jenis: "pasangkan",
      gambar: "📚",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "مِلْعَقَةٌ",
          "Sendok"
        ],
        [
          "بَيْضَةٌ",
          "Telur"
        ],
        [
          "حَلِيْبٌ",
          "Susu"
        ],
        [
          "غَازٌ",
          "Tabung gas"
        ],
        [
          "مَزْبَلَةٌ",
          "Tempat sampah"
        ]
      ]
    },
    {
      gambar: "💬",
      pertanyaan: "Ali bertanya, \"مَاذَا تَطْبُخُ يَا أَبِيْ؟\" Ali berbicara dengan ...",
      pilihan: [
        "ibunya",
        "kakaknya",
        "gurunya",
        "ayahnya"
      ],
      jawaban: 3,
      pembahasan: "يَا أَبِيْ artinya wahai ayahku."
    },
    {
      gambar: "👀",
      pertanyaan: "Pilih gambar untuk kata حَلِيْبٌ!",
      pilihan: [
        "Nasi",
        "Susu",
        "Jus",
        "Piring"
      ],
      ikonPilihan: [
        "🍚",
        "🥛",
        "🧃",
        "🍽️"
      ],
      jawaban: 1
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata قَهْوَةٌ!",
      pilihan: [
        "Kopi",
        "Tempat sampah",
        "Buah",
        "Roti"
      ],
      ikonPilihan: [
        "☕",
        "🗑️",
        "🍎",
        "🍞"
      ],
      jawaban: 0,
      pembahasan: "قَهْوَةٌ artinya kopi."
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata رُزٌّ!",
      pilihan: [
        "Pisau",
        "Daging",
        "Piring",
        "Nasi"
      ],
      ikonPilihan: [
        "🔪",
        "🥩",
        "🍽️",
        "🍚"
      ],
      jawaban: 3
    },
    {
      jenis: "urutkan",
      gambar: "🔎",
      pertanyaan: "Susunlah percakapan ayah dan putra di dapur berikut dengan urutan yang benar!",
      langkah: [
        "أَبٌ: أَنَا أَطْبُخُ الشَّعِيْرِيَّةَ يَا اِبْنِيْ.",
        "اِبْنٌ: مَا شَاءَ اللّٰهُ! الشَّعِيْرِيَّةُ لَذِيْذَةٌ!",
        "أَبٌ: هَلْ تَأْخُذُ مِصْفَاةً لِيْ؟",
        "اِبْنٌ: أَيْنَ الْمِصْفَاةُ؟"
      ]
    },
    {
      jenis: "urutkan",
      gambar: "🧩",
      pertanyaan: "Urutkan percakapan berikut agar menjadi percakapan yang runtut!",
      langkah: [
        "أُمٌّ: هَلْ تَأْخُذِيْنَ بَيْضَةً لِيْ؟",
        "بِنْتٌ: أَيْنَ الْبَيْضَةُ؟",
        "أُمٌّ: الْبَيْضَةُ فِي الثَّلَّاجَةِ.",
        "بِنْتٌ: طَيِّبٌ يَا أُمِّيْ."
      ]
    },
    {
      gambar: "🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ الْعَصِيْدَةَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Mie",
        "Bubur",
        "Ikan",
        "Kue"
      ],
      ikonPilihan: [
        "🍜",
        "🥣",
        "🐟",
        "🍰"
      ],
      jawaban: 1,
      pembahasan: "الْعَصِيْدَةَ adalah bubur."
    },
    {
      jenis: "pasangkan",
      gambar: "🔎",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Piring",
          "صَحْنٌ"
        ],
        [
          "Ikan",
          "سَمَكٌ"
        ],
        [
          "Tabung gas",
          "غَازٌ"
        ],
        [
          "Bubur",
          "عَصِيْدَةٌ"
        ]
      ]
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Dalam bahasa Indonesia, ثَلَّاجَةٌ artinya ....",
      jawaban: [
        "kulkas",
        "lemari es",
        "lemari pendingin"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      gambar: "🎯",
      pertanyaan: "Bahasa Arab untuk \"susu\" adalah ...",
      pilihan: [
        "سُكَّرٌ",
        "كُوْبٌ",
        "عَصِيْرٌ",
        "حَلِيْبٌ"
      ],
      jawaban: 3,
      pembahasan: "\"susu\" dalam bahasa Arab adalah حَلِيْبٌ."
    },
    {
      jenis: "pasangkan",
      gambar: "📚",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "ثَلَّاجَةٌ",
          "Kulkas"
        ],
        [
          "طَبَّاخُ الْأَرُزِّ",
          "Penanak nasi"
        ],
        [
          "عَصِيْرٌ",
          "Jus"
        ],
        [
          "مَعْكَرُوْنَةٌ",
          "Pasta"
        ]
      ]
    },
    {
      jenis: "pasangkan",
      gambar: "🔤",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Jus",
          "عَصِيْرٌ"
        ],
        [
          "Kue",
          "كَعْكٌ"
        ],
        [
          "Madu",
          "عَسَلٌ"
        ]
      ]
    },
    {
      gambar: "👩‍🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ الْبَيْضَةَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Pasta",
        "Kue",
        "Telur",
        "Ikan"
      ],
      ikonPilihan: [
        "🍝",
        "🍰",
        "🥚",
        "🐟"
      ],
      jawaban: 2,
      pembahasan: "الْبَيْضَةَ adalah telur."
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kata سَمَكٌ termasuk مُذَكَّرٌ (laki-laki).",
      jawaban: true
    },
    {
      gambar: "🧠",
      pertanyaan: "غَازٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "tabung gas",
        "daging",
        "kue",
        "telur"
      ],
      jawaban: 0,
      pembahasan: "غَازٌ artinya tabung gas."
    },
    {
      jenis: "pasangkan",
      gambar: "✏️",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "حَلِيْبٌ",
          "Susu"
        ],
        [
          "عَصِيْرٌ",
          "Jus"
        ],
        [
          "كُوْبٌ",
          "Gelas"
        ],
        [
          "مَزْبَلَةٌ",
          "Tempat sampah"
        ]
      ]
    },
    {
      jenis: "pasangkan",
      gambar: "🎯",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "Kopi",
          "قَهْوَةٌ"
        ],
        [
          "Mie",
          "شَعِيْرِيَّةٌ"
        ],
        [
          "Sendok",
          "مِلْعَقَةٌ"
        ],
        [
          "Pisau",
          "سِكِّيْنٌ"
        ]
      ]
    },
    {
      gambar: "🧠",
      pertanyaan: "Kata طَيِّبٌ pada percakapan artinya ...",
      pilihan: [
        "lezat",
        "sama-sama",
        "baiklah",
        "di mana"
      ],
      jawaban: 2
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata بَيْضَةٌ artinya telur.",
      jawaban: true
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kakak berkata, \"أَنَا أَطْبُخُ السَّمَكَ.\" Kakak sedang memasak ....",
      jawaban: [
        "ikan"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "📖",
      pertanyaan: "Arti kata شَايٌ adalah ...",
      pilihan: [
        "jus",
        "kopi",
        "sendok",
        "teh"
      ],
      jawaban: 3
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Tuliskan arti مَقْلَاةٌ: ....",
      jawaban: [
        "wajan",
        "penggorengan",
        "kuali"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "pasangkan",
      gambar: "🤔",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Jus",
          "عَصِيْرٌ"
        ],
        [
          "Bubur",
          "عَصِيْدَةٌ"
        ],
        [
          "Susu",
          "حَلِيْبٌ"
        ]
      ]
    },
    {
      gambar: "📖",
      pertanyaan: "Arti kata مَقْلَاةٌ adalah ...",
      pilihan: [
        "roti",
        "garpu",
        "wajan",
        "pisau"
      ],
      jawaban: 2,
      pembahasan: "مَقْلَاةٌ artinya wajan."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Adik berkata, \"أَنَا أَطْبُخُ الْبَيْضَةَ.\" Adik sedang memasak ....",
      jawaban: [
        "telur"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "👀",
      pertanyaan: "Pilih gambar untuk kata شَعِيْرِيَّةٌ!",
      pilihan: [
        "Ikan",
        "Pisau",
        "Madu",
        "Mie"
      ],
      ikonPilihan: [
        "🐟",
        "🔪",
        "🍯",
        "🍜"
      ],
      jawaban: 3
    },
    {
      gambar: "🤔",
      pertanyaan: "Kalimat مَاذَا تَطْبُخِيْنَ؟ ditanyakan kepada ...",
      pilihan: [
        "seorang laki-laki",
        "teman-teman semua",
        "seorang perempuan",
        "diri sendiri"
      ],
      jawaban: 2,
      pembahasan: "Akhiran ـِيْنَ pada تَطْبُخِيْنَ dipakai untuk perempuan."
    },
    {
      gambar: "🔎",
      pertanyaan: "حَلِيْبٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "tempat sampah",
        "kulkas",
        "garpu",
        "susu"
      ],
      jawaban: 3
    },
    {
      gambar: "🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ اللَّحْمَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Roti",
        "Daging",
        "Kue",
        "Buah"
      ],
      ikonPilihan: [
        "🍞",
        "🥩",
        "🍰",
        "🍎"
      ],
      jawaban: 1,
      pembahasan: "اللَّحْمَ adalah daging."
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "Kata مِصْفَاةٌ artinya penyaring.",
      jawaban: true
    },
    {
      gambar: "👩‍🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ الرُّزَّ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Mie",
        "Daging",
        "Ikan",
        "Nasi"
      ],
      ikonPilihan: [
        "🍜",
        "🥩",
        "🐟",
        "🍚"
      ],
      jawaban: 3,
      pembahasan: "الرُّزَّ adalah nasi."
    },
    {
      gambar: "👩‍🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ الْمَعْكَرُوْنَةَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Buah",
        "Ikan",
        "Nasi",
        "Pasta"
      ],
      ikonPilihan: [
        "🍎",
        "🐟",
        "🍚",
        "🍝"
      ],
      jawaban: 3,
      pembahasan: "الْمَعْكَرُوْنَةَ adalah pasta."
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata عَصِيْدَةٌ!",
      pilihan: [
        "Bubur",
        "Roti",
        "Susu",
        "Telur"
      ],
      ikonPilihan: [
        "🥣",
        "🍞",
        "🥛",
        "🥚"
      ],
      jawaban: 0,
      pembahasan: "عَصِيْدَةٌ artinya bubur."
    },
    {
      gambar: "🗣️",
      pertanyaan: "Kata بَيْضَةٌ artinya ...",
      pilihan: [
        "penyaring",
        "kulkas",
        "pisau",
        "telur"
      ],
      jawaban: 3
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata كَعْكٌ!",
      pilihan: [
        "Kue",
        "Mie",
        "Tempat sampah",
        "Roti"
      ],
      ikonPilihan: [
        "🍰",
        "🍜",
        "🗑️",
        "🍞"
      ],
      jawaban: 0,
      pembahasan: "كَعْكٌ artinya kue."
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Kata مِلْعَقَةٌ termasuk مُؤَنَّثٌ (perempuan).",
      jawaban: true
    },
    {
      jenis: "urutkan",
      gambar: "❓",
      pertanyaan: "Susunlah percakapan ayah dan putra di dapur berikut dengan urutan yang benar!",
      langkah: [
        "اِبْنٌ: طَيِّبٌ، هٰذِهِ مِصْفَاتُكَ يَا أَبِيْ.",
        "أَبٌ: شُكْرًا.",
        "اِبْنٌ: عَفْوًا."
      ]
    },
    {
      gambar: "🔤",
      pertanyaan: "Kata yang termasuk مُؤَنَّثٌ adalah ...",
      pilihan: [
        "حَلِيْبٌ",
        "عَسَلٌ",
        "مَعْكَرُوْنَةٌ",
        "تِرْمُوْسٌ"
      ],
      jawaban: 2,
      pembahasan: "مَعْكَرُوْنَةٌ termasuk muannats (arti: pasta)."
    },
    {
      gambar: "📚",
      pertanyaan: "Kata مَزْبَلَةٌ artinya ...",
      pilihan: [
        "penanak nasi",
        "nasi",
        "jus",
        "tempat sampah"
      ],
      jawaban: 3
    },
    {
      gambar: "🧩",
      pertanyaan: "Untuk mencuci piring, kita pergi ke ...",
      pilihan: [
        "ثَلَّاجَةٌ",
        "مَوْقِدٌ",
        "مِغْسَلَةٌ",
        "مَزْبَلَةٌ"
      ],
      jawaban: 2,
      pembahasan: "مِغْسَلَةٌ artinya wastafel."
    },
    {
      gambar: "💬",
      pertanyaan: "Di antara kata berikut, yang mudzakkar adalah ...",
      pilihan: [
        "ثَلَّاجَةٌ",
        "شَعِيْرِيَّةٌ",
        "صَحْنٌ",
        "عَصِيْدَةٌ"
      ],
      jawaban: 2,
      pembahasan: "صَحْنٌ termasuk mudzakkar (arti: piring)."
    },
    {
      gambar: "🎯",
      pertanyaan: "Ayah memotong daging dengan ...",
      pilihan: [
        "كُوْبٌ",
        "مِلْعَقَةٌ",
        "سِكِّيْنٌ",
        "شَوْكَةٌ"
      ],
      jawaban: 2
    },
    {
      gambar: "📝",
      pertanyaan: "Ayah berkata, \"شُكْرًا.\" Jawaban yang sopan adalah ...",
      pilihan: [
        "أَيْنَ الصَّحْنُ؟",
        "مَاذَا تَطْبُخُ؟",
        "أَنَا أَطْبُخُ",
        "عَفْوًا"
      ],
      jawaban: 3,
      pembahasan: "عَفْوًا artinya sama-sama."
    },
    {
      jenis: "pasangkan",
      gambar: "🔤",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "مِلْحٌ",
          "Garam"
        ],
        [
          "فَاكِهَةٌ",
          "Buah"
        ],
        [
          "طَبَّاخُ الْأَرُزِّ",
          "Penanak nasi"
        ],
        [
          "رُزٌّ",
          "Nasi"
        ]
      ]
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata عَسَلٌ!",
      pilihan: [
        "Madu",
        "Piring",
        "Daging",
        "Sendok"
      ],
      ikonPilihan: [
        "🍯",
        "🍽️",
        "🥩",
        "🥄"
      ],
      jawaban: 0,
      pembahasan: "عَسَلٌ artinya madu."
    },
    {
      jenis: "urutkan",
      gambar: "🧩",
      pertanyaan: "Susunlah percakapan ayah dan putra di dapur berikut dengan urutan yang benar!",
      langkah: [
        "اِبْنٌ: مَاذَا تَطْبُخُ يَا أَبِيْ؟",
        "أَبٌ: أَنَا أَطْبُخُ الشَّعِيْرِيَّةَ يَا اِبْنِيْ.",
        "اِبْنٌ: مَا شَاءَ اللّٰهُ! الشَّعِيْرِيَّةُ لَذِيْذَةٌ!",
        "أَبٌ: هَلْ تَأْخُذُ مِصْفَاةً لِيْ؟"
      ]
    },
    {
      gambar: "📖",
      pertanyaan: "Kata لَحْمٌ artinya ...",
      pilihan: [
        "pisau",
        "daging",
        "wastafel",
        "kulkas"
      ],
      jawaban: 1
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kata كُوْبٌ termasuk mudzakkar atau muannats? ....",
      jawaban: [
        "mudzakkar",
        "mudzakar",
        "muzakkar",
        "muzakar",
        "mudhakkar",
        "laki-laki"
      ],
      petunjuk: "Ketik mudzakkar atau muannats",
      pembahasan: "كُوْبٌ termasuk mudzakkar."
    },
    {
      gambar: "📖",
      pertanyaan: "خُبْزٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "roti",
        "mie",
        "gelas",
        "sendok"
      ],
      jawaban: 0,
      pembahasan: "خُبْزٌ artinya roti."
    },
    {
      gambar: "✏️",
      pertanyaan: "Kata أَطْبُخُ artinya ...",
      pilihan: [
        "saya ambil",
        "di mana",
        "saya sedang masak",
        "terima kasih"
      ],
      jawaban: 2
    },
    {
      gambar: "🧠",
      pertanyaan: "Kata yang termasuk مُذَكَّرٌ adalah ...",
      pilihan: [
        "مَعْكَرُوْنَةٌ",
        "غَازٌ",
        "شَعِيْرِيَّةٌ",
        "قَهْوَةٌ"
      ],
      jawaban: 1,
      pembahasan: "غَازٌ termasuk mudzakkar (arti: tabung gas)."
    },
    {
      jenis: "urutkan",
      gambar: "💬",
      pertanyaan: "Susunlah percakapan ayah dan putra di dapur berikut dengan urutan yang benar!",
      langkah: [
        "أَبٌ: هَلْ تَأْخُذُ مِصْفَاةً لِيْ؟",
        "اِبْنٌ: أَيْنَ الْمِصْفَاةُ؟",
        "أَبٌ: الْمِصْفَاةُ فِي الرَّفِّ."
      ]
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Setelah seseorang berkata شُكْرًا, kita menjawab عَفْوًا yang artinya ....",
      jawaban: [
        "sama-sama",
        "sama sama"
      ],
      petunjuk: "Ketik jawabannya"
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata خُبْزٌ!",
      pilihan: [
        "Madu",
        "Bubur",
        "Roti",
        "Susu"
      ],
      ikonPilihan: [
        "🍯",
        "🥣",
        "🍞",
        "🥛"
      ],
      jawaban: 2,
      pembahasan: "خُبْزٌ artinya roti."
    },
    {
      gambar: "🎯",
      pertanyaan: "Kata أَنَا artinya ...",
      pilihan: [
        "kamu",
        "apa",
        "di mana",
        "saya"
      ],
      jawaban: 3
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Dalam bahasa Indonesia, صَحْنٌ artinya ....",
      jawaban: [
        "piring"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "الْمِصْفَاةُ فِي الرَّفِّ artinya \"Penyaringnya ada di rak\".",
      jawaban: true
    },
    {
      gambar: "🎯",
      pertanyaan: "Kata عَصِيْرٌ artinya ...",
      pilihan: [
        "jus",
        "penanak nasi",
        "kopi",
        "nasi"
      ],
      jawaban: 0,
      pembahasan: "عَصِيْرٌ artinya jus."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "عَصِيْرٌ berarti ....",
      jawaban: [
        "jus",
        "sari buah"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      gambar: "👩‍🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ الشَّعِيْرِيَّةَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Mie",
        "Ikan",
        "Kue",
        "Bubur"
      ],
      ikonPilihan: [
        "🍜",
        "🐟",
        "🍰",
        "🥣"
      ],
      jawaban: 0,
      pembahasan: "الشَّعِيْرِيَّةَ adalah mie."
    },
    {
      jenis: "pasangkan",
      gambar: "👂",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "لَحْمٌ",
          "Daging"
        ],
        [
          "حَلِيْبٌ",
          "Susu"
        ],
        [
          "عَصِيْرٌ",
          "Jus"
        ],
        [
          "عَسَلٌ",
          "Madu"
        ]
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata ثَلَّاجَةٌ artinya kulkas.",
      jawaban: true
    },
    {
      gambar: "📝",
      pertanyaan: "Pilih kata yang berjenis مُؤَنَّثٌ (perempuan)!",
      pilihan: [
        "فَاكِهَةٌ",
        "صَحْنٌ",
        "لَحْمٌ",
        "تِرْمُوْسٌ"
      ],
      jawaban: 0,
      pembahasan: "فَاكِهَةٌ termasuk muannats (arti: buah)."
    },
    {
      jenis: "pasangkan",
      gambar: "👂",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Nasi",
          "رُزٌّ"
        ],
        [
          "Kompor",
          "مَوْقِدٌ"
        ],
        [
          "Pasta",
          "مَعْكَرُوْنَةٌ"
        ],
        [
          "Sendok",
          "مِلْعَقَةٌ"
        ]
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kata شَايٌ termasuk مُؤَنَّثٌ (perempuan).",
      jawaban: false,
      pembahasan: "شَايٌ termasuk mudzakkar."
    },
    {
      gambar: "📝",
      pertanyaan: "عَصِيْدَةٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "daging",
        "termos",
        "bubur",
        "kue"
      ],
      jawaban: 2,
      pembahasan: "عَصِيْدَةٌ artinya bubur."
    },
    {
      gambar: "🔎",
      pertanyaan: "Ibu menggoreng telur di ...",
      pilihan: [
        "مِغْسَلَةٌ",
        "تِرْمُوْسٌ",
        "ثَلَّاجَةٌ",
        "مَقْلَاةٌ"
      ],
      jawaban: 3
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Dalam bahasa Indonesia, مِصْفَاةٌ artinya ....",
      jawaban: [
        "penyaring",
        "saringan",
        "tapisan"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Tuliskan arti شَوْكَةٌ: ....",
      jawaban: [
        "garpu"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "urutkan",
      gambar: "💬",
      pertanyaan: "Urutkan percakapan berikut agar menjadi percakapan yang runtut!",
      langkah: [
        "أُمٌّ: هَلْ تَأْخُذِيْنَ كُوْبًا لِيْ؟",
        "بِنْتٌ: أَيْنَ الْكُوْبُ؟",
        "أُمٌّ: الْكُوْبُ فِي الرَّفِّ.",
        "بِنْتٌ: طَيِّبٌ يَا أُمِّيْ."
      ]
    },
    {
      gambar: "🧠",
      pertanyaan: "Kata هَلْ dipakai untuk memulai pertanyaan yang artinya ...",
      pilihan: [
        "apa",
        "di mana",
        "apakah",
        "siapa"
      ],
      jawaban: 2
    },
    {
      jenis: "pasangkan",
      gambar: "📝",
      pertanyaan: "Pasangkan kalimat Arab dengan artinya!",
      pasangan: [
        [
          "مَاذَا تَطْبُخُ؟",
          "Apa yang sedang kamu (laki-laki) masak?"
        ],
        [
          "مَاذَا تَطْبُخِيْنَ؟",
          "Apa yang sedang kamu (perempuan) masak?"
        ],
        [
          "أَنَا أَطْبُخُ",
          "Saya sedang masak"
        ],
        [
          "أَيْنَ الصَّحْنُ؟",
          "Di mana piringnya?"
        ]
      ]
    },
    {
      jenis: "urutkan",
      gambar: "❓",
      pertanyaan: "Urutkan percakapan berikut agar menjadi percakapan yang runtut!",
      langkah: [
        "أَبٌ: هَلْ تَأْخُذُ سُكَّرًا لِيْ؟",
        "اِبْنٌ: أَيْنَ السُّكَّرُ؟",
        "أَبٌ: السُّكَّرُ فِي الرَّفِّ.",
        "اِبْنٌ: طَيِّبٌ يَا أَبِيْ.",
        "أَبٌ: شُكْرًا."
      ]
    },
    {
      gambar: "📝",
      pertanyaan: "Kata yang termasuk makanan (bukan minuman) adalah ...",
      pilihan: [
        "شَايٌ",
        "خُبْزٌ",
        "عَصِيْرٌ",
        "قَهْوَةٌ"
      ],
      jawaban: 1
    },
    {
      jenis: "pasangkan",
      gambar: "🗣️",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Kompor",
          "مَوْقِدٌ"
        ],
        [
          "Gelas",
          "كُوْبٌ"
        ],
        [
          "Garpu",
          "شَوْكَةٌ"
        ],
        [
          "Kue",
          "كَعْكٌ"
        ]
      ]
    },
    {
      jenis: "urutkan",
      gambar: "🔎",
      pertanyaan: "Susunlah percakapan ibu dan putri di dapur berikut dengan urutan yang benar!",
      langkah: [
        "أُمٌّ: أَنَا أَطْبُخُ اللَّحْمَ يَا بِنْتِيْ.",
        "بِنْتٌ: مَا شَاءَ اللّٰهُ! اللَّحْمُ لَذِيْذٌ!",
        "أُمٌّ: هَلْ تَأْخُذِيْنَ صَحْنًا لِيْ؟",
        "بِنْتٌ: أَيْنَ الصَّحْنُ؟",
        "أُمٌّ: الصَّحْنُ فِي الرَّفِّ."
      ],
      pembahasan: "Ibu menyebut masakannya, putri memuji, lalu ibu meminta tolong. Putri bertanya di mana piringnya, baru ibu menjawab."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ اللَّحْمَ.\" Ibu sedang memasak ....",
      jawaban: [
        "daging"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata فَاكِهَةٌ!",
      pilihan: [
        "Pisau",
        "Wajan",
        "Mie",
        "Buah"
      ],
      ikonPilihan: [
        "🔪",
        "🍳",
        "🍜",
        "🍎"
      ],
      jawaban: 3
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata قَهْوَةٌ termasuk مُذَكَّرٌ (laki-laki).",
      jawaban: false,
      pembahasan: "قَهْوَةٌ artinya kopi dan termasuk muannats."
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "أَنَا أَطْبُخُ artinya \"Saya sedang masak\".",
      jawaban: true
    },
    {
      jenis: "pasangkan",
      gambar: "✏️",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "طَبَّاخُ الْأَرُزِّ",
          "Penanak nasi"
        ],
        [
          "عَصِيْرٌ",
          "Jus"
        ],
        [
          "سِكِّيْنٌ",
          "Pisau"
        ],
        [
          "مَوْقِدٌ",
          "Kompor"
        ],
        [
          "مِصْفَاةٌ",
          "Penyaring"
        ]
      ]
    },
    {
      gambar: "🤔",
      pertanyaan: "Arti kata سَمَكٌ adalah ...",
      pilihan: [
        "ikan",
        "garpu",
        "gula",
        "sendok"
      ],
      jawaban: 0,
      pembahasan: "سَمَكٌ artinya ikan."
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "عَفْوًا artinya \"terima kasih\".",
      jawaban: false,
      pembahasan: "عَفْوًا artinya sama-sama. Terima kasih adalah شُكْرًا."
    },
    {
      gambar: "💬",
      pertanyaan: "Kata سُكَّرٌ artinya ...",
      pilihan: [
        "ikan",
        "penanak nasi",
        "roti",
        "gula"
      ],
      jawaban: 3
    },
    {
      jenis: "pasangkan",
      gambar: "🔤",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Teh",
          "شَايٌ"
        ],
        [
          "Daging",
          "لَحْمٌ"
        ],
        [
          "Gelas",
          "كُوْبٌ"
        ],
        [
          "Kue",
          "كَعْكٌ"
        ],
        [
          "Pasta",
          "مَعْكَرُوْنَةٌ"
        ]
      ]
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata مَزْبَلَةٌ!",
      pilihan: [
        "Roti",
        "Tempat sampah",
        "Kopi",
        "Bubur"
      ],
      ikonPilihan: [
        "🍞",
        "🗑️",
        "☕",
        "🥣"
      ],
      jawaban: 1
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar yang termasuk minuman panas!",
      pilihan: [
        "Roti",
        "Kopi",
        "Daging",
        "Ikan"
      ],
      ikonPilihan: [
        "🍞",
        "☕",
        "🥩",
        "🐟"
      ],
      jawaban: 1
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Pada أَنَا أَطْبُخُ اللَّحْمَ, harakat akhir kata اللَّحْمَ diubah menjadi dammah.",
      jawaban: false,
      pembahasan: "Harakat akhirnya diubah menjadi fathah (ـَ), sehingga dibaca اللَّحْمَ."
    },
    {
      gambar: "🤔",
      pertanyaan: "مِلْحٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "kopi",
        "jus",
        "garam",
        "ikan"
      ],
      jawaban: 2,
      pembahasan: "مِلْحٌ artinya garam."
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kata كُوْبٌ termasuk مُؤَنَّثٌ (perempuan).",
      jawaban: false,
      pembahasan: "كُوْبٌ termasuk mudzakkar."
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar untuk kata مَعْكَرُوْنَةٌ!",
      pilihan: [
        "Jus",
        "Pisau",
        "Pasta",
        "Madu"
      ],
      ikonPilihan: [
        "🧃",
        "🔪",
        "🍝",
        "🍯"
      ],
      jawaban: 2,
      pembahasan: "مَعْكَرُوْنَةٌ artinya pasta."
    },
    {
      gambar: "✏️",
      pertanyaan: "Kata yang BUKAN makanan atau minuman adalah ...",
      pilihan: [
        "غَازٌ",
        "كَعْكٌ",
        "عَسَلٌ",
        "قَهْوَةٌ"
      ],
      jawaban: 0,
      pembahasan: "غَازٌ artinya tabung gas."
    },
    {
      jenis: "pasangkan",
      gambar: "📝",
      pertanyaan: "Pasangkan kata tanya dengan artinya!",
      pasangan: [
        [
          "مَاذَا",
          "Apa"
        ],
        [
          "أَيْنَ",
          "Di mana"
        ],
        [
          "هَلْ",
          "Apakah"
        ]
      ]
    },
    {
      gambar: "🔤",
      pertanyaan: "Arti يَا أُمِّيْ adalah ...",
      pilihan: [
        "wahai ayahku",
        "wahai ibuku",
        "wahai putriku",
        "wahai putraku"
      ],
      jawaban: 1
    },
    {
      jenis: "pasangkan",
      gambar: "❓",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "مِصْفَاةٌ",
          "Penyaring"
        ],
        [
          "تِرْمُوْسٌ",
          "Termos"
        ],
        [
          "مَعْكَرُوْنَةٌ",
          "Pasta"
        ],
        [
          "مِغْسَلَةٌ",
          "Wastafel"
        ]
      ]
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Ayah berkata, \"أَنَا أَطْبُخُ الشَّعِيْرِيَّةَ.\" Ayah sedang memasak ....",
      jawaban: [
        "mie",
        "mi"
      ],
      petunjuk: "Ketik satu kata"
    },
    {
      gambar: "📖",
      pertanyaan: "Arti kata شَعِيْرِيَّةٌ adalah ...",
      pilihan: [
        "gelas",
        "mie",
        "garam",
        "garpu"
      ],
      jawaban: 1
    },
    {
      gambar: "📖",
      pertanyaan: "Arti kalimat أَنَا أَطْبُخُ الْبَيْضَةَ adalah ...",
      pilihan: [
        "Saya sedang minum susu.",
        "Saya sedang masak telur.",
        "Kamu sedang masak telur.",
        "Di mana telurnya?"
      ],
      jawaban: 1
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kata مَقْلَاةٌ termasuk mudzakkar atau muannats? ....",
      jawaban: [
        "muannats",
        "muanats",
        "muannas",
        "mu'annats",
        "perempuan"
      ],
      petunjuk: "Ketik mudzakkar atau muannats",
      pembahasan: "مَقْلَاةٌ termasuk muannats."
    },
    {
      jenis: "pasangkan",
      gambar: "❓",
      pertanyaan: "Pasangkan sebutan dengan artinya!",
      pasangan: [
        [
          "يَا أُمِّيْ",
          "Wahai ibuku"
        ],
        [
          "يَا أَبِيْ",
          "Wahai ayahku"
        ],
        [
          "يَا بِنْتِيْ",
          "Wahai putriku"
        ],
        [
          "يَا اِبْنِيْ",
          "Wahai putraku"
        ]
      ]
    },
    {
      gambar: "🔎",
      pertanyaan: "مِلْعَقَةٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "tempat sampah",
        "ikan",
        "penanak nasi",
        "sendok"
      ],
      jawaban: 3
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar yang BUKAN minuman!",
      pilihan: [
        "Roti",
        "Teh",
        "Susu",
        "Jus"
      ],
      ikonPilihan: [
        "🍞",
        "🍵",
        "🥛",
        "🧃"
      ],
      jawaban: 0,
      pembahasan: "خُبْزٌ artinya roti. Roti adalah makanan."
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata سَمَكٌ!",
      pilihan: [
        "Wajan",
        "Garam",
        "Ikan",
        "Susu"
      ],
      ikonPilihan: [
        "🍳",
        "🧂",
        "🐟",
        "🥛"
      ],
      jawaban: 2,
      pembahasan: "سَمَكٌ artinya ikan."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Kata بَيْضَةٌ termasuk mudzakkar atau muannats? ....",
      jawaban: [
        "muannats",
        "muanats",
        "muannas",
        "mu'annats",
        "perempuan"
      ],
      petunjuk: "Ketik mudzakkar atau muannats",
      pembahasan: "بَيْضَةٌ termasuk muannats."
    },
    {
      gambar: "🤔",
      pertanyaan: "Kata مِصْفَاةٌ artinya ...",
      pilihan: [
        "teh",
        "penyaring",
        "kulkas",
        "pisau"
      ],
      jawaban: 1
    },
    {
      gambar: "📚",
      pertanyaan: "Arti kata صَحْنٌ adalah ...",
      pilihan: [
        "madu",
        "piring",
        "nasi",
        "daging"
      ],
      jawaban: 1
    },
    {
      gambar: "👀",
      pertanyaan: "Pilih gambar untuk kata صَحْنٌ!",
      pilihan: [
        "Piring",
        "Bubur",
        "Nasi",
        "Pasta"
      ],
      ikonPilihan: [
        "🍽️",
        "🥣",
        "🍚",
        "🍝"
      ],
      jawaban: 0,
      pembahasan: "صَحْنٌ artinya piring."
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata شَوْكَةٌ artinya sendok.",
      jawaban: false,
      pembahasan: "شَوْكَةٌ artinya garpu. Sendok adalah مِلْعَقَةٌ."
    },
    {
      gambar: "📚",
      pertanyaan: "Kata كُوْبٌ artinya ...",
      pilihan: [
        "gelas",
        "gula",
        "tempat sampah",
        "kompor"
      ],
      jawaban: 0,
      pembahasan: "كُوْبٌ artinya gelas."
    },
    {
      gambar: "🤔",
      pertanyaan: "تِرْمُوْسٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "piring",
        "termos",
        "tempat sampah",
        "nasi"
      ],
      jawaban: 1
    },
    {
      gambar: "💬",
      pertanyaan: "Pilih kata yang berjenis مُذَكَّرٌ (laki-laki)!",
      pilihan: [
        "قَهْوَةٌ",
        "ثَلَّاجَةٌ",
        "عَصِيْدَةٌ",
        "كُوْبٌ"
      ],
      jawaban: 3,
      pembahasan: "كُوْبٌ termasuk mudzakkar (arti: gelas)."
    },
    {
      jenis: "pasangkan",
      gambar: "🧠",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Kue",
          "كَعْكٌ"
        ],
        [
          "Teh",
          "شَايٌ"
        ],
        [
          "Madu",
          "عَسَلٌ"
        ],
        [
          "Pasta",
          "مَعْكَرُوْنَةٌ"
        ]
      ]
    },
    {
      gambar: "👂",
      pertanyaan: "Kata yang BUKAN minuman adalah ...",
      pilihan: [
        "شَايٌ",
        "حَلِيْبٌ",
        "عَصِيْرٌ",
        "لَحْمٌ"
      ],
      jawaban: 3,
      pembahasan: "لَحْمٌ artinya daging."
    },
    {
      jenis: "benarSalah",
      gambar: "👂",
      pertanyaan: "Kata سُكَّرٌ artinya madu.",
      jawaban: false,
      pembahasan: "سُكَّرٌ artinya gula. Madu adalah عَسَلٌ."
    },
    {
      gambar: "👂",
      pertanyaan: "Arti kata مَعْكَرُوْنَةٌ adalah ...",
      pilihan: [
        "pasta",
        "penanak nasi",
        "kopi",
        "teh"
      ],
      jawaban: 0,
      pembahasan: "مَعْكَرُوْنَةٌ artinya pasta."
    },
    {
      gambar: "✏️",
      pertanyaan: "Bahasa Arab untuk \"gula\" adalah ...",
      pilihan: [
        "تِرْمُوْسٌ",
        "سُكَّرٌ",
        "مَوْقِدٌ",
        "كَعْكٌ"
      ],
      jawaban: 1,
      pembahasan: "\"gula\" dalam bahasa Arab adalah سُكَّرٌ."
    },
    {
      gambar: "🧩",
      pertanyaan: "Arti kata سِكِّيْنٌ adalah ...",
      pilihan: [
        "pisau",
        "piring",
        "roti",
        "buah"
      ],
      jawaban: 0,
      pembahasan: "سِكِّيْنٌ artinya pisau."
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "Kata مِلْعَقَةٌ artinya sendok.",
      jawaban: true
    },
    {
      jenis: "pasangkan",
      gambar: "🗣️",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "عَسَلٌ",
          "Madu"
        ],
        [
          "سَمَكٌ",
          "Ikan"
        ],
        [
          "حَلِيْبٌ",
          "Susu"
        ],
        [
          "بَيْضَةٌ",
          "Telur"
        ]
      ]
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Tuliskan arti عَسَلٌ: ....",
      jawaban: [
        "madu"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "أَيْنَ الْمِصْفَاةُ؟ artinya \"…. penyaringnya?\"",
      jawaban: [
        "di mana",
        "dimana"
      ],
      petunjuk: "Ketik dua kata"
    },
    {
      jenis: "pasangkan",
      gambar: "🗣️",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "شَعِيْرِيَّةٌ",
          "Mie"
        ],
        [
          "سِكِّيْنٌ",
          "Pisau"
        ],
        [
          "قَهْوَةٌ",
          "Kopi"
        ],
        [
          "غَازٌ",
          "Tabung gas"
        ],
        [
          "مَزْبَلَةٌ",
          "Tempat sampah"
        ]
      ]
    },
    {
      gambar: "⭐",
      pertanyaan: "Di antara kata berikut, yang muannats adalah ...",
      pilihan: [
        "غَازٌ",
        "سَمَكٌ",
        "تِرْمُوْسٌ",
        "بَيْضَةٌ"
      ],
      jawaban: 3,
      pembahasan: "بَيْضَةٌ termasuk muannats (arti: telur)."
    },
    {
      jenis: "pasangkan",
      gambar: "🧠",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "مَقْلَاةٌ",
          "Wajan"
        ],
        [
          "مِصْفَاةٌ",
          "Penyaring"
        ],
        [
          "رُزٌّ",
          "Nasi"
        ],
        [
          "عَسَلٌ",
          "Madu"
        ]
      ]
    },
    {
      gambar: "👩‍🍳",
      pertanyaan: "Ibu berkata, \"أَنَا أَطْبُخُ السَّمَكَ.\" Pilih gambar masakan ibu!",
      pilihan: [
        "Telur",
        "Daging",
        "Ikan",
        "Buah"
      ],
      ikonPilihan: [
        "🥚",
        "🥩",
        "🐟",
        "🍎"
      ],
      jawaban: 2,
      pembahasan: "السَّمَكَ adalah ikan."
    },
    {
      gambar: "🧠",
      pertanyaan: "Untuk menanyakan tempat sebuah benda, kita memakai kata ...",
      pilihan: [
        "مَاذَا",
        "أَيْنَ",
        "شُكْرًا",
        "عَفْوًا"
      ],
      jawaban: 1,
      pembahasan: "أَيْنَ artinya di mana."
    },
    {
      jenis: "pasangkan",
      gambar: "❓",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Ikan",
          "سَمَكٌ"
        ],
        [
          "Madu",
          "عَسَلٌ"
        ],
        [
          "Pisau",
          "سِكِّيْنٌ"
        ]
      ]
    },
    {
      gambar: "⭐",
      pertanyaan: "Kata شَوْكَةٌ artinya ...",
      pilihan: [
        "garpu",
        "susu",
        "pasta",
        "mie"
      ],
      jawaban: 0,
      pembahasan: "شَوْكَةٌ artinya garpu."
    },
    {
      jenis: "pasangkan",
      gambar: "🤔",
      pertanyaan: "Pasangkan arti dengan kata Arabnya!",
      pasangan: [
        [
          "Sendok",
          "مِلْعَقَةٌ"
        ],
        [
          "Roti",
          "خُبْزٌ"
        ],
        [
          "Penanak nasi",
          "طَبَّاخُ الْأَرُزِّ"
        ],
        [
          "Mie",
          "شَعِيْرِيَّةٌ"
        ]
      ]
    },
    {
      jenis: "urutkan",
      gambar: "📚",
      pertanyaan: "Susunlah percakapan ibu dan putri di dapur berikut dengan urutan yang benar!",
      langkah: [
        "بِنْتٌ: مَاذَا تَطْبُخِيْنَ يَا أُمِّيْ؟",
        "أُمٌّ: أَنَا أَطْبُخُ اللَّحْمَ يَا بِنْتِيْ.",
        "بِنْتٌ: مَا شَاءَ اللّٰهُ! اللَّحْمُ لَذِيْذٌ!"
      ],
      pembahasan: "Pertanyaan datang lebih dulu, lalu jawabannya."
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "Dalam bahasa Indonesia, بَيْضَةٌ artinya ....",
      jawaban: [
        "telur"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "pasangkan",
      gambar: "📖",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "Pasta",
          "مَعْكَرُوْنَةٌ"
        ],
        [
          "Garam",
          "مِلْحٌ"
        ],
        [
          "Tabung gas",
          "غَازٌ"
        ],
        [
          "Jus",
          "عَصِيْرٌ"
        ],
        [
          "Daging",
          "لَحْمٌ"
        ]
      ]
    },
    {
      gambar: "🧠",
      pertanyaan: "فَاكِهَةٌ dalam bahasa Indonesia berarti ...",
      pilihan: [
        "ikan",
        "buah",
        "madu",
        "susu"
      ],
      jawaban: 1
    },
    {
      gambar: "❓",
      pertanyaan: "Arti kata مِغْسَلَةٌ adalah ...",
      pilihan: [
        "teh",
        "wastafel",
        "mie",
        "kulkas"
      ],
      jawaban: 1
    },
    {
      jenis: "pasangkan",
      gambar: "🧩",
      pertanyaan: "Pasangkan setiap kata dapur dengan artinya!",
      pasangan: [
        [
          "بَيْضَةٌ",
          "Telur"
        ],
        [
          "غَازٌ",
          "Tabung gas"
        ],
        [
          "مَعْكَرُوْنَةٌ",
          "Pasta"
        ],
        [
          "مَوْقِدٌ",
          "Kompor"
        ]
      ]
    },
    {
      gambar: "✏️",
      pertanyaan: "Kata yang termasuk minuman adalah ...",
      pilihan: [
        "حَلِيْبٌ",
        "خُبْزٌ",
        "لَحْمٌ",
        "سَمَكٌ"
      ],
      jawaban: 0,
      pembahasan: "حَلِيْبٌ artinya susu."
    },
    {
      gambar: "🖼️",
      pertanyaan: "Pilih gambar untuk kata مِلْحٌ!",
      pilihan: [
        "Roti",
        "Garam",
        "Pasta",
        "Telur"
      ],
      ikonPilihan: [
        "🍞",
        "🧂",
        "🍝",
        "🥚"
      ],
      jawaban: 1
    },
    {
      jenis: "isian",
      gambar: "⌨️",
      pertanyaan: "سِكِّيْنٌ berarti ....",
      jawaban: [
        "pisau"
      ],
      petunjuk: "Ketik artinya"
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "شُكْرًا artinya \"terima kasih\".",
      jawaban: true
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar untuk kata بَيْضَةٌ!",
      pilihan: [
        "Kue",
        "Telur",
        "Susu",
        "Teh"
      ],
      ikonPilihan: [
        "🍰",
        "🥚",
        "🥛",
        "🍵"
      ],
      jawaban: 1
    },
    {
      jenis: "pasangkan",
      gambar: "👂",
      pertanyaan: "Pasangkan kata Arab dengan artinya!",
      pasangan: [
        [
          "ثَلَّاجَةٌ",
          "Kulkas"
        ],
        [
          "حَلِيْبٌ",
          "Susu"
        ],
        [
          "مِلْعَقَةٌ",
          "Sendok"
        ]
      ]
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata حَلِيْبٌ artinya susu.",
      jawaban: true
    },
    {
      jenis: "urutkan",
      gambar: "🔤",
      pertanyaan: "Urutkan percakapan berikut agar menjadi percakapan yang runtut!",
      langkah: [
        "اِبْنٌ: مَاذَا تَطْبُخُ يَا أَبِيْ؟",
        "أَبٌ: أَنَا أَطْبُخُ السَّمَكَ يَا اِبْنِيْ.",
        "اِبْنٌ: مَا شَاءَ اللّٰهُ! السَّمَكُ لَذِيْذٌ!"
      ]
    },
    {
      jenis: "urutkan",
      gambar: "🤔",
      pertanyaan: "Susunlah percakapan ibu dan putri di dapur berikut dengan urutan yang benar!",
      langkah: [
        "أُمٌّ: الصَّحْنُ فِي الرَّفِّ.",
        "بِنْتٌ: طَيِّبٌ، هٰذَا صَحْنُكِ يَا أُمِّيْ.",
        "أُمٌّ: شُكْرًا.",
        "بِنْتٌ: عَفْوًا."
      ],
      pembahasan: "Ibu menjawab tempat piring, putri menyerahkan piringnya, ibu berterima kasih, lalu putri menjawab sama-sama."
    },
    {
      jenis: "benarSalah",
      gambar: "🎯",
      pertanyaan: "الصَّحْنُ فِي الرَّفِّ artinya \"Piring ada di kulkas\".",
      jawaban: false,
      pembahasan: "رَفٌّ artinya rak, bukan kulkas."
    },
    {
      gambar: "📚",
      pertanyaan: "Arti kata كَعْكٌ adalah ...",
      pilihan: [
        "kulkas",
        "pasta",
        "kue",
        "telur"
      ],
      jawaban: 2,
      pembahasan: "كَعْكٌ artinya kue."
    },
    {
      jenis: "benarSalah",
      gambar: "🤔",
      pertanyaan: "Kata خُبْزٌ artinya kue.",
      jawaban: false,
      pembahasan: "خُبْزٌ artinya roti. Kue adalah كَعْكٌ."
    },
    {
      gambar: "🎯",
      pertanyaan: "Kata رَفٌّ artinya ...",
      pilihan: [
        "rak",
        "meja",
        "pintu",
        "jendela"
      ],
      jawaban: 0
    },
    {
      gambar: "🖼️❓",
      pertanyaan: "Pilih gambar untuk kata لَحْمٌ!",
      pilihan: [
        "Madu",
        "Tempat sampah",
        "Buah",
        "Daging"
      ],
      ikonPilihan: [
        "🍯",
        "🗑️",
        "🍎",
        "🥩"
      ],
      jawaban: 3
    },
    {
      jenis: "benarSalah",
      gambar: "📖",
      pertanyaan: "Kata مَزْبَلَةٌ artinya wastafel.",
      jawaban: false,
      pembahasan: "مَزْبَلَةٌ artinya tempat sampah. Wastafel adalah مِغْسَلَةٌ."
    }
],
}
