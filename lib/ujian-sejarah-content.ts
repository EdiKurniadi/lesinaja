import type { ExamPackage, Question } from "./types";

// Diimpor dari dua DOCX SAS Ganjil 2026 milik pengguna.
// Kunci disusun untuk impor ini; koreksi naskah dicatat dalam
// drafts/ujian-sejarah-sas-ganjil-2026/kunci-jawaban.html.
type SejarahSeed = {
  topic: string;
  prompt: string;
  choices: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
};

const SEJARAH_X_SEEDS: SejarahSeed[] = [
  {
    "prompt": "Dalam Sejarah, terdapat hakikat utama yang menentukan gerak sejarah seperti dibawah ini, kecuali...",
    "choices": [
      "Perubahan",
      "Manusia",
      "Waktu",
      "Peristiwa",
      "Perasaan"
    ],
    "correctIndex": 4,
    "explanation": "Perasaan bukan unsur pokok kajian sejarah seperti manusia, ruang, waktu, peristiwa, dan perubahan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Salah satu faktor yang menyebabkan sejarah tidak dapat dipisahkan dari kehidupan manusia adalah ....",
    "choices": [
      "Sejarah merupakan ilmu yang mempelajari manusia",
      "Manusia merupakan penggerak sejarah",
      "Manusia selalu mengalami perubahan di dalam kehidupannya",
      "Sejarah selalu membahas kehidupan manusia dan lingkungannya",
      "Sesuatu bisa dikatakan sejarah jika terdapat saksi dan bukti"
    ],
    "correctIndex": 1,
    "explanation": "Manusia menjadi pelaku dan penggerak peristiwa yang dikaji dalam sejarah.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Konsep berpikir sinkronik dalam mempelajari sejarah artinya....",
    "choices": [
      "Sebuah peristiwa sejarah dapat berdiri sendiri tanpa disebabkan peristiwa lainnya",
      "Mempelajari peristiwa sejarah sesuai waktu terjadinya",
      "Mempelajari peristiwa sejarah dalam kurun waktu yang singkat, tetapi meliputi aspek ruang yang lebih luas",
      "Berpikir secara vertikal dalam mempelajari peristiwa sejarah",
      "Melakukan pengelompokan peristiwa sejarah berdasarkan ciri khasnya"
    ],
    "correctIndex": 2,
    "explanation": "Sinkronik mengkaji banyak aspek suatu peristiwa dalam ruang yang luas pada waktu yang terbatas.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Pasangan konsep berpikir sejarah yang masing-masing menekankan kajian meluas dalam ruang dan memanjang dalam waktu adalah ....",
    "choices": [
      "Kronik dan Monokronik",
      "Sinkronik dan Diakronik",
      "Polikronik dan Sinkronik",
      "Polikronik dan Diakronik",
      "Kronologis dan Periodisasi"
    ],
    "correctIndex": 1,
    "explanation": "Sinkronik meluas dalam ruang, sedangkan diakronik memanjang dalam waktu.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Video dokumenter yang ditemukan Vitaloka di ANRI termasuk jenis sumber sejarah berdasarkan bentuknya, yaitu ....",
    "choices": [
      "Sekunder",
      "Benda",
      "Lisan",
      "Tulisan",
      "Audio-visual"
    ],
    "correctIndex": 4,
    "explanation": "Video memadukan gambar bergerak dan suara sehingga tergolong sumber audiovisual.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Konsep kronologis sangat diperlukan dalam mempelajari ilmu sejarah. Konsep ini bertujuan untuk.....",
    "choices": [
      "Menyeleksi berbagai peristiwa",
      "Mengklasifikasikan peristiwa",
      "Menyusun peristiwa secara sistematis berdasarkan urutan waktu terjadinya",
      "Membuat pedoman peristiwa penting",
      "Menentukan hubungan sebab-akibat"
    ],
    "correctIndex": 2,
    "explanation": "Kronologi menyusun peristiwa menurut urutan waktu terjadinya.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Dalam mempelajari sejarah, periodisasi dilakukan dengan cara ....",
    "choices": [
      "Mengungkapkan berbagai peristiwa",
      "Membuat pedoman peristiwa penting",
      "Menyeleksi berbagai peristiwa",
      "Mengklasifikasikan peristiwa ke dalam babak waktu berdasarkan ciri tertentu",
      "Memudahkan pemahaman alur sejarah"
    ],
    "correctIndex": 3,
    "explanation": "Periodisasi membagi rangkaian sejarah menjadi babak waktu dengan ciri tertentu.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Perhatikan data berikut.\n1) Autobiografi\n2) Surat pribadi\n3) Surat kabar\n4) Tradisi lisan yang belum dituliskan\n5) candi\nSumber tulisan merupakan sumber yang paling banyak digunakan dalam penulisan sejarah. Kelompok yang seluruhnya merupakan sumber tertulis ditunjukkan oleh nomor ....",
    "choices": [
      "1), 2), dan 4)",
      "2), 3), dan 4)",
      "2), 3), dan 5)",
      "1), 2), dan 3)",
      "1), 3), dan 4)"
    ],
    "correctIndex": 3,
    "explanation": "Autobiografi, surat pribadi, dan surat kabar merupakan sumber tertulis; tradisi yang belum dituliskan bersifat lisan dan candi bersifat material.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Perhatikan data berikut.\n![Gambar pada dokumen soal](/ujian/sejarah-sas-2026/dokumen-soal-09.png)\nDokumen tersebut termasuk sumber sejarah yag bersifat ….",
    "choices": [
      "Transkrip sejarah lisan",
      "Sekunder",
      "Tersier",
      "Primer",
      "Artefaktual"
    ],
    "correctIndex": 3,
    "explanation": "Dokumen Dekrit Presiden 5 Juli 1959 merupakan sumber primer untuk mengkaji peristiwa dekrit karena berasal dari masa peristiwa itu.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Penelitian sejarah pada hakikatnya adalah kajian sistematis atas....sehingga lahir perspektif baru terhadap peristiwa tersebut.",
    "choices": [
      "Hasil penelitian sebelumnya",
      "Semua peristiwa yang dialami manusia pada masa lalu",
      "Sikap para tokoh",
      "Bias penelitian sebelumnya",
      "Artefak dan fosil semata"
    ],
    "correctIndex": 1,
    "explanation": "Penelitian sejarah secara sistematis merekonstruksi peristiwa manusia pada masa lalu berdasarkan sumber.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Metode penelitian sejarah memiliki langkah-langkah yang harus ditempuh sehingga akhirnya menghasilkan karya tulis sejarah. Akan tetapi, sebelum memulai langkah-langkah penelitian sejarah itu, kita harus terlebih dahulu melakukan ….",
    "choices": [
      "Menentukan anggaran",
      "Survei situs sejarah",
      "Menentukan rencana penelitian",
      "Menentukan topik dan tema penelitian",
      "Mengumpulkan sumber tertulis"
    ],
    "correctIndex": 3,
    "explanation": "Topik dan tema menentukan fokus penelitian sebelum peneliti menghimpun sumber.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Fungsi kritik sumber sejarah bertujuan untuk….",
    "choices": [
      "Verifikasi sumber untuk mendapatkan kebenaran",
      "Penelitian lebih lanjut",
      "Mencari sumber sejarah",
      "Menuliskan sejarah",
      "Menyeleksi data sekunder"
    ],
    "correctIndex": 0,
    "explanation": "Kritik sumber memeriksa keaslian sumber dan keterpercayaan isinya untuk memperoleh fakta yang dapat dipertanggungjawabkan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Orang yang menyaksikan peristiwa sejarah yang terjadi tetapi tidak langsung terlibat dalam peristiwa tersebut, maka disebut sebagai.....",
    "choices": [
      "Sejarawan",
      "Saksi sejarah",
      "Tersangka",
      "Pelaku sejarah",
      "Pengamat"
    ],
    "correctIndex": 1,
    "explanation": "Orang yang menyaksikan peristiwa tanpa menjadi pelaku langsung disebut saksi sejarah.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Perhatikan pernyataan dari jenis-jenis data berikut.\n1) Ulasan penelitian\n2) Artefak\n3) Ensoklopedia\n4) Saksi sejarah\n5) Artikel koran yang mengulas ulang peristiwa sejarah berdasarkan penelitian terdahulu\n6) Rekaman atau catatan pelaku yang dibuat saat peristiwa berlangsung\n7) Buku teks\n8) Wawancara langsung dengan pelaku peristiwa\n9) Fosil\nData sekunder ditunjukan nomor ….",
    "choices": [
      "6, 7, 8, 9",
      "1, 3, 5, dan 7",
      "4, 5, 6, dan 7",
      "2, 4, 6, dan 9",
      "3, 5, 7, dan 8"
    ],
    "correctIndex": 1,
    "explanation": "Ulasan penelitian, ensiklopedia, artikel tinjauan sejarah, dan buku teks mengolah informasi dari sumber lain sehingga termasuk sumber sekunder dalam konteks soal.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Alasan utama dilakukannya uji keaslian dan validitas data dan sumber sejarah dalam penelitian sejarah adalah ….",
    "choices": [
      "Meningkatkan reputasi peneliti",
      "Menghindari bias",
      "Agar hasil penelitian orisinal dan valid",
      "Memenuhi kaidah ilmu",
      "Mempersingkat proses penelitian"
    ],
    "correctIndex": 2,
    "explanation": "Pengujian keaslian dan validitas sumber membantu menghasilkan penelitian yang sahih serta dapat dipertanggungjawabkan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Adanya perbedaan pemahaman terhadap suatu peristiwa sejarah dari para saksi salah satunya disebabkan oleh.....",
    "choices": [
      "Sudut pandang berbeda",
      "Pengamatan asal-asalan",
      "Kesibukan saksi",
      "Saksi tidak menyangka",
      "Bukti fisik kurang"
    ],
    "correctIndex": 0,
    "explanation": "Perbedaan posisi, pengalaman, dan sudut pandang dapat menimbulkan perbedaan keterangan saksi.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Istilah “Sejarah” yang berasal dari Bahasa Arab, Syajaratun yang artinya pohon. Pohon di sini merujuk pada…",
    "choices": [
      "Peneduh jalanan",
      "Paru-paru bumi",
      "Dekorasi taman",
      "Silsilah keluarga",
      "Tempat berteduh"
    ],
    "correctIndex": 3,
    "explanation": "Gambaran pohon merujuk pada silsilah atau asal-usul keluarga yang bercabang.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Proklamasi Kemerdekaan Indonesia dilaksanakan di Jalan Pegangsaan Timur No 56 Jakarta. Konsep sejarah yang sesuai dengan pernyataan di atas adalah…",
    "choices": [
      "waktu",
      "manusia",
      "lisan",
      "ruang",
      "kronologi"
    ],
    "correctIndex": 3,
    "explanation": "Alamat Jalan Pegangsaan Timur No. 56 menunjukkan tempat terjadinya peristiwa atau unsur ruang.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Objek sejarah dalam historiografi tradisional adalah raja dan para pembesarnya. Hal ini merupakan ciri-ciri historiografi tradisional yaitu…",
    "choices": [
      "Legitimasi raja",
      "Istana sentris",
      "Etnosentrisme",
      "Regiomagis",
      "Mitologis"
    ],
    "correctIndex": 1,
    "explanation": "Istanasentris menempatkan raja, keluarga kerajaan, dan lingkungan istana sebagai pusat penulisan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Historiografi kolonial adalah historiografi yang dibuat pada masa…",
    "choices": [
      "Kerajaan Hindu Budha",
      "Masa demokrasi liberal",
      "Penjajahan bangsa Eropa",
      "Masa pendudukan Jepang",
      "Masa reformasi"
    ],
    "correctIndex": 2,
    "explanation": "Historiografi kolonial berkembang dalam konteks penjajahan bangsa Eropa dan banyak menggunakan sudut pandang kolonial.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Lukisan pada dinding gua dapat ditafsirkan memiliki berbagai fungsi. Penafsiran yang berkaitan dengan kehidupan spiritual masyarakat praaksara adalah ....",
    "choices": [
      "Sebagai gambaran kehidupan spiritual dan upacara penghormatan roh nenek moyang",
      "Bentuk penghormatan kepada kepala suku",
      "Menunjukkan tanda-tanda kehidupan untuk penelitian ahli",
      "Adaptasi manusia terhadap alam",
      "Hiburan visual prasejarah"
    ],
    "correctIndex": 0,
    "explanation": "Penafsiran spiritual menghubungkan lukisan gua dengan kepercayaan dan kegiatan ritual; tidak semua lukisan harus memiliki fungsi yang sama.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Perhatikan keterangan-keterangan berikut ini:\n1) Teknologi Pembuatan alat semakin halus\n2) Mulai mengenai teknik bercocok tanam\n3) Sangat bergantung apa yang ada di alam\n4) Serpih, Kapak Genggam merupakan alat yang digunakan sehari-hari\n5) Sudah terjadi pembagian kerja yang kompleks\n6) Hidup berpindah-pindah\nBerdasarkan ciri diatas, yang termasuk ke dalam corak kehidupan tingkat sederhana pada masa berburu dan meramu (Paleolitikum) adalah ....",
    "choices": [
      "5 dan 6",
      "1 dan 3",
      "1 dan 2",
      "3 dan 6",
      "2 dan 6"
    ],
    "correctIndex": 3,
    "explanation": "Ketergantungan pada sumber makanan alam dan kehidupan nomaden merupakan ciri masa berburu dan meramu tingkat sederhana, yaitu pernyataan 3 dan 6.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Corak kehidupan manusia pra aksara salah satu diantaranya adalah menjadikan gua sebagai tempat perlindungan, berbagai aktivitas terjadi disana sehingga hal ini juga yang menjadi perhatian para ahli dalam menggali sumber informasi mengenai keberadaannya. Gua tersebut dikenal juga dengan istilah …",
    "choices": [
      "Gua Leang-Leang",
      "Kjokkenmonddinger",
      "Abris sous roche",
      "Pentirtaan",
      "Dolmen"
    ],
    "correctIndex": 2,
    "explanation": "Abris sous roche adalah ceruk atau gua perlindungan yang digunakan sebagai tempat tinggal manusia praaksara.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Perhatikan Gambar dibawah ini!\n![Gambar pada dokumen soal](/ujian/sejarah-sas-2026/benda-soal-24.png)\nBenda perunggu pada gambar tersebut dikenal dengan nama ....",
    "choices": [
      "Kapak Perunggu",
      "Nekara kecil (moko)",
      "Bejana Perunggu",
      "Benda-benda Besi",
      "Arca Perunggu"
    ],
    "correctIndex": 1,
    "explanation": "Benda pada gambar berbentuk moko, yaitu nekara kecil dari perunggu; bentuknya menyerupai genderang dengan bagian tengah menyempit.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Fosil Homo erectus di Indonesia berkaitan dengan kehidupan pada zaman Kuarter, terutama pada kala ....",
    "choices": [
      "Holosen",
      "Tersier",
      "Primer",
      "Pleistosen",
      "Kuarter"
    ],
    "correctIndex": 3,
    "explanation": "Homo erectus di Indonesia dikenal melalui temuan yang berkaitan dengan kala Pleistosen pada zaman Kuarter.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Perhatikan keterangan-keterangan berikut ini:\n1) Sudah mengenal kepercayaan seperti Animisme, Dinamisme\n2) Masih menggunakan yang terbuat alat sederhana dari batu, tulang, tanduk.\n3) Sudah membentuk kerajaan bercorak Hindu-Buddha\n4) Zaman ini disebut dengan Food Gathering\n5) Masih tergantung pada kesuburan tanah\n6) Hidup masih berpindah-pindah\nDari keterangan tersebut yang termasuk ciri-ciri masyarakat purba berburu dan meramu (Paleolithikum) terdapat pada nomor…",
    "choices": [
      "1, 5, dan 6",
      "4, 5, dan 6",
      "2, 4, dan 6",
      "2, 3, dan 6",
      "1, 3, dan 6"
    ],
    "correctIndex": 2,
    "explanation": "Alat sederhana, food gathering, dan hidup berpindah-pindah adalah kombinasi ciri Paleolitikum pada nomor 2, 4, dan 6.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Perhatikan keterangan-keterangan berikut ini:\n1) Sudah mengenal kepercayaan seperti Animisme, Dinamisme\n2) Menggunakan kapak genggam kasar tanpa diasah sebagai alat utama.\n3) Sudah menghasilkan makanan melalui bercocok tanam\n4) Corak kehidupannya disebut food producing\n5) Masih tergantung pada kesuburan tanah\n6) Hidup masih berpindah-pindah\nDari keterangan tersebut yang termasuk ciri-ciri masyarakat purba bercocok tanam (Neolitikum) terdapat pada nomor…",
    "choices": [
      "2, 3, dan 4",
      "1, 2, dan 3",
      "1, 4, dan 5",
      "4, 5, dan 6",
      "3, 5, dan 6"
    ],
    "correctIndex": 2,
    "explanation": "Kepercayaan, food producing, dan ketergantungan kegiatan pertanian pada kesuburan tanah ditunjukkan nomor 1, 4, dan 5.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Kepercayaan bahwa makhluk hidup, benda, serta tempat tertentu seperti gunung, laut, sungai, gua, dan pohon memiliki roh disebut ....",
    "choices": [
      "Totemisme",
      "Animisme",
      "Politeisme",
      "Dinamisme",
      "Fetisisme"
    ],
    "correctIndex": 1,
    "explanation": "Animisme adalah kepercayaan terhadap keberadaan roh. Dinamisme menekankan kekuatan gaib pada benda.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Salah satu peninggalan hasil kebudayaan yang muncul pada zaman Mesolitikum yakni ditemukannya tumpukan sampah dapur, yang disebut…",
    "choices": [
      "Kjokkenmoddinger",
      "Abris sous roche",
      "Gua Leang-Leang",
      "Pentirtaan",
      "Dolmen"
    ],
    "correctIndex": 0,
    "explanation": "Kjokkenmoddinger merupakan timbunan kulit kerang dan siput, peninggalan kegiatan konsumsi masyarakat Mesolitikum.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Masyarakat yang hidupnya selalu berpindah-pindah disebut…",
    "choices": [
      "Nomaden",
      "Foodproducing",
      "Sedenter",
      "Foodgathering",
      "Migran awal"
    ],
    "correctIndex": 0,
    "explanation": "Nomaden berarti hidup berpindah-pindah untuk mengikuti ketersediaan sumber kehidupan.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Sisa-sisa makhluk hidup yang sudah membatu berupa tulang manusia, hewan, atau tumbuhan disebut…",
    "choices": [
      "Tulisan",
      "Peninggalan sejarah",
      "Bukti-bukti",
      "Fosil",
      "Artefak organik"
    ],
    "correctIndex": 3,
    "explanation": "Fosil adalah sisa atau jejak organisme masa lampau yang terawetkan; soal ini menanyakan sisa yang membatu.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Pengetahuan yang dimiliki masyarakat pra-aksara biasanya berasal dari …",
    "choices": [
      "Interaksi dengan alam",
      "Sekolah",
      "Dukun",
      "Tradisi",
      "Percobaan ilmiah"
    ],
    "correctIndex": 0,
    "explanation": "Pengalaman berinteraksi dengan alam memberi pengetahuan praktis tentang makanan, tempat tinggal, dan cara bertahan hidup.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Urutan perkembangan teknologi zaman batu dari yang tertua hingga yang termuda adalah ....",
    "choices": [
      "Paleolitikum, Megalithikum, Neolitikum, Megalithikum",
      "Neolitikum, Mesolitikum, Paleolitikum, Megalithikum",
      "Mesolitikum, Paleolitikum, Megalithikum, Neolitikum",
      "Paleolitikum, Mesolitikum, Neolitikum",
      "Paleolitikum, Neolitikum, Logam"
    ],
    "correctIndex": 3,
    "explanation": "Urutan tiga fase utama teknologi batu adalah Paleolitikum, Mesolitikum, lalu Neolitikum. Kebudayaan megalitik dapat bertumpang tindih dengan fase lain.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Jenis folklor berbentuk prosa cerita khayal, tidak dianggap benar-benar terjadi, dan disampaikan untuk hiburan serta pelajaran moral adalah ....",
    "choices": [
      "Upacara",
      "Mitologi",
      "Legenda",
      "Teka-teki rakyat",
      "Dongeng"
    ],
    "correctIndex": 4,
    "explanation": "Dongeng merupakan prosa rakyat yang tidak dianggap sungguh terjadi, dengan fungsi hiburan dan pelajaran moral.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Penemuan penting pada masa berburu dan meramu yang digunakan untuk menghangatkan tubuh serta memasak makanan adalah ....",
    "choices": [
      "Pembagian tugas laki-laki & perempuan",
      "Menemukan api",
      "Mulai menangkap ikan sederhana",
      "Hidup berpindah-pindah",
      "Pembuatan alat batu yang lebih halus"
    ],
    "correctIndex": 1,
    "explanation": "Pemanfaatan api membantu manusia memasak, memperoleh kehangatan, dan melindungi diri; penggunaannya telah dikenal sebelum Mesolitikum.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Kapak genggam yang digunakan pada masa Paleolitikum terutama dibuat dari bahan ....",
    "choices": [
      "Keramik",
      "Kayu",
      "Batu",
      "Logam",
      "Tulang"
    ],
    "correctIndex": 2,
    "explanation": "Kapak genggam Paleolitikum dibuat dari batu yang dipangkas, umumnya belum diasah halus.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Kajian tentang metode dan langkah-langkah yang digunakan dalam penelitian sejarah disebut ....",
    "choices": [
      "Metodologi",
      "Epigrafi",
      "Arkeologi",
      "Historiografi",
      "Kronologi"
    ],
    "correctIndex": 0,
    "explanation": "Metodologi mengkaji metode dan prosedur penelitian. Heuristik adalah tahap pengumpulan sumber, bukan keseluruhan kajian metode.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Dalam penelitian sejarah, salah satu metode yang digunakan untuk mengumpulkan data dari sumber lisan adalah…",
    "choices": [
      "Wawancara",
      "Observasi",
      "Dokumentasi",
      "Survei",
      "Catatan harian"
    ],
    "correctIndex": 0,
    "explanation": "Wawancara memperoleh keterangan lisan dari narasumber melalui tanya jawab.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Di antara sumber berikut, yang termasuk sumber tertulis resmi dan dapat diuji keasliannya melalui kritik sumber adalah ....",
    "choices": [
      "Berita di media sosial",
      "Film dokumenter",
      "Dokumen resmi",
      "Novel sejarah",
      "Cerita rakyat"
    ],
    "correctIndex": 2,
    "explanation": "Dokumen resmi merupakan sumber tertulis yang diterbitkan lembaga berwenang; keaslian dan isinya tetap harus diuji.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Dalam konteks sejarah, istilah 'historiografi' merujuk pada…",
    "choices": [
      "Pengumpulan artefak sejarah",
      "Pengamatan langsung peristiwa",
      "Analisis data statistik",
      "Studi tentang penulisan sejarah",
      "Kajian tradisi masyarakat"
    ],
    "correctIndex": 3,
    "explanation": "Historiografi berkaitan dengan penulisan sejarah dan kajian mengenai cara sejarah dituliskan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Untuk menghasilkan penelitian yang seobjektif mungkin, peneliti harus berusaha menghindari bias dalam penulisannya. Salah satu cara meminimalisir bias dalam penulisan sejarah adalah ….",
    "choices": [
      "memiliki pembanding sumber atau informasi",
      "menggunakan metode penelitian yang sesuai",
      "menentukan judul sesuai dengan kemampuan peneliti",
      "memiliki kedekatan emosional terhadap topik penelitian",
      "memiliki kemampuan akademik terhadap topik penelitian"
    ],
    "correctIndex": 0,
    "explanation": "Membandingkan sumber memungkinkan peneliti menguji silang informasi dan mengurangi ketergantungan pada satu sudut pandang.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Bias adalah salah satu hal yang harus dihindari dalam penulisan sejarah. Jika terdapat bias, maka akan terdapat subjektivitas pada hasil penulisan sejarah yang ada. Secara sederhana, yang dimaksud dengan subjektivitas adalah ….",
    "choices": [
      "tidak bersifat ilmiah",
      "menggunakan metode penelitian",
      "keberpihakan secara personal",
      "menggunakan sumber yang belum diverifikasi",
      "menggunakan sudut pandang disiplin ilmu sosial lain"
    ],
    "correctIndex": 2,
    "explanation": "Subjektivitas adalah pengaruh pandangan atau keberpihakan pribadi dalam penafsiran dan penulisan.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Historiografi berkembang dari masa Kerajaan Hindu-Buddha hingga saat ini. Perbedaan dari masing-masing jenis historiografi di Indonesia dapat dilihat dari ….",
    "choices": [
      "penerbit",
      "penulisnya",
      "bentuk fisik",
      "gaya bahasa",
      "sudut pandang"
    ],
    "correctIndex": 4,
    "explanation": "Historiografi tradisional, kolonial, dan nasional terutama dibedakan melalui orientasi serta sudut pandangnya.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Perhatikan teks berikut ini!\n“Peristiwa proklamasi memiliki arti dan makna yang penting bagi Indonesia. Hal ini dikarenakan dengan proklamasi menandakan bahwa Indonesia telah menjadi negara yang merdeka dan terlepas dari belenggu penjajahan. Perencanaan proklamasi dilakukan di rumah Laksamana Maeda pada tanggal 17 Agustus 1945, pada pukul 03.00 WIB. Tokoh yang merancang teks proklamasi yaitu Sukarno, Hatta, dan Achmad Soebardjo. Pada mulanya, pembacaan proklamasi akan diadakan di Lapangan Ikada pada 17 Agustus 1945. Namun agar terhindar dari pengaruh Jepang, maka pembacaan proklamasi dilakukan di halaman rumah Soekarno tepatnya Jl. Pegangsaan Timur No. 56, pukul 10.00 WIB dan langsung dibacakan oleh Sukarno. Pembacaan proklamasi dihadiri sekitar 500 orang.”  Berdasarkan teks di atas, aspek manusia, ruang dan waktu pada perumusan naskah proklamasi adalah ….",
    "choices": [
      "Sukarno, Hatta, Achmad Soebardjo, Lapangan Ikada, 17 Agustus 1945",
      "Sukarno, Rumah Laksamana Maeda, 17 Agustus 1945, pukul 10.00 WIB",
      "Sukarno, Jl.Pegangsaan Timur No.56, 17 Agustus 1945, pukul 03.00 WIB",
      "Sukarno dan Hatta, Rumah Laksamana Maeda, 17 Agustus 1945, pukul 10.00 WIB",
      "Sukarno, Hatta, Achmad Soebardjo, Rumah Laksamana Maeda, 17 Agustus 1945"
    ],
    "correctIndex": 4,
    "explanation": "Teks menyebut Sukarno, Hatta, dan Achmad Soebardjo sebagai perumus, rumah Laksamana Maeda sebagai tempat, serta 17 Agustus 1945 sebagai waktunya.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Kronologi mempunyai hubungan yang erat dengan cara berpikir diakronik. Hal ini terjadi karena penekanan dalam kronologi penulisan sejarah lebih kepada ….",
    "choices": [
      "kehidupan sosial masyarakat",
      "urutan waktu terjadinya peristiwa sejarah",
      "tokoh dalam peristiwa sejarah",
      "ilmu-ilmu bantu apa yang digunakan",
      "ruang terjadinya suatu peristiwa sejarah"
    ],
    "correctIndex": 1,
    "explanation": "Kronologi dan diakronik sama-sama menekankan urutan serta perkembangan peristiwa dalam waktu.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Dalam pembabakan geologi, zaman kehidupan tua yang ditandai perkembangan trilobita dan beragam hewan laut tak bertulang belakang disebut ....",
    "choices": [
      "Arkaikum",
      "Paleozoikum",
      "Mesozoikum",
      "Neozoikum",
      "Praaksara"
    ],
    "correctIndex": 1,
    "explanation": "Paleozoikum dikenal sebagai zaman kehidupan tua dengan perkembangan beragam hewan laut, termasuk trilobita; ini bukan saat kehidupan pertama kali muncul di bumi.",
    "topic": "Konsep dan Penelitian Sejarah"
  },
  {
    "prompt": "Perhatikan ciri-ciri berikut ini!\n1) Disebut zaman reptil\n2) Muncul hewan mamalia\n3) Suhu bumi masih panas\n4) Kerak bumi masih mengalami pembentukan dan belum stabil\n5) Dinosaurus mendominasi kehidupan di daratan\n6) Terjadi masa awal pembentukan protokontinen\nBerdasarkan ciri berikut, zaman Arkaikum ditunjukkan oleh ciri-ciri pada nomor ….",
    "choices": [
      "3, 4, dan 6",
      "1, 2, dan 3",
      "1, 2, dan 5",
      "2, 3, dan 4",
      "3, 4, dan 5"
    ],
    "correctIndex": 0,
    "explanation": "Pada pembabakan yang dipakai soal, suhu tinggi, pembentukan kerak yang belum stabil, dan pembentukan awal protokontinen merupakan ciri Arkaikum, yakni 3, 4, dan 6.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Perhatikan ciri-ciri manusia purba berikut ini!\n1. Bagian belakang kepala menonjol\n2. Memiliki gigi dan rahang yang kuat dan besar\n3. Tidak memiliki dagu, sedangkan bagian mulut menonjol\n4. Memiliki postur tubuh yang tegap dan besar\nManusia purba yang memiliki ciri-ciri berdasarkan ciri-ciri pernyataan di atas adalah ....",
    "choices": [
      "Homo sapiens",
      "Homo erectus",
      "Meganthropus palaeojavanicus",
      "Pithecanthropus erectus",
      "Pithecanthropus wajakensis"
    ],
    "correctIndex": 2,
    "explanation": "Dalam klasifikasi buku sejarah sekolah, rahang serta gigi sangat besar, tubuh tegap, tonjolan belakang kepala, dan tidak berdagu dikaitkan dengan Meganthropus palaeojavanicus.",
    "topic": "Kehidupan Praaksara"
  },
  {
    "prompt": "Menurut teori out of Yunan, nenek moyang bangsa Indonesia Merupakan berasal dari Yunan. Pernyataan teori tersebut didasarkan oleh ....",
    "choices": [
      "persamaan ras antara masyarakat Indonesia dan masyarakat Yunan",
      "persamaan artefak antara masyarakat Indonesia dan masyarakat Yunan",
      "persamaan suku antara masyarakat Indonesia dengan masyarakat Yunan",
      "adanya persamaan dalam penggunaan baju-baju tradisional antara Indonesia dan Yunan",
      "adanya kesamaan kebiasaan-kebiasaan masyarakat Indonesia dengan masyarakat Yunan"
    ],
    "correctIndex": 1,
    "explanation": "Teori Yunan menggunakan kemiripan temuan kebudayaan material, antara lain alat batu, untuk menjelaskan dugaan hubungan dan perpindahan penduduk.",
    "topic": "Kehidupan Praaksara"
  }
];

