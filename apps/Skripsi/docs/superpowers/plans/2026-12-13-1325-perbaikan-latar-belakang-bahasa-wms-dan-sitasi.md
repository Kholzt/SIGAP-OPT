# Perbaikan Latar Belakang (Bahasa WMS, Validitas Data, & Sitasi BibLaTeX) Implementation Plan

> **Waktu Pembuatan:** 2026-12-13 13:25 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperbaiki kualitas penulisan Latar Belakang (`chapters/bab1-pendahuluan.tex`) agar mematuhi standar bahasa vokasi WMS, mengonversi seluruh sitasi teks biasa menjadi `\citep{...}` (`biblatex + biber`), serta menyelaraskan data dan metadata `BPS_2025` (`60.207.101 ton` GKG tahun 2025, rilis 1 Desember 2026, diakses 13 Desember 2026).

**Tech Stack:** XeLaTeX + Biber (`biblatex`), Pandoc (`build-docx.py`).

---

### Task 1: Gunakan `my referensi.bib` sebagai `referensi.bib` & Perbarui `BadanPusatStatistik2025`

**Files:**
- Source: `apps/Skripsi/my referensi.bib` (37 entri Mendeley)
- Modify: `apps/Skripsi/referensi.bib`, `apps/Skripsi/referensi/ringkasan_jurnal/05_BPS_2025_Produksi_Padi_Nasional.md`

**Sebelum (Before — `referensi.bib`):**
- Memuat 27 entri lama dengan kunci bergaris bawah (`BPS_2025`, `Yasin_2025`, dll.), sedangkan `my referensi.bib` memuat 37 entri Mendeley terbaru (`BadanPusatStatistik2025`, `Yasin2025`, `BBPOPT2025`, dll.).
- Di `my referensi.bib`, entri `BadanPusatStatistik2025` masih ber-URL terpotong (`...produksi-tanaman-`) dan tahun `2025`.

**Sesudah (After — `referensi.bib`):**
- Isi `my referensi.bib` disalin menggantikan `referensi.bib` (lalu `my referensi.bib` dihapus agar tidak ganda dan bebas spasi di `biber`/Pandoc).
- Entri `BadanPusatStatistik2025` di `referensi.bib` diperbarui menjadi:
```bibtex
@misc{BadanPusatStatistik2025,
  author    = {{Badan Pusat Statistik Indonesia}},
  title     = {{Produksi Tanaman Pangan Nasional, 2025}},
  date      = {2026-12-01},
  urldate   = {2026-12-13},
  publisher = {Badan Pusat Statistik Indonesia},
  url       = {https://www.bps.go.id/id/statistics-table/2/MjM0NSMy/produksi-tanaman-pangan-nasional.html}
}
```
Dan di `05_BPS_2025_Produksi_Padi_Nasional.md`: angka `53.980.101 ton` (2024) diperbarui menjadi `60.207.101 ton` (2025) sesuai rilis 1 Desember 2026 (diakses 13 Desember 2026).

**Alasan (Reason):**
Menggunakan database referensi Mendeley milik pengguna (`my referensi.bib`) secara penuh tanpa konflik nama file berspasi di `biber`/Pandoc, sekaligus melengkapi URL dan tanggal akses BPS terbaru.

- [ ] **Step 1:** Salin `my referensi.bib` ke `referensi.bib`, perbarui `BadanPusatStatistik2025`, hapus `my referensi.bib`, dan perbarui `05_BPS_2025_Produksi_Padi_Nasional.md`.

---

### Task 2: Perbaikan Isi, Bahasa WMS, Validitas Klaim, & Sitasi pada `chapters/bab1-pendahuluan.tex`

**Files:**
- Modify: `apps/Skripsi/chapters/bab1-pendahuluan.tex:3-112`

