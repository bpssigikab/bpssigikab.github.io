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
      "abbr": "Gini · 2026",
      "value": 0.202,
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
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "nilai": [
          0.291,
          0.265,
          0.281,
          0.246,
          0.252,
          0.202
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
    "sub": "Perbandingan lima triwulan terakhir, TW II-2025 sampai TW III-2026 (tabel PDRB triwulanan kab/kota BPS Sulteng).",
    "label": [
      "TW II-2025",
      "TW III-2025",
      "TW IV-2025",
      "TW I-2026",
      "TW III-2026"
    ],
    "adhb": [
      3362.68,
      3376.66,
      3602.4,
      3569.78,
      3785.56
    ],
    "adhk": [
      1842.64,
      1841.12,
      1939.28,
      1884.65,
      1951.48
    ],
    "lpe": [
      3.83,
      3.63,
      3.83,
      4.56,
      5.99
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
    "tahunGini": "2026",
    "provIpm": 73.69,
    "provUhh": 71.29,
    "provHls": 13.36,
    "provRls": 9.39,
    "provPpp": 11390.0,
    "provMiskin": 10.46,
    "provTpt": 2.94,
    "provLpe": null,
    "provPdrbKapita": 131.643,
    "provGini": 0.277,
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
      "gini": 0.301,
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
      "gini": 0.275,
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
      "gini": 0.267,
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
      "gini": 0.239,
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
      "gini": 0.234,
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
      "gini": 0.226,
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
      "gini": 0.307,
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
      "gini": 0.214,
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
      "gini": 0.247,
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
      "gini": 0.226,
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
      "gini": 0.202,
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
      "gini": 0.224,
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
      "gini": 0.25,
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
        "judul": "Pertumbuhan Ekonomi TW III-2026 (y-on-y)",
        "nilai": "5,99%",
        "gaya": "",
        "ket": "Dibanding triwulan yang sama tahun sebelumnya; 1,82% dibanding triwulan sebelumnya (q-to-q)."
      },
      {
        "judul": "Pertumbuhan kumulatif s.d. TW III-2026 (c-to-c)",
        "nilai": "4,86%",
        "gaya": "",
        "ket": "PDRB sejak awal tahun 2026 dibanding periode yang sama tahun sebelumnya."
      },
      {
        "judul": "Kontribusi terhadap PDRB Sulawesi Tengah",
        "nilai": "2,94%",
        "gaya": "",
        "ket": "PDRB ADHB Sigi TW III-2026 Rp3.785,56 miliar dari Rp128.547,05 miliar jumlah 13 kabupaten/kota."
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
      "pada": "2026-12-21T07:27:36+08:00",
      "oleh": "Web API BPS — tabel 278 BPS Sulteng"
    },
    "kemiskinan": {
      "periode": "2026",
      "pada": "2026-12-21T07:27:36+08:00",
      "oleh": "Web API BPS — tabel 90 BPS Sulteng"
    },
    "naker": {
      "periode": "2026",
      "pada": "2026-12-21T07:27:36+08:00",
      "oleh": "Web API BPS — tabel 91 BPS Sulteng"
    },
    "pdrbTw": {
      "periode": "TW III-2026",
      "pada": "2026-12-21T07:27:36+08:00",
      "oleh": "Web API BPS — tabel 287 BPS Sulteng"
    }
  },
  "meta": {
    "terbit": "2026-12-21T07:27:36+08:00",
    "versi_berkas": "sigi-awal",
    "catatan": "Angka diperbarui otomatis dari Web API BPS oleh GitHub Actions.",
    "sinkron_terakhir": "2026-12-21T07:27:36+08:00"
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
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD1oxoXMlH-kmHOVN6J-yxE8A9QEnyMnhG2_esedQ6W63DfA1G2RrfYxGLeWrFDkKyic_Gzvb6ljuYP-dusu4bq9wuieI2HvNZKg3FcKEr8stW0wNbmE1PtXn7cr4Ac5UFD9HfAmX6RGc-jUpFwKIALqnI7ClHwKfEmxcitx42cXmWoaTDpnBwZIKyUUrjwQiFu9XcMCPisiKCa32QEmlIxIEekAIECJzpKXMIaN2FBClyubR12PaT0oGTOjzuVmgAUIgtwJJLwGoYsodrd7M",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADByAwZYmYeoL8SMtkIvieX856koGzBmjL4CxQtZFh79l8gZnTMFO_hy0zUI_3L1mrTIAH6sVgg1aUy9etZGKTcrlFKR5ovCuqWLtfiqljDzrX1UZGpkr1HWtgcQmNZXxEpbAr0RGg2VIPNbYA8DFvO_wzLZdI0cJIj4NKUy4O0t1lB8BtSjLSz64q9aeSokEl1FQcyQ1kNWeoEtsBqANZqZeQ0MDaRxX34F_ohZ-se7jFr-CjDHAGrpVf14Y3Vf5gxuPyUpodMZOfHaB5LmotFKjpultEq2Y"
      },
      {
        "judul": "Pertumbuhan IPM 2026 mengalami percepatan dari tahun sebelumnya. Seluruh dimensi pembentuk IPM mengalami peningkatan terutama standar hidup layak.",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2023–2026, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 70,28 pada tahun 2023 menjadi 72",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADbZcBNt7qaPPbKuEJ11qFKCjpzL3BSvdYczwiukCctV6zixNif-3A1-Z8Dpb6lgSkBZ2eUImGurFoVLeMRISNd0CY0zVTEivZ5Sd_AaX03GYQ3aXPDWz9otylGwjSlEwwB1jIjj4tVuRz8OcAzzkuhvKMdDML-o-cDsXrKQlUL1R7D7gtIRKDbsqMF1M2_Q2r6etFvjBeNxDPBweF_Iz7fGP4A0RodVLpfRc4qsKwAkNQmvshkfmHxgOa9POvBMMwcL8lxgS_CpvoT8lXUCkzZ8fhz1uuVJfYyqX15QE",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADOpDZs43IresjXp6zWobsnQAjmO65712nkXzIKGNrWCNMLBqAOEZoOkJ1Le83z-DpUDBUv_BA-XdGua968G5J27BVyxq0hHrojqUuEzK0euU45ycxkiK5FzjwaRbs4AHCGoSGMFkC5cxqlSf5PLtD2_LU03Bw2g6_6vlW-gDoIdGijWDgCk_fDKc4ByjMvoVv8pMES6vhPc9XtXdID1GrEXMjeyba1csZeWD6xfdeB_LKSBacnysgh64eX5SttXmmWVhSgBahvvcybdCJrqpugE-YM96zlAr--Xc9RMC4KN4KB97bhQw"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 poin dibandingkan tahun sebelumnya (70,90).",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD4FISekIUDgh4coyPySWvkc4-kldERFVsdvHqZs1WxzoUzcjoGetrmPD8bqNO8FtmhKe-jJEqDt0CUyjqKeJzOqBTZ_rDtPGtvRxkFOnaqcWAYTTyk68beizuo3pN26Agb7Jf6Oz8ClRvqqMqw3ZPfvhv70TY8VQGTnet-GSVyPpzPL_Ngv1gKmnIIwKKejvkfvuZGCAMWXNCYGaOcaLEnUPBYlhxIRtbrfCi3s5pqT-WPBBb8OCWYFdD6T3FfcMeou10Re3wXTj5UuraxvNYywR-ArhNez9cnmf6ENX2HhFWMEVVD7WseIW5O-dKIrDkAlAYB25JA3rGVqezYLsMC4KkWMGMLP4lpp0I6cERP5xo_46uD8_oBTlN0QJGeCDu",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADg6g7NTP9ujhu7PS2fkx2tvTlRMGAfnFHKnsrliJhu2CcUMj48zieJnloZy-EC493Q49CtJMLyljIZEd23Iai0wgWYlf3JsBseBKNWkEbD9nfccCFCay7WWhoXwGzPOoIrHT7TkI3kojJj2_d99peHyJlDoKcmxRRCzPGlkD7qTb77UxARFH2xBLmy6x2NsNuGBdxh_XQ99cXfmReVep9Bk_38RHqnu3nuXBbLwBV6EC9dcse-y1T1kPQURqVjC5COqXueAd5sg6jifr4ptWNA8KjjqsQ1TXRyC0iV-xBBubo-xhOUSFITj10YuRcGqJqycjxJXwY0tmCC9cToEqDIMTreatGr9nv03ri6MTx8KVEodV9iZgY-cjrSMmKLcg0XC-D3YUb_NbeH6wgeg"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADh9EcSFgLxa1JQc6WXQ46QRwhVQPmz0TaRnKAKHsy7jUJm7E1I3hrT4bPONsqThujOdRMffEf6t9hbDzeyVqpiy4i3MPbjIyO1PCMRZ8gqabVt2icYFS_qOjxYvtTUr-FglFfTezt-OhgvtY4-RhVpclmlTapVjkq6Itt80V7GCb3XOkU3nwev3HpYvUtVEM00FuSM0IjQGVdBMWXpA9r6mN2zGJurBEN5t7w4FNLtTP8Z0g8ZaSghXCAIRoYRf3SfMgxkfQE6PK79wk",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADLjiO44x1meBy2SfrX93y_nrIvpSfxM1yaeQa_DBjhco0jpCfpRGXw_USX1oanS5csxXdVmsIRDBrN4Z7Yb0JbiA8puA0fzsGoYZI3hEDJtzv5wpyhOAn5LD8e8WqrWaWwOPnb8aAwPV1q5gsoQMzc_twcgriUooMEucoQLAArvoURp9DBHmAXnn6C6p37Q36K6Ilf2LR4JZulmlhjgRX7HAVVYDXPCF7J0cQsGxBsGXAffkBndYxcrt963b8ZP1fIpegscFnx46GoncX6TUS5LnbdNY"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADzwL1QPMJmmNHuwpyiGbm24KgY5DBYfoqjaVJT2w90KJgfYLD5FJvvYtZmEX2l0zQBvGAxfOM70sKH7UiH3Mb2gQdiS7sJm79qR6evYw7OchEJ8XjNzv04mrB9iJBeZPvIwrZ8qEDXjcW_Hhk3c-JP6Vn_-a__kgn5Xk3b6bV5kke9xkQkkbNMd3hRiRrG0M4ReiGkeUdbR5M-oIcBCc63c8ZYvNNlD6uEDU4_nj0Tobmqp397kkXqgfHFxq79gej6jx0o0iOvd3Pswg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADXYmJqikVltcCicwdoxGskPiaYN5BtbzvjIk-vy-_ORvxV153K37ul1rniU1HDBQgUbMjdY9UnDr5bXkGxtHr5QSv176eq0WZPxGva7yVr-pu1mzch_eMKcUzYPgYqNVNv0rXz5qfzoqQpNGie47O-pMFp4hmLmnd-jN9aUlA5lFeNnzDr5hK_eJNKt9zbZvQWTWVJM0xErCCvEmELUBUmJFYNO9TPFAqGrenhIfAkpKefPzukZB70eFIMK9kUp9Qufy3LQZkKFphfp6sm6iydxMaj5Q"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADlUYIo20CF_cxsH-GTQVNM156tx89X0v5JBzWJ2DQKSXzDbRm0HNxzD0OGm11D1BJvF4QdkKhTOlmRtSDLO8oFsSQtI913p8rAk4Qp0dTPEi6pkEio4I_Z5o52VkvEpCewq4_fe2YG3RNnGoaJVcw9dwnLnzpPJ1d5K2blkNvjx3wC5yRYGaQz9iOLI3CjbQBnccYu6-r8ABg9R9ndCGYL23juw7Pnx9G-3FQ3lvhuDTSORRfgY9wF-hmyqyEXRBs2ORcM3Smvc2JtY4809JwJBgp1A2MXCE",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADIW-jfSjcVnDf-OE1O_mri5kOxiJMe8ZKGegKGwqwaZ3nlcmY7AmCPyrN0PqFgV_L3d9rb57yBuUl19YXZ6W2yfxJiyj5TDgDNw7PoBZThcJLt61itqJzqUl6IAw-7HOtyA3KGc8v3tZWRGFvbiEmjBqL4D_ANQb_c739eRKB6q6TFHRQZ_gQheCe0kCAC79QyX3hDfXtlMKT7_9A1XwVJZIeG8_2R-HN2YKhYDFx_RorkbOGShevdbwx9hba96RTffhJMXEgG8uMhdgmmf71tgbVnij4wQenx3LcG6MqLlw"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 poin dibandingkan tahun sebelumnya yang sebesar 69,40",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADdDtPcv3TTNuX6Xlkt0tOMTlaqaIhGxZjyAoE9nAixN7E_wbHaYFuzwL-wd5SGFMFLrhzFD4Xcq5R5Wq7ooyxPaQtAq-UQh2g_VBnZflyG5LRHyrLaiZtx4d4nKSE8xKC8n2BYIcKGHXyh3z9Y_yK6tdzdjEftnZSKOBidK3w7ugyX6gSeITalqPXJ24oN1TYlOKK04OJJiZv21u1IfQjvWKlwxrpCAAPWIdaTbUPwInX_1GqkL-j5otMVCCzHtpvRlL4ydNV22VV_ErI9P6tkIDw4csk8D8Na6fdKDR2F0VjrAxP8aJZFowvY1qvaU5UzOM35ULYyu8jM-3f5gWdfthYthJISAdtFOnIKmd9wYRyspAYO-vrnK2PyssLAZFqhqNX_FoEcreNdUrx9R9atE7j",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADNjw4C1vKI7WDQ36JI-Mx7_d42YI8Q9KBGsTQmTMLRdqF51V3acUmr2JGVnR_CnPkbueLymx7jdSnKn35aqJEIuvpNdYRCBqHYG9P6DRfolpnNHy3LAjqfhn_DNRu0dmOY8qNGE6Ou9JmXESjAG5z6We0NUNuOmlhYvVQGaPwgNwsi2Rp-UAOIk7ltXe5muDi-_goOsIi6sIlr_t_gyl9CFBJQOR2xxs1ghcTTHjr9wBlgrw6hk12tdvHOiFVtberYRGXt522fi5sMKMfpfrUf2W83aCno2U9x7ovH0EyrT4GWfBomCrZgrqvdh96yXTxm6UeN9g2h2Z4k4Pk5rVA6DkJrFxxbGXyrLLmvKj_Z8FNwF82i6fsMwY3EHhbfcbw9CPOA0YD9hqD33wNHTypatoBL7HzkplksqvV"
      }
    ],
    "publikasi": [
      {
        "judul": "Statistik Potensi Desa Kabupaten Sigi 2026",
        "tanggal": "2026-12-11",
        "ringkas": "Statistik Potensi Desa Kabupaten Sigi 2026 merupakan seri publikasi BPS yang terbit tiga kali dalam sepuluh tahun yang menyajikan hasil Pendataan Potensi Desa (Podes) 2026. Publikasi ini memuat gambaran wilayah administrasi pemerintahan setingkat desa di selur",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADRkaSJhxVxygtaql5K7QQYFQxoh4QmbvTRlqxFooNShWdqiNNw_KTfNWvvaRKqccg5yPGfMu_nSBtjKBThT0CCXZ97CVqsdJ7whkP_BXSb3OjvwrH4kT5TSKVUi3nzglBDNHiplbImPyS-Z2pz4X-6kXiIRoy-_ph5m9zd9rSNdUy3PsR9-sqKr92kQORRxRKDK5FVA2XVkuAuGXdoGy4fQAVFPIubxTBrhr7tvKt_6KITfkNjAj97oBsObTLdgXErFPjWh93mxRNSQITPgEjWpQNV6WmHJJGtErzrwzh032k4SdGgVeYtHZB1fQUvzk2d_Hfqw",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADSP6p_caW8ITuTEeZq4C0LqDtfFrBF1PJMyVMnkdbWHY0gU-CEl_zAovlCRsYQN7LRzZWc0kUDuouWqjRVTb-bX-5olNJelYGs0_j1oACXUhtAAqJlSJEwmK-Ij15HfYOeEdff0HjXurrxc8ugFCoZXoCqjrAZXNciB9_xAWUcPvCZyvddoYbtr8wt3r6uISst_dvelOSHgCbktzySTU64kk1VmzpjxZXU7CN6mWJgUPEt-A0DS4vmCCCwBU741_D-1qe_iAF9yg8fzUAsBV1gH3cnFgkojxF69EEbPzvq5bRX-n-DK-lOCwfpQF8COWk8QMjNnehgQ",
        "ukuran": "8.88 MB"
      },
      {
        "judul": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026",
        "tanggal": "2026-12-04",
        "ringkas": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026 merupakan salah satu publikasi yang berisi data-data sosial dan ekonomi Kabupaten Sigi pada tahun 2026. Statistik dalam buku ini dapat menggambarkan tingkat kesejahteraan masyarakat Kabupaten Sigi dari sisi so",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD11G8CK3oiM3eweCiDvMJdQf3JsFzDwlfWHoh0hIsTMuUCsZ4jkTppCUaLPPWI5vaOxS8kK-c5hfykl6sENCuWat6fF-rdUhtGS3Fe75w2tfHcJzgsockmP2nWL7Kc96B8VZSjC9gigSASl1gNs8MnNkZJn8ThKPcaRXv_ejxntQWefNgyk9a8udNTc7OYwQngxbSVn8zX0lXJl2nKY3s_HeFBjP9MvjLRRh5yFhhjO07ctqWLCtThPSMAYvBZb26mDj0QoDXtJWV0icO5xHy3FomD2mSWW_b36AnwEJQfD8Iofw_Cnr7QPn72kCrWvnKqp7P_pbTkGzlpxV_",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADQTIj40J_6BvQSKplm26QSmCHp2VYGBh66h2h9zu5gkpfAJ2pUJ2vsz00VzzDoXC4_ex54eDGy9WGgNpkc_rrO01KGnkixpWA8WG7EZ5xr2EkeNnzScyqKJH-rkmrO9pbBtcO3-WmSJuFXjShB_iyeuiLmsEl52KEscPndoDyPYJT313NpQiM4wHQt89qao-GwFoiq7Wa_7_OVd6Z0qyyLrGrPjDaZH9_johaUCcnOh-YNOrVBU90QyMvAYSTY4YMvQuGb6ajmWied51VlNDJucT5jJl3U8L517i9ti54dyOK8InmBXclxivhBHjBcaoQBLST67bBZH417uUlNTBk",
        "ukuran": "13.00 MB"
      },
      {
        "judul": "Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025",
        "tanggal": "2026-11-11",
        "ringkas": "Publikasi Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025 merupakan publikasi yang disusun dan diterbitkan oleh Badan Pusat Statistik (BPS) Kabupaten Sigi untuk memenuhi kebutuhan akan data statistik keuangan desa. Data yang disajikan dalam pub",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADBdKzIIF-L2oxFcvvf4ltc-jV82e6zg6NSg07-5hO8yRNXC345qZgdQSlo0gUOP27KIHdwFPkgK1Lg93CLNvzItidI39Stjg3WI4Kr5Z18hyfml2qydAk67-VcmnvaQyZHTPNAdXWTjWRM-Pti3qaGJX4kn66VD7IZX6MG4YyPG1DNOiFUgKU6MjIsglG1tehL6fN7ICr2g4ojmqLRKpsBSr4dJ6Jn7XIIkgID_fwZEDNX0cF5H0sIu7RyWrDW4eywtP3AqulEw_L0sPginZOs7QAR-1hrBWMR1-5e9sNBK1qbYWFBOWHCu7ObvFuTle8jsRRJD9mZhZfAqwJpSE3fj24v_liR5rm4A",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADikhxwwVTGnbydiM-crcteP4mRR9c2A28fo3-p84idFCvVXgETTAAIOQ_5oVl1TmFOPrvrzt2x9evvFR6SGLOSYBF2GYQeQYwBU7CNTFhEiPcAerp-45eu3EF-Vqxtu-ipdmc4O_sHjBrqnbbDwf-sYE5vf8RpaKQ3qXs2YTTDBVSeOAFiY3qfLHDUIlPhf0dqgPfo-PRiapHZW1sm8Nc2AfvC5UVE3Aas0UgehRFz78TFL48FXgIcjbG5PBn4wAwtMMpZFutZWhMzDxp4-mlpDCM8dyTQBRTJk0DiMXrsLBum39JZTzgYNhOUEOPQlYslycrs0_kntUu4gm58sF99BP0H-Yi4VNEGUz3xw",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Indeks Pembangunan Manusia 2026",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia adalah suatu proses pembangunan yang bertujuan agarsetiap manusia mempunyai lebih banyak pilihan, khususnya dalam kesehatan, pendidikan dan pendapatan. Pembangunan manusia sebagai ukuran kinerja pembangunan secara keseluruhan dibentuk melal",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADxnvGRO8XE8rJWw1A6fIc9nXsqvyjN_bsUqNUIHvnZogeQmflQBdP8lUUTQr57Iq2y970EPbbv35b66Va34erhrMr72Yjjgnu8yH2hbmurdNJTYYgbw2AF3RRkCgr2UPUOO4zQbJsBMBfCwYMZ7T9iqvmn37oXMSaLsfjfz3R78GhoE0-8-8RVY_--cfHccFrlQgCFDwl3DW__UyZOFwuq3CnWVTl_nQ7cSC5w2oRhdyp3KPt_O2JdZhRb_-QQET_P19xh4d5tpmJi-IAx2BOb4rbCRqgRji5rQSqarhSIForA5nOSFtd1o8",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADH05iRvmrIwXZpgKqYyHhqRH2uH48E02VSWOPR0tchPpIorkKGpPZQOV3Ze2jGMOQqrFj2q4EQA9w_Nkh2Lc8ZWOtjTm2WJKqla6EfaUT61GyUOjlRHPshVJN9omnQPen-Y7cVb67LpSufxgW90S1J8jX6O3qsuoWqd6eGoi-NNEf1QUB_Cf4A1CW0clMoHG6_dYe-YnLy6ddDTNexa3L9Fw__IO7qHr8VcPp0HyoP8m3sJz2dkSPFwJuYJFt0ZlEP5vqcNuZMIeFox5qnZZwWtFi-Hh030t9NSRyzS-qBkYI7eLLjmmRbgmQPKo",
        "ukuran": "2.05 MB"
      },
      {
        "judul": "Kecamatan Kinovaro Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Kinovaro Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADgGVWYu778PJpliA_L3b-IaUGv7Bxj_h3BxOqsuelOjeq55aMCpMLof5CfVD9iU78ZocrYGkY9E6BOcxmg_IdPW_aAsgeKK1AqYA-dmHfc7arEIWI8yEpmNmDJAJjZ3nP9L0_ctAwSSp9OkYIIZJF22YPYt9MOMzyxszRzS7I8pfy8BKs9AKoYID77U1s30mPTkxmYQPxxF1m3Ory_-DeF_VEaUJ0vbWv2gIWcr1-3HiL4SISqAi7opKmH8I4zDxcxyJXjjgtnTF8HgVlUBupqEZ_VdvGcqz6hwgvy8lHrMr4TOYaFrLp74xXLt8k",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADBra9Ra4-5pO4SwB7xiwb7PqP9d6nKovbQ-CeU_CsTLivEwcUm7qINhH1W316e0MUCZCx9bdbGW591mejQPASvX0JFSSrFsFO8AC-ZXvgva2ThSbRAaOY2sBO3QkVvL_9XMQuADl1Ds2nSLjo9DMqNmjr-8L2tc6Lo8iqAu9tSM8OjagT633stQuSR4haMf_ss6phKv25lkt6fIdwDOzZgr51Sn3uIsIc7JRcZww4kdRpWSHI3znE5-O-92tV9o3wAG2fj7f1eRC_89xFvB4dEILulvPAkheY3WDjsihdRrThqQ8iGjYA9iqc6mcfFFMu",
        "ukuran": "5.33 MB"
      },
      {
        "judul": "Kecamatan Marawola Barat Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Barat Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tah",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD0OVfna2gCspYnNaMFqV5JYn1MfxKhOJw_t-yN6a2JNl-KaxUMPKhpVtoO70R9iwr2skfv143mLWLzWVKEG17ppBajZpDr4lMfIyh2T0Hw6AL8jGSl812y9cfEEx_rX3PnG0SV_Klwbvf94e44MMAQOkWIUW5vIvk3hRB743RpL3FdGPj8wR-VICK-DlzqY5kL7gGPM4saNdpeYcpBZHJ2ou0WjjFSCf6Z1O6zhx62sZd5w-OESzOIOmLZgvdXbMQfOfinN7elEGK6UrtPS-YVyyfEYJvcAN39vjBLOC3Ie-Z-j4oYLqh1lqODVFqJHYz4_eZ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD0w7jTWGVC5KZ6_Fod9FDbyxKJbGwv-8m7H7sa9Js4YIocXBYNJFaDg6wJkMEUDx3doMXtx2i5YM8fcWtO6Q81BJtdJ3x22c86Wc7nF8Hi5jxzTpTYhGgN_6dBsHvvJUXTawI53MdgZU4kPvO4mcXFcvUcfuU2mn2Zte1MKH1XZ4nHnmlHxzPkQuY40aZVZ-prfxuIRAG-m-L3ygT_5z6pAJAdYGJ9S_2IOabXXeOZ69l-mTBS-ooSECDapACaPgrQvTVNGK647JU2buLE97o5EURYWPNpgrN8Jj7XF4Bq9vqJfcff3QHLzGe_gn16IyRPcnfSR8W",
        "ukuran": "3.91 MB"
      },
      {
        "judul": "Kecamatan Marawola Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADRUSyvdxQyjy7R4-NmdgINfVmK-KzCPLooV2QKBDg-OKwaUv3Ijaau2bFHpRyyqqhVVJBY7AN0EuWIbJY2Oe6ZZf1swLL1tej9mibBMFrL-EWEinksh5rX1IXkm2xy_zg36fhD_RgTp4LRXyIY9ZFZlbA4KDczbwvEns7u5w-PN-m1ewYbop_3s69QS-g8dr6VilEKFgSMBoni72vZPeUANiW2fvWnHCsjkVVSuMgCjfG7WtLsVYIWitT8XwEdBQucKGinQmOULmE4KutnE8J2dSQ24HaUhk2dDxD2b1mXWNuAb8Z06hsSrb4Vjg7",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADPyIVnDnOwwHBlxlKTq8-jhmBMgC9isd73HrmJjUFefvN_3xrCws7AiIp7qw6F8hX-kFVfVxUCQN1Fi3YZDcohszBnrxOBLq5NfUp6SVlHdGTFlImmqumz2UZ0J-83jUIMYUaLSwdFKuUQoZwONduSB5ybXORpu67c4a-1XOk6BuuOGt_DtwMGP9cIvR8uovl6EtMv1AH2TBjQE92RuSubZCOzhoAK0jBAvD4x9CSpQ7ugtuukVe9HbTyBpbm9FHGgyV1-JuRbflEG7nS6zngQLAKlGF7QedO_QkOz25jWGOwl7cwFO3cyFXHOGq71n4T",
        "ukuran": "4.55 MB"
      },
      {
        "judul": "Kecamatan Sigi Kota Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Kota Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun se",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADAFumLe1CyLPN6ydfZnYFcjVNOLwE0505DbItTKulvshnyd3K7i2QDJ4iaezOyAOI3nmAy348b_ubRJ4z6sF4D5ZU33CdQ8SUILw8f0d9Z4bhjLsnPkrNV4xX9HdMVebbh1rXQNyYDxLMogVkYUwh_q2OUijAZllvops3XTJxADL5wmi3pXZgkflGCQIg_I1kTyHKyLN0_rxqc4Y8zUF83dxlmMbEutDTQiO7MuEO7okoM8K4sbNdg7HWCGdAPOR3Dl-r74Aob6-zOvNu2fTedk3dq992nhhSmAcW_7w5vhjNdvQNjzCylxqTVn_YZA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADqd0FFsD4ChRchz0YFSdaN7KeLCctqy7arpqTZ_fgq26S_JgBwJHAa4z6ElPCemgniyWvYheeSy5T-lDtZAy_KangxL6a6hyi57CbcGQQrb7DkEShDscSsHPrq-pOrdkMAIZPktzmVnOVneO8KLA8j4v42114oP44oE07rgUD3CrGIMdOKjLLjHuRqNf2_zGOhBL7NJjQ8HjKVG0qHXOK1ihbcBOoCGhJPwiTRYBvWgY07kyv_8CF0UurmeQgPJGcxwoW6uW8rlYSSLofVpxOXBzLmxwVcx-0BAQCJ_NwmDYEqGzvnFAgZ1w1cbBySKKn1Q",
        "ukuran": "3.82 MB"
      }
    ],
    "infografis": [
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 (1)2026-04-06",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABMMtCAnHvF1fMEu20jpF3lp7NuA1u69Pzu3N31h5tj__CuCEN5hlHCt77Cpk0Dy0NgQvtYhaKSsKv9bJuYKZCsg28Q4ho_7XFacC4OusqsJfWKRy-AAFSU4aiChtXyccNZjyJt4GzNtQFTixxrxD-GuGs-EjDF3fn2OnRdmWsCX5C8iNz26PMfYVKqo0ElnMJYB6YpDnthBwzVc0pivbtVPAuYL6j5Rs8A9yNdznPgTVAIB6V0QqeEIs8Xj7WPVw01j5WR9Qre9cdE89me5UXpnxJ0C05bNx8kJoU6g6t_vfN12PsAw_2-sb9kODuFleoR2V7IZ_-wNRcPJxV35N0f1QmSrGp_w",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABMMtCAnHvF1fMEu20jpF3lp7NuA1u69Pzu3N31h5tj__CuCEN5hlHCt77Cpk0Dy0NgQvtYhaKSsKv9bJuYKZCsg28Q4ho_7XFacC4OusqsJfWKRy-AAFSU4aiChtXyccNZjyJt4GzNtQFTixxrxD-GuGs-EjDF3fn2OnRdmWsCX5C8iNz26PMfYVKqo0ElnMJYB6YpDnthBwzVc0pivbtVPAuYL6j5Rs8A9yNdznPgTVAIB6V0QqeEIs8Xj7WPVw01j5WR9Qre9cdE89me5UXpnxJ0C05bNx8kJoU6g6t_vfN12PsAw_2-sb9kODuFleoR2V7IZ_-wNRcPJxV35N0f1QmSrGp_w"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABeoEsd7NalFhyDjjXBuEMJgfXGRA7-VChEhWpl49IxWmA15otdAu1t7j7ETHM6whzEpKl94S_WpZDAOZ8j9CR-t7Q4NlyuemEJYGoKAicZEz4aB6ZaIBoryGUBaoBqlJRykWb-s8pIHzZid70TESra0nZVTL-SCaj6NryGSeWLjuBvp7TjNRl6C7kXHm95Ogzl-zdTTr9pkAKiVoEEkRqfRcv6_mqyOrBCJ306YvpmXZfyic4yM8caPityho4fhx83yrwzWyFm_SiLkR474-e8XmKXZx8N10",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABeoEsd7NalFhyDjjXBuEMJgfXGRA7-VChEhWpl49IxWmA15otdAu1t7j7ETHM6whzEpKl94S_WpZDAOZ8j9CR-t7Q4NlyuemEJYGoKAicZEz4aB6ZaIBoryGUBaoBqlJRykWb-s8pIHzZid70TESra0nZVTL-SCaj6NryGSeWLjuBvp7TjNRl6C7kXHm95Ogzl-zdTTr9pkAKiVoEEkRqfRcv6_mqyOrBCJ306YvpmXZfyic4yM8caPityho4fhx83yrwzWyFm_SiLkR474-e8XmKXZx8N10"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABIXVQbgN1_uhoxaz5kkdYabYudOiA-DFgq3IhFpxniUO83Tdh2-j-VAoi_vdhF7iripEC3iq_iSP01zEwSQ3TGar75_U5ZiBVBGdhGYNs3p8xAjcb3x_Cf-hEy5HsEw84F1YbNJbSbfP3FuBSf3uUpu8sG3lzv2RAAobe7N4fR-KaH1gPgyAsoAXFGlgkBYkgmvp5kX54m0LH7RwKIctosBswyhwpZca7thig73b1_9fNFyiEGUpBdKfgzeT6j27Vd0IznzfbRfn0a9zJcXHTfhqiP128_S8",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABIXVQbgN1_uhoxaz5kkdYabYudOiA-DFgq3IhFpxniUO83Tdh2-j-VAoi_vdhF7iripEC3iq_iSP01zEwSQ3TGar75_U5ZiBVBGdhGYNs3p8xAjcb3x_Cf-hEy5HsEw84F1YbNJbSbfP3FuBSf3uUpu8sG3lzv2RAAobe7N4fR-KaH1gPgyAsoAXFGlgkBYkgmvp5kX54m0LH7RwKIctosBswyhwpZca7thig73b1_9fNFyiEGUpBdKfgzeT6j27Vd0IznzfbRfn0a9zJcXHTfhqiP128_S8"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen(1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABi1qmu-8byf4fLjynjtafRexFpWa7BeiI-ENUFDkcRoB5qg1tRn8ntm1_LBmkW-jAPEVpyFDxhADsTjQgoXdqw9iv4f3gOZA4UN9vK_o6yn602_QLmkzo2UkFcpdJpNPt_53BJWWVV5D4Z3pzY4maB5JM-LZnAmZX-3tLXr8RWM3s5r1gvsk0ZCC1RnY0tElMUJtCVFOtRT3zFvrFvfU3sVCOzwGBkDEktI2TseGYy1W8wFb0HXkJ788Np5BvQkgqrOCDSSSU79KBhmzSBb2SeOXtCXdi5YSiddoXmB3Wkf3x7A",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABi1qmu-8byf4fLjynjtafRexFpWa7BeiI-ENUFDkcRoB5qg1tRn8ntm1_LBmkW-jAPEVpyFDxhADsTjQgoXdqw9iv4f3gOZA4UN9vK_o6yn602_QLmkzo2UkFcpdJpNPt_53BJWWVV5D4Z3pzY4maB5JM-LZnAmZX-3tLXr8RWM3s5r1gvsk0ZCC1RnY0tElMUJtCVFOtRT3zFvrFvfU3sVCOzwGBkDEktI2TseGYy1W8wFb0HXkJ788Np5BvQkgqrOCDSSSU79KBhmzSBb2SeOXtCXdi5YSiddoXmB3Wkf3x7A"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 (1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABtKUuW9BnTwW5qzMuIezAexZ3S6DYBZhwQCbTA9yAXOQ9vUHGahvWcCgOJCxf5uujw_bcAYuc5wVp8gSdQRypEsYNwbZE2KI8nfvQt-obvaX9Jg0n9JTW00QlYIAg9Lx4yYZDeBd9VJ0sUdz8OC0wKL3VwejzguT3EMjapj3oUNnb6OcOyNZg_KI9vSxwQRQ3tdnMmnvzsFdj-n7PpxovRuJBqzO_z_4MC8RXTVYzGC7oNulnzsvvA35DhRuHk6rnELC5tng43lZu4k-zmxB0fQXrv2lkIa9d3hcI7DUGmj57p6T6uBodHr6UqzKPMBFesFJbYmrgZ1BSqQdEouoBuEpEIc8-qQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABtKUuW9BnTwW5qzMuIezAexZ3S6DYBZhwQCbTA9yAXOQ9vUHGahvWcCgOJCxf5uujw_bcAYuc5wVp8gSdQRypEsYNwbZE2KI8nfvQt-obvaX9Jg0n9JTW00QlYIAg9Lx4yYZDeBd9VJ0sUdz8OC0wKL3VwejzguT3EMjapj3oUNnb6OcOyNZg_KI9vSxwQRQ3tdnMmnvzsFdj-n7PpxovRuJBqzO_z_4MC8RXTVYzGC7oNulnzsvvA35DhRuHk6rnELC5tng43lZu4k-zmxB0fQXrv2lkIa9d3hcI7DUGmj57p6T6uBodHr6UqzKPMBFesFJbYmrgZ1BSqQdEouoBuEpEIc8-qQ"
      },
      {
        "judul": "Poster Luas Panen",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABKLMiWAqWro8ia3pQJJbw-fBXyN-1kt_X4dUEMADG77vo-NiPchm87T1xL0KyMiArDR5T5g7MgSbp7DkEC7z9h69LdgQTc1r2_vzNiAoZaSDkevbYtYO7uQEbgg5E4wWO9EYnXwtqOev9t7cBiwX_RbVJaX-6eMxyMntB8cQwAzyVezrpXf0U-g0M2-20mVxCCF_FTcKSzpb8mw",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABKLMiWAqWro8ia3pQJJbw-fBXyN-1kt_X4dUEMADG77vo-NiPchm87T1xL0KyMiArDR5T5g7MgSbp7DkEC7z9h69LdgQTc1r2_vzNiAoZaSDkevbYtYO7uQEbgg5E4wWO9EYnXwtqOev9t7cBiwX_RbVJaX-6eMxyMntB8cQwAzyVezrpXf0U-g0M2-20mVxCCF_FTcKSzpb8mw"
      },
      {
        "judul": "Potret Pendidikan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABUt72Yw_FEPh4np_lh-x-OkCheCJUjqj8FFUv-MZyzN4aSF92QpDWO7BpoROotjLwyeCK93Rh8kfEzJOjcW4At9XBrnu2YK1O7WaNnaGYej0eulmKeFqKX2B_lrya01cOvBeKild8U8CEU-7f7U31cqX_B8xlGY5tXWASJ-7zIz04PYekBrbu1b2-StAp5EBFWR_2lr8H6FPiqQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABUt72Yw_FEPh4np_lh-x-OkCheCJUjqj8FFUv-MZyzN4aSF92QpDWO7BpoROotjLwyeCK93Rh8kfEzJOjcW4At9XBrnu2YK1O7WaNnaGYej0eulmKeFqKX2B_lrya01cOvBeKild8U8CEU-7f7U31cqX_B8xlGY5tXWASJ-7zIz04PYekBrbu1b2-StAp5EBFWR_2lr8H6FPiqQ"
      },
      {
        "judul": "Poster Garis Kemiskinan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABRR8GTM-_EMfCCPvB4GAvfAU8Twz5d1MG7kfW--9kR4VZ4Ih3JjBwSqUL2Kt4iKNSlGJX9EAtFY--dtmADGv2BxO0J6BGqKeDJ24_BbMHzCPaNEM_g77mwqrvbiTWFFccxxxCeIYbv8qLZjvk5vjbhFYE96OMLa66glM-09duekhdHwm0cLLSSso8uWGG7zVdMyoL37qbLlTZnVi8h-XjNSyUyNOJOg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABRR8GTM-_EMfCCPvB4GAvfAU8Twz5d1MG7kfW--9kR4VZ4Ih3JjBwSqUL2Kt4iKNSlGJX9EAtFY--dtmADGv2BxO0J6BGqKeDJ24_BbMHzCPaNEM_g77mwqrvbiTWFFccxxxCeIYbv8qLZjvk5vjbhFYE96OMLa66glM-09duekhdHwm0cLLSSso8uWGG7zVdMyoL37qbLlTZnVi8h-XjNSyUyNOJOg"
      }
    ]
  }
};

/* Dipakai pemuat data (assets/muat.js) sebagai cadangan dan benih. */
window.INDIKATOR_AWAL = DATA;
