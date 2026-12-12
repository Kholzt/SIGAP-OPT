# RINGKASAN REFERENSI DAN DOKUMENTASI SITASI: Tyralis 2017

1. IDENTITAS REFERENSI DAN BIBLIOGRAFI
1.1 Entri Sitasi LaTeX: \cite{Tyralis_2017}
1.2 Judul Lengkap: Variable selection in time series forecasting using random forests
1.3 Penulis: Hristos Tyralis dan Georgia Papacharalampous
1.4 Publikasi / Penerbit: Algorithms, Volume 10, Nomor 4, Halaman 114 (MDPI, 2017)
1.5 Tautan Resmi / DOI: https://doi.org/10.3390/a10040114
1.6 Berkas Sumber / Fisik: [Variable Selection in Time Series Forecasting Using Random Forests.pdf](file:///d:/Skripsi/referensi/jurnal/Variable%20Selection%20in%20Time%20Series%20Forecasting%20Using%20Random%20Forests.pdf)

================================================================================

2. INTI SARI DAN KONTRIBUSI ILMIAH
2.1 Latar Belakang dan Urgensi Masalah:
Riset komprehensif mengenai metodologi seleksi variabel input dan perlakuan fitur lag waktu pada peramalan deret waktu menggunakan Random Forest.
2.2 Poin-Poin Pokok Pemikiran / Temuan Ilmiah:
a. Feature Importance Mean Decrease Impurity: Random Forest menyediakan mekanisme inheren untuk mengukur signifikansi setiap fitur prediktor berdasarkan penurunan ketidakmurnian (impurity decrease) pada setiap pembagian simpul pohon.
b. Efisiensi Jumlah Lag Pendek: Kinerja terbaik Random Forest pada deret waktu dicapai saat menggunakan sejumlah kecil variabel lag terdekat guna menghindari pemotongan ukuran data latih.

================================================================================

3. KUTIPAN KUNCI DAN LOKASI TEKSTUAL
3.1 Topik Bahasan: Mekanisme Seleksi Variabel dan Pengukuran Kepentingan Fitur Deret Waktu
3.2 Lokasi Teks Sumber: Halaman 3--5, Bagian 2 (Methodology), Paragraf 3
3.3 Teks Asli Sumber:
"Random forests compute variable importance measures, such as the mean decrease in impurity, allowing an intrinsic ranking of lagged and exogenous variables in multi-step time series modeling without extensive separate pre-filtering."
3.4 Terjemahan / Penjelasan Intisari (Bahasa Indonesia Baku):
Random forest menghitung ukuran kepentingan variabel, seperti penurunan rata-rata ketidakmurnian (mean decrease in impurity), memungkinkan pemeringkatan intrinsik terhadap variabel lag dan eksogen dalam pemodelan deret waktu multi-langkah tanpa memerlukan penyaringan awal yang terpisah secara ekstensif.

================================================================================

4. KONTEN PERSIS YANG DIADOPSI PADA NASKAH SKRIPSI
4.1 Lokasi Sitasi pada Bab Skripsi:
a. Bab 2 Subbab 2.3.1 (Strategi Peramalan Multi-Langkah).
b. Bab 2 Subbab 2.4 (Algoritma Random Forest Regressor).
c. Bab 3 Subbab 3.3.6.2 (Rekayasa Fitur Lag Waktu Serangan OPT).
4.2 Kalimat Persis yang Tertulis pada Naskah Skripsi:
1) "Keunggulan utama strategi rekursif adalah efisiensi komputasi yang tinggi karena hanya memerlukan satu model terlatih tunggal, sehingga sangat praktis untuk diintegrasikan ke dalam sistem peramalan otomatis (Tyralis & Papacharalampous, 2017)."
2) "Model ini tidak mengasumsikan linearitas data, mampu menangkap interaksi nonlinear yang rumit antarvariabel cuaca dan biologi hama, serta memiliki ketahanan alami terhadap multikolinearitas (Tyralis & Papacharalampous, 2017)."
3) "Untuk menangkap dependensi temporal autoregresif, dibentuk fitur lag satu langkah ke belakang (t-1) sesuai rekomendasi efisiensi lag Tyralis & Papacharalampous (2017)."
4.3 Bagian Spesifik / Angka / Konsep yang Diambil dari Referensi:
Rekomendasi pemilihan jumlah lag pendek (lag 1) untuk memaksimalkan ukuran data latih yang efektif serta ketahanan alami Random Forest terhadap multikolinearitas.
4.4 Justifikasi Metodologis dan Kontribusi Konseptual bagi Skripsi:
Menjadi rujukan formal untuk analisis feature importance dan pembatasan lag 1 di Bab 2 dan Bab 3.