**Sebelum (Before — Paragraf 1–8 & pembuka Rumusan Masalah):**
- Seluruh sitasi berupa teks biasa `(Badan Pusat Statistik, 2025)`, `(BBPOPT, 2025)`, `(Hasjim dkk., 2025)`, `(Arimawarni dkk., 2023)`, `(Negara dkk., 2022; Wulandari dkk., 2022; Yasin dkk., 2025)`, `(Yasin dkk., 2025)`, `(De Fretes \& Mangaluk, 2025) .`, `(Badan Pusat Statistik Provinsi Jawa Timur, 2025)`.
- Paragraf 2 menyamakan 6 OPT (termasuk Tungro) ke `(BBPOPT, 2025)` dan menulis `Coklat`.
- Paragraf 4 mengulang ide akurasi *machine learning* dalam 3 kalimat beruntun, serta tidak konsisten mencetak miring `machine learning` dan keliru mencetak miring `\emph{koefisien determinasi}`.
- Paragraf 5 menulis `non-linear` dan memiliki spasi sebelum titik `(De Fretes \& Mangaluk, 2025) .`.
- Paragraf 7 memakai kata `"lokus penelitian"` dan belum menyebut cakupan `2016--2025` pada `23 kecamatan`.
- Paragraf 8 & pembuka Rumusan Masalah sama-sama diawali `"Berdasarkan latar belakang tersebut,..."` (dan `"Berdasarkan..., maka..."`).

