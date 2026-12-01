import type { Question } from "./types";

type KombinatorikaPeluangDrillSeed = {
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

const kombinatorikaPeluangSeeds: KombinatorikaPeluangDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — KAIDAH PENCACAHAN, PERMUTASI, KOMBINASI & PELUANG DASAR (Soal 01–10)
  // Kunci: 01:D(3), 02:B(1), 03:A(0), 04:E(4), 05:C(2), 06:E(4), 07:B(1), 08:D(3), 09:C(2), 10:A(0)
  // =========================================================================
  {
    prompt:
      "Dari angka-angka 1, 2, 3, 4, 5, dan 6 akan disusun bilangan terdiri atas 3 angka berbeda. Berapa banyak bilangan yang dapat dibentuk?",
    choices: ["60", "90", "108", "120", "216"],
    answer: 3,
    explanation:
      "Menggunakan kaidah pengisian tempat untuk 3 digit tanpa pengulangan:\n- Ratusan: 6 pilihan\n- Puluhan: 5 pilihan\n- Satuan: 4 pilihan\n$$\\text{Banyak bilangan} = 6 \\times 5 \\times 4 = 120$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Dari 7 calon pengurus organisasi akan dipilih seorang Ketua, seorang Sekretaris, dan seorang Bendahara (tidak ada jabatan rangkap). Berapa banyak susunan pengurus yang mungkin terbentuk?",
    choices: ["35", "210", "180", "240", "343"],
    answer: 1,
    explanation:
      "Karena jabatan berbeda (memperhatikan urutan), gunakan permutasi $P(7, 3)$:\n$$P(7, 3) = 7 \\times 6 \\times 5 = 210$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Sebuah instansi akan membentuk tim delegasi yang terdiri atas 3 orang dari 8 pegawai yang memenuhi syarat. Berapa banyak cara memilih tim delegasi tersebut?",
    choices: ["56", "48", "64", "72", "336"],
    answer: 0,
    explanation:
      "Karena pemilihan anggota tim tidak memperhatikan urutan, gunakan kombinasi $C(8, 3)$:\n$$C(8, 3) = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Dua buah dadu bersisi enam dilempar secara bersamaan satu kali. Berapakah peluang munculnya jumlah mata dadu sama dengan 8?",
    choices: [
      "$\\frac{1}{12}$",
      "$\\frac{1}{9}$",
      "$\\frac{1}{6}$",
      "$\\frac{7}{36}$",
      "$\\frac{5}{36}$",
    ],
    answer: 4,
    explanation:
      "Banyak titik sampel lemparan dua dadu adalah $n(S) = 6 \\times 6 = 36$.\nKejadian jumlah mata dadu 8 adalah $\\{(2,6), (3,5), (4,4), (5,3), (6,2)\\}$, sehingga $n(A) = 5$.\n$$P(A) = \\frac{5}{36}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Tiga buah koin uang logam seimbang dilemparkan bersamaan satu kali. Berapakah peluang munculnya tepat 2 sisi Gambar dan 1 sisi Angka?",
    choices: [
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
    ],
    answer: 2,
    explanation:
      "Total ruang sampel 3 koin $= 2^3 = 8$.\nKemungkinan muncul 2 Gambar dan 1 Angka adalah $\\{\\text{GGA}, \\text{GAG}, \\text{AGG}\\}$ (sebanyak $C(3,2) = 3$ hasil).\n$$P(A) = \\frac{3}{8}$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Sebuah dadu bersisi enam dilempar sebanyak 120 kali. Berapakah frekuensi harapan munculnya mata dadu bilangan prima?",
    choices: ["20 kali", "30 kali", "40 kali", "50 kali", "60 kali"],
    answer: 4,
    explanation:
      "Bilangan prima pada dadu adalah $\\{2, 3, 5\\}$, sehingga peluangnya $P = \\frac{3}{6} = \\frac{1}{2}$.\n$$F_h = P \\times N = \\frac{1}{2} \\times 120 = 60\\text{ kali}$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah kotak berisi 5 bola merah dan 3 bola biru. Diambil 1 bola secara acak dari kotak tersebut.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Peluang terambilnya 1 bola biru | $0{,}4$ |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 1,
    explanation:
      "Peluang terambilnya bola biru:\n$$P = \\frac{3}{5 + 3} = \\frac{3}{8} = 0{,}375$$\nKarena $P = 0{,}375 < Q = 0{,}4$, maka opsi B benar.",
  },
  {
    prompt:
      "Perhatikan ketiga nilai banyaknya cara penyusunan/pemilihan berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Banyak cara memilih 2 perwakilan dari 6 siswa | Banyak susunan antrean lurus dari 4 orang berbeda | Banyak jabat tangan yang terjadi jika 7 orang saling berjabat tangan satu sama lain sekali |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$Q < R < P$",
      "$R < P < Q$",
      "$P < R < Q$",
      "$Q < P < R$",
    ],
    answer: 3,
    explanation:
      "Hitung nilai masing-masing kuantitas:\n- $P = C(6, 2) = \\frac{6 \\times 5}{2} = 15$\n- $Q = 4! = 4 \\times 3 \\times 2 \\times 1 = 24$\n- $R = C(7, 2) = \\frac{7 \\times 6}{2} = 21$\nUrutannya adalah $15 < 21 < 24$, yaitu $P < R < Q$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Di dalam sebuah kantong hanya terdapat bola berwarna merah dan putih. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola merah?\n\n(1) Banyak bola merah di dalam kantong ada 6 buah.\n(2) Banyak bola putih di dalam kantong ada 4 buah.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "- Pernyataan (1) saja tidak cukup karena total seluruh bola (jumlah bola putih) belum diketahui.\n- Pernyataan (2) saja tidak cukup karena jumlah bola merah belum diketahui.\n- Bersama-sama: peluang terambil merah $= \\frac{6}{6 + 4} = \\frac{3}{5}$.\nJadi, opsi C benar.",
  },
  {
    prompt:
      "Dari sekelompok peserta pelatihan yang terdiri atas pria dan wanita, akan dipilih 1 peserta secara acak. Berapakah peluang terpilihnya peserta wanita?\n\n(1) Perbandingan banyak peserta pria dan wanita adalah 3 : 2.\n(2) Selisih banyak peserta pria dan wanita adalah 10 orang.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: peluang terpilih wanita $= \\frac{2}{3 + 2} = \\frac{2}{5}$.\n- Pernyataan (2) SAJA tidak cukup karena selisih tidak menentukan total maupun rasio pria dan wanita.\nJadi, opsi A benar.",
  },

  // =========================================================================
  // PAKET 2 — PERMUTASI KHUSUS, PELUANG MAJEMUK & HOTS TIU (Soal 11–20)
  // Kunci: 11:C(2), 12:A(0), 13:D(3), 14:B(1), 15:E(4), 16:A(0), 17:C(2), 18:D(3), 19:B(1), 20:E(4)
  // =========================================================================
  {
    prompt:
      "Berapa banyak susunan huruf yang berbeda yang dapat dibentuk dari semua huruf pada kata SELASA?",
    choices: ["90", "120", "180", "360", "720"],
    answer: 2,
    explanation:
      "Kata SELASA terdiri atas 6 huruf, dengan unsur yang sama: huruf S ada 2 dan huruf A ada 2.\n$$\\text{Banyak susunan} = \\frac{6!}{2! \\cdot 2!} = \\frac{720}{4} = 180$$\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Enam orang pengurus akan duduk mengelilingi sebuah meja bundar. Jika Ketua dan Wakil Ketua harus selalu duduk berdampingan, berapa banyak susunan tempat duduk yang berbeda?",
    choices: ["48", "24", "60", "96", "120"],
    answer: 0,
    explanation:
      "Karena Ketua dan Wakil Ketua selalu berdampingan, keduanya diikat menjadi 1 unit, sehingga ada $5$ unit yang duduk melingkar.\nMenggunakan permutasi siklis dan urutan internal 2 orang tersebut:\n$$\\text{Banyak cara} = (5 - 1)! \\times 2! = 24 \\times 2 = 48$$\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Sebuah tim kerja beranggotakan 4 orang yang terdiri atas 2 pria dan 2 wanita akan dibentuk dari 5 kandidat pria dan 4 kandidat wanita. Berapa banyak susunan tim berbeda yang dapat dibentuk?",
    choices: ["36", "48", "54", "60", "72"],
    answer: 3,
    explanation:
      "Pilih 2 pria dari 5 pria dan 2 wanita dari 4 wanita:\n$$C(5, 2) \\times C(4, 2) = 10 \\times 6 = 60$$\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Sebuah kotak berisi 4 bola merah dan 6 bola putih. Jika diambil 2 bola secara acak sekaligus, berapakah peluang terambilnya kedua bola berwarna merah?",
    choices: [
      "$\\frac{1}{15}$",
      "$\\frac{2}{15}$",
      "$\\frac{4}{15}$",
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
    ],
    answer: 1,
    explanation:
      "Banyak cara mengambil 2 bola dari 10 bola $= C(10, 2) = 45$, sedangkan banyak cara mengambil 2 bola merah dari 4 bola merah $= C(4, 2) = 6$.\n$$P(\\text{2 merah}) = \\frac{6}{45} = \\frac{2}{15}$$\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Peluang Andi lulus seleksi adalah 0,7 dan peluang Budi lulus seleksi adalah 0,8 (keduanya saling bebas). Berapakah peluang paling sedikit satu di antara mereka lulus seleksi?",
    choices: ["0,56", "0,75", "0,86", "0,90", "0,94"],
    answer: 4,
    explanation:
      "Gunakan komplemen (tidak ada yang lulus berarti keduanya gagal):\n- $P(\\text{Andi gagal}) = 1 - 0{,}7 = 0{,}3$\n- $P(\\text{Budi gagal}) = 1 - 0{,}8 = 0{,}2$\n$$P(\\text{minimal 1 lulus}) = 1 - (0{,}3 \\times 0{,}2) = 1 - 0{,}06 = 0{,}94$$\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Dari angka 1, 2, 3, 4, dan 5 disusun bilangan 3 angka yang tidak boleh berulang. Perhatikan pernyataan berikut:\n(1) Banyak seluruh bilangan 3 angka berbeda yang terbentuk adalah 60 bilangan.\n(2) Banyak bilangan genap yang terbentuk adalah 24 bilangan.\n(3) Banyak bilangan yang nilainya lebih dari 300 adalah 36 bilangan.\n(4) Jika dipilih satu bilangan secara acak, peluang terpilih bilangan ganjil adalah $\\frac{2}{5}$.\n\nPernyataan yang benar adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 0,
    explanation:
      "- (1) Benar: $5 \\times 4 \\times 3 = 60$ bilangan.\n- (2) Benar: satuan genap $\\{2, 4\\}$ (2 pilihan) $\\implies 4 \\times 3 \\times 2 = 24$ bilangan.\n- (3) Benar: ratusan $\\{3, 4, 5\\}$ (3 pilihan) $\\implies 3 \\times 4 \\times 3 = 36$ bilangan.\n- (4) Salah: bilangan ganjil ada $60 - 24 = 36$, sehingga peluangnya $\\frac{36}{60} = \\frac{3}{5}$.\nJadi, pernyataan yang benar adalah (1), (2), dan (3) (opsi A).",
  },
  {
    prompt:
      "Diketahui terdapat 5 siswa yang siap ditugaskan dalam kegiatan sekolah.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Banyak cara memilih 2 siswa sebagai perwakilan lomba | Banyak cara memilih 3 siswa sebagai tim piket |\n\nManakah hubungan yang benar antara kuantitas $P$ dan $Q$?",
    choices: [
      "$P > Q$",
      "$P < Q$",
      "$P = Q$",
      "$P = 2Q$",
      "Hubungan $P$ dan $Q$ tidak dapat ditentukan.",
    ],
    answer: 2,
    explanation:
      "Menggunakan sifat kombinasi $C(n, r) = C(n, n - r)$:\n- $P = C(5, 2) = \\frac{5 \\times 4}{2} = 10$\n- $Q = C(5, 3) = \\frac{5 \\times 4}{2} = 10$\nMaka $P = Q$. Jadi, opsi C benar.",
  },
  {
    prompt:
      "Pada pelemparan dua buah dadu bersisi enam secara bersamaan, perhatikan nilai peluang tiga kejadian berikut:\n\n| Kuantitas $P$ | Kuantitas $Q$ | Kuantitas $R$ |\n| :---: | :---: | :---: |\n| Peluang muncul jumlah kedua mata dadu sama dengan 7 | Peluang muncul kedua mata dadu kembar (sama) | Peluang muncul jumlah kedua mata dadu sama dengan 10 |\n\nManakah urutan hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P = Q = R$",
      "$P < Q < R$",
      "$P = Q < R$",
      "$R < P = Q$",
      "$Q < R < P$",
    ],
    answer: 3,
    explanation:
      "Hitung titik sampel dari $n(S) = 36$:\n- Jumlah 7: $\\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\} \\implies P = \\frac{6}{36}$.\n- Kembar: $\\{(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)\\} \\implies Q = \\frac{6}{36}$.\n- Jumlah 10: $\\{(4,6),(5,5),(6,4)\\} \\implies R = \\frac{3}{36}$.\nDiperoleh $R < P = Q$. Jadi, opsi D benar.",
  },
  {
    prompt:
      "Sebuah kotak berisi total 12 bola yang hanya terdiri atas bola kuning dan bola hijau. Jika diambil 2 bola secara acak sekaligus, berapakah peluang kedua bola yang terambil berwarna kuning?\n\n(1) Banyak bola kuning lebih banyak daripada banyak bola hijau.\n(2) Jika diambil 1 bola secara acak, peluang terambilnya bola hijau adalah $\\frac{1}{3}$.",
    choices: KD_CHOICES,
    answer: 1,
    explanation:
      "- Pernyataan (1) saja tidak cukup karena masih ada beberapa kemungkinan pasangan (misalnya 7 kuning dan 5 hijau, 8 kuning dan 4 hijau, dst.).\n- Pernyataan (2) SAJA cukup: banyak bola hijau $= \\frac{1}{3} \\times 12 = 4$, sehingga bola kuning $= 8$. Peluang 2 bola kuning $= \\frac{C(8,2)}{C(12,2)} = \\frac{28}{66} = \\frac{14}{33}$.\nJadi, opsi B benar.",
  },
  {
    prompt:
      "Seorang peserta mengikuti tes tahap A dan tes tahap B. Berapakah peluang peserta tersebut lulus pada kedua tahap tes?\n\n(1) Peluang peserta tersebut lulus tes tahap A adalah $0{,}6$.\n(2) Peluang peserta tersebut lulus tes tahap B adalah $0{,}5$.",
    choices: KD_CHOICES,
    answer: 4,
    explanation:
      "Untuk menghitung $P(A \\cap B)$ diperlukan informasi apakah kelulusan tahap A dan tahap B saling bebas (atau diketahui peluang gabungannya / bersyaratnya). Karena tidak ada keterangan hubungan kedua kejadian, peluang lulus keduanya tidak dapat ditentukan secara tunggal.\nJadi, opsi E benar.",
  },
];

export const KOMBINATORIKA_PELUANG_DRILL_QUESTIONS: Question[] = kombinatorikaPeluangSeeds.map((seed, index) => ({
  id: `tiu-kombinatorika-dan-peluang-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Kombinatorika & Peluang",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
