# RINGKASAN REFERENSI DAN DOKUMENTASI SITASI: BenTaieb 2012

1. IDENTITAS REFERENSI DAN BIBLIOGRAFI
1.1 Entri Sitasi LaTeX: \cite{BenTaieb_2012}
1.2 Judul Lengkap: A review and comparison of strategies for multi-step ahead time series forecasting
1.3 Penulis: Souhaib Ben Taieb, Gianluca Bontempi, Amir F. Atiya, dan Antti Sorjamaa
1.4 Publikasi / Penerbit: Expert Systems with Applications, Volume 39, Nomor 8, Halaman 7067--7083 (2012)
1.5 Tautan Resmi / DOI: https://doi.org/10.1016/j.eswa.2012.01.039
1.6 Berkas Sumber / Fisik: [32. A review and comparison of strategies for multi-step ahead time series forecasting (2012).pdf](file:///d:/Skripsi/referensi/jurnal/32.%20A%20review%20and%20comparison%20of%20strategies%20for%20multi-step%20ahead%20time%20series%20forecasting%20%282012%29.pdf)

================================================================================

2. INTI SARI DAN KONTRIBUSI ILMIAH
2.1 Latar Belakang dan Urgensi Masalah:
Kajian komparatif teoritis dan empiris lima strategi utama dalam meramalkan deret waktu multi-langkah ke depan menggunakan model machine learning terawasi.
2.2 Poin-Poin Pokok Pemikiran / Temuan Ilmiah:
a. Strategi Rekursif (Recursive/Iterated): Model satu langkah (one-step ahead) dilatih sekali, kemudian output prediksi langkah pertama dimasukkan kembali sebagai input untuk meramalkan langkah berikutnya hingga horizon H tercapai.
b. Isu Akumulasi Galat: Sensitivitas strategi rekursif terhadap perambatan galat (error propagation) yang menuntut model dasar memiliki akurasi satu langkah yang sangat stabil.

================================================================================

3. KUTIPAN KUNCI DAN LOKASI TEKSTUAL
3.1 Topik Bahasan: Formulasi Formal Strategi Recursive Multi-Step Forecasting
3.2 Lokasi Teks Sumber: Halaman 7068, Bagian 2.1 (The Recursive Strategy), Paragraf 1 dan 4
3.3 Teks Asli Sumber:
"In the Recursive strategy, a single model f is trained to perform a one-step ahead forecast... Errors present in intermediate forecasts will propagate forward as these forecasts are used to determine subsequent forecasts."
3.4 Terjemahan / Penjelasan Intisari (Bahasa Indonesia Baku):
Pada strategi Rekursif, sebuah model tunggal f dilatih untuk melakukan peramalan satu langkah ke depan... Galat yang muncul pada ramalan antara akan merambat ke depan karena ramalan tersebut digunakan untuk menentukan ramalan langkah berikutnya.

================================================================================

4. KONTEN PERSIS YANG DIADOPSI PADA NASKAH SKRIPSI
4.1 Lokasi Sitasi pada Bab Skripsi:
a. Bab 2 Subbab 2.3.1 (Strategi Peramalan Multi-Langkah).
b. Bab 3 Subbab 3.3.6.6 (Implementasi Recursive Multi-Step Forecasting 6 Bulan).
4.2 Kalimat Persis yang Tertulis pada Naskah Skripsi:
1) "Terdapat beberapa arsitektur utama untuk memecahkan masalah ini, antara lain strategi recursive (disebut juga strategi iteratif), direct, DirRec (kombinasi direct dan recursive), multiple-input multiple-output (MIMO), dan DIRMO (Ben Taieb dkk., 2012)."
2) "Meskipun memiliki kelemahan teoretis berupa akumulasi galat (error accumulation) seiring bertambahnya horizon ramalan, penggunaan fitur lag yang relevan dan algoritma non-linear yang tangguh seperti Random Forest mampu meredam pembengkakan galat tersebut secara efektif (Ben Taieb dkk., 2012)."
3) "Kebutuhan proteksi tanaman pangan di lapangan menuntut proyeksi selama satu musim tanam penuh ke depan, yaitu horizon H = 6 bulan (Ben Taieb dkk., 2012)."
4.3 Bagian Spesifik / Angka / Konsep yang Diambil dari Referensi:
Formulasi matematis arsitektur recursive forecasting y_t+h = f(y_t+h-1, ...), taksonomi 5 strategi peramalan multi-step, analisis error accumulation, dan penetapan horizon 6 bulan musim tanam.
4.4 Justifikasi Metodologis dan Kontribusi Konseptual bagi Skripsi:
Dasar metodologis peramalan serangan OPT selama 6 bulan ke depan (1 musim tanam penuh) dengan skema recursive multi-step forecasting menggunakan Random Forest.
