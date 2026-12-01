import type { Question } from "./types";

type GeometriDrillSeed = {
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

const geometriSeeds: GeometriDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — GEOMETRI: BANGUN DATAR, SUDUT & PYTHAGORAS (Soal 01–10)
  // Kunci: 01:C(2), 02:A(0), 03:D(3), 04:B(1), 05:E(4), 06:B(1), 07:A(0), 08:E(4), 09:D(3), 10:C(2)
  // =========================================================================
  {
    prompt:
      "Perbandingan panjang dan lebar sebuah taman berbentuk persegi panjang adalah 5 : 3. Jika keliling taman tersebut adalah 64 meter, berapakah luasnya?",
    choices: ["180 m²", "210 m²", "240 m²", "260 m²", "280 m²"],
    answer: 2,
    explanation:
      "Misalkan panjang $= 5k$ dan lebar $= 3k$.\n$$K = 2(5k + 3k) = 16k = 64 \\implies k = 4$$\nDiperoleh $p = 20\\text{ m}$ dan $l = 12\\text{ m}$, sehingga luasnya:\n$$L = 20 \\times 12 = 240\\text{ m}^2$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Sebuah tangga sepanjang 13 meter disandarkan pada dinding rumah yang tegak lurus terhadap tanah. Jika jarak ujung bawah tangga ke dinding adalah 5 meter, berapakah tinggi ujung atas tangga dari permukaan tanah?",
    choices: ["12 meter", "11 meter", "10 meter", "9 meter", "8 meter"],
    answer: 0,
    explanation:
      "Menggunakan teorema Pythagoras (atau tripel 5, 12, 13):\n$$t = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ meter}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Besar ketiga sudut dalam sebuah segitiga memiliki perbandingan $2 : 3 : 4$. Berapakah besar sudut terbesar pada segitiga tersebut?",
    choices: ["60°", "70°", "75°", "80°", "90°"],
    answer: 3,
    explanation:
      "Jumlah sudut dalam segitiga adalah $180^\\circ$. Total perbandingan $= 2 + 3 + 4 = 9$ bagian.\n$$\\text{Sudut terbesar} = \\frac{4}{9} \\times 180^\\circ = 80^\\circ$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Diketahui sebuah trapesium sama kaki memiliki panjang sisi sejajar masing-masing 10 cm dan 22 cm. Jika panjang kedua sisi miringnya adalah 10 cm, berapakah luas trapesium tersebut?",
    choices: ["112 cm²", "128 cm²", "144 cm²", "160 cm²", "176 cm²"],
    answer: 1,
    explanation:
      "Panjang alas segitiga siku-siku di kiri dan kanan trapesium $= \\frac{22 - 10}{2} = 6\\text{ cm}$.\nTinggi trapesium dengan Pythagoras:\n$$t = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$$\n$$L = \\frac{10 + 22}{2} \\times 8 = 16 \\times 8 = 128\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Sebuah taman kota berbentuk lingkaran berjari-jari 14 meter (gunakan $\\pi = \\frac{22}{7}$). Seperempat bagian taman ditanami bunga mawar dan sisanya ditanami rumput hijau. Berapakah luas area yang ditanami rumput hijau?",
    choices: ["154 m²", "308 m²", "385 m²", "440 m²", "462 m²"],
    answer: 4,
    explanation:
      "Luas total taman $= \\frac{22}{7} \\times 14 \\times 14 = 616\\text{ m}^2$.\nBagian rumput hijau $= 1 - \\frac{1}{4} = \\frac{3}{4}$ dari luas taman:\n$$L_{\\text{rumput}} = \\frac{3}{4} \\times 616 = 462\\text{ m}^2$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah belah ketupat memiliki keliling 40 cm. Jika panjang salah satu diagonalnya adalah 12 cm, berapakah luas belah ketupat tersebut?",
    choices: ["84 cm²", "96 cm²", "108 cm²", "120 cm²", "192 cm²"],
    answer: 1,
    explanation:
      "Panjang sisi belah ketupat $= \\frac{40}{4} = 10\\text{ cm}$.\nSetengah diagonal pertama $= \\frac{12}{2} = 6\\text{ cm}$. Dengan Pythagoras, setengah diagonal kedua $= \\sqrt{10^2 - 6^2} = 8\\text{ cm}$, sehingga $d_2 = 16\\text{ cm}$.\n$$L = \\frac{d_1 \\times d_2}{2} = \\frac{12 \\times 16}{2} = 96\\text{ cm}^2$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Sebuah persegi memiliki keliling yang sama dengan keliling persegi panjang berukuran $12\\text{ cm} \\times 4\\text{ cm}$.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Luas persegi tersebut | Luas persegi panjang tersebut |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 0,
    explanation:
      "Keliling persegi panjang $= 2(12 + 4) = 32\\text{ cm}$, dengan luas $Q = 12 \\times 4 = 48\\text{ cm}^2$.\nKarena keliling persegi juga 32 cm, panjang sisinya $s = \\frac{32}{4} = 8\\text{ cm}$, sehingga luasnya $P = 8^2 = 64\\text{ cm}^2$.\nJadi, $P > Q$ (opsi A).",
  },
  {
    prompt:
      "Diketahui tiga bangun datar berikut dengan luasnya dalam satuan $\\text{cm}^2$:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Luas segitiga beralas 12 cm dan tinggi 9 cm | Luas persegi bersisi 8 cm | Luas jajargenjang beralas 10 cm dan tinggi 6 cm |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < P < R$",
      "$R < P < Q$",
      "$Q < R < P$",
      "$P < R < Q$",
    ],
    answer: 4,
    explanation:
      "Hitung luas masing-masing bangun datar:\n- $P = \\frac{1}{2} \\times 12 \\times 9 = 54\\text{ cm}^2$\n- $Q = 8 \\times 8 = 64\\text{ cm}^2$\n- $R = 10 \\times 6 = 60\\text{ cm}^2$\nUrutan dari terkecil adalah $54 < 60 < 64$, yaitu $P < R < Q$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Panjang sisi miring (hipotenusa) sebuah segitiga siku-siku adalah 10 cm. Berapakah luas segitiga tersebut?\n\n(1) Panjang salah satu sisi penyikunya adalah 6 cm.\n(2) Keliling segitiga tersebut adalah 24 cm.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "Misalkan kedua sisi penyiku adalah $a$ dan $b$, dengan $a^2 + b^2 = 10^2 = 100$.\n- Dari (1) saja: $a = 6 \\implies b = \\sqrt{100 - 36} = 8$, sehingga $L = \\frac{6 \\times 8}{2} = 24\\text{ cm}^2$ (cukup).\n- Dari (2) saja: $a + b = 24 - 10 = 14$. Kuadratkan: $(a + b)^2 = a^2 + b^2 + 2ab \\implies 196 = 100 + 2ab \\implies 2ab = 96 \\implies L = \\frac{ab}{2} = 24\\text{ cm}^2$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Berapakah luas sebuah persegi panjang?\n\n(1) Keliling persegi panjang tersebut adalah 36 cm.\n(2) Perbandingan panjang dan lebarnya adalah 5 : 4.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "- Pernyataan (1) saja memberi $p + l = 18$ (banyak kemungkinan pasangan nilai $p \\times l$).\n- Pernyataan (2) saja memberi rasio $p : l = 5 : 4$ tanpa ukuran pasti.\n- Bersama-sama: $5k + 4k = 18 \\implies k = 2$, sehingga $p = 10\\text{ cm}, l = 8\\text{ cm}$, dan $L = 80\\text{ cm}^2$.\nJadi, opsi C benar.",
  },

  // =========================================================================
  // PAKET 2 — GEOMETRI: BANGUN RUANG, PERUBAHAN UKURAN & HOTS TIU (Soal 11–20)
  // Kunci: 11:B(1), 12:D(3), 13:A(0), 14:E(4), 15:C(2), 16:E(4), 17:C(2), 18:B(1), 19:A(0), 20:D(3)
  // =========================================================================
  {
    prompt:
      "Jika panjang sebuah persegi panjang bertambah 20% sedangkan lebarnya berkurang 10%, bagaimana perubahan luas persegi panjang tersebut?",
    choices: [
      "Bertambah 10%",
      "Bertambah 8%",
      "Bertambah 5%",
      "Berkurang 8%",
      "Tetap (tidak berubah)",
    ],
    answer: 1,
    explanation:
      "Faktor pengali panjang baru $= 1 + 0{,}20 = 1{,}2$ dan lebar baru $= 1 - 0{,}10 = 0{,}9$.\n$$L_{\\text{baru}} = (1{,}2p) \\times (0{,}9l) = 1{,}08\\,pl$$\nArtinya luas bertambah $0{,}08 = 8\\%$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Diketahui luas permukaan sebuah kubus adalah $294\\text{ cm}^2$. Berapakah volume kubus tersebut?",
    choices: ["216 cm³", "256 cm³", "294 cm³", "343 cm³", "512 cm³"],
    answer: 3,
    explanation:
      "Luas permukaan kubus $= 6s^2$:\n$$6s^2 = 294 \\implies s^2 = 49 \\implies s = 7\\text{ cm}$$\n$$V = s^3 = 7^3 = 343\\text{ cm}^3$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Sebuah bak penampungan air berbentuk balok dengan ukuran panjang 120 cm, lebar 50 cm, dan tinggi 80 cm akan diisi air sebanyak 300 liter. Berapakah ketinggian air di dalam bak tersebut?",
    choices: ["50 cm", "45 cm", "55 cm", "60 cm", "65 cm"],
    answer: 0,
    explanation:
      "Volume air $= 300\\text{ liter} = 300.000\\text{ cm}^3$.\nLuas alas balok $= 120 \\times 50 = 6.000\\text{ cm}^2$.\n$$t_{\\text{air}} = \\frac{300.000}{6.000} = 50\\text{ cm}$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Sebuah tabung memiliki volume $120\\text{ cm}^3$. Jika jari-jari tabung diperbesar menjadi 2 kali semula dan tingginya diperkecil menjadi $\\frac{1}{2}$ kali semula, berapakah volume tabung yang baru?",
    choices: ["60 cm³", "120 cm³", "180 cm³", "200 cm³", "240 cm³"],
    answer: 4,
    explanation:
      "Volume tabung $V = \\pi r^2 t$. Dengan $r' = 2r$ dan $t' = \\frac{1}{2}t$:\n$$V' = \\pi (2r)^2 \\left(\\frac{1}{2}t\\right) = \\pi \\cdot 4r^2 \\cdot \\frac{1}{2}t = 2(\\pi r^2 t) = 2 \\times 120 = 240\\text{ cm}^3$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah kolam ikan berbentuk persegi panjang berukuran $16\\text{ m} \\times 10\\text{ m}$. Di sekeliling tepi luar kolam dibuat jalan setapak selebar 2 meter. Berapakah luas jalan setapak tersebut?",
    choices: ["104 m²", "112 m²", "120 m²", "128 m²", "136 m²"],
    answer: 2,
    explanation:
      "Karena jalan selebar 2 meter mengelilingi keempat sisi, ukuran luar keseluruhan menjadi $(16 + 2 + 2)\\text{ m} \\times (10 + 2 + 2)\\text{ m} = 20\\text{ m} \\times 14\\text{ m}$.\n$$L_{\\text{jalan}} = L_{\\text{luar}} - L_{\\text{kolam}} = (20 \\times 14) - (16 \\times 10) = 280 - 160 = 120\\text{ m}^2$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Diketahui sebuah kubus memiliki panjang rusuk 6 cm. Perhatikan pernyataan berikut:\n(1) Panjang diagonal sisi kubus adalah $6\\sqrt{2}\\text{ cm}$.\n(2) Panjang diagonal ruang kubus adalah $6\\sqrt{3}\\text{ cm}$.\n(3) Jumlah panjang seluruh rusuk kubus adalah 72 cm.\n(4) Nilai numerik volume kubus sama dengan nilai numerik luas permukaannya.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 4,
    explanation:
      "Untuk kubus dengan $s = 6\\text{ cm}$:\n- (1) Benar: diagonal sisi $= s\\sqrt{2} = 6\\sqrt{2}\\text{ cm}$.\n- (2) Benar: diagonal ruang $= s\\sqrt{3} = 6\\sqrt{3}\\text{ cm}$.\n- (3) Benar: kubus memiliki 12 rusuk, sehingga $12 \\times 6 = 72\\text{ cm}$.\n- (4) Benar: volume $= 6^3 = 216$ dan luas permukaan $= 6 \\times 6^2 = 216$.\nSemua pernyataan benar (opsi E).",
  },
  {
    prompt:
      "Sebuah kerucut dan sebuah tabung memiliki panjang jari-jari dan tinggi yang sama. Diketahui volume kerucut tersebut adalah $45\\text{ cm}^3$.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Volume tabung tersebut | $135\\text{ cm}^3$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 2,
    explanation:
      "Volume kerucut adalah $\\frac{1}{3}$ dari volume tabung berjari-jari dan tinggi sama ($V_{\\text{tabung}} = 3 \\times V_{\\text{kerucut}}$).\n$$P = 3 \\times 45 = 135\\text{ cm}^3 = Q$$\nJadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui tiga bangun ruang berikut dengan volumenya dalam satuan $\\text{cm}^3$:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Volume kubus dengan panjang rusuk 5 cm | Volume balok berukuran $6\\text{ cm} \\times 5\\text{ cm} \\times 4\\text{ cm}$ | Volume limas beralas persegi sisi 6 cm dan tinggi 10 cm |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q = R$",
      "$Q = R < P$",
      "$Q < R < P$",
      "$P = Q = R$",
      "$R < P < Q$",
    ],
    answer: 1,
    explanation:
      "Hitung volume masing-masing bangun ruang:\n- $P = 5^3 = 125\\text{ cm}^3$\n- $Q = 6 \\times 5 \\times 4 = 120\\text{ cm}^3$\n- $R = \\frac{1}{3} \\times 6^2 \\times 10 = 120\\text{ cm}^3$\nDiperoleh $Q = R < P$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Sebuah balok memiliki panjang 10 cm dan lebar 6 cm. Berapakah volume balok tersebut?\n\n(1) Luas permukaan balok tersebut adalah $280\\text{ cm}^2$.\n(2) Tinggi balok lebih pendek daripada panjangnya.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: dari $2(pl + pt + lt) = 280$ diperoleh $60 + 10t + 6t = 140 \\implies 16t = 80 \\implies t = 5\\text{ cm}$, sehingga $V = 10 \\times 6 \\times 5 = 300\\text{ cm}^3$.\n- Pernyataan (2) SAJA tidak cukup karena $t < 10$ memiliki tak hingga kemungkinan nilai.\nJadi, opsi A benar.",
  },
  {
    prompt:
      "Sebuah lingkaran berpusat di titik $O$. Berapakah luas lingkaran tersebut (gunakan $\\pi = \\frac{22}{7}$)?\n\n(1) Keliling lingkaran tersebut adalah 88 cm.\n(2) Panjang diameter lingkaran tersebut adalah 28 cm.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "- Dari (1) saja: $2 \\cdot \\frac{22}{7} \\cdot r = 88 \\implies r = 14\\text{ cm}$, sehingga luas $= \\frac{22}{7} \\times 14^2 = 616\\text{ cm}^2$ (cukup).\n- Dari (2) saja: $d = 28 \\implies r = 14\\text{ cm}$, sehingga luas $= 616\\text{ cm}^2$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },
];

export const GEOMETRI_DRILL_QUESTIONS: Question[] = geometriSeeds.map((seed, index) => ({
  id: `tiu-geometri-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Geometri",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