const SEJARAH_XI_SEEDS: SejarahSeed[] = [
  {
    "prompt": "Salah satu faktor yang mendorong bangsa-bangsa Eropa melakukan penjelajahan samudra adalah terhambatnya jalur perdagangan setelah Konstantinopel dikuasai Turki Usmani. Kondisi tersebut mendorong bangsa Eropa untuk ....",
    "choices": [
      "menghentikan perdagangan dengan wilayah Asia karena dianggap tidak lagi menguntungkan.",
      "mencari jalur pelayaran alternatif untuk memperoleh komoditas perdagangan dari Asia.",
      "menyerahkan kegiatan perdagangan rempah-rempah kepada kerajaan-kerajaan di Asia.",
      "memusatkan seluruh kegiatan perdagangan hanya di kawasan Laut Tengah.",
      "membatasi hubungan ekonomi dengan bangsa-bangsa yang berada di luar Eropa."
    ],
    "correctIndex": 1,
    "explanation": "Hambatan perdagangan melalui jalur lama mendorong pencarian rute laut alternatif menuju sumber komoditas Asia.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Semboyan Gold, Glory, dan Gospel menjadi salah satu pendorong penjelajahan samudra bangsa Barat. Makna ketiga semboyan tersebut secara berurutan adalah ....",
    "choices": [
      "kekayaan, kejayaan, dan penyebaran agama.",
      "perdagangan, kekuasaan, dan pengembangan ilmu pengetahuan.",
      "kekuasaan, pendidikan, dan perluasan wilayah pertanian.",
      "kejayaan, perdagangan, dan pembangunan pusat pemerintahan.",
      "kekayaan, kerja sama, dan pengembangan kebudayaan."
    ],
    "correctIndex": 0,
    "explanation": "Gold berarti kekayaan, glory berarti kejayaan, dan gospel berarti penyebaran agama.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Penguasaan Malaka oleh Portugis memberikan keuntungan strategis bagi bangsa tersebut. Arti penting penguasaan Malaka bagi Portugis adalah ....",
    "choices": [
      "memperoleh pusat pemerintahan untuk mengatur seluruh kerajaan di Nusantara.",
      "menguasai satu-satunya wilayah Asia yang menghasilkan komoditas rempah-rempah.",
      "mendapatkan dukungan politik dari seluruh kerajaan yang berada di kawasan Asia Tenggara.",
      "mengendalikan jalur perdagangan penting yang menghubungkan pedagang dari berbagai wilayah.",
      "menghentikan seluruh kegiatan perdagangan bangsa-bangsa Eropa di kawasan Samudra Hindia."
    ],
    "correctIndex": 3,
    "explanation": "Malaka berada di jalur perdagangan penting yang menghubungkan kawasan Asia dan jaringan pedagang internasional.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Persaingan Portugis dan Spanyol di kawasan Maluku mendorong kedua bangsa menyepakati Perjanjian Saragosa. Tujuan utama perjanjian tersebut adalah ....",
    "choices": [
      "membentuk pemerintahan bersama untuk mengelola perdagangan di Kepulauan Maluku.",
      "menyerahkan seluruh wilayah perdagangan Asia kepada kekuasaan Portugis.",
      "mengatur pembagian wilayah pengaruh Portugis dan Spanyol agar persaingan mereda.",
      "memberikan kebebasan kepada kerajaan lokal untuk mengusir seluruh pedagang asing.",
      "menghentikan kegiatan pelayaran dan perdagangan rempah-rempah di kawasan timur."
    ],
    "correctIndex": 2,
    "explanation": "Perjanjian Saragosa mengatur pembagian pengaruh Portugis dan Spanyol agar persaingan, termasuk di Maluku, mereda.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Cornelis de Houtman awalnya diterima oleh masyarakat Banten, tetapi hubungan kemudian memburuk. Penyebab utama perubahan hubungan tersebut adalah ....",
    "choices": [
      "Belanda menolak membeli komoditas perdagangan yang ditawarkan masyarakat Banten.",
      "masyarakat Banten melarang seluruh kapal asing untuk memasuki kawasan pelabuhan.",
      "penguasa Banten meminta Belanda menghentikan kegiatan pelayaran menuju Nusantara.",
      "Belanda membantu Portugis memperluas pengaruh politiknya di wilayah Banten.",
      "Sikap tidak bersahabat dan upaya memaksakan kehendak dalam perdagangan menimbulkan konflik dengan penguasa Banten."
    ],
    "correctIndex": 4,
    "explanation": "Sikap tidak bersahabat dan pemaksaan kehendak perdagangan rombongan de Houtman menimbulkan konflik dengan Banten.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Persaingan antarpedagang Belanda mendorong pemerintah Belanda menyatukan perusahaan-perusahaan dagang dalam sebuah organisasi. Tujuan utama pembentukan VOC adalah ....",
    "choices": [
      "mengembangkan pendidikan dan kebudayaan masyarakat di wilayah Nusantara.",
      "menyatukan kekuatan dagang Belanda agar mampu menghadapi persaingan bangsa Eropa lainnya.",
      "memberikan kebebasan kepada kerajaan lokal untuk mengatur perdagangan rempah-rempah.",
      "membentuk organisasi yang khusus mengatur hubungan diplomatik antarkerajaan Asia.",
      "menghapus seluruh kegiatan perdagangan swasta yang berlangsung di kawasan Eropa."
    ],
    "correctIndex": 1,
    "explanation": "VOC dibentuk untuk menyatukan kekuatan dagang Belanda serta mengurangi persaingan antarpedagangnya dalam menghadapi pesaing asing.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "VOC memperoleh hak istimewa atau Octroi dari pemerintah Belanda. Tindakan yang menunjukkan pelaksanaan hak tersebut adalah ....",
    "choices": [
      "memberikan kewenangan kepada kerajaan lokal untuk mencetak mata uang sendiri.",
      "membebaskan seluruh pedagang pribumi dari kewajiban membayar pajak perdagangan.",
      "mengizinkan kerajaan Nusantara membentuk pasukan untuk melawan kekuasaan VOC.",
      "menyerahkan pengelolaan pelabuhan kepada para pedagang pribumi secara mandiri.",
      "mencetak uang, membentuk tentara, mengadakan perjanjian, dan menyatakan perang."
    ],
    "correctIndex": 4,
    "explanation": "Hak oktroi memberi VOC kewenangan mencetak uang, membentuk tentara, membuat perjanjian, dan melakukan perang.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "VOC menerapkan pelayaran Hongi untuk mempertahankan monopoli perdagangan rempah-rempah. Kebijakan tersebut dilakukan dengan tujuan ....",
    "choices": [
      "mengawasi perdagangan dan mencegah penjualan rempah-rempah kepada pihak di luar VOC.",
      "membantu masyarakat Maluku mengembangkan kegiatan pelayaran antarpulau.",
      "memberikan perlindungan kepada pedagang pribumi dari persaingan bangsa Eropa.",
      "meningkatkan kebebasan masyarakat dalam menentukan harga hasil perkebunan.",
      "membuka jalur perdagangan baru antara Maluku dan kerajaan-kerajaan di Jawa."
    ],
    "correctIndex": 0,
    "explanation": "Pelayaran hongi mengawasi monopoli dan mencegah perdagangan rempah-rempah dengan pembeli di luar VOC.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "VOC akhirnya mengalami kemunduran akibat berbagai persoalan internal dan eksternal. Faktor internal yang mempercepat kemunduran organisasi tersebut adalah ....",
    "choices": [
      "meningkatnya kerja sama perdagangan antara kerajaan lokal dan pedagang Eropa.",
      "berkurangnya kebutuhan masyarakat Eropa terhadap komoditas dari wilayah Asia.",
      "berkembangnya perdagangan bebas yang memberikan keuntungan bagi para pedagang pribumi.",
      "merebaknya korupsi serta besarnya biaya operasional dan peperangan yang harus ditanggung.",
      "meningkatnya kegiatan pendidikan yang dilakukan oleh pegawai pemerintahan kolonial."
    ],
    "correctIndex": 3,
    "explanation": "Korupsi serta biaya administrasi dan perang yang tinggi membebani keuangan VOC dari dalam.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Pada masa pemerintahan Daendels, pembangunan Jalan Raya Pos Anyer–Panarukan menjadi salah satu kebijakan penting. Pembangunan tersebut terutama bertujuan untuk ....",
    "choices": [
      "mempercepat perjalanan masyarakat pribumi dalam melakukan perdagangan antardaerah.",
      "memperkuat pertahanan Jawa dan mempercepat mobilisasi pasukan menghadapi ancaman Inggris.",
      "menghubungkan seluruh pusat pendidikan yang dibangun pemerintah kolonial Belanda.",
      "memberikan akses kepada petani untuk membuka lahan pertanian baru di sepanjang jalan.",
      "meningkatkan hubungan perdagangan antara kerajaan-kerajaan lokal di Pulau Jawa."
    ],
    "correctIndex": 1,
    "explanation": "Jalan Raya Pos mendukung komunikasi serta mobilisasi militer dalam pertahanan Jawa menghadapi ancaman Inggris.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Raffles menerapkan sistem sewa tanah atau Landrent ketika Inggris berkuasa di Nusantara. Prinsip utama kebijakan tersebut adalah ....",
    "choices": [
      "rakyat menyerahkan seluruh hasil panen kepada pemerintah kolonial sebagai kewajiban.",
      "tanah pertanian diberikan secara cuma-cuma kepada perusahaan milik pemerintah Inggris.",
      "rakyat dianggap sebagai penyewa tanah dan diwajibkan membayar sewa kepada pemerintah.",
      "seluruh tanah pertanian dikelola langsung oleh para bangsawan kerajaan setempat.",
      "pemerintah memberikan kebebasan kepada petani untuk tidak membayar pajak tanah."
    ],
    "correctIndex": 2,
    "explanation": "Landrent menganggap pemerintah sebagai pemegang hak atas tanah sehingga penggarap membayar sewa atau pajak tanah.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Peralihan kekuasaan dari Inggris kepada Belanda menandai berakhirnya masa pemerintahan Inggris di Nusantara. Peristiwa tersebut menunjukkan bahwa ....",
    "choices": [
      "Inggris berhasil mempertahankan seluruh wilayah kekuasaannya di kawasan Asia Tenggara.",
      "kerajaan-kerajaan lokal memperoleh kembali kendali penuh atas seluruh wilayah Nusantara.",
      "Portugis mengambil alih wilayah yang sebelumnya dikuasai oleh pemerintah Inggris.",
      "Belanda kembali memperoleh kekuasaan kolonial atas wilayah Nusantara setelah kesepakatan antarnegara.",
      "pemerintah kolonial menghapus seluruh bentuk penguasaan asing di wilayah kepulauan."
    ],
    "correctIndex": 3,
    "explanation": "Kesepakatan Inggris dan Belanda mengembalikan pemerintahan kolonial di Nusantara kepada Belanda.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Pemerintah Belanda menerapkan Sistem Tanam Paksa ketika kondisi keuangan negara mengalami kesulitan. Kebijakan tersebut terutama dimaksudkan untuk ....",
    "choices": [
      "meningkatkan kesejahteraan petani melalui pengembangan tanaman pangan lokal.",
      "memperluas kepemilikan tanah masyarakat melalui pembagian lahan perkebunan.",
      "memberikan kebebasan kepada petani dalam menentukan jenis tanaman ekspor.",
      "mengurangi ketergantungan Belanda terhadap hasil perdagangan dari wilayah Eropa.",
      "memperoleh pemasukan bagi kas Belanda melalui produksi tanaman ekspor di tanah jajahan."
    ],
    "correctIndex": 4,
    "explanation": "Tanam Paksa berorientasi pada pemasukan kas Belanda melalui komoditas ekspor yang dihasilkan di tanah jajahan.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Pemberian Cultuurprocenten kepada kepala daerah mendorong terjadinya penyimpangan dalam pelaksanaan Tanam Paksa. Hal ini terjadi karena ....",
    "choices": [
      "kepala daerah memperoleh kewenangan untuk membebaskan rakyat dari penanaman wajib.",
      "pemerintah memberikan hadiah berdasarkan keberhasilan meningkatkan hasil produksi tanaman ekspor.",
      "petani memperoleh tambahan upah apabila berhasil memenuhi target tanaman pangan.",
      "kepala daerah diwajibkan mengembalikan seluruh hasil perkebunan kepada masyarakat.",
      "pemerintah memberikan tambahan lahan pertanian kepada rakyat yang mengalami gagal panen."
    ],
    "correctIndex": 1,
    "explanation": "Cultuurprocenten adalah insentif berdasarkan hasil tanaman sehingga mendorong pejabat mengejar produksi, termasuk melalui pemaksaan kepada rakyat.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Karya Max Havelaar yang ditulis Edward Douwes Dekker menjadi salah satu kritik terhadap pelaksanaan Tanam Paksa. Kritik tersebut pada dasarnya bertujuan untuk ....",
    "choices": [
      "mendorong pemerintah Belanda memperluas monopoli perdagangan rempah-rempah.",
      "mengajak masyarakat pribumi meningkatkan produksi tanaman ekspor secara sukarela.",
      "mengungkap penderitaan rakyat akibat eksploitasi dan penyimpangan kebijakan kolonial.",
      "mendukung kebijakan pemerintah kolonial dalam memperluas perkebunan swasta.",
      "membela praktik pemaksaan tenaga kerja untuk meningkatkan pendapatan negara."
    ],
    "correctIndex": 2,
    "explanation": "Max Havelaar mengkritik penindasan dan penyalahgunaan kekuasaan dalam pemerintahan kolonial yang menyengsarakan rakyat.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Penerapan Sistem Ekonomi Liberal membuka kesempatan bagi investor asing untuk menanamkan modal di Nusantara. Dampak kebijakan tersebut adalah ....",
    "choices": [
      "seluruh kegiatan ekonomi diserahkan kepada kerajaan-kerajaan lokal.",
      "pemerintah kolonial menghentikan seluruh kegiatan perkebunan komoditas ekspor.",
      "masyarakat pribumi memperoleh kendali penuh atas perdagangan internasional.",
      "perusahaan asing memperoleh kesempatan mengembangkan perkebunan dan usaha ekonomi.",
      "kegiatan perdagangan swasta digantikan sepenuhnya oleh perusahaan milik kerajaan."
    ],
    "correctIndex": 3,
    "explanation": "Ekonomi liberal membuka ruang bagi modal swasta asing untuk mendirikan serta mengembangkan perkebunan dan usaha lain.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Dalam sistem ekonomi liberal, Koeli Ordonnantie mengatur hubungan kerja antara pengusaha perkebunan dan buruh. Ketentuan Poenale Sanctie kemudian menimbulkan persoalan karena ....",
    "choices": [
      "buruh memperoleh kebebasan untuk meninggalkan pekerjaan tanpa konsekuensi.",
      "perusahaan diwajibkan memberikan tanah dan rumah kepada seluruh pekerjanya.",
      "pemerintah menghapus seluruh peraturan yang mengatur hubungan kerja perkebunan.",
      "buruh memperoleh hak untuk menentukan sendiri besarnya upah dan jam kerja.",
      "buruh yang melarikan diri dapat dikenai sanksi sehingga posisi mereka semakin rentan."
    ],
    "correctIndex": 4,
    "explanation": "Poenale sanctie memungkinkan pemberian sanksi pidana terhadap pelanggaran kontrak kerja, termasuk pekerja yang melarikan diri.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Politik Etis dikenal sebagai Politik Balas Budi karena muncul dari kritik terhadap eksploitasi kolonial. Program utama kebijakan tersebut dikenal dengan Trilogi Van Deventer, yaitu ....",
    "choices": [
      "perdagangan, pertahanan, dan pemerintahan.",
      "irigasi, edukasi, dan emigrasi.",
      "pertanian, perkebunan, dan perdagangan.",
      "demokrasi, industrialisasi, dan modernisasi.",
      "kesehatan, perumahan, dan pembangunan industri."
    ],
    "correctIndex": 1,
    "explanation": "Trilogi Van Deventer terdiri atas irigasi, edukasi, dan emigrasi.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Perlawanan Kesultanan Aceh terhadap Portugis dipengaruhi oleh tindakan monopoli dan pembatasan perdagangan. Salah satu langkah persiapan Aceh dalam menghadapi Portugis adalah ....",
    "choices": [
      "menghentikan seluruh kegiatan perdagangan dengan kerajaan lain di kawasan Asia.",
      "menyerahkan pengelolaan pelabuhan kepada pedagang Portugis untuk sementara waktu.",
      "melengkapi kapal dagang dengan persenjataan serta mendatangkan bantuan militer.",
      "memindahkan pusat pemerintahan ke wilayah yang jauh dari jalur perdagangan.",
      "menjalin persekutuan permanen dengan Portugis untuk menguasai Malaka."
    ],
    "correctIndex": 2,
    "explanation": "Aceh memperkuat persenjataan kapal dan menjalin hubungan untuk memperoleh bantuan militer menghadapi Portugis.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Perlawanan rakyat Ternate terhadap Portugis berlanjut setelah Sultan Khaerun ditangkap dan dibunuh. Di bawah kepemimpinan Sultan Baabullah, perjuangan tersebut menghasilkan ....",
    "choices": [
      "Portugis berhasil diusir dari Ternate sehingga pengaruhnya di wilayah tersebut berakhir.",
      "Kesultanan Ternate menyerahkan seluruh perdagangan cengkih kepada Portugis.",
      "Spanyol mengambil alih kekuasaan Portugis di seluruh wilayah Nusantara.",
      "VOC menyerahkan seluruh hak perdagangan rempah-rempah kepada Kesultanan Ternate.",
      "Portugis memperoleh hak untuk membangun pusat pemerintahan baru di Ternate."
    ],
    "correctIndex": 0,
    "explanation": "Di bawah Sultan Baabullah, perjuangan Ternate berhasil mengusir Portugis dari Ternate pada 1575.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Sultan Agung menyerang Batavia karena keberadaan VOC dianggap mengancam kedaulatan dan kepentingan ekonomi Mataram. Salah satu alasan utama serangan tersebut adalah ....",
    "choices": [
      "VOC membantu Mataram memperluas perdagangan ke wilayah Semenanjung Malaya.",
      "VOC memberikan pengakuan politik terhadap seluruh wilayah kekuasaan Mataram.",
      "VOC menghapus monopoli perdagangan dan memberikan kebebasan kepada pedagang Mataram.",
      "VOC menghalangi perdagangan Mataram dan menolak mengakui kedaulatan kerajaan tersebut.",
      "VOC meminta Mataram menjadi pusat pemerintahan seluruh wilayah jajahan Belanda."
    ],
    "correctIndex": 3,
    "explanation": "VOC menghambat kepentingan perdagangan dan kedaulatan Mataram sehingga Sultan Agung menyerang Batavia.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Perlawanan Kesultanan Banten terhadap VOC melemah ketika terjadi konflik internal antara Sultan Ageng Tirtayasa dan Sultan Haji. Kondisi tersebut dimanfaatkan VOC dengan cara ....",
    "choices": [
      "membantu Sultan Ageng memperkuat pertahanan dan memperluas wilayah Banten.",
      "mendukung Sultan Haji dalam perebutan kekuasaan sehingga pengaruh VOC semakin kuat.",
      "menyerahkan seluruh kegiatan perdagangan kepada para pedagang Banten.",
      "menarik seluruh pasukan dari Batavia untuk menghindari konflik dengan Banten.",
      "membentuk persekutuan setara dengan kedua pihak tanpa campur tangan politik."
    ],
    "correctIndex": 1,
    "explanation": "VOC mendukung Sultan Haji dalam konflik dengan Sultan Ageng Tirtayasa dan memperkuat pengaruhnya di Banten.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Perang Diponegoro tidak hanya dipicu oleh pembangunan jalan yang melewati makam leluhur, tetapi juga oleh berbagai persoalan sosial dan politik. Salah satu sebab umum yang memperkuat perlawanan tersebut adalah ....",
    "choices": [
      "meningkatnya kesejahteraan bangsawan akibat kebijakan ekonomi pemerintah kolonial.",
      "berkurangnya campur tangan Belanda dalam urusan internal Kerajaan Mataram.",
      "menyempitnya wilayah kekuasaan kerajaan, beban pajak, kerja paksa, dan campur tangan kolonial.",
      "terbukanya kesempatan rakyat untuk menentukan kebijakan pemerintahan kolonial.",
      "meningkatnya dukungan pemerintah kolonial terhadap kemandirian kerajaan-kerajaan Jawa."
    ],
    "correctIndex": 2,
    "explanation": "Campur tangan kolonial, penyempitan kekuasaan kerajaan, pajak, dan kerja paksa memperbesar ketegangan yang melatarbelakangi Perang Diponegoro.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Dalam menghadapi perlawanan Pangeran Diponegoro, Belanda menerapkan strategi Benteng Stelsel. Strategi tersebut dilakukan dengan cara ....",
    "choices": [
      "membangun benteng di lokasi strategis untuk mempersempit ruang gerak pasukan lawan.",
      "memusatkan seluruh pasukan di satu wilayah agar dapat menyerang secara bersamaan.",
      "menghentikan pembangunan pos pertahanan dan mengandalkan perundingan politik.",
      "memberikan wilayah kekuasaan baru kepada pasukan yang bersedia menghentikan perlawanan.",
      "memindahkan pusat pemerintahan kolonial agar terhindar dari serangan gerilya."
    ],
    "correctIndex": 0,
    "explanation": "Benteng Stelsel membangun jaringan benteng dan jalur penghubung untuk membatasi mobilitas pasukan Diponegoro.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Perlawanan Demak terhadap Portugis di Malaka dilakukan melalui serangan yang dipimpin Adipati Unus. Serangan tersebut belum berhasil mencapai tujuan karena ....",
    "choices": [
      "Portugis memperoleh bantuan langsung dari seluruh kerajaan Islam di Nusantara.",
      "Demak tidak memperoleh dukungan dari kerajaan lain yang menentang Portugis.",
      "pasukan Demak memilih menghentikan perjuangan sebelum mencapai wilayah Malaka.",
      "Portugis meninggalkan Malaka sebelum pasukan Demak tiba di kawasan tersebut.",
      "jarak yang jauh, persiapan yang kurang matang, dan persenjataan yang tidak seimbang."
    ],
    "correctIndex": 4,
    "explanation": "Jarak ekspedisi, persoalan persiapan serta logistik, dan kekuatan pertahanan Portugis menyulitkan serangan Demak ke Malaka.",
    "topic": "Kolonialisme dan Perlawanan"
  },
  {
    "prompt": "Pergerakan nasional ditandai oleh perubahan corak perjuangan dari perlawanan yang bersifat kedaerahan menuju gerakan yang memiliki cita-cita kebangsaan. Hal yang paling tepat menjelaskan perubahan tersebut adalah ....",
    "choices": [
      "perjuangan mulai diarahkan untuk membangun kesadaran dan persatuan seluruh bangsa melalui organisasi modern.",
      "perjuangan sepenuhnya diserahkan kepada pemerintah kolonial melalui lembaga perwakilan rakyat.",
      "setiap kerajaan kembali memperkuat wilayahnya tanpa menjalin hubungan dengan kelompok lain.",
      "perlawanan bersenjata menjadi satu-satunya cara untuk memperoleh dukungan masyarakat luas.",
      "para tokoh pergerakan mengutamakan kepentingan daerah dibandingkan tujuan kemerdekaan bersama."
    ],
    "correctIndex": 0,
    "explanation": "Organisasi modern dan cita-cita kebangsaan memperluas perjuangan melampaui kepentingan kerajaan atau daerah.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Tekanan dan penderitaan akibat penjajahan yang berlangsung lama menumbuhkan rasa senasib di antara masyarakat. Dalam materi pergerakan nasional, keadaan tersebut digolongkan sebagai faktor internal karena ....",
    "choices": [
      "muncul akibat perkembangan pemikiran politik di negara-negara Eropa.",
      "berasal dari pengalaman dan kondisi masyarakat yang hidup di bawah kekuasaan kolonial.",
      "dipengaruhi kemenangan negara Asia dalam menghadapi kekuatan Eropa.",
      "berkembang melalui hubungan organisasi Indonesia dengan gerakan internasional.",
      "merupakan dampak langsung dari perubahan kebijakan luar negeri pemerintah Belanda."
    ],
    "correctIndex": 1,
    "explanation": "Faktor internal berasal dari kondisi masyarakat sendiri, termasuk pengalaman bersama menderita akibat penjajahan.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Kemenangan Jepang atas Rusia memberikan pengaruh terhadap bangsa-bangsa Asia yang masih berada di bawah penjajahan. Pengaruh penting peristiwa tersebut bagi pergerakan nasional adalah ....",
    "choices": [
      "membuktikan bahwa bangsa Asia harus meminta perlindungan negara-negara Eropa.",
      "mendorong organisasi di Asia menghentikan perjuangan politik dan sosial.",
      "menumbuhkan keyakinan bahwa bangsa Asia mampu mengalahkan kekuatan Barat.",
      "menyebabkan seluruh negara Eropa meninggalkan wilayah jajahannya di Asia.",
      "menjadikan perjuangan kemerdekaan hanya dapat dilakukan melalui peperangan laut."
    ],
    "correctIndex": 2,
    "explanation": "Kemenangan Jepang atas Rusia memberi dorongan psikologis bahwa kekuatan Eropa dapat dikalahkan bangsa Asia.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Penerapan pendidikan Barat dalam Politik Etis melahirkan sebagian masyarakat pribumi yang memperoleh pendidikan modern. Kelompok terpelajar tersebut berperan dalam pergerakan nasional karena ....",
    "choices": [
      "menggantikan seluruh pemimpin tradisional dalam pemerintahan kerajaan.",
      "menghindari pembahasan persoalan sosial dan politik masyarakat pribumi.",
      "mendukung kebijakan kolonial tanpa mempertimbangkan kepentingan bangsa.",
      "menyebarkan gagasan kebangsaan dan mengorganisasi perjuangan melalui cara modern.",
      "membatasi akses pendidikan agar hanya kelompok bangsawan yang dapat belajar."
    ],
    "correctIndex": 3,
    "explanation": "Kelompok terpelajar mengembangkan gagasan kebangsaan dan menggunakan organisasi, pendidikan, serta pers sebagai alat perjuangan.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Salah satu ciri strategi radikal nonkooperatif adalah keyakinan bahwa kemerdekaan harus diperjuangkan oleh bangsa Indonesia sendiri. Sikap tersebut menunjukkan bahwa organisasi radikal ....",
    "choices": [
      "mengutamakan kerja sama dengan pemerintah kolonial untuk memperoleh jabatan.",
      "menganggap perubahan kebijakan kolonial sudah cukup untuk memenuhi cita-cita bangsa.",
      "membatasi perjuangan pada peningkatan kesejahteraan kelompok tertentu.",
      "menempatkan Volksraad sebagai satu-satunya sarana mencapai kemerdekaan.",
      "menolak bergantung pada bantuan pemerintah kolonial dalam memperjuangkan kemerdekaan."
    ],
    "correctIndex": 4,
    "explanation": "Nonkooperasi menolak ketergantungan dan kerja sama politik dengan pemerintah kolonial dalam mencapai kemerdekaan.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Indische Partij dikenal sebagai organisasi politik yang memiliki semangat nasionalisme modern. Keistimewaan organisasi ini dibandingkan organisasi yang hanya bergerak di bidang sosial budaya adalah ....",
    "choices": [
      "secara terbuka membawa gagasan persatuan dan kepentingan politik Hindia sebagai tanah air bersama.",
      "membatasi keanggotaan hanya bagi pegawai pemerintah kolonial yang telah diangkat tetap.",
      "mengutamakan kegiatan ekonomi tanpa menyampaikan kritik terhadap kekuasaan kolonial.",
      "menjadikan pendidikan keterampilan sebagai satu-satunya tujuan perjuangan organisasi.",
      "menghindari penggunaan gagasan kebangsaan agar tidak berhadapan dengan pemerintah."
    ],
    "correctIndex": 0,
    "explanation": "Indische Partij secara terbuka memperjuangkan persatuan penduduk Hindia dan kepentingan politik bersama melawan kolonialisme.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Semboyan Indische Partij, yaitu Indie los van Holland dan Indie voor Indier, mencerminkan cita-cita ....",
    "choices": [
      "memperkuat hubungan politik Hindia dengan pemerintah Belanda.",
      "mewujudkan Hindia yang bebas dari Belanda dan menjadi milik seluruh penduduk Indonesia.",
      "memberikan hak istimewa kepada kelompok tertentu dalam pemerintahan kolonial.",
      "membangun pemerintahan yang tetap bergantung pada keputusan kerajaan Eropa.",
      "membatasi gerakan kebangsaan pada kelompok masyarakat yang memiliki keturunan Eropa."
    ],
    "correctIndex": 1,
    "explanation": "Kedua semboyan menuntut Hindia lepas dari Belanda dan menjadi tanah air bagi penduduknya.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Artikel Als ik een Nederlander was karya Ki Hajar Dewantara berisi kritik terhadap pemerintah kolonial. Kritik tersebut menunjukkan bahwa ....",
    "choices": [
      "tokoh pergerakan menerima kebijakan kolonial selama memberi keuntungan ekonomi.",
      "organisasi politik harus menghindari pembahasan mengenai perlakuan pemerintah terhadap rakyat.",
      "tulisan dan gagasan dapat digunakan sebagai sarana menyampaikan kritik terhadap ketidakadilan kolonial.",
      "perjuangan nasional hanya dapat dilakukan melalui pembentukan pasukan bersenjata.",
      "pendidikan tidak memiliki hubungan dengan tumbuhnya kesadaran kebangsaan."
    ],
    "correctIndex": 2,
    "explanation": "Artikel Ki Hajar Dewantara menunjukkan penggunaan tulisan sebagai sarana kritik terhadap ketidakadilan kolonial.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Indische Sociaal-Democratische Vereeniging (ISDV) menjadi akar perkembangan organisasi komunis di Hindia. Perubahan organisasi tersebut memperlihatkan bahwa ....",
    "choices": [
      "organisasi pergerakan tidak pernah mengalami perubahan ideologi dan nama.",
      "gerakan nasional hanya berkembang melalui organisasi yang bergerak di bidang pendidikan.",
      "seluruh organisasi pergerakan memiliki tujuan dan strategi yang sama persis.",
      "gagasan sosialisme dan komunisme turut memengaruhi perkembangan organisasi politik di Indonesia.",
      "pemerintah kolonial membentuk organisasi komunis untuk mendukung monopoli perdagangan."
    ],
    "correctIndex": 3,
    "explanation": "Perkembangan ISDV memperlihatkan pengaruh sosialisme dan komunisme terhadap organisasi politik di Hindia.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Setelah PKI mengorganisasi aksi pemogokan dan pemberontakan, pemerintah kolonial memperketat pengawasan terhadap organisasi lain. Dampak kebijakan tersebut bagi pergerakan nasional adalah ....",
    "choices": [
      "seluruh organisasi memperoleh kebebasan lebih luas untuk menyampaikan tuntutan.",
      "pemerintah kolonial memberikan kesempatan kepada aktivis untuk mengelola pemerintahan.",
      "hubungan ant organisasi pergerakan menjadi sepenuhnya bebas dari pengawasan.",
      "organisasi pergerakan berhenti menggunakan media dan kegiatan politik.",
      "ruang gerak aktivis dan organisasi pergerakan semakin terbatas."
    ],
    "correctIndex": 4,
    "explanation": "Pengawasan dan represi kolonial setelah aksi PKI mempersempit ruang kegiatan organisasi serta para aktivis.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Indische Vereeniging yang didirikan oleh mahasiswa Indonesia di Belanda pada awalnya bersifat moderat. Perubahan menjadi Perhimpunan Indonesia menunjukkan ....",
    "choices": [
      "berkembangnya orientasi perjuangan menuju penentuan nasib sendiri dan persatuan menghadapi Belanda.",
      "keputusan untuk meninggalkan cita-cita kemerdekaan dan mendukung pemerintahan kolonial.",
      "perubahan organisasi menjadi perkumpulan yang hanya mengurus kepentingan mahasiswa.",
      "penolakan terhadap gagasan persatuan karena perjuangan harus dilakukan secara kedaerahan.",
      "keinginan untuk menyerahkan perjuangan politik kepada organisasi di Belanda."
    ],
    "correctIndex": 0,
    "explanation": "Perubahan menjadi Perhimpunan Indonesia mencerminkan orientasi kebangsaan dan tuntutan penentuan nasib sendiri yang makin kuat.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Tiga asas pokok Perhimpunan Indonesia menekankan penentuan nasib sendiri, kemampuan sendiri, dan persatuan. Ketiga asas tersebut memiliki hubungan erat karena ....",
    "choices": [
      "kemerdekaan hanya dapat diperoleh jika bangsa Indonesia bergantung pada kekuatan asing.",
      "kemandirian dan persatuan menjadi landasan bangsa untuk memperjuangkan kemerdekaannya sendiri.",
      "persatuan diperlukan untuk menghindari keterlibatan rakyat dalam perjuangan.",
      "penentuan nasib sendiri berarti setiap daerah harus membentuk negara terpisah.",
      "kemampuan sendiri hanya berkaitan dengan kegiatan ekonomi dan tidak menyangkut politik."
    ],
    "correctIndex": 1,
    "explanation": "Persatuan dan kemampuan sendiri mendukung perjuangan bangsa menentukan nasibnya tanpa bergantung pada penjajah.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Partai Nasional Indonesia (PNI) menggalang perjuangan melalui organisasi yang bertujuan mencapai kemerdekaan Indonesia. Strategi tersebut memperlihatkan pentingnya ....",
    "choices": [
      "mengutamakan kepentingan pribadi para pemimpin organisasi.",
      "membatasi partisipasi masyarakat dalam kegiatan politik kebangsaan.",
      "mengembangkan organisasi sebagai alat konsolidasi dan pendidikan politik bangsa.",
      "menunggu perubahan kebijakan kolonial tanpa membangun kekuatan rakyat.",
      "menyerahkan seluruh keputusan perjuangan kepada lembaga kolonial."
    ],
    "correctIndex": 2,
    "explanation": "Organisasi menjadi wadah konsolidasi kekuatan serta pendidikan politik untuk mencapai kemerdekaan.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Terbentuknya PPPKI yang dipelopori PNI memperlihatkan adanya upaya kerja sama ant organisasi kebangsaan. Tujuan penting kerja sama tersebut adalah ....",
    "choices": [
      "menyatukan seluruh organisasi di bawah kendali pemerintah kolonial.",
      "menghapus perbedaan pandangan dengan melarang organisasi memiliki asas sendiri.",
      "mengalihkan perjuangan kemerdekaan menjadi kegiatan sosial yang tidak bersifat politik.",
      "memperkuat koordinasi dan persatuan berbagai organisasi politik kebangsaan.",
      "membatasi hubungan organisasi agar tidak berkembang menjadi gerakan nasional."
    ],
    "correctIndex": 3,
    "explanation": "PPPKI berupaya mengoordinasikan organisasi kebangsaan dan memperkuat persatuan politik menghadapi kolonialisme.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Setelah PNI mengalami perpecahan, muncul Partindo dan Pendidikan Nasional Indonesia atau PNI-Baru. Peristiwa tersebut menunjukkan bahwa ....",
    "choices": [
      "seluruh tokoh pergerakan memiliki pandangan yang sama mengenai cara berjuang.",
      "organisasi kebangsaan tidak mengalami perbedaan strategi dalam mencapai kemerdekaan.",
      "perpecahan organisasi selalu menyebabkan berakhirnya seluruh gerakan nasional.",
      "pemerintah kolonial memberikan kebebasan penuh kepada partai untuk menentukan kebijakan.",
      "dinamika internal dan perbedaan pandangan dapat melahirkan organisasi dengan pendekatan perjuangan berbeda."
    ],
    "correctIndex": 4,
    "explanation": "Perbedaan pandangan strategi dapat melahirkan organisasi baru, seperti Partindo dan Pendidikan Nasional Indonesia.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Partindo semakin berkembang setelah Soekarno bergabung, tetapi kemudian menghadapi pembatasan dari pemerintah kolonial. Keadaan ini menunjukkan bahwa ....",
    "choices": [
      "organisasi yang berkembang dan memiliki pengaruh politik dapat dianggap mengancam kekuasaan kolonial.",
      "pemerintah kolonial mendukung semua organisasi yang menuntut kemerdekaan.",
      "kegiatan politik kebangsaan tidak pernah mendapat pengawasan pemerintah kolonial.",
      "pemerintah kolonial hanya membatasi organisasi yang bergerak dalam bidang pendidikan.",
      "popularitas organisasi selalu membuat pemerintah kolonial memberikan bantuan."
    ],
    "correctIndex": 0,
    "explanation": "Organisasi berpengaruh yang menuntut kemerdekaan dipandang sebagai ancaman terhadap kekuasaan kolonial.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Strategi moderat kooperatif dilakukan dengan menghindari konfrontasi langsung dan bersedia bekerja sama dengan pemerintah kolonial. Pilihan strategi tersebut dapat dipahami sebagai ....",
    "choices": [
      "upaya meninggalkan cita-cita kemerdekaan demi memperoleh kedudukan dalam pemerintahan.",
      "usaha membangun kekuatan melalui jalur yang dianggap masih dapat dimanfaatkan di bawah pemerintahan kolonial.",
      "penolakan terhadap seluruh bentuk organisasi modern sebagai alat perjuangan.",
      "keputusan untuk mengutamakan perjuangan bersenjata dibandingkan kegiatan politik.",
      "bentuk dukungan terhadap monopoli dan eksploitasi ekonomi pemerintah kolonial."
    ],
    "correctIndex": 1,
    "explanation": "Kooperasi menggunakan peluang dalam lembaga dan jalur politik yang masih tersedia untuk memperjuangkan kepentingan bangsa.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Penangkapan sejumlah tokoh pergerakan dan pembatasan kegiatan berserikat oleh Belanda mendorong sebagian organisasi memilih strategi moderat. Hubungan sebab akibat yang tepat adalah ....",
    "choices": [
      "penangkapan tokoh membuat seluruh organisasi menghentikan tujuan kemerdekaan.",
      "pembatasan organisasi menyebabkan pemerintah kolonial memberikan kebebasan politik yang lebih luas.",
      "tekanan kolonial membuat sebagian tokoh mempertimbangkan jalur perjuangan yang lebih hati-hati dan kooperatif.",
      "tekanan kolonial mendorong semua organisasi beralih menjadi organisasi perdagangan.",
      "kebijakan kolonial menghilangkan perbedaan strategi di antara para tokoh pergerakan."
    ],
    "correctIndex": 2,
    "explanation": "Penangkapan serta pembatasan organisasi mendorong sebagian tokoh mempertimbangkan strategi yang lebih hati-hati dan kooperatif.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Budi Utomo pada awal berdirinya berfokus pada pendidikan dan sosial budaya, kemudian kegiatannya berkembang ke bidang politik. Perkembangan tersebut menunjukkan ....",
    "choices": [
      "organisasi modern selalu mempertahankan satu bidang kegiatan sejak awal berdiri.",
      "organisasi sosial budaya tidak memiliki hubungan dengan perubahan masyarakat.",
      "kegiatan politik hanya dapat dilakukan oleh organisasi yang menolak pendidikan.",
      "pendidikan dan kegiatan sosial dapat menjadi landasan berkembangnya kesadaran serta partisipasi politik.",
      "pergerakan nasional tidak membutuhkan dukungan kelompok terpelajar."
    ],
    "correctIndex": 3,
    "explanation": "Pendidikan dan kegiatan sosial dapat menumbuhkan kesadaran kebangsaan yang kemudian berkembang menjadi partisipasi politik.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Sebagian besar anggota Budi Utomo berasal dari kalangan pegawai pemerintah kolonial. Kondisi tersebut dapat membantu menjelaskan mengapa ....",
    "choices": [
      "Budi Utomo sejak awal mengorganisasi pemberontakan bersenjata terhadap Belanda.",
      "seluruh anggota Budi Utomo menolak keterlibatan dalam kegiatan sosial budaya.",
      "Budi Utomo hanya menerima anggota dari kalangan petani dan buruh perkebunan.",
      "organisasi tersebut tidak pernah mengalami perubahan orientasi perjuangan.",
      "organisasi tersebut memiliki basis anggota yang relatif terdidik dan dekat dengan lingkungan birokrasi."
    ],
    "correctIndex": 4,
    "explanation": "Basis pegawai serta kaum terdidik menghubungkan Budi Utomo dengan lingkungan birokrasi dan memengaruhi corak gerakannya.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Parindra berupaya memperbaiki perekonomian rakyat melalui rukun tani, serikat pekerja, swadesi ekonomi, dan pendirian bank. Program-program tersebut menunjukkan bahwa Parindra ....",
    "choices": [
      "memandang perbaikan ekonomi rakyat sebagai salah satu bagian penting dari perjuangan kebangsaan.",
      "menganggap persoalan ekonomi tidak berkaitan dengan kemerdekaan Indonesia.",
      "hanya memperjuangkan kepentingan perusahaan asing yang beroperasi di Nusantara.",
      "menolak keterlibatan masyarakat dalam kegiatan ekonomi dan organisasi sosial.",
      "memusatkan seluruh kegiatan pada tuntutan politik tanpa program kesejahteraan."
    ],
    "correctIndex": 0,
    "explanation": "Program tani, pekerja, swadesi, dan perbankan menunjukkan perhatian Parindra pada penguatan ekonomi rakyat.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Gerindo memiliki tujuan mencapai Indonesia merdeka sekaligus memperkuat ekonomi dan kesejahteraan buruh. Cakupan tujuan tersebut memperlihatkan bahwa perjuangan nasional ....",
    "choices": [
      "hanya berorientasi pada pergantian pemimpin pemerintahan kolonial.",
      "menghubungkan cita-cita kemerdekaan dengan peningkatan kesejahteraan sosial dan ekonomi rakyat.",
      "mengabaikan kelompok pekerja dan masyarakat yang mengalami kesulitan ekonomi.",
      "membatasi kegiatan organisasi pada perundingan dengan pemerintah kolonial.",
      "menempatkan kepentingan kelompok elite di atas kepentingan masyarakat luas."
    ],
    "correctIndex": 1,
    "explanation": "Tujuan Gerindo menghubungkan kemerdekaan politik dengan kesejahteraan sosial serta ekonomi rakyat.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Perubahan Sarekat Dagang Islam menjadi Sarekat Islam setelah kepemimpinan beralih kepada HOS Cokroaminoto menunjukkan ....",
    "choices": [
      "organisasi tersebut meninggalkan seluruh kegiatan ekonomi dan hanya bergerak dalam bidang pendidikan.",
      "organisasi menolak keterlibatan masyarakat di luar kelompok pedagang.",
      "organisasi memperluas orientasi gerak sehingga tidak hanya berfokus pada kepentingan pedagang.",
      "organisasi berubah menjadi lembaga pemerintahan yang berada di bawah kendali Belanda.",
      "organisasi menghentikan kegiatan dan menyerahkan kepemimpinannya kepada pemerintah kolonial."
    ],
    "correctIndex": 2,
    "explanation": "Perubahan menjadi Sarekat Islam memperluas gerak dan basis keanggotaan melampaui kelompok pedagang.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Perpecahan Sarekat Islam menjadi SI Putih dan SI Merah memperlihatkan adanya ....",
    "choices": [
      "kesamaan mutlak pandangan ideologi di antara seluruh anggota organisasi.",
      "keputusan organisasi untuk menghentikan seluruh kegiatan sosial dan politik.",
      "keberhasilan pemerintah kolonial menyatukan seluruh organisasi pergerakan.",
      "perbedaan pengaruh dan pandangan ideologis yang menimbulkan konflik internal organisasi.",
      "perubahan Sarekat Islam menjadi organisasi yang hanya mengurus perdagangan."
    ],
    "correctIndex": 3,
    "explanation": "Perpecahan SI Putih dan SI Merah mencerminkan perbedaan ideologi serta pengaruh kelompok dalam organisasi.",
    "topic": "Pergerakan Nasional"
  },
  {
    "prompt": "Radikal nonkooperatif dan moderat kooperatif memiliki perbedaan dalam hubungan dengan pemerintah kolonial, tetapi keduanya memiliki persamaan mendasar. Persamaan tersebut adalah ....",
    "choices": [
      "keduanya selalu menggunakan pemberontakan bersenjata sebagai cara utama perjuangan.",
      "keduanya menolak penggunaan organisasi sebagai alat untuk mencapai tujuan.",
      "keduanya mendukung keberlanjutan kekuasaan kolonial di Indonesia.",
      "keduanya hanya memperjuangkan kepentingan kelompok masyarakat tertentu.",
      "keduanya memiliki visi kebangsaan dan menggunakan organisasi sebagai sarana perjuangan nasional."
    ],
    "correctIndex": 4,
    "explanation": "Kedua strategi menggunakan organisasi dan membawa visi kebangsaan, meskipun berbeda dalam sikap terhadap kerja sama dengan pemerintah kolonial.",
    "topic": "Pergerakan Nasional"
  }
];

