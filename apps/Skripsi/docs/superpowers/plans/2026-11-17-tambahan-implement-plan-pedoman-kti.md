# RENCANA IMPLEMENTASI TAMBAHAN: PENYESUAIAN FORMAT NASKAH SKRIPSI SESUAI BUKU PEDOMAN KARYA TULIS ILMIAH POLITEKNIK NEGERI JEMBER

Waktu Penyusunan: 2026-11-17 pukul 14:40:00 WIB  
Status Dokumen: Rencana Eksekusi Tambahan Terverifikasi  
Judul Perubahan: Eliminasi Total Daftar Bertitik (List Dot/Bullet), Standardisasi Hirarki Penomoran Rincian, dan Penyelarasan Tipografi Akademik Sesuai Pedoman KTI Polije  
Target Berkas Naskah: b1-bab1.tex, b2-bab2.tex, b3-bab3.tex, untouch/xx-daftarpustaka.tex, a7-pustaka.bib  
Dokumen Rujukan Utama: Buku Pedoman Penulisan Karya Ilmiah Politeknik Negeri Jember (Halaman 22--25 Subbab 3.3 Penomoran)

================================================================================

1. DASAR KEBIJAKAN DAN RUANG LINGKUP

1.1 Landasan Regulasi Penomoran Polije
Buku Pedoman Penulisan Karya Ilmiah Politeknik Negeri Jember mengatur kaidah penulisan yang mengikat bagi seluruh jenjang tugas akhir mahasiswa. Pada halaman 24 butir c, pedoman menetapkan tata cara penomoran bagian utama naskah sebagai berikut:
a. Penomoran bab menggunakan angka Arab kapital sistem digital (BAB 1., BAB 2., BAB 3.).
b. Penomoran subbab menggunakan angka Arab maksimal tiga digit (1.1, 1.1.1) dengan ketentuan angka digit terakhir tidak boleh diberi tanda baca titik.
c. Perincian di dalam teks atau penjabaran subbab secara mutlak tidak diperkenankan menggunakan daftar bertitik (list dot/bullet/tanda hubung/tanda bintang).
d. Hirarki penomoran perincian wajib mengikuti urutan baku bertingkat:
   1) Tingkat pertama menggunakan huruf kecil diikuti titik: a., b., c., dan seterusnya.
   2) Tingkat kedua menggunakan angka Arab dengan kurung tutup: 1), 2), 3), dan seterusnya.
   3) Tingkat ketiga menggunakan huruf kecil dengan kurung tutup: a), b), c), dan seterusnya.
   4) Tingkat keempat menggunakan angka Arab di dalam kurung penuh: (1), (2), (3), dan seterusnya.
   5) Tingkat kelima menggunakan huruf kecil di dalam kurung penuh: (a), (b), (c), dan seterusnya.

1.2 Tujuan Penyesuaian Tambahan
Penyesuaian tambahan ini bertujuan menertibkan seluruh dokumen naskah skripsi agar mencapai kepatuhan seratus persen terhadap Buku Pedoman KTI Polije, meliputi:
a. Mengeliminasi seluruh lingkungan daftar bertitik (itemize) di Bab 1, Bab 2, dan Bab 3 naskah LaTeX.
b. Mengganti seluruh daftar bertitik dengan lingkungan perincian bernomor (enumerate) yang mematuhi hirarki penomoran Polije.
c. Menata keterangan formula matematis agar disajikan dalam bentuk narasi mengalir atau perincian berabjad baku, bukan daftar bertitik.
d. Memastikan penomoran subbab dan subsubbab bersih dari tanda titik di ujung angka digital.

================================================================================

2. IDENTIFIKASI KETIDAKSESUAIAN FORMAT NASKAH TERHADAP PEDOMAN POLIJE

2.1 Temuan Ketidaksesuaian pada Bab 1 (Pendahuluan)
a. Rincian Rumusan Masalah, Tujuan, Manfaat, dan Batasan Masalah saat ini masih menggunakan format angka dengan titik (1., 2., 3.). Berdasarkan hirarki Polije, rincian langsung di bawah subbab tanpa penomoran digital lanjutan dialihkan ke urutan huruf kecil berabjad (a., b., c.).
b. Istilah teknis asing dan padanan Indonesia perlu diverifikasi ulang agar selaras dengan kaidah tata istilah baku.

