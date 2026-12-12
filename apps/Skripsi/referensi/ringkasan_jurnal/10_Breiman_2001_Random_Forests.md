# RINGKASAN REFERENSI DAN DOKUMENTASI SITASI: Breiman 2001

1. IDENTITAS REFERENSI DAN BIBLIOGRAFI
1.1 Entri Sitasi LaTeX: \cite{Breiman_2001}
1.2 Judul Lengkap: Random Forests
1.3 Penulis: Leo Breiman
1.4 Publikasi / Penerbit: Machine Learning, Volume 45, Nomor 1, Halaman 5--32 (Kluwer Academic Publishers / Springer, 2001)
1.5 Tautan Resmi / DOI: https://doi.org/10.1023/A:1010933404324
1.6 Berkas Sumber / Fisik: [Random Forest.pdf](file:///d:/Skripsi/referensi/jurnal/Random%20Forest.pdf)

================================================================================

2. INTI SARI DAN KONTRIBUSI ILMIAH
2.1 Latar Belakang dan Urgensi Masalah:
Makalah fundamental penemu algoritma Random Forest yang memperkenalkan penggabungan teknik bootstrap aggregating (bagging) dan pemilihan fitur acak pada setiap pemisahan simpul pohon keputusan.
2.2 Poin-Poin Pokok Pemikiran / Temuan Ilmiah:
a. Definisi Ensemble Random Forest: Random forest adalah kombinasi dari penduga pohon (tree predictors) sedemikian rupa sehingga setiap pohon bergantung pada nilai-nilai vektor acak yang disampel secara independen.
b. Generalization Error dan Konvergensi: Hukum bilangan besar membuktikan bahwa penambahan jumlah pohon (n_estimators) tidak menyebabkan overfitting, melainkan konvergen menuju batas galat generalisasi minimum.

================================================================================

3. KUTIPAN KUNCI DAN LOKASI TEKSTUAL
3.1 Topik Bahasan: Definisi Matematis Random Forest dan Jaminan Bebas Overfitting
3.2 Lokasi Teks Sumber: Halaman 5 dan 7, Bagian 1 dan 2, Definisi 1
3.3 Teks Asli Sumber:
"A random forest is a classifier consisting of a collection of tree-structured classifiers {h(x, \Theta_k), k=1,...} where the {\Theta_k} are independent identically distributed random vectors... The generalization error for forests converges a.s. to a limit as the number of trees in the forest becomes large."
3.4 Terjemahan / Penjelasan Intisari (Bahasa Indonesia Baku):
Random forest adalah pengklasifikasi/penduga yang terdiri atas kumpulan penduga berstruktur pohon {h(x, \Theta_k), k=1,...} di mana {\Theta_k} adalah vektor acak yang terdistribusi secara independen dan identik... Galat generalisasi pada forest konvergen secara pasti menuju suatu limit saat jumlah pohon menjadi sangat besar.

================================================================================

4. KONTEN PERSIS YANG DIADOPSI PADA NASKAH SKRIPSI
4.1 Lokasi Sitasi pada Bab Skripsi:
a. Bab 2 Subbab 2.4 (Algoritma Random Forest Regressor).
b. Bab 3 Subbab 3.3.6 (Pengembangan Model Prediksi Inti).
4.2 Kalimat Persis yang Tertulis pada Naskah Skripsi:
1) "Random Forest merupakan algoritma pembelajaran mesin berbasis ansambel (ensemble learning) yang diperkenalkan oleh Breiman (2001)."
2) "Prediksi akhir regresi bagi vektor masukan baru x merupakan rerata aritmetika dari prediksi seluruh pohon individu: y_hat = (1/B) sum(T_b(x)) (Breiman, 2001)."
4.3 Bagian Spesifik / Angka / Konsep yang Diambil dari Referensi:
Definisi matematis ensemble pohon regresi, formula rerata aritmetika pohon individu (Persamaan 2.1 pada Bab 2), mekanisme bagging, dan pemilihan subset fitur acak.
4.4 Justifikasi Metodologis dan Kontribusi Konseptual bagi Skripsi:
Rujukan kanonikal utama untuk formula matematis pembentukan ensemble pohon, bagging, dan pemilihan parameter n_estimators di Bab 2 dan Bab 3.
