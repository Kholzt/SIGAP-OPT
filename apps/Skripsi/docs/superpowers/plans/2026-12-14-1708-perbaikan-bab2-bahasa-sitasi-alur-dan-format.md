# Perbaikan Bab 2 (Bahasa WMS, Sitasi BibLaTeX, Kejelasan Alur, & Format Tabel/Rumus) Implementation Plan

> **Waktu Pembuatan:** 2026-12-14 17:08 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyempurnakan `chapters/bab2-tinjauan-pustaka.tex` sesuai standar `/polije-latex-template` dan `/humanizer-id-sintaksis`: mengaktifkan seluruh sitasi `\citep{...}`/`\citet{...}` ke `referensi.bib`, menggabungkan Subbab 2.7 & 2.8 yang tumpang tindih serta menegaskan alur 2 output paralel, mengonversi 6 `longtable` ke `tabularx`/`xltabular`, mengubah persamaan `\ldots` menjadi `\begin{equation}`, dan memperbaiki sintaksis/diksi bahasa Indonesia vokasi.

**Tech Stack:** XeLaTeX + Biber (`biblatex`), `tabularx`, `xltabular`, Pandoc (`build-docx.py`).

---

### Task 1: Penyatuan Subbab 2.7 & 2.8 serta Penegasan Alur 2 Output Paralel

**Files:**
- Modify: `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex:621-670, 880-917`

**Sebelum (Before — Subbab 2.7 & 2.8 terpisah):**
```latex
\section{\emph{Equal range Classification} (Kisaran Sama)}
...
\section{Equal Interval Classification}
...
```
Dan di akhir Bab 2 (Subbab *State of the Art*) belum ada penegasan posisi alur 2 output paralel independen (Status Endemis LPHP vs Prediksi Luas Serangan *Random Forest*).

**Sesudah (After):**
- Subbab 2.7 & 2.8 digabung menjadi satu `\section{\emph{Equal Interval Classification} (Kisaran Sama)}` dengan dua peran yang dijelaskan berurutan:
  1. Penentuan kelas skor indikator LPHP (menggunakan rentang teoritis sesuai Petunjuk Teknis LPHP \citep{DirektoratPerlindunganTanamanPangan2017}); dan
  2. Pengelompokan nilai prediksi luas serangan ke dalam empat kelas risiko peta GIS \citep{Esri2024, Schlosser2024}.
- Di akhir Bab 2 (penutup *State of the Art*), ditambahkan 1 paragraf penegas posisi alur penelitian:
  > *"Berdasarkan kajian pustaka tersebut, penelitian ini memosisikan penentuan status endemis LPHP dan prediksi luas serangan \emph{Random Forest} sebagai dua alur pemodelan paralel yang saling melengkapi dari satu pangkalan data historis yang sama. Status endemis memetakan kerentanan jangka panjang berbasis rekam jejak kejadian dan puso sesuai pedoman resmi Kementerian Pertanian \citep{DirektoratPerlindunganTanamanPangan2017}, sedangkan \emph{Random Forest} memproyeksikan potensi luas serangan enam bulan ke depan berbasis pola historis dan faktor cuaca. Pemisahan kedua alur komputasi ini menjaga kemurnian status resmi wilayah dari perambatan galat regresi sekaligus mengatasi sifat data puso yang hampir seluruhnya bernilai nol, lalu keduanya disandingkan pada peta GIS sebagai dasar prioritas pengendalian."*

**Alasan (Reason):**
Menghilangkan kesan duplikasi antara Subbab 2.7 dan 2.8 serta menjawab langsung pertanyaan mendasar mengenai keterhubungan alur 2 output dalam satu sistem.

- [ ] **Step 1:** Gabungkan Subbab 2.7 & 2.8 dan tambahkan paragraf penegas alur di akhir Bab 2.

---

### Task 2: Aktivasi Seluruh Sitasi (`\citep`/`\citet`) ke `referensi.bib`

**Files:**
- Modify: `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`

**Sebelum (Before):**
- 19+ sitasi masih berupa teks biasa, seperti `(Badan Pusat Statistik, 2025)`, `(Hasjim dkk., 2025)`, `(Salbaqish dkk., 2025)`, `(BBPOPT, 2025)`, `(Arimawarni dkk., 2023)`, `(Breiman, 2001)`, `(Manurung dkk., 2025)`, `(Yasin dkk., 2025)`, `(Direktorat Perlindungan Tanaman Pangan, 2017)`, `(Esri, 2024)`, `(Wahyuni, 2025)`, `(Schlosser, 2024)`, `(Prihandoko dkk., 2024)`, serta sitasi di Tabel 2.6 (*State of the Art*).