2.2 Temuan Ketidaksesuaian pada Bab 2 (Tinjauan Pustaka)
a. Keterangan variabel di bawah formula Persamaan (2.1), (2.3), (2.11), (2.12), (2.13), dan (2.14) masih memanfaatkan lingkungan daftar bertitik (itemize) yang menghasilkan simbol lingkaran hitam (dot bullet).
b. Uraian interpretasi manajerial kategori wilayah (Aman, Potensial, Sporadis, Endemis) pada Subbab 2.5 masih berwujud daftar bertitik (itemize).
c. Seluruh lingkungan itemize tersebut melanggar ketentuan Pedoman KTI Polije halaman 24.

2.3 Temuan Ketidaksesuaian pada Bab 3 (Metode Penelitian)
a. Uraian spesifikasi perangkat keras dan perangkat lunak pada Subbab 3.2 masih memakai angka dengan titik di luar hirarki baku.
b. Uraian pembagian data latih (80%) dan data uji (20%) pada Subbab 3.3.6.4 memanfaatkan lingkungan itemize bertitik.
c. Uraian arsitektur sistem (aplikasi Laravel dan microservice Flask) pada Subbab 3.3.9 memanfaatkan lingkungan itemize bertitik.
d. Subbab 3.3.6.6 memuat rincian cuaca bertingkat yang perlu diselaraskan ke format hirarki Polije tingkat dua: 1), 2), dan seterusnya.

================================================================================

3. RINCIAN TUGAS EKSEKUSI PENYESUAIAN FORMAT (ACTION PLAN)

3.1 Tugas 1: Penyesuaian Format dan Hirarki Penomoran Bab 1
Berkas target: naskah_latex/b1-bab1.tex
a. Mengubah penomoran Rumusan Masalah dari 1., 2., 3. menjadi rincian berabjad a., b., c. sesuai hirarki penomoran Polije tingkat pertama.
b. Mengubah penomoran Tujuan Penelitian menjadi rincian berabjad a., b., c.
c. Mengubah penomoran Manfaat Penelitian bagi dinas, petani, dan peneliti menjadi rincian berabjad a., b., c.
d. Mengubah penomoran Batasan Masalah penelitian menjadi rincian berabjad a., b., c., d., e.
e. Memeriksa kembali struktur kalimat agar terbebas dari verba ringan berlebih dan kalke terjemahan mesin sesuai kaidah Humanizer-ID.

3.2 Tugas 2: Eliminasi Total Daftar Bertitik dan Penataan Keterangan Formula Bab 2
Berkas target: naskah_latex/b2-bab2.tex
a. Mengonversi keterangan variabel rumus rata-rata terkena pada Persamaan (2.1) dari lingkungan itemize menjadi kalimat penjelasan mengalir yang padat atau rincian berabjad a., b., c.
b. Mengonversi keterangan variabel rumus rata-rata puso pada Persamaan (2.3) dari lingkungan itemize menjadi kalimat penjelasan mengalir atau rincian berabjad.
c. Mengonversi rincian indikator penentuan status endemis LPHP dari angka 1., 2., 3., 4. menjadi rincian berabjad a., b., c., d.
d. Mengonversi uraian kategori wilayah manajerial lapangan (Aman, Potensial, Sporadis, Endemis) dari itemize bertitik menjadi rincian berabjad a., b., c., d.
e. Mengonversi keterangan variabel rumus Equal Interval Classification pada Persamaan (2.11) dari itemize bertitik menjadi rincian berabjad a., b., c., d.
f. Mengonversi keterangan variabel rumus MAE pada Persamaan (2.12) dari itemize bertitik menjadi rincian berabjad a., b., c.
g. Mengonversi keterangan variabel rumus RMSE pada Persamaan (2.13) dari itemize bertitik menjadi rincian berabjad a., b., c.
h. Mengonversi keterangan variabel rumus R-squared pada Persamaan (2.14) dari itemize bertitik menjadi rincian berabjad a., b., c., d.
i. Memastikan tidak ada satu pun perintah begin{itemize} atau end{itemize} yang tersisa di seluruh berkas Bab 2.

