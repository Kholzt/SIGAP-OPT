# RINGKASAN REFERENSI DAN DOKUMENTASI SITASI: Hyndman 2021

1. IDENTITAS REFERENSI DAN BIBLIOGRAFI
1.1 Entri Sitasi LaTeX: \cite{Hyndman_2021}
1.2 Judul Lengkap: Forecasting: Principles and Practice (3rd ed.)
1.3 Penulis: Rob J. Hyndman dan George Athanasopoulos
1.4 Publikasi / Penerbit: OTexts: Melbourne, Australia (2021)
1.5 Tautan Resmi / DOI: https://otexts.com/fpp3/
1.6 Berkas Sumber / Fisik: [Buku Daring Terbuka Resmi (OTexts.com/fpp3)](https://otexts.com/fpp3/)

================================================================================

2. INTI SARI DAN KONTRIBUSI ILMIAH
2.1 Latar Belakang dan Urgensi Masalah:
Buku teks standar rujukan internasional paling otoritatif dalam bidang peramalan deret waktu statistik dan komputasi modern.
2.2 Poin-Poin Pokok Pemikiran / Temuan Ilmiah:
a. Prinsip Perfect Prognosis: Pendekatan peramalan di mana variabel prediktor eksogen (seperti cuaca masa lalu/aktual) diasumsikan diketahui secara pasti saat melakukan evaluasi model retrospektif (backtesting).
b. Time Series Cross-Validation: Evaluasi model deret waktu mutlak dilarang menggunakan pengacakan silang (k-fold random CV) biasa karena melanggar dependensi urutan waktu; harus menggunakan Time Series Split berbasis kronologis.

================================================================================

3. KUTIPAN KUNCI DAN LOKASI TEKSTUAL
3.1 Topik Bahasan: Konsep Perfect Prognosis dan Pembagian Data Deret Waktu Kronologis
3.2 Lokasi Teks Sumber: Chapter 7 (Time series regression models) & Chapter 10 (Dynamic regression models)
3.3 Teks Asli Sumber:
"In a perfect prognosis approach, forecasts of the target variable are produced conditional on observed or known future values of exogenous predictors... Time series data must be evaluated using rolling forecasting origins or chronologically structured splits to preserve temporal causal order."
3.4 Terjemahan / Penjelasan Intisari (Bahasa Indonesia Baku):
Dalam pendekatan prognosis sempurna (perfect prognosis), ramalan variabel target dihasilkan dengan bersyarat pada nilai-nilai prediktor eksogen yang teramati atau diketahui... Data deret waktu harus dievaluasi menggunakan pemisahan kronologis guna menjaga urutan kausalitas waktu.

================================================================================

4. KONTEN PERSIS YANG DIADOPSI PADA NASKAH SKRIPSI
4.1 Lokasi Sitasi pada Bab Skripsi:
a. Bab 2 Subbab 2.3 (Konsep Peramalan Deret Waktu).
b. Bab 2 Subbab 2.4.2 (Metrik Evaluasi MAE dan RMSE).
c. Bab 3 Subbab 3.3.6.4 (Time Series Split Temporal 80:20).
d. Bab 3 Subbab 3.3.6.6 (Skenario Perfect Prognosis Backtesting).
4.2 Kalimat Persis yang Tertulis pada Naskah Skripsi:
1) "Peramalan (forecasting) merupakan proses estimasi sistematis mengenai kondisi masa depan berdasarkan data runtun waktu historis, rekognisi pola tren, dan dinamika musiman (Hyndman & Athanasopoulos, 2021)."
2) "Mean Absolute Error (MAE) mengevaluasi deviasi absolut rata-rata antara nilai observasi aktual dan nilai estimasi model (Hyndman & Athanasopoulos, 2021)."
3) "Root Mean Squared Error (RMSE) menghitung akar kuadrat dari rata-rata kuadrat selisih antara nilai aktual dan nilai prediksi (Hyndman & Athanasopoulos, 2021)."
4) "Pembagian dataset menerapkan metode pemisahan deret waktu (Time Series Split) temporal tanpa pengacakan (shuffle=False) guna menjaga integritas keterurutan waktu dan mencegah kebocoran data masa depan ke masa lalu (data leakage) (Hyndman & Athanasopoulos, 2021)."
5) "Pada pengujian retrospektif (backtesting evaluasi model pada data uji 2024-2025), data cuaca aktual pada periode uji diumpankan langsung ke model sesuai prinsip prognosis sempurna (perfect prognosis) (Hyndman & Athanasopoulos, 2021)."
4.3 Bagian Spesifik / Angka / Konsep yang Diambil dari Referensi:
Definisi matematis MAE dan RMSE, aturan mutlak larangan shuffle pada data time series, dan penerapan prinsip Perfect Prognosis untuk backtesting data uji 2024-2025.
4.4 Justifikasi Metodologis dan Kontribusi Konseptual bagi Skripsi:
Dasar metodologis paling krusial di Bab 3 untuk menolak random train-test split dan menegakkan evaluasi time-series split kronologis (2016-2023 train, 2024-2025 test).
