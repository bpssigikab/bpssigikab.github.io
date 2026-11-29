/* ==========================================================================
   DATA — Indikator Strategis Kabupaten Sigi
   ANGKA di berkas ini diperbarui OTOMATIS tiap minggu oleh GitHub Actions
   (scripts/perbarui_data.py, sumber: Web API BPS). Jangan ubah angka manual —
   akan tertimpa. TEKS (narasi, rekomendasi, judul, catatan) boleh diubah bebas.
   Tulis {{id}} untuk menyisipkan angka kartu, mis. {{ipm}} atau {{p0}},
   dan {{banding.provIpm}} untuk angka pembanding provinsi.
   Teks boleh memakai **tebal** (dua bintang).
   ========================================================================== */

const DATA = {
  "periode": {
    "terkini": {
      "kode": "terkini",
      "nama": "Data terkini 2026",
      "volume": "Web API BPS",
      "terbit": "otomatis",
      "catatan": "Angka ditarik otomatis dari Web API BPS (tabel dinamis BPS Kabupaten Sigi dan BPS Provinsi Sulawesi Tengah). Tiap indikator memakai tahun rilis terbarunya masing-masing."
    }
  },
  "indikator": [
    {
      "id": "penduduk",
      "label": "Jumlah Penduduk",
      "abbr": "Jumlah penduduk tahun 2025",
      "value": 279104.0,
      "dec": 0,
      "unit": "jiwa",
      "kat": "demografi",
      "icon": "👥",
      "accent": "#ED7014",
      "note": "Jumlah penduduk Kabupaten Sigi menurut tabel BPS Kabupaten Sigi.",
      "tag": "",
      "tagType": ""
    },
    {
      "id": "lpp",
      "label": "Laju Pertumbuhan Penduduk",
      "abbr": "LPP 2020–2025 (dari proyeksi SP2020)",
      "value": 1.26,
      "dec": 2,
      "unit": "%",
      "kat": "demografi",
      "icon": "📈",
      "accent": "#F5B32B",
      "note": "Rata-rata pertumbuhan penduduk per tahun, dihitung dari proyeksi penduduk hasil SP2020.",
      "tag": "",
      "tagType": ""
    },
    {
      "id": "tpak",
      "label": "Tingkat Partisipasi Angkatan Kerja",
      "abbr": "TPAK · Agustus 2026",
      "value": 76.04,
      "dec": 2,
      "unit": "%",
      "kat": "ketenagakerjaan",
      "icon": "🧑‍🌾",
      "accent": "#2C8F8B",
      "note": "Sekitar {{tpak}} dari 100 penduduk usia kerja aktif di pasar kerja (bekerja atau mencari kerja).",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          70.76,
          72.69,
          70.94,
          75.92,
          76.03,
          76.04
        ]
      }
    },
    {
      "id": "tpt",
      "label": "Tingkat Pengangguran Terbuka",
      "abbr": "TPT · Agustus 2026",
      "value": 2.3,
      "dec": 2,
      "unit": "%",
      "kat": "ketenagakerjaan",
      "icon": "🔍",
      "accent": "#D9534F",
      "note": "Dari 100 angkatan kerja, sekitar {{tpt}} orang belum terserap pasar kerja. TPT Sulteng {{banding.provTpt}}%.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          2.38,
          3.02,
          2.6,
          2.55,
          2.3,
          2.3
        ]
      }
    },
    {
      "id": "pdrb-adhb",
      "label": "PDRB Atas Dasar Harga Berlaku",
      "abbr": "PDRB ADHB · Tahun 2025",
      "value": 13589.21,
      "dec": 2,
      "unit": "miliar Rp",
      "kat": "ekonomi",
      "icon": "🏭",
      "accent": "#ED7014",
      "note": "Nilai seluruh barang dan jasa yang dihasilkan di Sigi menurut harga pada tahun berjalan.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          11372.65,
          12562.35,
          13589.21
        ]
      }
    },
    {
      "id": "pdrb-adhk",
      "label": "PDRB Atas Dasar Harga Konstan",
      "abbr": "PDRB ADHK · Tahun 2025",
      "value": 7425.48,
      "dec": 2,
      "unit": "miliar Rp",
      "kat": "ekonomi",
      "icon": "⚙️",
      "accent": "#6C63A6",
      "note": "Nilai riil ekonomi tanpa pengaruh inflasi, dipakai untuk menghitung pertumbuhan ekonomi.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          6904.56,
          7146.18,
          7425.48
        ]
      }
    },
    {
      "id": "lpe",
      "label": "Laju Pertumbuhan Ekonomi (Y-on-Y)",
      "abbr": "LPE · Tahun 2025",
      "value": 3.5,
      "dec": 2,
      "unit": "%",
      "kat": "ekonomi",
      "icon": "📊",
      "accent": "#4B9E5F",
      "note": "Pertumbuhan ekonomi tahunan Sigi; motor utamanya sektor pertanian, kehutanan, dan perikanan.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          3.31,
          3.5,
          3.5
        ]
      }
    },
    {
      "id": "pdrb-kapita",
      "label": "PDRB Per Kapita Harga Berlaku",
      "abbr": "PDRB per kapita · 2025",
      "value": 49.73,
      "dec": 2,
      "unit": "juta Rp",
      "kat": "ekonomi",
      "icon": "💰",
      "accent": "#F5B32B",
      "note": "Rata-rata nilai tambah ekonomi per penduduk dalam setahun.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          35.1919,
          37.4174,
          40.2541,
          42.6491,
          46.534,
          49.733
        ]
      }
    },
    {
      "id": "uhh",
      "label": "Umur Harapan Hidup",
      "abbr": "UHH · 2026",
      "value": 71.82,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "❤️",
      "accent": "#D9534F",
      "note": "Bayi yang lahir tahun ini diperkirakan hidup rata-rata hingga {{uhh}} tahun.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          70.87,
          70.91,
          71.11,
          71.33,
          71.63,
          71.82
        ]
      }
    },
    {
      "id": "hls",
      "label": "Harapan Lama Sekolah",
      "abbr": "HLS · 2026",
      "value": 13.46,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "🏫",
      "accent": "#2C8F8B",
      "note": "Anak usia 7 tahun diperkirakan bersekolah selama {{hls}} tahun, setara jenjang diploma awal.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          12.88,
          12.97,
          13.05,
          13.13,
          13.3,
          13.46
        ]
      }
    },
    {
      "id": "rls",
      "label": "Rata-Rata Lama Sekolah",
      "abbr": "RLS · 2026",
      "value": 9.34,
      "dec": 2,
      "unit": "tahun",
      "kat": "manusia",
      "icon": "📚",
      "accent": "#6C63A6",
      "note": "Penduduk 25 tahun ke atas rata-rata bersekolah {{rls}} tahun, setara kelas 9 (tamat SMP).",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          8.82,
          8.84,
          9.03,
          9.04,
          9.05,
          9.34
        ]
      }
    },
    {
      "id": "ppp",
      "label": "Pengeluaran Per Kapita Disesuaikan",
      "abbr": "PPP · 2026",
      "value": 10022.0,
      "dec": 0,
      "unit": "ribu Rp/tahun",
      "kat": "manusia",
      "icon": "🛒",
      "accent": "#4B9E5F",
      "note": "Pengeluaran riil per orang per tahun yang disesuaikan, cermin daya beli masyarakat.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          8171.0,
          8498.0,
          8891.0,
          9254.0,
          9659.0,
          10022.0
        ]
      }
    },
    {
      "id": "ipm",
      "label": "Indeks Pembangunan Manusia",
      "abbr": "IPM · Tahun 2026",
      "value": 72.65,
      "dec": 2,
      "unit": "",
      "kat": "manusia",
      "icon": "🌟",
      "accent": "#ED7014",
      "note": "Kategori Tinggi (70–80). IPM Sulawesi Tengah {{banding.provIpm}}.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          68.84,
          69.4,
          70.28,
          70.9,
          71.68,
          72.65
        ]
      }
    },
    {
      "id": "gini",
      "label": "Koefisien Gini (Gini Rasio)",
      "abbr": "Gini · 2025",
      "value": 0.252,
      "dec": 3,
      "unit": "",
      "kat": "pemerataan",
      "icon": "⚖️",
      "accent": "#2C8F8B",
      "note": "Di bawah 0,3: ketimpangan pengeluaran antarpenduduk tergolong rendah.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          0.281,
          0.291,
          0.265,
          0.281,
          0.246,
          0.252
        ]
      }
    },
    {
      "id": "ikg",
      "label": "Indeks Ketimpangan Gender",
      "abbr": "IKG · 2025",
      "value": 0.374,
      "dec": 3,
      "unit": "",
      "kat": "pemerataan",
      "icon": "♀♂",
      "accent": "#6C63A6",
      "note": "Makin mendekati 0, makin kecil ketimpangan antara laki-laki dan perempuan.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "nilai": [
          0.56,
          0.502,
          0.47,
          0.517,
          0.444,
          0.374
        ]
      }
    },
    {
      "id": "p0",
      "label": "Persentase Penduduk Miskin",
      "abbr": "P0 · Tahun 2026",
      "value": 9.76,
      "dec": 2,
      "unit": "%",
      "kat": "pemerataan",
      "icon": "🏚️",
      "accent": "#D9534F",
      "note": "Sekitar {{p0}} dari 100 penduduk Sigi hidup di bawah garis kemiskinan. Sulteng {{banding.provMiskin}}%.",
      "tag": "",
      "tagType": "",
      "seri": {
        "label": [
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          12.3,
          12.83,
          12.06,
          10.47,
          9.76
        ]
      }
    }
  ],
  "kategori": [
    {
      "id": "semua",
      "label": "Semua indikator"
    },
    {
      "id": "demografi",
      "label": "Demografi"
    },
    {
      "id": "ketenagakerjaan",
      "label": "Ketenagakerjaan"
    },
    {
      "id": "ekonomi",
      "label": "Ekonomi"
    },
    {
      "id": "manusia",
      "label": "Pembangunan Manusia"
    },
    {
      "id": "pemerataan",
      "label": "Pemerataan & Kemiskinan"
    }
  ],
  "pdrbTriwulan": {
    "sub": "Perbandingan lima triwulan terakhir, TW I-2025 sampai TW I-2026 (tabel PDRB triwulanan kab/kota BPS Sulteng).",
    "label": [
      "TW I-2025",
      "TW II-2025",
      "TW III-2025",
      "TW IV-2025",
      "TW I-2026"
    ],
    "adhb": [
      3247.47,
      3362.68,
      3376.66,
      3602.4,
      3569.78
    ],
    "adhk": [
      1802.44,
      1842.64,
      1841.12,
      1939.28,
      1884.65
    ],
    "lpe": [
      4.36,
      3.83,
      3.63,
      3.83,
      4.56
    ]
  },
  "pdrbTahun": {
    "sub": "Perkembangan tahunan 2023–2025.",
    "label": [
      "2023",
      "2024",
      "2025"
    ],
    "adhb": [
      11372.65,
      12562.35,
      13589.21
    ],
    "adhk": [
      6904.56,
      7146.18,
      7425.48
    ],
    "lpe": [
      3.31,
      3.5,
      3.5
    ]
  },
  "ipm": {
    "judul": "Perkembangan IPM 2022–2026",
    "sub": "Peningkatan tahun 2026 didorong oleh naiknya seluruh indikator penyusun.",
    "judulKomponen": "Indikator Penyusun IPM",
    "subKomponen": "Perubahan dibanding tahun 2025",
    "label": [
      "2022",
      "2023",
      "2024",
      "2025",
      "2026"
    ],
    "nilai": [
      69.4,
      70.28,
      70.9,
      71.68,
      72.65
    ],
    "komponen": [
      {
        "nama": "Umur Harapan Hidup saat Lahir",
        "nilai": "71,82",
        "satuan": "tahun",
        "delta": "+0,19 tahun"
      },
      {
        "nama": "Harapan Lama Sekolah",
        "nilai": "13,46",
        "satuan": "tahun",
        "delta": "+0,16 tahun"
      },
      {
        "nama": "Rata-Rata Lama Sekolah",
        "nilai": "9,34",
        "satuan": "tahun",
        "delta": "+0,29 tahun"
      },
      {
        "nama": "Pengeluaran Riil per Kapita",
        "nilai": "10.022",
        "satuan": "ribu Rp",
        "delta": "+Rp363 ribu"
      }
    ]
  },
  "generasi": [
    {
      "nama": "Post Gen Z",
      "nilai": 23.9,
      "ket": "Usia 0–14 tahun",
      "warna": "#5A3A22"
    },
    {
      "nama": "Gen Z",
      "nilai": 25.3,
      "ket": "Usia 15–29 tahun",
      "warna": "#F5B32B"
    },
    {
      "nama": "Milenial",
      "nilai": 14.8,
      "ket": "Usia 30–39 tahun",
      "warna": "#D9534F"
    },
    {
      "nama": "Gen X",
      "nilai": 25.8,
      "ket": "Usia 40–59 tahun",
      "warna": "#ED7014"
    },
    {
      "nama": "Baby Boomer & Pre Boomer",
      "nilai": 10.2,
      "ket": "Usia 60 tahun ke atas",
      "warna": "#C4A484"
    }
  ],
  "demografiStat": [
    {
      "label": "Laju pertumbuhan penduduk 2020–2025",
      "value": "1,26%"
    },
    {
      "label": "Rasio jenis kelamin (per 100 perempuan)",
      "value": "105,08"
    },
    {
      "label": "Penduduk usia produktif (15–64 th)",
      "value": "69,51%"
    },
    {
      "label": "Penduduk lansia (60 tahun ke atas)",
      "value": "10,22%"
    }
  ],
  "kemiskinan": {
    "judul": "P0, P1, dan P2 Kemiskinan 2022–2026",
    "sub": "P0 pada sumbu kanan (%), P1 dan P2 pada sumbu kiri (indeks).",
    "judulGaris": "Perkembangan Garis Kemiskinan 2022–2026",
    "subGaris": "Rupiah per kapita per bulan.",
    "label": [
      "2022",
      "2023",
      "2024",
      "2025",
      "2026"
    ],
    "p0": [
      12.3,
      12.83,
      12.06,
      10.47,
      9.76
    ],
    "p1": [
      2.01,
      2.4,
      2.52,
      1.77,
      1.71
    ],
    "p2": [
      0.48,
      0.64,
      0.7,
      0.44,
      0.51
    ],
    "garis": [
      409679.0,
      445106.0,
      463011.0,
      474669.0,
      523384.0
    ]
  },
  "banding": {
    "tahunIpm": "2026",
    "tahunMiskin": "2026",
    "tahunPenduduk": "2025",
    "tahunTpt": "2026",
    "tahunLpe": "2025",
    "tahunPdrbKapita": "2025",
    "tahunGini": "2025",
    "provIpm": 73.69,
    "provUhh": 71.29,
    "provHls": 13.36,
    "provRls": 9.39,
    "provPpp": 11390.0,
    "provMiskin": 10.46,
    "provTpt": 2.94,
    "provLpe": null,
    "provPdrbKapita": 131.643,
    "provGini": 0.279,
    "sumber": "BPS Provinsi Sulawesi Tengah, tabel dinamis Web API BPS: IPM dan komponennya, persentase penduduk miskin, TPT, PDRB triwulanan, PDRB per kapita, Gini rasio, dan proyeksi penduduk menurut kabupaten/kota."
  },
  "wilayah": [
    {
      "nama": "Tolitoli",
      "kode": "TLI",
      "bps": "7206",
      "row": 1,
      "col": 1,
      "uhh": 71.81,
      "hls": 13.19,
      "rls": 9.23,
      "ppp": 9835.0,
      "ipm": 72.05,
      "miskin": 12.08,
      "tpt": 3.28,
      "gini": 0.269,
      "pdrbKapita": 50.421,
      "lpe": 3.32,
      "laki": 120.22,
      "perempuan": 115.8
    },
    {
      "nama": "Buol",
      "kode": "BUL",
      "bps": "7207",
      "row": 1,
      "col": 2,
      "uhh": 71.84,
      "hls": 13.2,
      "rls": 9.5,
      "ppp": 9885.0,
      "ipm": 72.45,
      "miskin": 12.34,
      "tpt": 3.2,
      "gini": 0.288,
      "pdrbKapita": 56.128,
      "lpe": 3.31,
      "laki": 79.03,
      "perempuan": 75.13
    },
    {
      "nama": "Donggala",
      "kode": "DGL",
      "bps": "7203",
      "row": 2,
      "col": 1,
      "uhh": 71.23,
      "hls": 12.79,
      "rls": 8.32,
      "ppp": 9593.0,
      "ipm": 70.02,
      "miskin": 14.47,
      "tpt": 2.78,
      "gini": 0.281,
      "pdrbKapita": 58.102,
      "lpe": 3.77,
      "laki": 160.87,
      "perempuan": 152.75
    },
    {
      "nama": "Parigi Moutong",
      "kode": "PMO",
      "bps": "7208",
      "row": 2,
      "col": 2,
      "uhh": 69.16,
      "hls": 12.54,
      "rls": 8.08,
      "ppp": 11782.0,
      "ipm": 70.54,
      "miskin": 13.38,
      "tpt": 2.26,
      "gini": 0.251,
      "pdrbKapita": 54.892,
      "lpe": 3.58,
      "laki": 237.87,
      "perempuan": 226.91
    },
    {
      "nama": "Tojo Una-Una",
      "kode": "TUN",
      "bps": "7209",
      "row": 2,
      "col": 3,
      "uhh": 71.46,
      "hls": 12.72,
      "rls": 8.88,
      "ppp": 9584.0,
      "ipm": 70.73,
      "miskin": 13.42,
      "tpt": 2.68,
      "gini": 0.244,
      "pdrbKapita": 46.555,
      "lpe": 3.69,
      "laki": 88.87,
      "perempuan": 83.73
    },
    {
      "nama": "Banggai Kepulauan",
      "kode": "BKP",
      "bps": "7201",
      "row": 2,
      "col": 4,
      "uhh": 68.01,
      "hls": 13.13,
      "rls": 8.89,
      "ppp": 9158.0,
      "ipm": 69.06,
      "miskin": 10.65,
      "tpt": 1.63,
      "gini": 0.281,
      "pdrbKapita": 46.829,
      "lpe": 4.03,
      "laki": 63.52,
      "perempuan": 62.19
    },
    {
      "nama": "Kota Palu",
      "kode": "PAL",
      "bps": "7271",
      "row": 3,
      "col": 1,
      "uhh": 74.48,
      "hls": 16.54,
      "rls": 12.07,
      "ppp": 16810.0,
      "ipm": 85.33,
      "miskin": 4.75,
      "tpt": 5.48,
      "gini": 0.298,
      "pdrbKapita": 88.383,
      "lpe": 4.61,
      "laki": 199.23,
      "perempuan": 198.24
    },
    {
      "nama": "Poso",
      "kode": "PSO",
      "bps": "7204",
      "row": 3,
      "col": 2,
      "uhh": 73.41,
      "hls": 13.77,
      "rls": 10.09,
      "ppp": 10687.0,
      "ipm": 75.26,
      "miskin": 11.69,
      "tpt": 1.76,
      "gini": 0.258,
      "pdrbKapita": 53.881,
      "lpe": 3.78,
      "laki": 131.89,
      "perempuan": 124.54
    },
    {
      "nama": "Banggai",
      "kode": "BGI",
      "bps": "7202",
      "row": 3,
      "col": 3,
      "uhh": 72.71,
      "hls": 13.54,
      "rls": 9.24,
      "ppp": 11409.0,
      "ipm": 74.38,
      "miskin": 5.74,
      "tpt": 3.1,
      "gini": 0.256,
      "pdrbKapita": 116.747,
      "lpe": 3.63,
      "laki": 194.05,
      "perempuan": 187.35
    },
    {
      "nama": "Banggai Laut",
      "kode": "BLT",
      "bps": "7211",
      "row": 3,
      "col": 4,
      "uhh": 71.73,
      "hls": 13.36,
      "rls": 8.77,
      "ppp": 9522.0,
      "ipm": 71.3,
      "miskin": 12.38,
      "tpt": 3.76,
      "gini": 0.243,
      "pdrbKapita": 47.112,
      "lpe": 3.52,
      "laki": 37.79,
      "perempuan": 37.15
    },
    {
      "nama": "Sigi",
      "kode": "SGI",
      "bps": "7210",
      "row": 4,
      "col": 1,
      "home": true,
      "uhh": 71.82,
      "hls": 13.46,
      "rls": 9.34,
      "ppp": 10022.0,
      "ipm": 72.65,
      "miskin": 9.76,
      "tpt": 2.3,
      "gini": 0.252,
      "pdrbKapita": 49.733,
      "lpe": 3.5,
      "laki": 139.6,
      "perempuan": 133.64
    },
    {
      "nama": "Morowali Utara",
      "kode": "MRU",
      "bps": "7212",
      "row": 4,
      "col": 2,
      "uhh": 72.79,
      "hls": 12.71,
      "rls": 9.45,
      "ppp": 10668.0,
      "ipm": 73.14,
      "miskin": 10.3,
      "tpt": 2.4,
      "gini": 0.216,
      "pdrbKapita": 292.019,
      "lpe": 14.03,
      "laki": 67.54,
      "perempuan": 62.1
    },
    {
      "nama": "Morowali",
      "kode": "MRW",
      "bps": "7205",
      "row": 4,
      "col": 3,
      "uhh": 71.45,
      "hls": 13.41,
      "rls": 9.4,
      "ppp": 13184.0,
      "ipm": 75.28,
      "miskin": 10.08,
      "tpt": 2.78,
      "gini": 0.268,
      "pdrbKapita": 1072.574,
      "lpe": 16.26,
      "laki": 96.73,
      "perempuan": 79.35
    }
  ],
  "kecamatan": {
    "tahun": "",
    "sumber": "Tabel dinamis BPS Kabupaten Sigi (Web API BPS). Tahun data berbeda per kolom; lihat tahun_kolom. Angka yang lebih baru boleh diisi manual dari publikasi Kecamatan Dalam Angka.",
    "daftar": [
      {
        "nama": "Pipikoro",
        "penduduk": 8716.0,
        "laki": 4449.0,
        "perempuan": 4267.0,
        "luas": 956.0,
        "desa": 19.0,
        "kepadatan": 9.0,
        "rumahtangga": 2105.0,
        "nakes": 78.0,
        "tinggi": 931.0,
        "jarak": 123.0
      },
      {
        "nama": "Kulawi Selatan",
        "penduduk": 9436.0,
        "laki": 4941.0,
        "perempuan": 4495.0,
        "luas": 418.0,
        "desa": 12.0,
        "kepadatan": 23.0,
        "rumahtangga": 2072.0,
        "nakes": 69.0,
        "tinggi": 425.0,
        "jarak": 96.0
      },
      {
        "nama": "Kulawi",
        "penduduk": 15806.0,
        "laki": 8096.0,
        "perempuan": 7710.0,
        "luas": 1054.0,
        "desa": 16.0,
        "kepadatan": 15.0,
        "rumahtangga": 3726.0,
        "nakes": 88.0,
        "tinggi": 567.0,
        "jarak": 62.0
      },
      {
        "nama": "Lindu",
        "penduduk": 5254.0,
        "laki": 2775.0,
        "perempuan": 2479.0,
        "luas": 552.0,
        "desa": 5.0,
        "kepadatan": 10.0,
        "rumahtangga": 1151.0,
        "nakes": 66.0,
        "tinggi": 995.0,
        "jarak": 89.0
      },
      {
        "nama": "Nokilalaki",
        "penduduk": 6262.0,
        "laki": 3170.0,
        "perempuan": 3092.0,
        "luas": 75.0,
        "desa": 5.0,
        "kepadatan": 83.0,
        "rumahtangga": 1518.0,
        "nakes": 35.0,
        "tinggi": 651.0,
        "jarak": 35.0
      },
      {
        "nama": "Palolo",
        "penduduk": 30443.0,
        "laki": 15955.0,
        "perempuan": 14488.0,
        "luas": 626.0,
        "desa": 21.0,
        "kepadatan": 49.0,
        "rumahtangga": 7460.0,
        "nakes": 108.0,
        "tinggi": 585.0,
        "jarak": 25.0
      },
      {
        "nama": "Gumbasa",
        "penduduk": 13011.0,
        "laki": 6712.0,
        "perempuan": 6299.0,
        "luas": 176.0,
        "desa": 7.0,
        "kepadatan": 74.0,
        "rumahtangga": 2980.0,
        "nakes": 56.0,
        "tinggi": 131.0,
        "jarak": 32.0
      },
      {
        "nama": "Dolo Selatan",
        "penduduk": 16083.0,
        "laki": 8312.0,
        "perempuan": 7771.0,
        "luas": 585.0,
        "desa": 12.0,
        "kepadatan": 28.0,
        "rumahtangga": 3671.0,
        "nakes": 67.0,
        "tinggi": 131.0,
        "jarak": 13.0
      },
      {
        "nama": "Dolo Barat",
        "penduduk": 14008.0,
        "laki": 7081.0,
        "perempuan": 6927.0,
        "luas": 112.0,
        "desa": 12.0,
        "kepadatan": 125.0,
        "rumahtangga": 3251.0,
        "nakes": 90.0,
        "tinggi": 46.0,
        "jarak": 7.0
      },
      {
        "nama": "Tanambulava",
        "penduduk": 22926.0,
        "laki": 11864.0,
        "perempuan": 11062.0,
        "luas": 36.0,
        "desa": 5.0,
        "kepadatan": 636.0,
        "rumahtangga": 5073.0,
        "nakes": 71.0,
        "tinggi": 32.0,
        "jarak": 7.0
      },
      {
        "nama": "Dolo",
        "penduduk": 8773.0,
        "laki": 4488.0,
        "perempuan": 4285.0,
        "luas": 56.0,
        "desa": 9.0,
        "kepadatan": 156.0,
        "rumahtangga": 2146.0,
        "nakes": 50.0,
        "tinggi": 76.0,
        "jarak": 17.0
      },
      {
        "nama": "Sigi Biromaru",
        "penduduk": 47709.0,
        "laki": 24261.0,
        "perempuan": 23448.0,
        "luas": 290.0,
        "desa": 10.0,
        "kepadatan": 165.0,
        "rumahtangga": 11123.0,
        "nakes": 110.0,
        "tinggi": 65.0,
        "jarak": 14.0
      },
      {
        "nama": "Marawola",
        "penduduk": 23356.0,
        "laki": 11682.0,
        "perempuan": 11674.0,
        "luas": 39.0,
        "desa": 11.0,
        "kepadatan": 604.0,
        "rumahtangga": 5371.0,
        "nakes": 132.0,
        "tinggi": 71.0,
        "jarak": 18.0
      },
      {
        "nama": "Marawola Barat",
        "penduduk": 7097.0,
        "laki": 3572.0,
        "perempuan": 3525.0,
        "luas": 151.0,
        "desa": 12.0,
        "kepadatan": 47.0,
        "rumahtangga": 2047.0,
        "nakes": 53.0,
        "tinggi": 1350.0,
        "jarak": 33.0
      },
      {
        "nama": "Kinovaro",
        "penduduk": 10541.0,
        "laki": 5342.0,
        "perempuan": 5199.0,
        "luas": 70.0,
        "desa": 10.0,
        "kepadatan": 150.0,
        "rumahtangga": 2614.0,
        "nakes": 64.0,
        "tinggi": 201.0,
        "jarak": 20.0
      },
      {
        "nama": "Sigi Kota",
        "desa": 11.0,
        "nakes": 9.0
      }
    ],
    "tahun_kolom": {
      "penduduk": "2019",
      "laki": "2019",
      "perempuan": "2019",
      "luas": "2019",
      "kepadatan": "2019",
      "rumahtangga": "2019",
      "desa": "2023",
      "nakes": "2023",
      "tinggi": "2019",
      "jarak": "2019"
    },
    "keterangan_kolom": {
      "penduduk": "Jumlah penduduk (jiwa)",
      "laki": "Penduduk laki-laki (jiwa)",
      "perempuan": "Penduduk perempuan (jiwa)",
      "luas": "Luas wilayah (km²)",
      "kepadatan": "Kepadatan penduduk (jiwa/km²)",
      "rumahtangga": "Jumlah rumah tangga",
      "desa": "Jumlah desa/kelurahan",
      "nakes": "Tenaga kesehatan (orang)",
      "tinggi": "Tinggi wilayah (m dpl)",
      "jarak": "Jarak ke ibu kota kabupaten (km)"
    }
  },
  "rekomendasi": [
    {
      "judul": "Pengentasan Kemiskinan Tepat Sasaran",
      "poin": [
        [
          "Intervensi kelompok rentan",
          "Perkuat bantuan sosial terpadu bagi rumah tangga miskin dan rentan miskin, terutama di kecamatan pegunungan dengan akses terbatas."
        ],
        [
          "Pemberdayaan ekonomi keluarga",
          "Program usaha mikro dan pelatihan keterampilan yang menyasar langsung rumah tangga miskin."
        ]
      ]
    },
    {
      "judul": "Hilirisasi Pertanian & Perkebunan",
      "poin": [
        [
          "Nilai tambah hasil bumi",
          "Dorong pengolahan kakao, kopi, kelapa, dan hortikultura di dalam daerah agar nilai tambah dinikmati petani Sigi."
        ],
        [
          "Akses modal & pasar",
          "Fasilitasi permodalan, sertifikasi, dan pemasaran bagi UMKM olahan pangan."
        ]
      ]
    },
    {
      "judul": "Kesetaraan Gender & Ketahanan Keluarga",
      "poin": [
        [
          "Pemberdayaan perempuan",
          "Tingkatkan akses perempuan pada modal usaha, pelatihan, dan layanan kesehatan reproduksi untuk menekan IKG."
        ],
        [
          "Layanan ramah lansia",
          "Siapkan perlindungan sosial dan fasilitas kesehatan ramah lansia sejak dini."
        ]
      ]
    },
    {
      "judul": "Kualitas SDM & Pendidikan",
      "poin": [
        [
          "Menaikkan RLS",
          "Program kejar paket dan beasiswa pendidikan tinggi untuk penduduk dewasa."
        ],
        [
          "Vokasi sesuai potensi lokal",
          "Selaraskan kurikulum SMK dengan kebutuhan pertanian modern, pariwisata, dan konstruksi."
        ]
      ]
    },
    {
      "judul": "Optimalisasi Bonus Demografi",
      "poin": [
        [
          "Lapangan kerja bagi generasi muda",
          "Ruang inkubasi usaha dan kewirausahaan muda untuk menyerap angkatan kerja Gen Z dan Milenial."
        ],
        [
          "Menjaga TPT tetap rendah",
          "Bursa kerja berkala dan kemitraan antara dunia usaha dan angkatan kerja lokal."
        ]
      ]
    }
  ],
  "narasi": {
    "ekonomi": [
      [
        "PDRB Harga Berlaku — Rp{{pdrb-adhb}} miliar",
        "Nilai total barang dan jasa yang dihasilkan di Kabupaten Sigi secara nominal. Perekonomian Sigi **bertumpu pada sektor pertanian, kehutanan, dan perikanan**, didukung perdagangan dan konstruksi."
      ],
      [
        "PDRB Harga Konstan — Rp{{pdrb-adhk}} miliar",
        "Nilai riil ekonomi Sigi tanpa pengaruh kenaikan harga — dasar perhitungan pertumbuhan ekonomi."
      ],
      [
        "Laju Pertumbuhan Ekonomi — {{lpe}}%",
        "Ekonomi Sigi **tumbuh positif** secara tahunan. Menjaga laju ini perlu hilirisasi hasil pertanian dan perkebunan agar nilai tambah tinggal di daerah."
      ],
      [
        "PDRB Per Kapita — Rp{{pdrb-kapita}} juta",
        "Rata-rata nilai tambah per penduduk. Angka per kapita Sulawesi Tengah jauh lebih tinggi karena terdorong industri pengolahan nikel di Morowali dan Morowali Utara."
      ]
    ],
    "manusia": [
      [
        "Umur Harapan Hidup — {{uhh}} tahun",
        "Bayi yang lahir tahun ini diperkirakan dapat hidup hingga {{uhh}} tahun — cermin derajat kesehatan: akses layanan medis, sanitasi, dan gizi."
      ],
      [
        "Harapan Lama Sekolah — {{hls}} tahun",
        "Anak usia 7 tahun diharapkan dapat menempuh pendidikan selama {{hls}} tahun — lebih dari 12 tahun wajib belajar."
      ],
      [
        "Rata-Rata Lama Sekolah — {{rls}} tahun",
        "Penduduk usia 25 tahun ke atas rata-rata bersekolah {{rls}} tahun — setara tamat SMP/sederajat. Selisihnya dengan HLS menunjukkan generasi muda bersekolah lebih lama daripada generasi sebelumnya."
      ],
      [
        "Pengeluaran Per Kapita — Rp{{ppp}} ribu",
        "Pengeluaran riil per kapita yang disesuaikan — **menggambarkan daya beli dan standar hidup** masyarakat."
      ],
      [
        "IPM — {{ipm}}",
        "IPM Sigi tergolong kategori **Tinggi** (70–80) dan terus meningkat sejak 2022, ditopang naiknya seluruh komponen: kesehatan, pendidikan, dan daya beli."
      ]
    ],
    "pemerataan": [
      [
        "Koefisien Gini — {{gini}}",
        "Angka di bawah 0,3 menunjukkan ketimpangan pengeluaran antarpenduduk di Sigi **tergolong rendah**."
      ],
      [
        "Indeks Ketimpangan Gender — {{ikg}}",
        "IKG mengukur ketimpangan laki-laki dan perempuan dalam kesehatan reproduksi, pemberdayaan, dan pasar kerja. **Makin kecil makin setara.**"
      ]
    ]
  },
  "sumber": [
    [
      "Tabel dinamis BPS Kabupaten Sigi (Web API BPS, domain 7210)",
      "BPS Kabupaten Sigi"
    ],
    [
      "Tabel dinamis BPS Provinsi Sulawesi Tengah: IPM dan komponen, kemiskinan, ketenagakerjaan, PDRB, dan Gini menurut kabupaten/kota (Web API BPS, domain 7200)",
      "BPS Provinsi Sulawesi Tengah"
    ],
    [
      "Survei Sosial Ekonomi Nasional (Susenas)",
      "Badan Pusat Statistik"
    ],
    [
      "Survei Angkatan Kerja Nasional (Sakernas)",
      "Badan Pusat Statistik"
    ],
    [
      "Proyeksi Penduduk Kabupaten/Kota Provinsi Sulawesi Tengah 2020–2035 (SP2020)",
      "Badan Pusat Statistik"
    ],
    [
      "Produk Domestik Regional Bruto Kabupaten/Kota",
      "BPS Provinsi Sulawesi Tengah"
    ]
  ],
  "sorotan": {
    "ekonomi": [
      {
        "judul": "Pertumbuhan Ekonomi TW I-2026 (y-on-y)",
        "nilai": "4,56%",
        "gaya": "",
        "ket": "Dibanding triwulan yang sama tahun sebelumnya; -2,82% dibanding triwulan sebelumnya (q-to-q)."
      },
      {
        "judul": "Pertumbuhan kumulatif s.d. TW I-2026 (c-to-c)",
        "nilai": "4,56%",
        "gaya": "",
        "ket": "PDRB sejak awal tahun 2026 dibanding periode yang sama tahun sebelumnya."
      },
      {
        "judul": "Kontribusi terhadap PDRB Sulawesi Tengah",
        "nilai": "3,24%",
        "gaya": "",
        "ket": "PDRB ADHB Sigi TW I-2026 Rp3.569,78 miliar dari Rp110.264,07 miliar jumlah 13 kabupaten/kota."
      }
    ],
    "kemiskinan": [
      {
        "judul": "Penduduk miskin {{banding.tahunMiskin}}",
        "nilai": "{{p0}}%",
        "gaya": "amber",
        "ket": "Persentase penduduk yang pengeluaran per kapitanya di bawah garis kemiskinan."
      },
      {
        "judul": "Garis kemiskinan {{banding.tahunMiskin}}",
        "nilai": "Rp{{kemiskinan.garis}}",
        "gaya": "",
        "ket": "Penduduk dikategorikan miskin bila pengeluaran per kapita per bulan di bawah garis kemiskinan."
      },
      {
        "judul": "Dibanding Sulawesi Tengah",
        "nilai": "{{banding.provMiskin}}%",
        "gaya": "amber",
        "ket": "Persentase penduduk miskin Provinsi Sulawesi Tengah pada tahun yang sama."
      }
    ]
  },
  "teks": {
    "hero": {
      "judul": "Potret **pembangunan daerah** Kabupaten Sigi dalam angka",
      "lede": "Ringkasan indikator strategis yang menggambarkan kondisi demografi, ketenagakerjaan, perekonomian, pembangunan manusia, serta pemerataan dan kemiskinan Kabupaten Sigi — angka ditarik otomatis dari Web API BPS.",
      "mini": [
        "penduduk",
        "lpe",
        "ipm",
        "tpt"
      ]
    },
    "pengantar": {
      "ringkasan": "Indikator strategis digunakan untuk mengukur **capaian pembangunan daerah** di berbagai bidang, meliputi demografi, ekonomi, kesejahteraan masyarakat, dan kesetaraan gender. Cari indikator atau saring berdasarkan kategori.",
      "ekonomi": "Produk Domestik Regional Bruto (PDRB) adalah nilai keseluruhan semua barang dan jasa yang diproduksi pada suatu wilayah dalam jangka waktu tertentu — atas dasar harga berlaku (nominal) dan atas dasar harga konstan (riil).",
      "kependudukan": "Kabupaten Sigi berbatasan langsung dengan Kota Palu, dengan struktur usia yang **didominasi kelompok usia produktif**.",
      "manusia": "Indeks Pembangunan Manusia Kabupaten Sigi mencapai **{{ipm}}** — kategori Tinggi, dan meningkat konsisten sejak 2022.",
      "kemiskinan": "Persentase penduduk miskin Sigi tercatat **{{p0}}%** pada {{banding.tahunMiskin}}. Grafik di bawah memperlihatkan pula kedalaman (P1) dan keparahan (P2) kemiskinan.",
      "rekomendasi": "Lima arah kebijakan yang dapat dipertimbangkan berdasarkan angka-angka di atas. Klik untuk membuka rinciannya.",
      "sumber": "Seluruh angka pada halaman ini ditarik dari tabel dinamis Badan Pusat Statistik melalui Web API BPS. Halaman ini adalah penyajian ulang dalam bentuk web, bukan publikasi resmi BPS."
    },
    "peta": {
      "judul": "Peta Sebaran Kabupaten/Kota di Sulawesi Tengah, 2025",
      "sub": "Kartogram skematis — posisi kotak mendekati letak geografis. Klik atau arahkan kursor untuk melihat rincian.",
      "catatan": "Angka penduduk kabupaten/kota adalah **proyeksi penduduk SP2020** (ribu jiwa); angka kemiskinan adalah persentase penduduk miskin (P0)."
    },
    "generasi": {
      "judul": "Komposisi Penduduk Menurut Generasi, 2025",
      "sub": "Gen Z dan Post Gen Z menyumbang sekitar separuh penduduk — peluang bonus demografi."
    },
    "catatanKependudukan": [
      {
        "judul": "Total Penduduk Kabupaten Sigi",
        "warna": "",
        "isi": "**{{penduduk}} jiwa**. Struktur umurnya didominasi usia produktif — modal penting pembangunan bila diimbangi lapangan kerja dan layanan publik."
      },
      {
        "judul": "Ketenagakerjaan",
        "warna": "teal",
        "isi": "TPAK **{{tpak}}%** menunjukkan sebagian besar penduduk usia kerja aktif di pasar kerja. TPT **{{tpt}}%** tergolong rendah — dari 100 angkatan kerja, sekitar {{tpt}} orang belum terserap pasar kerja. TPT Sulawesi Tengah {{banding.provTpt}}%."
      }
    ],
    "penutup": {
      "judul": "Catatan penutup",
      "isi": "Kabupaten Sigi mencatat **IPM kategori Tinggi** dan pengangguran yang rendah. Tantangan utamanya adalah **menurunkan angka kemiskinan** lebih cepat dan **meningkatkan nilai tambah sektor pertanian** sebagai tulang punggung ekonomi daerah."
    },
    "catatanSumber": "Tanda * menunjukkan angka sementara dan ** angka sangat sementara, sesuai penulisan BPS. Angka kependudukan kabupaten/kota merupakan hasil proyeksi penduduk 2020–2035 berbasis Sensus Penduduk 2020.",
    "footer": {
      "deskripsi": "Dashboard web interaktif indikator strategis Kabupaten Sigi. Angka ditarik otomatis dari Web API BPS. Bukan produk resmi Badan Pusat Statistik.",
      "slogan": "Bersama data, wujudkan Sigi maju, inklusif, dan berkelanjutan."
    }
  },
  "pembaruan": {
    "ipm": {
      "periode": "2026",
      "pada": "2026-11-30T07:31:59+08:00",
      "oleh": "Web API BPS — tabel 278 BPS Sulteng"
    },
    "kemiskinan": {
      "periode": "2026",
      "pada": "2026-11-30T07:31:59+08:00",
      "oleh": "Web API BPS — tabel 90 BPS Sulteng"
    },
    "naker": {
      "periode": "2026",
      "pada": "2026-11-30T07:31:59+08:00",
      "oleh": "Web API BPS — tabel 91 BPS Sulteng"
    },
    "pdrbTw": {
      "periode": "TW I-2026",
      "pada": "2026-11-30T07:31:59+08:00",
      "oleh": "Web API BPS — tabel 287 BPS Sulteng"
    }
  },
  "meta": {
    "terbit": "2026-11-30T07:31:59+08:00",
    "versi_berkas": "sigi-awal",
    "catatan": "Angka diperbarui otomatis dari Web API BPS oleh GitHub Actions.",
    "sinkron_terakhir": "2026-11-30T07:31:59+08:00"
  },
  "kependudukanAngka": {
    "tahun": "2025",
    "total": 279104.0,
    "laki": 143006.0,
    "perempuan": 136098.0
  },
  "rilis": {
    "brs": [
      {
        "judul": "Pada tahun 2026, jumlah penduduk miskin di Kabupaten Sigi berjumlah 24,43 ribu orang (9,76 persen dari total penduduk).",
        "tanggal": "2026-11-05",
        "ringkas": "Pada tahun 2026, jumlah penduduk miskin di Kabupaten Sigi berjumlah 24,43 ribu orang (9,76 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2026 (9,76 persen) menurun dibandingkan dengan tahun 2025 (10,47 perse",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADf4xD8mM0yVaeB3_O6diVoFCxX4UYGv3E7nSmCzwaKosWweKomFdh-WsP659mpThLdkSNCSQNdIFdzbzWQztECon1hKr3jJT2qkh-sFs1xSUylsrEAvYlssvyt5I0yf2Gu-KnEqhDCD45hCFxCiDwHHqRzTAXFY25ahT82XWoehOrYJcb0YQ5qlPNfOPco3A2s9y0wguswAtdbcLPVLFqPDJNF3xYfErxs8rL3EKyn2VNi50yociwwhapWjMuU3LuTah4IAPZUMDgKkACOkY",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADpdYkeh5edtbZlsU8E4k-mG9ZDp3IpecOIA-MKUUU5cGmHaMlAgO4FxfG0sk0SvTLb5TVjgZZw5fxH1AytlRm-MdYIBibi5Kv_2gJCjOWwvNQlaKI3fHvNdaD2zi4fiQvsYCwtvqP5rvzePeHL9glQo2V7UTTvOU2E2VIVLh2buX2_MhrzRwf__Bo7f2cQ4rNwbyn11naN06y7itVgijIl3qKAjQfK7PSI1jRhQ8k1s2D8F7EwBPRBPEVJLdaK9r2yzp12b8-6q7XqsgbjyG3y_OmKqJLma8"
      },
      {
        "judul": "Pertumbuhan IPM 2026 mengalami percepatan dari tahun sebelumnya. Seluruh dimensi pembentuk IPM mengalami peningkatan terutama standar hidup layak.",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2023–2026, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 70,28 pada tahun 2023 menjadi 72",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADispXMvz9bkqzS7T_1HJZXDdDDBUIKAhhwk7JJe0VIrvQseaqmfncF-jA3_Z6t--nTYGfqZrJaPaG6Cko4JZIqV-chHDGOZamfccOsp0zrrf2OTbmKoQowM0bbUZpwZ9OvbMUgc1oM8H0RUibCxYjF993CtwhLGrD7Mtnyj6ImFsQJ50kmY7Ril4nHvw0RttLzeomZpPPsc33DXpiXvDrVW-vNWPZdZ-NuJEOGnKfTHC2nT5LOzNZh_ZKns0TPp_ZpsRBTagtUjEaWPZfBJF2LLP5EpZKc1tTvSg_90s",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADe_zFMKXan9PfHclS9YSqUttYW_41GPYNLsSJ02hfiIvjQq4x_xbnxtQUcs3Rh4zt4YMrrkDqsaDYnCbvQ66_8dIKFy4WTl9VyRUdiQstc5HX_3gwiH-g3hLeoGH8AXNa4MSTQOHSwJ7AA15mO6w8J9Z9gmteQbTWnNNr9hAOwSQpcxb9IzI9a4jtqtxxouJ4YYd3n4d1iMGLu7PIUAcE_Y22mL66ZhOjQzbd0C9qxFSebYnVcq0JJfbra4xnO21q_MiYeD00lAm7ADpyCxIw1mYq0KrW42HtkaIYst1QrllEMZgSiz8"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 poin dibandingkan tahun sebelumnya (70,90).",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADu8jps2Yk96EOq-gyoEr8Jnv7z-5kLhphaOBcImfsUwSDNgI9_rIsmr88Xsk6oB5gefhtVMteUxkDqaiouTo0yOVTSAQH3Gahi8oTBz2xHH0fXGD9iXVz_GeQ0KPp_83IU1-qNWOUX1JV2RsNb_fZUsoeE_2aFM0AFyqAOSyuUG2agaSaxQ6nIAk_x8Mhzn-H--lwhomEbNUjG1pfpbXxuhjhHaWZ35RQ6dFBmIlWTWHDhcnCpjnC3bO7q99vWuu0-UYCNjqaL2JDkOdGoPFoZ6kxt8i9k_wi38JqzjEBwaw4D5A_-VZgHq_gu3yRfQobC-s5UP0nyicVCuLszv-6eFbAKTpqDM6kM7TKnyUg4yCACq6vBajPkyqfDimYGLpL",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADEQZ0yDVhAEMAsY76ONSYa4Ttpk21L3bDwmKmcj54Dn1uiG05fLaP1dWeig4av5Ubupt5fIfMWm-HJcA040iWFWmar8WpjiW0IWU67eLw_lLSGS1p_7GVD4gFh3dLMHqAtXrJU4McFPWGSirdQ8CCGBgxwhUzrS7EW1nWXR7NFr9-E_Qb9aoA0hVyw6gHcwxxM5DZGkf0zANI51HnXWQ-gUAhDTiPbfSnIeOzBuKxTcpg4CT88HI560jHqBmYNq2zve_tIgwt2fiE8qYvy814TXF5XWlN_t4BLAUCl_a4ZNl3dFfkpAAwhoq4B4fGRHLrdZ5IGYxNXjOukcxtE8f2eykP7o_z5iDaz3RrKUdPcpYWHAbhcqRZETvDK9UEPjb5-hC_Cd9r23TfNecUlw"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADoqHbQSFbU7yE0qLEtu1DTvJ7-fMtDBM9McdYdDbwMMWncYShNDdWilGog6gYgz6VAuLPfpz-AI9F4dGlZfLGmM1ZIZuJB3clnDQBFKwT75vw5BGU1h00B38hAu4LJtUc94tW01bJ4eTJ630YONkF1vuCmsVsh0HLxGonwZZ1o9HTZ1k73PgWgGK-UX43XQ7698o_GCAmuzcNG9gWSPynNxm5LkEMXQHEtBfEsOSjlUkNf2E7hCK20d_jRt6WXrGfvP8F-8U1wM9IM94",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADIRf8MW7l0vHgnXg1S8m6lnrUzK5ye5CSxi6EBJTtFlkviv8xbvtKzxCtp9zfAipx6FNboX5axNGUnDosNDNEEU0w9effybwZwn8ss-dz_omFBvhwYXueegwdWYXDsoRkxwmIBXagwoHYTb9aOR3ZZHAwIabjmnTJTWqHBfJleBT3h-dMRq0qIscni2BA-HilFV6Ni7DT0Fg5L1k8f5QZe20cYhp9thL1II_mX4J631RORAf39RzmgE7EHM7RK80J02oHaCzTKMakRzAXRcTZZvcs4Yo"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADumr1A1BJofLaHVBCVQn9TmtOiqvYKmFZv9qOaIMIcY9ziUOr8ChChnosZcBYiwMq5Aq-Sx6J_UaWbYNqr620sDlLFgLR_1aWePi7NV3TBIJVTMVfr9Zq4ClWW_tHMIUVLj4jYStKDt45PXQQbrTSfXz3Pyyp034_Vyqp1yr2vHp0PElTlMyRL_RUDSYIblyyQtwISgntnf3S9ULHgE5sGxRl-YEjKndDXPzGQwStvWIMWt0qmDqGXLvS66MUV2tcH4K2i4wanhQNoUY",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADDRpwyxgGpLgjvL96nZ8Ao3nlZTKlRVE7OO_AvvmHLqRYeco0HETWM2bgI-kj6ojrquo5T5msGvXeuuk_VCfud7jcPLcf-MLg6h0X4-DSLHDOMZHnI6fVeL5cmVQPO-nk8H_7hH9OqYhItsvJEIt4Cl3PZjmtf4rtcjVYVkx8gyLA82tSwIMkHqnu4sGgj4wOsFWt8YHaf5NCHa65oM1Xyy2_L7_6U7NDhyzvImrKgNDtHIdbvH32WHLcLugxbrz0d7kWbdyD2CYkv5Kqbw8G4TZ9fzk"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADr45RUzlZ_uF1v_3OPI_3OeAmFkry1dkodo_ejKZzXTq78Etouy5HVqh_z3wygs32xU210B055RHawhwl7bgto4XhUTV_aDJsjGnFtj7nA3U0WX7zraTmsrG6yyDIM9e3_OE0vcicvYQxfoGSrS5nlcVQ-hwNt_6a7eQM4vVNjEuHWm2jsuzp9gNnIL8zkilEjrlm9_GnR41uhQucoLwYpzxMFEtV9qpNihpy_a3cbfQoVQc7cz1wQzfkCxj8C88d8KPeReA5pzH8LNouiKdbX0x7bHDGKro",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADdhkQVb1TCA8B4GUXLW1_aSSO6d79fQe9UYR_tktwJZDTUInkNy4y4EM5RqO09R7uSjGy1CYNNsnZmtv0bbIDWfDP_U1_u4IYk8y_DkvGYTYyVCG88C93cK5oLuC9SDlxSjP9V7CwfLI_ZXyf0MAugycxmLkqmzkGY8N8bq0qeo8Nm3uVTudri1fsgAeOSZJCBlKp6qmJwrA95b1pSEkQQ6HWtYU4zVNQefx8cl2dCCdsI3BKOGXUUoVg9QjAcQaYO_nkb3DlIy4MZjsBG1Gpv1hHvPF4_9cBYvnM3e1llvM"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 poin dibandingkan tahun sebelumnya yang sebesar 69,40",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD4q2Tr1I1ZLqDV6i5lijE6zgfMLJc6XzyCYuecuTXzMY39Dmv-rzgQmD1ZPmbOY1sTlXTIRFbcRdOaWyZCBy9lodf-PfipYJ-oSpubY-G-ffLVWvnbjkpBj2vPVBF9CAvfmArdulMC6GsT8llI40RmHtwpH8YuHFmG3o8epncLETTpK7g7zkUS7q6bpEhCqLW8iUw0D0Ae8UDzygRY9N99AFB-QB1jIjwV5Hd0CW4kxYjjocqXpeTqTkzP75rd7-QIjjwAwVPcRsDoSgY2S4RbkuJWqhCVM6wWDsf8VTlAY2BX35ciHFnmJjY7ZKx9ZXRAPl3RoaqQ6HMfI7Zoqtt2s896_DAdtgBBPQpGxerOmgjksfBB3OG3mW2pwjJUZS7kMhy3iGiDLj9x0WnHougXMZ2",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADUO3sKy2lj6cwkLm3Fv-XcohZN3bcmh1S0OWLfQhNrd3VztngkUQRxKhn0wY2WY7GiZMHJtfMwy3hjyD-UgDtEV4g4a_993ZGfdXLYvAxnefW4EhBXnO0tRqdU30uvgHHEaAZM-8iXcWALJn4X7TBgVMncV69gLBP0vuu_zAoyZzqhXuqIzchhzz8FZBVBP10cqyYKSF9ukl4mGkVTKt3rU0BNxcBwROH-IZ2S2BVPylq8AIwj0_m8SD9JpAXogK22DYoH4dZuPSvF3OpuZMwJY0IWcf5HTtc5VGTPKpt9MO0oJKZxzCvk9YrYbXGm7IOUX9yXHirVm3WXeElZe_zqhzNofSbp0R19beG94ZCkeKmxQEHoHbQaA4LcvLrXcsiics5eU6vGzhSDiruaOhzcrh0_U1bzsNCuLbZ"
      }
    ],
    "publikasi": [
      {
        "judul": "Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025",
        "tanggal": "2026-11-11",
        "ringkas": "Publikasi Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025 merupakan publikasi yang disusun dan diterbitkan oleh Badan Pusat Statistik (BPS) Kabupaten Sigi untuk memenuhi kebutuhan akan data statistik keuangan desa. Data yang disajikan dalam pub",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD350XWwfOxCHFuIwBhk7ewrOCjsdO2ayXGY230bf4Wdt9Ptc7ZQkHcp7r9xtc1-G1-Z3N_zIwo-9v7J5160DSgkYYROw9osOyny7Bxh-zPiaSqeIdf-hQ7-ihzMj8NhgqlyRwz-3yqdyXb9QURBwb1LPQ_FD6F4-0PuP4kP2DLUeSlbg5AERCEklTEQ_LtIW8CtfNUQzCPyM_sSq10iEIjcKfD2wC78p1UmJglFdah1GhX9pIdNBklHZ8370C44OUBdZXXiHXF-sebgYj6vBpwE8bT9tr7Yg8Ye51BADqpTTiXZ1_ZQ4ileh4ZAyatfdyeVfOeeB_sV88vdssCC5Qb1h9QmJmhkeOzA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADXS0PD0vuiM95HZwRLet79nPv1Yeh32wfbVFH0ctBekYfiFFLTSx5XylLQhzJzMM5BlkrT-mWS2CMzvyfVG2Us3W4szibgpEdJevDzUa38IIsNaIzlyKe9CiLkBNOOAElw-LMdCr5zHLZdkqKz3XBriH0EHUPyt8fN5y1lXhZu33mNArAnCAv8nY2DupOPzuwItABw3JTp8aCqleiTl2IZ3sNPD0S4hHYRutYi690mit5qmMmGUwEtivrDsH1ok9o3srRh8EOONyEiD49OtbTSF2jtT0o3SZ3lzmF37GNaBUnTsNwB0du9hCitAPgQHIX3LIlZnYVo2SNEo53Zh-EoiLcOTRPxPvt2OMNhQ",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Indeks Pembangunan Manusia 2026",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia adalah suatu proses pembangunan yang bertujuan agarsetiap manusia mempunyai lebih banyak pilihan, khususnya dalam kesehatan, pendidikan dan pendapatan. Pembangunan manusia sebagai ukuran kinerja pembangunan secara keseluruhan dibentuk melal",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADWTGF92cIugMrW6FtIirph7vtlbQU_WoYkQXHsNF8OZVTiS78TYEweSYhFeTUkkg2ibVQj4793Esk9UX-KsJQtzqPCgT6T3MJ54hJx5fZ_qsYmGaL-UETVuxEdVUH_sm-Yivr9mvveDiFZhjvLm5HOVb7Q4LfdaL0z0kWaHnisTFUSpM0iQOs_q7O4n9c3VDCubLb4jljyy_CGcvkDTr4EOQPrE8I3XGitXYP9MJbsEy4Q8kOu_cmx6fhDHMwB8Shn7I-p80oqMA7ptQFRzyEo3VNH6_CiyQtr02PrsrXlxEB4Z-XCGzMOgY",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADDGDfZEKJKKLGFz-IU0vAh2y74vfhkNwjv6cccr4X53dncNkIdY_niD781FQCmt6X8j8rowZZ5PdK3jrQKISA1iCX6tPWgy5phR7tPnSTtnZ4E4Z-g9gCAJCLrjlznNYbpRIs5DFYD9djtM2vsj8py50WieT79fQkoofqU0lA2A3igZIbjdev0fmzoux0ROVckcyBK6hMgj1o7Av-xCoGDiYnapHytMp5JXA0TA-5DzzTgJbTM7R3amEB50o2UW-EUQ0bYceBrTQZlWyiHJcpB1eE1MfjGkuauIO35K-y_uDMiu27iZD2lzxf3_0",
        "ukuran": "2.05 MB"
      },
      {
        "judul": "Kecamatan Kinovaro Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Kinovaro Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADtR_7LHVzCpCWSPDq1EtuVYj9dZVxrkrhh4OpVOQJsx-JZ-WK5BoGAu1tpCdPvh2qej1uxp7pCypY3GQlUslCaluVCYhtGH46RB-wQRKhuTc7OVh5avTq3z0ZE0rgBEnNpIbaX8-RV0pTEaGhN_1ADl_10uQBnHA_JmOJ-C5osfU6LIrwNEdJlYDvV0h09641ubedcpggTLvDqkbaf0VQuJyOsTTBAQV2fwCO2_bUEnOJU5OnwY5MmaI2oo3IDX4YjdDQt-sXmIX5Iaaw7wqQ0tCsf4V7KqC-RSWxgnM1AQoHNFtba4i-sQAULQaC",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADwQBOEqpKEjOL-IDSMN88tfWPj6ArgkvjfOgsQgIZhrbiUL3UVDz81LKAtPP3KdCKm6Caf9vMTrNEsFwhCrgZnZ-16HhRabl5HYBh15XX22wZUPi8IkvnAqayLqHMdFhKt4j7rxqqEMdJRjYBMYg6VNrgbUISaAq-hXqahJ_Vc4LRzpetCcgyfeU6BP8E3zzka6FgJthhImCaJ5iBIOmdHEXZu65BB60gJqIcpXIaXJM3MNv7CavQsMJJm-Eycw6dsVxI5KAO_WBy0g1FGJhY273KYsuQ0gwjJbuEVEyn2YQFqW4RwvRnfDxqHflmwVgr",
        "ukuran": "5.33 MB"
      },
      {
        "judul": "Kecamatan Marawola Barat Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Barat Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tah",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADdA2AIvUzcc23PSmT-_eF1Wn9KAhTFD3Ord3rX_US53nSqKn5dfiZnZRYLoL_ObPSd4He4aP9QyAPwNjYtIvaDGxetHfnE3rBSvkebSp91JXEad_-pCQ3IDg64YCnU-WEGebiZ_ZdBPBMnjszx_oyLaVkM3wWm2JWj97l2DBNaPJvAQAviwIsHDp9RvBlYexuKDKBfIVeScup0cH8QuU7RCgMO1QelODgsra9PfFM0wGdhC5DXGi0uraEaIVl_tZiyWsRUYBKCIPkvl7rkW3mABDNMwy0sJfrgy_9FhTURoFPUY42R69BKkB-H6mKS3iGMoUD",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD9x164UGL884QcxO2NsgJ0rQGmiPp9UMcYaeP4eIpRRHqplsGJFFR4pDIZhMq7-uNKYoZtVVsJC-rTWmxc66RKHfOyYDruD67FMo8-7k6q7RZ4kxZ1UiuqYRRb3oz7kkVrBN7HduQCv-Q0D-omEctQ2jX7c2l9r1LOjkgfxUJtdsH6Fv4b3ifb23J74mEfPPnI0MDIoIAQYAdBEzd7JrdkmCZQ0uZpA7vKYDJHyIpn0MUwTkMB5dTCPkQhOiKJhsu-2Vfr5ah3JDE8uqPp-SSzSbGra6A61OOvv45gVIrhr8KzmPBcyQRqagL6urpidil7XvPVSC0",
        "ukuran": "3.91 MB"
      },
      {
        "judul": "Kecamatan Marawola Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADv8caWOeRm4uLX87gwOUEzcsCiq-KzyeGafQiRANjiGZxBLJFHIbIVsu1jK5_wWvpaSFjIptRw5aUb9-6slIM-G_6qexoyFrEpnuib0d9kiHhP8AQnZoOx0mGAI1nwMNQ0ng4cIxC5pqfbYxAbgwc11v7-MyowKFy1ozcA4HT-AQ2TTSe7f417rYhF7i0_AwSMkGOBb7qz0QeTLqtBXQUpWf_JLrobL6vzZ8m7bL931pcWWVN74uG9Eac14Bl-ipDenlA9uULG7R4169nCEdxgI8n8vvnM_yP5MkTM10LtWuI1gjRFsYhxPRlUp6Z",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADwzJ_og2wk8rGPGy3v_Y0lWU7ZFEuMKrlJc4rYLiGXEkKUXWKTq_RUVk7s_4J9SGVN1hno5-BUrSYXapUoggJs4_vHUIQB_IofSWYqI98D76J-yPt3Jf3yeBr13Bmh1bzfCRUF1BHkvBLQEkzkSpbCkTQt9YgFoYEmiOd6OoV_1eXberjMoNL3R5C6aFbqZijRD53mkmFzlb3BuRblu0JuO8UNHGCWA7k1EoDKrNj-SAuq0ut89mNWsWutKfsReRBZemfq50T6cQUh6OV9oAevF6NEIzjraJlJPvl4_wGlHYsDNVuVPlWhHaZrPpOkwbr",
        "ukuran": "4.55 MB"
      },
      {
        "judul": "Kecamatan Sigi Kota Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Kota Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun se",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADamsrTwnJCCjgd2EBaNtelP4T6t8LuRIAEgg6oYY5pwKqG0A3tZtWLkXXXwyytsLhwuPrXjFEV0ToU2jtQ6pa42NJtxhv2VkHGkVx3EWsxcnzQdgUl3DXGItXGr_yWgoZ4fpVBRy0qiEGl6ihX8kEZl098AkdkM0PdG1HST5erUh2c0QXhi5oDD942p3Ek4kZVzMohqyEXTLvYxoxR6HLwJBusWksJlWxePP_br6zvegyGNFquwIGDgqQ9hRnowZi5zuWspOXAsM2GZsEovNO9vpmIoyu9I5laVVCtX4E7CfH47AO7J0m5p9Nx2I_yA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADLZUHs2e98vsyauG7ew0TO1uRo8SjeZg50UPuP29YITRfzDaimvOoCSqChraoq0QDrUcue0ozaqEg-K6-suVX4ahcHa9BN28g9KLpUfZoYzRhfi_XDH25tgztxVNm9M-vvefb8KoblqU8AYQHVyDIhzIyOCyXJ5XraQi7fm8z7FBZNqdgdCWDnxCgBHyeHv6gTEJnKxSjlWxbwHRvtmMQ-RtqhMz5L_6MDtfVzgoJ_jdAO0bEdBNkH3a63tMATiWZW2r48ciliOk-PgzRz1EG6v6mxByH1UUtNfAHemV1hIasv2hTWjXxkjt_GCWTl5OYEA",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Kecamatan Sigi Biromaru Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Biromaru Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahu",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADEKqgbZhWHFiVWYb7xS0wecTS0BhYW-ESFifXEv9BUEFqV8JMsNEEWt9bp-G9NkBN0w1bN6wr6zgfDck01n8aTT8c8NkHxU2blr-f8ffaHzIBQBlg6pYRS5wl0mU29xuUyKFWrjdZWSLF7r7WWhwYhK4-cWDtYxJDH3pJ2rvjPbcgWsJY8weSrrdTL-p8lHecq833bN1GBdqMcLSNPSBQv__LrzZa6Etokv-5WX-q3bPs_vWAjZa1Qs8ie7MM_H-2O3GV-qm97OrAeGCPOgaGoHXp7dzO7diwn58oshXF_gWPof4xvCnh9si_31c3VOcQrxg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADzyWOvnoFJQxA3R2I8rR8o2t2Uz7-vWTH5tU-_x1LjhE-_o7sQzhEU1pNj5khNyJCNQu-4f4_4Uub24tuMwIWMo4smZB_4iDN1yvn-MJoxXJ2gAJh0ROncQJE-KNPPqE1BIeyqpoHV_aM_5GawsonC-gFB542Z1OceKcgNcaUwlHq3zXBm-bPX098EWFZ36OMgYPAolEDARmbJshSVlxP4XjjGrjSut1g7VcI62173RcZJEnZkb7SQsWvQPPCjfxWD9iLSr0mh2XTsH6Glj-EKH8o89GfShpm1ElcT7nVVj-Jva9lgryujy-6cwa50h9GxE9Z2fM",
        "ukuran": "4.60 MB"
      },
      {
        "judul": "Kecamatan Dolo Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Dolo Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun sebelum",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADblruPxmHD0DEqW609hkO28weH9V3UcHVDvwWKAzRqcDPGy2EdHu0MNGmIz-VlkMOG9LiME2cNodnBzE7sewRasxOSw-m-IVzXd6e_2GBkV5NV5a51DpspO9cbL40EsJvpffgokkO6yOxooOJXlrCR7Pa072VzqVupQWfxEtmCfygo7Q0Tpu1jtbtHHTorlxISl2My7Tk8kYjA4fZIx0CnXrDz1KH23S8WVqVk4UKQRqyRUgCT0eaXjEclrKkuFEAIefLRnMrSJIKazo-TkF3fmkdcLdBAAUvoYdwF6XXYUBWtW7D9ndX_Xo",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADu29NAHB14rqxE4KEM9KE0G-gs_cjvMD8EOXmwEvytP6K1njqFp7Wxp8fCbYaAa_9Zwvo84wD4tgTc-ahElw_jegAZHoAVf0gKBlaFm0DW5pTN1MSWinXnBMhcD-8JpwKobbm0iG77r_0_9hKCqJFTNtRmLWcOWXeOq1IB5vyh8iUezhPrrr7mID-RmK7b9Q1zzeuieZi3vOcrOHP0I0bT6u2adCj-YpjJSmjLBLpV_gmNEgQBvCbJrK-xYKE_wUPEBOuLO8MLd4anFPItX5vgK52rDFI4F_CRr4jd_j12hz3y80ytnecPEiv9_Y",
        "ukuran": "3.80 MB"
      }
    ],
    "infografis": [
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 (1)2026-04-06",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABiqXwTUeEuub9UcG_FGlsod83njc1QNoMYDQlcv4m8o9f_LkjmpjEnqAkjgz7q_3rdmMsIcMRJgu8QY_2xyFgsnASrMjctc_zAxHpjb8vMks8dR9lxhfSvgzd80WKiRSTYv1lQmsiLbOkXu1-VnIeGU2YBFD0aiqTQI5YTZiZLl09GpZPd7qh0GqGKAtr9FmhWStm4yTo8x2nwIv9fu5EUNcwYmq8IFx_9GC6XSmTVaPWkmZRMj0tlXfW8LxudX0UhbLt40z82na9lsq6bLIc6ru2nEUFTm5qDWlus_WMUoF6Gx_lQMpzLBAcSWi21PJmHRPyzQqCKd1RvzekvIL7GvKDfNcRrA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABiqXwTUeEuub9UcG_FGlsod83njc1QNoMYDQlcv4m8o9f_LkjmpjEnqAkjgz7q_3rdmMsIcMRJgu8QY_2xyFgsnASrMjctc_zAxHpjb8vMks8dR9lxhfSvgzd80WKiRSTYv1lQmsiLbOkXu1-VnIeGU2YBFD0aiqTQI5YTZiZLl09GpZPd7qh0GqGKAtr9FmhWStm4yTo8x2nwIv9fu5EUNcwYmq8IFx_9GC6XSmTVaPWkmZRMj0tlXfW8LxudX0UhbLt40z82na9lsq6bLIc6ru2nEUFTm5qDWlus_WMUoF6Gx_lQMpzLBAcSWi21PJmHRPyzQqCKd1RvzekvIL7GvKDfNcRrA"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAB-0STcFaQasVXORLKw5O2qj1WozxPlh7BX72UuvuZfu-TRZVUnA3tR9_4bJJpJv695aNKEevkwewJn0oL8Wc9wyDP75STC4YsShG2EFOP2t1RFozxgt-nWfMl9zlEMXpGHbu0sLTGzYxGTYZ_r7g-YcwRcwI1sBX7981lxifckNx6dBDDrUyIcsCpOLFuNtbjZyIqoICL3rtyoI2uMctyJNjlJkVDrVQBXrdbZ9jnYazON5Z8TUlBpMPZ8Qd8dIdUj38Vj2rGDeg74Ag3dwuT6WARX4vDVB8",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAB-0STcFaQasVXORLKw5O2qj1WozxPlh7BX72UuvuZfu-TRZVUnA3tR9_4bJJpJv695aNKEevkwewJn0oL8Wc9wyDP75STC4YsShG2EFOP2t1RFozxgt-nWfMl9zlEMXpGHbu0sLTGzYxGTYZ_r7g-YcwRcwI1sBX7981lxifckNx6dBDDrUyIcsCpOLFuNtbjZyIqoICL3rtyoI2uMctyJNjlJkVDrVQBXrdbZ9jnYazON5Z8TUlBpMPZ8Qd8dIdUj38Vj2rGDeg74Ag3dwuT6WARX4vDVB8"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABO74G-fyXY7ZtdWz0FYQ3-ZScJQs47widSbEmjFw9yasfmyRZ4mzBzklebAzeKQNzVo5LcIFHJAlH0Ns_iaZOVDgKhRr4lLSk-YRcTDn6K6LMjlpzBzokq3j5b8UT_9Yli5skFwKKwSaSQgobmYD6ZfQCPbaxhyKdZqvLsmzw562upaih39pSKViarhvN98lC9mZlDUMgMj-hI7LJIRXAQ1MS2hXBO5H5qNF7BlCByoZtMA6BgaQ_6eXc0iouRn-hN_qh2olGG2UUZ2lB647dLHH5Yfaz2dk",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABO74G-fyXY7ZtdWz0FYQ3-ZScJQs47widSbEmjFw9yasfmyRZ4mzBzklebAzeKQNzVo5LcIFHJAlH0Ns_iaZOVDgKhRr4lLSk-YRcTDn6K6LMjlpzBzokq3j5b8UT_9Yli5skFwKKwSaSQgobmYD6ZfQCPbaxhyKdZqvLsmzw562upaih39pSKViarhvN98lC9mZlDUMgMj-hI7LJIRXAQ1MS2hXBO5H5qNF7BlCByoZtMA6BgaQ_6eXc0iouRn-hN_qh2olGG2UUZ2lB647dLHH5Yfaz2dk"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen(1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABE244Fm7Ybo-vns-3qLUL0f-uJ7pQZ8cs_wOKoxSbptGdb0994kl7HrOn0OjH-MDx3UvHdkNz-gx1vcLoFuMr8xqDkOj3bd02TKOzy3-KWFquqKzDsgUAJkrnCo6A7KaKIm0GyUHsp7krdERRB-XhYUu-_nzkn4PCW26MDR41YpdfWzDINNgylJ9lPXdGwFCyvaIJ5-SjP2Dt8HAlzHURoKI8_2njZ6eR6I8MeBbUnKw-iv_Aq52BttOiEm-OtNdjCUUiBehuR5FI4zX7-eU95pmm9o4m8sxfg3noKbjOucedKQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABE244Fm7Ybo-vns-3qLUL0f-uJ7pQZ8cs_wOKoxSbptGdb0994kl7HrOn0OjH-MDx3UvHdkNz-gx1vcLoFuMr8xqDkOj3bd02TKOzy3-KWFquqKzDsgUAJkrnCo6A7KaKIm0GyUHsp7krdERRB-XhYUu-_nzkn4PCW26MDR41YpdfWzDINNgylJ9lPXdGwFCyvaIJ5-SjP2Dt8HAlzHURoKI8_2njZ6eR6I8MeBbUnKw-iv_Aq52BttOiEm-OtNdjCUUiBehuR5FI4zX7-eU95pmm9o4m8sxfg3noKbjOucedKQ"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 (1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABEFas4K_RP18KG4j2rEIqknHhg2q39wOW6TxqH9T9CDrheepiCs6XeELCta7lGc3gNbo9IBkWJ1RsmQCKl8Ss5WuW12eVccAJ7rqql12xG7IFNAODeVIeHrZkZSmepZJZQ_4a27RWneWrIx-fG_t7ozAkVCpCxtQx5GCWCPWhf0ais7rOU59sHDC_VbxHljO2wxaVM_RDoDx9a32-LKSg7AcKUM7IrKUdtqDdLmTK7JSwIlAFgGtnvemi9mcf9sAsItveKRYrWUxTcWlQCid6NtLHnRY9vg1wRLN2lbLUWzXB31nw8_UUw1-8iLeXDJMWtKG4eB1uBoukKSHIUk3GpXEA2k28wQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABEFas4K_RP18KG4j2rEIqknHhg2q39wOW6TxqH9T9CDrheepiCs6XeELCta7lGc3gNbo9IBkWJ1RsmQCKl8Ss5WuW12eVccAJ7rqql12xG7IFNAODeVIeHrZkZSmepZJZQ_4a27RWneWrIx-fG_t7ozAkVCpCxtQx5GCWCPWhf0ais7rOU59sHDC_VbxHljO2wxaVM_RDoDx9a32-LKSg7AcKUM7IrKUdtqDdLmTK7JSwIlAFgGtnvemi9mcf9sAsItveKRYrWUxTcWlQCid6NtLHnRY9vg1wRLN2lbLUWzXB31nw8_UUw1-8iLeXDJMWtKG4eB1uBoukKSHIUk3GpXEA2k28wQ"
      },
      {
        "judul": "Poster Luas Panen",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABpFIt8mTvMGFGl0JWfRiLfld6M4yfnKP6tPSkCJi4eYG3RIV7z2B0vHT6PamVsJo47bmU12FmXYLhge5xUBPPY_of-mKoRxuoQPPPmb1Ag371gFlCwCRP26bf-9tHizopxcFdN-0MLz0jK0P8R0OMmqSasQ0S6k4GZC7DykCCTcYP-WXNUuYwVh22Vm35_s7mroYULHGnOqrUhA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABpFIt8mTvMGFGl0JWfRiLfld6M4yfnKP6tPSkCJi4eYG3RIV7z2B0vHT6PamVsJo47bmU12FmXYLhge5xUBPPY_of-mKoRxuoQPPPmb1Ag371gFlCwCRP26bf-9tHizopxcFdN-0MLz0jK0P8R0OMmqSasQ0S6k4GZC7DykCCTcYP-WXNUuYwVh22Vm35_s7mroYULHGnOqrUhA"
      },
      {
        "judul": "Potret Pendidikan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABlPEzOww6Ayo8eornQGb3P6gt-_FJwp9ERx4n_Zik0uYalsT-9_-bp9glhZs3PoO-F6ql1zraK4m0gf7_w-WAyF0UmsVegK7iccygd5PUfoXUcrsnc9yGC5vROZzu6JTxKs79QuoCnMy91rFHZAmYEnQLVaXECwHGI-FCEUlSzyAiXAjBPWcmsqn7w7FOhFzs85sGKwuJIT0PrA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABlPEzOww6Ayo8eornQGb3P6gt-_FJwp9ERx4n_Zik0uYalsT-9_-bp9glhZs3PoO-F6ql1zraK4m0gf7_w-WAyF0UmsVegK7iccygd5PUfoXUcrsnc9yGC5vROZzu6JTxKs79QuoCnMy91rFHZAmYEnQLVaXECwHGI-FCEUlSzyAiXAjBPWcmsqn7w7FOhFzs85sGKwuJIT0PrA"
      },
      {
        "judul": "Poster Garis Kemiskinan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAB_GP1pZ1jHNS3xiit4QjUiopB_DaD9T49VwNzbJ9__5uvA1Mk0zXVrxjvbvEYRZTe3a7slVhmfNBMVutR_wt6w0Op4NDaXpV88goNLeXqXHJVh9zSJDp59u-zgd8YjCQ-lWTfMbAJqAs4Fti8wRZLiltERDDDC3rwo9ErtpJPj9n-5QLuO3zJycEZyiNU0RqUa-2pY9wlAgGMfSe6qdJMK-ruSF4rPg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAB_GP1pZ1jHNS3xiit4QjUiopB_DaD9T49VwNzbJ9__5uvA1Mk0zXVrxjvbvEYRZTe3a7slVhmfNBMVutR_wt6w0Op4NDaXpV88goNLeXqXHJVh9zSJDp59u-zgd8YjCQ-lWTfMbAJqAs4Fti8wRZLiltERDDDC3rwo9ErtpJPj9n-5QLuO3zJycEZyiNU0RqUa-2pY9wlAgGMfSe6qdJMK-ruSF4rPg"
      }
    ]
  }
};

/* Dipakai pemuat data (assets/muat.js) sebagai cadangan dan benih. */
window.INDIKATOR_AWAL = DATA;