3.3 Tugas 3: Penataan Hirarki Penomoran dan Eliminasi Daftar Bertitik Bab 3
Berkas target: naskah_latex/b3-bab3.tex
a. Menata rincian alat perangkat keras dan perangkat lunak pada Subbab 3.2 menjadi format rincian berabjad Polije a., b., c., dan seterusnya.
b. Menata rincian bahan tabular dan data spasial pada Subbab 3.2.2 menjadi format rincian berabjad a., b., c.
c. Menata rincian fitur lag hasil feature engineering pada Subbab 3.3.6.3 menjadi rincian berabjad a., b., c.
d. Menghapus lingkungan itemize bertitik pada pembagian Data Latih dan Data Uji di Subbab 3.3.6.4, lalu menggantinya dengan rincian berabjad a. Data latih (80%) dan b. Data uji (20%).
e. Menata rincian dua tahap perlakuan cuaca pada recursive forecasting di Subbab 3.3.6.6 agar menggunakan rincian berabjad a. Evaluasi akurasi model penelitian dan b. Penerapan operasional aplikasi web GIS.
f. Menata rincian metrik evaluasi regresi pada Subbab 3.3.7 menjadi rincian berabjad a., b., c.
g. Menata rincian tahapan kalkulasi status endemis LPHP pada Subbab 3.3.8 menjadi rincian berabjad a., b., c., d., e., f.
h. Menghapus lingkungan itemize bertitik pada arsitektur sistem di Subbab 3.3.9, lalu menggantinya dengan rincian berabjad a. Aplikasi web utama berbasis Laravel dan b. Layanan komputasi prediksi berbasis Flask API.
i. Menata rincian dimensi pengujian sistem pada Subbab 3.3.10 menjadi rincian berabjad a. Black box testing dan b. User acceptance testing.
j. Memastikan tidak ada satu pun perintah begin{itemize} yang tersisa di seluruh naskah Bab 3.

3.4 Tugas 4: Rekayasa Tata Letak Tabel Bab 2 dan Bab 3 Sesuai Pedoman KTI Polije (Halaman 32--36)
Berkas target: naskah_latex/b2-bab2.tex dan naskah_latex/b3-bab3.tex
a. Mengeliminasi masalah teks tabel meluber keluar margin halaman (overfull hbox 126pt pada Tabel 3.3) menggunakan kombinasi tabularx dengan lebar seratus persen batas margin (textwidth).
b. Mengganti seluruh garis tabel hline kaku dengan garis horizontal ilmiah bergradasi baku (toprule, midrule, bottomrule) dari paket booktabs.
c. Mengaktifkan perataan dan pembungkusan teks otomatis (auto-wrap) pada kolom bertipe X agar judul kolom panjang membungkus rapi.
d. Menjaga ukuran huruf batang tubuh naskah tetap dua belas poin dengan spasi satu koma lima, serta membatasi ukuran font small khusus di dalam lingkungan tabel saja.

3.5 Tugas 5: Sentralisasi Parameter Kunci Naskah ke dalam Variabel Terpusat
Berkas target: naskah_latex/a0-identitas.tex, naskah_latex/b1-bab1.tex, naskah_latex/b2-bab2.tex, dan naskah_latex/b3-bab3.tex
a. Mendefinisikan variabel spesifik penelitian pada a0-identitas.tex mencakup \metode, \lokus, \instansi, \instansiSingkat, \jumlahKecamatan, \jumlahData, \periodeData, \periodeLatih, \periodeUji, \proporsiSplit, \horizonPrediksi, dan \standarEndemis.
b. Menghubungkan variabel terpusat ke naskah Bab 1, Bab 2, dan Bab 3 sehingga naskah dinamis (Single Source of Truth) dan mempermudah sinkronisasi dengan proyek komputasi machine learning eksternal.
c. Memastikan penggunaan trailing space atau tanda kurung kurawal (\macro\ atau {\macro}) agar parser LaTeX tidak menelan spasi antarkata.

