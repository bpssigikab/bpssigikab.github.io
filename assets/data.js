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
      "pada": "2026-12-14T07:47:34+08:00",
      "oleh": "Web API BPS — tabel 278 BPS Sulteng"
    },
    "kemiskinan": {
      "periode": "2026",
      "pada": "2026-12-14T07:47:34+08:00",
      "oleh": "Web API BPS — tabel 90 BPS Sulteng"
    },
    "naker": {
      "periode": "2026",
      "pada": "2026-12-14T07:47:34+08:00",
      "oleh": "Web API BPS — tabel 91 BPS Sulteng"
    },
    "pdrbTw": {
      "periode": "TW III-2026",
      "pada": "2026-12-14T07:47:34+08:00",
      "oleh": "Web API BPS — tabel 287 BPS Sulteng"
    }
  },
  "meta": {
    "terbit": "2026-12-14T07:47:34+08:00",
    "versi_berkas": "sigi-awal",
    "catatan": "Angka diperbarui otomatis dari Web API BPS oleh GitHub Actions.",
    "sinkron_terakhir": "2026-12-14T07:47:34+08:00"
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
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADIDpzfOtww-84lWaNp0EaneSbK5SbruNQcimHOBOO0EQh7lfiSz9AvUXoIrN2z9s56rkCT3Q0XVxuMzIkU0aV1EcluBCbLFbCv9Endz43JnZmADzIjjJwy-NnPK9deyIZkf7rBQyggslUSoZXnjN4LMGkgYo-QemzcBWPS0S9RgwpARdNjIGmWpvFcopH1A35r50rHrRBTfpIA4Axh0AdmRUtF-SZz7i5Ruv9zbV-hgb_ZVrIrFinuAuwQk2kyd5jbz4q1KNm7h8DPetVTtg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADtBrtGZEUZ-Z8gJNxvyQwTxfCFEXtKST9r-bS0bEZMJI7oBQAd7krhVT221o2OGU2DPLlr5kWDIwA6HqWrvTqjZX7MnhwJL8B07m8aSPMhpJNknKUsaYCNa69IH7rDDezq9ce4txkJgk1CJDuAWGk8wAdEKDsccJq31r-bgfaY9XCTvC1HBJ7A5gGTrljJoeH-peGNmaCtw1bR6RkZcJCt8rH0nRsyvxE0cO-x2Egdz4Ky5LB5TU4v-j89u10aHBw_BD-fy5mQ1IgdWKpq-Qf-JNTo8gU5Bk"
      },
      {
        "judul": "Pertumbuhan IPM 2026 mengalami percepatan dari tahun sebelumnya. Seluruh dimensi pembentuk IPM mengalami peningkatan terutama standar hidup layak.",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2023–2026, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 70,28 pada tahun 2023 menjadi 72",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADh58USAQijX8sxwtQW-ryzb8A2gUS2TDzhF-f1LXsYkQ723-EdjA5oDwuDqsDgxqE7qfJ_ECmMmCimrvid6I77oEofa_C725o4weenrJZl4RfVN6XY8kI9vEWvJxWY4knYotQrnYXzG2BHr07DvrBJVGzr9zQKD2FHIwXKYYgQs9pT5zFDclW8IonxEszBrKFX3K8NIGTFYNJewbISyllmiYW2krfqg785W1vWVuCC-d1v6bybHNvozUNW8cYxbrINOkCG-9bvWqvbAMr-oEzCoeafAKVjiWnAe9s-nQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADIEAWjlMuZsm750uH46WINmw-5ny4UbQRtvDsoYGoYnOt2FjPnc0I1lmbpdxL0JpkhEpvEN9BxjQfenc91ne9zCdaG2NAJIRLOIXAnH5NeHtyjhxmF4UiZjY0QoKfDoEdeWPOCa_qK0Jrqk561gM8454_OZWHreeepm6pv8DotcpXGmiWZ_rUcP-lrv3r1s6aKY_O2o2CBcHiFDIO2nEd6iKNY9yJ0GtC88umRLIG0ph3WUka4I4_f53JKpe81T6nnyDHcnsDolux1uh07hjqi9jZrO-M_r_dWycMTBgs4dFP9suLg7c"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 poin dibandingkan tahun sebelumnya (70,90).",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD5GvhrYVgWEqS92_fFQn1D9O8nalsxkAodjb5J2QzW_y_bjfY5E2hjPkrJpS5SxUsGPjQMRQUyAqu1DXtLOELqqwDUYN2RqmiM2wF2sFuW6dOIFjnjjxoDQoW9KQW5Q_wnjL9E01zTTaWvw0PvTDXrBW_YgAXQNlHLohGfjZwOT2kTtPx_NRp19O7Bw7_BIPnp0L7oD9IjmI_FWxGSKgi1feniwRMamDMQzawC62UsxzC7DkAqVttZJ8eoEAckrjWyNyeMRvw6j5u8oo2cSoBhW3lsS9RaNSaWymyj_vLOZWyjHZzFJiTg8-ujDL64avjTjwG8f9QF4PbUFS0w1bZpcuT_sVyrGxeA9ld6rBQeZ-ClKuy45UV0W9MN9GssTs8",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADfWH506yIVisxsnqPXUu-yFJS-JHLH7IJasDpWW8Umu4iMxC1tVdYh4wuuPnay0OSOeTmRDgxVIL-JW2GkMAXIrte4bcuFl6u8NGOBlyscokINtj27nD3z6XS97zQYK-KMuEL5PS7OLptjDndH6tT8wxbucwh8WRyAuXWdEkElzh2_vjzX9uIxopRz85GI8CmKUUHKTtFUrItl8p44KMzcGrkUrE3RTMNU_EgxDa0ozi9Qqf_RCdGPBzxglfnlZ0U0T_2evG94IGV17ewrgL9MdNglPvD_bP8p3--TWF6rj48FamXZO4aKRgvilyPwpzLT7bU3NkbIjDIHt7HtmkiuLWhUFEJfxju1_PR5y97-4QEWQejyIKELYbQ9wXh-WqYuN4yUfxgUwTfYjMOXg"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADUDd4c523T9r_VFPCTdCQr1u5SH7AlR-c_G4fvTtPu4FPaj2E11qlKsomIOmw_ltR6MjRYOCmkHRXlvkuCuNA4TpEK8dEPh66-srKsWaGe9KkdAdk2d3uhz1Cyv2BcR5igdJPLP6hE4spNPhtlsahQIPrAiTuUjSQL4mIqnA60rNr0Xh-aq4hCLQdeWgE3FUOu-32HKhwyC9RlL_u8obklAjwZUwc2iYm5GlTlbCHOi1O_KYgm9DgxcZpVWgHBFRUK8BCSJ-AkfN9nAU",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD0WAOyUm_HANU8TG9CYAXOu0q575poSHSv8nC02G8eqbrR0mB9WdY7XalKu3Y44Y4lbNOsa5bKZcCsDM7LomCLGhKF89eZgFl05wMmnjopycVDo7sd5ptMQJEiK1VVaWdQCSaiqw6dFBSdF7XdxgYu-vZ6ABeuC1NCuglZkcQALqZMnZIpYfuyKclSB2RWKbM0pTYj2kQoFjOwtnve6mq-5CMLYbRwCGLzsD2Ar6QMYOhbf-ThRfpcyJtmMi7d1fl_QyBglqoev5qTUQMuddMlgAmnpI"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADJt61FpinGls-EHfhfOsWcN57Aktuk0ZWFtZ8fKIgkxOwMQk83VM9x-NGUz4ah5faYCYKxHSgz8OhSdDQSCcPLvAorrhHqZgahpRMu-oqTU5hQHrtd70fLG6WDwh6D5hkxcpuHmb10JeJRD7q1IOcAiG4MGquz3AQ_jU5htSlJxLifhUnJgtcl5eKo9pwCtu-kj_BZYPYBV8r3ksGf_7MoZh2CghJs3-GL6jUoJpi54L40GqE8kd117gj2O4Zs6e5yzlT6FF7e1EdN6c",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADlKTXLajl19JMopf7wNdfrFYV8fCyEk6gDCURE-4TzYshzTPgtuyoQuUFf0ECIRgNtkXqTYbmcSj7umD3aioHA07b0a4rdgsSpA9w2OKxQewt_RFWh2QM98jce0WEbv06VLn3ORSiS_1nmzd0X6AtUianSusCtqrB3qXH0uBNXdnyHOMi_hzaTC_EFe0fpzJjrwv25nf1lktrkIOx12F0TMWz5W6U8ARP4VzmGHcjBz2XzJ-Th-0533D9c-AE_kaAvwoH3vHZ0Bdhct46IHva9cEVito"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADKPC2Qf4oDnBFEqpa8t-g0YTw6E440UUW0lgCy88_a1IzyL5NSnRY5Kif6kg38ct8AspqgHd78rpnF96CTOCOP2-x4Wstw7-Z9tXdT3POBn85b5011lQgpI1T-ZotahRaIptEV8_Q-e2UQfkpzVcb8L8KdcJElR22HEElVbNaocCzCWBtwQBYkI6vkla73EuC-Cs303jtyYYnwleqFcLF1V5j1pPUMmr_Ojg6o3VmgjBZfmoLdlcstROFhQiuvbOrcS5RQBKF2yXkPIZiE1NWzzNkTrDO8uM",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD4ChB7WteJDhtwlGTeI-7Q3UGwI8IeUpQiP5jPWs8LaLzU1bZwin8OxhrWVu54JgKXoYTwxcVsEihXO1nWk4HwweVGsjTnVPzZ5tiOacWvOxRd9cpnn956vOUtP0GmeqIE4IOKZE-ZMBnMt8bzMFDHsNIVCGhxA5ayUcv-bDY7ajR1OY16BYJ-sS4RcmGqVrx4hcTUb0ZzS21EV8lZEfLcDO5p8aUHnWtgRqqsO-NJiSrvCgpJrgFsVXuJd8LrrRf024Gm1BXvNp_7ed2ZhSbwFWqNUjxgq3BikPjQ4AsHEo"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 poin dibandingkan tahun sebelumnya yang sebesar 69,40",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADhDVyE_hCNJQLECKt7re20hVo_QayR9eacV3oS86c-UJAUmdLN42pgMk0x9qRUAjvYTZUDa1MjD1Jh1EWTJ_Lrm_dQTnJ4RoIvL_JfkYnWjtReOmjjUSKM8G4cN9u2WuwAzc2zjtH_HNXsCRy5C7pwMw4e7G4THSpfmgxmClVm1e0rqBVK38I6_Isdt7SIJqtstb5WFREI8VN9xNICh4ucSJpgAUBFsZoahsNZQhiFYH12TffnC1wBnVv6Bu5jrK4YZcv8q6tpsXEpU6yhcr6EpmxlNYelQdrnnZmqDkXqj2K0S8hQUcBoyxE1jqpW7JVCEDdXp15w3IMNMx88e6MY6pShbmSi6OT3TnMR0lNdcVt3GQDhPX2MZtfybF1LLtbBdPmkDt9Zy_D1AmPKbzjwQqW",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADsf875R6qtqP1yJuBAXM6F6a8VgBNQStYjKIGjjm3EvVd46psEZCWIMngSDiM1iwx_Y_0b7MFn63UC0PZUE2vNGsi5TfORTrLjNUQJMGA7mfAEqe8LGsCKZMdMKUhINP_L5_iEEuQMvMbksBkh61mKW94sIVEG6949oxL3UhePAb2OPJi2bIFkF4CKFS_dycNXSeb5a5JM4paKnZ9Mly64zOo-V73ohnGq_9BX1_3ynDciEjNy_jhbCAdCGfy15e7WIphj0rA6GyN7ta8bz31P7U97vd20KMWT4jxwtufcbjHxk6yiN0buJdJcUJoJ-ZXsoGcsR3meHBYJauhQH9_utr8leOoEordU9hb3107l0EMfX21BACBnVXRDaavdE9bX9Q7qDEhXUIeXc4M5ek3rxKCc9Nh6fUqScT5"
      }
    ],
    "publikasi": [
      {
        "judul": "Statistik Potensi Desa Kabupaten Sigi 2026",
        "tanggal": "2026-12-11",
        "ringkas": "Statistik Potensi Desa Kabupaten Sigi 2026 merupakan seri publikasi BPS yang terbit tiga kali dalam sepuluh tahun yang menyajikan hasil Pendataan Potensi Desa (Podes) 2026. Publikasi ini memuat gambaran wilayah administrasi pemerintahan setingkat desa di selur",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADlR3RpPa6XK0Ix38i5-osQX7A6UbeShKVG_WRYtK_4XC5eOoydu8fccEeSZQK1d27CQPLQ0SpRT3BJlmo_WjnREzQhl8JzBqWrmmJJPuimhdelX83Hv8xwbLFNJrVGp96h9oBzPD9s64Qh8uSAQQFPtgsXD6Jgp3EaPN28Vk9mQ4sBGMso5gH8rYC4F3neQyLZfwAzcO7YKYOSBto-rx2HREK9IsnCYt1ticFLEouhhzVNPv3cCrFzNDIFyByuvZkipUuZg9Y5PRo3RjRbXNCTf5PY5y19BoLW7fHWKuqu15H6JPcT5xNfbosXEfNvm_1TKfu0w",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADsrXiAap6Clz_9r1sBBNI8fZfCKaGjPXIsiCyVMHTtFlpd2_1tvTIWWF0PzDYOYFDO5xie0WKP6bA31ctLhN5w798whGBYCPV3gyn9sLy-KgjwCMQrPTkcy1p65vHq157Kr3JP8iSnhNbVU4UURufYg16pkpmCtBJm1bcGZb_mijiMX2SS23UoVIo3eA2xqG6FKjjEvcxJ7a7aYlFxCoBBTIuqNrK4z5DxzWZSyBelkmvh02l5cHqOpyYSNHgACPBp-85FF4J2G_LlsJahDiurnH56JHeWGw_UfVLee9gugWuE5FOEr8USfKSHIlNstwz0muOzO1mog",
        "ukuran": "8.88 MB"
      },
      {
        "judul": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026",
        "tanggal": "2026-12-04",
        "ringkas": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026 merupakan salah satu publikasi yang berisi data-data sosial dan ekonomi Kabupaten Sigi pada tahun 2026. Statistik dalam buku ini dapat menggambarkan tingkat kesejahteraan masyarakat Kabupaten Sigi dari sisi so",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADzehM3PyUlY1I6ruk-AnWDuYxacKX4lymY_gTaH-xpSdePNIv1DYNFERsCc5FfN59a1Vgf-U5XHMfTi5uxmo8t43wDlpX-qAA42icddfBpWGz_lDR0t7wtbRKFxOUtDmfZFQGa8_b68ua_dcKT_RkZMH17DVfmOFoQ0GtUgQatI23EvBF62ZBuqxWQor3Jypvbi3c7XiTsUSq-vaFq76EIdSzNEML-_rX_YxaQ9DEW1O3gNObUvXbEiuFabMmSKAgdU83Dyt8V14_Ba3bP7GSfrUbr0QkQWFavPYvXkYKcF2RKfKnruJTNXrW4qXDZ3iyLZ8dkIfbIT5vbeOv",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADAUFLU-i12CMzf3UXi5LF2rXNUh1EiKm5yq_QtoEoG0gNJ0eDvuHv3k1BPbeN5OTK5rzMZv_RoAD-x_dKelIchsRUZ6L3_a5Ece_URbuYeBTR3804yXqZLL2P4SVHx44HwoE8tyjQMDwrMNB4zkVM5tNSUZj-00WR4u3J2EYQEA-GIZORm5KW3bI72itjelvH4FWA5gt4M-enBCfcDzedyXYqztZrdW8NdNqnViOEGp0uJBGN3oUAFL8iTrUZCU3NxETZLPSQ7stW7AMzseIA_gaNw0nzMtQK8kDe6jbuH4jvR5pKsDGk9R5Rjw7mIuc5cH87zxv44v3C2KMhTCje",
        "ukuran": "13.00 MB"
      },
      {
        "judul": "Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025",
        "tanggal": "2026-11-11",
        "ringkas": "Publikasi Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025 merupakan publikasi yang disusun dan diterbitkan oleh Badan Pusat Statistik (BPS) Kabupaten Sigi untuk memenuhi kebutuhan akan data statistik keuangan desa. Data yang disajikan dalam pub",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD8VbhT48OvjvPwyhApZ5MLWuLWZSCrlWbuQVsA-UHm_lyQF2rX_wOrTkdhAFasSS06UIKSucQ_p3S_f1NFT7jSyB8VrbtL9eE0ctIozmyd0D_0jIDE69_zd7PaKIMjS8yZVHraNzfStxLMs6AiZepqBrlVsuJP_4Xm4DB4UCGg1uQNLQnjYBWSI_FGFV85SG1P6572x_yxwzabR_izz2gShhLbuDtwdWckMpv11sN2rx3oGg6hs-KOLSjJeZ6--sDT06QfM2bKEtxsTMe0pxt6uOjoke82HLLXzwPxN0e-GtcNwoqQ4i0bYA80-PdjC-wZF_lrBVKbmYFRRkwdH5iTi68qjZ8TPrWdg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADA30JU-1K7AJLj8eI9jm1OqY6kzJiMX6VplVPJz8nymRo1YENVA3V4-HBnxIGeO7DlZadZxDzCdX-jZ9QVGUE6YdGbtlBSvSylwdWonK3aoUy4E63d-5hvZ6oF2uutZF6HHCjjhOtUC35wkFyW1V6P38aUxIvTapBwaJ-preWmTwPq2qCY2e8Vu1xPx2VPafZPx7LA8BKX0Wfs4FJf4IvH-Pf7k_P7VAz-5DyfWymHr3qSPKCNBdQ6FOsaDb1VB8js6_hPKg6ALOu4ZbKNg87FSzR0deymFEuJs2mfM96CUCDUadKorR4CSCviwRJqr_jRkC_mWRMANZZneQ3sxTyf4yCu93MnqtM-tettw",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Indeks Pembangunan Manusia 2026",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia adalah suatu proses pembangunan yang bertujuan agarsetiap manusia mempunyai lebih banyak pilihan, khususnya dalam kesehatan, pendidikan dan pendapatan. Pembangunan manusia sebagai ukuran kinerja pembangunan secara keseluruhan dibentuk melal",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD9HU9Sud_xh1bHwRNY7HgT8ZYmsg3RU6KomjAqyo6dqOXleTUMmuMBG696p0DY-isu0jhYwQOoPJsGid0fi9dajmcECj_vNTv-rSOUdR2Ne4-T3cX3eiKQvBrGltWbMnxTUQoODzWKbligJgCBqmW5JfhKw8IrdxayCMJd0HsmYbpc51liDaJ4lFb_7CgdRmF9iedNhCByibgBQRgYEueERJqPH3JNa4rfPoZOBpZqIqf0ZiiRNdLpF7291-Tk2u2R_foTD4SghyFezi2zNENM_0GJ0NqVruLMpfdqiyehGOPKaBXFe8lgfQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADk0L3vgQh9o2Dn6MYo1OJ53Uc5ZtaRQtH_qX2oJmSDjbICoVjqElk4cj1oTGgHzjbX9Hssvwhs4LZCYhFqfVEktss0NCtWtEti4OTL-ZuKL6w8sEZRBTzqDTofmyQT1K1IGCgkzYv8UtvaYRkaUvG4KXv8OZmdYV1C6mhVc2i0H9FOCyT9A1vsNnb4_WcY5KG63i6Ir6r7fex2eghRjBSmf1793shk3NtY67yzo60MRgsxfYDFOznmY3nK6q2ZTjQj_c7eQu04rET34WiRIVRuuL1qyeyekQaf90J47GCCM7XxOGCelNYixt1JcA",
        "ukuran": "2.05 MB"
      },
      {
        "judul": "Kecamatan Kinovaro Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Kinovaro Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADllVG_2qu9oGGi-klB0kz0mydPVrBPjUwOc55w7byIzl_kfSUsO3GhKfdnVeWO_3NhOYxihc-IwOND-XKJYuXFwJzE-9zSNebl5SN4EB9o_db5Roy9XOlHBsDx0DNIzLz2l7XvJdW_k1H6RD4CO7uq4-ZpXXvaW75cge5BqHjVIKZl3gnr8Kav04JfyRH4oXrvx8KvLNgmAP17AR25pyVrVQH6HSUPk8K06kLmlIIWGl1S0O9BTsG3CJMxX_V9zq99kPQOrh6ET4DCCoCTXOnWTrpaiC4fV78QS5HUxMyWnoY62YqPYzX6izlQSys",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADBeLcTK5ajtGyMkvarg32roh-_6SIVQaifN6UyM-Vzks9BFTcj88Y4FI3oOem0y_puSb1XCFbJqARnPIm5jiIK3nxvKw8vHSNzxpIVjLadTRsssflYvybEkcibcVCaUb8WPzmI_VTbdEokNbsXP6BmaMaX-69oFUet-Nn3yVSFJi5WkJNcF9QHddTV_lgBrzQoCXzGJyOVatHX-vOkRL49J0I7EKs_uPAkYpeJlJhKqwpHQ7olAB9PhMwXnrp1_L1_RRYGbe7u6Cuc7_hJEdVEAfTFs-7CphY9sUJ5lJX1Pw4mTM5uAv9YwsZZazVe953",
        "ukuran": "5.33 MB"
      },
      {
        "judul": "Kecamatan Marawola Barat Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Barat Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tah",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADAX8_Ps29Ol819F7xvta4XTCX4-PwZ57-Irz8kdIvdsR8BnbeOVFGPJuZ-O84azQwPFbswm-GKU7n7Am_91SoB9AWSc4bpZ1FhSusbu2t_n3XRipQnncpXhqqaLWZbTmLxFGcPXK_lYofV8BW6nh3ECUlh1pdd5U0LcAadeQye5TfPQAHJkNoQqCiSdfzbqcAejzswptRK5zRRiWr3T_f2IPDiT7mgoFY6B8n2sMeWUpn77ERxNNx2LP0DpPhck6vgXNO7h6icC_C3LmlRsy8LUN1Ia42vXpHvoaBuKBdRxn5B7uEeyzkZcHSJqz3A3Ld9xW5",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADaPIVlNBetNvLfLUN6RA6YSLMjyLWEVcuTMgEneRVocNjyEozhp-h0EZH-P-xxB4FAMorZ8GRq-R_oyQQJK_isZGgVSM9RIznxstyqIoZkKoEcZLIoik_rOcoIurbPiIfyve_h5iV0JBWEQlRlP3HpDs-8odiEVwk59eLcW5ywXSAdbiFXEkqco9Ez_Zxjl2ccrEua8arTtI-CnG2FwKHO4m4poLjaCrfavmXWWfVq4NHDnN8qP0gCIekUTpWkBEgePShvzakOn5UHVkf6wTCiYWJTqKp18kSAELX19YucVY8sqCk6Y7OA2bNbcZe8CuxVCvDEO3W",
        "ukuran": "3.91 MB"
      },
      {
        "judul": "Kecamatan Marawola Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADMxSOefzBC4-P6X80O63d7oZ4Ky2urP79mTLyPYpDqjAZIYmvWAGdUHiMllT2lkwOsCmHyCrcX-H7xLpN3h-ZkxHDxzEqAwLFvKoLu0PN1Kd2htDyDCfVsc1FZkIohjg5WBQAboh_RwSxFNpUTAO5hIwvl8JXrcGF_PUEy5Y74aSoR-IPq9bBEYxPUKAOIIH_UCGyFWwfzgA6oR51mGyBhcZuRDx9szaA_JyoC_3Sg58nObzxAcmFt_az9b30a2R24ycZ5z29Zk0qkmpw8HQ5zjBpO9BIPVFlrQI5HUW8C5kG-ILh1i1lH6kS5WxB",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADtWrLsaOJU3d3rnmpnRH5euokwnNFj640fGiZ2U7YuluPg4KmAA27JXG8UvOFPaCBYZgd_tTfI05x2h5dfScWTJaKuHKStKkbMMZPzysJNhwvgMpWCYUTGVKEBqqN2R-LBGAstOCZBe_SnKJy-vGurAUl7hp92KOAS4DuOZJmRVH-L8Ohq6QVUZBVoFzplnf95cOoxUKIpybmrcFm2zKvFe5E-Qcc-7huAS2NTfZU1vw-MPEdcwZ6aXVZotD6TEbAc1CtIa2T192H-2x8MUXPFLXEFEwlvyY3HxDA8nk1tv5hHEUUkn_SFMAPu-f2P7eK",
        "ukuran": "4.55 MB"
      },
      {
        "judul": "Kecamatan Sigi Kota Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Kota Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun se",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADBaT9_jRwAXkGfa-V-NdYNbeY5mOVRB_b1qieG_IKsLwH_fz04l1QLLkf2aJFk-3moit-vZBLJWiT15HjpFyuGce5zi1c_Se_n_Hr3Kh1u2kxIhW1PqslDDM-sFmvwZ0uA-fD4YRbbM9IosWC0STvdguGZtELUUmHo6UTJ_Kmk3qM6McTzAYkztMce2AQv9Oz42UPk32sgbNvTyyMwflUCWGAEQsR8Ynr7sLe8EuPt_s5jDfalnhJoJH4jXjCNS7Z1xsBV-YmHrfD33KV8JGZLUbYq_lBbn36HSzRHEs28iVmK3mlbW-AtHr8pHD-pw",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADMW-u46f0_43bvNxTOH4Fw4Ay9TDp0lj9i1y10JRMyw2TxWE1MU0AgaSSV4hHuN6uFCdQ20jTQTx7UkHmXLQqVmcZMvX7Q-xDR-gcF4IigxHRjgMi7AWwOiSkaQ-uS1GsGSBEIzLVXwQMq5l_evNsD1WIvEp6Ybfxd3cxhXfv6vrSPvRI2322mFOUB4pihYEXG35BltjrhQgzlM_Q5aHdX8vjANq8aRKmn8bV10SQ4-NUbVY19N6UH-rBvr2jl3HElk3imI7qetfTtF_1vCufHdW97WSdEc2SepW0Mj5OOzWsgJqJqcmAccVnsuH5H-gYkg",
        "ukuran": "3.82 MB"
      }
    ],
    "infografis": [
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 (1)2026-04-06",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABBtmQW7YBsGHJpX5kcXyAePn3ZgtyZ7uJBib_ObKothvoRkvlwRxkXmFS-zY7HfBr2-Ut3dB6g__ubGusZhuZj-g0e7a9rmAXlzrFXnVwtfx-6uhqBcqdDPhcsq2k8i5L3-skflYLJ-LCGVkHaRdtJsK1_xW2Kq4jAUUYsG-pW_Vc2RAq1qZcXHuqMv6h1DgxePTi9axkeRKsr_qgPwSvIjU3oz1ksiOv-eU8TwGdu6BHacaQSm8VEVIcEL-tXht7FIwCqvZAUgOD8VIlXrKnhGbnA3DSx0rxyYe94NFL5AFEJgu8VhpUwE4WOzUzWFhC_liJVS0O_dGjAc3Q0JBOrdUsENuT4A",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABBtmQW7YBsGHJpX5kcXyAePn3ZgtyZ7uJBib_ObKothvoRkvlwRxkXmFS-zY7HfBr2-Ut3dB6g__ubGusZhuZj-g0e7a9rmAXlzrFXnVwtfx-6uhqBcqdDPhcsq2k8i5L3-skflYLJ-LCGVkHaRdtJsK1_xW2Kq4jAUUYsG-pW_Vc2RAq1qZcXHuqMv6h1DgxePTi9axkeRKsr_qgPwSvIjU3oz1ksiOv-eU8TwGdu6BHacaQSm8VEVIcEL-tXht7FIwCqvZAUgOD8VIlXrKnhGbnA3DSx0rxyYe94NFL5AFEJgu8VhpUwE4WOzUzWFhC_liJVS0O_dGjAc3Q0JBOrdUsENuT4A"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABs3StZiXuf4j1HLLj7QN1jmhBMia-4-1wsUBOF15Tq1oyvXwPTDjOJ65g-Ks_VgRp3b4F15_j8HBe66YQ-9l2hN1md6w-eywlsM73m1tn0FXqpjsabx3AbEsyeF1Tgn83ogZd__TZ5eIkg8JaatdFv3tv9JNda-bKlrCUWwRTGDH_uxyG-CXvPBpU6RUkBSQBvuNxRREQaYB_VBkMy-4IdJkWGFk9eWQs2TTYCjWQmrkm19dBKPI9LDElmoTWE5THk-aAxmUlesZR-7SPcfFcIwVPfb3y0Bs",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABs3StZiXuf4j1HLLj7QN1jmhBMia-4-1wsUBOF15Tq1oyvXwPTDjOJ65g-Ks_VgRp3b4F15_j8HBe66YQ-9l2hN1md6w-eywlsM73m1tn0FXqpjsabx3AbEsyeF1Tgn83ogZd__TZ5eIkg8JaatdFv3tv9JNda-bKlrCUWwRTGDH_uxyG-CXvPBpU6RUkBSQBvuNxRREQaYB_VBkMy-4IdJkWGFk9eWQs2TTYCjWQmrkm19dBKPI9LDElmoTWE5THk-aAxmUlesZR-7SPcfFcIwVPfb3y0Bs"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABv0uMtVKkexs5YB5d9seYLuniW3MKOCU6ujktpYqS0QvsszeSp6_FW8i-87_0npjlTv-H2480KopZx3C9-wbSdEuJ3iyx1so0Ou5yA61LvM899ckaCLW7aiLqvo91_bo-NM_rG0W7c9KbW-VuUi3BV9BdS5bZSDsAgGuEHs3nINvDfcOChcy2REsUuH249RJelvsGxHS_c2Q5vtgdTOx0SbFnIPc9mxzZ7Ba89pbeu6aAdlMOziqZMGVRCdy15ne2icZaelA1x-znxMOjJqHAm46Eltx-ECA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABv0uMtVKkexs5YB5d9seYLuniW3MKOCU6ujktpYqS0QvsszeSp6_FW8i-87_0npjlTv-H2480KopZx3C9-wbSdEuJ3iyx1so0Ou5yA61LvM899ckaCLW7aiLqvo91_bo-NM_rG0W7c9KbW-VuUi3BV9BdS5bZSDsAgGuEHs3nINvDfcOChcy2REsUuH249RJelvsGxHS_c2Q5vtgdTOx0SbFnIPc9mxzZ7Ba89pbeu6aAdlMOziqZMGVRCdy15ne2icZaelA1x-znxMOjJqHAm46Eltx-ECA"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen(1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABSsxWH96zQkFw_HhT0ihQy0CRAaXeKpxMsgS9aBAznJ7AVvgQ7JsblRq7tHwMnmXBC-4d3sulC_XLXydCKarkjbvirOHSxy_sSYDQbn012Fkz_RUqP6Gpogh9eL6aDs2Ik4bpsRKLfydnWjcu4kQuv5_LrtwShiVhiaNauH5IT9I3X95T8oFXZnQrGtPvuIVOqfvG7q41CaXmOLmwkB57-xso8cgvUc8epgW1QH3FDw_dt4Pt3wA1MSN0q0TNA0joqlSbNxQg1hFEJInEFy_HJhaYQY3VNFyAs8f1GhsxBsH4lw",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABSsxWH96zQkFw_HhT0ihQy0CRAaXeKpxMsgS9aBAznJ7AVvgQ7JsblRq7tHwMnmXBC-4d3sulC_XLXydCKarkjbvirOHSxy_sSYDQbn012Fkz_RUqP6Gpogh9eL6aDs2Ik4bpsRKLfydnWjcu4kQuv5_LrtwShiVhiaNauH5IT9I3X95T8oFXZnQrGtPvuIVOqfvG7q41CaXmOLmwkB57-xso8cgvUc8epgW1QH3FDw_dt4Pt3wA1MSN0q0TNA0joqlSbNxQg1hFEJInEFy_HJhaYQY3VNFyAs8f1GhsxBsH4lw"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 (1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAB7qAbAdKTfrhG0BZgeEQlrqKWAiEf3LaMkItQf2FevzeIpbi8P1dYiax0pyhwd7fqE0VDmQRHe7exG0z9e18NIBgXWVS0GQUpOfK0VPB3jvLBuobxm5phXUJ_i0t1PTl5VXv4aRI6aUKtn5Crh2XFb5ucU0BVGsqC1W9uaRbDaeZ1LLC5qA72-gJ2Yklo7LeQ-1ZiiriPG7i0h0oYt87LaCsoQCW0oHdAGjxmrGDEv2GgGs_NEGiC6tkHeAIH_9a0D2afQsd4jp3GE0xTDvUtkjQuCA8sPmGkn1kXeYkd1U18ovKfnAhCyxW0XFhqPtgKO08ZVNCpaXbh6zi3b5lQPy0TAq5rgA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAB7qAbAdKTfrhG0BZgeEQlrqKWAiEf3LaMkItQf2FevzeIpbi8P1dYiax0pyhwd7fqE0VDmQRHe7exG0z9e18NIBgXWVS0GQUpOfK0VPB3jvLBuobxm5phXUJ_i0t1PTl5VXv4aRI6aUKtn5Crh2XFb5ucU0BVGsqC1W9uaRbDaeZ1LLC5qA72-gJ2Yklo7LeQ-1ZiiriPG7i0h0oYt87LaCsoQCW0oHdAGjxmrGDEv2GgGs_NEGiC6tkHeAIH_9a0D2afQsd4jp3GE0xTDvUtkjQuCA8sPmGkn1kXeYkd1U18ovKfnAhCyxW0XFhqPtgKO08ZVNCpaXbh6zi3b5lQPy0TAq5rgA"
      },
      {
        "judul": "Poster Luas Panen",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABeWhtx8Vm-MCm0be9wWwW-BwjomhvA5tb3Cf5OkpfsuLntETad71u5dTHxVHO0V2-rMMuItKf9xTtAWqpULAv6cP9Nuavw6Z2V3sPspQGsPq37spbyvurKPDLic_OoAHCTcAmTgNAmohhqkEvlgspyhNZEgvcrOhNjEcF8p9t3qLzsjNCEKw3RtOz8yU5E0_2FUmYbZVHTzs2wQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABeWhtx8Vm-MCm0be9wWwW-BwjomhvA5tb3Cf5OkpfsuLntETad71u5dTHxVHO0V2-rMMuItKf9xTtAWqpULAv6cP9Nuavw6Z2V3sPspQGsPq37spbyvurKPDLic_OoAHCTcAmTgNAmohhqkEvlgspyhNZEgvcrOhNjEcF8p9t3qLzsjNCEKw3RtOz8yU5E0_2FUmYbZVHTzs2wQ"
      },
      {
        "judul": "Potret Pendidikan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABYqu43qRhQtjUAKO8O53aYEpdFhqTL23h85ieZmSef3Jm4KKHp5NbuRTlGNwn7_IAZLVF0vnx-i-2_eBVo0ZXk41xeX9yAB-TINnGSUtsK1amwi2uQwxHQlB5XdE_00redGgsxyYo5e-HFl8vuxb7xyDFusKGPqElOVZva38D3BXisGvnh5MFY7GAnmJ568m0_Fctw150jqD2Qg",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABYqu43qRhQtjUAKO8O53aYEpdFhqTL23h85ieZmSef3Jm4KKHp5NbuRTlGNwn7_IAZLVF0vnx-i-2_eBVo0ZXk41xeX9yAB-TINnGSUtsK1amwi2uQwxHQlB5XdE_00redGgsxyYo5e-HFl8vuxb7xyDFusKGPqElOVZva38D3BXisGvnh5MFY7GAnmJ568m0_Fctw150jqD2Qg"
      },
      {
        "judul": "Poster Garis Kemiskinan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABtDgT7dxaJtLemuAAwI_UOWE3KixP-nJlx8Vwu6CsoJHuigvLyqZ1PK4H7j30ptN3gNvCvKMPCQGZrsszC6tEuQMEvNC3UCIPHU_u2ZOvJX8JzUUGnM_teD-pgNEZ3baqnDCuyZnCUmRcpqn4Bs6m2yk6vlbsa6dKadX2yIb3m5jYTKzve9fbr9C1NyJCc-AkJARedb87zLkY1nY2lTnzA6gsSsh0FA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABtDgT7dxaJtLemuAAwI_UOWE3KixP-nJlx8Vwu6CsoJHuigvLyqZ1PK4H7j30ptN3gNvCvKMPCQGZrsszC6tEuQMEvNC3UCIPHU_u2ZOvJX8JzUUGnM_teD-pgNEZ3baqnDCuyZnCUmRcpqn4Bs6m2yk6vlbsa6dKadX2yIb3m5jYTKzve9fbr9C1NyJCc-AkJARedb87zLkY1nY2lTnzA6gsSsh0FA"
      }
    ]
  }
};

/* Dipakai pemuat data (assets/muat.js) sebagai cadangan dan benih. */
window.INDIKATOR_AWAL = DATA;
