import type { Question } from "./types";

type PenalaranAnalitisDrillSeed = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

const penalaranAnalitisSeeds: PenalaranAnalitisDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — FONDASI URUTAN, PERINGKAT, PENCOCOKAN & MEJA BUNDAR (Soal 01–10)
  // Kunci: 01:A(0), 02:E(4), 03:A(0), 04:D(3), 05:B(1), 06:C(2), 07:D(3), 08:E(4), 09:B(1), 10:C(2)
  // =========================================================================
  {
    prompt:
      "Lima pertunjukan berupa Tari, Musik, Puisi, Teater, dan Sulap ditampilkan secara bergantian dalam sebuah festival seni. Setiap pertunjukan ditampilkan tepat satu kali.\n- Musik ditampilkan pertama.\n- Tari ditampilkan sebelum Puisi.\n- Teater ditampilkan tepat setelah Tari.\n- Puisi ditampilkan sebelum Sulap.\n\nUrutan pertunjukan dari awal sampai akhir yang memenuhi semua syarat adalah ...",
    choices: [
      "Musik – Tari – Teater – Puisi – Sulap",
      "Musik – Tari – Puisi – Teater – Sulap",
      "Tari – Musik – Teater – Puisi – Sulap",
      "Musik – Puisi – Tari – Teater – Sulap",
      "Musik – Teater – Tari – Puisi – Sulap",
    ],
    answer: 0,
    explanation:
      "Musik menempati urutan ke-1. Karena Teater tepat setelah Tari (blok Tari – Teater), Tari sebelum Puisi, dan Puisi sebelum Sulap, maka blok Tari – Teater harus mendahului Puisi – Sulap.\nSusunan lengkapnya adalah Musik – Tari – Teater – Puisi – Sulap (opsi A).",
  },
  {
    prompt:
      "Lima peserta, yaitu Andi, Budi, Citra, Dimas, dan Eko, mengikuti lomba lari. Tidak ada peserta yang mencapai garis finis secara bersamaan.\n- Citra membutuhkan waktu lebih lama daripada Andi.\n- Saat Budi mencapai garis finis, Dimas masih berlari.\n- Eko finis dua peringkat di depan Budi.\n- Andi tertinggal tiga detik dari Eko.\n\nSiapakah peserta yang paling cepat?",
    choices: ["Andi", "Budi", "Citra", "Dimas", "Eko"],
    answer: 4,
    explanation:
      "Dari seluruh syarat (lebih cepat di depan):\n- Andi finis sebelum Citra.\n- Budi finis sebelum Dimas.\n- Eko dua peringkat di depan Budi.\n- Eko finis 3 detik sebelum Andi.\nTerlihat bahwa Eko mendahului Andi (yang mendahului Citra) sekaligus mendahului Budi (yang mendahului Dimas), sehingga Eko pasti yang paling cepat (opsi E).",
  },
  {
    prompt:
      "Lima sahabat, yaitu Andi, Budi, Citra, Dina, dan Eko, makan siang di kantin yang menyediakan lima menu: Bakso, Sate, Nasi Goreng, Mi Ayam, dan Soto. Masing-masing memesan satu menu yang berbeda.\n- Budi memesan Mi Ayam atau Nasi Goreng.\n- Dina hanya memilih antara Bakso dan Soto.\n- Citra memesan Nasi Goreng.\n- Eko memesan Soto atau Mi Ayam.\n\nMakanan apakah yang dipesan oleh Dina?",
    choices: ["Bakso", "Sate", "Nasi Goreng", "Mi Ayam", "Soto"],
    answer: 0,
    explanation:
      "Karena Citra memesan Nasi Goreng, maka Budi harus memesan Mi Ayam. Akibatnya Eko (yang memilih Soto atau Mi Ayam) harus memesan Soto. Karena Soto sudah dipesan Eko, Dina (yang memilih Bakso atau Soto) pasti memesan Bakso.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Enam orang A, B, C, D, E, dan F duduk pada enam kursi melingkar berjarak sama. Semua menghadap ke tengah.\n- A duduk tepat berhadapan dengan D.\n- B duduk tepat di sebelah kiri A.\n- C duduk tepat berhadapan dengan B.\n- E duduk tepat di sebelah kanan D.\n- F mengisi satu kursi yang tersisa.\n\nSiapa yang duduk tepat BERHADAPAN dengan E?",
    choices: ["A", "B", "C", "F", "D"],
    answer: 3,
    explanation:
      "Nomor kursi melingkar 1–6 searah jarum jam (menghadap tengah: kiri = +1, kanan = -1):\n- Misal A di kursi 1 $\\implies$ D di kursi 4 (berhadapan).\n- B tepat di kiri A $\\implies$ B di kursi 2 $\\implies$ C berhadapan dengan B di kursi 5.\n- E tepat di kanan D (kursi 4) $\\implies$ E di kursi 3.\nKursi tersisa adalah kursi 6 untuk F, yang berhadapan langsung dengan kursi 3 (E). Jadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Lima mata pelajaran berupa Matematika, Fisika, Kimia, Biologi, dan Sejarah dijadwalkan secara berurutan pada jam ke-1 sampai ke-5, masing-masing tepat satu kali.\n- Sejarah dijadwalkan terakhir.\n- Fisika dijadwalkan tepat sebelum Kimia.\n- Matematika dijadwalkan sebelum Fisika.\n- Biologi dijadwalkan setelah Kimia.\n\nUrutan mata pelajaran dari jam ke-1 sampai ke-5 yang memenuhi semua syarat adalah ...",
    choices: [
      "Matematika – Kimia – Fisika – Biologi – Sejarah",
      "Matematika – Fisika – Kimia – Biologi – Sejarah",
      "Fisika – Kimia – Matematika – Biologi – Sejarah",
      "Matematika – Fisika – Biologi – Kimia – Sejarah",
      "Sejarah – Matematika – Fisika – Kimia – Biologi",
    ],
    answer: 1,
    explanation:
      "Sejarah mengisi jam ke-5. Blok Fisika – Kimia berada setelah Matematika dan sebelum Biologi, sehingga urutannya menjadi Matematika – Fisika – Kimia – Biologi – Sejarah.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Lima siswa, yaitu Riko, Siska, Tono, Umar, dan Vina, mengikuti seleksi olimpiade dengan skor berbeda.\n- Skor Siska lebih tinggi daripada Riko.\n- Skor Tono lebih tinggi daripada Vina, sedangkan skor Vina lebih tinggi daripada Siska.\n- Umar berada tepat satu peringkat di atas Tono.\n\nSiapakah siswa yang memperoleh skor tertinggi kedua?",
    choices: ["Riko", "Siska", "Tono", "Umar", "Vina"],
    answer: 2,
    explanation:
      "Urutan dari skor tertinggi ke terendah berdasarkan syarat:\nTono > Vina > Siska > Riko, dan Umar berada tepat satu peringkat di atas Tono.\nMaka peringkat lengkapnya adalah: (1) Umar, (2) Tono, (3) Vina, (4) Siska, (5) Riko.\nSiswa peringkat tertinggi kedua adalah Tono (opsi C).",
  },
  {
    prompt:
      "Lima pegawai, yaitu Fani, Galih, Hana, Ivan, dan Joko, ditugaskan ke lima kota berbeda: Bandung, Surabaya, Medan, Makassar, dan Semarang.\n- Galih bertugas di Surabaya.\n- Fani ditugaskan di Bandung atau Surabaya.\n- Ivan ditugaskan di Medan atau Bandung.\n- Hana hanya bersedia di Makassar atau Medan.\n\nDi kota manakah Hana pasti bertugas?",
    choices: ["Bandung", "Surabaya", "Medan", "Makassar", "Semarang"],
    answer: 3,
    explanation:
      "Galih mengisi Surabaya, sehingga Fani harus di Bandung. Karena Bandung sudah diisi Fani, Ivan harus bertugas di Medan. Akibatnya Hana (Makassar atau Medan) pasti bertugas di Makassar (dan Joko di Semarang).\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Enam peserta rapat P, Q, R, S, T, dan U duduk pada enam kursi melingkar berjarak sama menghadap ke tengah.\n- P duduk tepat berhadapan dengan S.\n- Q duduk tepat di sebelah kanan P.\n- R duduk tepat berhadapan dengan Q.\n- T duduk tepat di sebelah kiri S.\n- U mengisi satu kursi yang tersisa.\n\nSiapakah yang duduk tepat BERHADAPAN dengan T?",
    choices: ["P", "Q", "R", "S", "U"],
    answer: 4,
    explanation:
      "Penomoran kursi 1–6 searah jarum jam (menghadap tengah: kiri = +1, kanan = -1):\n- Misal P = 1 $\\implies$ S = 4.\n- Q tepat di kanan P $\\implies$ Q = 6 $\\implies$ R berhadapan dengan Q di kursi 3.\n- T tepat di kiri S (kursi 4) $\\implies$ T = 5.\nKursi tersisa adalah kursi 2 untuk U, yang tepat berhadapan dengan kursi 5 (T). Jadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Lima proyek (P1, P2, P3, P4, dan P5) dijadwalkan pada Bulan 1 sampai Bulan 5 secara berurutan, masing-masing tepat satu bulan.\n- P1 dikerjakan pada Bulan 1.\n- P2 dikerjakan sebelum P3.\n- P4 dikerjakan tepat setelah P3.\n- P5 dikerjakan setelah P2.\n\nPALING CEPAT, P4 dapat dikerjakan pada bulan ke berapa?",
    choices: ["3", "4", "2", "5", "Tidak dapat ditentukan"],
    answer: 1,
    explanation:
      "Karena P1 = Bulan 1 dan P2 sebelum P3, maka P2 paling cepat di Bulan 2 sehingga P3 paling cepat di Bulan 3. Karena P4 tepat setelah P3, maka P4 paling cepat di Bulan 4 (dengan P5 di Bulan 5).\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Panitia harus memilih tepat tiga dari lima pembicara: Agung, Bintang, Candra, Dedi, dan Elsa.\n- Tepat satu di antara Agung dan Bintang harus dipilih.\n- Jika Candra dipilih, maka Dedi juga harus dipilih.\n- Agung dan Dedi tidak boleh dipilih bersamaan.\n- Elsa hanya boleh dipilih jika Agung dipilih.\n\nKombinasi pembicara manakah yang memenuhi seluruh aturan?",
    choices: [
      "Agung, Bintang, dan Elsa",
      "Agung, Candra, dan Dedi",
      "Bintang, Candra, dan Dedi",
      "Bintang, Dedi, dan Elsa",
      "Agung, Dedi, dan Elsa",
    ],
    answer: 2,
    explanation:
      "Andai Agung dipilih, Bintang tidak terpilih, Dedi tidak boleh dipilih (sehingga Candra juga tidak boleh dipilih). Pembicara tersisa tinggal Agung dan Elsa (hanya 2 orang, tidak mencukupi kuota 3 orang).\nMaka Bintang wajib dipilih (Agung tidak dipilih, sehingga Elsa tidak boleh dipilih), dan sisa dua kursi diisi Candra serta Dedi: Bintang, Candra, dan Dedi (opsi C).",
  },

  // =========================================================================
  // PAKET 2 — VARIASI 6 OBJEK, IMPLIKASI & BATAS PENJADWALAN (Soal 11–20)
  // Kunci: 11:E(4), 12:C(2), 13:D(3), 14:B(1), 15:A(0), 16:B(1), 17:A(0), 18:E(4), 19:C(2), 20:D(3)
  // =========================================================================
  {
    prompt:
      "Enam jenis barang berupa Beras, Gula, Kopi, Teh, Garam, dan Tepung dikirim secara bergantian. Setiap jenis barang dikirim tepat satu kali.\n- Tepung dikirim pertama dan Teh dikirim terakhir.\n- Beras dikirim tepat sebelum Kopi.\n- Gula dikirim sebelum Beras.\n- Garam dikirim setelah Kopi.\n\nUrutan pengiriman keenam jenis barang dari awal sampai akhir yang memenuhi semua syarat adalah ...",
    choices: [
      "Tepung – Gula – Kopi – Beras – Garam – Teh",
      "Tepung – Beras – Kopi – Gula – Garam – Teh",
      "Tepung – Gula – Beras – Garam – Kopi – Teh",
      "Gula – Tepung – Beras – Kopi – Garam – Teh",
      "Tepung – Gula – Beras – Kopi – Garam – Teh",
    ],
    answer: 4,
    explanation:
      "Tepung di posisi ke-1 dan Teh di posisi ke-6. Untuk posisi ke-2 s.d. ke-5: blok Beras – Kopi didahului Gula dan diikuti Garam.\nUrutan lengkapnya menjadi Tepung – Gula – Beras – Kopi – Garam – Teh (opsi E).",
  },
  {
    prompt:
      "Enam peserta, yaitu Rina, Sari, Salma, Tika, Bayu, dan Fajar, mengikuti lomba lari. Setiap peserta memperoleh peringkat yang berbeda.\n- Waktu tempuh Rina lebih singkat daripada Sari, tetapi lebih lama daripada Salma.\n- Saat Tika mencapai garis finis, Bayu masih berlari.\n- Salma finis satu peringkat di belakang Fajar.\n- Fajar membutuhkan waktu dua detik lebih lama daripada Tika.\n\nSiapakah peserta yang paling cepat?",
    choices: ["Salma", "Fajar", "Tika", "Bayu", "Rina"],
    answer: 2,
    explanation:
      "Dari syarat waktu tempuh (yang lebih singkat berada di depan):\n- Salma $\\to$ Rina $\\to$ Sari.\n- Tika $\\to$ Fajar (tertinggal 2 detik) $\\to$ Salma (1 peringkat di belakang Fajar) $\\to$ Rina $\\to$ Sari.\n- Selain itu, Tika juga mendahului Bayu.\nMaka Tika mendahului seluruh peserta lainnya (opsi C).",
  },
  {
    prompt:
      "Lima siswa, yaitu Arif, Bella, Citra, Dinda, dan Fajar, mengikuti kegiatan ekstrakurikuler yang berbeda: Melukis, Menari, Musik, Teater, dan Fotografi. Setiap siswa mengikuti tepat satu kegiatan.\n- Arif memilih Musik atau Menari.\n- Bella tidak mengikuti Melukis, Teater, maupun Fotografi.\n- Dinda memilih Teater atau Fotografi.\n- Jika Citra tidak mengikuti Musik, ia mengikuti Fotografi.\n\nKegiatan apakah yang diikuti oleh Dinda?",
    choices: ["Melukis", "Musik", "Fotografi", "Teater", "Menari"],
    answer: 3,
    explanation:
      "Bella bukan Melukis, Teater, atau Fotografi, jadi Bella memilih Musik atau Menari. Karena Arif juga memilih Musik atau Menari, keduanya menempati Musik dan Menari (saling mengisi).\nAkibatnya Citra tidak mengikuti Musik, sehingga berdasarkan syarat keempat Citra pasti mengikuti Fotografi. Karena Fotografi sudah diambil Citra, Dinda (Teater atau Fotografi) pasti mengikuti Teater (opsi D).",
  },
  {
    prompt:
      "Delapan orang A, B, C, D, E, F, G, dan H duduk melingkar dengan jarak sama. Semua menghadap ke tengah.\n- A duduk tepat berhadapan dengan B.\n- C duduk tepat di sebelah kanan A.\n- D duduk tepat berhadapan dengan C.\n- E duduk tepat di sebelah kiri B.\n- F duduk tepat berhadapan dengan E.\n- G dan H mengisi dua kursi yang tersisa.\n\nSiapa yang duduk tepat BERHADAPAN dengan G?",
    choices: ["B", "H", "C", "F", "E"],
    answer: 1,
    explanation:
      "Pasangan yang duduk berhadapan adalah (A, B), (C, D), dan (E, F). Tersisa dua kursi untuk G dan H yang otomatis membentuk pasangan keempat yang saling berhadapan.\nJadi, yang berhadapan dengan G adalah H (opsi B).",
  },
  {
    prompt:
      "Enam berkas arsip (F1, F2, F3, F4, F5, dan F6) diverifikasi secara berurutan, masing-masing tepat satu kali.\n- F6 diperiksa pertama dan F5 diperiksa terakhir.\n- F2 diperiksa tepat sebelum F4.\n- F1 diperiksa sebelum F2.\n- F3 diperiksa setelah F4.\n\nUrutan pemeriksaan berkas dari awal sampai akhir yang memenuhi semua syarat adalah ...",
    choices: [
      "F6 – F1 – F2 – F4 – F3 – F5",
      "F6 – F2 – F4 – F1 – F3 – F5",
      "F6 – F1 – F2 – F3 – F4 – F5",
      "F6 – F1 – F4 – F2 – F3 – F5",
      "F1 – F6 – F2 – F4 – F3 – F5",
    ],
    answer: 0,
    explanation:
      "F6 di posisi ke-1 dan F5 di posisi ke-6. Blok F2 – F4 didahului F1 dan diikuti F3, sehingga urutan lengkapnya adalah F6 – F1 – F2 – F4 – F3 – F5.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Enam pelari, yaitu Lia, Mira, Nando, Oki, Putu, dan Qori, mencapai garis finis secara berurutan tanpa ada yang bersamaan.\n- Waktu tempuh Mira lebih singkat daripada Nando, tetapi lebih lama daripada Lia.\n- Saat Putu mencapai garis finis, Qori masih berlari.\n- Lia finis tepat satu peringkat di belakang Oki.\n- Oki membutuhkan waktu satu detik lebih lama daripada Putu.\n\nSiapakah pelari yang paling cepat?",
    choices: ["Oki", "Putu", "Lia", "Mira", "Qori"],
    answer: 1,
    explanation:
      "Urutan finis (cepat ke lambat): Putu $\\to$ Oki $\\to$ Lia $\\to$ Mira $\\to$ Nando, dan Putu juga mendahului Qori.\nJadi, pelari yang paling cepat adalah Putu (opsi B).",
  },
  {
    prompt:
      "Lima dokter, yaitu Arya, Bima, Cici, Dini, dan Erik, bertugas di lima poli berbeda: Anak, Gigi, Mata, Kulit, dan Saraf.\n- Arya bertugas di poli Anak atau Gigi.\n- Bima tidak bertugas di poli Mata, Kulit, maupun Saraf.\n- Dini bertugas di poli Kulit atau Saraf.\n- Jika Cici tidak bertugas di poli Anak, ia bertugas di poli Saraf.\n\nDi poli manakah Dini bertugas?",
    choices: ["Kulit", "Saraf", "Mata", "Gigi", "Anak"],
    answer: 0,
    explanation:
      "Bima hanya mungkin bertugas di poli Anak atau Gigi, sama seperti Arya, sehingga poli Anak dan Gigi diisi oleh Arya dan Bima. Akibatnya Cici tidak bertugas di poli Anak sehingga Cici pasti bertugas di poli Saraf.\nKarena poli Saraf sudah terisi, Dini pasti bertugas di poli Kulit (opsi A).",
  },
  {
    prompt:
      "Enam mahasiswa K, L, M, N, O, dan P duduk melingkar berjarak sama menghadap ke tengah meja.\n- K duduk tepat berhadapan dengan N.\n- L duduk tepat di sebelah kiri K.\n- O duduk tepat berhadapan dengan L.\n- M duduk tepat di sebelah kanan N.\n- P mengisi satu kursi yang tersisa.\n\nSiapakah yang duduk tepat BERHADAPAN dengan M?",
    choices: ["K", "L", "N", "O", "P"],
    answer: 4,
    explanation:
      "Tiga pasang kursi yang berhadapan diisi oleh (K, N), (L, O), dan sisanya (M, P). Secara eksplisit dengan kursi 1–6 searah jarum jam: K=1, N=4, L=2 (kiri K), O=5 (opp L), M=3 (kanan N), dan sisa P=6 yang berhadapan langsung dengan M=3.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Enam lokakarya (W1, W2, W3, W4, W5, dan W6) diselenggarakan pada Sesi 1 sampai Sesi 6, masing-masing tepat satu sesi.\n- W6 dijadwalkan pada Sesi 6.\n- W1 berlangsung sebelum W2.\n- W3 berlangsung tepat setelah W2.\n- W4 berlangsung tepat setelah W3.\n- W5 berlangsung sebelum W6.\n\nPALING LAMBAT, W2 dapat dijadwalkan pada sesi ke berapa?",
    choices: ["1", "2", "3", "4", "5"],
    answer: 2,
    explanation:
      "W2, W3, dan W4 membentuk blok berurutan 3 sesi (W2 – W3 – W4). Karena W6 menempati Sesi 6, posisi paling akhir bagi blok tersebut adalah Sesi 3, 4, dan 5 (dengan W1 dan W5 mengisi Sesi 1 dan 2).\nMaka paling lambat W2 dijadwalkan pada Sesi 3 (opsi C).",
  },
  {
    prompt:
      "Panitia seleksi harus memilih tepat tiga dari lima kandidat: R, S, T, U, dan V.\n- Tepat satu di antara R dan S harus dipilih.\n- Jika T dipilih, maka U juga harus dipilih.\n- S dan U tidak boleh dipilih bersama.\n- V hanya boleh dipilih jika S dipilih.\n\nKombinasi kandidat manakah yang memenuhi semua aturan?",
    choices: [
      "R, S, dan U",
      "S, T, dan U",
      "R, T, dan V",
      "R, T, dan U",
      "S, T, dan V",
    ],
    answer: 3,
    explanation:
      "Jika S dipilih, maka R dan U gugur, sehingga T juga gugur (karena T mewajibkan U). Tersisa hanya S dan V (2 orang), tidak memenuhi kuota 3 orang.\nMaka R wajib dipilih (S dan V tidak dipilih), dan dua kursi lainnya diisi oleh T dan U: R, T, dan U (opsi D).",
  },

  // =========================================================================
  // PAKET 3 — PENJADWALAN, KOMBINASI, PENCACAHAN & MEJA BUNDAR 8 (Soal 21–30)
  // Kunci: 21:C(2), 22:C(2), 23:B(1), 24:E(4), 25:A(0), 26:D(3), 27:B(1), 28:E(4), 29:A(0), 30:D(3)
  // =========================================================================
  {
    prompt:
      "Lima kegiatan A, B, C, D, dan E berlangsung pada Sesi 1 sampai Sesi 5. Setiap kegiatan mengisi satu sesi.\n- A berlangsung sebelum B.\n- C berlangsung tepat setelah B.\n- D berlangsung sebelum E.\n- E dijadwalkan pada Sesi 5.\n- B tidak berlangsung pada Sesi 1.\n\nPALING LAMBAT, B bisa berlangsung pada sesi ke berapa?",
    choices: ["1", "2", "3", "4", "Tidak dapat ditentukan"],
    answer: 2,
    explanation:
      "E mengisi Sesi 5. Karena C berlangsung tepat setelah B (blok B – C), kedua sesi paling akhir yang masih tersedia bagi blok tersebut adalah Sesi 3 dan Sesi 4 (dengan A dan D mengisi Sesi 1 dan 2).\nDengan demikian, paling lambat B berlangsung pada Sesi 3 (opsi C).",
  },
  {
    prompt:
      "Sebuah panitia harus memilih tepat tiga dari lima program: Alpha, Beta, Gamma, Delta, dan Epsilon.\n- Tepat satu di antara Alpha dan Beta harus dipilih.\n- Jika Gamma dipilih, maka Delta juga harus dipilih.\n- Beta dan Delta tidak boleh dipilih bersama.\n- Epsilon hanya boleh dipilih jika Beta dipilih.\n\nKombinasi program manakah yang memenuhi seluruh aturan?",
    choices: [
      "Beta, Gamma, dan Epsilon",
      "Alpha, Delta, dan Epsilon",
      "Alpha, Gamma, dan Delta",
      "Alpha, Beta, dan Epsilon",
      "Beta, Gamma, dan Delta",
    ],
    answer: 2,
    explanation:
      "Jika Beta dipilih, maka Alpha gugur, Delta gugur, dan Gamma ikut gugur (karena Gamma mewajibkan Delta), sehingga tersisa hanya Beta dan Epsilon (2 program, kurang dari 3). Oleh karena itu Alpha wajib dipilih (Beta dan Epsilon gugur), sehingga kombinasi yang sah adalah Alpha, Gamma, dan Delta (opsi C).",
  },
  {
    prompt:
      "Delapan orang, yaitu Reno, Salma, Tari, Umar, Vina, Wahyu, Yuni, dan Zaki, duduk mengelilingi meja bundar dengan jarak antarkursi yang sama. Seluruhnya menghadap ke tengah meja.\n- Reno dan Salma duduk saling berhadapan.\n- Tari berada pada kursi kedua di sebelah kanan Reno.\n- Umar duduk tepat berhadapan dengan Vina.\n- Wahyu duduk tepat di sebelah kanan Yuni.\n- Zaki duduk bersebelahan dengan Tari, tetapi tidak berhadapan dengan Yuni.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Tari?",
    choices: ["Wahyu", "Yuni", "Umar", "Zaki", "Vina"],
    answer: 1,
    explanation:
      "Tempatkan Reno di kursi 1 $\\implies$ Salma di kursi 5 (searah jarum jam, menghadap tengah: kanan = -1). Kursi ke-2 di kanan Reno adalah kursi 7 (Tari), sehingga kursi yang berhadapan dengan Tari adalah kursi 3.\nKursi kosong tersisa yang bersebelahan untuk (Wahyu, Yuni) hanyalah (2, 3) atau (3, 4), dengan Wahyu di kanan Yuni (Wahyu = Yuni - 1):\n- Jika Yuni di kursi 4 dan Wahyu di kursi 3, Zaki (sebelah Tari, di kursi 6 atau 8) tidak memungkinkan (Umar, Vina) berhadapan, karena hanya (2, 6) yang masih berhadapan dan memaksa Zaki di kursi 8 berhadapan dengan Yuni di kursi 4 — melanggar syarat.\n- Maka Yuni pasti di kursi 3 dan Wahyu di kursi 2, dengan (Umar, Vina) di (4, 8) dan Zaki di kursi 6.\nJadi, yang berhadapan dengan Tari (kursi 7) adalah Yuni (kursi 3) (opsi B).",
  },
  {
    prompt:
      "Lima pegawai, yaitu Arman, Bella, Cindy, Daffa, dan Erika, bertugas pada hari yang berbeda dari Senin hingga Jumat. Masing-masing menangani satu tugas berbeda, yaitu Inventarisasi, Validasi, Pengarsipan, Rekapitulasi, atau Pelaporan.\n- Terdapat tepat dua hari di antara jadwal Erika dan pelaksanaan Pengarsipan.\n- Bella bertugas tepat sehari setelah Cindy.\n- Erika menangani Pengarsipan atau Rekapitulasi.\n- Terdapat tepat dua hari di antara jadwal Arman dan Daffa.\n- Daffa bertugas setelah pelaksanaan Rekapitulasi.\n\nSiapakah yang pasti menangani Pengarsipan?",
    choices: ["Arman", "Cindy", "Daffa", "Erika", "Bella"],
    answer: 4,
    explanation:
      "Tepat dua hari di antara Erika dan Pengarsipan berarti selisih harinya 3 hari, sehingga Erika bukan petugas Pengarsipan melainkan Rekapitulasi.\nKarena pasangan (Arman, Daffa) juga berjarak 3 hari (Senin–Kamis atau Selasa–Jumat) dan Daffa bertugas setelah Rekapitulasi, susunan satu-satunya yang memuat blok berurutan (Cindy – Bella) adalah: Senin = Erika (Rekapitulasi), Selasa = Arman, Rabu = Cindy, Kamis = Bella, Jumat = Daffa.\nTugas Pengarsipan yang berjarak 3 hari dari hari Senin (Erika) jatuh pada hari Kamis, yaitu ditangani oleh Bella (opsi E).",
  },
  {
    prompt:
      "Lima pembicara A, B, C, D, dan E tampil berurutan dalam sebuah seminar, masing-masing tepat satu kali.\n- B tampil tepat setelah A.\n- D tampil tepat setelah C.\n- A tampil sebelum C.\n- E tidak tampil pada urutan pertama.\n\nBerapa banyak urutan penampilan yang memenuhi semua syarat?",
    choices: ["2 urutan", "3 urutan", "4 urutan", "5 urutan", "6 urutan"],
    answer: 0,
    explanation:
      "Ikat pasangan (A–B) dan (C–D) sebagai dua blok, bersama satu unsur tunggal E. Karena blok (A–B) harus mendahului (C–D) dan E tidak boleh di urutan pertama, maka hanya ada 2 susunan blok yang sah:\n1. (A–B) – E – (C–D)\n2. (A–B) – (C–D) – E\nJadi, terdapat 2 urutan yang memenuhi syarat (opsi A).",
  },
  {
    prompt:
      "Enam kelas pelatihan (K1, K2, K3, K4, K5, dan K6) dijadwalkan pada Sesi 1 sampai Sesi 6, masing-masing mengisi satu sesi.\n- K1 berlangsung pada Sesi 1.\n- K2 berlangsung sebelum K3.\n- K3 berlangsung sebelum K4.\n- K5 berlangsung tepat setelah K4.\n\nPALING CEPAT, K5 dapat dijadwalkan pada sesi ke berapa?",
    choices: ["2", "3", "4", "5", "6"],
    answer: 3,
    explanation:
      "K1 menempati Sesi 1. Rantai urutan K2 < K3 < K4 dengan K5 tepat setelah K4 memaksa posisi minimum berurutan mulai dari Sesi 2: K2 = Sesi 2, K3 = Sesi 3, K4 = Sesi 4, dan K5 = Sesi 5.\nJadi, paling cepat K5 dijadwalkan pada Sesi 5 (opsi D).",
  },
  {
    prompt:
      "Sebuah tim evaluator harus memilih tepat tiga dari lima proposal: P, Q, R, S, dan T.\n- Tepat satu di antara P dan Q harus dipilih.\n- Jika R dipilih, maka S juga harus dipilih.\n- P dan S tidak boleh dipilih bersama.\n- T hanya boleh dipilih jika P dipilih.\n\nKombinasi proposal manakah yang memenuhi seluruh aturan?",
    choices: [
      "P, R, dan S",
      "Q, R, dan S",
      "P, Q, dan T",
      "Q, S, dan T",
      "P, R, dan T",
    ],
    answer: 1,
    explanation:
      "Andai P dipilih, maka Q dan S gugur, sehingga R juga gugur (karena R mewajibkan S). Proposal yang dapat dipilih tinggal P dan T (2 proposal, tidak cukup 3). Oleh karena itu Q harus dipilih (P dan T gugur), dan dua sisa kuota diisi R dan S: Q, R, dan S (opsi B).",
  },
  {
    prompt:
      "Lima atlet, yaitu Budi, Candra, Doni, Eka, dan Farhan, mengikuti cabang olahraga berbeda: Renang, Lari, Panahan, Bulu Tangkis, dan Catur.\n- Farhan mengikuti cabang Catur.\n- Budi mengikuti Renang atau Lari.\n- Candra mengikuti Lari atau Catur.\n- Doni mengikuti Panahan atau Bulu Tangkis.\n- Eka tidak mengikuti Panahan maupun Catur.\n\nCabang olahraga apakah yang diikuti oleh Doni?",
    choices: ["Renang", "Lari", "Catur", "Bulu Tangkis", "Panahan"],
    answer: 4,
    explanation:
      "Farhan = Catur, sehingga Candra = Lari dan Budi = Renang. Cabang yang tersisa hanyalah Panahan dan Bulu Tangkis untuk Doni dan Eka. Karena Eka tidak mengikuti Panahan, maka Eka = Bulu Tangkis dan Doni = Panahan.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Lima gedung (G1, G2, G3, G4, dan G5) memiliki tinggi yang berbeda-beda.\n- G3 lebih tinggi daripada G1, tetapi lebih pendek daripada G5.\n- G2 lebih tinggi daripada G5.\n- G4 lebih pendek daripada G1.\n\nGedung manakah yang tertinggi ketiga?",
    choices: ["G3", "G1", "G5", "G2", "G4"],
    answer: 0,
    explanation:
      "Urutkan dari yang paling tinggi ke paling pendek:\nG2 > G5 > G3 > G1 > G4.\nDengan demikian, gedung tertinggi ketiga adalah G3 (opsi A).",
  },
  {
    prompt:
      "Lima peserta seleksi (A, B, C, D, dan E) mendapat giliran wawancara pada Urutan 1 sampai Urutan 5.\n- A berada pada Urutan 1.\n- B wawancara tepat sebelum C.\n- D wawancara setelah C.\n- E tidak wawancara pada Urutan 5.\n\nPerhatikan pernyataan berikut:\n(1) D pasti mendapat giliran pada Urutan 5.\n(2) B hanya mungkin berada pada Urutan 2 atau Urutan 3.\n(3) E selalu mendapat giliran sebelum D.\n(4) C pasti mendapat giliran tepat setelah A.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1) dan (2) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "(1), (2), dan (3) saja yang benar",
      "Semua pernyataan benar",
    ],
    answer: 3,
    explanation:
      "Dengan A = 1, blok B–C diikuti D, dan E bukan di 5, hanya ada dua urutan sah: `A – B – C – E – D` dan `A – E – B – C – D`.\n- (1) Benar: pada kedua susunan, D selalu di Urutan 5.\n- (2) Benar: B hanya berada di Urutan 2 atau Urutan 3.\n- (3) Benar: E selalu sebelum D (Urutan 2 atau 4 < 5).\n- (4) Salah: C berada di Urutan 3 atau 4 (tidak tepat setelah A = 1).\nJadi, pernyataan (1), (2), dan (3) saja yang benar (opsi D).",
  },

  // =========================================================================
  // PAKET 4 — KOMBINASI LANJUTAN, PENCACAHAN, DUA BARIS & JADWAL (Soal 31–40)
  // Kunci: 31:A(0), 32:D(3), 33:C(2), 34:B(1), 35:E(4), 36:B(1), 37:A(0), 38:E(4), 39:D(3), 40:C(2)
  // =========================================================================
  {
    prompt:
      "Enam kegiatan A, B, C, D, E, dan F menempati Sesi 1 sampai Sesi 6, masing-masing satu sesi.\n- A berlangsung sebelum B.\n- C berlangsung tepat setelah B.\n- E dijadwalkan pada Sesi 6.\n- F berlangsung sebelum A.\n- D berlangsung sebelum E.\n\nPALING LAMBAT, B dapat dijadwalkan pada sesi ke berapa?",
    choices: ["4", "3", "5", "2", "Tidak dapat ditentukan"],
    answer: 0,
    explanation:
      "E menempati Sesi 6. Karena blok B – C membutuhkan dua sesi berurutan sebelum Sesi 6, posisi paling akhir bagi blok B – C adalah Sesi 4 dan Sesi 5 (dengan F, A, dan D mengisi Sesi 1–3 secara sah).\nJadi, paling lambat B dijadwalkan pada Sesi 4 (opsi A).",
  },
  {
    prompt:
      "Pengurus harus memilih tepat tiga dari lima program K, L, M, N, dan O.\n- Tepat satu di antara K dan L dipilih.\n- M hanya boleh dipilih jika N dipilih.\n- L dan N tidak boleh dipilih bersama.\n- O hanya boleh dipilih jika L dipilih.\n\nKombinasi manakah yang memenuhi semua aturan?",
    choices: [
      "L, N, dan O",
      "K, L, dan O",
      "K, N, dan O",
      "K, M, dan N",
      "L, M, dan O",
    ],
    answer: 3,
    explanation:
      "Jika L dipilih, K dan N gugur, sehingga M ikut gugur (karena M mensyaratkan N). Tersisa hanya L dan O (2 program, tidak cukup 3). Maka K wajib dipilih (L dan O gugur), dan dua program sisanya diisi M dan N: K, M, dan N (opsi D).",
  },
  {
    prompt:
      "Lima lagu W, X, Y, Z, dan V diputar berurutan, masing-masing satu kali.\n- X diputar tepat setelah W.\n- V diputar tepat setelah Z.\n- Y tidak diputar pada urutan pertama.\n\nBerapa banyak urutan pemutaran yang memenuhi semua syarat?",
    choices: ["2 urutan", "3 urutan", "4 urutan", "5 urutan", "6 urutan"],
    answer: 2,
    explanation:
      "Ikat (W–X) dan (Z–V) sebagai 2 blok, ditambah unsur tunggal Y (total 3 unit dengan $3! = 6$ permutasi). Karena Y tidak boleh di posisi pertama, Y hanya boleh di posisi unit ke-2 atau ke-3 (2 pilihan $\\times 2$ urutan antara W–X dan Z–V) $= 4$ urutan.\nJadi, terdapat 4 urutan yang sah (opsi C).",
  },
  {
    prompt:
      "Delapan orang, yaitu Arif, Bagas, Citra, Dinda, Elsa, Fajar, Gilang, dan Hasna, duduk pada dua baris yang saling berhadapan. Setiap baris terdiri atas empat kursi.\n- Arif duduk tepat berhadapan dengan Fajar.\n- Citra duduk tepat di sebelah kanan Dinda.\n- Elsa dan Fajar tidak menempati kursi ujung.\n- Gilang dan Citra duduk pada baris yang berbeda.\n- Terdapat tepat satu orang di antara Elsa dan Hasna pada baris yang sama.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Hasna?",
    choices: ["Citra", "Bagas", "Gilang", "Dinda", "Fajar"],
    answer: 1,
    explanation:
      "Elsa dan Fajar berada di kursi tengah (kolom 2 atau 3), sedangkan jarak Elsa dan Hasna tepat 1 orang sebaris (sehingga Hasna berada di kursi ujung pada baris yang sama dengan Elsa).\nKarena Arif berhadapan dengan Fajar, keduanya mengisi pasangan kursi tengah lainnya, sehingga 2 kursi bersebelahan pada baris Arif/Fajar diisi oleh (Dinda, Citra) dengan Citra tepat di sebelah kanan Dinda. Karena Gilang berbeda baris dengan Citra, Gilang mengisi kursi tengah di baris Elsa/Hasna, sedangkan satu-satunya kursi tersisa di depan Hasna ditempati oleh Bagas.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Enam film pendek (M1, M2, M3, M4, M5, dan M6) diputar secara berurutan dalam sebuah festival, masing-masing tepat satu kali.\n- M2 diputar tepat setelah M1.\n- M4 diputar tepat setelah M3.\n- M5 diputar sebelum M6.\n\nBerapa banyak urutan pemutaran yang memenuhi semua syarat?",
    choices: ["4 urutan", "6 urutan", "8 urutan", "10 urutan", "12 urutan"],
    answer: 4,
    explanation:
      "Ikat pasangan (M1–M2) dan (M3–M4) menjadi masing-masing 1 unit bersama M5 dan M6, sehingga terdapat 4 unit dengan total permutasi $4! = 24$ cara. Separuh dari seluruh cara tersebut memenuhi M5 sebelum M6:\n$$\\text{Banyak urutan} = \\frac{24}{2} = 12\\text{ urutan}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Delapan delegasi (A, B, C, D, E, F, G, dan H) duduk mengelilingi meja bundar dengan jarak antarkursi yang sama menghadap ke tengah.\n- A berhadapan dengan E.\n- B berada pada kursi kedua di sebelah kiri A.\n- C dan D duduk saling berhadapan.\n- F duduk tepat di sebelah kiri G.\n- H duduk bersebelahan dengan B, tetapi tidak berhadapan dengan F.\n\nSiapakah yang pasti duduk tepat berhadapan dengan B?",
    choices: ["C", "F", "D", "G", "H"],
    answer: 1,
    explanation:
      "Penomoran kursi 1–8 searah jarum jam (menghadap tengah: kiri = +1): tempatkan A = 1 $\\implies$ E = 5 dan B = 3 (kursi ke-2 kiri A), sehingga kursi berhadapan dengan B adalah kursi 7.\nDua kursi kosong yang bersebelahan hanyalah (6, 7) atau (7, 8) untuk (G, F). Agar H (sebelah B, di kursi 2 atau 4) bisa bersanding dengan pasangan berhadapan (C, D) yang tersisa (yaitu (2, 6) atau (4, 8)), H dan F harus di sisi berlainan aturan:\n- Jika (G, F) di (7, 8) (F = G + 1), pasangan (C, D) di (2, 6) memaksa H di kursi 4 — namun kursi 4 berhadapan dengan kursi 8 (F), melanggar syarat!\n- Maka (G, F) pasti menempati (6, 7) (G = 6, F = 7), (C, D) menempati (4, 8), dan H = 2.\nDengan demikian, yang duduk berhadapan dengan B (kursi 3) adalah F (kursi 7) (opsi B).",
  },
  {
    prompt:
      "Dinas pariwisata akan memilih tepat empat dari enam kota tujuan wisata: Solo, Malang, Bogor, Cirebon, Denpasar, dan Padang.\n- Tepat satu di antara Solo dan Malang harus dipilih.\n- Jika Bogor dipilih, maka Cirebon juga harus dipilih.\n- Malang dan Cirebon tidak boleh dipilih bersama.\n- Denpasar hanya boleh dipilih jika Malang dipilih.\n- Padang wajib dipilih.\n\nKombinasi kota manakah yang memenuhi seluruh aturan?",
    choices: [
      "Solo, Bogor, Cirebon, dan Padang",
      "Malang, Bogor, Cirebon, dan Padang",
      "Malang, Cirebon, Denpasar, dan Padang",
      "Solo, Bogor, Denpasar, dan Padang",
      "Malang, Bogor, Denpasar, dan Solo",
    ],
    answer: 0,
    explanation:
      "Padang wajib dipilih. Andai Malang dipilih, maka Solo gugur, Cirebon gugur, dan akibatnya Bogor gugur (karena Bogor mewajibkan Cirebon). Kota yang tersisa hanyalah Malang, Padang, dan Denpasar (hanya 3 kota, tidak mencukupi kuota 4 kota).\nMaka Solo wajib dipilih (Malang dan Denpasar gugur), dan dua kursi sisanya diisi Bogor serta Cirebon: Solo, Bogor, Cirebon, dan Padang (opsi A).",
  },
  {
    prompt:
      "Delapan orang, yaitu Adi, Beni, Ciko, Dito, Erik, Fino, Gani, dan Hadi, duduk pada dua baris yang saling berhadapan. Setiap baris terdiri atas empat kursi.\n- Adi duduk tepat berhadapan dengan Fino.\n- Ciko duduk tepat di sebelah kiri Dito.\n- Beni dan Fino tidak menempati kursi ujung.\n- Erik dan Ciko duduk pada baris yang berbeda.\n- Terdapat tepat satu orang di antara Beni dan Hadi pada baris yang sama.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Hadi?",
    choices: ["Adi", "Ciko", "Fino", "Erik", "Gani"],
    answer: 4,
    explanation:
      "Struktur posisi ini ekuivalen dengan konfigurasi 2 baris × 4 kursi: (Adi, Fino) mengisi sepasang kursi tengah (2 atau 3), sementara Beni dan Hadi mengisi baris yang sama dengan jarak tepat 1 orang (satu di tengah, satu di ujung seberangnya), sehingga (Ciko, Dito) menempati 2 kursi bersebelahan (Ciko kiri Dito) pada baris Adi/Fino dan Erik berada di baris Beni/Hadi (mengisi kursi ujung yang tersisa).\nSatu-satunya kursi yang tersisa untuk Gani berada tepat berhadapan dengan ujung tempat Hadi duduk. Jadi, yang pasti berhadapan dengan Hadi adalah Gani (opsi E).",
  },
  {
    prompt:
      "Lima teknisi, yaitu Aldi, Bima, Caca, Dita, dan Evan, mendapat giliran piket dari Senin hingga Jumat. Setiap teknisi bertugas pada hari berbeda dan menangani satu tugas berbeda: Jaringan, Server, Keamanan, Basis Data, atau Cadangan.\n- Terdapat tepat dua hari di antara jadwal Evan dan pelaksanaan tugas Server.\n- Bima bertugas tepat sehari sebelum Caca.\n- Evan menangani tugas Server atau Cadangan.\n- Terdapat tepat dua hari di antara jadwal Aldi dan Dita.\n- Dita bertugas sebelum pelaksanaan tugas Cadangan.\n\nTugas apakah yang pasti ditangani oleh Bima?",
    choices: ["Jaringan", "Keamanan", "Basis Data", "Server", "Cadangan"],
    answer: 3,
    explanation:
      "Karena ada tepat dua hari di antara jadwal Evan dan tugas Server, Evan bukan petugas Server, melainkan Cadangan. Karena Dita bertugas sebelum Cadangan (Evan), dan jarak Aldi–Dita adalah 3 hari (pasangan Senin–Kamis atau Selasa–Jumat), posisi yang memungkinkan Dita sebelum Evan hanyalah: Evan = Jumat (Cadangan) sehingga tugas Server = Selasa, Dita = Senin (Aldi = Kamis) atau Dita = Selasa? Cek: Bima tepat sehari sebelum Caca butuh dua hari berurutan; pasangan yang tersisa saat Dita=Senin, Aldi=Kamis, Evan=Jumat adalah Selasa–Rabu untuk (Bima, Caca), sehingga Bima bertugas pada hari Selasa menangani Server.\nJadi, tugas Bima adalah Server (opsi D).",
  },
  {
    prompt:
      "Enam orang P, Q, R, S, T, dan U duduk pada enam kursi melingkar berjarak sama menghadap ke tengah.\n- P duduk tepat berhadapan dengan S.\n- Q duduk tepat di sebelah kiri P.\n- R duduk tepat berhadapan dengan Q.\n- T duduk tepat di sebelah kanan S.\n- U mengisi satu kursi yang tersisa.\n\nPerhatikan pernyataan berikut:\n(1) T duduk berhadapan dengan Q.\n(2) U duduk berhadapan dengan T.\n(3) R duduk tepat di sebelah kiri P.\n(4) Q dan T duduk bersebelahan.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 2,
    explanation:
      "Dengan kursi 1–6 searah jarum jam (menghadap tengah: kiri = +1, kanan = -1), tempatkan P = 1 $\\implies$ S = 4, Q = 2 (kiri P), R = 5 (opp Q), T = 3 (kanan S), dan U = 6.\n- (1) Salah: Q (2) berhadapan dengan R (5).\n- (2) Benar: U (6) berhadapan dengan T (3).\n- (3) Salah: di sebelah kiri P (1) adalah Q (2).\n- (4) Benar: Q (2) dan T (3) duduk bersebelahan.\nJadi, hanya (2) dan (4) yang benar (opsi C).",
  },

  // =========================================================================
  // PAKET 5 — HOTS SIMULASI TIU PENALARAN ANALITIS (Soal 41–50)
  // Kunci: 41:E(4), 42:C(2), 43:C(2), 44:D(3), 45:A(0), 46:B(1), 47:D(3), 48:E(4), 49:A(0), 50:B(1)
  // =========================================================================
  {
    prompt:
      "Delapan orang, yaitu Arga, Bima, Celine, Dara, Evan, Fikri, Gita, dan Hana, duduk mengelilingi meja bundar dengan jarak antarkursi yang sama. Seluruhnya menghadap ke tengah meja.\n- Arga berhadapan dengan Bima.\n- Celine berada pada kursi kedua di sebelah kiri Arga.\n- Dara dan Evan duduk saling berhadapan.\n- Fikri duduk tepat di sebelah kiri Gita.\n- Hana duduk bersebelahan dengan Celine, tetapi tidak berhadapan dengan Fikri.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Celine?",
    choices: ["Dara", "Hana", "Evan", "Gita", "Fikri"],
    answer: 4,
    explanation:
      "Tempatkan Arga di kursi 1 $\\implies$ Bima di kursi 5 (kursi 1–8 searah jarum jam, kiri = +1). Celine berada di kursi ke-2 kiri Arga $\\implies$ kursi 3 (berhadapan dengan kursi 7).\nPasangan kursi kosong bersebelahan yang tersisa hanyalah (6, 7) atau (7, 8) untuk (Gita, Fikri) karena Fikri di sebelah kiri Gita (Fikri = Gita + 1). Karena Hana di sebelah Celine (kursi 2 atau 4) harus menyisakan sepasang kursi berhadapan untuk (Dara, Evan) dan Hana tidak boleh berhadapan dengan Fikri:\n- Jika Gita = 7 dan Fikri = 8, maka (Dara, Evan) di (2, 6) memaksa Hana di kursi 4 yang tepat berhadapan dengan Fikri (8) — melanggar syarat.\n- Maka Gita = 6 dan Fikri = 7, (Dara, Evan) di (4, 8), dan Hana = 2.\nJadi, yang berhadapan dengan Celine (kursi 3) adalah Fikri (kursi 7) (opsi E).",
  },
  {
    prompt:
      "Enam acara A, B, C, D, E, dan F ditampilkan berurutan, masing-masing tepat satu kali.\n- B tampil tepat setelah A.\n- D tampil tepat setelah C.\n- E tampil sebelum F.\n- E tidak tampil pada urutan pertama.\n\nBerapa banyak urutan acara yang memenuhi semua syarat?",
    choices: ["3 urutan", "4 urutan", "6 urutan", "8 urutan", "12 urutan"],
    answer: 2,
    explanation:
      "Ikat (A–B) dan (C–D) sebagai dua blok bersama E dan F (total 4 unit, $4! = 24$ susunan, separuhnya $= 12$ memenuhi E sebelum F).\nDari 12 susunan dengan E < F, hilangkan yang menempatkan E pada urutan pertama (yaitu E di posisi ke-1 diikuti permutasi {A–B, C–D, F} sebanyak $3! = 6$ cara).\n$$\\text{Banyak urutan} = 12 - 6 = 6\\text{ urutan}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Delapan orang, yaitu Raka, Nisa, Dimas, Bayu, Sari, Farhan, Wulan, dan Intan, duduk pada dua baris yang saling berhadapan. Setiap baris terdiri atas empat kursi.\n- Dimas duduk tepat berhadapan dengan Wulan.\n- Sari duduk tepat di sebelah kiri Farhan.\n- Nisa dan Wulan tidak menempati kursi ujung.\n- Raka dan Sari duduk pada baris yang berbeda.\n- Terdapat tepat satu orang di antara Nisa dan Bayu pada baris yang sama.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Bayu?",
    choices: ["Raka", "Sari", "Intan", "Farhan", "Dimas"],
    answer: 2,
    explanation:
      "Nisa dan Wulan mengisi kursi tengah (2 atau 3), sedangkan jarak Nisa–Bayu tepat 1 orang sebaris (sehingga Bayu di salah satu kursi ujung baris yang sama dengan Nisa).\nKarena Dimas berhadapan dengan Wulan, keduanya mengisi pasangan tengah lainnya. Sari tepat di sebelah kiri Farhan berada di baris Dimas/Wulan (mengisi 2 kursi bersebelahan), sehingga Raka harus berada di baris Nisa/Bayu (pada kursi ujung yang tersisa).\nDengan demikian, kursi di depan Bayu (pada ujung baris Dimas/Wulan/Sari/Farhan) pasti ditempati oleh Intan (opsi C).",
  },
  {
    prompt:
      "Lima pegawai, yaitu Nadia, Rafi, Sinta, Deni, dan Maya, mendapat giliran bertugas dari Senin hingga Jumat. Setiap pegawai bertugas pada hari berbeda dan menangani satu tugas berbeda, yaitu Audit, Arsip, Verifikasi, Laporan, atau Rekap.\n- Terdapat tepat dua hari di antara jadwal Maya dan pelaksanaan Arsip.\n- Rafi bertugas tepat sehari sebelum Sinta.\n- Maya menangani Arsip atau Rekap.\n- Terdapat tepat dua hari di antara jadwal Nadia dan Deni.\n- Deni bertugas sebelum pelaksanaan Rekap.\n\nTugas apakah yang pasti ditangani oleh Rafi?",
    choices: ["Audit", "Verifikasi", "Laporan", "Arsip", "Rekap"],
    answer: 3,
    explanation:
      "Karena ada tepat dua hari di antara jadwal Maya dan tugas Arsip, Maya pasti menangani Rekap (bukan Arsip).\nPasangan hari yang berjarak tepat 2 hari antara lain hanya (Senin–Kamis) dan (Selasa–Jumat). Karena Deni sebelum Rekap (Maya) dan Nadia–Deni berjarak 3 hari, satu-satunya penempatan sah bersama blok (Rafi – Sinta) adalah: Deni = Senin, Nadia = Kamis, Maya = Jumat (Rekap), sehingga tugas Arsip (berjarak 3 hari dari Jumat) jatuh pada hari Selasa, dan blok (Rafi – Sinta) mengisi Selasa–Rabu.\nMaka Rafi bertugas pada hari Selasa menangani Arsip (opsi D).",
  },
  {
    prompt:
      "Delapan pejabat, yaitu Amira, Bagus, Clara, Darma, Elsa, Fajar, Gina, dan Hendra, duduk mengelilingi meja bundar dengan jarak antarkursi yang sama menghadap ke tengah.\n- Amira berhadapan dengan Bagus.\n- Clara berada pada kursi kedua di sebelah kanan Amira.\n- Darma dan Elsa duduk saling berhadapan.\n- Fajar duduk tepat di sebelah kanan Gina.\n- Hendra duduk bersebelahan dengan Clara, tetapi tidak berhadapan dengan Gina.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Clara?",
    choices: ["Gina", "Fajar", "Hendra", "Darma", "Elsa"],
    answer: 0,
    explanation:
      "Konfigurasi duduk melingkar 8 orang ini simetris: tempatkan Amira = 1 $\\implies$ Bagus = 5, dan Clara pada kursi ke-2 kanan Amira ($1 - 2 \\equiv 7 \\pmod 8$), sehingga kursi yang berhadapan dengan Clara adalah kursi 3.\nDengan Fajar tepat di sebelah kanan Gina, dua kursi bersebelahan yang tidak mengganggu pasangan berhadapan (Darma, Elsa) dan membuat Hendra (sebelah Clara) tidak berhadapan dengan Gina memaksa Gina menempati kursi 3 dan Fajar di kursi 2.\nJadi, yang berhadapan dengan Clara adalah Gina (opsi A).",
  },
  {
    prompt:
      "Delapan peserta, yaitu Naufal, Oka, Putri, Qila, Reza, Santi, Tio, dan Ulfa, duduk pada dua baris yang saling berhadapan. Setiap baris terdiri atas empat kursi.\n- Naufal duduk tepat berhadapan dengan Santi.\n- Putri duduk tepat di sebelah kanan Qila.\n- Reza dan Santi tidak menempati kursi ujung.\n- Tio dan Putri duduk pada baris yang berbeda.\n- Terdapat tepat satu orang di antara Reza dan Ulfa pada baris yang sama.\n\nSiapakah yang pasti duduk tepat berhadapan dengan Ulfa?",
    choices: ["Tio", "Oka", "Putri", "Qila", "Santi"],
    answer: 1,
    explanation:
      "Reza dan Santi menempati kursi tengah, dengan Naufal berhadapan dengan Santi. Karena jarak Reza dan Ulfa tepat 1 orang pada baris yang sama, Ulfa berada di ujung baris Reza, sedangkan Putri (di kanan Qila) mengisi 2 kursi bersebelahan di baris Naufal/Santi.\nKarena Tio berbeda baris dengan Putri, Tio berada di baris Reza/Ulfa (ujung lainnya), sehingga satu-satunya orang tersisa yang menempati ujung di depan Ulfa adalah Oka (opsi B).",
  },
  {
    prompt:
      "Lima analis, yaitu Danu, Fira, Gema, Hani, dan Ilham, bertugas secara bergantian dari Senin hingga Jumat dengan satu tugas berbeda: Katalog, Audit, Indeks, Ringkasan, atau Validasi.\n- Terdapat tepat dua hari di antara jadwal Ilham dan pelaksanaan Indeks.\n- Fira bertugas tepat sehari setelah Gema.\n- Ilham menangani Indeks atau Ringkasan.\n- Terdapat tepat dua hari di antara jadwal Danu dan Hani.\n- Hani bertugas setelah pelaksanaan Ringkasan.\n\nSiapakah yang pasti menangani Indeks?",
    choices: ["Danu", "Gema", "Hani", "Fira", "Ilham"],
    answer: 3,
    explanation:
      "Ilham berjarak 3 hari dari tugas Indeks sehingga Ilham menangani Ringkasan. Karena Hani bertugas setelah Ringkasan dan pasangan (Danu, Hani) berjarak 3 hari (Senin–Kamis atau Selasa–Jumat), satu-satunya jadwal yang menyisakan 2 hari berurutan untuk (Gema lalu Fira) adalah Ilham = Senin (Ringkasan), Danu = Selasa, Gema = Rabu, Fira = Kamis, Hani = Jumat.\nKarena tugas Indeks berjarak 3 hari dari Ilham (Senin), Indeks dilaksanakan pada hari Kamis oleh Fira (opsi D).",
  },
  {
    prompt:
      "Sebuah unit khusus akan memilih tepat tiga dari enam pegawai: A, B, C, D, E, dan F.\n- Jika A dipilih, maka B harus dipilih.\n- Tepat satu di antara C dan D harus dipilih.\n- B dan C tidak boleh dipilih bersama.\n- E hanya boleh dipilih jika C dipilih.\n- F dan D tidak boleh dipilih bersama.\n- A dan D tidak boleh dipilih bersama.\n\nKombinasi pegawai manakah yang memenuhi semua aturan?",
    choices: [
      "A, B, dan C",
      "A, B, dan D",
      "B, D, dan F",
      "C, D, dan E",
      "C, E, dan F",
    ],
    answer: 4,
    explanation:
      "Andai D dipilih, maka C, E, F, dan A seluruhnya gugur berdasarkan aturan yang berlaku, sehingga hanya tersisa D dan B (2 orang, kurang dari kuota 3 orang).\nOleh karena itu C wajib dipilih (D dan B gugur, dan akibatnya A juga gugur karena A mewajibkan B). Tiga pegawai tersisa yang memenuhi semua aturan adalah C, E, dan F (opsi E).",
  },
  {
    prompt:
      "Enam gerbong kereta (G1, G2, G3, G4, G5, dan G6) dirangkai berurutan dari depan ke belakang, masing-masing tepat satu kali.\n- G2 dirangkai tepat di belakang G1.\n- G4 dirangkai tepat di belakang G3.\n- G5 berada lebih di depan daripada G6.\n- G1 berada lebih di depan daripada G3.\n\nBerapa banyak susunan rangkaian gerbong yang memenuhi semua syarat?",
    choices: [
      "6 susunan",
      "8 susunan",
      "10 susunan",
      "12 susunan",
      "24 susunan",
    ],
    answer: 0,
    explanation:
      "Ikat pasangan (G1–G2) dan (G3–G4) sebagai 2 blok bersama G5 dan G6 (total 4 unit dengan $4! = 24$ cara).\nKarena urutan antara dua pasangan (G1–G2 sebelum G3–G4) hanya mengambil separuh ($\div 2$) dan urutan G5 di depan G6 juga mengambil separuh ($\div 2$), banyak susunan sah adalah:\n$$\\frac{24}{2 \\times 2} = 6\\text{ susunan}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Lima proyek (A, B, C, D, dan E) dikerjakan secara berurutan pada Hari ke-1 sampai Hari ke-5.\n- Proyek E dikerjakan pada Hari ke-5.\n- Proyek A dikerjakan sebelum Proyek B.\n- Proyek C dikerjakan tepat setelah Proyek B.\n- Proyek D dikerjakan tepat sebelum Proyek A.\n\nPerhatikan pernyataan berikut:\n(1) Proyek D dikerjakan pada Hari ke-1.\n(2) Proyek B dikerjakan pada Hari ke-3.\n(3) Proyek C dikerjakan tepat sebelum Proyek E.\n(4) Hanya ada satu susunan jadwal yang memenuhi semua syarat.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "Semua pernyataan benar",
      "(1) dan (2) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (1) yang benar",
    ],
    answer: 1,
    explanation:
      "Proyek E menempati Hari ke-5. Blok (D–A) harus mendahului blok (B–C), sehingga keempat proyek pertama tepat mengisi Hari ke-1 hingga Hari ke-4 dengan urutan tunggal: `D – A – B – C – E`.\nDengan demikian, seluruh pernyataan (1), (2), (3), dan (4) bernilai benar (opsi B).",
  },
];

export const PENALARAN_ANALITIS_DRILL_QUESTIONS: Question[] = penalaranAnalitisSeeds.map((seed, index) => ({
  id: `tiu-penalaran-analitis-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Penalaran Analitis",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
