import type { Question } from "./types";

type PolaAngkaDrillSeed = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

const polaAngkaSeeds: PolaAngkaDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — FONDASI POLA TABEL & SUKU KE-N (Soal 001–010)
  // Kunci: 001:B(1), 002:D(3), 003:A(0), 004:C(2), 005:E(4),
  //        006:B(1), 007:D(3), 008:A(0), 009:C(2), 010:E(4)
  // =========================================================================
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 4 | 6 | 7 |\n| 5 | 3 | 4 |\n| 3 | 4 | 2 |\n| 23 | 22 | ? |",
    choices: ["28", "30", "32", "34", "36"],
    answer: 1,
    explanation:
      "Pola bekerja secara **vertikal** per kolom dengan aturan $(\\text{baris } 1 \\times \\text{baris } 2) + \\text{baris } 3 = \\text{baris } 4$:\n- Kolom 1: $(4 \\times 5) + 3 = 20 + 3 = 23$\n- Kolom 2: $(6 \\times 3) + 4 = 18 + 4 = 22$\n- Kolom 3: $(7 \\times 4) + 2 = 28 + 2 = 30$\n\nJadi, jawaban yang tepat adalah **30** (opsi B).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 7 | 4 | 25 |\n| 5 | 4 | 6 | 26 |\n| 6 | 5 | 3 | ? |",
    choices: ["27", "29", "31", "33", "35"],
    answer: 3,
    explanation:
      "Pola bekerja secara **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\times \\text{kolom } 2) + \\text{kolom } 3 = \\text{kolom } 4$:\n- Baris 1: $(3 \\times 7) + 4 = 21 + 4 = 25$\n- Baris 2: $(5 \\times 4) + 6 = 20 + 6 = 26$\n- Baris 3: $(6 \\times 5) + 3 = 30 + 3 = 33$\n\nJadi, jawaban yang tepat adalah **33** (opsi D).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 12 | 18 | 5 | 6 |\n| 14 | 22 | 4 | 9 |\n| 15 | 20 | 7 | 5 |\n| 16 | 24 | 5 | ? |",
    choices: ["8", "6", "7", "9", "10"],
    answer: 0,
    explanation:
      "Pola bekerja secara **horizontal** per baris dengan aturan $(\\text{kolom } 1 + \\text{kolom } 2) \\div \\text{kolom } 3 = \\text{kolom } 4$:\n- Baris 1: $(12 + 18) \\div 5 = 30 \\div 5 = 6$\n- Baris 2: $(14 + 22) \\div 4 = 36 \\div 4 = 9$\n- Baris 3: $(15 + 20) \\div 7 = 35 \\div 7 = 5$\n- Baris 4: $(16 + 24) \\div 5 = 40 \\div 5 = 8$\n\nJadi, jawaban yang tepat adalah **8** (opsi A).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 18 | 3 | 9 |\n| 32 | 4 | 12 |\n| 45 | 5 | 14 |\n| 54 | 6 | ? |",
    choices: ["12", "13", "15", "16", "18"],
    answer: 2,
    explanation:
      "Pola bekerja secara **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\div \\text{kolom } 2) + \\text{kolom } 2 = \\text{kolom } 3$:\n- Baris 1: $(18 \\div 3) + 3 = 6 + 3 = 9$\n- Baris 2: $(32 \\div 4) + 4 = 8 + 4 = 12$\n- Baris 3: $(45 \\div 5) + 5 = 9 + 5 = 14$\n- Baris 4: $(54 \\div 6) + 6 = 9 + 6 = 15$\n\nJadi, jawaban yang tepat adalah **15** (opsi C).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 2 | 5 | 10 | 17 |\n| 3 | 7 | 13 | 21 |\n| 4 | 9 | 16 | ? |",
    choices: ["21", "22", "23", "24", "25"],
    answer: 4,
    explanation:
      "Setiap baris membentuk deret selisih bertingkat ke kanan dengan pertambahan yang terus naik sebesar $+2$:\n- Baris 1: $2 \\xrightarrow{+3} 5 \\xrightarrow{+5} 10 \\xrightarrow{+7} 17$\n- Baris 2: $3 \\xrightarrow{+4} 7 \\xrightarrow{+6} 13 \\xrightarrow{+8} 21$\n- Baris 3: $4 \\xrightarrow{+5} 9 \\xrightarrow{+7} 16 \\xrightarrow{+9} 25$\n\nJadi, jawaban yang tepat adalah **25** (opsi E).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 2 | 5 |\n| 4 | 6 | 7 |\n| 7 | 8 | 12 |\n| 11 | 14 | ? |",
    choices: ["17", "19", "20", "21", "24"],
    answer: 1,
    explanation:
      "Setiap kolom membentuk pola **Fibonacci vertikal** ($\\text{baris } 1 + \\text{baris } 2 = \\text{baris } 3$ dan $\\text{baris } 2 + \\text{baris } 3 = \\text{baris } 4$):\n- Kolom 1: $3 + 4 = 7$, lalu $4 + 7 = 11$\n- Kolom 2: $2 + 6 = 8$, lalu $6 + 8 = 14$\n- Kolom 3: $5 + 7 = 12$, lalu $7 + 12 = 19$\n\nJadi, jawaban yang tepat adalah **19** (opsi B).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 9 |\n| 4 | 13 |\n| 7 | 19 |\n| 10 | 25 |\n| 14 | ? |",
    choices: ["29", "31", "32", "33", "35"],
    answer: 3,
    explanation:
      "Hubungan Suku ke-$n$ dengan Nilai mengikuti fungsi linear $f(n) = 2n + 5$:\n- $n = 2 \\implies 2(2) + 5 = 9$\n- $n = 4 \\implies 2(4) + 5 = 13$\n- $n = 7 \\implies 2(7) + 5 = 19$\n- $n = 10 \\implies 2(10) + 5 = 25$\n- $n = 14 \\implies 2(14) + 5 = 28 + 5 = 33$\n\nJadi, jawaban yang tepat adalah **33** (opsi D).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 3 | 28 |\n| 5 | 20 |\n| 8 | 8 |\n| 10 | 0 |\n| 12 | ? |",
    choices: ["-8", "-6", "-4", "0", "4"],
    answer: 0,
    explanation:
      "Setiap kenaikan $n$ sebesar $1$ menurunkan nilai sebesar $4$, sesuai rumus $f(n) = 40 - 4n$:\n- $n = 3 \\implies 40 - 12 = 28$\n- $n = 5 \\implies 40 - 20 = 20$\n- $n = 8 \\implies 40 - 32 = 8$\n- $n = 10 \\implies 40 - 40 = 0$\n- $n = 12 \\implies 40 - 4(12) = 40 - 48 = -8$\n\nJadi, jawaban yang tepat adalah **-8** (opsi A).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 6 |\n| 4 | 18 |\n| 5 | 27 |\n| 7 | 51 |\n| 9 | ? |",
    choices: ["79", "81", "83", "85", "87"],
    answer: 2,
    explanation:
      "Nilai berasal dari kuadrat suku ke-$n$ ditambah $2$, yaitu $f(n) = n^2 + 2$:\n- $n = 2 \\implies 2^2 + 2 = 6$\n- $n = 4 \\implies 4^2 + 2 = 18$\n- $n = 5 \\implies 5^2 + 2 = 27$\n- $n = 7 \\implies 7^2 + 2 = 51$\n- $n = 9 \\implies 9^2 + 2 = 81 + 2 = 83$\n\nJadi, jawaban yang tepat adalah **83** (opsi C).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 135 | 8 |\n| 243 | 11 |\n| 327 | 13 |\n| 452 | 22 |\n| 534 | ? |",
    choices: ["12", "15", "16", "17", "19"],
    answer: 4,
    explanation:
      "Perhatikan ketiga digit penyusun bilangan $\\overline{abc}$ pada kolom Suku ke-$n$. Aturannya adalah $(\\text{digit } 1 \\times \\text{digit } 2) + \\text{digit } 3$:\n- $135 \\implies (1 \\times 3) + 5 = 8$\n- $243 \\implies (2 \\times 4) + 3 = 11$\n- $327 \\implies (3 \\times 2) + 7 = 13$\n- $452 \\implies (4 \\times 5) + 2 = 22$\n- $534 \\implies (5 \\times 3) + 4 = 15 + 4 = 19$\n\nJadi, jawaban yang tepat adalah **19** (opsi E).",
  },

  // =========================================================================
  // PAKET 2 — KOMBINASI PERKALIAN, SELISIH & KUADRAT (Soal 011–020)
  // Kunci: 011:C(2), 012:E(4), 013:B(1), 014:A(0), 015:D(3),
  //        016:A(0), 017:C(2), 018:E(4), 019:B(1), 020:D(3)
  // =========================================================================
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 5 | 4 | 7 | 6 |\n| 3 | 5 | 2 | 4 |\n| 6 | 4 | 8 | 7 |\n| 23 | 24 | 23 | ? |",
    choices: ["30", "32", "34", "36", "38"],
    answer: 2,
    explanation:
      "Pola bekerja **vertikal** per kolom: $(\\text{baris } 2 \\times \\text{baris } 3) + \\text{baris } 1 = \\text{baris } 4$:\n- Kolom 1: $(3 \\times 6) + 5 = 18 + 5 = 23$\n- Kolom 2: $(5 \\times 4) + 4 = 20 + 4 = 24$\n- Kolom 3: $(2 \\times 8) + 7 = 16 + 7 = 23$\n- Kolom 4: $(4 \\times 7) + 6 = 28 + 6 = 34$\n\nJadi, jawaban yang tepat adalah **34** (opsi C).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 5 | 6 | 7 | 8 |\n| 7 | 9 | 11 | 15 |\n| 18 | 27 | 38 | ? |",
    choices: ["41", "43", "45", "47", "49"],
    answer: 4,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $(\\text{baris } 1)^2 - \\text{baris } 2 = \\text{baris } 3$:\n- Kolom 1: $5^2 - 7 = 25 - 7 = 18$\n- Kolom 2: $6^2 - 9 = 36 - 9 = 27$\n- Kolom 3: $7^2 - 11 = 49 - 11 = 38$\n- Kolom 4: $8^2 - 15 = 64 - 15 = 49$\n\nJadi, jawaban yang tepat adalah **49** (opsi E).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 2 | 5 | 17 |\n| 3 | 6 | 27 |\n| 4 | 7 | ? |",
    choices: ["35", "39", "41", "43", "45"],
    answer: 1,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\times \\text{kolom } 2) + \\text{kolom } 1 + \\text{kolom } 2 = \\text{kolom } 3$:\n- Baris 1: $(2 \\times 5) + 2 + 5 = 10 + 7 = 17$\n- Baris 2: $(3 \\times 6) + 3 + 6 = 18 + 9 = 27$\n- Baris 3: $(4 \\times 7) + 4 + 7 = 28 + 11 = 39$\n\nJadi, jawaban yang tepat adalah **39** (opsi B).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 6 | 4 | 3 | 8 |\n| 9 | 4 | 6 | 6 |\n| 8 | 5 | 4 | 10 |\n| 12 | 6 | 8 | ? |",
    choices: ["9", "6", "8", "10", "12"],
    answer: 0,
    explanation:
      "Setiap baris memiliki **kesetaraan hasil kali** antara dua kolom kiri dan dua kolom kanan ($\\text{kolom } 1 \\times \\text{kolom } 2 = \\text{kolom } 3 \\times \\text{kolom } 4$):\n- Baris 1: $6 \\times 4 = 24$ dan $3 \\times 8 = 24$\n- Baris 2: $9 \\times 4 = 36$ dan $6 \\times 6 = 36$\n- Baris 3: $8 \\times 5 = 40$ dan $4 \\times 10 = 40$\n- Baris 4: $12 \\times 6 = 72$, sehingga $8 \\times ? = 72 \\implies ? = 9$\n\nJadi, jawaban yang tepat adalah **9** (opsi A).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 5 | 7 | 8 |\n| 6 | 4 | 5 |\n| 7 | 9 | 6 |\n| 23 | 19 | ? |",
    choices: ["28", "30", "32", "34", "36"],
    answer: 3,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $(\\text{baris } 1 \\times \\text{baris } 2) - \\text{baris } 3 = \\text{baris } 4$:\n- Kolom 1: $(5 \\times 6) - 7 = 30 - 7 = 23$\n- Kolom 2: $(7 \\times 4) - 9 = 28 - 9 = 19$\n- Kolom 3: $(8 \\times 5) - 6 = 40 - 6 = 34$\n\nJadi, jawaban yang tepat adalah **34** (opsi D).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 11 | 6 | 4 | 20 |\n| 14 | 8 | 5 | 30 |\n| 17 | 9 | 6 | ? |",
    choices: ["48", "42", "44", "52", "54"],
    answer: 0,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 - \\text{kolom } 2) \\times \\text{kolom } 3 = \\text{kolom } 4$:\n- Baris 1: $(11 - 6) \\times 4 = 5 \\times 4 = 20$\n- Baris 2: $(14 - 8) \\times 5 = 6 \\times 5 = 30$\n- Baris 3: $(17 - 9) \\times 6 = 8 \\times 6 = 48$\n\nJadi, jawaban yang tepat adalah **48** (opsi A).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 5 |\n| 4 | 13 |\n| 7 | 25 |\n| 9 | 33 |\n| 12 | ? |",
    choices: ["41", "43", "45", "47", "49"],
    answer: 2,
    explanation:
      "Hubungan Suku ke-$n$ dengan Nilai mengikuti fungsi linear $f(n) = 4n - 3$:\n- $n = 2 \\implies 4(2) - 3 = 5$\n- $n = 4 \\implies 4(4) - 3 = 13$\n- $n = 7 \\implies 4(7) - 3 = 25$\n- $n = 9 \\implies 4(9) - 3 = 33$\n- $n = 12 \\implies 4(12) - 3 = 48 - 3 = 45$\n\nJadi, jawaban yang tepat adalah **45** (opsi C).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 6 |\n| 4 | 20 |\n| 6 | 42 |\n| 8 | 72 |\n| 10 | ? |",
    choices: ["90", "99", "100", "105", "110"],
    answer: 4,
    explanation:
      "Nilai dihasilkan dari perkalian $n$ dengan satu bilangan di atasnya, yaitu $f(n) = n(n + 1)$:\n- $n = 2 \\implies 2 \\times 3 = 6$\n- $n = 4 \\implies 4 \\times 5 = 20$\n- $n = 6 \\implies 6 \\times 7 = 42$\n- $n = 8 \\implies 8 \\times 9 = 72$\n- $n = 10 \\implies 10 \\times 11 = 110$\n\nJadi, jawaban yang tepat adalah **110** (opsi E).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 3 | 5 |\n| 5 | 21 |\n| 6 | 32 |\n| 8 | 60 |\n| 11 | ? |",
    choices: ["115", "117", "119", "121", "125"],
    answer: 1,
    explanation:
      "Nilai berasal dari kuadrat suku ke-$n$ dikurangi $4$, yaitu $f(n) = n^2 - 4$ (setara $(n - 2)(n + 2)$):\n- $n = 3 \\implies 3^2 - 4 = 5$\n- $n = 5 \\implies 5^2 - 4 = 21$\n- $n = 6 \\implies 6^2 - 4 = 32$\n- $n = 8 \\implies 8^2 - 4 = 60$\n- $n = 11 \\implies 11^2 - 4 = 121 - 4 = 117$\n\nJadi, jawaban yang tepat adalah **117** (opsi B).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 253 | 11 |\n| 344 | 16 |\n| 425 | 22 |\n| 513 | 16 |\n| 624 | ? |",
    choices: ["18", "22", "24", "26", "28"],
    answer: 3,
    explanation:
      "Untuk bilangan 3 digit $\\overline{abc}$ pada kolom Suku ke-$n$, nilai dihitung dengan $(\\text{digit } 1 \\times \\text{digit } 3) + \\text{digit } 2$:\n- $253 \\implies (2 \\times 3) + 5 = 11$\n- $344 \\implies (3 \\times 4) + 4 = 16$\n- $425 \\implies (4 \\times 5) + 2 = 22$\n- $513 \\implies (5 \\times 3) + 1 = 16$\n- $624 \\implies (6 \\times 4) + 2 = 24 + 2 = 26$\n\nJadi, jawaban yang tepat adalah **26** (opsi D).",
  },

  // =========================================================================
  // PAKET 3 — VARIASI RASIO, PENGELOMPOKAN & POSISI "?" BERAGAM (Soal 021–030)
  // Kunci: 021:E(4), 022:A(0), 023:C(2), 024:D(3), 025:B(1),
  //        026:A(0), 027:D(3), 028:E(4), 029:C(2), 030:B(1)
  // =========================================================================
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 4 | 2 | 20 |\n| 5 | 3 | 4 | 27 |\n| 6 | 5 | 2 | 40 |\n| 7 | 4 | 5 | ? |",
    choices: ["40", "42", "44", "46", "48"],
    answer: 4,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 + \\text{kolom } 3) \\times \\text{kolom } 2 = \\text{kolom } 4$:\n- Baris 1: $(3 + 2) \\times 4 = 5 \\times 4 = 20$\n- Baris 2: $(5 + 4) \\times 3 = 9 \\times 3 = 27$\n- Baris 3: $(6 + 2) \\times 5 = 8 \\times 5 = 40$\n- Baris 4: $(7 + 5) \\times 4 = 12 \\times 4 = 48$\n\nJadi, jawaban yang tepat adalah **48** (opsi E).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 4 | 5 | 6 |\n| 5 | 7 | 9 | 11 |\n| 14 | 23 | 34 | ? |",
    choices: ["47", "43", "45", "49", "51"],
    answer: 0,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $(\\text{baris } 1)^2 + \\text{baris } 2 = \\text{baris } 3$:\n- Kolom 1: $3^2 + 5 = 9 + 5 = 14$\n- Kolom 2: $4^2 + 7 = 16 + 7 = 23$\n- Kolom 3: $5^2 + 9 = 25 + 9 = 34$\n- Kolom 4: $6^2 + 11 = 36 + 11 = 47$\n\nJadi, jawaban yang tepat adalah **47** (opsi A).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 8 | 5 | 9 | 6 |\n| 11 | 7 | 12 | 8 |\n| 14 | 9 | 13 | 8 |\n| 15 | 10 | ? | 9 |",
    choices: ["12", "13", "14", "15", "16"],
    answer: 2,
    explanation:
      "Pada setiap baris, jumlah bilangan di sisi luar sama dengan jumlah dua bilangan di tengah ($\\text{kolom } 1 + \\text{kolom } 4 = \\text{kolom } 2 + \\text{kolom } 3$):\n- Baris 1: $8 + 6 = 14$ dan $5 + 9 = 14$\n- Baris 2: $11 + 8 = 19$ dan $7 + 12 = 19$\n- Baris 3: $14 + 8 = 22$ dan $9 + 13 = 22$\n- Baris 4: $15 + 9 = 24$, sehingga $10 + ? = 24 \\implies ? = 14$\n\nJadi, jawaban yang tepat adalah **14** (opsi C).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 16 | 4 | 12 |\n| 25 | 5 | 15 |\n| 42 | 6 | 21 |\n| 63 | 7 | ? |",
    choices: ["21", "24", "25", "27", "30"],
    answer: 3,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\div \\text{kolom } 2) \\times 3 = \\text{kolom } 3$:\n- Baris 1: $(16 \\div 4) \\times 3 = 4 \\times 3 = 12$\n- Baris 2: $(25 \\div 5) \\times 3 = 5 \\times 3 = 15$\n- Baris 3: $(42 \\div 6) \\times 3 = 7 \\times 3 = 21$\n- Baris 4: $(63 \\div 7) \\times 3 = 9 \\times 3 = 27$\n\nJadi, jawaban yang tepat adalah **27** (opsi D).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 5 | 9 | 17 |\n| 4 | 7 | 13 | 25 |\n| 5 | 9 | 17 | ? |",
    choices: ["29", "33", "35", "37", "41"],
    answer: 1,
    explanation:
      "Pada setiap baris, selisih antarkolom ke kanan selalu **dikalikan 2**:\n- Baris 1: $3 \\xrightarrow{+2} 5 \\xrightarrow{+4} 9 \\xrightarrow{+8} 17$\n- Baris 2: $4 \\xrightarrow{+3} 7 \\xrightarrow{+6} 13 \\xrightarrow{+12} 25$\n- Baris 3: $5 \\xrightarrow{+4} 9 \\xrightarrow{+8} 17 \\xrightarrow{+16} 33$\n\nJadi, jawaban yang tepat adalah **33** (opsi B).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 5 | 4 |\n| 4 | 6 | 7 |\n| 5 | 2 | 6 |\n| 16 | 19 | ? |",
    choices: ["24", "20", "22", "26", "28"],
    answer: 0,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $\\text{baris } 1 + (2 \\times \\text{baris } 2) + \\text{baris } 3 = \\text{baris } 4$:\n- Kolom 1: $3 + 2(4) + 5 = 3 + 8 + 5 = 16$\n- Kolom 2: $5 + 2(6) + 2 = 5 + 12 + 2 = 19$\n- Kolom 3: $4 + 2(7) + 6 = 4 + 14 + 6 = 24$\n\nJadi, jawaban yang tepat adalah **24** (opsi A).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 42 |\n| 4 | 32 |\n| 7 | 17 |\n| 9 | 7 |\n| 12 | ? |",
    choices: ["-14", "-12", "-10", "-8", "-3"],
    answer: 3,
    explanation:
      "Nilai menurun sebesar $5$ setiap kenaikan $n$ sebesar $1$, sesuai rumus linear $f(n) = 52 - 5n$:\n- $n = 2 \\implies 52 - 10 = 42$\n- $n = 4 \\implies 52 - 20 = 32$\n- $n = 7 \\implies 52 - 35 = 17$\n- $n = 9 \\implies 52 - 45 = 7$\n- $n = 12 \\implies 52 - 60 = -8$\n\nJadi, jawaban yang tepat adalah **-8** (opsi D).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 10 |\n| 4 | 28 |\n| 5 | 40 |\n| 7 | 70 |\n| 9 | ? |",
    choices: ["90", "96", "99", "105", "108"],
    answer: 4,
    explanation:
      "Hubungan Suku ke-$n$ dan Nilai mengikuti pola $f(n) = n(n + 3)$:\n- $n = 2 \\implies 2 \\times 5 = 10$\n- $n = 4 \\implies 4 \\times 7 = 28$\n- $n = 5 \\implies 5 \\times 8 = 40$\n- $n = 7 \\implies 7 \\times 10 = 70$\n- $n = 9 \\implies 9 \\times 12 = 108$\n\nJadi, jawaban yang tepat adalah **108** (opsi E).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 1 | 3 |\n| 2 | 10 |\n| 3 | 29 |\n| 4 | 66 |\n| 5 | ? |",
    choices: ["123", "125", "127", "129", "132"],
    answer: 2,
    explanation:
      "Nilai berasal dari pangkat tiga suku ke-$n$ ditambah $2$, yaitu $f(n) = n^3 + 2$:\n- $n = 1 \\implies 1^3 + 2 = 3$\n- $n = 2 \\implies 2^3 + 2 = 10$\n- $n = 3 \\implies 3^3 + 2 = 29$\n- $n = 4 \\implies 4^3 + 2 = 66$\n- $n = 5 \\implies 5^3 + 2 = 125 + 2 = 127$\n\nJadi, jawaban yang tepat adalah **127** (opsi C).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 124 | 12 |\n| 235 | 25 |\n| 316 | 24 |\n| 423 | 18 |\n| 534 | ? |",
    choices: ["28", "32", "34", "36", "40"],
    answer: 1,
    explanation:
      "Untuk bilangan 3 digit $\\overline{abc}$ pada kolom Suku ke-$n$, nilai dihitung dengan $(\\text{digit } 1 + \\text{digit } 2) \\times \\text{digit } 3$:\n- $124 \\implies (1 + 2) \\times 4 = 12$\n- $235 \\implies (2 + 3) \\times 5 = 25$\n- $316 \\implies (3 + 1) \\times 6 = 24$\n- $423 \\implies (4 + 2) \\times 3 = 18$\n- $534 \\implies (5 + 3) \\times 4 = 8 \\times 4 = 32$\n\nJadi, jawaban yang tepat adalah **32** (opsi B).",
  },

  // =========================================================================
  // PAKET 4 — POLA ANALITIS BERTINGKAT & MULTI-OPERASI (Soal 031–040)
  // Kunci: 031:A(0), 032:C(2), 033:E(4), 034:B(1), 035:D(3),
  //        036:C(2), 037:A(0), 038:B(1), 039:E(4), 040:D(3)
  // =========================================================================
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 6 | 5 | 7 | 8 |\n| 4 | 7 | 3 | 5 |\n| 5 | 8 | 6 | ? |\n| 19 | 27 | 15 | 29 |",
    choices: ["11", "9", "10", "12", "13"],
    answer: 0,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $(\\text{baris } 1 \\times \\text{baris } 2) - \\text{baris } 3 = \\text{baris } 4$:\n- Kolom 1: $(6 \\times 4) - 5 = 24 - 5 = 19$\n- Kolom 2: $(5 \\times 7) - 8 = 35 - 8 = 27$\n- Kolom 3: $(7 \\times 3) - 6 = 21 - 6 = 15$\n- Kolom 4: $(8 \\times 5) - ? = 29 \\implies 40 - ? = 29 \\implies ? = 11$\n\nJadi, jawaban yang tepat adalah **11** (opsi A).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 9 | 3 | 4 | 15 |\n| 12 | 4 | 5 | 28 |\n| 15 | 5 | 9 | 30 |\n| 18 | 6 | 10 | ? |",
    choices: ["42", "44", "48", "52", "54"],
    answer: 2,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 - \\text{kolom } 3) \\times \\text{kolom } 2 = \\text{kolom } 4$:\n- Baris 1: $(9 - 4) \\times 3 = 5 \\times 3 = 15$\n- Baris 2: $(12 - 5) \\times 4 = 7 \\times 4 = 28$\n- Baris 3: $(15 - 9) \\times 5 = 6 \\times 5 = 30$\n- Baris 4: $(18 - 10) \\times 6 = 8 \\times 6 = 48$\n\nJadi, jawaban yang tepat adalah **48** (opsi C).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 4 | 25 |\n| 5 | 2 | 29 |\n| 6 | 4 | ? |",
    choices: ["44", "46", "48", "50", "52"],
    answer: 4,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1)^2 + (\\text{kolom } 2)^2 = \\text{kolom } 3$:\n- Baris 1: $3^2 + 4^2 = 9 + 16 = 25$\n- Baris 2: $5^2 + 2^2 = 25 + 4 = 29$\n- Baris 3: $6^2 + 4^2 = 36 + 16 = 52$\n\nJadi, jawaban yang tepat adalah **52** (opsi E).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 6 | 8 | 10 |\n| 9 | 11 | 14 |\n| 12 | 17 | 21 |\n| 9 | 12 | ? |",
    choices: ["14", "15", "16", "17", "18"],
    answer: 1,
    explanation:
      "Baris ke-4 adalah **rata-rata** dari tiga bilangan di atasnya pada setiap kolom:\n- Kolom 1: $(6 + 9 + 12) \\div 3 = 27 \\div 3 = 9$\n- Kolom 2: $(8 + 11 + 17) \\div 3 = 36 \\div 3 = 12$\n- Kolom 3: $(10 + 14 + 21) \\div 3 = 45 \\div 3 = 15$\n\nJadi, jawaban yang tepat adalah **15** (opsi B).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 5 | 16 |\n| 4 | 7 | 33 |\n| 5 | 9 | ? |",
    choices: ["46", "50", "54", "56", "60"],
    answer: 3,
    explanation:
      "Pola bekerja **horizontal** per baris dengan selisih kuadrat $(\\text{kolom } 2)^2 - (\\text{kolom } 1)^2 = \\text{kolom } 3$:\n- Baris 1: $5^2 - 3^2 = 25 - 9 = 16$\n- Baris 2: $7^2 - 4^2 = 49 - 16 = 33$\n- Baris 3: $9^2 - 5^2 = 81 - 25 = 56$\n\nJadi, jawaban yang tepat adalah **56** (opsi D).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 4 | 6 | 5 | 19 |\n| 5 | 7 | 8 | 27 |\n| 6 | 8 | 9 | 39 |\n| 7 | ? | 11 | 45 |",
    choices: ["6", "7", "8", "9", "10"],
    answer: 2,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\times \\text{kolom } 2) - \\text{kolom } 3 = \\text{kolom } 4$:\n- Baris 1: $(4 \\times 6) - 5 = 24 - 5 = 19$\n- Baris 2: $(5 \\times 7) - 8 = 35 - 8 = 27$\n- Baris 3: $(6 \\times 8) - 9 = 48 - 9 = 39$\n- Baris 4: $(7 \\times ?) - 11 = 45 \\implies 7 \\times ? = 56 \\implies ? = 8$\n\nJadi, jawaban yang tepat adalah **8** (opsi C).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 1 | 3 |\n| 2 | 9 |\n| 3 | 19 |\n| 4 | 33 |\n| 5 | ? |",
    choices: ["51", "47", "49", "53", "55"],
    answer: 0,
    explanation:
      "Hubungan Suku ke-$n$ dengan Nilai mengikuti pola kuadrat $f(n) = 2n^2 + 1$:\n- $n = 1 \\implies 2(1)^2 + 1 = 3$\n- $n = 2 \\implies 2(2)^2 + 1 = 9$\n- $n = 3 \\implies 2(3)^2 + 1 = 19$\n- $n = 4 \\implies 2(4)^2 + 1 = 33$\n- $n = 5 \\implies 2(5)^2 + 1 = 50 + 1 = 51$\n\nJadi, jawaban yang tepat adalah **51** (opsi A).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 3 |\n| 4 | 10 |\n| 5 | 15 |\n| 7 | 28 |\n| 10 | ? |",
    choices: ["45", "55", "60", "65", "66"],
    answer: 1,
    explanation:
      "Tabel tersebut merupakan barisan **bilangan segitiga** dengan rumus $f(n) = \\frac{n(n + 1)}{2}$:\n- $n = 2 \\implies \\frac{2 \\times 3}{2} = 3$\n- $n = 4 \\implies \\frac{4 \\times 5}{2} = 10$\n- $n = 5 \\implies \\frac{5 \\times 6}{2} = 15$\n- $n = 7 \\implies \\frac{7 \\times 8}{2} = 28$\n- $n = 10 \\implies \\frac{10 \\times 11}{2} = 55$\n\nJadi, jawaban yang tepat adalah **55** (opsi B).",
  },
  {
    prompt:
      "Tentukan nilai Suku ke-n yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 3 |\n| 4 | 13 |\n| 6 | 23 |\n| 9 | 38 |\n| ? | 58 |",
    choices: ["9", "10", "11", "12", "13"],
    answer: 4,
    explanation:
      "Nilai mengikuti fungsi linear $f(n) = 5n - 7$:\n- $n = 2 \\implies 5(2) - 7 = 3$\n- $n = 4 \\implies 5(4) - 7 = 13$\n- $n = 6 \\implies 5(6) - 7 = 23$\n- $n = 9 \\implies 5(9) - 7 = 38$\n\nUntuk nilai $58$: $5n - 7 = 58 \\implies 5n = 65 \\implies n = 13$.\n\nJadi, jawaban yang tepat adalah **13** (opsi E).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 234 | 11 |\n| 315 | 15 |\n| 421 | 19 |\n| 532 | 30 |\n| 614 | ? |",
    choices: ["35", "37", "39", "41", "43"],
    answer: 3,
    explanation:
      "Untuk bilangan 3 digit $\\overline{abc}$ pada kolom Suku ke-$n$, nilai diperoleh dari $(\\text{digit } 1)^2 + \\text{digit } 2 + \\text{digit } 3$:\n- $234 \\implies 2^2 + 3 + 4 = 4 + 7 = 11$\n- $315 \\implies 3^2 + 1 + 5 = 9 + 6 = 15$\n- $421 \\implies 4^2 + 2 + 1 = 16 + 3 = 19$\n- $532 \\implies 5^2 + 3 + 2 = 25 + 5 = 30$\n- $614 \\implies 6^2 + 1 + 4 = 36 + 5 = 41$\n\nJadi, jawaban yang tepat adalah **41** (opsi D).",
  },

  // =========================================================================
  // PAKET 5 — PEMANTAPAN & TANTANGAN HOTS POLA ANGKA (Soal 041–050)
  // Kunci: 041:D(3), 042:B(1), 043:E(4), 044:A(0), 045:C(2),
  //        046:E(4), 047:A(0), 048:C(2), 049:B(1), 050:D(3)
  // =========================================================================
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 4 | 5 | 6 |\n| 6 | 6 | 8 | 9 |\n| 4 | 6 | 5 | 8 |\n| 8 | 9 | 8 | ? |",
    choices: ["9", "10", "11", "12", "14"],
    answer: 3,
    explanation:
      "Pada setiap kolom berlaku **kesetaraan hasil kali** bagian luar dan bagian dalam ($\\text{baris } 1 \\times \\text{baris } 4 = \\text{baris } 2 \\times \\text{baris } 3$):\n- Kolom 1: $3 \\times 8 = 24$ dan $6 \\times 4 = 24$\n- Kolom 2: $4 \\times 9 = 36$ dan $6 \\times 6 = 36$\n- Kolom 3: $5 \\times 8 = 40$ dan $8 \\times 5 = 40$\n- Kolom 4: $9 \\times 8 = 72$, maka $6 \\times ? = 72 \\implies ? = 12$\n\nJadi, jawaban yang tepat adalah **12** (opsi D).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 4 | 5 | 6 | 19 |\n| 5 | 8 | 7 | 27 |\n| 6 | 9 | 5 | 21 |\n| 7 | 10 | 6 | ? |",
    choices: ["30", "32", "34", "36", "38"],
    answer: 1,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\times \\text{kolom } 3) - \\text{kolom } 2 = \\text{kolom } 4$:\n- Baris 1: $(4 \\times 6) - 5 = 24 - 5 = 19$\n- Baris 2: $(5 \\times 7) - 8 = 35 - 8 = 27$\n- Baris 3: $(6 \\times 5) - 9 = 30 - 9 = 21$\n- Baris 4: $(7 \\times 6) - 10 = 42 - 10 = 32$\n\nJadi, jawaban yang tepat adalah **32** (opsi B).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 2 | 3 | 7 | 12 |\n| 3 | 5 | 10 | 17 |\n| 4 | 6 | 12 | ? |",
    choices: ["16", "17", "18", "19", "20"],
    answer: 4,
    explanation:
      "Setiap baris menggunakan pola **Fibonacci geser $+2$**: jumlahkan dua angka berurutan lalu tambah $2$ ($c_1 + c_2 + 2 = c_3$ dan $c_2 + c_3 + 2 = c_4$):\n- Baris 1: $2 + 3 + 2 = 7$, lalu $3 + 7 + 2 = 12$\n- Baris 2: $3 + 5 + 2 = 10$, lalu $5 + 10 + 2 = 17$\n- Baris 3: $4 + 6 + 2 = 12$, lalu $6 + 12 + 2 = 20$\n\nJadi, jawaban yang tepat adalah **20** (opsi E).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 15 | 3 | 11 |\n| 24 | 4 | 14 |\n| 40 | 5 | 18 |\n| 54 | 6 | ? |",
    choices: ["21", "17", "19", "23", "25"],
    answer: 0,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\div \\text{kolom } 2) + (2 \\times \\text{kolom } 2) = \\text{kolom } 3$:\n- Baris 1: $(15 \\div 3) + 2(3) = 5 + 6 = 11$\n- Baris 2: $(24 \\div 4) + 2(4) = 6 + 8 = 14$\n- Baris 3: $(40 \\div 5) + 2(5) = 8 + 10 = 18$\n- Baris 4: $(54 \\div 6) + 2(6) = 9 + 12 = 21$\n\nJadi, jawaban yang tepat adalah **21** (opsi A).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 4 | 5 | 6 |\n| 12 | 20 | 35 | 48 |\n| 7 | 9 | 12 | ? |",
    choices: ["11", "12", "14", "15", "16"],
    answer: 2,
    explanation:
      "Pola bekerja **vertikal** per kolom dengan aturan $(\\text{baris } 2 \\div \\text{baris } 1) + \\text{baris } 1 = \\text{baris } 3$:\n- Kolom 1: $(12 \\div 3) + 3 = 4 + 3 = 7$\n- Kolom 2: $(20 \\div 4) + 4 = 5 + 4 = 9$\n- Kolom 3: $(35 \\div 5) + 5 = 7 + 5 = 12$\n- Kolom 4: $(48 \\div 6) + 6 = 8 + 6 = 14$\n\nJadi, jawaban yang tepat adalah **14** (opsi C).",
  },
  {
    prompt:
      "Tentukan angka yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| 3 | 5 | 7 |\n| 4 | 6 | 14 |\n| 5 | 7 | ? |",
    choices: ["17", "19", "20", "21", "23"],
    answer: 4,
    explanation:
      "Pola bekerja **horizontal** per baris dengan aturan $(\\text{kolom } 1 \\times \\text{kolom } 2) - (\\text{kolom } 1 + \\text{kolom } 2) = \\text{kolom } 3$:\n- Baris 1: $(3 \\times 5) - (3 + 5) = 15 - 8 = 7$\n- Baris 2: $(4 \\times 6) - (4 + 6) = 24 - 10 = 14$\n- Baris 3: $(5 \\times 7) - (5 + 7) = 35 - 12 = 23$\n\nJadi, jawaban yang tepat adalah **23** (opsi E).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 1 | 2 |\n| 2 | 7 |\n| 4 | 23 |\n| 6 | 47 |\n| 8 | ? |",
    choices: ["79", "77", "80", "81", "83"],
    answer: 0,
    explanation:
      "Nilai mengikuti pola kuadrat geser $f(n) = (n + 1)^2 - 2$ (atau $n^2 + 2n - 1$):\n- $n = 1 \\implies (1 + 1)^2 - 2 = 4 - 2 = 2$\n- $n = 2 \\implies (2 + 1)^2 - 2 = 9 - 2 = 7$\n- $n = 4 \\implies (4 + 1)^2 - 2 = 25 - 2 = 23$\n- $n = 6 \\implies (6 + 1)^2 - 2 = 49 - 2 = 47$\n- $n = 8 \\implies (8 + 1)^2 - 2 = 81 - 2 = 79$\n\nJadi, jawaban yang tepat adalah **79** (opsi A).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 2 | 6 |\n| 3 | 15 |\n| 5 | 45 |\n| 6 | 66 |\n| 8 | ? |",
    choices: ["112", "116", "120", "124", "128"],
    answer: 2,
    explanation:
      "Nilai mengikuti rumus $f(n) = n(2n - 1)$:\n- $n = 2 \\implies 2(3) = 6$\n- $n = 3 \\implies 3(5) = 15$\n- $n = 5 \\implies 5(9) = 45$\n- $n = 6 \\implies 6(11) = 66$\n- $n = 8 \\implies 8(2 \\times 8 - 1) = 8 \\times 15 = 120$\n\nJadi, jawaban yang tepat adalah **120** (opsi C).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 1 | 3 |\n| 2 | 6 |\n| 3 | 11 |\n| 5 | 37 |\n| 6 | ? |",
    choices: ["68", "70", "72", "74", "76"],
    answer: 1,
    explanation:
      "Nilai mengikuti pola eksponensial $f(n) = 2^n + n$:\n- $n = 1 \\implies 2^1 + 1 = 2 + 1 = 3$\n- $n = 2 \\implies 2^2 + 2 = 4 + 2 = 6$\n- $n = 3 \\implies 2^3 + 3 = 8 + 3 = 11$\n- $n = 5 \\implies 2^5 + 5 = 32 + 5 = 37$\n- $n = 6 \\implies 2^6 + 6 = 64 + 6 = 70$\n\nJadi, jawaban yang tepat adalah **70** (opsi B).",
  },
  {
    prompt:
      "Tentukan nilai yang tepat untuk menggantikan tanda tanya (?) pada tabel berikut.\n\n| Suku ke-n | Nilai |\n| :---: | :---: |\n| 132 | 9 |\n| 243 | 20 |\n| 324 | 14 |\n| 451 | 25 |\n| 534 | ? |",
    choices: ["21", "23", "25", "27", "29"],
    answer: 3,
    explanation:
      "Untuk bilangan 3 digit $\\overline{abc}$ pada kolom Suku ke-$n$, kalikan digit pertama dengan digit kedua lalu tambahkan hasil kali digit kedua dengan digit ketiga ($a \\times b + b \\times c$):\n- $132 \\implies (1 \\times 3) + (3 \\times 2) = 3 + 6 = 9$\n- $243 \\implies (2 \\times 4) + (4 \\times 3) = 8 + 12 = 20$\n- $324 \\implies (3 \\times 2) + (2 \\times 4) = 6 + 8 = 14$\n- $451 \\implies (4 \\times 5) + (5 \\times 1) = 20 + 5 = 25$\n- $534 \\implies (5 \\times 3) + (3 \\times 4) = 15 + 12 = 27$\n\nJadi, jawaban yang tepat adalah **27** (opsi D).",
  },
];

export const POLA_ANGKA_DRILL_QUESTIONS: Question[] = polaAngkaSeeds.map(
  (seed, index) => ({
    id: `tiu-pola-angka-${String(index + 1).padStart(3, "0")}`,
    category: "TIU",
    topic: "Pola Angka",
    prompt: seed.prompt,
    choices: seed.choices.map((label, choiceIndex) => ({
      id: String.fromCharCode(97 + choiceIndex),
      label,
      score: choiceIndex === seed.answer ? 5 : 0,
    })),
    explanation: seed.explanation,
  })
);
