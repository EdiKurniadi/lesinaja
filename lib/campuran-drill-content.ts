import type { Question } from "./types";

type CampuranDrillSeed = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
  hints: string[];
};

const KD_CHOICES = [
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
  "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
  "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
  "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
];

const campuranSeeds: CampuranDrillSeed[] = [
  // 1. Aritmatika Sosial — Diskon Bertingkat
  {
    prompt:
      "Sebuah toko elektronik memberikan diskon bertingkat sebesar 20% + 10% untuk pembelian sebuah tablet. Jika harga yang harus dibayar pembeli setelah kedua diskon tersebut adalah Rp2.160.000, berapakah harga awal tablet sebelum diskon?",
    choices: [
      "Rp2.800.000",
      "Rp3.000.000",
      "Rp3.085.000",
      "Rp3.150.000",
      "Rp3.200.000",
    ],
    answer: 1,
    explanation:
      "Diskon bertingkat 20% + 10% berarti pembeli membayar $80\\%$ dari harga awal, lalu membayar $90\\%$ dari harga tersebut:\n$$\\text{Harga bayar} = 0{,}8 \\times 0{,}9 \\times H = 0{,}72H$$\n$$H = \\frac{\\text{Rp2.160.000}}{0{,}72} = \\text{Rp3.000.000}$$\nJadi, jawaban yang tepat adalah opsi B.",
    hints: [
      "Diskon bertingkat 20% + 10% tidak sama dengan diskon 30%. Diskon kedua dikenakan pada harga setelah diskon pertama.",
      "Jika harga awal dimisalkan $H$, setelah diskon 20% pembeli membayar $80\\%$ atau $0{,}8H$.",
      "Setelah diskon tambahan 10%, pembeli membayar $90\\%$ dari harga sebelumnya, sehingga harga bayar $= 0{,}8 \\times 0{,}9 \\times H = 0{,}72H$.",
      "Selesaikan persamaan $0{,}72H = \\text{Rp2.160.000}$ untuk menemukan nilai $H$.",
    ],
  },

  // 2. Aritmatika Sosial — Bruto, Neto, Tara & Untung
  {
    prompt:
      "Seorang pedagang membeli 2 karung beras dengan harga seluruhnya Rp1.200.000. Pada setiap karung tertera bruto 50 kg dan tara 4%. Jika pedagang tersebut menjual seluruh beras dengan harga Rp16.000 per kg, berapakah persentase keuntungan yang diperolehnya?",
    choices: ["24%", "26%", "28%", "30%", "32%"],
    answer: 2,
    explanation:
      "Tara per karung $= 4\\% \\times 50\\text{ kg} = 2\\text{ kg}$, sehingga neto per karung $= 50 - 2 = 48\\text{ kg}$.\nTotal neto 2 karung $= 2 \\times 48 = 96\\text{ kg}$.\n$$\\text{Harga jual} = 96 \\times \\text{Rp16.000} = \\text{Rp1.536.000}$$\n$$\\text{Untung} = \\text{Rp1.536.000} - \\text{Rp1.200.000} = \\text{Rp336.000}$$\n$$\\text{Persentase untung} = \\frac{336.000}{1.200.000} \\times 100\\% = 28\\%$$\nJadi, jawaban yang tepat adalah opsi C.",
    hints: [
      "Ingat hubungan $\\text{Neto} = \\text{Bruto} - \\text{Tara}$. Beras yang dijual adalah berat bersihnya (neto).",
      "Hitung tara 1 karung ($4\\% \\times 50\\text{ kg}$), kurangkan dari bruto untuk mendapat neto 1 karung, lalu kalikan 2 untuk total neto 2 karung.",
      "Hitung total pendapatan penjualan dengan mengalikan total neto (dalam kg) dengan Rp16.000, lalu cari besar keuntungannya ($\\text{Harga Jual} - \\text{Harga Beli}$).",
      "Hitung persentase untung dengan rumus $\\frac{\\text{Untung}}{\\text{Harga Beli}} \\times 100\\%$.",
    ],
  },

  // 3. Aritmatika Sosial — Perbandingan X dan Y (Bunga Tunggal)
  {
    prompt:
      "Rina menabung di bank sebesar Rp6.000.000 dengan suku bunga tunggal 8% per tahun. Setelah $X$ bulan, jumlah tabungan Rina menjadi Rp6.360.000. Jika $Y = 8$, manakah hubungan yang benar antara kuantitas $X$ dan $Y$ berdasarkan informasi yang diberikan?",
    choices: [
      "Kuantitas $X$ lebih besar daripada kuantitas $Y$.",
      "Kuantitas $X$ lebih kecil daripada kuantitas $Y$.",
      "Kuantitas $X$ sama dengan kuantitas $Y$.",
      "$X = 2Y$",
      "Informasi yang diberikan tidak cukup untuk memutuskan hubungan antara kuantitas $X$ dan $Y$.",
    ],
    answer: 0,
    explanation:
      "Total bunga yang diterima Rina $= \\text{Rp6.360.000} - \\text{Rp6.000.000} = \\text{Rp360.000}$.\n$$\\text{Bunga per bulan} = \\frac{8\\%}{12} \\times \\text{Rp6.000.000} = \\text{Rp40.000}$$\nLama menabung $X = \\frac{360.000}{40.000} = 9\\text{ bulan}$. Karena $X = 9$ dan $Y = 8$, maka $X > Y$. Jadi, opsi A benar.",
    hints: [
      "Cari terlebih dahulu besar total bunga yang diterima Rina dari selisih tabungan akhir dan tabungan awal.",
      "Hitung bunga per bulan langsung dengan rumus: $\\text{Bunga per bulan} = \\frac{\\text{Persentase Bunga per Tahun}}{12} \\times \\text{Modal Awal}$.",
      "Substitusikan persentase bunga 8% dan modal awal Rp6.000.000 ke rumus tersebut untuk menemukan besar bunga tiap bulannya.",
      "Bagi total bunga yang diterima Rina dengan bunga per bulan untuk mendapatkan nilai $X$, lalu bandingkan dengan $Y = 8$.",
    ],
  },

  // 4. Aritmatika Sosial — Rugi ke Untung
  {
    prompt:
      "Sebuah sepeda motor bekas dijual dengan harga Rp14.700.000 sehingga pemiliknya mengalami kerugian sebesar 30%. Jika pemilik ingin mendapatkan keuntungan sebesar 5%, pada harga berapakah sepeda motor tersebut harus dijual?",
    choices: [
      "Rp21.500.000",
      "Rp22.000.000",
      "Rp22.050.000",
      "Rp22.500.000",
      "Rp23.100.000",
    ],
    answer: 2,
    explanation:
      "Rugi 30% berarti harga jual sama dengan $70\\%$ dari harga beli:\n$$H_b = \\frac{\\text{Rp14.700.000}}{0{,}7} = \\text{Rp21.000.000}$$\nUntuk memperoleh untung 5%, harga jual baru harus sebesar $105\\%$ dari harga beli:\n$$H_j = 105\\% \\times \\text{Rp21.000.000} = \\text{Rp22.050.000}$$\nJadi, jawaban yang tepat adalah opsi C.",
    hints: [
      "Kerugian 30% berarti harga jual tersebut setara dengan $100\\% - 30\\% = 70\\%$ dari harga beli awal.",
      "Cari harga beli ($H_b$) dari persamaan $70\\% \\times H_b = \\text{Rp14.700.000}$.",
      "Target untung 5% berarti harga jual baru harus sebesar $105\\%$ dari harga beli ($H_b$).",
      "Kalikan harga beli yang sudah ditemukan dengan $1{,}05$ (atau tambahkan $5\\%$ dari harga beli ke harga beli).",
    ],
  },

  // 5. Aritmatika Sosial — Angsuran Kredit
  {
    prompt:
      "Budi membeli sebuah kulkas secara kredit dengan harga tunai Rp4.500.000. Ia membayar uang muka sebesar Rp900.000, sedangkan sisanya diangsur selama 12 bulan dengan bunga tunggal 10% per tahun dari sisa pinjaman. Berapakah besar angsuran yang harus dibayar Budi setiap bulannya?",
    choices: [
      "Rp280.000",
      "Rp300.000",
      "Rp310.000",
      "Rp320.000",
      "Rp330.000",
    ],
    answer: 4,
    explanation:
      "Sisa pinjaman $= \\text{Rp4.500.000} - \\text{Rp900.000} = \\text{Rp3.600.000}$.\nKarena lama angsuran 12 bulan (1 tahun) dengan bunga 10% per tahun, total yang harus diangsur adalah $110\\%$ dari sisa pinjaman:\n$$\\text{Total angsuran} = 110\\% \\times \\text{Rp3.600.000} = \\text{Rp3.960.000}$$\n$$\\text{Angsuran per bulan} = \\frac{\\text{Rp3.960.000}}{12} = \\text{Rp330.000}$$\nJadi, jawaban yang tepat adalah opsi E.",
    hints: [
      "Tentukan terlebih dahulu besar sisa pinjaman dengan mengurangi harga tunai dengan uang muka.",
      "Karena lama angsuran 12 bulan (tepat 1 tahun) dengan bunga 10% per tahun, total yang harus diangsur selama 12 bulan adalah $100\\% + 10\\% = 110\\%$ dari sisa pinjaman.",
      "Hitung total yang harus diangsur dengan mengalikan $110\\%$ (atau $\\frac{110}{100}$) dengan sisa pinjaman tersebut.",
      "Bagi total yang harus diangsur dengan 12 bulan untuk mendapatkan besar angsuran setiap bulannya.",
    ],
  },

  // 6. Perbandingan — Berbalik Nilai (Proyek Terhenti / Poin Kerja)
  {
    prompt:
      "Suatu proyek pembangunan jalan direncanakan selesai dalam waktu 30 hari oleh 24 pekerja. Setelah dikerjakan selama 10 hari, proyek terpaksa dihentikan selama 4 hari karena cuaca buruk. Agar proyek tetap selesai tepat waktu sesuai rencana awal, berapa banyak pekerja tambahan yang dibutuhkan?",
    choices: ["4 orang", "6 orang", "8 orang", "10 orang", "12 orang"],
    answer: 1,
    explanation:
      "Total poin rencana $= 30 \\times 24 = 720$ poin.\nPoin yang sudah selesai dalam 10 hari $= 10 \\times 24 = 240$ poin, sehingga sisa poin $= 720 - 240 = 480$ poin.\nSisa hari efektif $= 30 - 10 - 4 = 16$ hari.\nTotal pekerja dibutuhkan $= \\frac{480}{16} = 30$ orang, sehingga pekerja tambahan $= 30 - 24 = 6$ orang.\nJadi, jawaban yang tepat adalah opsi B.",
    hints: [
      "Gunakan konsep poin kerja: anggap 1 orang bekerja selama 1 hari menghasilkan 1 poin pekerjaan.",
      "Hitung total poin yang dibutuhkan proyek sesuai rencana awal dengan mengalikan jumlah hari rencana dan jumlah pekerja awal ($\\text{Hari} \\times \\text{Pekerja}$).",
      "Hitung poin yang sudah dikerjakan selama 10 hari pertama ($10 \\times 24$), lalu kurangkan dari total poin rencana untuk mendapat sisa poin yang belum selesai.",
      "Tentukan sisa hari efektif yang tersisa ($30 - 10 - 4$), lalu bagi sisa poin dengan sisa hari efektif untuk mengetahui total pekerja yang dibutuhkan.",
      "Karena yang ditanyakan adalah pekerja tambahan, kurangkan total pekerja yang dibutuhkan dengan jumlah pekerja awal (24 orang).",
    ],
  },

  // 7. Perbandingan — Bertingkat 3 Besaran
  {
    prompt:
      "Perbandingan uang Andi dan Budi adalah 3 : 4, sedangkan perbandingan uang Budi dan Citra adalah 6 : 5. Jika selisih uang Andi dan Citra adalah Rp120.000, berapakah jumlah uang mereka bertiga?",
    choices: [
      "Rp3.480.000",
      "Rp3.600.000",
      "Rp3.720.000",
      "Rp3.840.000",
      "Rp3.960.000",
    ],
    answer: 2,
    explanation:
      "Samakan bagian Budi (KPK dari 4 dan 6 adalah 12), sehingga diperoleh perbandingan $\\text{Andi} : \\text{Budi} : \\text{Citra} = 9 : 12 : 10$.\nMisalkan uang mereka berturut-turut $9x$, $12x$, dan $10x$.\nSelisih uang Andi dan Citra: $10x - 9x = 120.000 \\Rightarrow x = \\text{Rp120.000}$.\nJumlah uang mereka bertiga $= 9x + 12x + 10x = 31x = 31 \\times \\text{Rp120.000} = \\text{Rp3.720.000}$.\nJadi, jawaban yang tepat adalah opsi C.",
    hints: [
      "Satukan kedua perbandingan dengan menyamakan angka perbandingan milik Budi (gunakan KPK dari 4 dan 6, yaitu 12).",
      "Setelah disamakan, kamu akan memperoleh perbandingan bertingkat $\\text{Andi} : \\text{Budi} : \\text{Citra} = 9 : 12 : 10$.",
      "Karena perbandingannya $9 : 12 : 10$, misalkan nilai uang sebenarnya masing-masing adalah $9x$, $12x$, dan $10x$. Gunakan info selisih uang Andi dan Citra ($10x - 9x = 120.000$) untuk menemukan nilai $x$.",
      "Jumlah uang mereka bertiga adalah $9x + 12x + 10x = 31x$. Substitusikan nilai $x$ yang sudah kamu peroleh untuk mendapatkan total uangnya.",
    ],
  },

  // 8. Perbandingan — 3 Variabel (Mesin, Jam, Lembar)
  {
    prompt:
      "Sebanyak 6 mesin cetak mampu mencetak 1.800 lembar brosur dalam waktu 2 jam. Jika hanya ada 4 mesin cetak yang beroperasi, berapa lama waktu yang dibutuhkan untuk mencetak 3.000 lembar brosur?",
    choices: ["3 jam", "4 jam", "4,5 jam", "5 jam", "6 jam"],
    answer: 3,
    explanation:
      "Dari 6 mesin dan 2 jam menghasilkan 1.800 lembar, kapasitas 1 mesin dalam 1 jam adalah:\n$$\\frac{1.800}{6 \\times 2} = 150\\text{ lembar/jam}$$\nKapasitas 4 mesin dalam 1 jam $= 4 \\times 150 = 600$ lembar.\nWaktu untuk mencetak 3.000 lembar $= \\frac{3.000}{600} = 5\\text{ jam}$.\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Tuliskan informasi awal dalam bentuk: 6 mesin & 2 jam -> 1.800 lembar.",
      "Ubah dulu menjadi satuan 1 mesin & 1 jam dengan cara membagi 1.800 lembar dengan 6 (banyak mesin) dan 2 (banyak jam) untuk mengetahui hasil cetak 1 mesin dalam 1 jam.",
      "Dari hasil 1 mesin & 1 jam, kalikan dengan 4 untuk mengetahui hasil cetak 4 mesin & 1 jam.",
      "Sesuaikan dengan target soal (4 mesin & ... jam -> 3.000 lembar) dengan membagi 3.000 lembar dengan hasil cetak 4 mesin dalam 1 jam.",
    ],
  },

  // 9. Perbandingan — Senilai (Produksi Kue)
  {
    prompt:
      "Sebuah usaha rumahan mampu memproduksi 330 kue dalam waktu 18 hari dengan kecepatan produksi yang konstan. Berapa banyak kue yang dapat dihasilkan dalam waktu 30 hari?",
    choices: ["500 kue", "520 kue", "540 kue", "550 kue", "560 kue"],
    answer: 3,
    explanation:
      "Dengan perbandingan senilai:\n$$\\frac{18}{30} = \\frac{330}{x} \\Rightarrow \\frac{3}{5} = \\frac{330}{x}$$\n$$3x = 5 \\times 330 \\Rightarrow x = 5 \\times 110 = 550\\text{ kue}$$\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Semakin banyak hari kerja, semakin banyak pula kue yang dihasilkan — ini adalah perbandingan senilai.",
      "Susun perbandingannya: 18 hari -> 330 kue dan 30 hari -> $x$ kue, lalu kamu bisa menyelesaikannya dengan cara kali silang.",
      "Sebelum dikalikan langsung, sederhanakan dahulu perbandingan hari ($\\frac{18}{30}$) agar angkanya lebih kecil dan mudah dihitung.",
      "Lanjutkan proses kali silang tersebut untuk mendapatkan nilai $x$ (jumlah kue dalam 30 hari).",
    ],
  },

  // 10. Perbandingan — Kecukupan Data (Perbandingan Senilai)
  {
    prompt:
      "Sebuah mobil melaju dengan konsumsi bahan bakar yang konstan. Berapa liter bahan bakar yang dibutuhkan mobil tersebut untuk menempuh jarak 240 km?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Untuk menempuh jarak 60 km, mobil tersebut menghabiskan 5 liter bahan bakar.\n(2) Harga bahan bakar Rp10.000 per liter dan total biaya bahan bakar untuk menempuh 240 km adalah Rp200.000.",
    choices: KD_CHOICES,
    answer: 3,
    explanation:
      "- Pernyataan (1) SAJA cukup: dengan perbandingan senilai, $\\frac{240}{60} \\times 5 = 20\\text{ liter}$.\n- Pernyataan (2) SAJA cukup: $\\text{Kebutuhan BBM} = \\frac{\\text{Rp200.000}}{\\text{Rp10.000/liter}} = 20\\text{ liter}$.\nKarena masing-masing pernyataan saja cukup, jawaban yang tepat adalah opsi D.",
    hints: [
      "Pada soal kecukupan data, ujilah pernyataan (1) secara terpisah terlebih dahulu, lalu uji pernyataan (2) secara terpisah tanpa mencampurnya.",
      "Cek pernyataan (1): diketahui rasio konsumsi (60 km butuh 5 liter) dan konsumsi konstan. Apakah perbandingan senilai bisa langsung menentukan kebutuhan untuk 240 km?",
      "Cek pernyataan (2): diketahui harga per liter dan total biaya untuk jarak 240 km. Apakah total biaya dibagi harga per liter langsung menghasilkan jumlah liter yang dicari?",
      "Tentukan opsi berdasarkan hasil pengujian masing-masing pernyataan tersebut.",
    ],
  },

  // 11. Pemodelan Usia — Sistem Persamaan
  {
    prompt:
      "Lima tahun yang lalu, usia ayah sama dengan 4 kali usia anaknya. Jika jumlah usia mereka sekarang adalah 55 tahun, berapakah usia anak tersebut sekarang?",
    choices: ["12 tahun", "14 tahun", "15 tahun", "16 tahun", "18 tahun"],
    answer: 1,
    explanation:
      "Misalkan usia ayah $= A$ dan usia anak $= B$.\nDiketahui $A + B = 55 \\Rightarrow A = 55 - B$, dan $A - 5 = 4(B - 5)$.\nSubstitusikan $A$: $(55 - B) - 5 = 4B - 20 \\Rightarrow 50 - B = 4B - 20 \\Rightarrow 5B = 70 \\Rightarrow B = 14\\text{ tahun}$.\nJadi, jawaban yang tepat adalah opsi B.",
    hints: [
      "Misalkan usia ayah sekarang $= A$ dan usia anak sekarang $= B$.",
      "Ubah kalimat pertama (5 tahun lalu usia ayah 4 kali usia anak) menjadi persamaan: $A - 5 = 4(B - 5)$.",
      "Ubah kalimat kedua menjadi persamaan: $A + B = 55$, sehingga $A = 55 - B$.",
      "Substitusikan $A = 55 - B$ ke persamaan pertama untuk mencari nilai $B$.",
    ],
  },

  // 12. Pemodelan Usia — Perbandingan Usia
  {
    prompt:
      "Perbandingan usia Dika dan Eka saat ini adalah 5 : 7. Enam tahun yang akan datang, perbandingan usia mereka menjadi 3 : 4. Berapakah selisih usia Dika dan Eka?",
    choices: ["6 tahun", "8 tahun", "10 tahun", "12 tahun", "14 tahun"],
    answer: 3,
    explanation:
      "Misalkan usia Dika dan Eka saat ini adalah $5x$ dan $7x$. Enam tahun lagi:\n$$\\frac{5x + 6}{7x + 6} = \\frac{3}{4} \\Rightarrow 20x + 24 = 21x + 18 \\Rightarrow x = 6$$\nSelisih usia Dika dan Eka $= 7x - 5x = 2x = 2(6) = 12\\text{ tahun}$.\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Misalkan usia Dika dan Eka saat ini adalah $5x$ dan $7x$.",
      "Enam tahun yang akan datang, usia mereka masing-masing menjadi $5x + 6$ dan $7x + 6$.",
      "Susun persamaan perbandingan $\\frac{5x + 6}{7x + 6} = \\frac{3}{4}$, lalu kalikan silang untuk menemukan nilai $x$.",
      "Selisih usia mereka adalah $7x - 5x = 2x$. Substitusikan nilai $x$ yang kamu peroleh.",
    ],
  },

  // 13. Pemodelan Usia — Kecukupan Data
  {
    prompt:
      "Berapakah usia Raka saat ini?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Tiga tahun yang lalu, usia Raka adalah 15 tahun.\n(2) Usia Raka saat ini 4 tahun lebih tua daripada usia adiknya.",
    choices: KD_CHOICES,
    answer: 0,
    explanation:
      "- Pernyataan (1) SAJA cukup: $R - 3 = 15 \\Rightarrow R = 18\\text{ tahun}$.\n- Pernyataan (2) SAJA tidak cukup: $R = \\text{Usia Adik} + 4$, sedangkan usia adiknya tidak diketahui.\nJadi, jawaban yang tepat adalah opsi A.",
    hints: [
      "Misalkan usia Raka saat ini adalah $R$. Uji pernyataan (1) dan (2) secara terpisah.",
      "Dari pernyataan (1), terbentuk persamaan satu variabel: $R - 3 = 15$. Apakah nilai $R$ bisa langsung ditentukan?",
      "Dari pernyataan (2), terbentuk $R = \\text{Usia Adik} + 4$. Apakah usia adiknya diketahui pada soal atau pada pernyataan (2)?",
      "Tentukan opsi berdasarkan hasil pengujian masing-masing pernyataan tersebut.",
    ],
  },

  // 14. Pemodelan Usia — Perbandingan P dan Q
  {
    prompt:
      "Ketika Ibu melahirkan Sinta, usia Ibu adalah 26 tahun. Diketahui Sinta lahir pada tahun 2005.\n\n| Kuantitas $P$ | Kuantitas $Q$ |\n| :---: | :---: |\n| Tahun ketika jumlah usia Ibu dan Sinta tepat 60 tahun | 2024 |\n\nBerdasarkan informasi yang diberikan, manakah hubungan antara kuantitas $P$ dan $Q$ berikut yang benar?",
    choices: [
      "Kuantitas $P$ lebih besar daripada kuantitas $Q$.",
      "Kuantitas $P$ lebih kecil daripada kuantitas $Q$.",
      "Kuantitas $P$ sama dengan kuantitas $Q$.",
      "$P = 2Q$",
      "Informasi yang diberikan tidak cukup untuk memutuskan hubungan antara kuantitas $P$ dan $Q$.",
    ],
    answer: 1,
    explanation:
      "Selisih usia Ibu dan Sinta selalu 26 tahun, sehingga $I = S + 26$.\nSaat jumlah usia mereka 60 tahun: $(S + 26) + S = 60 \\Rightarrow 2S = 34 \\Rightarrow S = 17\\text{ tahun}$.\nKarena Sinta lahir tahun 2005, tahun tersebut adalah $P = 2005 + 17 = 2022$.\nKarena $P = 2022 < Q = 2024$, maka kuantitas $P$ lebih kecil daripada kuantitas $Q$. Jadi, opsi B benar.",
    hints: [
      "Selisih usia Ibu dan Sinta selalu tetap sepanjang waktu, yaitu 26 tahun ($I = S + 26$).",
      "Substitusikan ke syarat jumlah usia 60 tahun: $(S + 26) + S = 60$, lalu cari usia Sinta ($S$).",
      "Karena Sinta lahir tahun 2005, tambahkan tahun lahir tersebut dengan usia Sinta ($S$) untuk memperoleh nilai $P$.",
      "Bandingkan tahun $P$ yang diperoleh dengan $Q = 2024$.",
    ],
  },

  // 15. JWK — Berpapasan
  {
    prompt:
      "Jarak antara Kota A dan Kota B adalah 260 km. Pukul 07.00 WIB, Mobil X berangkat dari Kota A menuju Kota B dengan kecepatan rata-rata 60 km/jam. Setengah jam kemudian, Mobil Y berangkat dari Kota B menuju Kota A melalui rute yang sama dengan kecepatan rata-rata 55 km/jam. Pada pukul berapakah kedua mobil tersebut akan berpapasan?",
    choices: [
      "08.30 WIB",
      "09.00 WIB",
      "09.30 WIB",
      "10.00 WIB",
      "10.30 WIB",
    ],
    answer: 2,
    explanation:
      "Selama setengah jam pertama (07.00–07.30 WIB), Mobil X menempuh jarak $0{,}5 \\times 60 = 30\\text{ km}$, sehingga sisa jarak $= 260 - 30 = 230\\text{ km}$.\n$$w_{\\text{papasan}} = \\frac{230}{60 + 55} = \\frac{230}{115} = 2\\text{ jam}$$\nKedua mobil berpapasan pada pukul $07.30 + 2\\text{ jam} = 09.30\\text{ WIB}$. Jadi, opsi C benar.",
    hints: [
      "Karena waktu berangkat berbeda, samakan dulu waktunya ke pukul 07.30 WIB (saat Mobil Y mulai berangkat).",
      "Hitung jarak yang sudah ditempuh Mobil X selama setengah jam pertama ($0{,}5 \\times 60\\text{ km/jam}$), lalu kurangkan dari total jarak 260 km untuk mendapat sisa jarak.",
      "Karena saling berpapasan (berlawanan arah), gunakan rumus $w_{\\text{papasan}} = \\frac{\\text{Sisa Jarak}}{\\text{Kec}_x + \\text{Kec}_y}$.",
      "Tambahkan $w_{\\text{papasan}}$ tersebut ke pukul 07.30 WIB (bukan 07.00 WIB).",
    ],
  },

  // 16. JWK — Menyusul
  {
    prompt:
      "Seorang pesepeda berangkat dari titik awal pukul 06.00 WIB dengan kecepatan konstan 20 km/jam. Pada pukul 06.45 WIB, seorang pengendara motor berangkat dari titik dan rute yang sama dengan kecepatan konstan 50 km/jam untuk menyusul pesepeda tersebut. Pada pukul berapakah pengendara motor tersebut berhasil menyusul pesepeda?",
    choices: [
      "07.00 WIB",
      "07.15 WIB",
      "07.30 WIB",
      "07.45 WIB",
      "08.00 WIB",
    ],
    answer: 1,
    explanation:
      "Selisih waktu berangkat $= 45\\text{ menit} = \\frac{3}{4}\\text{ jam}$.\nJarak awal pesepeda $= 20 \\times \\frac{3}{4} = 15\\text{ km}$.\n$$w_{\\text{susul}} = \\frac{15}{50 - 20} = \\frac{15}{30} = 0{,}5\\text{ jam} = 30\\text{ menit}$$\nPengendara motor menyusul pada pukul $06.45 + 30\\text{ menit} = 07.15\\text{ WIB}$. Jadi, opsi B benar.",
    hints: [
      "Cari selisih waktu berangkat antara pesepeda dan pengendara motor (dalam jam), yaitu 45 menit $= \\frac{3}{4}$ jam.",
      "Hitung jarak yang sudah ditempuh pesepeda sebelum motor berangkat ($\\text{Kec}_{\\text{sepeda}} \\times \\text{selisih waktu}$).",
      "Karena bergerak searah (menyusul), gunakan rumus $w_{\\text{susul}} = \\frac{\\text{Jarak Awal}}{\\text{Kec}_{\\text{motor}} - \\text{Kec}_{\\text{sepeda}}}$.",
      "Ubah $w_{\\text{susul}}$ ke dalam menit, lalu tambahkan ke waktu berangkat motor (06.45 WIB).",
    ],
  },

  // 17. JWK — Kecepatan Rata-Rata Pulang-Pergi
  {
    prompt:
      "Pak Hendra mengendarai mobil dari Kota P ke Kota Q dengan kecepatan rata-rata 60 km/jam. Saat kembali dari Kota Q ke Kota P melalui rute yang sama, jalanan macet sehingga kecepatan rata-ratanya turun menjadi 40 km/jam. Berapakah kecepatan rata-rata mobil Pak Hendra untuk seluruh perjalanan pulang-pergi tersebut?",
    choices: [
      "42 km/jam",
      "45 km/jam",
      "46 km/jam",
      "48 km/jam",
      "50 km/jam",
    ],
    answer: 3,
    explanation:
      "Asumsikan jarak Kota P ke Kota Q adalah 120 km (kelipatan persekutuan dari 60 dan 40).\nWaktu pergi $= \\frac{120}{60} = 2\\text{ jam}$, waktu pulang $= \\frac{120}{40} = 3\\text{ jam}$.\nTotal jarak pulang-pergi $= 120 + 120 = 240\\text{ km}$ dan total waktu $= 2 + 3 = 5\\text{ jam}$.\n$$v_{\\text{rata-rata}} = \\frac{240}{5} = 48\\text{ km/jam}$$\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Hati-hati! Kecepatan rata-rata pulang-pergi bukan $\\frac{60 + 40}{2} = 50\\text{ km/jam}$ karena waktu tempuh pergi dan pulang berbeda.",
      "Ingat definisi kecepatan rata-rata adalah $\\frac{\\text{Total Jarak}}{\\text{Total Waktu}}$.",
      "Karena jarak tidak disebutkan, kita boleh mengasumsikan sendiri jarak dari P ke Q agar mudah dibagi 60 dan 40 — misalnya anggap jarak P–Q adalah 120 km.",
      "Hitung total jarak pulang-pergi ($120 + 120\\text{ km}$) dan total waktu (waktu pergi $\\frac{120}{60}$ ditambah waktu pulang $\\frac{120}{40}$), lalu bagi total jarak dengan total waktu.",
    ],
  },

  // 18. JWK — Perbandingan P, Q, dan R
  {
    prompt:
      "Sebuah bus antarkota menempuh jarak 300 km dengan jadwal tempuh 5 jam. Setelah menempuh 120 km pertama dengan kecepatan normalnya, bus mengalami ban bocor dan berhenti selama 30 menit. Diketahui:\n- $P$ = kecepatan normal bus (dalam km/jam)\n- $Q$ = kecepatan rata-rata bus pada sisa perjalanan agar tetap tiba tepat waktu sesuai jadwal (dalam km/jam)\n- $R = 65$\n\nManakah hubungan yang benar antara $P$, $Q$, dan $R$?",
    choices: [
      "$P < Q < R$",
      "$P < R < Q$",
      "$Q < P < R$",
      "$R < P < Q$",
      "$P = R < Q$",
    ],
    answer: 1,
    explanation:
      "Kecepatan normal bus $P = \\frac{300}{5} = 60\\text{ km/jam}$.\nWaktu untuk 120 km pertama $= \\frac{120}{60} = 2\\text{ jam}$, ditambah berhenti $0{,}5\\text{ jam}$, sehingga tersisa waktu $5 - 2 - 0{,}5 = 2{,}5\\text{ jam}$ untuk sisa jarak $300 - 120 = 180\\text{ km}$.\n$$Q = \\frac{180}{2{,}5} = 72\\text{ km/jam}$$\nKarena $P = 60$, $R = 65$, dan $Q = 72$, maka $P < R < Q$. Jadi, opsi B benar.",
    hints: [
      "Hitung nilai $P$ terlebih dahulu menggunakan rumus $\\frac{\\text{Jarak Total}}{\\text{Jadwal Tempuh}} = \\frac{300}{5}$.",
      "Hitung waktu yang sudah terpakai untuk 120 km pertama menggunakan kecepatan $P$, lalu tambahkan waktu berhenti 30 menit ($0{,}5$ jam).",
      "Cari sisa jarak ($300 - 120$) dan sisa waktu ($5 - \\text{waktu terpakai}$), lalu bagi keduanya untuk memperoleh nilai $Q$.",
      "Urutkan nilai $P$, $Q$, dan $R = 65$ dari yang terkecil ke terbesar.",
    ],
  },

  // 19. Pemodelan Umum — Kecukupan Data (SPLDV Parkir)
  {
    prompt:
      "Di sebuah tempat parkir terdapat sejumlah sepeda motor (beroda 2) dan mobil (beroda 4). Berapakah jumlah mobil yang terparkir di tempat tersebut?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Total seluruh kendaraan di tempat parkir tersebut adalah 45 unit.\n(2) Total seluruh roda kendaraan di tempat parkir tersebut adalah 126 buah.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "Misalkan jumlah motor $= m$ dan mobil $= c$.\n- Pernyataan (1) saja ($m + c = 45$) memiliki banyak kemungkinan pasangan, tidak cukup.\n- Pernyataan (2) saja ($2m + 4c = 126$) juga memiliki banyak kemungkinan, tidak cukup.\nBersama-sama terbentuk SPLDV dengan solusi unik $c = 18$ mobil. Jadi, opsi C benar.",
    hints: [
      "Misalkan banyak motor $= m$ dan banyak mobil $= c$. Terdapat 2 variabel yang belum diketahui.",
      "Cek pernyataan (1) saja: hanya memberi satu persamaan $m + c = 45$. Apakah cukup untuk menentukan nilai unik $c$?",
      "Cek pernyataan (2) saja: hanya memberi satu persamaan $2m + 4c = 126$. Apakah cukup untuk menentukan nilai unik $c$?",
      "Jika keduanya digabungkan, terbentuk sistem persamaan linear dua variabel (SPLDV) yang dapat dieliminasi untuk mendapatkan nilai $c$.",
    ],
  },

  // 20. Pemodelan Umum — Laju Pengisian & Pengurasan Pipa
  {
    prompt:
      "Pipa A dapat mengisi penuh sebuah bak air dalam waktu 6 jam, sedangkan Pipa B dapat mengisi penuh bak yang sama dalam waktu 4 jam. Sementara itu, Pipa C di dasar bak dapat menguras bak penuh hingga kosong dalam waktu 12 jam. Jika bak mula-mula kosong dan ketiga pipa dibuka bersamaan, berapa jam waktu yang dibutuhkan hingga bak terisi penuh?",
    choices: ["2,5 jam", "3 jam", "3,5 jam", "4 jam", "4,5 jam"],
    answer: 1,
    explanation:
      "Laju gabungan dalam 1 jam:\n$$\\frac{1}{t} = \\frac{1}{6} + \\frac{1}{4} - \\frac{1}{12} = \\frac{2 + 3 - 1}{12} = \\frac{4}{12} = \\frac{1}{3}$$\nMaka waktu untuk mengisi penuh bak adalah $t = 3\\text{ jam}$. Jadi, opsi B benar.",
    hints: [
      "Ubah waktu masing-masing pipa menjadi laju per 1 jam (bagian bak yang terisi atau terkuras per jam).",
      "Pipa A dan B mengisi (bertanda positif: $\\frac{1}{6}$ dan $\\frac{1}{4}$), sedangkan Pipa C menguras (bertanda negatif: $-\\frac{1}{12}$).",
      "Hitung laju gabungan dalam 1 jam: $\\frac{1}{t} = \\frac{1}{6} + \\frac{1}{4} - \\frac{1}{12}$ dengan menyamakan penyebut ke 12.",
      "Jangan lupa membalik hasil pecahan $\\frac{1}{t}$ untuk memperoleh waktu total $t$.",
    ],
  },

  // 21. Pemodelan Umum — Sistem Skor Tes
  {
    prompt:
      "Dalam sebuah seleksi tes tertulis yang terdiri dari 50 soal, setiap jawaban benar diberi skor 4, jawaban salah diberi skor -1, dan soal tidak dijawab diberi skor 0. Seorang peserta menjawab 44 soal dan memperoleh total skor 141. Berapa banyak soal yang dijawab benar oleh peserta tersebut?",
    choices: ["34 soal", "35 soal", "36 soal", "37 soal", "38 soal"],
    answer: 3,
    explanation:
      "Soal tidak dijawab bernilai 0, sehingga cukup tinjau 44 soal yang dijawab: $b + s = 44$ dan $4b - s = 141$.\nJumlahkan kedua persamaan:\n$$5b = 185 \\Rightarrow b = 37\\text{ soal}$$\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Karena soal tidak dijawab bernilai 0, fokus saja pada 44 soal yang dijawab (terdiri atas benar $b$ dan salah $s$).",
      "Bentuk persamaan pertama: $b + s = 44$, sehingga $s = 44 - b$.",
      "Bentuk persamaan skor: $4b - 1s = 141$.",
      "Substitusikan $s = 44 - b$ ke persamaan skor (atau jumlahkan langsung kedua persamaan) untuk memperoleh nilai $b$.",
    ],
  },

  // 22. Statistika — Rata-Rata Tinggi Badan (Hitung Cepat)
  {
    prompt:
      "Berikut adalah data tinggi badan (dalam cm) dari 8 orang peserta seleksi:\n164, 172, 160, 169, 176, 162, 174, 167.\nBerapakah rata-rata tinggi badan kedelapan orang tersebut?",
    choices: ["166 cm", "167 cm", "168 cm", "169 cm", "170 cm"],
    answer: 2,
    explanation:
      "Kurangkan semua data dengan nilai terendah 160 cm untuk mendapat selisih: 4, 12, 0, 9, 16, 2, 14, 7.\nJumlah selisih $= 4 + 12 + 0 + 9 + 16 + 2 + 14 + 7 = 64$.\n$$\\text{Rata-rata} = 160 + \\frac{64}{8} = 160 + 8 = 168\\text{ cm}$$\nJadi, jawaban yang tepat adalah opsi C.",
    hints: [
      "Agar menghitung lebih cepat tanpa menjumlahkan angka ratusan, cari dulu nilai terendah dari data tersebut, yaitu 160 cm.",
      "Kurangkan semua nilai tinggi badan dengan 160 cm sehingga kamu mendapatkan angka selisih yang jauh lebih kecil (4, 12, 0, 9, 16, 2, 14, 7).",
      "Jumlahkan semua angka selisih tersebut, lalu bagi hasilnya dengan 8 (banyak orang) untuk mendapat rata-rata selisihnya.",
      "Tambahkan rata-rata selisih tersebut kembali ke nilai terendah (160 cm) untuk mendapatkan rata-rata tinggi badan sebenarnya.",
    ],
  },

  // 23. Statistika — Target KKM Rata-Rata
  {
    prompt:
      "Rata-rata nilai ulangan 6 mata pelajaran seorang siswa adalah 75. Agar rata-rata seluruh nilainya mencapai KKM sebesar 77, berapakah nilai minimal yang harus diperoleh pada ulangan mata pelajaran terakhir (ke-7)?",
    choices: ["83", "85", "87", "89", "91"],
    answer: 3,
    explanation:
      "Total nilai 6 mata pelajaran $= 6 \\times 75 = 450$.\nTotal nilai minimal untuk 7 mata pelajaran agar rata-ratanya 77 $= 7 \\times 77 = 539$.\nNilai ulangan ke-7 minimal $= 539 - 450 = 89$.\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Cari total nilai dari 6 mata pelajaran pertama dengan mengalikan rata-rata dan banyaknya mapel ($6 \\times 75$).",
      "Setelah mengikuti ulangan terakhir, jumlah mata pelajaran menjadi 7 dengan target rata-rata 77.",
      "Hitung total nilai minimal yang dibutuhkan untuk 7 mata pelajaran ($7 \\times 77$).",
      "Kurangkan total nilai target (7 mapel) dengan total nilai awal (6 mapel) untuk mendapat nilai ulangan ke-7.",
    ],
  },

  // 24. Geometri — Jarak Tanam Pohon di Sisi Jalan
  {
    prompt:
      "Sebuah jalan memiliki lebar 5 m dan panjang 26 m. Jika di sisi kiri dan kanan sepanjang jalan tersebut ditanami pohon dengan jarak antar pohon 2 m, berapakah banyak pohon maksimal yang dapat ditanam?",
    choices: [
      "22 pohon",
      "24 pohon",
      "26 pohon",
      "28 pohon",
      "30 pohon",
    ],
    answer: 3,
    explanation:
      "Banyak pohon maksimal pada satu sisi jalan sepanjang 26 m dengan jarak antar pohon 2 m adalah:\n$$\\frac{26}{2} + 1 = 13 + 1 = 14\\text{ pohon}$$\nKarena ditanam di sisi kiri dan kanan, total pohon maksimal $= 2 \\times 14 = 28\\text{ pohon}$ (lebar jalan 5 m tidak memengaruhi banyak pohon).\nJadi, jawaban yang tepat adalah opsi D.",
    hints: [
      "Perhatikan mana informasi yang relevan: pohon ditanam sepanjang sisi kiri dan kanan jalan, sehingga lebar jalan 5 m tidak memengaruhi jumlah pohon.",
      "Untuk lintasan lurus sepanjang $L$ dengan jarak antar pohon $d$, jumlah pohon maksimal pada satu sisi adalah $\\frac{L}{d} + 1$ (karena ujung awal dan ujung akhir sama-sama ditanami).",
      "Hitung jumlah pohon di satu sisi terlebih dahulu: $\\frac{26}{2} + 1$.",
      "Karena ditanam di sisi kiri dan kanan, kalikan hasil tersebut dengan 2.",
    ],
  },

  // 25. Geometri — Kecukupan Data (Keliling Segitiga)
  {
    prompt:
      "Berapakah keliling segitiga $ABC$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Salah satu sisi segitiga $ABC$ memiliki panjang 6 cm.\n(2) Segitiga $ABC$ adalah segitiga sama sisi.",
    choices: KD_CHOICES,
    answer: 2,
    explanation:
      "- Pernyataan (1) saja tidak cukup karena panjang dua sisi lainnya belum diketahui.\n- Pernyataan (2) saja tidak cukup karena panjang sisi segitiga sama sisi tersebut belum diketahui.\nJika digabungkan, ketiga sisi sama panjang masing-masing 6 cm, sehingga keliling $= 3 \\times 6 = 18\\text{ cm}$. Jadi, opsi C benar.",
    hints: [
      "Keliling segitiga adalah jumlah panjang ketiga sisinya ($s_1 + s_2 + s_3$).",
      "Cek pernyataan (1) saja: hanya diketahui satu sisi 6 cm, sedangkan panjang dua sisi lainnya belum tentu sama. Apakah keliling bisa ditentukan?",
      "Cek pernyataan (2) saja: diketahui ketiga sisi sama panjang, tetapi ukuran panjang sisinya tidak disebutkan. Apakah keliling bisa ditentukan?",
      "Gabungkan pernyataan (1) dan (2): segitiga sama sisi dengan panjang sisi 6 cm memiliki keliling $3 \\times 6 = 18\\text{ cm}$. Pilih opsi yang sesuai.",
    ],
  },
];

export const CAMPURAN_DRILL_QUESTIONS: Question[] = campuranSeeds.map((seed, index) => ({
  id: `tiu-campuran-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Campuran",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
  hints: seed.hints,
}));
