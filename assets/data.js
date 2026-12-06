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
      "pada": "2026-12-07T07:30:37+08:00",
      "oleh": "Web API BPS — tabel 278 BPS Sulteng"
    },
    "kemiskinan": {
      "periode": "2026",
      "pada": "2026-12-07T07:30:37+08:00",
      "oleh": "Web API BPS — tabel 90 BPS Sulteng"
    },
    "naker": {
      "periode": "2026",
      "pada": "2026-12-07T07:30:37+08:00",
      "oleh": "Web API BPS — tabel 91 BPS Sulteng"
    },
    "pdrbTw": {
      "periode": "TW I-2026",
      "pada": "2026-12-07T07:30:37+08:00",
      "oleh": "Web API BPS — tabel 287 BPS Sulteng"
    }
  },
  "meta": {
    "terbit": "2026-12-07T07:30:37+08:00",
    "versi_berkas": "sigi-awal",
    "catatan": "Angka diperbarui otomatis dari Web API BPS oleh GitHub Actions.",
    "sinkron_terakhir": "2026-12-07T07:30:37+08:00"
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
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADtsBCIGL2pUxWE3WMg5h0TiQO8zfUMJIqwuP7TV3_dGkOaDjIZJPJeKE35szlHA8bHBl1wEJm-Rx53N6bfiPqSGvmehQ1At1EFvBHd01AkUvknXc-J8uJXDG5VbKw7aaMYWs45j0t1UhaxBwAKzUKEP2Ya8Oe8FlYe9EWo5zkIpzf_BO2aVYRN3vq6Kloi_SwWIm4iXMCTvhePnic3OyPij32-P68V-nZTLM5jsTBeyLEZUYB3tWC51qfe0qEQLi6elE0aK7Y2C_ibp4zamQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADLhHdpjVohA3SiZ_wYTG7BzsfeQkachkBw77R1J1L0UwKgThOI2ooVKMkJo6NIhxc4aHkegKhIoy1maPa2m6nPd5q6WEDr5yLHoGtqWSCdWMtn1MQ1iSy4hUBZkLyy9Y3BfUcFLUXf6PoyucOTdmzeTOR3mK_2nec8-rVdSyYDhASIauE2eUDokKqq2dfrZoN8ZUvstQh4GFV_RvpuBdXl7_VOl09SvXjHzUIFA7GO5y8cRFLYSidxp7UuG_sjbIiqFOQRaEsFG3G8OcXdVPmPgQKhVJBXro"
      },
      {
        "judul": "Pertumbuhan IPM 2026 mengalami percepatan dari tahun sebelumnya. Seluruh dimensi pembentuk IPM mengalami peningkatan terutama standar hidup layak.",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2023–2026, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 70,28 pada tahun 2023 menjadi 72",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADtYflc_9lVjW-fTmz7YT22T6E02d_L4ihlCE2gz8a5sGOM4DeInQH3hb7NbX9YxKUn9YFrofuaII7gnccyUiak8X-M4GZg22Rn8CLs4Wp1bf_VVW4Y0mf7zqUhYR6gtj2Dh4o4X4kr5ApXq7M9R6UbY2lx9GvRImr96OSDrzXeW5Fqc8yyOmIQFIEcv89gbSZBjy4SwXz9uepUl3jTiWCT2faiMeaJM-ctgNsNvvA9jDlau44dqjEFoVOstRPB_VOi7MjOhMP3X4zbkfctSrIuWxcvnHeP7X4ou8JUxc",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADVGPmH9E7L8kbh1M8gnlVXpuod1Rgzt3-zGJbUiuyVZGzj83A7M59pQVaUMxNKsag0yuk6z6-eZYaYtvgpdkaBDdRZRJzl9EBTaaaoxkIIbVT3XDq8Vz0i0Rctg_a5g0IM65m2d0_vbsi2eACWNlFb0Tus2S5CEf8q3ikswFjyNhIOQ8EL_U6cFadWyjEF0wTszdX9iq_xgjqVTRyaWeH4eUUwTXdU7BvAB4hI5aoaqAp8OuZKxjOtU0i4Nr-Rz_uD9mNnJbCcuRgwc532kJhxm75dXBwCvwJqRjplI70E7s8mZAV2Y4"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 poin dibandingkan tahun sebelumnya (70,90).",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADt_LpQaRetEEXCJR-9cqscsSIvwlaI2lymJLy0d00UNmsTXfUTnZZhwZT331TN5RfSKlruQ3hysnIaId_BbFpJjLHSK2XaAyBPHItlJCFEm_pbgQb4bIUUEVbKC1SZaKp1VEAG1VJDjQOv3jgW4Z4e2bNyYbDMSGPUgf5hD4kMg-JWapN7SYUzU8csgRd7c2VXaV8xydBzPAGbVVsrMFWF0zZgYn943r6OsxBsYEGhsxi4xoUidILGiPkf4ErCXNcMkstIqpJsBr6PxazLuvliHlmJM9kccOGctXdosiWH1e4xUyfk0byLgdW32Yaa72qHWxCi-kT88Nx4fTauDNDUcvttB28ZdDqbtqLHeNfVey9HI7cQTxfRnte2OKBe_WJ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD1LEdI763YHfI13AJSUPt6daRXRNipAGtVf3H8SDD0gN3YwLnZS3M6AF9CNaXhhSzT6BZBdUjC2yJM07YTWFvt9fIBVfBqDw8TCEWfYBf0NG1uNskJvVbOdWKzQ5W9Aq0m4L3j7MHwuGABYQjuqtTU39nhrBoOVbRgNkWed495DwFrei2-PLLS2L42FH_2h5oWHJyrIuhvz0B9c_1Q2JfSCWPaoZE-PbxQ9ubbxgGG41LhOjkDfBubHYA5jG0ZZzJsWrs93XWl9IzfiSXN5kM2MlP16Neae9RcXQb-wUH-3W03rLuVvy2sA-h6zSWd4LMAdBNb1SlM-bBKeWL6tcUrR0Pt1qAfg7ty4T_Ti-8dxBQAoyDGaKqQ6Ob1rfqbi4yOIIBk9aGbRdEs-32pA"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADIMsaXuLekkAt7YIT5gJXIii0zSutMQ7ELf2c1sUMUIcgEdhoPRQdpuaVUJgreT46iy-f09Rs2QKcIbY0qX_B5r792EE8Vn5eAELHnu0l5ko7jzbBhgvAqMy47cOT3BPDSfnlzFwgZNBsuiwF2RE-sbdIfz6XI9bxvdiqgaBS2m0Fp3A321dlSdeNkdV0VKpD3MSvqOXTdLKe_jnRPEhoLi-l2skEGwmOxSsQJ2ernuNBZhDjIKk1RDN5byl25g1vytzyDlIp81IpLpQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADTxBHF0cuMLDfx-m3hsfm1FV602NoxDRO0e6VSB7QsIvowo42DvfXTZxh498-wUa6RGNRBgmRPawPcYE6XLMkzJ6PmY6DmCyz_4oA4ag9cq06anxvm4uC5tODrcKuZ1GpT_ToBqJdqOGC7w4uwm6tSNqcIoQPtMRZootzr2y5mqVkouwbOQ85xiOl2Pw1cbCMYTCN-SSNga2La7xRvLYllIeUR4fogiJXIwv9fpLIzw8uayU98vZjCc4_DMBN3ua_K8ZkCjn0ecJMyZxC89vdt6x6olA"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADm64Qt4EwhJUc9ZfFqHcSUJdD7XxZiJVvG3swN_MagX6DBbxqd8naOfji6MEieYsWguu2oZfqAiIn1EMC-G1AWPAIPMT8PhgvDI4vwFY38C7aI1bHoi60MvzF5iuZybl937HBw_tcErb2i7rkadns3Lq3pXuf-TG17cKXUCaT2rwUHbK0KkuPoDDXMHnSpjmduQtYhC3xTLsYygCJ4iMXP-GrDGhyInQtp_B2-IJ94NSdq9mJao1cm_sts_7gHCkI9-C8IyxCyWqURmQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD0Ca6REp7_1-ZUjknosvJPZF7r8-PwGoJAtqmwQdL2xx1xBI4GNPYkvyT5TDyBPKMPrmIE_mUOVCm0RGrVSB8A6p13V2BTpLGYuahn5AyMbzA4K8wjGyrLGcZQ63wSTAskoyPEoE_eAPwY0RSHEPxTZuoE9GEHUF80JLaBqL7VJVBfm7wtqDzceE37ockuQKEoPC7LE553T_5lA-vXpGt7yYSubMQYVzFZ75H1kg5BgfIYX1Kh8zK-qRoGOU-ZAUtEQ-kYjNl7_kTAFYbAVXl4MNilNw"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADgM3fHIOQsSE1hljwhFXT74pyMxhs8vHmWLWpFBRUaOnHgp-8P43UC7SaGTBKkIGXTr_DJX6HWho-BA0zNQFJzlKIZHPxn2jzSFZrFBKRWSmM1qxBkx5me6F-ZJzeahYhUhrmGK_ZVR8emWEDXy_GW1fQYugVfopHm6LFGaPsl9OGWZKSzqVArjp0n2rxJeDB9O4fyBDAp6vGwu-0L1JQ-xW7iYrxexr6SmRlJpoMroz2LQOUe1dHYUie9Ka9bAo6w3ueHvZtCkN9oKZj1FZdYN4AaherBw8",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADx66b1sshEtwlD4860xOcvdxNIaYWbQyZSgKAFVHJpv71olTh8fI5aRaMFGio_QPNCa3U1qpQDdnlRwFCqiEm3SNqlKsQkSspM8El02IIa7JyC8RoBs2gfUmx9zlMv8NdDjM3LJk55f296L0PcAr1e18LuwvKBEJofiPbrWPIMYlqDbJXNJcAekwodv3tA4soTjUL7hyxrfsX1X5bpaV0m3N_JhGJJf4D9anklCqW4SfkqiG1K9BYSwgKzRnnmbkX5TR1M6yhWpBwLpCmUyb6SBhYpWj5whiWRgcfJguXSr8"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 poin dibandingkan tahun sebelumnya yang sebesar 69,40",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADR8JxbjSdYUOEJDjxEJK_pb33e1o9wa9wxvqXQZlri2PQ10mXhy7jk-cikko1QVB5dc2LY9mqiFXD6pwtTzRYaVg5uZjDYMZWTsQFkLq1-mw_MsU5qRIZ6cn1L90X91WS-a_vKQMtnzvVzPD2fBBhkieXsaMQ3PTs0hdUaD0f1F5cgvP0kzsHvGtk_xN1n47jvZ-lAsjdVKrIeHje6B1WiEdLPIy5cU-CCqiMpUeGDFukiNq0uigflGAJLQodUUFa9L4r1rXKbN4s09yAb3LsR4XxnxfICeT62TZIiXL6eGOvC7FBNtFNw-qUF6DsDWmAFowNGXePPSoabooMYmUfDEYq4q3x8ddSLhOYIH8VD2EtJRrKr02I5y6IPP-c9zsCyL1_0ciK74q20Xw0zlZE1PpX",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADnY4S_wF4sBkdYy8Pdpw8CnLMmOKz6GHlu4Ffdd57JSgVnMbRbH4WO6Vua_FNM2n8JWlVZXY7FTOsVVCSOb-SumcIX2Nsmd8UNlssKUlT8nG8HswzXCqWov0qMJ-kb7ZAhFMADlpulT0geZiRO29FX4c-MsWbPC1tpgWxX5IqOMyYrLrlkQ4CuRMHKXCC4dnUHwYNwEbry4baL8CoMgWjNPZhL6LieQLbEnzn5i-9CSPI7Y0WX5OJs7gO09Q_w8uP2Y-5zmKSj07J7zyrw5mHvofCWX4jADZJYDQg3cugRK-6cS6Lpqt4h33zhG0N1moPJZGG04JU-4-m-v6qZ5yKFaKcXmlirV6fln-Mx9YKKCGfnV2cUIrc9W-9BVL69rnuC8Yv9nOc1_5ZLhCq3GCSwtzkxKNuN8Y2P6vB"
      }
    ],
    "publikasi": [
      {
        "judul": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026",
        "tanggal": "2026-12-04",
        "ringkas": "Statistik Kesejahteraan Rakyat Kabupaten Sigi 2026 merupakan salah satu publikasi yang berisi data-data sosial dan ekonomi Kabupaten Sigi pada tahun 2026. Statistik dalam buku ini dapat menggambarkan tingkat kesejahteraan masyarakat Kabupaten Sigi dari sisi so",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADkmAhpmGFESk3yIv56mkN9lO2vbqvUqF3UF994ojIoWRMb_OO3EXXw8kRYZ7nM3oVuFuGj_A94WotVPlGWqyUu7TGG4y-dzpFZ4_wBooL8L0NgOX8ywTYSFuc_tg1Ltp7KlNG2Iqgv5-nBkD-OLkbazFATfWZ4klZn39HInzVybpAue2m4DbGPtNnsUVG0dNy-sG_m3LnuROihX8Qlk2okPTd-WG_U5JfBDxlXTX0KAROZ-2cabFcazkiPRfrIS6ru-zPvXBc1S-dsTxJysE8zkJKcXuOvawgD06mojJw41ulhDw9JNVG-vIL-Ubay_OgCJxl2Pyt9nCuuGwa",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADvl21lmH9vVs4GkCDfUlceJsLi4RUi2RMwoGSoyybNrMB4fcyNU8wi1iJzFNf4-j58qeYuYpQ_D7UCSFlWoyJAw16bM7w7tg5RDRM3fvo410570jSvN79acD2V6QDytjaMkGcD_ISJTODdTkZg9pr_xXb08Ul5yatDsPEw_QguhafyuzIqYsJ9RapRCPsYpbA8PPS1Jm-8I-u9dVKKiIcwl9EX5t7WgqhF5WnirsPc84nO1dwSW9x1YA46hdECfjJ9F9NCqShUuJ1ff7NDqOwC2Dl-G8ct2Lnx5s_1_03Ct7cV0sFtmHXg41hUKlX2OMKfD5B5nXHU7PDaaOPMr6g",
        "ukuran": "13.00 MB"
      },
      {
        "judul": "Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025",
        "tanggal": "2026-11-11",
        "ringkas": "Publikasi Statistik Keuangan Pemerintah Desa Kabupaten Sigi 2024 dan 2025 merupakan publikasi yang disusun dan diterbitkan oleh Badan Pusat Statistik (BPS) Kabupaten Sigi untuk memenuhi kebutuhan akan data statistik keuangan desa. Data yang disajikan dalam pub",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADfeiJdk2zn3vu6WGK7eort4NycssKVXMEFrkGb7NWAduMI8IynfBPgVab1YSPxMPr4OeUMXxhZTGK-x9WrqATKqWl3yEiVZLCLsH8fOJo5tnCCZjHDQloQtF7Geq4LRPRHGWa1LSr9aJVDP4HnPX0EzA2M2RWt1dr98PJloWoxmsahVw3XYUKpRiTLrpWSpY3waAtQgf1vUlkGbnFh0eNfaP0rSKy9-J4DQUWxrV9Ub2bO7pVZecLHN-_QghOPMJDPLjdVCKq9j-SAvudHgKtXigE1i07K4qeT7_-IuFhMAIUiFmrBLYBdZ0Mn0ESzJK6OkNArlqjqnjayQocLJLvbBUTsmCrHdEz6g",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADXfnuqkDHez6dvM1SudcCD3fxYJyKip4mPjPjmuIixEWEZeHI91Ad4D80Q1yarEQBcn_qNye_ld6hRGOAN-SW_1RekLYMXj2xnrZhTUHl6Gb13SkvJ9GHwrSsPO9dhTWqgclC7W7WnxBOWIZDRvYvVV6wVs3u_x-HQtS_kGThCJoIBkgNT7OPYNyMv4mUaSnxZGb5p4-gApqhlKDfeVsC3viLHwlg-KMnJavPeGhobnUgfeSi04YNp_O2CWdOqcmo3dZR86l6SJm87aH4X31nj6e9QsO6nhKSL1Bt2NZh6p4zTaYSglhvx85m3YC2WKTiTFOMD_doWtDAXrenYBw6kNWAB7K5Wttd17a_hw",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Indeks Pembangunan Manusia 2026",
        "tanggal": "2026-11-05",
        "ringkas": "Pembangunan manusia adalah suatu proses pembangunan yang bertujuan agarsetiap manusia mempunyai lebih banyak pilihan, khususnya dalam kesehatan, pendidikan dan pendapatan. Pembangunan manusia sebagai ukuran kinerja pembangunan secara keseluruhan dibentuk melal",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAD5as5ooJYoEWskJaJaulgBo0XZgWsDnh8X6SY3ZVidWLw4uJhwJlKC6sWb2dFEat6g1EcYkPDOIY83j9yHKNkuTi5a-gL9tabZGqWd_7sRU6nfE5euKcqbo8NmYKIY7tYXSpOhwBYwr1rKf9fpFthzlXpTE-axll7DYTZosfoN9AHpMtwBSjYTIQZ89ezUjvAKA3o-1w2ZmeW65MOyx0F8NMuQjyrgj93iSe8VADNeskhOViKd_9CoYjkYOffIVHjfkHV1dLB7U1qjWF9FWKRKYqy_BLVTXOGWBrGr2lzqP49qLibapG_EJ0",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADIOIyVPBxIfhqQ3ahs7FMZwwIV-9GgCBZOptX8otWijiYr5UpoERxtBIzgm05fcBTRB58CBSVHNwysBC6uqxA123jgYIDoX-6xT8rXHY5N-wkNXxgOVbIzpVeMe9PR1PvSgtBThlK0cJq-axjELtr7mgNCxG7WFceTP2p3C_zn9XmB5psKeCcOiVw1NdVJYsoDqzz5LOxtsyx9aYxJxvMvYVib1CEwzHYG88q8aFl2PsMxdiVLpJ2E3yazAXHYUUbUDkmDMG4nXeiZWESlHNjrQizPQeWT4Zqurkw2GjpRT76r3r2o6LDrWgTA08",
        "ukuran": "2.05 MB"
      },
      {
        "judul": "Kecamatan Kinovaro Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Kinovaro Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADK7d1I77BwF8DxPFmMVFfgI-sNflzz5GuOjkh2_6BIWmwTNa8Q6tT6G_EFZkgOMgmLPVobuwhS-YyTIH3zPTbGiGytvQ9qRlnu-FZx7nS48zA6jE-pmAju5b6i51OMj9_XNXMUi9m5d5m2zDuPu0sStCoOhi5zrhnFDjd7ucjYupx2tspj9c7WhDW3pzWe_BKGxv2s0iulEzdoX-cUNoyTiRWSj1CzTPonSt6t_efx5sjYV5cFyA7I8pfnAwVmdZA7IpExn9vXcglFteLXSXM-ohA8dUgfFQxfdoaGeIRXu4d62H3jr5r2q2Liwei",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADeTpKU6-pFBrWn6Fc70bTLQqnZm-eOD87kK3B4D6cDLSU5s4Y3li3ivRGea-kD32hqKtzaLwDQIow1O52tdmMBPFrQfVdrYuVlQZsyAhRp9i4FIdMSl8piPSf3gjnyQ29a7JIYg-CawZ_CzTNyWp8nJBr2LQNNjWy6gJrR9aBMcFpUs6VWHdshvP7CTlkfglA3S0UBQPQJbO1AQC5ugayGKgRqibPk1u3wP3efaDKBAPQF45e3ziGewHiOCzrWpXChokXGcmsDibedUqxWBajy7Eo4h5QoaY5M6leszAYNsRBG2dkiOAMDcZPjIhgO19U",
        "ukuran": "5.33 MB"
      },
      {
        "judul": "Kecamatan Marawola Barat Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Barat Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tah",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADAZLRPnklqYSv93KUMF7nKSvCsKCT4cAfWUntA8q1x4vCRyZTMdweUkOwRkXHI-k5hmPuiGb2BOfVO7j7EjHeCeYfkqgEhEIK9xhkEjAjRnLZ7vvDLNGzNon0CnGHswtdDbplfqdjZlMSsfDzzxx5-RLjbGSizgSH00xJSHHNrpq_CRM_loXkhiOsexhET96v9hQNV0KOv7G8iMgqa3PvMAEKW3SCtSya8_wEu5nWKZZR854Gjro5Mop6T1v-fQznmlzwKcF3LwzL_xa_wXJi1BeBEAuAbZaIIVqDOuRs1wyZQ3vU87JYY-WWjlHEguQfU1nb",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADc43RzE-XDScsyxYg-0PanxXNrZ1l2sabZ7cTfPKWmSCnK8s0VIs2J2jAuT1W4Sxq2qp4xUe_3GVW_sW8BwEhmWcbAeabUd5J9dLoisIcG9kLYZyLO_d6u1K-qGTcNjGmqyaETMmvn0dii2jrcx5Fa6lUuOwfnRKm1tlQWmymJsU3xgQifHD9u5P9kB93i2pUjD6UefhzDf7MjURqqju9w5DvU3s5G0pWpP0xSSkHGVn-dfhrLixQnuRPizv0ftFGSH6BP69rgHt-5dPeT0Eys4JPT2a-SZ_ROMjrpc43mDRgf7NMSBuhRiVnv-tQRKvmfNXwCaxa",
        "ukuran": "3.91 MB"
      },
      {
        "judul": "Kecamatan Marawola Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Marawola Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun seb",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADyBOTiqjZSChMACIz3BVqU7KkDVw4lPbQkKZ_1bSFLyJV_5tIE28K33OlXhaZM1NtnE6TIztObX4RKjX4VjsbFxFrY17PzL6odBvOzLxFkmDPeWRDMZ1pm4PvvgtPaTCxpg_F_8EJUv31iYQ2KkFA7fziKeBSW2gAjjvQjeJ-c9YMOD1STVXLZkCH9v2wSuCPnjKV4yXIRiHaWw3rCr5pUVRJ6MUlXLyCXXvG7wS9vv5HsSKTLwzyRY3SqXNQkN91PIvfO3yC1D5Kv3WQeMyXPSO8_UG99U3-xBF9s3z2YOPviima5OCuDQyy9uQ5",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADc6dHHkCfsSG7i_hGE87MjyZCYIZTB_HUfdMeOZ1UHzatdWl8qkIqYQpSL5xuqWD86YhYMLm3YNZUDxD5ndOEYIfdigBoKVSZbVx3qUfBqucww9CJ7pbSr39yFxZ1qukPAonf8LDUdDLH3OVqzw0DD7gg-oIdJjvl93LjROrQX3gHt7KW2JkdAp1SeXy5eg0EY1r0CipycgqqoLOrKix3-MhiQ6CdasnX2Pkq5-bky2i8hiH29SjUXbNjp8W5Hm52ck5qfGlbDcsnxV0nbqHfUNhaYXGbgkw5pTw2TP3MtckPzeX2OLT_8TzgJzEk7UKc",
        "ukuran": "4.55 MB"
      },
      {
        "judul": "Kecamatan Sigi Kota Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Kota Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahun se",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADgjord3vW2F6WWwPeVWXYPP4GPwqkrq42rnxvKMrZPbdaNidQr0xJEcwbxs1LUaY0zAj8l7a4LMh-pOtJ99szQWjGx882M7fNbnd_AJq49s4h7KvLPaS5s6Hr6yOignQJ-puYTLQCTwF93LpW1E48oqQsOa941mK0QcdwCNdUsA0MH3IN9j0ESw8IDSwpprWo6Zg6N2a74YUhnddLVo27W2YzZlHpav8xdFRRMJcmVeNkxChWOz_JaMio8-T7TbS-0moSaFGA1IE58w5BlzHr7vJpv9phc3Z3GmxH8KWweNkYuZW1jVY9ndhan1IbCA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAD_G9HBSrB_ivRQrZpP5hTWSwIKv55NrXrESxPiIPmk_uM_ODHEdLKC_9shas109D73ef51Ub2VLXWoCesL-Ci16AH7X1-E0c7Bxg2p3uBquXpH8344Dpvgw-Rpetden6eXj7xcly0vmakk4bwEFiLkPXGJmlv7zWZWTH_MOCwxrs0hbWGQGQbGDp_3Holc_usjbA-fzfhacVqJCXdtUcTkHzslpvszJ0WypGPx5f2Uft72eHBPZ-MYP3SejVSclcuLBGIu5aup7xbtn_8K8uCypccHoN2nmlzYgZmVxTK5XeBPLPEJyd2qDxV_Jeu6dj5OA",
        "ukuran": "3.82 MB"
      },
      {
        "judul": "Kecamatan Sigi Biromaru Dalam Angka 2026",
        "tanggal": "2026-09-28",
        "ringkas": "Buku Kecamatan Sigi Biromaru Dalam Angka 2026 merupakan publikasi tahunan yang menyajikan data yang berasal dari Dinas/Instansi dan Kepala Desa serta data primer yang dikumpulkan secara langsung di lapangan. Publikasi ini merupakan lanjutan dari publikasi tahu",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQADQSVsy0Van3xJW5dHEaum4Mc9odyQA8t0cnxT90xo3NtiYYEqegBDNMDYK9ee_ciNMNlTAXXYYNaAbcuO7FB4YC1WZEZohU6tu2YcIv-uc7Cr3VZQ3jrvjFs9NRVdkrHdfD4RYNfW-9zXhoBgNivjqNxT1aIEXVhd7bLCir_frjhYzzuxnmIZhuKBWQA5E8ASS9hAkkTYZ_IPje3Y9FUUF38xd0ptUZQ9zq8YFGhHx42P7x635Dw48UsEPaH9L8sRrvPfrOo0bEujWBsJ4hkSvDJpah3GKE8Ot4VVbxOZrIMqBWES4kzyDzLVM4Br5UJ3TSk",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQADrPwOf_fnFJam19fNTJgj8rh7B0w-Tv3cmXY84JTx8HD7khC1-GXhM3LEmeJghaRYKGZseItmCSFMt--N9tjbJZfUN0m1kJTSbkkZI6GPP3eA8HOyDPwno750QFxN_TwrLijfuvFVfG1dE7hpjxgJAOn9XFlSaIH3tezquT1nInjNj8LySw4FjzQdMhh8Lpq9tgCf2w4ko9WnizX4PcZ_SfVVO895mx_WaA3Fr5vG-Mc4nBxtUCx7WGXaWSTBgQaMrsa-BrSUmzu_xFHatbpdD6IQKxnn3kLpHZXN8Gr6FpGLMCp_sVOJQ5GubKpMqhgHLUlDkoE",
        "ukuran": "4.60 MB"
      }
    ],
    "infografis": [
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2025 mencapai 71,68, meningkat 0,78 (1)2026-04-06",
        "tanggal": "2026-04-06",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2022–2025, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 69,40 pada tahun 2022 menjadi 71",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABegmtjl7GRwaytrf303_bIhT83JNDyoXvweyipB6ZOu5yoqUV1pLjSxkvOo03CkyM501WwTCcUjGocDAsgMwwRWx5i0Lfl1uMVw0KMJ53uAzg4dtyMTLGBbzTGSaVIiutJs3EYom3VwKU1skgDh5GLamPNC820-eMj_sOa-e_VgsE9JSxIAY2c4b2FtQ_tv-vt_Rz7uB1HhysWJaZ2hZ5He_I64gTIvJ8Ge_gId8we_E4Ux99xSGZnBKOats0Si2q6YuuUfgPNa5W9b5-89hce-UNxAS_RoOHFbhgDpAlKgYJsL1XHWgKvToXGWfR3ud57gyXy4D26GLZSNoA3OjGSQqySzHk2w",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABegmtjl7GRwaytrf303_bIhT83JNDyoXvweyipB6ZOu5yoqUV1pLjSxkvOo03CkyM501WwTCcUjGocDAsgMwwRWx5i0Lfl1uMVw0KMJ53uAzg4dtyMTLGBbzTGSaVIiutJs3EYom3VwKU1skgDh5GLamPNC820-eMj_sOa-e_VgsE9JSxIAY2c4b2FtQ_tv-vt_Rz7uB1HhysWJaZ2hZ5He_I64gTIvJ8Ge_gId8we_E4Ux99xSGZnBKOats0Si2q6YuuUfgPNa5W9b5-89hce-UNxAS_RoOHFbhgDpAlKgYJsL1XHWgKvToXGWfR3ud57gyXy4D26GLZSNoA3OjGSQqySzHk2w"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2025(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2025, jumlah penduduk miskin di Kabupaten Sigi berjumlah 26,03 ribu orang (10,47 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2025 (10,47 persen) menurun dibandingkan dengan tahun 2024 (12,06 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABhjVhTIvyjPtY61u7EHMakEznZ4DyyGjSEVQKigO7oq3F1DfdMKPkuq_arVVygVrFz-LLdzELz-PXGKtCmWsHInx53cEGmPklpC4DzN-VCE51Kfgprdk7Gt4sE4nYwjxW8nf_MnO03cUEPAVTmeVDk8uJ9g46ClenAeT0-vges9UmORwbfvmFQNARExlR0zDqgGpmAqm0l9caTjs0HlyoTH7p1u_3o1agvneEvW-lXS_SoHftxNM8fv-SEqL63jct3593K98GAIh2BXiCRJKtysrBTmUthxo",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABhjVhTIvyjPtY61u7EHMakEznZ4DyyGjSEVQKigO7oq3F1DfdMKPkuq_arVVygVrFz-LLdzELz-PXGKtCmWsHInx53cEGmPklpC4DzN-VCE51Kfgprdk7Gt4sE4nYwjxW8nf_MnO03cUEPAVTmeVDk8uJ9g46ClenAeT0-vges9UmORwbfvmFQNARExlR0zDqgGpmAqm0l9caTjs0HlyoTH7p1u_3o1agvneEvW-lXS_SoHftxNM8fv-SEqL63jct3593K98GAIh2BXiCRJKtysrBTmUthxo"
      },
      {
        "judul": "Profil Kemiskinan di Kabupaten Sigi 2024(1)2026-03-06",
        "tanggal": "2026-03-06",
        "ringkas": "Pada tahun 2024, jumlah penduduk miskin di Kabupaten Sigi berjumlah 29,80 ribu orang (12,06 persen dari total penduduk). Secara persentase, persentase penduduk miskin di kabupaten Sigi Tahun 2024 (12,06 persen) menurun dibandingkan dengan tahun 2023 (12,83 per",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABQjFr6pJ6B4uI8BNkblQLrX2PASbLlBWHdr5ab3ihhAC_138VY7JLDd-WZ9se1jVTSHvPJmI8OlNk4HBRHA-xINZQhgQpHWojhjfWVoqg34CuElEKaZlbxP8R3VL-_AvpnaQwglKilRfDsvA2rCsMWEgPWPgsGDLYzVIR4y1k2jEGoGIIMAYcRRx8UNUe_Jy28gP_rVrMNu7YkLgIeE0DXdfcZfFC9Uo5JeRrfwCzZbTUyICkNfYsV7Ki7_KNplI8niKURxtkNU-3oRkJey7U7cCwV-0LcXk",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABQjFr6pJ6B4uI8BNkblQLrX2PASbLlBWHdr5ab3ihhAC_138VY7JLDd-WZ9se1jVTSHvPJmI8OlNk4HBRHA-xINZQhgQpHWojhjfWVoqg34CuElEKaZlbxP8R3VL-_AvpnaQwglKilRfDsvA2rCsMWEgPWPgsGDLYzVIR4y1k2jEGoGIIMAYcRRx8UNUe_Jy28gP_rVrMNu7YkLgIeE0DXdfcZfFC9Uo5JeRrfwCzZbTUyICkNfYsV7Ki7_KNplI8niKURxtkNU-3oRkJey7U7cCwV-0LcXk"
      },
      {
        "judul": "Ekonomi Kabupaten Sigi Tahun 2024 tumbuh 3,50 persen(1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Ekonomi Kabupaten Sigi tahun 2024 tumbuh sebesar 3,50 persen. Dari sisi produksi, pertumbuhan tertinggi terjadi pada Lapangan Usaha Transportasi dan Pergudangan mengalami pertumbuhan tertinggi sebesar 12,92 persen. Sementara dari sisi pengeluaran, pertumbuhan ",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABNWaGeM5TSvK7_ikPZ4mpRNFp7VQDmZ2B6YGJrMKegXKl1CoAYUaXGqmWlwHYD1_n538ef0yXF8kCIBQ_5BTed5XfOH8mWfxC55-koUl64XUP5jm7qBGQxmNq5QVH4fSWzMMhgiIoc4tPNk6vVBivjLy3Tw5XiO6xVjisZxOA0IuvlJhNurCu5_e7ZOKELQcFFLKzU75wSmni8YLxZE_zc_GgjNHK5xUyVSA8HmvK4G5ZYrSc6sRngrBfa6psPe0RLjc1vDZwekPAR5eNwROlI5fjD3Tj8ThsXH1yH3ARmOwD2g",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABNWaGeM5TSvK7_ikPZ4mpRNFp7VQDmZ2B6YGJrMKegXKl1CoAYUaXGqmWlwHYD1_n538ef0yXF8kCIBQ_5BTed5XfOH8mWfxC55-koUl64XUP5jm7qBGQxmNq5QVH4fSWzMMhgiIoc4tPNk6vVBivjLy3Tw5XiO6xVjisZxOA0IuvlJhNurCu5_e7ZOKELQcFFLKzU75wSmni8YLxZE_zc_GgjNHK5xUyVSA8HmvK4G5ZYrSc6sRngrBfa6psPe0RLjc1vDZwekPAR5eNwROlI5fjD3Tj8ThsXH1yH3ARmOwD2g"
      },
      {
        "judul": "Indeks Pembangunan Manusia (IPM) Kabupaten Sigi tahun 2023 mencapai 70,28, meningkat 0,88 (1)2026-02-10",
        "tanggal": "2026-02-10",
        "ringkas": "Pembangunan manusia di Kabupaten Sigi terus mengalami kemajuan. Status pembangunan manusia di Kabupaten Sigi sudah berada di level “tinggi”. Selama 2020–2023, IPM Kabupaten Sigi terus mengalami peningkatan setiap tahunnya, dari 68,48 pada tahun 2020 menjadi 70",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABz04_HMmvNMDF9Sn9lPHD5x9FpdiyqGnGQeQtPPNDY6MRRe2Vv_x3vgdSydYdUEXbSD8fqbg_lTgOViTCWQNaTJiJ3vRVfCwQIxVip5T60Gm2-eekIVd0DOP_BdoWLaUDRTAZNJpPlUeBvlg_zJBexy_tWy6cgA3AGET8hEJ-LRCmJQ9VLUxwAzilBU0uX9Nui3dWWDQ2OsP3Ha4_2fG1W-soDvVIn9f5aIbjUC0QPTfgFvbGuIatU_yz1QHBh1ANFBwhGK4mLOWCP2N8pThcx1DdKxawuNNp8erLJjUtgIOjzGv_ZMeKNPA1z-6G03pcji43NcPZDNfLEFrWBXZtNZM1067FPA",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABz04_HMmvNMDF9Sn9lPHD5x9FpdiyqGnGQeQtPPNDY6MRRe2Vv_x3vgdSydYdUEXbSD8fqbg_lTgOViTCWQNaTJiJ3vRVfCwQIxVip5T60Gm2-eekIVd0DOP_BdoWLaUDRTAZNJpPlUeBvlg_zJBexy_tWy6cgA3AGET8hEJ-LRCmJQ9VLUxwAzilBU0uX9Nui3dWWDQ2OsP3Ha4_2fG1W-soDvVIn9f5aIbjUC0QPTfgFvbGuIatU_yz1QHBh1ANFBwhGK4mLOWCP2N8pThcx1DdKxawuNNp8erLJjUtgIOjzGv_ZMeKNPA1z-6G03pcji43NcPZDNfLEFrWBXZtNZM1067FPA"
      },
      {
        "judul": "Poster Luas Panen",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABqRAOPjPYqk3c_lUHBZcP2cxEjjigL4zdrdgeNy9SKf2FeDO-RY-rllagzU66ur-YvfNuj17uY4I8ADAEeUQoBfSJBV_OmhsUjLPfeZElXccCK7BHzT4WBiO2QnYMZJ7ne2xuLPTEQSlWT3jXe-N5mtFHGpoCsHOzgcGzpWrHDGUBTXMSESN61IOyf9YZuc4KJTvZBwiyQ6MKlQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABqRAOPjPYqk3c_lUHBZcP2cxEjjigL4zdrdgeNy9SKf2FeDO-RY-rllagzU66ur-YvfNuj17uY4I8ADAEeUQoBfSJBV_OmhsUjLPfeZElXccCK7BHzT4WBiO2QnYMZJ7ne2xuLPTEQSlWT3jXe-N5mtFHGpoCsHOzgcGzpWrHDGUBTXMSESN61IOyf9YZuc4KJTvZBwiyQ6MKlQ"
      },
      {
        "judul": "Potret Pendidikan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQABMzego4smrVZ_Ox9uCJ-lV8H6emOBgQ2AnZ0Vrj2WP9M9h3WUdPG5kwk-jqVPNLBaCDkGYK9u3y5gmmMI_vzO6_t8EhLLEv-3m-1kacvZonYo1wLcdf88Owy6Na76ULDdcvRccWW10wPOqchQ_9-lDDGmh2MmWMWYFmBTF4O0HesiwPgkLzngS641uMwyPDtntNNpUag_irjjOQ",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQABMzego4smrVZ_Ox9uCJ-lV8H6emOBgQ2AnZ0Vrj2WP9M9h3WUdPG5kwk-jqVPNLBaCDkGYK9u3y5gmmMI_vzO6_t8EhLLEv-3m-1kacvZonYo1wLcdf88Owy6Na76ULDdcvRccWW10wPOqchQ_9-lDDGmh2MmWMWYFmBTF4O0HesiwPgkLzngS641uMwyPDtntNNpUag_irjjOQ"
      },
      {
        "judul": "Poster Garis Kemiskinan",
        "tanggal": null,
        "ringkas": "",
        "unduh": "https://webapi.bps.go.id/download.php?f=AQAB7GFOdVBWM8Z40ZXqvQuusO0UHZVtN76QUMCvUNDCMOTySeYF0pSCC5s_9GqJEAgtpEYHgfEcMkTmykFWs2P8szEMplRlBNjHMKv1gBJp6ckvfw6JE8dYnUt0zQAU8dCnirf4IJ_4MRre4hyI8wOZSvtAA2fqO-DO_LyeWexriwdOIktsTQo4WAZwNyTBJaKIx64v0VV_H81O2sv5SArwmFWCp2Jz2Q",
        "gambar": "https://webapi.bps.go.id/cover.php?f=AQAB7GFOdVBWM8Z40ZXqvQuusO0UHZVtN76QUMCvUNDCMOTySeYF0pSCC5s_9GqJEAgtpEYHgfEcMkTmykFWs2P8szEMplRlBNjHMKv1gBJp6ckvfw6JE8dYnUt0zQAU8dCnirf4IJ_4MRre4hyI8wOZSvtAA2fqO-DO_LyeWexriwdOIktsTQo4WAZwNyTBJaKIx64v0VV_H81O2sv5SArwmFWCp2Jz2Q"
      }
    ]
  }
};

/* Dipakai pemuat data (assets/muat.js) sebagai cadangan dan benih. */
window.INDIKATOR_AWAL = DATA;
