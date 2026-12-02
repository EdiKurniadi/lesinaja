import type { Question } from "./types";

type SilogismeDrillSeed = {
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

const silogismeSeeds: SilogismeDrillSeed[] = [
  // =========================================================================
  // PAKET 1 — FONDASI IMPLIKASI, KATEGORIS & JEBAKAN KUANTOR (Soal 01–10)
  // Kunci: 01:C(2), 02:E(4), 03:A(0), 04:B(1), 05:D(3), 06:A(0), 07:D(3), 08:B(1), 09:E(4), 10:C(2)
  // =========================================================================
  {
    prompt:
      "Jika ibu memasak sup, ibu tidak membeli daging. Jika ibu pergi ke pasar, ibu membeli daging. Hari ini ibu memasak sup.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ibu membeli sayur di pasar hari ini.",
      "Ibu pergi ke pasar tanpa membeli daging.",
      "Ibu tidak pergi ke pasar hari ini.",
      "Ibu pergi ke pasar setelah memasak sup.",
      "Ibu membeli daging untuk memasak sup.",
    ],
    answer: 2,
    explanation:
      "Misalkan $S$: ibu memasak sup, $D$: ibu membeli daging, dan $P$: ibu pergi ke pasar.\n- Premis 1 ($S \\to \\neg D$) dengan fakta $S$ menghasilkan $\\neg D$ (ibu tidak membeli daging).\n- Premis 2 ($P \\to D$) dengan $\\neg D$ (Modus Tollens) menghasilkan $\\neg P$ (ibu tidak pergi ke pasar hari ini).\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Semua konsultan senior memiliki sertifikat profesi. Sebagian konsultan senior bekerja paruh waktu. Tidak ada pemegang sertifikat profesi yang melanggar kode etik.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Semua pemegang sertifikat profesi bekerja paruh waktu.",
      "Ada konsultan senior yang melanggar kode etik.",
      "Tidak ada pekerja paruh waktu yang memiliki sertifikat profesi.",
      "Semua pekerja paruh waktu merupakan konsultan senior.",
      "Ada pekerja paruh waktu yang tidak melanggar kode etik.",
    ],
    answer: 4,
    explanation:
      "Sebagian konsultan senior bekerja paruh waktu; karena semua konsultan senior memiliki sertifikat profesi dan tidak ada pemegang sertifikat profesi yang melanggar kode etik, maka bagian yang bekerja paruh waktu tersebut pasti tidak melanggar kode etik.\nJadi, ada pekerja paruh waktu yang tidak melanggar kode etik (opsi E).",
  },
  {
    prompt:
      "Tidak ada proyek bernilai di atas Rp5 miliar yang dikerjakan tanpa tender. Semua proyek jembatan bernilai di atas Rp5 miliar. Sebagian proyek di Kabupaten Z merupakan proyek jembatan.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ada proyek di Kabupaten Z yang dikerjakan melalui tender.",
      "Semua proyek di Kabupaten Z dikerjakan melalui tender.",
      "Ada proyek jembatan yang dikerjakan tanpa tender.",
      "Setiap proyek yang melalui tender merupakan proyek jembatan.",
      "Seluruh proyek di Kabupaten Z bernilai di atas Rp5 miliar.",
    ],
    answer: 0,
    explanation:
      "Kalimat \"tidak ada proyek di atas Rp5 miliar yang dikerjakan tanpa tender\" ekuivalen dengan \"semua proyek di atas Rp5 miliar dikerjakan melalui tender\". Karena semua proyek jembatan bernilai di atas Rp5 miliar dan sebagian proyek di Kabupaten Z adalah proyek jembatan, maka ada proyek di Kabupaten Z yang dikerjakan melalui tender.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Tidak semua pengunjung perpustakaan datang untuk membaca. Hari ini Desta mengunjungi perpustakaan.\n\nApa yang dapat dipastikan tentang tujuan kunjungan Desta?",
    choices: [
      "Desta pasti datang bukan untuk membaca.",
      "Belum dapat dipastikan apakah Desta datang untuk membaca.",
      "Desta pasti datang untuk membaca.",
      "Desta datang untuk meminjam buku.",
      "Desta datang untuk bekerja sebagai pustakawan.",
    ],
    answer: 1,
    explanation:
      "Pernyataan \"tidak semua pengunjung datang untuk membaca\" berarti sebagian pengunjung datang bukan untuk membaca dan bisa pula sebagian lainnya datang untuk membaca. Karena Desta bisa termasuk kelompok mana saja, tujuan kunjungan Desta belum dapat dipastikan.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Jika hujan turun lebat, jalan utama tergenang air. Jika jalan utama tergenang air, bus kota dialihkan ke jalur lingkar. Pagi ini hujan turun lebat.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Jalan utama tergenang air, tetapi bus kota tetap melintasi jalur utama.",
      "Jalan utama tidak tergenang air, tetapi bus kota dialihkan ke jalur lingkar.",
      "Jalan utama tidak tergenang air dan bus kota tetap melintasi jalur utama.",
      "Jalan utama tergenang air dan bus kota dialihkan ke jalur lingkar.",
      "Hujan turun lebat, tetapi jalur lingkar tidak dilalui bus kota pagi ini.",
    ],
    answer: 3,
    explanation:
      "Dari fakta hujan turun lebat dan premis 1 ($H \\to G$), diperoleh jalan utama tergenang air ($G$). Lalu dari $G$ dan premis 2 ($G \\to L$), diperoleh bus kota dialihkan ke jalur lingkar ($L$).\nJadi, $G \\land L$ benar (opsi D).",
  },
  {
    prompt:
      "Semua pegawai baru wajib mengikuti pelatihan dasar. Semua peserta pelatihan dasar memperoleh kartu akses gedung. Tidak ada pemegang kartu akses gedung yang dilarang masuk ruang rapat umum.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Tidak ada pegawai baru yang dilarang masuk ruang rapat umum.",
      "Sebagian pegawai baru tidak memperoleh kartu akses gedung.",
      "Semua pemilik kartu akses gedung adalah pegawai baru.",
      "Ada peserta pelatihan dasar yang dilarang masuk ruang rapat umum.",
      "Setiap orang yang boleh masuk ruang rapat umum adalah pegawai baru.",
    ],
    answer: 0,
    explanation:
      "Dengan rantai kategoris: Pegawai Baru $\\to$ Peserta Pelatihan Dasar $\\to$ Pemegang Kartu Akses Gedung $\\to$ Tidak Dilarang Masuk Ruang Rapat Umum. Maka seluruh pegawai baru tidak dilarang masuk ruang rapat umum.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Jika server utama mengalami gangguan, seluruh layanan daring terhenti. Saat ini layanan daring tetap berjalan normal.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Server utama mengalami gangguan, tetapi layanan daring tetap berjalan normal.",
      "Sebagian layanan daring terhenti meskipun server utama tidak terganggu.",
      "Jika server utama tidak terganggu, seluruh layanan daring pasti terhenti.",
      "Server utama tidak mengalami gangguan.",
      "Belum dapat dipastikan apakah server utama mengalami gangguan.",
    ],
    answer: 3,
    explanation:
      "Misalkan $G$: server utama terganggu dan $T$: seluruh layanan daring terhenti ($G \\to T$). Fakta bahwa layanan daring berjalan normal berarti $\\neg T$. Dengan Modus Tollens, disimpulkan $\\neg G$ (server utama tidak mengalami gangguan).\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Tidak ada kendaraan bermesin diesel yang diizinkan melintasi zona hijau. Sebagian bus angkutan kota bermesin diesel.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Semua bus angkutan kota dilarang melintasi zona hijau.",
      "Ada bus angkutan kota yang tidak diizinkan melintasi zona hijau.",
      "Tidak ada bus angkutan kota yang boleh melintasi zona hijau.",
      "Semua kendaraan yang dilarang melintasi zona hijau adalah bus angkutan kota.",
      "Sebagian kendaraan bermesin diesel boleh melintasi zona hijau.",
    ],
    answer: 1,
    explanation:
      "Karena sebagian bus angkutan kota bermesin diesel dan seluruh kendaraan bermesin diesel dilarang melintasi zona hijau, maka bus angkutan kota yang bermesin diesel tersebut tidak diizinkan melintasi zona hijau.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Pernyataan \"Jika peserta lulus seleksi administrasi, peserta berhak mengikuti ujian tertulis\" bernilai salah apabila ...",
    choices: [
      "Peserta tidak lulus seleksi administrasi dan tidak mengikuti ujian tertulis.",
      "Peserta tidak lulus seleksi administrasi, tetapi diizinkan mengikuti ujian tertulis.",
      "Peserta lulus seleksi administrasi dan mengikuti ujian tertulis.",
      "Semua peserta ujian tertulis telah lulus seleksi administrasi.",
      "Peserta lulus seleksi administrasi, tetapi tidak berhak mengikuti ujian tertulis.",
    ],
    answer: 4,
    explanation:
      "Implikasi $p \\to q$ hanya bernilai salah ketika anteseden benar ($p$) dan konsekuen salah ($\\neg q$). Artinya, peserta lulus seleksi administrasi, tetapi tidak berhak mengikuti ujian tertulis.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Jika tingkat literasi digital meningkat, efisiensi layanan publik bertambah. Jika efisiensi layanan publik bertambah, kepuasan masyarakat naik.\n\nSimpulan yang sah dari kedua premis tersebut adalah ...",
    choices: [
      "Jika kepuasan masyarakat naik, tingkat literasi digital meningkat.",
      "Jika efisiensi layanan publik tidak bertambah, kepuasan masyarakat tetap naik.",
      "Jika tingkat literasi digital meningkat, kepuasan masyarakat naik.",
      "Tingkat literasi digital selalu sama dengan kepuasan masyarakat.",
      "Jika tingkat literasi digital tidak meningkat, layanan publik terhenti.",
    ],
    answer: 2,
    explanation:
      "Menggunakan silogisme hipotetis: dari $p \\to q$ dan $q \\to r$ dapat ditarik simpulan langsung $p \\to r$.\nJadi, jika tingkat literasi digital meningkat, kepuasan masyarakat naik (opsi C).",
  },

  // =========================================================================
  // PAKET 2 — KONTRAPOSISI, NEGASI, FALLACY & SYARAT PERLU (Soal 11–20)
  // Kunci: 11:D(3), 12:B(1), 13:D(3), 14:C(2), 15:A(0), 16:E(4), 17:A(0), 18:B(1), 19:E(4), 20:C(2)
  // =========================================================================
  {
    prompt:
      "Setiap kucing tergolong hewan. Di antara hewan terdapat yang mampu terbang.\n\nApa yang pasti dapat ditentukan tentang kemampuan terbang kucing?",
    choices: [
      "Seluruh hewan yang terbang merupakan kucing.",
      "Ada kucing yang mampu terbang.",
      "Ada kucing yang tidak mampu terbang.",
      "Premis belum memastikan ada atau tidaknya kucing yang mampu terbang.",
      "Seluruh kucing tidak mampu terbang.",
    ],
    answer: 3,
    explanation:
      "Premis hanya menyatakan Kucing $\\subseteq$ Hewan dan irisan Hewan $\\cap$ Terbang $\\neq \\varnothing$. Irisan hewan yang mampu terbang tersebut bisa seluruhnya berada di luar himpunan kucing. Jangan terjebak pengetahuan dunia nyata di luar premis.\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Di antara pegawai negeri ada yang bukan pengajar SMA. Peserta seminar seluruhnya merupakan pengajar SMA.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ada peserta seminar yang bukan pengajar SMA.",
      "Ada pegawai negeri yang bukan peserta seminar.",
      "Semua pegawai negeri bukan peserta seminar.",
      "Ada pengajar SMA yang bukan peserta seminar.",
      "Setiap pengajar SMA mengikuti seminar.",
    ],
    answer: 1,
    explanation:
      "Karena seluruh peserta seminar adalah pengajar SMA (kontraposisi: bukan pengajar SMA $\\to$ bukan peserta seminar), pegawai negeri yang bukan pengajar SMA tersebut pasti bukan peserta seminar.\nJadi, ada pegawai negeri yang bukan peserta seminar (opsi B).",
  },
  {
    prompt:
      "Sistem menolak setiap berkas yang dikirim melewati tenggat. Berkas yang tidak ditolak sistem diteruskan ke verifikasi. Berkas milik Laila tidak ditolak sistem.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Berkas Laila ditolak dan tidak diteruskan ke verifikasi.",
      "Berkas Laila tidak ditolak, tetapi tidak diteruskan ke verifikasi.",
      "Berkas Laila terlambat, tetapi diteruskan ke verifikasi.",
      "Berkas Laila tidak melewati tenggat dan diteruskan ke verifikasi.",
      "Berkas Laila ditolak meskipun tidak melewati tenggat.",
    ],
    answer: 3,
    explanation:
      "Dari premis 1 (lewat tenggat $\\to$ ditolak) dan fakta berkas Laila tidak ditolak (Modus Tollens), maka berkas Laila tidak melewati tenggat. Dari premis 2 (tidak ditolak $\\to$ diteruskan ke verifikasi), berkas Laila diteruskan ke verifikasi.\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Menjadi camat mensyaratkan kepemilikan surat pengangkatan. Setiap pemegang surat tersebut tercantum dalam basis data kepegawaian. Nama Pak Ranu tidak tercantum dalam basis data itu.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Pak Ranu memiliki surat pengangkatan, tetapi bukan camat.",
      "Pak Ranu camat tanpa surat pengangkatan.",
      "Pak Ranu bukan camat dan tidak memiliki surat pengangkatan.",
      "Pak Ranu camat dan memiliki surat pengangkatan.",
      "Pak Ranu tercantum dalam basis data kepegawaian.",
    ],
    answer: 2,
    explanation:
      "Kata \"mensyaratkan\" berarti syarat perlu: Camat $\\to$ Surat Pengangkatan $\\to$ Tercantum di Basis Data. Karena nama Pak Ranu tidak tercantum di basis data, lewat Modus Tollens berantai disimpulkan ia tidak memiliki surat pengangkatan dan bukan camat.\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Pernyataan \"Jika suatu dokumen ditandatangani kepala dinas, dokumen tersebut memiliki nomor registrasi\" ekuivalen secara logis dengan ...",
    choices: [
      "Jika suatu dokumen tidak memiliki nomor registrasi, dokumen tersebut tidak ditandatangani kepala dinas.",
      "Jika suatu dokumen memiliki nomor registrasi, dokumen tersebut pasti ditandatangani oleh kepala dinas.",
      "Jika suatu dokumen tidak ditandatangani kepala dinas, dokumen tersebut pasti tidak memiliki nomor registrasi.",
      "Semua dokumen yang telah memiliki nomor registrasi resmi pasti telah ditandatangani kepala dinas.",
      "Suatu dokumen dapat ditandatangani kepala dinas meskipun dokumen tersebut tidak memiliki nomor registrasi.",
    ],
    answer: 0,
    explanation:
      "Suatu implikasi $p \\to q$ selalu ekuivalen dengan kontraposisinya $\\neg q \\to \\neg p$ (bukan konvers $q \\to p$ atau invers $\\neg p \\to \\neg q$).\nJadi, ekuivalennya adalah opsi A.",
  },
  {
    prompt:
      "Jika lampu indikator menyala merah, suhu mesin melebihi batas aman. Saat ini suhu mesin tercatat melebihi batas aman.\n\nApa yang dapat dipastikan tentang lampu indikator?",
    choices: [
      "Lampu indikator mesin pasti sedang menyala merah pada saat ini.",
      "Lampu indikator mesin pasti tidak sedang menyala merah saat ini.",
      "Suhu mesin hanya dapat melebihi batas aman ketika lampu menyala merah.",
      "Jika lampu indikator padam, suhu mesin pasti berada di bawah batas aman.",
      "Belum dapat dipastikan apakah lampu indikator menyala merah.",
    ],
    answer: 4,
    explanation:
      "Dari $p \\to q$ dan $q$ tidak dapat disimpulkan $p$ (kekeliruan menegaskan konsekuen / *affirming the consequent*). Suhu mesin dapat melebihi batas aman karena penyebab lain meskipun lampu indikator belum atau tidak menyala merah.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Sebuah usulan anggaran disetujui hanya jika melampirkan kajian risiko. Usulan proyek K tidak melampirkan kajian risiko.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Usulan proyek K tidak disetujui.",
      "Usulan proyek K tetap disetujui meskipun tanpa kajian risiko.",
      "Setiap usulan anggaran yang melampirkan kajian risiko pasti disetujui.",
      "Usulan proyek K disetujui setelah kajian risikonya disusulkan kemudian.",
      "Belum dapat dipastikan apakah usulan proyek K disetujui.",
    ],
    answer: 0,
    explanation:
      "Bentuk \"A hanya jika B\" berarti $A \\to B$ (melampirkan kajian risiko adalah syarat perlu agar usulan disetujui). Karena usulan proyek K tidak melampirkan kajian risiko ($\\neg B$), maka dengan Modus Tollens usulan proyek K tidak disetujui ($\\neg A$).\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Ingkaran (negasi) yang tepat dari pernyataan \"Semua peserta pelatihan menguasai perangkat lunak statistik\" adalah ...",
    choices: [
      "Semua peserta pelatihan tidak menguasai perangkat lunak statistik.",
      "Ada peserta pelatihan yang tidak menguasai perangkat lunak statistik.",
      "Tidak ada peserta pelatihan yang menguasai perangkat lunak statistik.",
      "Sebagian peserta pelatihan menguasai perangkat lunak statistik.",
      "Semua yang menguasai perangkat lunak statistik adalah peserta pelatihan.",
    ],
    answer: 1,
    explanation:
      "Negasi dari kuantor universal \"Semua $X$ bersifat $P$\" ($\\forall x\\,P(x)$) adalah kuantor eksistensial \"Ada $X$ yang tidak bersifat $P$\" ($\\exists x\\,\\neg P(x)$).\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Semua anggota tim ekspedisi telah lulus uji fisik. Tidak ada orang yang lulus uji fisik yang memiliki catatan cedera berat. Raka memiliki catatan cedera berat.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Raka anggota tim ekspedisi yang sedang pemulihan.",
      "Raka lulus uji fisik sebelum mengalami cedera berat.",
      "Sebagian anggota tim ekspedisi memiliki catatan cedera berat.",
      "Raka bukan anggota tim ekspedisi, tetapi telah lulus uji fisik.",
      "Raka tidak lulus uji fisik dan bukan anggota tim ekspedisi.",
    ],
    answer: 4,
    explanation:
      "Dari \"tidak ada yang lulus uji fisik yang memiliki catatan cedera berat\" dan fakta Raka memiliki catatan cedera berat, maka Raka tidak lulus uji fisik. Karena semua anggota tim ekspedisi telah lulus uji fisik (Modus Tollens), Raka juga bukan anggota tim ekspedisi.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Pernyataan \"Jika arsip belum didigitalisasi, petugas melakukan pemindaian ulang\" setara secara logis dengan ...",
    choices: [
      "Arsip belum didigitalisasi dan petugas melakukan pemindaian ulang.",
      "Arsip belum didigitalisasi atau petugas tidak melakukan pemindaian ulang.",
      "Arsip sudah didigitalisasi atau petugas melakukan pemindaian ulang.",
      "Jika petugas melakukan pemindaian ulang, arsip belum didigitalisasi.",
      "Arsip sudah didigitalisasi dan petugas tidak melakukan pemindaian ulang.",
    ],
    answer: 2,
    explanation:
      "Implikasi $p \\to q$ ekuivalen dengan $\\neg p \\lor q$. Di sini $p$ adalah \"arsip belum didigitalisasi\" (sehingga $\\neg p$ adalah \"arsip sudah didigitalisasi\") dan $q$ adalah \"petugas melakukan pemindaian ulang\".\nJadi, bentuk setaranya adalah opsi C.",
  },

  // =========================================================================
  // PAKET 3 — RANTAI DEDUKSI, DE MORGAN & DUA PARTIKULAR (Soal 21–30)
  // Kunci: 21:C(2), 22:A(0), 23:E(4), 24:B(1), 25:D(3), 26:A(0), 27:B(1), 28:E(4), 29:C(2), 30:D(3)
  // =========================================================================
  {
    prompt:
      "Sebagian anggota klub fotografi juga merupakan anggota klub astronomi. Sebagian anggota klub astronomi menjadi sukarelawan perpustakaan.\n\nApa yang dapat dipastikan tentang hubungan anggota klub fotografi dengan sukarelawan perpustakaan?",
    choices: [
      "Semua anggota klub fotografi menjadi sukarelawan perpustakaan.",
      "Ada anggota klub fotografi yang menjadi sukarelawan perpustakaan.",
      "Keberadaan anggota klub fotografi yang menjadi sukarelawan perpustakaan belum dapat dipastikan.",
      "Tidak ada anggota klub fotografi yang menjadi sukarelawan perpustakaan.",
      "Setiap sukarelawan perpustakaan merupakan anggota klub fotografi.",
    ],
    answer: 2,
    explanation:
      "Dari dua premis partikular (sebagian–sebagian) tanpa term penengah yang terdistribusi, bagian klub astronomi yang menjadi sukarelawan perpustakaan bisa saja seluruhnya berbeda dari bagian yang ikut klub fotografi.\nJadi, keberadaannya belum dapat dipastikan (opsi C).",
  },
  {
    prompt:
      "Setiap auditor internal memegang sertifikat. Penerima gratifikasi tidak termasuk pemegang sertifikat. Di antara kepala seksi terdapat penerima gratifikasi.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ada kepala seksi yang bukan auditor internal.",
      "Ada auditor internal yang menerima gratifikasi.",
      "Seluruh kepala seksi bukan auditor internal.",
      "Setiap kepala seksi memegang sertifikat.",
      "Semua penerima gratifikasi adalah auditor internal.",
    ],
    answer: 0,
    explanation:
      "Penerima gratifikasi tidak memegang sertifikat, sedangkan setiap auditor internal memegang sertifikat; maka penerima gratifikasi pasti bukan auditor internal. Karena ada kepala seksi yang merupakan penerima gratifikasi, disimpulkan ada kepala seksi yang bukan auditor internal.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Setiap peserta tur malam memakai gelang biru dan membawa senter. Tidak ada pemakai gelang biru yang boleh memasuki ruang arsip. Damar boleh memasuki ruang arsip.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Damar memakai gelang biru meskipun boleh memasuki ruang arsip.",
      "Damar mengikuti tur malam tanpa membawa senter.",
      "Damar membawa senter.",
      "Damar tidak memakai gelang biru dan tidak membawa senter.",
      "Damar tidak memakai gelang biru dan bukan peserta tur malam.",
    ],
    answer: 4,
    explanation:
      "Karena Damar boleh masuk ruang arsip, Damar tidak memakai gelang biru. Dengan De Morgan pada konjungsi, karena tidak memakai gelang biru, syarat \"memakai gelang biru dan membawa senter\" tidak terpenuhi sehingga Damar bukan peserta tur malam (namun soal membawa senter tidak dapat dipastikan).\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Keikutsertaan Bima dalam kompetisi vokal menjamin dukungan orang tuanya. Dukungan itu memastikan kedua orang tuanya hadir langsung. Kehadiran langsung mereka selalu disertai pembelian tiket. Orang tua Bima ternyata tidak membeli tiket.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Bima mengikuti kompetisi dan didukung.",
      "Bima tidak mengikuti kompetisi.",
      "Orang tua Bima mendukung meski tidak hadir.",
      "Orang tua Bima hadir tanpa tiket.",
      "Bima mengikuti kompetisi tanpa dukungan.",
    ],
    answer: 1,
    explanation:
      "Rantai implikasinya adalah: Ikut Kompetisi $\\to$ Dukungan Orang Tua $\\to$ Hadir Langsung $\\to$ Membeli Tiket. Karena orang tua Bima tidak membeli tiket, lewat Modus Tollens berantai disimpulkan Bima tidak mengikuti kompetisi.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Jika sistem cadangan aktif, lampu hijau menyala atau bel berbunyi. Saat ini lampu hijau tidak menyala dan bel tidak berbunyi.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Sistem cadangan tetap aktif meskipun lampu hijau padam dan bel tidak berbunyi.",
      "Belum dapat dipastikan apakah sistem cadangan sedang aktif saat ini.",
      "Sistem cadangan hanya aktif apabila lampu hijau menyala dan bel berbunyi bersamaan.",
      "Sistem cadangan tidak aktif.",
      "Jika sistem cadangan tidak aktif, lampu hijau menyala atau bel berbunyi.",
    ],
    answer: 3,
    explanation:
      "Premis pertama berbentuk $A \\to (L \\lor B)$. Fakta $\\neg L \\land \\neg B$ menurut hukum De Morgan sama dengan $\\neg(L \\lor B)$. Dengan Modus Tollens, disimpulkan $\\neg A$ (sistem cadangan tidak aktif).\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Jika sebuah paket memiliki faktur lengkap dan stempel resmi, paket tersebut lolos pemeriksaan awal. Ternyata paket bernomor 402 tidak lolos pemeriksaan awal.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Paket bernomor 402 tidak memiliki faktur lengkap atau tidak memiliki stempel resmi.",
      "Paket bernomor 402 tidak memiliki faktur lengkap dan tidak memiliki stempel resmi.",
      "Paket bernomor 402 memiliki stempel resmi, tetapi tidak memiliki faktur lengkap.",
      "Paket bernomor 402 belum dikirimkan ke gudang.",
      "Semua paket yang tidak lolos pemeriksaan awal tidak memiliki faktur.",
    ],
    answer: 0,
    explanation:
      "Dari $(F \\land S) \\to L$ dan $\\neg L$, Modus Tollens menghasilkan $\\neg(F \\land S)$. Menurut hukum De Morgan, $\\neg(F \\land S) \\equiv \\neg F \\lor \\neg S$ (tidak memiliki faktur lengkap atau tidak memiliki stempel resmi).\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Keanggotaan di komite etik mensyaratkan masa kerja minimal 5 tahun. Setiap pegawai bermasa kerja minimal 5 tahun mendapat fasilitas tunjangan kinerja penuh. Santi tidak mendapat fasilitas tunjangan kinerja penuh.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Santi anggota komite etik yang sedang cuti.",
      "Masa kerja Santi kurang dari 5 tahun dan ia bukan anggota komite etik.",
      "Santi bermasa kerja minimal 5 tahun, tetapi bukan anggota komite etik.",
      "Semua pegawai yang mendapat tunjangan kinerja penuh adalah anggota komite etik.",
      "Santi tidak mendapat tunjangan meskipun bermasa kerja lebih dari 5 tahun.",
    ],
    answer: 1,
    explanation:
      "Rantai syarat perlu: Anggota Komite Etik $\\to$ Masa Kerja $\\ge 5$ tahun $\\to$ Tunjangan Penuh. Karena Santi tidak mendapat tunjangan penuh, maka masa kerja Santi kurang dari 5 tahun dan ia bukan anggota komite etik.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Tidak ada mahasiswa semester satu yang diizinkan mengambil mata kuliah skripsi. Semua penerima beasiswa rintisan adalah mahasiswa semester satu. Sebagian anggota paduan suara adalah penerima beasiswa rintisan.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Semua anggota paduan suara dilarang mengambil mata kuliah skripsi.",
      "Ada penerima beasiswa rintisan yang mengambil mata kuliah skripsi.",
      "Seluruh mahasiswa semester satu merupakan anggota paduan suara.",
      "Semua anggota paduan suara menerima beasiswa rintisan.",
      "Ada anggota paduan suara yang tidak diizinkan mengambil mata kuliah skripsi.",
    ],
    answer: 4,
    explanation:
      "Anggota paduan suara yang menerima beasiswa rintisan adalah mahasiswa semester satu. Karena tidak ada mahasiswa semester satu yang boleh mengambil skripsi, maka ada anggota paduan suara yang tidak diizinkan mengambil mata kuliah skripsi.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Jika tarif parkir dinaikkan, jumlah kendaraan pribadi yang masuk pusat kota berkurang. Bulan ini tarif parkir tidak dinaikkan.\n\nApa yang pasti dapat disimpulkan tentang jumlah kendaraan pribadi yang masuk pusat kota bulan ini?",
    choices: [
      "Jumlah kendaraan pribadi yang masuk pusat kota bulan ini pasti bertambah.",
      "Jumlah kendaraan pribadi yang masuk pusat kota bulan ini pasti tidak berkurang.",
      "Belum dapat dipastikan apakah jumlah kendaraan pribadi berkurang.",
      "Jumlah kendaraan pribadi yang masuk pusat kota bulan ini tetap sama seperti bulan lalu.",
      "Jumlah kendaraan pribadi hanya berkurang apabila tarif parkir dinaikkan terlebih dahulu.",
    ],
    answer: 2,
    explanation:
      "Dari $p \\to q$ dan $\\neg p$ tidak sah menyimpulkan $\\neg q$ (kekeliruan menyangkal anteseden / *denying the antecedent*), karena jumlah kendaraan pribadi tetap bisa berkurang oleh faktor lain seperti rekayasa lalu lintas.\nJadi, belum dapat dipastikan (opsi C).",
  },
  {
    prompt:
      "Semua peneliti senior memiliki publikasi internasional. Tidak ada peneliti yang memiliki publikasi internasional yang absen dalam forum ilmiah. Sebagian dosen tetap adalah peneliti senior.\n\nPerhatikan simpulan berikut:\n(1) Tidak ada peneliti senior yang absen dalam forum ilmiah.\n(2) Sebagian dosen tetap memiliki publikasi internasional.\n(3) Ada dosen tetap yang tidak absen dalam forum ilmiah.\n(4) Semua peserta forum ilmiah adalah peneliti senior.\n\nSimpulan yang sah berdasarkan premis adalah ....",
    choices: [
      "(1) dan (2) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "(1), (2), dan (3) saja yang benar",
      "Semua pernyataan benar",
    ],
    answer: 3,
    explanation:
      "- (1) Sah: Peneliti Senior $\\to$ Publikasi Internasional $\\to$ Tidak Absen Forum Ilmiah.\n- (2) Sah: sebagian dosen tetap adalah peneliti senior, sehingga sebagian dosen tetap memiliki publikasi internasional.\n- (3) Sah: bagian dosen tetap tersebut juga tidak absen dalam forum ilmiah.\n- (4) Tidak sah: mengonversi \"tidak ada yang absen\" menjadi \"semua peserta forum ilmiah adalah peneliti senior\".\nJadi, pernyataan (1), (2), dan (3) saja yang benar (opsi D).",
  },

  // =========================================================================
  // PAKET 4 — DISJUNGTIF, DILEMA KONSTRUKTIF & INKLUSI (Soal 31–40)
  // Kunci: 31:E(4), 32:D(3), 33:A(0), 34:C(2), 35:B(1), 36:A(0), 37:E(4), 38:B(1), 39:D(3), 40:C(2)
  // =========================================================================
  {
    prompt:
      "Jika sebuah desa memiliki puskesmas pembantu, desa tersebut mudah dijangkau. Sebagian desa di Kecamatan Y tidak mudah dijangkau. Semua desa di Kecamatan Y merupakan desa binaan.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Tidak ada desa binaan yang berada di Kecamatan Y.",
      "Semua desa binaan tidak memiliki puskesmas pembantu.",
      "Ada desa di Kecamatan Y yang memiliki puskesmas pembantu tetapi tidak mudah dijangkau.",
      "Setiap desa yang mudah dijangkau memiliki puskesmas pembantu.",
      "Ada desa binaan yang tidak memiliki puskesmas pembantu.",
    ],
    answer: 4,
    explanation:
      "Desa di Kecamatan Y yang tidak mudah dijangkau pasti tidak memiliki puskesmas pembantu (Modus Tollens). Karena semua desa di Kecamatan Y adalah desa binaan, maka desa tersebut merupakan desa binaan yang tidak memiliki puskesmas pembantu.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Pelaksanaan rapat mensyaratkan terpenuhinya kuorum. Kuorum yang terpenuhi menjamin adanya notula atau tersimpannya rekaman rapat. Rapat dilaksanakan, tetapi notulanya tidak dibuat.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Rekaman tidak disimpan.",
      "Notula dibuat atau kuorum tidak terpenuhi.",
      "Kuorum belum terpenuhi.",
      "Kuorum terpenuhi dan rekaman disimpan.",
      "Notula dibuat dan rekaman disimpan.",
    ],
    answer: 3,
    explanation:
      "Karena rapat dilaksanakan dan pelaksanaannya mensyaratkan kuorum ($R \\to K$), maka kuorum terpenuhi ($K$). Kuorum terpenuhi menjamin adanya notula atau tersimpannya rekaman ($K \\to (N \\lor Rec)$), sehingga $N \\lor Rec$ benar. Karena notula tidak dibuat ($\\neg N$), dengan silogisme disjungtif rekaman rapat pasti disimpan ($Rec$).\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Robot pengantar membawa paket ke Gedung A atau Gedung B. Jika robot membawa paket ke Gedung A, penerima menandatangani buku penerimaan. Jika robot membawa paket ke Gedung B, penerima memindai kode QR. Penerima tidak menandatangani buku penerimaan.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Robot membawa paket ke Gedung B dan penerima memindai kode QR.",
      "Robot membawa paket ke kedua gedung.",
      "Robot membawa paket ke Gedung B, tetapi penerima tidak memindai kode QR.",
      "Robot membawa paket ke Gedung A dan penerima memindai kode QR.",
      "Robot tidak membawa paket ke Gedung A maupun Gedung B.",
    ],
    answer: 0,
    explanation:
      "Karena penerima tidak menandatangani buku penerimaan ($\\neg T$) dan ke Gedung A mengharuskan tanda tangan ($A \\to T$), maka robot tidak ke Gedung A ($\\neg A$). Dari $A \\lor B$ dan $\\neg A$, robot pasti ke Gedung B ($B$), sehingga penerima memindai kode QR.\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Jika musim hujan tiba, penjual jas hujan ramai pembeli. Jika kasus flu meningkat, keluarga memakai masker. Musim hujan telah tiba atau kasus flu meningkat.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Penjual jas hujan ramai pembeli dan keluarga memakai masker.",
      "Keluarga memakai masker, tetapi penjual jas hujan tidak ramai pembeli.",
      "Penjual jas hujan ramai pembeli atau keluarga memakai masker.",
      "Kasus flu tidak meningkat.",
      "Musim hujan telah tiba dan kasus flu meningkat.",
    ],
    answer: 2,
    explanation:
      "Menggunakan kaidah dilema konstruktif: dari $H \\to J$, $F \\to M$, dan $H \\lor F$, simpulan yang sah tetap berbentuk disjungsi $J \\lor M$ (bukan konjungsi \"dan\").\nJadi, penjual jas hujan ramai pembeli atau keluarga memakai masker (opsi C).",
  },
  {
    prompt:
      "Peserta ujian wajib mengerjakan soal menggunakan komputer laboratorium atau tablet panitia. Jika peserta menggunakan tablet panitia, peserta harus memasang pelindung layar khusus. Hari ini Nanda tidak menggunakan komputer laboratorium.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Nanda menggunakan komputer laboratorium dan tidak memasang pelindung layar khusus.",
      "Nanda menggunakan tablet panitia dan memasang pelindung layar khusus.",
      "Belum dapat dipastikan apakah Nanda memasang pelindung layar khusus hari ini.",
      "Nanda memasang pelindung layar khusus, tetapi tidak menggunakan tablet panitia.",
      "Nanda menggunakan tablet panitia tanpa perlu memasang pelindung layar khusus.",
    ],
    answer: 1,
    explanation:
      "Dari disjungsi $K \\lor T$ dan fakta Nanda tidak menggunakan komputer laboratorium ($\\neg K$), dengan silogisme disjungtif Nanda pasti menggunakan tablet panitia ($T$). Dengan premis kedua ($T \\to P$), Nanda harus memasang pelindung layar khusus.\nJadi, jawaban yang tepat adalah opsi B.",
  },
  {
    prompt:
      "Keterlambatan pengiriman bahan baku selalu menyebabkan jadwal produksi mundur. Kerusakan mesin pemotong selalu menyebabkan lembur di akhir pekan. Minggu ini terjadi keterlambatan pengiriman bahan baku atau kerusakan mesin pemotong.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Minggu ini jadwal produksi mundur atau terjadi lembur di akhir pekan.",
      "Minggu ini jadwal produksi mundur dan terjadi lembur di akhir pekan.",
      "Minggu ini tidak terjadi lembur di akhir pekan.",
      "Kerusakan mesin pemotong selalu disertai keterlambatan bahan baku.",
      "Jadwal produksi mundur karena seluruh pegawai lembur.",
    ],
    answer: 0,
    explanation:
      "Bentuk \"A selalu menyebabkan B\" adalah implikasi $A \\to B$. Dengan kaidah dilema konstruktif dari $T \\to M$, $R \\to L$, dan $T \\lor R$, disimpulkan $M \\lor L$.\nJadi, minggu ini jadwal produksi mundur atau terjadi lembur di akhir pekan (opsi A).",
  },
  {
    prompt:
      "Dinas perhubungan memperlebar jalan protokol atau menambah armada bus pengumpan. Jika jalan protokol diperlebar, pembebasan lahan dilakukan. Pembebasan lahan tidak dilakukan tahun ini.\n\nSimpulan yang pasti benar tentang program tahun ini adalah ...",
    choices: [
      "Jalan protokol tetap diperlebar tahun ini tanpa melakukan pembebasan lahan.",
      "Jalan protokol tidak diperlebar dan dinas perhubungan tidak menambah armada bus.",
      "Jalan protokol diperlebar dan dinas perhubungan menambah armada bus pengumpan.",
      "Dinas perhubungan menambah armada bus pengumpan hanya jika pembebasan lahan dilakukan.",
      "Jalan protokol tidak diperlebar dan dinas perhubungan menambah armada bus pengumpan.",
    ],
    answer: 4,
    explanation:
      "Dari $J \\to L$ dan fakta pembebasan lahan tidak dilakukan ($\\neg L$), maka jalan protokol tidak diperlebar ($\\neg J$). Dari $J \\lor B$ dan $\\neg J$, dengan silogisme disjungtif disimpulkan dinas perhubungan menambah armada bus pengumpan ($B$).\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Pada acara peresmian, ketua panitia mengundang bupati atau kepala dinas pendidikan. Diketahui ketua panitia mengundang bupati.\n\nApa yang dapat dipastikan tentang undangan kepada kepala dinas pendidikan?",
    choices: [
      "Kepala dinas pendidikan pasti tidak diundang karena bupati sudah diundang.",
      "Belum dapat dipastikan apakah kepala dinas pendidikan turut diundang.",
      "Kepala dinas pendidikan pasti turut diundang bersama bupati pada peresmian.",
      "Ketua panitia hanya boleh mengundang salah satu di antara bupati atau kepala dinas.",
      "Jika bupati diundang, kepala dinas pendidikan tidak mungkin diundang pada acara itu.",
    ],
    answer: 1,
    explanation:
      "Dalam logika formal, \"atau\" bersifat inklusif ($B \\lor K$ benar jika minimal satu benar, atau keduanya benar). Memastikan $B$ benar tidak meniadakan kemungkinan $K$ juga benar.\nJadi, belum dapat dipastikan apakah kepala dinas pendidikan turut diundang (opsi B).",
  },
  {
    prompt:
      "Semua sekolah percontohan memiliki laboratorium komputer aktif. Sebagian sekolah di Distrik Timur tidak memiliki laboratorium komputer aktif. Seluruh sekolah di Distrik Timur menerima bantuan buku perpustakaan.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Semua sekolah di Distrik Timur adalah sekolah percontohan.",
      "Tidak ada sekolah percontohan yang menerima bantuan buku perpustakaan.",
      "Semua sekolah penerima bantuan buku perpustakaan tidak memiliki laboratorium aktif.",
      "Ada sekolah penerima bantuan buku perpustakaan yang bukan sekolah percontohan.",
      "Sebagian sekolah percontohan tidak memiliki laboratorium komputer aktif.",
    ],
    answer: 3,
    explanation:
      "Sekolah di Distrik Timur yang tidak memiliki laboratorium komputer aktif pasti bukan sekolah percontohan (kontraposisi). Karena seluruh sekolah di Distrik Timur menerima bantuan buku perpustakaan, maka ada sekolah penerima bantuan buku perpustakaan yang bukan sekolah percontohan.\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Jika lampu panggung padam, teknisi menyalakan genset atau acara dijeda 15 menit. Jika acara dijeda 15 menit, pembawa acara menyampaikan pengumuman. Lampu panggung padam, tetapi pembawa acara tidak menyampaikan pengumuman.\n\nPerhatikan simpulan berikut:\n(1) Acara dijeda 15 menit tanpa pengumuman pembawa acara.\n(2) Acara tidak dijeda 15 menit.\n(3) Teknisi tidak menyalakan genset.\n(4) Teknisi menyalakan genset.\n\nSimpulan yang sah berdasarkan premis adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "(1) dan (3) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (4) yang benar",
      "Semua pernyataan benar",
    ],
    answer: 2,
    explanation:
      "Lampu padam menghasilkan ($G \\lor J$). Karena pembawa acara tidak menyampaikan pengumuman ($\\neg P$) dan $J \\to P$, maka acara tidak dijeda 15 menit ($\\neg J$, sehingga (2) benar dan (1) salah). Lewat silogisme disjungtif pada ($G \\lor J$), teknisi pasti menyalakan genset ($G$, sehingga (4) benar dan (3) salah).\nJadi, hanya (2) dan (4) yang benar (opsi C).",
  },

  // =========================================================================
  // PAKET 5 — HOTS SIMULASI TIU: MULTI-PREMIS, HIBRIDA & BIIMPLIKASI (Soal 41–50)
  // Kunci: 41:A(0), 42:E(4), 43:D(3), 44:B(1), 45:C(2), 46:A(0), 47:C(2), 48:D(3), 49:E(4), 50:B(1)
  // =========================================================================
  {
    prompt:
      "Jika cuaca hari ini cerah, Belinda pergi ke mal. Jika sekarang bulan Februari, harga cokelat lebih murah. Belinda tidak pergi ke mal atau harga cokelat tidak lebih murah.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Cuaca tidak cerah atau sekarang bukan bulan Februari.",
      "Cuaca tidak cerah dan sekarang bukan bulan Februari.",
      "Jika cuaca cerah, harga cokelat lebih murah.",
      "Jika sekarang bulan Februari, Belinda pergi ke mal.",
      "Cuaca cerah dan sekarang bulan Februari.",
    ],
    answer: 0,
    explanation:
      "Menggunakan kaidah dilema destruktif: dari $C \\to M$, $F \\to H$, dan $\\neg M \\lor \\neg H$, disimpulkan $\\neg C \\lor \\neg F$ (bukan konjungsi \"dan\" karena cukup salah satu yang gugur).\nJadi, cuaca tidak cerah atau sekarang bukan bulan Februari (opsi A).",
  },
  {
    prompt:
      "Jika adik membawa dompet saya, saya melihat dompet tersebut ketika membaca koran. Saya membaca koran di ruang tamu atau di kamar. Jika saya membaca koran di ruang tamu, dompet saya berada di atas meja komputer. Saya tidak melihat dompet ketika membaca koran. Jika saya membaca koran di kamar, adik membawa dompet saya.\n\nBerdasarkan premis tersebut, di manakah dompet saya?",
    choices: [
      "Di atas meja makan.",
      "Di dalam lemari.",
      "Dibawa oleh adik.",
      "Di bawah tempat tidur.",
      "Di atas meja komputer.",
    ],
    answer: 4,
    explanation:
      "Ikuti alur deduksi:\n1. Saya tidak melihat dompet ketika membaca koran ($\\neg L$) + premis 1 ($B \\to L$) $\\implies$ adik tidak membawa dompet saya ($\\neg B$).\n2. Dari $\\neg B$ + premis 5 ($K \\to B$) $\\implies$ saya tidak membaca koran di kamar ($\\neg K$).\n3. Dari premis 2 ($T \\lor K$) dan $\\neg K$ $\\implies$ saya membaca koran di ruang tamu ($T$).\n4. Dari premis 3 ($T \\to MK$) $\\implies$ dompet saya berada di atas meja komputer.\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Seluruh pemandu jalur utara memiliki sertifikat keselamatan. Setiap pemilik sertifikat keselamatan tercatat dalam register digital. Sebagian relawan pendakian merupakan pemandu jalur utara atau pemandu jalur selatan. Tidak ada relawan pendakian yang tercatat dalam register digital.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ada relawan pendakian yang memiliki sertifikat keselamatan.",
      "Seluruh pemandu jalur selatan merupakan relawan pendakian.",
      "Tidak ada pemandu jalur selatan yang memiliki sertifikat keselamatan.",
      "Ada relawan pendakian yang memandu jalur selatan dan bukan pemandu jalur utara.",
      "Seluruh relawan pendakian merupakan pemandu jalur selatan.",
    ],
    answer: 3,
    explanation:
      "Seluruh pemandu jalur utara memiliki sertifikat keselamatan sehingga tercatat dalam register digital. Karena tidak ada relawan pendakian yang tercatat dalam register digital, tidak ada relawan pendakian yang menjadi pemandu jalur utara. Maka sebagian relawan pendakian yang memandu jalur utara atau selatan tersebut pasti memandu jalur selatan dan bukan pemandu jalur utara.\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Alarm ruang kontrol menyala jika dan hanya jika pintu terbuka dan sistem aktif. Jika alarm menyala, petugas datang atau kamera merekam. Petugas tidak datang dan kamera tidak merekam. Pintu terbuka.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Sistem aktif dan kamera tidak merekam.",
      "Sistem tidak aktif dan alarm tidak menyala.",
      "Pintu tertutup dan sistem tidak aktif.",
      "Alarm tidak menyala, tetapi sistem aktif.",
      "Alarm menyala meskipun petugas tidak datang.",
    ],
    answer: 1,
    explanation:
      "Dari \"petugas tidak datang dan kamera tidak merekam\" ($\\neg(D \\lor K)$) dan $Al \\to (D \\lor K)$, diperoleh alarm tidak menyala ($\\neg Al$). Karena biimplikasi $Al \\leftrightarrow (P \\land S)$ berarti $\\neg Al \\to \\neg(P \\land S)$, dan pintu terbuka ($P$) bernilai benar, maka sistem pasti tidak aktif ($\\neg S$).\nJadi, sistem tidak aktif dan alarm tidak menyala (opsi B).",
  },
  {
    prompt:
      "Jika berkas pemohon lengkap, loket menerbitkan tanda terima. Jika biaya administrasi sudah dibayar, sistem mencetak kuitansi elektronik. Loket tidak menerbitkan tanda terima atau sistem tidak mencetak kuitansi elektronik.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Berkas pemohon tidak lengkap dan biaya administrasi belum dibayar.",
      "Loket tetap menerbitkan tanda terima meski berkas belum lengkap.",
      "Berkas pemohon tidak lengkap atau biaya administrasi belum dibayar.",
      "Sistem mencetak kuitansi elektronik walaupun biaya belum dibayar.",
      "Semua berkas pemohon ditolak oleh loket.",
    ],
    answer: 2,
    explanation:
      "Menggunakan kaidah dilema destruktif: dari $L \\to T$, $B \\to K$, dan $\\neg T \\lor \\neg K$, simpulan yang sah adalah $\\neg L \\lor \\neg B$ (berkas pemohon tidak lengkap atau biaya administrasi belum dibayar).\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Sebuah gerbang otomatis terbuka jika dan hanya jika kartu akses valid dan PIN yang dimasukkan benar. Jika gerbang otomatis terbuka, lampu lorong menyala. Saat ini kartu akses valid dan PIN yang dimasukkan benar.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Gerbang otomatis terbuka dan lampu lorong menyala.",
      "Gerbang otomatis terbuka, tetapi lampu lorong belum tentu menyala.",
      "Lampu lorong menyala meskipun gerbang otomatis tetap dalam keadaan tertutup.",
      "Belum dapat dipastikan apakah gerbang otomatis terbuka dan lampu lorong menyala.",
      "Jika lampu lorong menyala, kartu akses valid atau PIN yang dimasukkan salah.",
    ],
    answer: 0,
    explanation:
      "Karena biimplikasi ($G \\leftrightarrow (K \\land P)$) berlaku dua arah, terpenuhinya \"kartu akses valid dan PIN benar\" menjamin gerbang otomatis terbuka ($G$). Lalu dari $G \\to L$, lampu lorong pasti menyala ($L$).\nJadi, jawaban yang tepat adalah opsi A.",
  },
  {
    prompt:
      "Jika kunci gudang dipegang satpam, buku log kunci mencatat nama satpam. Kunci gudang disimpan di laci resepsionis atau dipegang satpam. Jika kunci gudang disimpan di laci resepsionis, petugas kebersihan tidak dapat membuka gudang. Jika petugas kebersihan dapat membuka gudang, kunci gudang dipegang satpam. Hari ini buku log kunci tidak mencatat nama satpam.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Kunci gudang dipegang satpam dan petugas kebersihan dapat membuka gudang hari ini.",
      "Kunci gudang disimpan di laci resepsionis dan petugas kebersihan dapat membuka gudang.",
      "Kunci gudang disimpan di laci resepsionis dan petugas kebersihan tidak dapat membuka gudang.",
      "Kunci gudang tidak disimpan di laci resepsionis dan petugas kebersihan tidak dapat membuka gudang.",
      "Kunci gudang tetap dipegang satpam hari ini meskipun namanya tidak dicatat di buku log kunci.",
    ],
    answer: 2,
    explanation:
      "Buku log tidak mencatat nama satpam ($\\neg L$) dengan $S \\to L$ memberi $\\neg S$ (kunci tidak dipegang satpam). Dari $R \\lor S$ dan $\\neg S$, kunci disimpan di laci resepsionis ($R$). Lalu dari $R \\to \\neg B$, petugas kebersihan tidak dapat membuka gudang ($\\neg B$).\nJadi, jawaban yang tepat adalah opsi C.",
  },
  {
    prompt:
      "Semua anggota divisi riset menguasai bahasa pemrograman Python. Setiap orang yang menguasai Python memiliki akun repositori internal. Sebagian peserta magang merupakan anggota divisi riset atau divisi desain grafis. Tidak ada peserta magang yang memiliki akun repositori internal.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Ada peserta magang yang menguasai bahasa pemrograman Python sekaligus anggota divisi desain.",
      "Semua anggota divisi desain grafis merupakan peserta magang yang tidak memiliki akun repositori.",
      "Tidak ada anggota divisi desain grafis yang memiliki akun repositori internal perusahaan.",
      "Ada peserta magang yang merupakan anggota divisi desain grafis dan bukan anggota divisi riset.",
      "Seluruh peserta magang merupakan anggota divisi desain grafis dan tidak menguasai bahasa Python.",
    ],
    answer: 3,
    explanation:
      "Rantai kategoris: Divisi Riset $\\to$ Menguasai Python $\\to$ Punya Akun Repositori. Karena tidak ada peserta magang yang memiliki akun repositori, maka tidak ada peserta magang yang merupakan anggota divisi riset. Sehingga sebagian peserta magang yang tergabung di divisi riset atau desain grafis tersebut pasti berada di divisi desain grafis dan bukan anggota divisi riset.\nJadi, jawaban yang tepat adalah opsi D.",
  },
  {
    prompt:
      "Sinyal peringatan berbunyi jika dan hanya jika sensor asap aktif atau suhu ruangan melampaui 60°C. Jika sinyal peringatan berbunyi, pintu darurat terbuka otomatis. Saat ini pintu darurat tidak terbuka otomatis.\n\nSimpulan yang pasti benar adalah ...",
    choices: [
      "Sensor asap tetap aktif, tetapi suhu ruangan tidak melampaui batas 60°C.",
      "Sinyal peringatan tetap berbunyi meskipun pintu darurat tidak terbuka otomatis.",
      "Sensor asap tidak aktif atau suhu ruangan melampaui 60°C pada saat bersamaan.",
      "Belum dapat dipastikan apakah sensor asap aktif atau suhu ruangan melampaui 60°C.",
      "Sensor asap tidak aktif dan suhu ruangan tidak melampaui 60°C.",
    ],
    answer: 4,
    explanation:
      "Karena pintu darurat tidak terbuka otomatis ($\\neg D$) dan $P \\to D$, maka sinyal peringatan tidak berbunyi ($\\neg P$). Dari biimplikasi $P \\leftrightarrow (A \\lor T)$, $\\neg P$ menghasilkan $\\neg(A \\lor T) \\equiv \\neg A \\land \\neg T$ (sensor asap tidak aktif dan suhu ruangan tidak melampaui 60°C).\nJadi, jawaban yang tepat adalah opsi E.",
  },
  {
    prompt:
      "Beasiswa prestasi dicairkan jika dan hanya jika IPK mahasiswa minimal 3,5 dan tidak memiliki nilai D. Jika beasiswa prestasi dicairkan, biaya kuliah semester berjalan lunas otomatis. Semester ini biaya kuliah Rina tidak lunas otomatis, padahal IPK Rina adalah 3,8.\n\nPerhatikan simpulan berikut:\n(1) Beasiswa prestasi Rina tidak dicairkan.\n(2) Rina memiliki nilai D.\n(3) Syarat pencairan beasiswa prestasi Rina tidak terpenuhi sepenuhnya.\n(4) Jika seorang mahasiswa memiliki IPK 3,8 dan tidak memiliki nilai D, biaya kuliahnya lunas otomatis.\n\nSimpulan yang sah berdasarkan premis adalah ....",
    choices: [
      "(1), (2), dan (3) saja yang benar",
      "Semua pernyataan benar",
      "(1) dan (2) saja yang benar",
      "(2) dan (4) saja yang benar",
      "Hanya (1) yang benar",
    ],
    answer: 1,
    explanation:
      "Biaya kuliah Rina tidak lunas otomatis sehingga beasiswa Rina tidak dicairkan ((1) benar). Dari biimplikasi $B \\leftrightarrow (I \\land \\neg D)$, $\\neg B$ berarti syarat pencairan tidak terpenuhi ((3) benar) dan $\\neg I \\lor D$; karena IPK Rina 3,8 ($\\ge 3{,}5$), Rina pasti memiliki nilai D ((2) benar). Selain itu, dari arah balik biimplikasi, mahasiswa ber-IPK 3,8 tanpa nilai D pasti menerima beasiswa sehingga biaya kuliahnya lunas otomatis ((4) benar).\nJadi, semua pernyataan benar (opsi B).",
  },
];

export const SILOGISME_DRILL_QUESTIONS: Question[] = silogismeSeeds.map((seed, index) => ({
  id: `tiu-silogisme-${String(index + 1).padStart(3, "0")}`,
  category: "TIU",
  topic: "Silogisme",
  prompt: seed.prompt,
  choices: seed.choices.map((label, choiceIndex) => ({
    id: String.fromCharCode(97 + choiceIndex),
    label,
    score: choiceIndex === seed.answer ? 5 : 0,
  })),
  explanation: seed.explanation,
}));