**Sesudah (After):**
- Seluruh sitasi dikonversi ke `\citep{...}` / `\citet{...}` menggunakan kunci valid dari `referensi.bib` (`BadanPusatStatistik2025`, `Hasjim2025`, `Salbaqish2025`, `BBPOPT2025`, `Arimawarni2023`, `Breiman2001`, `Manurung2025`, `Yasin2025`, `DirektoratPerlindunganTanamanPangan2017`, `Esri2024`, `Wahyuni2025`, `Schlosser2024`, `Prihandoko2024`, `Anugraha2026`, `Wulandari2022`, `Negara2022`).

**Alasan (Reason):**
Memastikan seluruh sitasi Bab 2 terhubung otomatis ke Daftar Pustaka melalui `biber` dan Pandoc.

- [ ] **Step 1:** Konversi seluruh sitasi teks biasa di Bab 2 ke `\citep`/`\citet`.

---

### Task 3: Konversi 6 `longtable` ke `tabularx` / `xltabular` & Persamaan `\ldots` ke `\begin{equation}`

**Files:**
- Modify: `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`

**Sebelum (Before):**
- Tabel 2.1–2.5 dan Tabel 2.6 menggunakan `\begin{longtable}` sisa Pandoc (memicu warning `Infinite glue shrinkage`).
- Persamaan `2.1` s.d. `2.14` (dan rumus di Subbab 2.7–2.10) masih memakai `\ldots` manual serta `\hyperref[_Ref...]{...}` yang undefined.

**Sesudah (After):**
- Tabel 2.1–2.5 dikonversi ke `\begin{table}[H]` + `\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}` dengan `\setstretch{1.0}` dan caption rata kiri di atas tabel.
- Tabel 2.6 (*State of the Art*) dikonversi ke `\begin{xltabular}{\textwidth}{...}` multi-halaman dengan header berulang (`Lanjutan Tabel ...`).
- Persamaan dengan `\ldots` dan nomor baris terpisah dikonversi ke `\begin{equation} ... \label{eq:...} \end{equation}` serta rujukan `\hyperref[_Ref...]` diganti ke `Persamaan~\eqref{eq:...}`.

**Alasan (Reason):**
Menghilangkan warning `Infinite glue shrinkage` & `Hyper reference undefined`, serta mematuhi standar format `polije-latex-template`.

- [ ] **Step 1:** Konversi seluruh 6 tabel ke `tabularx`/`xltabular` dan persamaan `\ldots` ke `\begin{equation}`.

---

### Task 4: Perbaikan Bahasa & Sintaksis (`humanizer-id-sintaksis` & Gaya Vokasi WMS)

**Files:**
- Modify: `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`

**Sebelum (Before):**
- Terdapat 9 spasi sebelum tanda baca (`\s+[.,;:]`), 3 kata `non-linear`, 1 `Coklat`, 1 `dimana`, serta ungkapan tidak baku (`terdiri dari`, `berdasarkan pada`, keterangan rumus tanpa titik koma/konjungsi).

**Sesudah (After):**
- Spasi sebelum tanda baca dihapus, `non-linear` $\to$ `nonlinier`, `Coklat` $\to$ `Cokelat`, `dimana` $\to$ `di mana`/`tempat`, `terdiri dari` $\to$ `terdiri atas`, `berdasarkan pada` $\to$ `berdasarkan`, serta keterangan variabel rumus dirapikan dengan titik koma (`;`) dan `dan`.

**Alasan (Reason):**
Mematuhi kaidah kalimat efektif Indonesia (`humanizer-id-sintaksis`) dan gaya penulisan vokasi WMS.

- [ ] **Step 1:** Terapkan pembersihan sintaksis dan diksi pada seluruh Bab 2.

---

### Task 5: Verifikasi Build & Walkthrough

- [ ] **Step 1:** Jalankan `build-and-clean.ps1` + `build-docx.py` dan pastikan `0` warning `Infinite glue shrinkage` di Bab 2 serta `0` undefined citation.
- [ ] **Step 2:** Buat walkthrough (`2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format-walkthrough.md`) dan perbarui `CONTEXT.md`.