function createQuestions(seeds: SejarahSeed[], prefix: string): Question[] {
  return seeds.map((item, index) => ({
    id: `${prefix}-${String(index + 1).padStart(2, "0")}`,
    // Mengikuti kategori penyimpanan ujian sekolah IPAS yang sudah ada.
    category: "TIU",
    topic: item.topic,
    prompt: item.prompt,
    choices: item.choices.map((label, choiceIndex) => ({
      id: String.fromCharCode(97 + choiceIndex),
      label,
      score: choiceIndex === item.correctIndex ? 5 : 0,
    })),
    explanation: item.explanation,
  }));
}

export const UJIAN_SEJARAH_X_PACKAGE: ExamPackage = {
  id: "ujian-sejarah-kelas-x-sas-ganjil-2026",
  kind: "mini",
  title: "Sejarah Kelas X — SAS Ganjil 2026",
  description: "49 soal Sejarah Kelas X tentang konsep dan penelitian sejarah, historiografi, serta kehidupan praaksara.",
  questions: createQuestions(SEJARAH_X_SEEDS, "ujian-sejarah-x-2026"),
  durationMinutes: 90,
};

export const UJIAN_SEJARAH_XI_PACKAGE: ExamPackage = {
  id: "ujian-sejarah-kelas-xi-sas-ganjil-2026",
  kind: "mini",
  title: "Sejarah Kelas XI — SAS Ganjil 2026",
  description: "50 soal Sejarah Kelas XI tentang kolonialisme, perlawanan terhadap penjajahan, dan pergerakan nasional.",
  questions: createQuestions(SEJARAH_XI_SEEDS, "ujian-sejarah-xi-2026"),
  durationMinutes: 90,
};
