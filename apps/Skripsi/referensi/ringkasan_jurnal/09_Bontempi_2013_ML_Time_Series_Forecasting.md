# RINGKASAN REFERENSI DAN DOKUMENTASI SITASI: Bontempi 2013

1. IDENTITAS REFERENSI DAN BIBLIOGRAFI
1.1 Entri Sitasi LaTeX: \cite{Bontempi_2013}
1.2 Judul Lengkap: Machine Learning Strategies for Time Series Forecasting
1.3 Penulis: Gianluca Bontempi, Souhaib Ben Taieb, dan Yann-Ael Le Borgne
1.4 Publikasi / Penerbit: In Business Intelligence: Second European Summer School, eBISS 2012, LNBIP Volume 138, Halaman 62--77 (Springer, 2013)
1.5 Tautan Resmi / DOI: https://doi.org/10.1007/978-3-642-36318-4_3
1.6 Berkas Sumber / Fisik: [two stage learning.pdf](file:///d:/Skripsi/referensi/jurnal/two%20stage%20learning.pdf)

================================================================================

2. INTI SARI DAN KONTRIBUSI ILMIAH
2.1 Latar Belakang dan Urgensi Masalah:
Tutorial komprehensif transformasi data deret waktu sekuensial ke dalam bentuk matriks fitur terawasi (supervised learning dataset) menggunakan konsep lag waktu (embedding dimension).
2.2 Poin-Poin Pokok Pemikiran / Temuan Ilmiah:
a. Transformasi Lag Waktu (Lag Embedding): Mengubah deret sekuensial y_t menjadi pasangan input-output (X, y) menggunakan jendela geser historis (lag t-1, lag t-2, dst.).
b. Peran Machine Learning Terawasi: Algoritma regresi standar non-linear seperti Random Forest dapat langsung diterapkan pada data deret waktu setelah transformasi lag dilakukan.

================================================================================

3. KUTIPAN KUNCI DAN LOKASI TEKSTUAL
3.1 Topik Bahasan: Konsep Pembentukan Matriks Fitur Lag (Supervised Time Series Framework)
3.2 Lokasi Teks Sumber: Halaman 64--66, Bagian 2 (Time Series and Machine Learning), Paragraf 2
3.3 Teks Asli Sumber:
"The machine learning approach to time series forecasting reformulates the temporal problem into a standard supervised regression task by creating a matrix of past lagged observations as predictive inputs."
3.4 Terjemahan / Penjelasan Intisari (Bahasa Indonesia Baku):
Pendekatan machine learning untuk peramalan deret waktu merumuskan kembali permasalahan temporal ke dalam tugas regresi terawasi standar dengan membuat matriks observasi lag masa lalu sebagai input prediktif.

================================================================================

4. KONTEN PERSIS YANG DIADOPSI PADA NASKAH SKRIPSI
4.1 Lokasi Sitasi pada Bab Skripsi:
a. Bab 2 Subbab 2.3.1 (Strategi Peramalan Multi-Langkah).
b. Bab 3 Subbab 3.3.6.6 (Implementasi Recursive Multi-Step Forecasting 6 Bulan).
4.2 Kalimat Persis yang Tertulis pada Naskah Skripsi:
1) "Untuk memprediksi langkah-langkah berikutnya (t+2, ..., t+H), nilai prediksi yang diperoleh pada langkah sebelumnya diumpankan kembali (fed back) secara iteratif sebagai variabel masukan pengganti lag masa depan (Bontempi dkk., 2013)."
2) "Mengenai penanganan variabel eksogen cuaca pada horizon masa depan multi-langkah tersebut, penelitian ini membedakan secara tegas antara dua skenario implementasi (Bontempi dkk., 2013)."
4.3 Bagian Spesifik / Angka / Konsep yang Diambil dari Referensi:
Konsep matematis nilai prediksi diumpankan kembali (fed back) secara berulang untuk menggantikan variabel lag masa depan yang belum terjadi pada horizon t+1 hingga t+6.
4.4 Justifikasi Metodologis dan Kontribusi Konseptual bagi Skripsi:
Menjustifikasi penggunaan frasa fed back dan prosedur peramalan rekursif iteratif pada data deret waktu multivariat.