3.6 Tugas 6: Integrasi Sitasi Natbib Terhubung dan Otomasi Ekspor Word (DOCX via Pandoc Citeproc)
Berkas target: naskah_latex/a7-pustaka.bib, naskah_latex/untouch/xx-daftarpustaka.tex, naskah_latex/apa.csl, scripts/build_docs.py, dan scripts/build_docs.ps1
a. Memutakhirkan database a7-pustaka.bib dengan seluruh 27 referensi penelitian berformat standar BibTeX.
b. Menata untouch/xx-daftarpustaka.tex menggunakan lingkungan thebibliography dengan entri \bibitem terstandarisasi natbib agar sitasi di PDF (\citep dan \citet) menjadi tautan aktif menuju daftar pustaka.
c. Mengonversi sitasi teks manual di Bab 1, 2, dan 3 ke perintah sitasi standar LaTeX (\citep dan \citet).
d. Mengunduh dan menempatkan file gaya sitasi naskah_latex/apa.csl (APA 7th Edition) dengan pelokalan bahasa Indonesia (-M lang=id-ID).
e. Mengembangkan skrip otomasi kompilasi scripts/build_docs.py dan scripts/build_docs.ps1 yang secara sekali jalan mengompilasi XeLaTeX ke PDF dan mengonversi bab ke format Microsoft Word DOCX (arsip_word/[1] Revisi Aktif.docx dan naskah_latex/laporan.docx) menggunakan template baku Polije (arsip_word/TEMPLATE.docx) dengan tautan sitasi internal (link-citations) yang berfungsi penuh.

3.7 Tugas 7: Verifikasi Kompilasi Naskah, Pemeriksaan Tata Letak, dan Dokumentasi Git
Berkas target: Seluruh naskah di naskah_latex/, arsip_word/, scripts/, dan berkas pelacak Git
a. Menjalankan kompilasi terpadu python scripts/build_docs.py untuk memastikan PDF (52 halaman) dan Word DOCX terbit sempurna dengan status exit code 0.
b. Memeriksa keterhubungan tautan sitasi di dalam berkas Word DOCX dan PDF.
c. Menjalankan pembersihan berkas sisa auxiliary melalui perintah latexmk -c.
d. Melakukan pencatatan pembaharuan repositori Git dengan pesan commit terstruktur yang mencantumkan otomasi ekspor Word DOCX dan sitasi terhubung.

================================================================================

4. KRITERIA KEBERHASILAN (DEFINITION OF DONE)

4.1 Kepatuhan Format Buku Pedoman KTI Polije
a. Nol persen penggunaan daftar bertitik (list dot/bullet points/itemize) di seluruh naskah Bab 1, Bab 2, dan Bab 3.
b. Seluruh perincian teks menggunakan hirarki berjenjang Polije yang diawali huruf kecil berabjad (a., b., c.), diikuti kurung tutup (1), 2)), dan tingkat selanjutnya bila terdapat sub-rincian.
c. Seluruh nomor subbab digital maksimal tiga angka (misalnya 3.3.6) dan tidak memuat tanda titik di akhir angka digital.

4.2 Kualitas Bahasa Akademik (Humanizer-ID)
a. Menggunakan ragam bahasa Indonesia ilmiah baku, lugas, dan objektif tanpa pronomina persona pertama (saya/kami).
b. Bersih dari verba ringan berlebih (seperti melakukan analisis diubah menjadi menganalisis).
c. Bersih dari kalke struktur bahasa asing dan bebas dari kata sambung kontaminatif di awal kalimat majemuk.

4.3 Kestabilan Kompilasi dan Keluaran Ganda (PDF & Word)
a. Berkas laporan.pdf terbit secara sempurna dengan kompilasi xelatex tanpa galat fatal (52 halaman).
b. Berkas [1] Revisi Aktif.docx dan laporan.docx terbit secara otomatis via Pandoc Citeproc berstandar APA 7th Edition bahasa Indonesia.
c. Seluruh sitasi di dalam teks PDF dan Word merupakan tautan aktif yang dapat diklik untuk melompat langsung ke daftar pustaka.
d. Seluruh nomor persamaan matematika terbit rata kanan secara elegan dan referensi silang terhubung presisi.
e. Seluruh variabel terpusat teraplikasi seragam di Bab 1, Bab 2, dan Bab 3.
