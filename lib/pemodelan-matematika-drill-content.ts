import type { Question } from "./types";

type PemodelanDrillSeed = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

const KD_CHOICES = [
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
  "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
  "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
  "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
];

const pemodelanSeeds: PemodelanDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — JKW: FONDASI & KONSEP INTI (Soal 01–10)
  // Kunci: 01:A(0), 02:D(3), 03:B(1), 04:D(3), 05:B(1), 06:E(4), 07:C(2), 08:E(4), 09:A(0), 10:C(2)
  // =========================================================================
  {
    prompt:
      "Jarak kota A dan kota B adalah 210 km. Reno berangkat dari kota A pukul 07.15 mengendarai mobil dengan kecepatan rata-rata 60 km/jam. Di tengah perjalanan, Reno sempat berhenti istirahat selama 25 menit. Pada pukul berapakah Reno tiba di kota B?",
    choices: ["11.10", "11.20", "11.30", "11.35", "11.45"],
    answer: 0,
    explanation:
      "Waktu perjalanan aktif tanpa istirahat:\n$$t = \\frac{210}{60} = 3{,}5\\text{ jam} = 3\\text{ jam }30\\text{ menit}$$\nDitambah waktu istirahat 25 menit, total lama perjalanan adalah 3 jam 55 menit.\n$$\\text{Waktu tiba} = 07.15 + 03.55 = 11.10$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Jarak kota P dan kota Q adalah 300 km. Pada waktu yang bersamaan pukul 08.00, Bagas berangkat dari kota P menuju kota Q dengan kecepatan 65 km/jam, sedangkan Farhan berangkat dari kota Q menuju kota P dengan kecepatan 55 km/jam. Pada jarak berapa kilometer dari kota P mereka berdua akan berpapasan?",
    choices: ["137,5 km", "150,0 km", "156,0 km", "162,5 km", "175,0 km"],
    answer: 3,
    explanation:
      "Karena berangkat bersamaan saling mendekat, waktu hingga berpapasan:\n$$t = \\frac{300}{65 + 55} = \\frac{300}{120} = 2{,}5\\text{ jam}$$\nJarak titik papasan dari kota P (jarak tempuh Bagas):\n$$s_P = 65 \\times 2{,}5 = 162{,}5\\text{ km}$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Jarak antara terminal X dan terminal Y adalah 275 km. Bus Harapan berangkat dari terminal X menuju Y pukul 07.00 dengan kecepatan 50 km/jam. Setengah jam kemudian, Bus Makmur berangkat dari terminal Y menuju X dengan kecepatan 75 km/jam. Pada pukul berapakah kedua bus tersebut berpapasan?",
    choices: ["09.15", "09.30", "09.45", "10.00", "10.15"],
    answer: 1,
    explanation:
      "Dalam 0,5 jam pertama (07.00–07.30), Bus Harapan telah menempuh jarak $50 \\times 0{,}5 = 25\\text{ km}$. Sisa jarak pukul 07.30 adalah $275 - 25 = 250\\text{ km}$.\nWaktu papasan terhitung sejak pukul 07.30:\n$$t = \\frac{250}{50 + 75} = \\frac{250}{125} = 2\\text{ jam}$$\nWaktu berpapasan = $07.30 + 2\\text{ jam} = 09.30$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Seorang pesepeda berangkat dari desa Suka Maju pukul 06.00 dengan kecepatan tetap 18 km/jam. Pada pukul 07.20, seorang pengendara sepeda motor menyusul dari tempat yang sama melalui rute yang sama dengan kecepatan 42 km/jam. Pada pukul berapakah pengendara sepeda motor tersebut tepat menyusul pesepeda?",
    choices: ["07.50", "08.00", "08.10", "08.20", "08.35"],
    answer: 3,
    explanation:
      "Selisih waktu berangkat adalah 1 jam 20 menit $= \\frac{4}{3}\\text{ jam}$. Jarak unggul pesepeda saat pukul 07.20:\n$$\\Delta s = 18 \\times \\frac{4}{3} = 24\\text{ km}$$\nWaktu menyusul sejak pukul 07.20:\n$$t = \\frac{24}{42 - 18} = \\frac{24}{24} = 1\\text{ jam}$$\nWaktu menyusul = $07.20 + 1\\text{ jam} = 08.20$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Nadia berkendara dari rumah ke kantor dengan kecepatan 45 km/jam. Saat pulang melewati rute yang sama, lalu lintas padat sehingga kecepatannya menjadi 30 km/jam. Berapakah kecepatan rata-rata perjalanan Nadia pergi-pulang?",
    choices: ["35 km/jam", "36 km/jam", "37,5 km/jam", "38 km/jam", "40 km/jam"],
    answer: 1,
    explanation:
      "Karena jarak pergi dan jarak pulang sama, gunakan rata-rata harmonik:\n$$\\bar{v} = \\frac{2 \\times v_1 \\times v_2}{v_1 + v_2} = \\frac{2 \\times 45 \\times 30}{45 + 30} = \\frac{2700}{75} = 36\\text{ km/jam}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Sebuah kereta api sepanjang 150 meter melaju dengan kecepatan tetap dan melewati sebuah tiang sinyal dalam waktu 10 detik. Berapa detik waktu yang dibutuhkan kereta api tersebut untuk melewati sebuah terowongan sepanjang 300 meter dari mulai kepala kereta masuk hingga ekor kereta keluar?",
    choices: ["15 detik", "20 detik", "24 detik", "25 detik", "30 detik"],
    answer: 4,
    explanation:
      "Kecepatan kereta api dihitung saat melewati tiang:\n$$v = \\frac{150}{10} = 15\\text{ m/detik}$$\nJarak total saat melewati terowongan = panjang kereta + panjang terowongan $= 150 + 300 = 450\\text{ meter}$.\n$$t = \\frac{450}{15} = 30\\text{ detik}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah sepeda motor menempuh jarak 140 km dalam waktu 2 jam 20 menit, sedangkan sebuah mobil menempuh jarak 225 km dalam waktu 3 jam.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Selisih kecepatan sepeda motor dan mobil (km/jam) | 15 km/jam |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 2,
    explanation:
      "Waktu tempuh motor = $2\\text{ jam }20\\text{ menit} = \\frac{7}{3}\\text{ jam}$, sehingga $v_{\\text{motor}} = \\frac{140}{7/3} = 60\\text{ km/jam}$.\nKecepatan mobil: $v_{\\text{mobil}} = \\frac{225}{3} = 75\\text{ km/jam}$.\nMaka $P = |75 - 60| = 15\\text{ km/jam} = Q$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Perhatikan informasi ketiga benda bergerak berikut (dalam satuan m/detik):\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Kecepatan pelari yang menempuh 1,8 km dalam 6 menit | Kecepatan pesepeda sebesar 21,6 km/jam | Kecepatan mobil mainan yang menempuh 275 m dalam 50 detik |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < P < R$",
      "$Q < R < P$",
      "$R < P < Q$",
      "$P < R < Q$",
    ],
    answer: 4,
    explanation:
      "Konversi semua kecepatan ke m/detik:\n- $P = \\frac{1800\\text{ m}}{360\\text{ detik}} = 5\\text{ m/detik}$\n- $Q = \\frac{21{,}6}{3{,}6} = 6\\text{ m/detik}$\n- $R = \\frac{275}{50} = 5{,}5\\text{ m/detik}$\nUrutan dari terkecil adalah $5 < 5{,}5 < 6$, yaitu $P < R < Q$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Seseorang bersepeda menempuh jarak 36 km tanpa berhenti. Berapa menit waktu tempuh yang dibutuhkannya?\n\n(1) Kecepatan rata-rata bersepeda adalah 48 km/jam.\n(2) Ia berangkat pukul 06.45 dan tiba sebelum pukul 08.00.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: $t = \\frac{36}{48} = 0{,}75\\text{ jam} = 45\\text{ menit}$.\n- Pernyataan (2) SAJA tidak cukup karena \"sebelum pukul 08.00\" hanya memberikan batas maksimal waktu tempuh, bukan nilai pastinya.\nJadi, opsi A benar.",
  },
  {
    prompt:
      "Mobil X dan mobil Y berangkat pada waktu yang bersamaan dari dua kota berbeda dengan arah saling mendekati. Berapa jam waktu yang dibutuhkan hingga kedua mobil berpapasan?\n\n(1) Jarak kedua kota tersebut adalah 270 km.\n(2) Jumlah kecepatan mobil X dan mobil Y adalah 135 km/jam.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "Waktu berpapasan membutuhkan jarak pisah awal ($s$) sekaligus jumlah kecepatan kedua kendaraan ($v_X + v_Y$).\n- Pernyataan (1) saja tidak cukup (jumlah kecepatan tidak diketahui).\n- Pernyataan (2) saja tidak cukup (jarak tidak diketahui).\n- Dengan (1) dan (2) bersama-sama: $t = \\frac{270}{135} = 2\\text{ jam}$.\nJadi, opsi C benar.",
  },

  // =========================================================================
  // PAKET 2 — JKW: VARIASI, JEBAKAN & MULTI-TAHAP (Soal 11–20)
  // Kunci: 11:B(1), 12:D(3), 13:C(2), 14:A(0), 15:A(0), 16:D(3), 17:E(4), 18:C(2), 19:B(1), 20:E(4)
  // =========================================================================
  {
    prompt:
      "Jarak kota M dan N adalah 200 km. Pak Hadi menargetkan kecepatan rata-rata seluruh perjalanan dari M ke N sebesar 50 km/jam. Jika 80 km pertama ditempuh dalam waktu 2 jam, berapa kecepatan yang harus dipertahankan Pak Hadi pada sisa perjalanan agar target tersebut tercapai?",
    choices: ["55 km/jam", "60 km/jam", "65 km/jam", "70 km/jam", "75 km/jam"],
    answer: 1,
    explanation:
      "Total waktu target untuk 200 km dengan rata-rata 50 km/jam adalah:\n$$t_{\\text{total}} = \\frac{200}{50} = 4\\text{ jam}$$\nSisa jarak = $200 - 80 = 120\\text{ km}$, dan sisa waktu = $4 - 2 = 2\\text{ jam}$.\n$$v_{\\text{sisa}} = \\frac{120}{2} = 60\\text{ km/jam}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Sebuah truk logistik berangkat dari gudang pukul 07.00 dengan kecepatan tetap 48 km/jam. Pada pukul 08.00, sebuah van ekspres berangkat menyusul dari rute yang sama dengan kecepatan 72 km/jam. Dalam perjalanan, van berhenti istirahat selama 20 menit. Pada pukul berapakah van ekspres tersebut tepat menyusul truk?",
    choices: ["10.15", "10.30", "10.45", "11.00", "11.20"],
    answer: 3,
    explanation:
      "Misalkan waktu sejak pukul 08.00 adalah $t$ jam. Truk sudah berjalan $(t + 1)$ jam, sedangkan van berjalan efektif $(t - \\frac{1}{3})$ jam karena berhenti 20 menit $= \\frac{1}{3}\\text{ jam}$.\n$$48(t + 1) = 72\\left(t - \\frac{1}{3}\\right) \\implies 48t + 48 = 72t - 24 \\implies 24t = 72 \\implies t = 3\\text{ jam}$$\nWaktu menyusul = $08.00 + 3\\text{ jam} = 11.00$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Kecepatan sebuah perahu motor di air tenang adalah 18 km/jam, sedangkan kecepatan arus sungai adalah 3 km/jam. Perahu tersebut menempuh perjalanan menyusuri sungai searah arus sejauh 42 km, lalu langsung kembali melawan arus ke titik semula. Berapa total waktu yang dibutuhkan perahu tersebut?",
    choices: [
      "4 jam 20 menit",
      "4 jam 36 menit",
      "4 jam 48 menit",
      "5 jam 00 menit",
      "5 jam 12 menit",
    ],
    answer: 2,
    explanation:
      "- Searah arus (hilir): $v_{\\text{hilir}} = 18 + 3 = 21\\text{ km/jam}$, waktu = $\\frac{42}{21} = 2\\text{ jam}$.\n- Melawan arus (hulu): $v_{\\text{hulu}} = 18 - 3 = 15\\text{ km/jam}$, waktu = $\\frac{42}{15} = 2{,}8\\text{ jam} = 2\\text{ jam }48\\text{ menit}$.\nTotal waktu = $2\\text{ jam} + 2\\text{ jam }48\\text{ menit} = 4\\text{ jam }48\\text{ menit}$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Jika Andri berkendara ke tempat kerja dengan kecepatan 40 km/jam, ia akan tiba terlambat 15 menit dari jam masuk. Jika ia berkendara dengan kecepatan 60 km/jam, ia akan tiba 15 menit lebih awal dari jam masuk. Berapa kilometer jarak rumah Andri ke tempat kerjanya?",
    choices: ["60 km", "72 km", "80 km", "90 km", "120 km"],
    answer: 0,
    explanation:
      "Selisih waktu antara terlambat 15 menit dan lebih awal 15 menit adalah 30 menit $= 0{,}5\\text{ jam}$.\n$$\\frac{s}{40} - \\frac{s}{60} = 0{,}5 \\implies \\frac{3s - 2s}{120} = 0{,}5 \\implies \\frac{s}{120} = 0{,}5 \\implies s = 60\\text{ km}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Dua kereta api melaju pada dua rel sejajar dengan arah berlawanan. Kereta A panjangnya 140 meter berkecepatan 72 km/jam dan Kereta B panjangnya 160 meter berkecepatan 108 km/jam. Perhatikan pernyataan berikut:\n(1) Kecepatan Kereta A setara dengan 20 m/detik.\n(2) Kecepatan relatif kedua kereta saat saling mendekat adalah 50 m/detik.\n(3) Lama waktu kedua kereta berpapasan penuh (dari bagian depan bertemu hingga bagian belakang berpisah) adalah 6 detik.\n(4) Selama berpapasan penuh tersebut, Kereta B menempuh jarak 150 meter.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 0,
    explanation:
      "- (1) Benar: $v_A = \\frac{72}{3{,}6} = 20\\text{ m/detik}$.\n- (2) Benar: $v_B = \\frac{108}{3{,}6} = 30\\text{ m/detik}$, sehingga $v_{\\text{rel}} = 20 + 30 = 50\\text{ m/detik}$.\n- (3) Benar: $t = \\frac{140 + 160}{50} = \\frac{300}{50} = 6\\text{ detik}$.\n- (4) Salah: jarak tempuh Kereta B $= 30 \\times 6 = 180\\text{ meter}$.\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi A).",
  },
  {
    prompt:
      "Jarak kota G dan H adalah 300 km. Mobil 1 berangkat dari G menuju H pukul 08.00 dengan kecepatan 60 km/jam, tetapi di tengah jalan sempat berhenti 30 menit untuk mengisi bahan bakar. Mobil 2 berangkat dari H menuju G pukul 08.00 dengan kecepatan 50 km/jam tanpa berhenti. Pada pukul berapakah kedua mobil berpapasan (diketahui kedua mobil masih berjalan saat berpapasan)?",
    choices: ["10.15", "10.30", "10.45", "11.00", "11.15"],
    answer: 3,
    explanation:
      "Misalkan $t$ jam adalah lama waktu sejak pukul 08.00 hingga berpapasan. Mobil 1 melaju efektif $(t - 0{,}5)$ jam dan Mobil 2 melaju penuh $t$ jam:\n$$60(t - 0{,}5) + 50t = 300 \\implies 110t - 30 = 300 \\implies 110t = 330 \\implies t = 3\\text{ jam}$$\nWaktu berpapasan = $08.00 + 3\\text{ jam} = 11.00$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Sebuah mobil menempuh perjalanan dari kota A ke kota C melalui kota B. Kecepatan mobil dari A ke B adalah 60 km/jam, sedangkan dari B ke C adalah 90 km/jam.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Kecepatan rata-rata mobil dari kota A ke kota C (km/jam) | 75 km/jam |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P - Q = 3$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 4,
    explanation:
      "Jarak AB dan BC tidak diketahui perbandingannya. Jika $AB = BC$, maka $P = \\frac{2 \\times 60 \\times 90}{60 + 90} = 72 < 75$. Namun jika $BC$ jauh lebih panjang daripada $AB$ (misalnya $AB = 6\\text{ km}, BC = 900\\text{ km}$), maka $P$ mendekati $90 > 75$.\nKarena nilainya dapat lebih kecil atau lebih besar dari 75, hubungan $P$ dan $Q$ tidak dapat ditentukan. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Untuk menempuh lintasan total 120 km, ketiga kendaraan memerlukan waktu tempuh (dalam menit) sebagai berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Waktu mobil melaju tetap 80 km/jam tanpa berhenti | Waktu mobil menempuh 60 km pertama dengan 60 km/jam dan 60 km sisanya dengan 120 km/jam | Waktu motor melaju tetap 60 km/jam dan berhenti istirahat 15 menit |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < P < R$",
      "$P = Q < R$",
      "$R < P = Q$",
      "$P = Q = R$",
    ],
    answer: 2,
    explanation:
      "Hitung masing-masing waktu tempuh dalam menit:\n- $P = \\frac{120}{80} \\times 60 = 90\\text{ menit}$\n- $Q = \\left(\\frac{60}{60} + \\frac{60}{120}\\right) \\times 60 = 1{,}5 \\times 60 = 90\\text{ menit}$\n- $R = \\frac{120}{60} \\times 60 + 15 = 120 + 15 = 135\\text{ menit}$\nMaka $P = Q < R$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Sebuah mobil melaju dengan kecepatan konstan dari kota P ke kota Q. Berapakah kecepatan mobil tersebut?\n\n(1) Mobil berangkat pukul 08.00 dan tiba di kota Q pukul 10.30.\n(2) Setiap 12 menit, mobil tersebut menempuh jarak 15 km.",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "- Pernyataan (1) SAJA tidak cukup karena hanya memberi waktu tempuh (2,5 jam) tanpa informasi jarak PQ.\n- Pernyataan (2) SAJA cukup karena lajunya konstan dan 12 menit $= 0{,}2\\text{ jam}$, sehingga $v = \\frac{15}{0{,}2} = 75\\text{ km/jam}$.\nJadi, opsi B benar.",
  },
  {
    prompt:
      "Pada hari yang sama, Budi berangkat dari kota A menuju kota B, sedangkan Citra berangkat dari kota B menuju kota A melalui jalur yang sama tanpa berhenti. Berapakah jarak kota A ke kota B?\n\n(1) Kecepatan Budi 50 km/jam dan kecepatan Citra 70 km/jam.\n(2) Budi dan Citra berpapasan di jalan pada pukul 10.00.",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Sekalipun pernyataan (1) dan (2) digabungkan, tidak diketahui pukul berapa Budi dan Citra berangkat (dan apakah mereka berangkat pada waktu yang sama). Karena lama perjalanan hingga pukul 10.00 tidak dapat ditentukan, jarak AB tidak dapat dihitung.\nJadi, opsi E benar.",
  },

  // =========================================================================
  // PAKET 3 — JKW: HOTS & SIMULASI TIU (Soal 21–30)
  // Kunci: 21:C(2), 22:B(1), 23:E(4), 24:A(0), 25:E(4), 26:B(1), 27:D(3), 28:A(0), 29:D(3), 30:C(2)
  // =========================================================================
  {
    prompt:
      "Pelari A dan pelari B berlatih di lintasan melingkar dengan keliling 400 meter. Keduanya mulai berlari dari titik start yang sama dan bergerak searah secara konstan, dengan kecepatan masing-masing 5 m/detik dan 3 m/detik. Setelah berapa detik pelari A akan menyusul (overlap) pelari B untuk kedua kalinya?",
    choices: ["200 detik", "300 detik", "400 detik", "450 detik", "600 detik"],
    answer: 2,
    explanation:
      "Kecepatan relatif pelari A terhadap pelari B adalah $5 - 3 = 2\\text{ m/detik}$. Untuk overlap pertama, A harus unggul 1 keliling (400 m). Untuk overlap kedua, A harus unggul 2 keliling ($2 \\times 400 = 800\\text{ m}$).\n$$t = \\frac{800}{2} = 400\\text{ detik}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Seorang kurir meningkatkan kecepatan rata-rata berkendaranya sebesar 25% dari kecepatan semula agar paket sampai lebih cepat. Akibatnya, waktu tempuh perjalanan menjadi berkurang 24 menit. Berapa menit waktu tempuh perjalanan kurir tersebut pada kecepatan semula?",
    choices: ["96 menit", "120 menit", "144 menit", "150 menit", "160 menit"],
    answer: 1,
    explanation:
      "Kecepatan naik 25% berarti perbandingan kecepatan $v_1 : v_2 = 100 : 125 = 4 : 5$. Karena jarak tetap, perbandingan waktu berbalik nilai: $t_1 : t_2 = 5 : 4$.\nSelisih perbandingan waktu $= 5 - 4 = 1$ bagian, yang nilainya 24 menit.\n$$t_1 = 5 \\times 24 = 120\\text{ menit}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Kereta barang sepanjang 220 meter melaju konstan dengan kecepatan 54 km/jam. Dari arah belakang pada rel sejajar, sebuah kereta ekspres sepanjang 180 meter melaju searah dengan kecepatan 90 km/jam. Berapa detik waktu yang diperlukan kereta ekspres untuk menyalip penuh kereta barang (dari hidung kereta ekspres sejajar ekor kereta barang hingga ekor kereta ekspres melewati hidung kereta barang)?",
    choices: ["20 detik", "24 detik", "30 detik", "36 detik", "40 detik"],
    answer: 4,
    explanation:
      "Karena melaju searah, kecepatan relatifnya adalah:\n$$v_{\\text{rel}} = 90 - 54 = 36\\text{ km/jam} = \\frac{36}{3{,}6} = 10\\text{ m/detik}$$\nJarak total penyalipan = jumlah panjang kedua kereta $= 220 + 180 = 400\\text{ meter}$.\n$$t = \\frac{400}{10} = 40\\text{ detik}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah perahu wisata menempuh jarak 36 km ke hilir sungai dalam waktu 2 jam. Saat kembali ke hulu menempuh jarak yang sama (36 km), perahu tersebut memerlukan waktu 3 jam. Berapa kecepatan arus sungai tersebut?",
    choices: ["3 km/jam", "4 km/jam", "5 km/jam", "6 km/jam", "15 km/jam"],
    answer: 0,
    explanation:
      "Misalkan kecepatan perahu di air tenang adalah $v$ dan kecepatan arus sungai adalah $a$:\n- $v + a = \\frac{36}{2} = 18\\text{ km/jam}$\n- $v - a = \\frac{36}{3} = 12\\text{ km/jam}$\nEliminasi $v$ dengan mengurangkan kedua persamaan:\n$$2a = 18 - 12 = 6 \\implies a = 3\\text{ km/jam}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Sebuah mobil berjalan selama 3 jam tanpa berhenti. Pada 1 jam pertama kecepatannya 45 km/jam, pada 1 jam kedua kecepatannya 60 km/jam, dan pada 1 jam ketiga kecepatannya 75 km/jam. Berapakah kecepatan rata-rata mobil selama 3 jam perjalanan tersebut?",
    choices: ["54 km/jam", "55 km/jam", "57 km/jam", "58 km/jam", "60 km/jam"],
    answer: 4,
    explanation:
      "Total jarak yang ditempuh $= (45 \\times 1) + (60 \\times 1) + (75 \\times 1) = 180\\text{ km}$, dalam waktu total 3 jam.\n$$\\bar{v} = \\frac{180}{3} = 60\\text{ km/jam}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah bus antarkota menempuh perjalanan total 180 km dengan perincian: menempuh 60 km pertama berkecepatan 40 km/jam, lalu beristirahat 30 menit, dan menempuh 120 km sisanya berkecepatan 60 km/jam. Perhatikan pernyataan berikut:\n(1) Waktu gerak efektif bus (tidak termasuk istirahat) adalah 3 jam 30 menit.\n(2) Kecepatan rata-rata seluruh perjalanan (termasuk waktu istirahat) adalah 45 km/jam.\n(3) Jika bus berangkat pukul 06.30, bus akan tiba di tujuan pukul 10.00.\n(4) Etape kedua berlangsung 30 menit lebih lama daripada etape pertama.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1), (2), dan (4) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Semua pernyataan benar",
    ],
    answer: 1,
    explanation:
      "- Etape 1: $\\frac{60}{40} = 1{,}5\\text{ jam}$ (1 jam 30 menit); istirahat = 0,5 jam (30 menit); Etape 2: $\\frac{120}{60} = 2\\text{ jam}$.\n- (1) Benar: waktu gerak efektif $= 1{,}5 + 2 = 3{,}5\\text{ jam}$ (3 jam 30 menit).\n- (2) Benar: total waktu termasuk istirahat $= 4\\text{ jam}$, maka $\\bar{v} = \\frac{180}{4} = 45\\text{ km/jam}$.\n- (3) Salah: tiba pukul $06.30 + 4\\text{ jam} = 10.30$.\n- (4) Benar: selisih durasi etape $= 2 - 1{,}5 = 0{,}5\\text{ jam} = 30\\text{ menit}$.\nJadi, pernyataan yang benar adalah (1), (2), dan (4) (opsi B).",
  },
  {
    prompt:
      "Untuk menempuh lintasan lurus sejauh 24 km tanpa berhenti:\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Waktu tempuh (menit) dengan kecepatan 48 km/jam | Waktu tempuh (menit) dengan kecepatan 24 km/jam |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P = Q$",
      "$\\frac{Q}{2} < P < Q$",
      "$Q = 2P$",
      "$P < \\frac{Q}{2}$",
    ],
    answer: 3,
    explanation:
      "Hitung masing-masing waktu dalam menit:\n- $P = \\frac{24}{48} \\times 60 = 30\\text{ menit}$\n- $Q = \\frac{24}{24} \\times 60 = 60\\text{ menit}$\nTerlihat bahwa $Q = 60 = 2 \\times 30 = 2P$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Diketahui tiga kejadian perjalanan berikut (dalam satuan jam):\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Waktu berpapasan 2 mobil berjarak awal 180 km, berangkat bersamaan @ 40 km/jam dan 50 km/jam | Waktu menyusul jika mobil cepat (75 km/jam) mengejar mobil lambat (45 km/jam) yang sudah unggul 45 km | Waktu tempuh menempuh 180 km dengan kecepatan tetap 72 km/jam |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$Q < P < R$",
      "$P < Q < R$",
      "$Q < R < P$",
      "$R < Q < P$",
      "$P < R < Q$",
    ],
    answer: 0,
    explanation:
      "Hitung setiap kuantitas dalam jam:\n- $P = \\frac{180}{40 + 50} = 2\\text{ jam}$\n- $Q = \\frac{45}{75 - 45} = 1{,}5\\text{ jam}$\n- $R = \\frac{180}{72} = 2{,}5\\text{ jam}$\nUrutan dari terkecil adalah $1{,}5 < 2 < 2{,}5$, yaitu $Q < P < R$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Jarak antara kota A dan kota B adalah 120 km. Seorang pengendara pergi dari A ke B lalu kembali lagi ke A melalui rute yang sama. Berapakah kecepatan rata-rata seluruh perjalanan pergi-pulang tersebut?\n\n(1) Kecepatan saat pergi 60 km/jam dan kecepatan saat pulang 40 km/jam.\n(2) Total waktu tempuh seluruh perjalanan pergi-pulang adalah 5 jam.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "- Pernyataan (1) SAJA cukup: dengan rata-rata harmonik, $\\bar{v} = \\frac{2 \\times 60 \\times 40}{60 + 40} = 48\\text{ km/jam}$.\n- Pernyataan (2) SAJA cukup: jarak total pergi-pulang $= 2 \\times 120 = 240\\text{ km}$, sehingga $\\bar{v} = \\frac{240}{5} = 48\\text{ km/jam}$.\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Sebuah kereta api melaju dengan kecepatan konstan. Berapakah panjang kereta api tersebut?\n\n(1) Kereta melewati sebuah tiang lampu dalam waktu 8 detik.\n(2) Kereta melewati seluruh panjang jembatan 240 meter dalam waktu 20 detik.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "Misalkan panjang kereta $L$ (meter) dan kecepatannya $v$ (m/detik).\n- Dari (1) saja: $L = 8v$ (dua variabel, belum cukup).\n- Dari (2) saja: $L + 240 = 20v$ (dua variabel, belum cukup).\n- Bersama-sama (1) dan (2): $8v + 240 = 20v \\implies 12v = 240 \\implies v = 20\\text{ m/detik}$, sehingga $L = 8 \\times 20 = 160\\text{ meter}$.\nJadi, opsi C benar.",
  },

  // =========================================================================
  // PAKET 4 — MASALAH UMUR: FONDASI & HUBUNGAN LINEAR (Soal 31–40)
  // Kunci: 31:D(3), 32:A(0), 33:E(4), 34:B(1), 35:C(2), 36:E(4), 37:B(1), 38:D(3), 39:C(2), 40:A(0)
  // =========================================================================
  {
    prompt:
      "Perbandingan umur Dika dan Fajar saat ini adalah 3 : 5. Jika selisih umur mereka adalah 8 tahun, berapakah jumlah umur Dika dan Fajar 4 tahun yang akan datang?",
    choices: ["32 tahun", "36 tahun", "38 tahun", "40 tahun", "44 tahun"],
    answer: 3,
    explanation:
      "Selisih perbandingan $= 5 - 3 = 2$ bagian yang mewakili 8 tahun, sehingga 1 bagian $= 4\\text{ tahun}$.\nJumlah umur saat ini $= (3 + 5) \\times 4 = 32\\text{ tahun}$.\nEmpat tahun lagi masing-masing bertambah 4 tahun, sehingga jumlahnya $= 32 + 2(4) = 40\\text{ tahun}$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Umur Ibu saat ini 4 kali umur Sasa. Umur Ayah 5 tahun lebih tua daripada umur Ibu. Jika jumlah umur Ayah, Ibu, dan Sasa sekarang adalah 86 tahun, berapakah umur Sasa 3 tahun yang akan datang?",
    choices: ["12 tahun", "13 tahun", "15 tahun", "16 tahun", "18 tahun"],
    answer: 0,
    explanation:
      "Misalkan umur Sasa saat ini $= S$, maka umur Ibu $= 4S$ dan umur Ayah $= 4S + 5$.\n$$S + 4S + (4S + 5) = 86 \\implies 9S + 5 = 86 \\implies 9S = 81 \\implies S = 9\\text{ tahun}$$\nUmur Sasa 3 tahun lagi $= 9 + 3 = 12\\text{ tahun}$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Lima tahun yang lalu, umur Paman adalah 3 kali umur Riko. Jika jumlah umur Paman dan Riko saat ini adalah 58 tahun, berapakah umur Paman saat ini?",
    choices: ["35 tahun", "36 tahun", "38 tahun", "39 tahun", "41 tahun"],
    answer: 4,
    explanation:
      "Jumlah umur mereka 5 tahun yang lalu $= 58 - 2(5) = 48\\text{ tahun}$.\nSaat itu perbandingan umur Paman : Riko $= 3 : 1$, sehingga umur Paman 5 tahun lalu $= \\frac{3}{4} \\times 48 = 36\\text{ tahun}$.\nUmur Paman saat ini $= 36 + 5 = 41\\text{ tahun}$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Empat tahun yang lalu, umur Kakak 2 kali umur Adik. Enam tahun yang akan datang, perbandingan umur Kakak dan Adik adalah 4 : 3. Berapakah umur Adik sekarang?",
    choices: ["8 tahun", "9 tahun", "10 tahun", "12 tahun", "14 tahun"],
    answer: 1,
    explanation:
      "Misalkan 4 tahun yang lalu umur Adik $= x$ dan umur Kakak $= 2x$. Jarak waktu dari 4 tahun lalu ke 6 tahun yang akan datang adalah 10 tahun:\n$$\\frac{2x + 10}{x + 10} = \\frac{4}{3} \\implies 3(2x + 10) = 4(x + 10) \\implies 6x + 30 = 4x + 40 \\implies x = 5$$\nUmur Adik sekarang $= 5 + 4 = 9\\text{ tahun}$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Saat ini umur Ibu adalah 38 tahun dan umur anaknya 10 tahun. Berapa tahun lagi umur Ibu menjadi tepat 3 kali umur anaknya?",
    choices: ["2 tahun lagi", "3 tahun lagi", "4 tahun lagi", "5 tahun lagi", "6 tahun lagi"],
    answer: 2,
    explanation:
      "Misalkan $t$ tahun lagi umur Ibu menjadi 3 kali umur anaknya:\n$$38 + t = 3(10 + t) \\implies 38 + t = 30 + 3t \\implies 2t = 8 \\implies t = 4\\text{ tahun}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Pada tahun 2026, umur Budi sama dengan 2/5 kali umur Ayahnya. Jika Ayah Budi lahir pada tahun 1981, pada tahun berapakah Budi dilahirkan?",
    choices: ["2004", "2005", "2006", "2007", "2008"],
    answer: 4,
    explanation:
      "Umur Ayah pada tahun 2026 $= 2026 - 1981 = 45\\text{ tahun}$.\nUmur Budi pada tahun 2026 $= \\frac{2}{5} \\times 45 = 18\\text{ tahun}$.\nTahun lahir Budi $= 2026 - 18 = 2008$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Delapan tahun yang lalu, umur Ayah 4 kali umur Nino. Saat ini, umur Ayah menjadi 2 kali umur Nino.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Selisih umur Ayah dan Nino 10 tahun yang akan datang | 16 tahun |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 1,
    explanation:
      "Dengan $A = 2N$ dan $A - 8 = 4(N - 8)$, diperoleh:\n$$2N - 8 = 4N - 32 \\implies 2N = 24 \\implies N = 12,\\; A = 24$$\nSelisih umur dua orang selalu tetap dari waktu ke waktu, yaitu $P = 24 - 12 = 12\\text{ tahun}$. Karena $P = 12 < Q = 16$, maka opsi B benar.",
  },
  {
    prompt:
      "Jumlah umur Andi, Bima, dan Cici saat ini adalah 48 tahun. Umur Bima 4 tahun lebih tua daripada Andi, sedangkan umur Cici 2 tahun lebih muda daripada Bima.\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Umur Andi saat ini | Umur Bima saat ini | Umur Cici saat ini |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < R < P$",
      "$R < P < Q$",
      "$P < R < Q$",
      "$Q < P < R$",
    ],
    answer: 3,
    explanation:
      "Misalkan umur Andi $= A$, maka Bima $= A + 4$ dan Cici $= (A + 4) - 2 = A + 2$.\n$$A + (A + 4) + (A + 2) = 48 \\implies 3A + 6 = 48 \\implies A = 14$$\nDiperoleh $P = 14$, $Q = 18$, dan $R = 16$, sehingga urutannya adalah $P < R < Q$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Berapakah umur Tania saat ini?\n\n(1) Empat tahun yang lalu, jumlah umur Tania dan Siska adalah 28 tahun.\n(2) Enam tahun yang akan datang, selisih umur Tania dan Siska adalah 4 tahun (Tania lebih tua).",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "- Dari (1) saja: $T + S = 28 + 8 = 36$ (tidak cukup mencari $T$ sendiri).\n- Dari (2) saja: selisih selalu tetap, sehingga $T - S = 4$ (tidak cukup mencari $T$ sendiri).\n- Bersama-sama: $T = \\frac{36 + 4}{2} = 20\\text{ tahun}$.\nJadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui umur Ayah 24 tahun lebih tua daripada umur Rendi. Berapakah umur Rendi sekarang?\n\n(1) Enam tahun yang akan datang, umur Ayah sama dengan 2 kali umur Rendi.\n(2) Lima tahun yang lalu, selisih umur Ayah dan Rendi adalah 24 tahun.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "Dari soal diketahui $A = R + 24$.\n- Pernyataan (1) SAJA cukup: $(R + 24) + 6 = 2(R + 6) \\implies R + 30 = 2R + 12 \\implies R = 18\\text{ tahun}$.\n- Pernyataan (2) SAJA tidak cukup karena hanya mengulang fakta bahwa selisih umur selalu tetap 24 tahun.\nJadi, opsi A benar.",
  },

  // =========================================================================
  // PAKET 5 — MASALAH UMUR: VARIASI, RATA-RATA & MULTI-ORANG (Soal 41–50)
  // Kunci: 41:C(2), 42:D(3), 43:E(4), 44:C(2), 45:A(0), 46:B(1), 47:A(0), 48:D(3), 49:B(1), 50:E(4)
  // =========================================================================
  {
    prompt:
      "Tiga tahun yang lalu, rata-rata umur sebuah keluarga yang terdiri dari 4 orang adalah 24 tahun. Saat ini, dalam keluarga tersebut telah lahir seorang bayi yang sekarang berumur 2 tahun. Berapakah rata-rata umur seluruh 5 anggota keluarga tersebut saat ini?",
    choices: ["20 tahun", "21 tahun", "22 tahun", "23 tahun", "24 tahun"],
    answer: 2,
    explanation:
      "Jumlah umur 4 orang 3 tahun lalu $= 4 \\times 24 = 96\\text{ tahun}$.\nSaat ini keempatnya masing-masing bertambah 3 tahun, sehingga jumlahnya $= 96 + 4(3) = 108\\text{ tahun}$.\nDitambah bayi berumur 2 tahun, total umur 5 orang $= 110\\text{ tahun}$, sehingga rata-ratanya $= \\frac{110}{5} = 22\\text{ tahun}$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Perbandingan umur Aldo dan Benu adalah 3 : 4, sedangkan perbandingan umur Benu dan Candra adalah 6 : 5. Jika jumlah umur Aldo dan Candra sekarang adalah 38 tahun, berapakah umur Benu 2 tahun yang lalu?",
    choices: ["18 tahun", "20 tahun", "21 tahun", "22 tahun", "24 tahun"],
    answer: 3,
    explanation:
      "Samakan angka perbandingan Benu (KPK 4 dan 6 adalah 12):\n$$A : B = 3 : 4 = 9 : 12 \\quad\\text{dan}\\quad B : C = 6 : 5 = 12 : 10 \\implies A : B : C = 9 : 12 : 10$$\nKarena $A + C$ mewakili $9 + 10 = 19$ bagian $= 38\\text{ tahun}$, maka 1 bagian $= 2\\text{ tahun}$.\nUmur Benu sekarang $= 12 \\times 2 = 24\\text{ tahun}$, sehingga 2 tahun yang lalu umurnya $24 - 2 = 22\\text{ tahun}$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Ibu melahirkan Rani pada saat Ibu berusia 26 tahun. Empat tahun yang akan datang, jumlah umur Ibu dan Rani adalah 62 tahun. Berapakah umur Ibu saat ini?",
    choices: ["34 tahun", "36 tahun", "38 tahun", "39 tahun", "40 tahun"],
    answer: 4,
    explanation:
      "Selisih umur Ibu dan Rani selalu tetap: $I - R = 26$.\nJumlah umur saat ini $= 62 - 2(4) = 54\\text{ tahun}$, atau $I + R = 54$.\nDengan eliminasi: $2I = 54 + 26 = 80 \\implies I = 40\\text{ tahun}$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Selisih umur seorang Kakak dan Adiknya adalah 5 tahun, sedangkan hasil kali umur mereka saat ini adalah 84. Berapakah jumlah umur Kakak dan Adik saat ini?",
    choices: ["17 tahun", "18 tahun", "19 tahun", "21 tahun", "23 tahun"],
    answer: 2,
    explanation:
      "Diketahui $K - A = 5$ dan $K \\times A = 84$. Menggunakan identitas $(K + A)^2 = (K - A)^2 + 4KA$:\n$$(K + A)^2 = 5^2 + 4(84) = 25 + 336 = 361 \\implies K + A = \\sqrt{361} = 19\\text{ tahun}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Diketahui umur Kakek saat ini adalah 64 tahun. Umur Ayah 8 tahun lebih tua daripada setengah umur Kakek, sedangkan umur Cucu seperempat dari umur Ayah. Perhatikan pernyataan berikut:\n(1) Umur Ayah saat ini adalah 40 tahun.\n(2) Selisih umur Kakek dan Cucu adalah 54 tahun.\n(3) Lima tahun yang akan datang, umur Ayah sama dengan 3 kali umur Cucu.\n(4) Rata-rata umur Kakek, Ayah, dan Cucu saat ini adalah 36 tahun.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 0,
    explanation:
      "Umur Kakek $= 64$, Ayah $= \\frac{1}{2}(64) + 8 = 40$, Cucu $= \\frac{1}{4}(40) = 10$.\n- (1) Benar: umur Ayah $= 40\\text{ tahun}$.\n- (2) Benar: selisih Kakek dan Cucu $= 64 - 10 = 54\\text{ tahun}$.\n- (3) Benar: 5 tahun lagi Ayah $= 45$ dan Cucu $= 15$, tepat $45 = 3 \\times 15$.\n- (4) Salah: rata-rata $= \\frac{64 + 40 + 10}{3} = \\frac{114}{3} = 38\\text{ tahun}$.\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi A).",
  },
  {
    prompt:
      "Umur Kakak sekarang adalah 30 tahun. Ketika Kakak berumur sama dengan umur Adik sekarang, saat itu umur Adik adalah 12 tahun. Berapakah umur Adik sekarang?",
    choices: ["18 tahun", "21 tahun", "22 tahun", "24 tahun", "27 tahun"],
    answer: 1,
    explanation:
      "Misalkan umur Adik sekarang $= A$, dan selisih umur mereka $d = 30 - A$. Saat mundur $d$ tahun lalu (ketika Kakak berumur $A$), umur Adik saat itu adalah $A - d = 12$.\n$$A - (30 - A) = 12 \\implies 2A - 30 = 12 \\implies 2A = 42 \\implies A = 21\\text{ tahun}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Tiga tahun yang lalu, perbandingan umur Maya dan Nita adalah 2 : 3. Tiga tahun yang akan datang, perbandingan umur mereka menjadi 3 : 4.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Umur Nita sekarang | 20 tahun |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 0,
    explanation:
      "Selisih rasio di kedua kondisi sudah sama ($3 - 2 = 1$ dan $4 - 3 = 1$). Kenaikan rasio dari $(2:3)$ ke $(3:4)$ adalah 1 bagian untuk selisih waktu 6 tahun.\nJadi 1 bagian $= 6\\text{ tahun}$. Umur Nita 3 tahun lalu $= 3 \\times 6 = 18\\text{ tahun}$, sehingga umur Nita sekarang $P = 18 + 3 = 21\\text{ tahun} > Q = 20$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Perbandingan umur Ayah, Ibu, dan Anak saat ini berturut-turut adalah 9 : 8 : 3. Diketahui jumlah umur Ayah dan Anak saat ini adalah 48 tahun.\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Umur Ibu 4 tahun yang lalu | Selisih umur Ayah dan Anak | Dua kali umur Anak sekarang |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q = R$",
      "$Q < R < P$",
      "$P = Q = R$",
      "$Q = R < P$",
      "$R < Q < P$",
    ],
    answer: 3,
    explanation:
      "Bagian Ayah + Anak $= 9 + 3 = 12$ bagian $= 48\\text{ tahun}$, sehingga 1 bagian $= 4\\text{ tahun}$.\nDiperoleh Ayah $= 36$, Ibu $= 32$, dan Anak $= 12$.\n- $P = 32 - 4 = 28$\n- $Q = 36 - 12 = 24$\n- $R = 2 \\times 12 = 24$\nMaka $Q = R < P$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Jumlah umur Fira, Gita, dan Hana saat ini adalah 60 tahun. Berapakah umur Hana sekarang?\n\n(1) Selisih umur Fira dan Gita adalah 4 tahun.\n(2) Rata-rata umur Fira dan Gita adalah 21 tahun.",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "Diketahui $F + G + H = 60$.\n- Pernyataan (1) SAJA tidak cukup karena hanya memberi $|F - G| = 4$ tanpa nilai $F + G$.\n- Pernyataan (2) SAJA cukup: $F + G = 2 \\times 21 = 42$, sehingga $H = 60 - 42 = 18\\text{ tahun}$.\nJadi, opsi B benar.",
  },
  {
    prompt:
      "Berapakah umur Rudi 5 tahun yang akan datang?\n\n(1) Perbandingan umur Rudi dan Doni saat ini adalah 2 : 3.\n(2) Jumlah umur Rudi, Doni, dan Eka saat ini adalah 65 tahun.",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Pernyataan (1) dan (2) melibatkan tiga variabel berbeda (Rudi, Doni, dan Eka), sedangkan kita hanya memperoleh dua hubungan. Tanpa informasi tentang umur Eka, umur Rudi tidak dapat ditentukan secara tunggal.\nJadi, opsi E benar.",
  },

  // =========================================================================
  // PAKET 6 — MASALAH UMUR: HOTS & SIMULASI TIU (Soal 51–60)
  // Kunci: 51:B(1), 52:C(2), 53:E(4), 54:B(1), 55:A(0), 56:C(2), 57:D(3), 58:E(4), 59:D(3), 60:A(0)
  // =========================================================================
  {
    prompt:
      "Rata-rata umur 6 pemain inti sebuah klub basket adalah 22 tahun. Jika pemain tertua digantikan oleh seorang pemain cadangan berumur 17 tahun, rata-rata umur keenam pemain di lapangan turun menjadi 20,5 tahun. Berapakah umur pemain tertua yang keluar tersebut?",
    choices: ["25 tahun", "26 tahun", "27 tahun", "28 tahun", "31 tahun"],
    answer: 1,
    explanation:
      "Total umur awal $= 6 \\times 22 = 132\\text{ tahun}$, sedangkan total umur baru $= 6 \\times 20{,}5 = 123\\text{ tahun}$.\nSelisih total umur $= 132 - 123 = 9\\text{ tahun}$, artinya pemain keluar $9\\text{ tahun}$ lebih tua daripada pemain masuk:\n$$\\text{Umur pemain keluar} = 17 + 9 = 26\\text{ tahun}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Jumlah umur Paman dan Keponakannya saat ini adalah 56 tahun. Umur Paman sekarang sama dengan 2 kali umur Keponakannya pada saat Paman seumur Keponakannya sekarang. Berapakah umur Paman saat ini?",
    choices: ["24 tahun", "28 tahun", "32 tahun", "36 tahun", "40 tahun"],
    answer: 2,
    explanation:
      "Misalkan umur Paman $= P$ dan Keponakan $= K$, dengan selisih $d = P - K$. Saat Paman berumur $K$ (dulu), Keponakan berumur $K - d = 2K - P$.\n$$P = 2(2K - P) \\implies 3P = 4K \\implies P : K = 4 : 3$$\nDengan $P + K = 56$, maka $P = \\frac{4}{7} \\times 56 = 32\\text{ tahun}$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Umur lima bersaudara membentuk barisan aritmetika dengan jumlah seluruh umur mereka adalah 90 tahun. Jika umur anak tertua tepat 2 kali umur anak termuda, berapakah umur anak kedua tertua?",
    choices: ["15 tahun", "16 tahun", "18 tahun", "19 tahun", "21 tahun"],
    answer: 4,
    explanation:
      "Pada barisan aritmetika 5 suku, suku tengah ($U_3$) sama dengan rata-ratanya: $U_3 = \\frac{90}{5} = 18$.\nKarena $U_1 + U_5 = 2U_3 = 36$ dan $U_5 = 2U_1$, maka $3U_1 = 36 \\implies U_1 = 12$ dan $U_5 = 24$.\nBeda barisan $b = \\frac{24 - 12}{4} = 3$, sehingga barisan umurnya $12, 15, 18, 21, 24$. Anak kedua tertua berumur 21 tahun. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Umur Ayah dan umur Bimo sama-sama merupakan bilangan dua angka (2 digit) di mana urutan angka pembentuk umur Ayah merupakan kebalikan dari angka pembentuk umur Bimo. Jika jumlah umur mereka berdua adalah 77 tahun dan selisih umur mereka adalah 27 tahun, berapakah umur Ayah sekarang?",
    choices: ["43 tahun", "52 tahun", "61 tahun", "63 tahun", "70 tahun"],
    answer: 1,
    explanation:
      "Dengan $A + B = 77$ dan $A - B = 27$:\n$$2A = 77 + 27 = 104 \\implies A = 52,\\quad B = 25$$\nTerlihat bahwa 52 dan 25 benar merupakan bilangan 2 digit dengan urutan angka saling berkebalikan. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Saat ini umur seorang Ibu adalah 44 tahun, sedangkan umur ketiga anaknya masing-masing adalah 12 tahun, 9 tahun, dan 5 tahun. Berapa tahun lagikah umur Ibu akan sama dengan jumlah umur ketiga anaknya?",
    choices: [
      "9 tahun lagi",
      "10 tahun lagi",
      "11 tahun lagi",
      "12 tahun lagi",
      "13 tahun lagi",
    ],
    answer: 0,
    explanation:
      "Misalkan dalam $t$ tahun lagi umur Ibu sama dengan jumlah umur ketiga anaknya:\n$$44 + t = (12 + t) + (9 + t) + (5 + t) \\implies 44 + t = 26 + 3t \\implies 2t = 18 \\implies t = 9\\text{ tahun}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Sebuah perusahaan memiliki 10 pegawai di Divisi A dengan rata-rata umur 28 tahun dan 15 pegawai di Divisi B dengan rata-rata umur 33 tahun. Perhatikan pernyataan berikut:\n(1) Jumlah total umur seluruh pegawai di kedua divisi tersebut adalah 775 tahun.\n(2) Rata-rata umur gabungan seluruh pegawai di kedua divisi adalah 31 tahun.\n(3) Lima tahun yang akan datang, rata-rata umur gabungan seluruh pegawai tersebut menjadi 36 tahun.\n(4) Jika satu pegawai Divisi A yang berumur 28 tahun dipindahkan ke Divisi B, rata-rata umur di Divisi B akan meningkat.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1) dan (2) saja yang benar",
      "(2) dan (3) saja yang benar",
      "(1), (2), dan (3) saja yang benar",
      "(1), (2), dan (4) saja yang benar",
      "Semua pernyataan benar",
    ],
    answer: 2,
    explanation:
      "- (1) Benar: total umur $= (10 \\times 28) + (15 \\times 33) = 280 + 495 = 775\\text{ tahun}$.\n- (2) Benar: rata-rata gabungan $= \\frac{775}{25} = 31\\text{ tahun}$.\n- (3) Benar: 5 tahun lagi semua pegawai bertambah 5 tahun, sehingga rata-rata gabungan menjadi $31 + 5 = 36\\text{ tahun}$.\n- (4) Salah: pegawai berumur 28 lebih muda dari rata-rata Divisi B (33), sehingga rata-rata Divisi B justru menurun.\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi C).",
  },
  {
    prompt:
      "Umur Kevin sekarang adalah 3 tahun lebih tua daripada 2 kali umur Adit. Enam tahun yang akan datang, umur Kevin menjadi 27 tahun.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Umur Kevin 3 tahun yang akan datang | Umur Adit 3 tahun yang akan datang |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > 2Q$",
      "$Q < P < 2Q$",
      "$P = Q$",
      "$P = 2Q$",
      "$P < Q$",
    ],
    answer: 3,
    explanation:
      "Dari $K + 6 = 27$ didapat $K = 21\\text{ tahun}$.\nKarena $K = 2A + 3$, maka $21 = 2A + 3 \\implies A = 9\\text{ tahun}$.\nTiga tahun yang akan datang: $P = 21 + 3 = 24$ dan $Q = 9 + 3 = 12$, sehingga $P = 2Q$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Diketahui umur Nenek saat ini 60 tahun dan umur cucunya 12 tahun. Perhatikan ketiga kuantitas berikut (dalam satuan tahun):\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Banyak tahun lagi hingga umur Nenek tepat 4 kali umur cucu | Banyak tahun yang lalu saat umur Nenek tepat 7 kali umur cucu | Banyak tahun lagi hingga umur Nenek tepat 3 kali umur cucu |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < P < R$",
      "$R < P = Q$",
      "$P = Q = R$",
      "$P = Q < R$",
    ],
    answer: 4,
    explanation:
      "Hitung nilai masing-masing kuantitas:\n- $60 + P = 4(12 + P) \\implies 3P = 12 \\implies P = 4$\n- $60 - Q = 7(12 - Q) \\implies 6Q = 24 \\implies Q = 4$\n- $60 + R = 3(12 + R) \\implies 2R = 24 \\implies R = 12$\nDiperoleh $P = Q < R$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Empat orang kakak-beradik memiliki selisih umur antarsaudara yang berurutan tetap sebesar 3 tahun (membentuk barisan aritmetika). Berapakah umur anak tertua saat ini?\n\n(1) Rata-rata umur keempat bersaudara tersebut adalah 16,5 tahun.\n(2) Jumlah umur anak termuda dan anak tertua adalah 33 tahun.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "Misalkan umur mereka $a, a + 3, a + 6, a + 9$.\n- Dari (1) saja: $\\frac{4a + 18}{4} = 16{,}5 \\implies 4a + 18 = 66 \\implies a = 12$, tertua $= 21$ (cukup).\n- Dari (2) saja: $a + (a + 9) = 33 \\implies 2a = 24 \\implies a = 12$, tertua $= 21$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Jumlah umur Pak Budi dan Pak Candra saat ini adalah 60 tahun (keduanya bilangan bulat positif). Berapakah umur Pak Budi saat ini?\n\n(1) Lima tahun yang lalu, umur Pak Budi sama dengan 4 kali umur Pak Candra.\n(2) Saat ini, umur Pak Budi lebih dari 2 kali umur Pak Candra.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "Diketahui $B + C = 60$, sehingga $C = 60 - B$.\n- Pernyataan (1) SAJA cukup: $B - 5 = 4(C - 5) = 4(55 - B) \\implies 5B = 225 \\implies B = 45\\text{ tahun}$ (tunggal).\n- Pernyataan (2) SAJA tidak cukup: $B > 2(60 - B) \\implies 3B > 120 \\implies B > 40$, sehingga banyak bilangan bulat memenuhi ($B = 41, 42, \\dots, 59$).\nJadi, opsi A benar.",
  },
];

export const PEMODELAN_MATEMATIKA_DRILL_QUESTIONS: Question[] = pemodelanSeeds.map((seed, index) => ({
  id: `tiu-pemodelan-matematika-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Pemodelan Matematika",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