**Sesudah (After):**
```latex
\section{Latar Belakang}\label{latar-belakang}

Pertanian merupakan sektor strategis yang mendukung ketahanan pangan dan
perekonomian nasional, terutama di Indonesia sebagai negara agraris. Di
antara berbagai komoditas pangan, padi memegang peranan utama karena
menjadi makanan pokok sebagian besar penduduk Indonesia. Berdasarkan
data Badan Pusat Statistik (BPS), produksi padi nasional pada tahun 2025
mencapai 60.207.101 ton gabah kering giling \citep{BadanPusatStatistik2025}. Tingginya
kebutuhan terhadap komoditas ini menuntut keberlanjutan produksi agar
stabilitas pangan nasional tetap terjaga.

Keberlanjutan produksi padi kerap terganggu oleh serangan Organisme
Pengganggu Tanaman (OPT) yang menurunkan kuantitas maupun kualitas hasil
panen. Pada tingkat nasional, Balai Besar Peramalan Organisme
Pengganggu Tumbuhan (BBPOPT) menetapkan lima OPT utama tanaman padi,
yaitu Blas, Hawar Daun Bakteri (HDB), Penggerek Batang Padi (PBP), Tikus
Sawah, dan Wereng Batang Cokelat (WBC), sedangkan di Kabupaten
Bondowoso penyakit Tungro turut menjadi salah satu target prioritas
pengamatan lapangan \citep{BBPOPT2025}. Intensitas serangan OPT
dipengaruhi oleh kondisi lingkungan, seperti suhu, kelembapan, dan curah
hujan \citep{Hasjim2025}. Perbedaan karakteristik wilayah juga
menyebabkan pola serangan bervariasi antar daerah dan periode waktu,
sehingga diperlukan pendekatan prediksi yang mempertimbangkan faktor
temporal sekaligus spasial \citep{Arimawarni2023}.

Meskipun sistem peramalan OPT nasional telah dikembangkan oleh BBPOPT,
informasi yang dihasilkan masih bersifat agregat pada tingkat regional
dan belum menyajikan proyeksi spasial hingga tingkat kecamatan secara
terpadu. Di tingkat lapangan, pemantauan masih banyak dilakukan melalui
pengamatan langsung oleh petugas maupun petani, yang memerlukan waktu,
tenaga, dan biaya cukup besar pada wilayah lahan yang luas. Pola
tersebut cenderung bersifat reaktif karena pengendalian umumnya baru
dilakukan setelah gejala serangan terlihat, sehingga lonjakan serangan
sulit dideteksi secara dini dan risiko kerusakan tanaman meningkat.

Perkembangan teknologi informasi membuka peluang bagi pengembangan
sistem prediksi yang lebih andal untuk mendukung pengendalian OPT. Salah
satu pendekatan yang relevan adalah sistem \emph{forecasting} berbasis
data historis untuk memproyeksikan kondisi serangan di masa mendatang
agar pencegahan dapat dilakukan lebih cepat dan tepat sasaran
\citep{Arimawarni2023}. Berbagai penelitian terdahulu telah menerapkan
metode \emph{machine learning} dan \emph{deep learning} pada sektor
pertanian, seperti \emph{Random Forest}, XGBoost, RNN, dan LSTM, untuk
memprediksi produksi maupun sebaran hama tanaman
\citep{Negara2022, Wulandari2022, Yasin2025}. Temuan tersebut
menunjukkan bahwa algoritma kecerdasan buatan mampu mempelajari pola
hubungan antar variabel pertanian dengan tingkat akurasi yang baik
sebagai dasar pengambilan keputusan.

Salah satu algoritma \emph{machine learning} yang banyak digunakan dalam
bidang prediksi adalah \emph{Random Forest}. Algoritma ini menunjukkan
performa yang baik pada data pertanian \emph{multivariat}, dengan nilai
koefisien determinasi (R\textsuperscript{2}) mencapai 0,997 pada
prediksi produksi padi \citep{Yasin2025}. Selain itu, \emph{Random
Forest} mampu memodelkan hubungan nonlinier yang kompleks antar
variabel, sehingga sesuai untuk permasalahan pertanian yang dipengaruhi
berbagai faktor lingkungan dan wilayah \citep{DeFretes2025}.

Penelitian mengenai prediksi di sektor pertanian memang telah banyak
dilakukan, tetapi sebagian besar masih berfokus pada prediksi produksi
secara umum pada skala wilayah yang luas. Belum tersedia sistem terpadu
pada tingkat kecamatan yang menggabungkan prediksi luas serangan OPT,
penentuan status endemis berbasis indikator baku Laboratorium
Pengamatan Hama dan Penyakit (LPHP), dan visualisasi spasial berbasis
\emph{Geographic Information System} (GIS). Pemanfaatan GIS memungkinkan
hasil prediksi dan status endemis ditampilkan dalam bentuk peta sebaran,
sehingga pihak terkait dapat mengidentifikasi wilayah berisiko tinggi
dan menentukan prioritas pengendalian secara terarah.

Penelitian ini dilaksanakan di Kabupaten Bondowoso dengan memanfaatkan
data historis serangan OPT tanaman padi selama sepuluh tahun
(2016--2025) pada 23 kecamatan yang diperoleh dari Dinas Pertanian
setempat. Kabupaten Bondowoso dipilih sebagai lokasi penelitian karena
tercatat memiliki luas panen padi sebesar 56.112,32 hektar pada tahun
2025 \citep{BadanPusatStatistikProvinsiJawaTimur2025}, yang menunjukkan posisinya sebagai salah
satu sentra produksi padi utama di Provinsi Jawa Timur. Ketersediaan
data historis hingga tingkat kecamatan memungkinkan proses prediksi dan
pemetaan wilayah terdampak dilakukan secara rinci sesuai kondisi
lapangan.

Berdasarkan uraian permasalahan dan potensi data tersebut, penelitian
ini mengembangkan sistem prediksi dan pemetaan luas serangan serta
status endemis OPT tanaman padi menggunakan metode \emph{Random Forest}
yang terintegrasi dengan GIS pada tingkat kecamatan di Kabupaten
Bondowoso, guna mendukung pengendalian OPT yang lebih proaktif, tepat
sasaran, dan berbasis data spasial.

\section{Rumusan Masalah}\label{rumusan-masalah}

Rumusan masalah dalam penelitian ini adalah:
```

**Alasan (Reason):**
Mengaktifkan seluruh sitasi otomatis `biblatex + biber` (`\citep`), menyelaraskan klaim BBPOPT (5 OPT) vs Bondowoso (6 OPT dengan Tungro), melengkapi cakupan dataset 2016–2025 (23 kecamatan), serta menerapkan bahasa vokasi WMS yang lugas, konsisten, dan bebas typo.

- [ ] **Step 1:** Terapkan pembaruan pada `apps/Skripsi/chapters/bab1-pendahuluan.tex`.

---

### Task 3: Verifikasi Build & Walkthrough

- [ ] **Step 1:** Jalankan `build-and-clean.ps1` + `build-docx.py` dan verifikasi PDF + DOCX terbit tanpa error sitasi `BPS_2025`, `Yasin_2025`, dll.
- [ ] **Step 2:** Buat walkthrough (`2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi-walkthrough.md`) dan perbarui `CONTEXT.md`.
