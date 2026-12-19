# Sumber Try Out New CASN

| Paket aplikasi | TWK (1-30) | TIU (31-65) | TKP (66-110) |
| --- | --- | --- | --- |
| Try Out New CASN Paket 1 | TO TWK 1 DAN 2.pdf, paket 1 | New TIU CASN Paket 2 | SOAL TKP 1 DAN 2.pdf, paket 1 |
| Try Out New CASN Paket 2 | TO TWK 1 DAN 2.pdf, paket 2 | New TIU CASN Paket 3 | SOAL TKP 1 DAN 2.pdf, paket 2 |
| Try Out SKD Paket 3 | PDF TWK (hal. 1–23), SOAL TRY OUT 3 | HTML Try Out SKD Paket 3: TIU (35 Soal) | PDF TKP (hal. 1–38), SOAL TRY OUT TKP 3 |
| Try Out SKD Paket 4 | PDF TWK (hal. 23–45), SOAL TRY OUT 4 | HTML Try Out SKD Paket 4: TIU (35 Soal) | PDF TKP (hal. 38–79), SOAL TRY OUT TKP 4 |

Setiap paket memiliki 110 soal, durasi 100 menit, dan skor maksimum 550 (TWK 150, TIU 175, TKP 225). Soal TIU paket 1–2 dan aset gambarnya digunakan kembali tanpa mengubah isinya. Kedua paket mini TIU tersebut tidak lagi ditawarkan; data lama tetap tersedia untuk riwayat dan sesi yang sudah dimulai.

## Catatan pemeriksaan sumber

- TWK paket 1 nomor 22: letak kunci pada PDF mendahului pertanyaan. Kunci dipisahkan dari pertanyaan saat impor.
- TWK paket 1 nomor 26: label pembahasan pada PDF berada di akhir penjelasan. Penjelasan ditempatkan kembali pada bagian pembahasan.
- TWK paket 1 nomor 30: pilihan A dan D sama-sama tertulis "efektivitas". Pengecoh A diubah menjadi "efektifisasi" dan pembahasannya disesuaikan agar hanya D yang benar. Kunci D dipertahankan.
- TKP paket 1 nomor 30: PDF tidak memuat uraian khusus pilihan E. Tabel skor lengkap dan pembahasan yang tersedia tetap diimpor; tidak menambahkan uraian yang tidak ada pada sumber.
- TKP paket 2 nomor 19: label kunci D bertentangan dengan tabel skor dan pembahasan yang menyatakan C bernilai 5. Aplikasi mengikuti tabel skor dan pembahasan: C=5, D=4.
- TKP paket 2 nomor 26: bobot A=3, B=2, C=4, D=3, E=5 dipertahankan sesuai tabel dan pembahasan PDF. A dan D sama-sama bernilai 3.
- TWK paket 3 nomor 13 dan 15: blok `Jawaban` dan `Pembahasan` tertukar pada PDF (soal gempa bumi/posko bantuan dipasangkan dengan pembahasan tanggul desa pesisir dan sebaliknya). Dipasangkan kembali ke soal yang sesuai (No. 13 = C, No. 15 = E) tanpa mengubah satu pun kata.
- TIU paket 4: tag `<h1>` pada HTML sumber tertulis "Paket 2" (kesalahan penulisan judul), sedangkan `<title>` tertulis "Try Out SKD Paket 4: TIU (35 Soal)". Diimpor sebagai Paket 4 (`tryout-new-casn-4`).
- TKP paket 3 nomor 3: label kunci D bertentangan dengan tabel skor dan pembahasan yang menyatakan A=5. Aplikasi mengikuti tabel skor dan pembahasan: A=5, D=4.
- TKP paket 4 nomor 8: typo topik PDF `"Pelayan Publik"` dinormalisasi menjadi `"Pelayanan Publik"`.
- TKP paket 4 nomor 23: label kunci C bertentangan dengan tabel skor dan pembahasan yang menyatakan B=5. Aplikasi mengikuti tabel skor dan pembahasan: B=5, C=3.
- TKP paket 4 nomor 24: label kunci E bertentangan dengan tabel skor dan pembahasan yang menyatakan C=5. Aplikasi mengikuti tabel skor dan pembahasan: C=5, E=1.
- TKP paket 4 nomor 25: PDF mencantumkan `Jawaban: C` dan `Skor: A = 3 | B = 4 | C = 5 | D = 2 | E = 1`, namun teks pembahasan merujuk pada pilihan B=5. Tabel skor dan teks pembahasan dipertahankan apa adanya sesuai sumber.
- TKP paket 4 nomor 29: PDF tidak memuat uraian khusus pilihan A dan B. Tabel skor lengkap (`A=2, B=5, C=4, D=3, E=1`) dan pembahasan yang tersedia tetap diimpor apa adanya.
- TKP paket 4 nomor 44: label kunci B bertentangan dengan tabel skor dan pembahasan yang menyatakan E=5. Aplikasi mengikuti tabel skor dan pembahasan: E=5, B=3.

Identitas sumber, hash SHA-256, dan jumlah halaman tercatat pada [full-new-casn.json](full-new-casn.json). Data TWK/TKP dapat dibuat ulang dengan `scripts/import-full-casn-pdfs.py` menggunakan kedua PDF sumber dan Python dengan pypdf.
