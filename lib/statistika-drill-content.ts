import type { Question } from "./types";

type StatistikaDrillSeed = {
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

const statistikaSeeds: StatistikaDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — STATISTIKA: FONDASI & KONSEP INTI (Soal 01–10)
  // Kunci: 01:B(1), 02:D(3), 03:A(0), 04:C(2), 05:E(4), 06:C(2), 07:B(1), 08:E(4), 09:A(0), 10:D(3)
  // =========================================================================
  {
    prompt:
      "Rata-rata nilai ulangan matematika dari 8 siswa adalah 76. Setelah seorang siswa mengikuti ulangan susulan dan nilainya digabungkan, rata-rata nilai menjadi 78. Berapakah nilai siswa yang mengikuti ulangan susulan tersebut?",
    choices: ["92", "94", "95", "96", "98"],
    answer: 1,
    explanation:
      "Total nilai awal 8 siswa $= 8 \\times 76 = 608$.\nSetelah 1 siswa susulan bergabung (total 9 siswa), total nilai menjadi $= 9 \\times 78 = 702$.\n$$\\text{Nilai siswa susulan} = 702 - 608 = 94$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Diketahui data nilai kuis dari 10 siswa sebagai berikut: 72, 85, 68, 90, 76, 80, 74, 88, 78, 82. Berapakah median dari data tersebut?",
    choices: ["76", "77", "78", "79", "80"],
    answer: 3,
    explanation:
      "Urutkan data dari terkecil ke terbesar:\n$$68,\\; 72,\\; 74,\\; 76,\\; 78,\\; 80,\\; 82,\\; 85,\\; 88,\\; 90$$\nKarena banyak data $n = 10$ (genap), median adalah rata-rata data ke-5 dan ke-6:\n$$\\text{Median} = \\frac{78 + 80}{2} = 79$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Kelas A terdiri atas 20 siswa dengan rata-rata nilai 75, sedangkan Kelas B terdiri atas 30 siswa dengan rata-rata nilai 85. Berapakah rata-rata nilai gabungan seluruh siswa dari kedua kelas tersebut?",
    choices: ["81", "80", "80,5", "82", "82,5"],
    answer: 0,
    explanation:
      "Gunakan rumus rata-rata gabungan:\n$$\\bar{x}_{\\text{gab}} = \\frac{(20 \\times 75) + (30 \\times 85)}{20 + 30} = \\frac{1500 + 2550}{50} = \\frac{4050}{50} = 81$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Perhatikan tabel distribusi nilai hasil pelatihan berikut:\n\n| Nilai | Frekuensi |\n| :---: | :---: |\n| 60 | 4 |\n| 70 | 6 |\n| 80 | 7 |\n| 90 | 3 |\n\nBerapakah rata-rata (mean) nilai dari tabel tersebut?",
    choices: ["73,0", "74,0", "74,5", "75,0", "75,5"],
    answer: 2,
    explanation:
      "Hitung jumlah hasil kali nilai dan frekuensi serta total frekuensinya:\n$$\\sum (x_i \\cdot f_i) = (60 \\times 4) + (70 \\times 6) + (80 \\times 7) + (90 \\times 3) = 240 + 420 + 560 + 270 = 1490$$\n$$\\sum f_i = 4 + 6 + 7 + 3 = 20 \\implies \\bar{x} = \\frac{1490}{20} = 74{,}5$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Suatu kumpulan data memiliki rata-rata 42 dan jangkauan 16. Jika setiap nilai dalam data tersebut dikalikan 2 lalu dikurangi 6, berapakah rata-rata dan jangkauan data yang baru secara berturut-turut?",
    choices: [
      "78 dan 26",
      "84 dan 26",
      "84 dan 32",
      "72 dan 32",
      "78 dan 32",
    ],
    answer: 4,
    explanation:
      "Rata-rata (ukuran pemusatan) dipengaruhi oleh operasi perkalian maupun pengurangan:\n$$\\bar{x}_{\\text{baru}} = (42 \\times 2) - 6 = 84 - 6 = 78$$\nSementara jangkauan (ukuran penyebaran) hanya dipengaruhi oleh perkalian/pembagian, tidak berubah oleh penjumlahan/pengurangan konstanta:\n$$J_{\\text{baru}} = 16 \\times 2 = 32$$\nJadi, rata-rata dan jangkauan yang baru adalah 78 dan 32 (opsi E).",
  },
  {
    prompt:
      "Lima bilangan asli telah diurutkan dari terkecil ke terbesar sebagai berikut: $a, 12, 15, 18, b$. Jika rata-rata kelima bilangan tersebut adalah 15 dan jangkauannya adalah 12, berapakah nilai $b$?",
    choices: ["19", "20", "21", "22", "24"],
    answer: 2,
    explanation:
      "Dari rata-rata $= 15$: $a + 12 + 15 + 18 + b = 5 \\times 15 = 75 \\implies a + b = 30$.\nDari jangkauan $= 12$: $b - a = 12$.\nJumlahkan kedua persamaan:\n$$2b = 30 + 12 = 42 \\implies b = 21$$\nDiperoleh $a = 9$ (memenuhi urutan $9 \\le 12 \\le 15 \\le 18 \\le 21$). Jadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui sekumpulan data pengamatan: 6, 7, 7, 8, 9, 11.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Median dari data tersebut | Rata-rata dari data tersebut |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 1,
    explanation:
      "Data sudah terurut ($n = 6$): 6, 7, 7, 8, 9, 11.\n- Median $P = \\frac{7 + 8}{2} = 7{,}5$.\n- Rata-rata $Q = \\frac{6 + 7 + 7 + 8 + 9 + 11}{6} = \\frac{48}{6} = 8$.\nKarena $P = 7{,}5 < Q = 8$, maka opsi B benar.",
  },
  {
    prompt:
      "Data jumlah paket terkirim oleh seorang kurir selama 7 hari berturut-turut adalah: 14, 18, 12, 18, 20, 16, 21.\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Rata-rata data tersebut | Median data tersebut | Modus data tersebut |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P = Q = R$",
      "$Q < P < R$",
      "$P < Q < R$",
      "$R < Q < P$",
      "$P < Q = R$",
    ],
    answer: 4,
    explanation:
      "Urutkan data: 12, 14, 16, 18, 18, 20, 21.\n- Rata-rata $P = \\frac{12 + 14 + 16 + 18 + 18 + 20 + 21}{7} = \\frac{119}{7} = 17$.\n- Median $Q$ (data ke-4) $= 18$.\n- Modus $R$ (nilai paling sering muncul) $= 18$.\nDiperoleh $P = 17 < Q = R = 18$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Rata-rata berat badan 5 orang atlet adalah 60 kg. Jika satu orang keluar dari kelompok tersebut, berapakah rata-rata berat badan 4 orang yang tersisa?\n\n(1) Berat badan atlet yang keluar adalah 68 kg.\n(2) Atlet yang keluar adalah yang paling berat di antara kelima atlet.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "Total berat awal 5 atlet $= 5 \\times 60 = 300\\text{ kg}$.\n- Pernyataan (1) SAJA cukup: rata-rata 4 atlet tersisa $= \\frac{300 - 68}{4} = \\frac{232}{4} = 58\\text{ kg}$.\n- Pernyataan (2) SAJA tidak cukup karena tidak memberi nilai berat badan atlet yang keluar.\nJadi, opsi A benar.",
  },
  {
    prompt:
      "Diketahui 5 buah bilangan bulat berurutan. Berapakah nilai median dari kelima bilangan tersebut?\n\n(1) Rata-rata kelima bilangan tersebut adalah 24.\n(2) Jumlah bilangan terkecil dan bilangan terbesar adalah 48.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "Misalkan 5 bilangan bulat berurutan tersebut adalah $(n - 2), (n - 1), n, (n + 1), (n + 2)$, dengan median $= n$.\n- Dari (1) saja: rata-rata bilangan berurutan sama dengan mediannya, sehingga $n = 24$ (cukup).\n- Dari (2) saja: $(n - 2) + (n + 2) = 48 \\implies 2n = 48 \\implies n = 24$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },

  // =========================================================================
  // PAKET 2 — STATISTIKA: VARIASI, DIAGRAM & HOTS TIU (Soal 11–20)
  // Kunci: 11:C(2), 12:A(0), 13:D(3), 14:B(1), 15:E(4), 16:A(0), 17:C(2), 18:D(3), 19:B(1), 20:E(4)
  // =========================================================================
  {
    prompt:
      "Pada suatu tes kompetensi yang diikuti oleh 40 pegawai, rata-rata nilai pegawai pria adalah 76 dan rata-rata nilai pegawai wanita adalah 84. Jika rata-rata nilai seluruh pegawai adalah 79, berapakah banyak pegawai wanita?",
    choices: ["12 orang", "14 orang", "15 orang", "18 orang", "25 orang"],
    answer: 2,
    explanation:
      "Misalkan banyak wanita $= W$ dan pria $= P$, dengan $P + W = 40$.\n$$76P + 84W = 79(P + W) \\implies 5W = 3P \\implies W : P = 3 : 5$$\nTotal perbandingan $= 3 + 5 = 8$ bagian.\n$$W = \\frac{3}{8} \\times 40 = 15\\text{ orang}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Rata-rata nilai ujian dari 25 peserta adalah 72. Setelah diperiksa ulang, ternyata terdapat dua data yang salah catat: nilai yang seharusnya 86 dan 74 masing-masing tercatat sebagai 66 dan 54. Berapakah rata-rata nilai yang sebenarnya?",
    choices: ["73,6", "73,2", "74,0", "74,4", "75,2"],
    answer: 0,
    explanation:
      "Selisih kekurangan pencatatan $= (86 + 74) - (66 + 54) = 160 - 120 = 40$.\nPenambahan rata-rata $= \\frac{40}{25} = 1{,}6$.\n$$\\bar{x}_{\\text{sebenarnya}} = 72 + 1{,}6 = 73{,}6$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Diketahui 9 data nilai yang sudah diurutkan sebagai berikut: 60, 64, 68, 72, 75, 78, 82, 86, 90. Berapakah jangkauan interkuartil ($Q_3 - Q_1$) dari data tersebut?",
    choices: ["14", "16", "17", "18", "20"],
    answer: 3,
    explanation:
      "Dari 9 data terurut, median ($Q_2$) adalah data ke-5 $= 75$.\n- Paruh bawah: $60, 64, 68, 72 \\implies Q_1 = \\frac{64 + 68}{2} = 66$.\n- Paruh atas: $78, 82, 86, 90 \\implies Q_3 = \\frac{82 + 86}{2} = 84$.\n$$\\text{Jangkauan interkuartil} = Q_3 - Q_1 = 84 - 66 = 18$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Rata-rata empat buah bilangan asli yang berbeda adalah 20. Jika bilangan terkecil di antara keempat bilangan tersebut adalah 12, berapakah nilai terbesar yang mungkin bagi bilangan yang paling besar?",
    choices: ["40", "41", "42", "43", "44"],
    answer: 1,
    explanation:
      "Jumlah keempat bilangan $= 4 \\times 20 = 80$.\nAgar satu bilangan bernilai sebesar mungkin, tiga bilangan lainnya harus dibuat sekecil mungkin dengan syarat ketiganya merupakan bilangan asli yang berbeda dan $\\ge 12$, yaitu 12, 13, dan 14.\n$$\\text{Bilangan terbesar maksimal} = 80 - (12 + 13 + 14) = 80 - 39 = 41$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Survei jenis bacaan favorit terhadap 360 siswa disajikan dalam diagram lingkaran dengan rincian: Komik sebesar $108^\\circ$, Novel sebesar $126^\\circ$, Ensiklopedia sebesar $54^\\circ$, dan sisanya adalah Majalah Sains. Berapakah selisih banyak peminat Novel dan Majalah Sains?",
    choices: ["36 siswa", "42 siswa", "48 siswa", "50 siswa", "54 siswa"],
    answer: 4,
    explanation:
      "Sudut pusat Majalah Sains $= 360^\\circ - (108^\\circ + 126^\\circ + 54^\\circ) = 360^\\circ - 288^\\circ = 72^\\circ$.\nKarena total responden adalah 360 siswa, setiap $1^\\circ$ mewakili $\\frac{360}{360} = 1\\text{ siswa}$.\n$$\\text{Selisih peminat} = 126 - 72 = 54\\text{ siswa}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Empat bilangan bulat positif diurutkan $a \\le b \\le c \\le d$. Diketahui rata-rata keempat bilangan adalah 10, mediannya 9, dan modusnya tunggal bernilai 8. Perhatikan pernyataan berikut:\n(1) Nilai $a = b = 8$.\n(2) Nilai $c = 10$.\n(3) Nilai $d = 14$.\n(4) Jangkauan keempat data tersebut adalah 8.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 0,
    explanation:
      "Karena modus tunggal adalah 8 dan median $\\frac{b + c}{2} = 9 \\implies b + c = 18$, angka 8 harus muncul dua kali sebagai $a = b = 8$ (sebab jika $c = 8$, maka $b = 10 > c$, mustahil).\nAkibatnya $c = 18 - 8 = 10$. Dari jumlah $4 \\times 10 = 40$, diperoleh $d = 40 - (8 + 8 + 10) = 14$.\n- (1), (2), dan (3) benar.\n- (4) Salah: jangkauan $= 14 - 8 = 6$ (bukan 8).\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi A).",
  },
  {
    prompt:
      "Rata-rata nilai 6 siswa adalah 80. Kemudian masuk 2 siswa baru dengan nilai masing-masing 88 dan 96.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Rata-rata nilai ke-8 siswa setelah penggabungan | 83 |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 2,
    explanation:
      "Total nilai baru $= (6 \\times 80) + 88 + 96 = 480 + 184 = 664$.\n$$P = \\frac{664}{8} = 83$$\nKarena $P = 83 = Q$, maka opsi C benar.",
  },
  {
    prompt:
      "Diketahui tiga kelompok data sebagai berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Jumlah 4 bilangan dengan rata-rata 15 | Jumlah 5 bilangan dengan rata-rata 12 | Jumlah 3 bilangan dengan rata-rata 22 |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$R < P = Q$",
      "$P = Q = R$",
      "$P = Q < R$",
      "$Q < P < R$",
    ],
    answer: 3,
    explanation:
      "Hitung jumlah masing-masing kelompok:\n- $P = 4 \\times 15 = 60$\n- $Q = 5 \\times 12 = 60$\n- $R = 3 \\times 22 = 66$\nDiperoleh $P = Q < R$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Terdapat 7 buah bilangan bulat. Berapakah jumlah seluruh ketujuh bilangan tersebut?\n\n(1) Median dari ketujuh bilangan tersebut adalah 15.\n(2) Rata-rata dari ketujuh bilangan tersebut adalah 18.",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "- Pernyataan (1) SAJA tidak cukup karena median hanya menunjukkan nilai tengah tanpa membatasi jumlah total.\n- Pernyataan (2) SAJA cukup: jumlah seluruh data $= 7 \\times 18 = 126$.\nJadi, opsi B benar.",
  },
  {
    prompt:
      "Sebuah kelas terdiri atas siswa putra dan siswa putri. Berapakah rata-rata nilai ulangan seluruh siswa di kelas tersebut?\n\n(1) Rata-rata nilai siswa putra adalah 74 dan rata-rata nilai siswa putri adalah 82.\n(2) Banyak siswa putri lebih banyak daripada banyak siswa putra.",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Untuk menghitung rata-rata gabungan dibutuhkan rata-rata masing-masing kelompok dan perbandingan jumlah (rasio) keduanya.\nSekalipun (1) dan (2) digabungkan, kita hanya tahu bahwa jumlah putri lebih banyak daripada putra tanpa mengetahui rasio atau jumlah pastinya, sehingga rata-rata gabungan dapat bernilai di antara 78 hingga mendekati 82.\nJadi, opsi E benar.",
  },
];

export const STATISTIKA_DRILL_QUESTIONS: Question[] = statistikaSeeds.map((seed, index) => ({
  id: `tiu-statistika-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Statistika",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
