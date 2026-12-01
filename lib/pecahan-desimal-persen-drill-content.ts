import type { Question } from "./types";

type PecahanDesimalPersenDrillSeed = {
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

const pecahanDesimalPersenSeeds: PecahanDesimalPersenDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — FONDASI KONVERSI BENCHMARK & OPERASI DASAR (Soal 01–10)
  // Kunci: 01:B(1), 02:C(2), 03:E(4), 04:A(0), 05:D(3), 06:A(0), 07:C(2), 08:E(4), 09:D(3), 10:B(1)
  // =========================================================================
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\frac{1}{4} + 0{,}625 - \\frac{3}{8}$$",
    choices: [
      "$\\frac{1}{8}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
      "$\\frac{3}{4}$",
      "$\\frac{7}{8}$",
    ],
    answer: 1,
    explanation:
      "Ubah seluruh bentuk ke pecahan berpenyebut 8 menggunakan nilai benchmark ($\\frac{1}{4} = \\frac{2}{8}$ dan $0{,}625 = \\frac{5}{8}$):\n$$\\frac{2}{8} + \\frac{5}{8} - \\frac{3}{8} = \\frac{4}{8} = \\frac{1}{2}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$175\\% + 1\\frac{1}{2} - 0{,}75$$",
    choices: ["1,5", "2,25", "2,5", "3,25", "3,5"],
    answer: 2,
    explanation:
      "Kelompokkan bentuk desimal yang mudah dikurangkan terlebih dahulu ($175\\% = 1{,}75$):\n$$(1{,}75 - 0{,}75) + 1{,}5 = 1 + 1{,}5 = 2{,}5$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$0{,}375 + \\frac{5}{8} - 25\\%$$",
    choices: [
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
      "$\\frac{3}{4}$",
    ],
    answer: 4,
    explanation:
      "Karena $0{,}375 = \\frac{3}{8}$ dan $25\\% = \\frac{1}{4}$, penjumlahan dua suku pertama langsung menjadi $1$:\n$$\\left(\\frac{3}{8} + \\frac{5}{8}\\right) - \\frac{1}{4} = 1 - \\frac{1}{4} = \\frac{3}{4}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$12{,}5\\% \\times 64 + 0{,}4 \\times 25 - \\frac{3}{5} \\times 15$$",
    choices: ["9", "10", "11", "12", "14"],
    answer: 0,
    explanation:
      "Konversikan tiap pengali ke bentuk pecahan/desimal istimewa ($12{,}5\\% = \\frac{1}{8}$):\n$$\\left(\\frac{1}{8} \\times 64\\right) + (0{,}4 \\times 25) - \\left(\\frac{3}{5} \\times 15\\right) = 8 + 10 - 9 = 9$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$120\\% \\times 25 - 0{,}875 \\times 16 + \\frac{1}{5} \\times 20$$",
    choices: ["14", "16", "18", "20", "22"],
    answer: 3,
    explanation:
      "Gunakan konversi benchmark $120\\% = \\frac{6}{5}$ dan $0{,}875 = \\frac{7}{8}$:\n$$\\left(\\frac{6}{5} \\times 25\\right) - \\left(\\frac{7}{8} \\times 16\\right) + \\left(\\frac{1}{5} \\times 20\\right) = 30 - 14 + 4 = 20$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\frac{3}{5} \\times 15 - \\frac{1}{4} \\div 5 + 0{,}15$$",
    choices: ["9,1", "8,9", "9,05", "9,2", "9,5"],
    answer: 0,
    explanation:
      "Kerjakan perkalian dan pembagian terlebih dahulu:\n- $\\frac{3}{5} \\times 15 = 9$\n- $\\frac{1}{4} \\div 5 = \\frac{1}{20} = 0{,}05$\nSehingga hasilnya $= 9 - 0{,}05 + 0{,}15 = 9{,}1$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Perhatikan kedua ekspresi bilangan berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| $37{,}5\\% \\times 48 + 0{,}2 \\times 35$ | $125\\% \\times 20$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 2,
    explanation:
      "Gunakan konversi pecahan benchmark ($37{,}5\\% = \\frac{3}{8}$, $0{,}2 = \\frac{1}{5}$, dan $125\\% = \\frac{5}{4}$):\n- $P = \\left(\\frac{3}{8} \\times 48\\right) + \\left(\\frac{1}{5} \\times 35\\right) = 18 + 7 = 25$\n- $Q = \\frac{5}{4} \\times 20 = 25$\nKarena $P = Q$, maka opsi C benar.",
  },
  {
    prompt:
      "Perhatikan ketiga nilai hasil operasi pecahan, desimal, dan persen berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| $\\frac{7}{8} - 0{,}25$ | $80\\% - \\frac{1}{4}$ | $1{,}2 - 50\\%$ |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$P < R < Q$",
      "$R < P < Q$",
      "$Q < R < P$",
      "$Q < P < R$",
    ],
    answer: 4,
    explanation:
      "Nyatakan seluruh kuantitas dalam bentuk desimal:\n- $P = 0{,}875 - 0{,}25 = 0{,}625$\n- $Q = 0{,}80 - 0{,}25 = 0{,}55$\n- $R = 1{,}2 - 0{,}50 = 0{,}70$\nUrutan dari terkecil adalah $0{,}55 < 0{,}625 < 0{,}70$, yaitu $Q < P < R$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Diketahui $x$ adalah suatu bilangan real. Berapakah nilai dari $62{,}5\\%$ dari $x$?\n\n(1) $\\frac{3}{8}x = 24$\n(2) $0{,}25x = 16$",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "- Dari (1) saja: $x = 24 \\times \\frac{8}{3} = 64$, sehingga $62{,}5\\% \\times x = \\frac{5}{8} \\times 64 = 40$ (cukup).\n- Dari (2) saja: $\\frac{1}{4}x = 16 \\implies x = 64$, sehingga $62{,}5\\% \\times x = 40$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Berapakah nilai dari $0{,}75a + 25\\%\\,b$?\n\n(1) $a + b = 40$\n(2) $3a + b = 80$",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "Sederhanakan bentuk yang ditanyakan: $0{,}75a + 25\\%\\,b = \\frac{3}{4}a + \\frac{1}{4}b = \\frac{3a + b}{4}$.\n- Pernyataan (1) saja tidak cukup karena tidak menentukan nilai $3a + b$.\n- Pernyataan (2) SAJA cukup: nilai ekspresi $= \\frac{80}{4} = 20$.\nJadi, opsi B benar.",
  },

  // =========================================================================
  // PAKET 2 — URUTAN OPERASI, PENGELOMPOKAN & TANDA NEGATIF (Soal 11–20)
  // Kunci: 11:D(3), 12:B(1), 13:C(2), 14:E(4), 15:A(0), 16:D(3), 17:B(1), 18:A(0), 19:C(2), 20:E(4)
  // =========================================================================
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$-\\frac{9}{4} + 3 \\times 6 \\div 9 - \\frac{7}{4}$$",
    choices: ["$-5$", "$-4$", "$-3$", "$-2$", "$0$"],
    answer: 3,
    explanation:
      "Kelompokkan pecahan berpenyebut 4 lalu hitung bagian perkalian-pembagian dari kiri ke kanan:\n$$\\left(-\\frac{9}{4} - \\frac{7}{4}\\right) + (3 \\times 6 \\div 9) = -\\frac{16}{4} + 2 = -4 + 2 = -2$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$-\\frac{9}{5} + 2 \\div 4 \\times 8 + \\frac{4}{5}$$",
    choices: ["$2$", "$3$", "$4$", "$5$", "$6$"],
    answer: 1,
    explanation:
      "Kelompokkan pecahan berpenyebut 5 dan selesaikan operasi pembagian-perkalian berurutan dari kiri:\n$$\\left(-\\frac{9}{5} + \\frac{4}{5}\\right) + \\left(\\frac{2}{4} \\times 8\\right) = -\\frac{5}{5} + 4 = -1 + 4 = 3$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$2{,}4 - \\frac{7 \\div 2}{5} + \\left(-\\frac{9}{20}\\right) \\div \\frac{1}{6}$$",
    choices: ["$-3$", "$-2$", "$-1$", "$0$", "$1$"],
    answer: 2,
    explanation:
      "Hitung tiap suku secara terpisah:\n- $\\frac{7 \\div 2}{5} = \\frac{3{,}5}{5} = 0{,}7$\n- $\\left(-\\frac{9}{20}\\right) \\div \\frac{1}{6} = -\\frac{9}{20} \\times 6 = -\\frac{54}{20} = -2{,}7$\nMaka hasilnya $= 2{,}4 - 0{,}7 - 2{,}7 = -1$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\frac{4}{9} + (-3) \\div 2\\frac{1}{4} \\times (-6) + \\left(\\frac{1}{18} \\div \\frac{1}{6}\\right)$$",
    choices: [
      "$7\\frac{2}{9}$",
      "$7\\frac{7}{9}$",
      "$8\\frac{2}{9}$",
      "$8\\frac{5}{9}$",
      "$8\\frac{7}{9}$",
    ],
    answer: 4,
    explanation:
      "Selesaikan bagian tengah dan dalam kurung terlebih dahulu ($2\\frac{1}{4} = \\frac{9}{4}$):\n- $(-3) \\div \\frac{9}{4} \\times (-6) = (-3) \\times \\frac{4}{9} \\times (-6) = \\frac{72}{9} = 8$\n- $\\frac{1}{18} \\div \\frac{1}{6} = \\frac{1}{18} \\times 6 = \\frac{1}{3} = \\frac{3}{9}$\nSehingga totalnya $= \\frac{4}{9} + 8 + \\frac{3}{9} = 8\\frac{7}{9}$. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\frac{7}{10} - (-5) \\div 2\\frac{1}{2} \\times (-4) + \\left(\\frac{3}{40} \\div \\frac{3}{8}\\right)$$",
    choices: [
      "$-7\\frac{1}{10}$",
      "$-8\\frac{1}{10}$",
      "$-7\\frac{3}{10}$",
      "$-6\\frac{9}{10}$",
      "$7\\frac{1}{10}$",
    ],
    answer: 0,
    explanation:
      "Perhatikan tanda negatif di depan suku tengah ($2\\frac{1}{2} = 2{,}5$):\n- $(-5) \\div 2{,}5 \\times (-4) = (-2) \\times (-4) = 8$\n- $\\frac{3}{40} \\div \\frac{3}{8} = \\frac{3}{40} \\times \\frac{8}{3} = \\frac{1}{5} = \\frac{2}{10}$\nMaka hasilnya $= \\frac{7}{10} - 8 + \\frac{2}{10} = \\frac{9}{10} - 8 = -7\\frac{1}{10}$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\left(-0{,}625 + \\frac{7}{8}\\right) \\div \\left(\\frac{3}{4} - 0{,}25\\right) \\times \\left(-4 + \\frac{2}{3}\\right)$$",
    choices: [
      "$-\\frac{7}{3}$",
      "$-2$",
      "$-\\frac{11}{6}$",
      "$-\\frac{5}{3}$",
      "$-\\frac{4}{3}$",
    ],
    answer: 3,
    explanation:
      "Sederhanakan isi masing-masing tanda kurung ($0{,}625 = \\frac{5}{8}$ dan $0{,}25 = \\frac{1}{4}$):\n$$\\left(-\\frac{5}{8} + \\frac{7}{8}\\right) \\div \\left(\\frac{3}{4} - \\frac{1}{4}\\right) \\times \\left(-\\frac{10}{3}\\right) = \\frac{1}{4} \\div \\frac{1}{2} \\times \\left(-\\frac{10}{3}\\right) = \\frac{1}{2} \\times \\left(-\\frac{10}{3}\\right) = -\\frac{5}{3}$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Perhatikan kedua kuantitas berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| $-\\frac{5}{6} - \\frac{7}{6} + 1{,}5$ | $\\frac{3}{4} - 125\\% + 0{,}2$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 1,
    explanation:
      "Hitung nilai masing-masing kuantitas:\n- $P = -\\frac{12}{6} + 1{,}5 = -2 + 1{,}5 = -0{,}5$\n- $Q = 0{,}75 - 1{,}25 + 0{,}2 = -0{,}3$\nPada bilangan negatif, $-0{,}5 < -0{,}3$, sehingga $P < Q$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Perhatikan ketiga nilai hasil perhitungan berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| $(-2) \\div \\frac{1}{2} + 1{,}5$ | $-3 + 25\\% \\times 8$ | $0{,}5 \\times (-4) + 1{,}5$ |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$P < R < Q$",
      "$Q < P < R$",
      "$R < Q < P$",
      "$Q < R < P$",
    ],
    answer: 0,
    explanation:
      "Hitung nilai setiap kuantitas:\n- $P = (-2) \\times 2 + 1{,}5 = -4 + 1{,}5 = -2{,}5$\n- $Q = -3 + (0{,}25 \\times 8) = -3 + 2 = -1$\n- $R = -2 + 1{,}5 = -0{,}5$\nUrutan dari terkecil ke terbesar adalah $-2{,}5 < -1 < -0{,}5$, yaitu $P < Q < R$. Jadi, opsi A benar.",
  },
  {
    prompt:
      "Diketahui $a$ dan $b$ adalah bilangan real. Berapakah nilai dari $0{,}5a - \\frac{1}{4}b$?\n\n(1) $a + b = 20$\n(2) $a - b = 4$",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "- Pernyataan (1) saja atau (2) saja tidak menentukan nilai $a$ dan $b$ maupun kombinasi $\\frac{1}{2}a - \\frac{1}{4}b$ secara tunggal.\n- Bersama-sama: dari $a + b = 20$ dan $a - b = 4$ diperoleh $a = 12$ dan $b = 8$, sehingga $0{,}5(12) - 0{,}25(8) = 6 - 2 = 4$.\nJadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui $m$ dan $n$ adalah bilangan real tak nol. Apakah $\\frac{m}{n} > 0{,}5$?\n\n(1) $m > 0{,}5$\n(2) $n > 1$",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Sekalipun (1) dan (2) digabungkan, kita dapat memilih contoh yang memberi jawaban berbeda:\n- Jika $m = 2$ dan $n = 2$, maka $\\frac{m}{n} = 1 > 0{,}5$ (Ya).\n- Jika $m = 1$ dan $n = 4$, maka $\\frac{m}{n} = 0{,}25 < 0{,}5$ (Tidak).\nKarena belum dapat diputuskan secara pasti, opsi E benar.",
  },

  // =========================================================================
  // PAKET 3 — POLA PENYEBUT 9 & DESIMAL/PERSEN BERULANG (Soal 21–30)
  // Kunci: 21:C(2), 22:A(0), 23:E(4), 24:B(1), 25:D(3), 26:B(1), 27:D(3), 28:C(2), 29:A(0), 30:E(4)
  // =========================================================================
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$33{,}33\\dots\\% \\times 45 + 66{,}66\\dots\\% \\times 24$$",
    choices: ["28", "30", "31", "33", "35"],
    answer: 2,
    explanation:
      "Gunakan konversi persen berulang ($33{,}33\\dots\\% = \\frac{1}{3}$ dan $66{,}66\\dots\\% = \\frac{2}{3}$):\n$$\\left(\\frac{1}{3} \\times 45\\right) + \\left(\\frac{2}{3} \\times 24\\right) = 15 + 16 = 31$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$16{,}66\\dots\\% \\times 72 + 83{,}33\\dots\\% \\times 18$$",
    choices: ["27", "28", "29", "30", "32"],
    answer: 0,
    explanation:
      "Konversikan persen berulang berpenyebut 6 ($16{,}66\\dots\\% = \\frac{1}{6}$ dan $83{,}33\\dots\\% = \\frac{5}{6}$):\n$$\\left(\\frac{1}{6} \\times 72\\right) + \\left(\\frac{5}{6} \\times 18\\right) = 12 + 15 = 27$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$0{,}444\\dots \\times 27 + 0{,}777\\dots \\times 18 - 0{,}222\\dots \\times 45$$",
    choices: ["10", "12", "13", "14", "16"],
    answer: 4,
    explanation:
      "Gunakan pola desimal berpenyebut 9 ($0{,}aaa\\dots = \\frac{a}{9}$):\n$$\\left(\\frac{4}{9} \\times 27\\right) + \\left(\\frac{7}{9} \\times 18\\right) - \\left(\\frac{2}{9} \\times 45\\right) = 12 + 14 - 10 = 16$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$11{,}11\\dots\\% \\times 54 + 55{,}55\\dots\\% \\times 36 - 88{,}88\\dots\\% \\times 9$$",
    choices: ["16", "18", "20", "22", "24"],
    answer: 1,
    explanation:
      "Konversikan pola persen berulang berpenyebut 9 ($11{,}11\\dots\\% = \\frac{1}{9}$, $55{,}55\\dots\\% = \\frac{5}{9}$, dan $88{,}88\\dots\\% = \\frac{8}{9}$):\n$$\\left(\\frac{1}{9} \\times 54\\right) + \\left(\\frac{5}{9} \\times 36\\right) - \\left(\\frac{8}{9} \\times 9\\right) = 6 + 20 - 8 = 18$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$0{,}555\\dots + 0{,}1666\\dots - 0{,}333\\dots$$",
    choices: [
      "$\\frac{1}{6}$",
      "$\\frac{5}{18}$",
      "$\\frac{1}{3}$",
      "$\\frac{7}{18}$",
      "$\\frac{4}{9}$",
    ],
    answer: 3,
    explanation:
      "Ubah desimal berulang menjadi pecahan ($0{,}555\\dots = \\frac{5}{9}$, $0{,}1666\\dots = \\frac{1}{6}$, dan $0{,}333\\dots = \\frac{1}{3}$):\n$$\\frac{5}{9} + \\frac{1}{6} - \\frac{1}{3} = \\frac{10 + 3 - 6}{18} = \\frac{7}{18}$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Perhatikan pernyataan kesamaan konversi pecahan dan persen berulang berikut:\n(1) $0{,}777\\dots \\times 36 = 28$\n(2) $66{,}66\\dots\\% \\times 42 = 24$\n(3) $83{,}33\\dots\\% \\times 30 = 25$\n(4) $16{,}66\\dots\\% + 33{,}33\\dots\\% = \\frac{2}{3}$\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 1,
    explanation:
      "- (1) Benar: $\\frac{7}{9} \\times 36 = 28$.\n- (2) Salah: $\\frac{2}{3} \\times 42 = 28$ (bukan 24).\n- (3) Benar: $\\frac{5}{6} \\times 30 = 25$.\n- (4) Salah: $\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}$ (bukan $\\frac{2}{3}$).\nJadi, pernyataan yang benar adalah (1) dan (3) (opsi B).",
  },
  {
    prompt:
      "Perhatikan kedua kuantitas berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| $88{,}88\\dots\\% \\times 27$ | $66{,}66\\dots\\% \\times 18$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P < Q$",
      "$P = Q$",
      "$Q = 2P$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 3,
    explanation:
      "Hitung menggunakan konversi pecahan:\n- $P = \\frac{8}{9} \\times 27 = 24$\n- $Q = \\frac{2}{3} \\times 18 = 12$\nTerlihat bahwa $P = 24 = 2 \\times 12 = 2Q$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Perhatikan ketiga nilai hasil perhitungan berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| $0{,}666\\dots \\times 21$ | $16{,}66\\dots\\% \\times 84$ | $55{,}55\\dots\\% \\times 27$ |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$R < P = Q$",
      "$P = Q < R$",
      "$P = Q = R$",
      "$Q < P < R$",
    ],
    answer: 2,
    explanation:
      "Ubah desimal dan persen berulang ke pecahan:\n- $P = \\frac{2}{3} \\times 21 = 14$\n- $Q = \\frac{1}{6} \\times 84 = 14$\n- $R = \\frac{5}{9} \\times 27 = 15$\nDiperoleh $P = Q < R$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui $n$ adalah suatu bilangan bulat positif. Berapakah nilai $n$?\n\n(1) $33{,}33\\dots\\%$ dari $n$ adalah $15$.\n(2) $n$ merupakan bilangan kelipatan $9$ yang kurang dari $60$.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: $\\frac{1}{3}n = 15 \\implies n = 45$ (tunggal).\n- Pernyataan (2) SAJA tidak cukup karena ada beberapa kelipatan 9 di bawah 60 ($9, 18, 27, 36, 45, 54$).\nJadi, opsi A benar.",
  },
  {
    prompt:
      "Diketahui $x$ dan $y$ adalah bilangan bulat positif. Berapakah nilai dari $0{,}333\\dots\\,x + 0{,}666\\dots\\,y$?\n\n(1) $x + y = 30$\n(2) $x$ dan $y$ keduanya habis dibagi $3$.",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Ekspresi yang dicari adalah $\\frac{1}{3}x + \\frac{2}{3}y = \\frac{x + 2y}{3}$.\nSekalipun (1) dan (2) digabungkan, tersedia banyak pasangan bilangan positif kelipatan 3 dengan jumlah 30 yang memberi hasil berbeda (misalnya $x=3, y=27 \\implies 19$, sedangkan $x=6, y=24 \\implies 18$).\nJadi, opsi E benar.",
  },

  // =========================================================================
  // PAKET 4 — TRIK HITUNG CEPAT: PEMBAGIAN = 1, KEBALIKAN & BERTINGKAT (Soal 31–40)
  // Kunci: 31:D(3), 32:A(0), 33:E(4), 34:B(1), 35:E(4), 36:C(2), 37:A(0), 38:B(1), 39:C(2), 40:D(3)
  // =========================================================================
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\left(1 + \\frac{3}{5}\\right) \\div \\left(2 - \\frac{2}{5}\\right) \\times \\left(\\frac{1}{2} - 1\\right)$$",
    choices: [
      "$-2$",
      "$-1$",
      "$-\\frac{3}{4}$",
      "$-\\frac{1}{2}$",
      "$\\frac{1}{2}$",
    ],
    answer: 3,
    explanation:
      "Perhatikan dua kurung pertama memiliki nilai yang sama ($1 + \\frac{3}{5} = 1\\frac{3}{5}$ dan $2 - \\frac{2}{5} = 1\\frac{3}{5}$), sehingga hasil baginya $= 1$:\n$$1 \\times \\left(-\\frac{1}{2}\\right) = -\\frac{1}{2}$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\left(0{,}8 - \\frac{3}{10}\\right) \\div \\left(1\\frac{1}{4} - 75\\%\\right) + \\frac{7}{12} \\div \\frac{7}{24}$$",
    choices: ["3", "3,5", "4", "4,5", "5"],
    answer: 0,
    explanation:
      "Kedua kurung pertama bernilai sama ($0{,}8 - 0{,}3 = 0{,}5$ dan $1{,}25 - 0{,}75 = 0{,}5$), sehingga pembagiannya menghasilkan $1$:\n$$1 + \\left(\\frac{7}{12} \\times \\frac{24}{7}\\right) = 1 + 2 = 3$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\left(1 + \\frac{5}{12}\\right) \\div \\left(2 - \\frac{7}{12}\\right) \\times (60\\% - 1)$$",
    choices: [
      "$-\\frac{6}{5}$",
      "$-1$",
      "$-\\frac{4}{5}$",
      "$-\\frac{3}{5}$",
      "$-\\frac{2}{5}$",
    ],
    answer: 4,
    explanation:
      "Karena $1 + \\frac{5}{12} = \\frac{17}{12}$ dan $2 - \\frac{7}{12} = \\frac{17}{12}$, hasil baginya langsung sama dengan $1$:\n$$1 \\times (0{,}6 - 1) = -0{,}4 = -\\frac{2}{5}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$\\frac{1 - 25\\%}{0{,}125} - \\frac{3}{5} \\div 0{,}3$$",
    choices: ["3", "4", "5", "6", "8"],
    answer: 1,
    explanation:
      "Hitung pembagian tiap suku:\n- $\\frac{1 - 0{,}25}{0{,}125} = \\frac{0{,}75}{0{,}125} = \\frac{3/4}{1/8} = 6$\n- $\\frac{3}{5} \\div 0{,}3 = 0{,}6 \\div 0{,}3 = 2$\nSehingga hasilnya $= 6 - 2 = 4$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Hitung nilai dari operasi berikut:\n$$12{,}5\\% \\times 320 + 0{,}6 \\times 50 - \\frac{3}{4} \\times 40$$",
    choices: ["20", "25", "30", "35", "40"],
    answer: 4,
    explanation:
      "Dua suku terakhir bernilai sama sehingga saling meniadakan ($0{,}6 \\times 50 = 30$ dan $\\frac{3}{4} \\times 40 = 30$):\n$$\\left(\\frac{1}{8} \\times 320\\right) + (30 - 30) = 40$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Perhatikan keempat pernyataan hitung cepat berikut:\n(1) $\\left(1 - \\frac{1}{3}\\right)\\left(1 + \\frac{1}{2}\\right) \\times 125\\% = 1{,}5$\n(2) $25\\% \\times 280 + 0{,}8 \\times 45 - \\frac{3}{5} \\times 60 = 70$\n(3) $\\frac{\\frac{3}{5} - \\frac{1}{4}}{0{,}7} \\div \\frac{1}{2} = 0{,}5$\n(4) $\\left(1 - \\frac{3}{8}\\right)\\left(1 + \\frac{3}{5}\\right) \\times \\frac{1 + 20\\%}{1 - 25\\%} = \\frac{8}{5}$\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 2,
    explanation:
      "- (1) Salah: $\\left(\\frac{2}{3}\\right)\\left(\\frac{3}{2}\\right) \\times 1{,}25 = 1 \\times 1{,}25 = 1{,}25$.\n- (2) Benar: $70 + 36 - 36 = 70$.\n- (3) Salah: $\\frac{0{,}6 - 0{,}25}{0{,}7} \\times 2 = \\frac{0{,}35}{0{,}7} \\times 2 = 0{,}5 \\times 2 = 1$.\n- (4) Benar: $\\left(\\frac{5}{8}\\right)\\left(\\frac{8}{5}\\right) \\times \\frac{1{,}2}{0{,}75} = 1 \\times \\frac{8}{5} = \\frac{8}{5}$.\nJadi, pernyataan yang benar adalah (2) dan (4) (opsi C).",
  },
  {
    prompt:
      "Perhatikan kedua kuantitas berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| $\\frac{1 - 37{,}5\\%}{0{,}125}$ | $\\frac{0{,}6}{0{,}15}$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 0,
    explanation:
      "Hitung kedua nilai:\n- $P = \\frac{1 - 0{,}375}{0{,}125} = \\frac{0{,}625}{0{,}125} = \\frac{5/8}{1/8} = 5$\n- $Q = \\frac{0{,}6}{0{,}15} = \\frac{60}{15} = 4$\nKarena $P = 5 > Q = 4$, maka opsi A benar.",
  },
  {
    prompt:
      "Perhatikan ketiga nilai hasil perhitungan berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| $\\left(1 - \\frac{1}{4}\\right)\\left(1 + \\frac{1}{3}\\right)$ | $\\frac{0{,}45}{0{,}15} - 2{,}5$ | $\\frac{1 + 50\\%}{1 - 25\\%}$ |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < P < R$",
      "$R < P < Q$",
      "$Q < R < P$",
      "$P < R < Q$",
    ],
    answer: 1,
    explanation:
      "Hitung masing-masing kuantitas:\n- $P = \\frac{3}{4} \\times \\frac{4}{3} = 1$\n- $Q = 3 - 2{,}5 = 0{,}5$\n- $R = \\frac{1{,}5}{0{,}75} = 2$\nUrutan dari terkecil adalah $0{,}5 < 1 < 2$, yaitu $Q < P < R$. Jadi, opsi B benar.",
  },
  {
    prompt:
      "Diketahui $x$ dan $y$ adalah bilangan real positif. Berapakah nilai dari $\\frac{x - 25\\%\\,x}{0{,}125\\,y}$?\n\n(1) $x = 16$\n(2) $y = 4$",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "Sederhanakan ekspresi tersebut:\n$$\\frac{0{,}75x}{0{,}125y} = 6 \\cdot \\frac{x}{y}$$\nUntuk mengetahui nilai pastinya dibutuhkan perbandingan $\\frac{x}{y}$ (atau nilai $x$ dan $y$ keduanya). Dengan (1) dan (2) bersama-sama: $6 \\times \\frac{16}{4} = 24$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Diketahui $k$ adalah bilangan real positif. Berapakah nilai dari $\\frac{1 + 20\\%}{1 - 25\\%} \\times k$?\n\n(1) $25\\%$ dari $k$ adalah $5$.\n(2) $\\frac{3}{4}k = 15$.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "Faktor pengali $\\frac{1{,}2}{0{,}75} = \\frac{8}{5}$ sudah diketahui tetap, sehingga hanya dibutuhkan nilai $k$.\n- Dari (1) saja: $0{,}25k = 5 \\implies k = 20$, hasil $= \\frac{8}{5} \\times 20 = 32$ (cukup).\n- Dari (2) saja: $\\frac{3}{4}k = 15 \\implies k = 20$, hasil $= 32$ (cukup).\nMasing-masing pernyataan cukup secara terpisah. Jadi, opsi D benar.",
  },

  // =========================================================================
  // PAKET 5 — HOTS & SIMULASI TIU CAMPURAN (Soal 41–50)
  // Kunci: 41:C(2), 42:D(3), 43:B(1), 44:E(4), 45:D(3), 46:A(0), 47:E(4), 48:C(2), 49:A(0), 50:B(1)
  // =========================================================================
  {
    prompt:
      "Hitung nilai dari pecahan bertingkat berikut:\n$$\\frac{\\frac{1 - 37{,}5\\%}{0{,}125} - \\frac{0{,}9}{0{,}15}}{1 - 75\\%}$$",
    choices: ["$-6$", "$-5$", "$-4$", "$-3$", "$4$"],
    answer: 2,
    explanation:
      "Sederhanakan pembilang dan penyebutnya secara bertahap:\n- $\\frac{1 - 0{,}375}{0{,}125} = \\frac{0{,}625}{0{,}125} = 5$\n- $\\frac{0{,}9}{0{,}15} = 6$\n- Penyebut $= 1 - 0{,}75 = 0{,}25 = \\frac{1}{4}$\n$$\\frac{5 - 6}{1/4} = (-1) \\times 4 = -4$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Hitung nilai dari perkalian berurutan berikut:\n$$\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{4}\\right)\\left(1 - \\frac{1}{5}\\right) \\times 175\\%$$",
    choices: ["0,20", "0,25", "0,30", "0,35", "0,40"],
    answer: 3,
    explanation:
      "Gunakan pola teleskopik (pembilang dan penyebut saling mencoret):\n$$\\left(\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\frac{4}{5}\\right) \\times \\frac{7}{4} = \\frac{1}{5} \\times \\frac{7}{4} = \\frac{7}{20} = 0{,}35$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Suatu bilangan positif mula-mula ditambah sebesar $25\\%$, hasilnya kemudian dikurangi $20\\%$, lalu hasil akhirnya dikalikan $\\frac{4}{5}$. Berapa persenkah nilai akhir tersebut terhadap bilangan semula?",
    choices: ["75%", "80%", "84%", "85%", "90%"],
    answer: 1,
    explanation:
      "Misalkan bilangan semula $= x$. Ikuti setiap tahap perubahan:\n$$x \\times (1 + 0{,}25) \\times (1 - 0{,}20) \\times \\frac{4}{5} = x \\times \\frac{5}{4} \\times \\frac{4}{5} \\times \\frac{4}{5} = \\frac{4}{5}x = 80\\%\\,x$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Hitung nilai dari pecahan berantai berikut:\n$$2 + \\frac{1}{1 + \\frac{1}{2 + \\frac{1}{2}}}$$",
    choices: [
      "$\\frac{15}{7}$",
      "$\\frac{16}{7}$",
      "$\\frac{17}{7}$",
      "$\\frac{18}{7}$",
      "$\\frac{19}{7}$",
    ],
    answer: 4,
    explanation:
      "Kerjakan dari bagian paling bawah:\n1. $2 + \\frac{1}{2} = \\frac{5}{2}$, sehingga $\\frac{1}{5/2} = \\frac{2}{5}$.\n2. $1 + \\frac{2}{5} = \\frac{7}{5}$, sehingga $\\frac{1}{7/5} = \\frac{5}{7}$.\n3. $2 + \\frac{5}{7} = \\frac{19}{7}$.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Hitung nilai dari ekspresi berikut:\n$$37{,}5\\% \\times 56 + 0{,}375 \\times 24 - \\frac{3}{8} \\times 16$$",
    choices: ["18", "20", "21", "24", "27"],
    answer: 3,
    explanation:
      "Perhatikan ketiganya memuat pengali yang sama ($37{,}5\\% = 0{,}375 = \\frac{3}{8}$), sehingga dapat difaktorkan dengan sifat distributif:\n$$\\frac{3}{8} \\times (56 + 24 - 16) = \\frac{3}{8} \\times 64 = 24$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Diketahui tiga bilangan $x = 0{,}625$, $y = \\frac{5}{9}$, dan $z = 66{,}66\\dots\\%$. Perhatikan pernyataan berikut:\n(1) Urutan bilangan dari terkecil adalah $y < x < z$.\n(2) Nilai $x + z > 1{,}25$.\n(3) Selisih $z - y = \\frac{1}{9}$.\n(4) Nilai $x \\times 16$ lebih besar daripada $z \\times 18$.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 0,
    explanation:
      "Konversi nilai ketiganya: $x = \\frac{5}{8} = 0{,}625$, $y = \\frac{5}{9} \\approx 0{,}555\\dots$, dan $z = \\frac{2}{3} = \\frac{6}{9} \\approx 0{,}666\\dots$\n- (1) Benar: $0{,}555\\dots < 0{,}625 < 0{,}666\\dots \\implies y < x < z$.\n- (2) Benar: $x + z = \\frac{5}{8} + \\frac{2}{3} = \\frac{31}{24} > \\frac{30}{24} = 1{,}25$.\n- (3) Benar: $z - y = \\frac{6}{9} - \\frac{5}{9} = \\frac{1}{9}$.\n- (4) Salah: $x \\times 16 = 10$, sedangkan $z \\times 18 = 12$.\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi A).",
  },
  {
    prompt:
      "Diketahui $x$ adalah suatu bilangan real tak nol ($x \\neq 0$).\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| $75\\%$ dari $x$ | $0{,}5$ dari $x$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 4,
    explanation:
      "Nilai $P = 0{,}75x$ dan $Q = 0{,}5x$.\n- Jika $x > 0$ (misalnya $x = 4$), maka $P = 3 > Q = 2$.\n- Jika $x < 0$ (misalnya $x = -4$), maka $P = -3 < Q = -2$.\nKarena tanda $x$ tidak diketahui, hubungan $P$ dan $Q$ tidak dapat ditentukan. Jadi, opsi E benar.",
  },
  {
    prompt:
      "Perhatikan ketiga kuantitas hasil operasi berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| $150\\%$ dari $\\frac{2}{5}$ | $0{,}75 \\times 80\\%$ | $\\frac{1}{3} + 33{,}33\\dots\\%$ |\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$R < P = Q$",
      "$P = Q < R$",
      "$P = Q = R$",
      "$Q < P < R$",
    ],
    answer: 2,
    explanation:
      "Hitung masing-masing nilai dalam bentuk pecahan:\n- $P = \\frac{3}{2} \\times \\frac{2}{5} = \\frac{3}{5} = 0{,}6$\n- $Q = \\frac{3}{4} \\times \\frac{4}{5} = \\frac{3}{5} = 0{,}6$\n- $R = \\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3} \\approx 0{,}667$\nDiperoleh $P = Q < R$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Sebuah barang dengan harga awal $H$ mendapatkan potongan harga (diskon) sebesar $20\\%$. Berapakah harga barang tersebut setelah diskon?\n\n(1) Besar potongan harga yang diterima adalah Rp30.000.\n(2) Harga barang setelah diskon merupakan kelipatan Rp10.000.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: $20\\% \\times H = 30.000 \\implies H = \\text{Rp}150.000$, sehingga harga setelah diskon $= 150.000 - 30.000 = \\text{Rp}120.000$.\n- Pernyataan (2) SAJA tidak cukup karena sangat banyak kelipatan Rp10.000 yang memenuhi.\nJadi, opsi A benar.",
  },
  {
    prompt:
      "Diketahui $a$ dan $b$ adalah bilangan real positif. Berapa persenkah nilai $a$ terhadap $b$ ($\\frac{a}{b} \\times 100\\%$)?\n\n(1) $a + b = 100$\n(2) $0{,}6a = \\frac{3}{8}b$",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "Untuk mencari $\\frac{a}{b} \\times 100\\%$, cukup mengetahui perbandingan $\\frac{a}{b}$.\n- Pernyataan (1) saja tidak cukup karena tidak menentukan rasio $a : b$.\n- Pernyataan (2) SAJA cukup: $\\frac{3}{5}a = \\frac{3}{8}b \\implies \\frac{a}{b} = \\frac{5}{8} = 62{,}5\\%$.\nJadi, opsi B benar.",
  },
];

export const PECAHAN_DESIMAL_PERSEN_DRILL_QUESTIONS: Question[] = pecahanDesimalPersenSeeds.map((seed, index) => ({
  id: `tiu-pecahan-desimal-dan-persen-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Pecahan, Desimal & Persen",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
