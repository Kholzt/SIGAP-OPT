# Rencana Refaktor Bab 3, Sinkronisasi Dataset, dan Integritas Sitasi

**Tanggal:** 2026-12-14 22:25 WIB  
**Target File:**
- `apps/Skripsi/chapters/bab3-metodologi.tex`
- `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`
- `apps/Skripsi/backmatter/daftar-pustaka.tex`

**Tujuan:** Menyelesaikan temuan `TD-002`, `TD-003`, `TD-004`, `TD-005`, dan `TD-006` dari hasil `/thesis-debugger`, menyinkronkan angka dataset Bab 3 dengan `data lengkap.xlsx` + `Dataset_Preprocessing_Kecamatan.xlsx` (`20.782` raw padi $\rightarrow$ `20.125` seleksi 6 OPT $\rightarrow$ `6.443` agregasi bulanan), mengonversi seluruh `longtable` Pandoc Bab 3 ke `tabularx` sesuai `/polije-latex-template`, serta menyelaraskan arsitektur `FastAPI` dan mekanisme klimatologi *recursive forecasting* dengan kode `apps/ml`.

---

## Bagian A — Perubahan pada `chapters/bab3-metodologi.tex`

### Perubahan A1 — Penyelarasan Stack API (`Flask` $\rightarrow$ `FastAPI`) & Narasi `Bahan` (`TD-002`, `TD-003`)
**Lokasi:** `bab3-metodologi.tex` L143, L148–153, L563, L574, L792, L799

- **Sebelum (Before) (L143 & L148–153):**
```latex
\item
  Flask.
\end{enumerate}

\subsection{Bahan}\label{bahan}

Bahan yang digunakan dalam penelitian ini berupa data historis serangan
Organisme Pengganggu Tanaman (OPT) pada tanaman padi yang diperoleh dari
Dinas Pertanian Kabupaten Bondowoso. Dataset yang digunakan berjumlah
sekitar 20.125 record dan terdiri atas data bulan, tahun, kecamatan
,kecamatan, jenis OPT, luas serangan, luas penanganan, dan luas puso.
```
- **Sesudah (After):**
```latex
\item
  FastAPI.
\end{enumerate}

\subsection{Bahan}\label{bahan}

Bahan yang digunakan dalam penelitian ini berupa data historis serangan
Organisme Pengganggu Tanaman (OPT) pada tanaman padi periode 2016--2025
yang diperoleh dari Dinas Pertanian Kabupaten Bondowoso. Dari total
24.682 baris pencatatan seluruh komoditas pangan, dilakukan penyaringan
khusus komoditas padi menjadi 20.782 \emph{record} data mentah
(\emph{raw}), lalu diseleksi menjadi 20.125 \emph{record} untuk enam OPT
prioritas dan diagregasi secara bulanan per kecamatan menjadi 6.443
\emph{record} data siap pakai yang terdiri atas variabel tahun, bulan,
musim tanam, kecamatan, jenis OPT, luas tanam, luas serangan, dan luas
puso.
```
- **Alasan (Reason):** Menyelaraskan penyebutan `FastAPI` dengan `apps/ml/main.py`, meluruskan alur penyaringan angka dari `data lengkap.xlsx` (`24.682` $\rightarrow$ `20.782` $\rightarrow$ `20.125` $\rightarrow$ `6.443`), memperbaiki typo `,kecamatan,`, serta menghapus `luas penanganan` yang memang tidak digunakan (Tabel `tab:var_tidak_digunakan`). (Seluruh penyebutan `Flask` di L563, L574, L792, dan L799 juga diubah menjadi `FastAPI`.)

---

### Perubahan A2 — Konversi `longtable` ke `tabularx`, Sinkronisasi `Detail Dataset`, dan Perbaikan `\hyperref[_Ref...]` (`TD-002`, `TD-006`)
**Lokasi:** `bab3-metodologi.tex` L12–96, L169, L223, L231–277, L279–379, L431–568, L579, L594–595

- **Sebelum (Before) (L234–277):**
```latex
Kedua sumber data tersebut selanjutnya digabungkan berdasarkan
kesesuaian tahun, bulan, dan kecamatan untuk membentuk dataset akhir
yang digunakan dalam penelitian. Detail dataset yang digunakan
ditunjukkan pada Tabel 3.2.

\begin{longtable}[]{@{} ... @{}}
\caption{Detail
Dataset Serangan OPT}\tabularnewline
...
Data Raw & 24.682 & 22 & 38 & 18 \\
Data Digunakan & 20.125 & 22 & 6 & 7 \\
\end{longtable}
```
dan (L465–468):
```latex
Sementara itu, beberapa variabel tidak digunakan dalam penelitian ini
beserta alasannya, sebagaimana disajikan pada
\hyperref[_Ref234782219]{Gambar 3. 2}.
```
- **Sesudah (After):**
  1. Seluruh 7 `longtable` di Bab 3 (`Jadwal Kegiatan`, `Detail Dataset`, `Contoh Dataset Serangan OPT`, `Contoh Dataset Curah Hujan`, `Variabel digunakan`, `Variabel tidak digunakan`, dan `Kebutuhan Fungsional Sistem`) dikonversi ke `\begin{table}[H] ... \begin{tabularx}{\textwidth}{...} ... \end{tabularx}\end{table}` dengan `\setstretch{1.0}`, `\small`, dan `\label{tab:...}` sesuai `/polije-latex-template`.
  2. Isi `Tabel Detail Dataset Serangan OPT` (`\label{tab:detail_dataset}`) diperbarui sesuai `Dataset_Preprocessing_Kecamatan.xlsx` & `data lengkap.xlsx`:
     - `Data Raw (Padi 2016--2025)` & `20.782` & `22` & `21` & `20`
     - `Seleksi 6 OPT Prioritas` & `20.125` & `22` & `6` & `8`
     - `Data Akhir (Agregasi Bulanan)` & `6.443` & `22` & `6` & `8`
  3. Seluruh rujukan `\hyperref[_Ref...]` dan penomoran manual (`Tabel 3.2`, `Gambar 3. 2` pada L467) diganti menjadi `\ref{fig:...}` dan `\ref{tab:...}` (termasuk `Gambar 3. 2` pada L467 diperbaiki menjadi `Tabel~\ref{tab:var_tidak_digunakan}`), dan seluruh gambar di Bab 3 diberi `\label{fig:...}` yang sesuai.
- **Alasan (Reason):** Menghilangkan seluruh warning `Infinite glue shrinkage` dan `Hyper reference '_Ref...' undefined` di `main.log`, memperbaiki salah sebut `Gambar 3. 2` untuk tabel, serta memastikan angka dataset 100% konsisten dengan berkas Excel proyek.

---

### Perubahan A3 — Sitasi BibLaTeX di Bab 3 (`TD-004`)
**Lokasi:** `bab3-metodologi.tex` L403–404 dan L750–753

- **Sebelum (Before):**
```latex
direkomendasikan untuk dilakukan peramalan berdasarkan Buku Prakiraan
OPT Pangan Musim Tanam 2025--2026 yang diterbitkan oleh Balai Besar
Peramalan Organisme Pengganggu Tumbuhan (BBPOPT) pada tahun 2025
(BBPOPT, 2025).
```
dan
```latex
Pengamatan Hama dan Penyakit (LPHP) (Direktorat Perlindungan Tanaman
Pangan, 2017). Data yang digunakan berupa Luas Terkena (T) dan Luas Puso
(P) yang direkapitulasi secara kumulatif per musim tanam untuk setiap
kecamatan dan setiap jenis OPT..
```
- **Sesudah (After):**
```latex
direkomendasikan untuk dilakukan peramalan berdasarkan Buku Prakiraan
OPT Pangan Musim Tanam 2025--2026 yang diterbitkan oleh Balai Besar
Peramalan Organisme Pengganggu Tumbuhan (BBPOPT) pada tahun 2025
\citep{BBPOPT2025}.
```
dan
```latex
Pengamatan Hama dan Penyakit (LPHP) \citep{DirektoratPerlindunganTanamanPangan2017}. Data yang digunakan berupa Luas Terkena (T) dan Luas Puso
(P) yang direkapitulasi secara kumulatif per musim tanam untuk setiap
kecamatan dan setiap jenis OPT.
```
- **Alasan (Reason):** Menghubungkan sitasi teks biasa ke `referensi.bib` melalui BibLaTeX dan menghapus titik ganda `..`.

---

### Perubahan A4 — Penjelasan Mekanisme Cuaca Klimatologi & Validasi Silang pada `Recursive Forecasting` (`TD-005`)
**Lokasi:** `bab3-metodologi.tex` L672–714

- **Sebelum (Before):**
```latex
Setelah tahapan pengolahan data untuk kebutuhan pemodelan selesai
dilakukan, dataset dibagi menjadi data latih dan data uji menggunakan
metode Time Series Split dengan proporsi 80:20 berdasarkan urutan waktu.
Sebanyak 80\% data historis digunakan sebagai data pelatihan, sedangkan
20\% data terbaru digunakan sebagai data pengujian untuk mengevaluasi
kemampuan model dalam memprediksi luas serangan OPT pada periode
berikutnya.

\subsubsection{Pemodelan dan Optimasi Random Forest}\label{pemodelan-dan-optimasi-random-forest}

Model dibangun menggunakan variabel input berupa bulan, tahun,
kecamatan, jenis OPT, luas serangan periode sebelumnya, curah hujan
periode sebelumnya, dan frekuensi hujan periode sebelumnya. Optimasi
parameter dilakukan melalui metode grid search pada parameter utama,
yaitu n\_estimators, max\_depth, dan min\_samples\_split, guna
memperoleh konfigurasi model dengan performa optimal.
```
dan pada akhir `Recursive Forecasting` (L711–714):
```latex
Pendekatan ini dipilih karena memungkinkan model Random Forest yang
dirancang untuk prediksi satu langkah tetap dapat digunakan untuk
prediksi multi-langkah tanpa perlu membangun model terpisah bagi setiap
bulan.
```
- **Sesudah (After):**
  - Menjelaskan bahwa pembagian data latih dan uji dilakukan secara kronologis (berdasarkan urutan tahun/waktu) agar tidak terjadi *data leakage*, sedangkan `TimeSeriesSplit` digunakan pada tahap *cross-validation* di dalam `GridSearchCV` pada data latih.
  - Menjelaskan secara eksplisit pada Subbab `Recursive Forecasting` bahwa nilai fitur *lag* luas serangan diperbarui secara rekursif dari prediksi langkah sebelumnya, sedangkan fitur *lag* curah hujan dan frekuensi hujan untuk bulan prediksi ke-2 hingga ke-6 menggunakan nilai **rata-rata klimatologi historis bulanan per kecamatan** (`ClimatologyEngine`), sehingga tidak mengasumsikan data cuaca masa depan telah diketahui.
- **Alasan (Reason):** Menutup celah metodologis `TD-005` agar selaras dengan implementasi aktual di `apps/ml/src/trainer.py` dan `apps/ml/src/forecaster.py`.

---

## Bagian B — Perubahan pada `chapters/bab2-tinjauan-pustaka.tex` & `backmatter/daftar-pustaka.tex` (`TD-004`)

### Perubahan B1 — Konversi 4 Sitasi Teks Biasa di Bab 2 ke `\citep`/`\citet`
**Lokasi:** `bab2-tinjauan-pustaka.tex` L35, L81, L91, L140

- **Sebelum (Before):**
  - L35: `(Adisti & Razak, 2024).`
  - L81: `(Tyralis & Papacharalampous, 2017).`
  - L91: `Tyralis \& Papacharalampous (2017) membuktikan`
  - L140: `Hal ini diperkuat oleh Manurung dkk. (2025) yang`
- **Sesudah (After):**
  - L35: `\citep{Adisti2024}.`
  - L81: `\citep{Tyralis2017}.`
  - L91: `\citet{Tyralis2017} membuktikan`
  - L140: `Hal ini diperkuat oleh \citet{Manurung2025} yang`
- **Alasan (Reason):** Mengubah seluruh sitasi teks biasa menjadi sitasi BibLaTeX aktif.

### Perubahan B2 — Menghapus `\nocite{*}` di `backmatter/daftar-pustaka.tex`
**Lokasi:** `backmatter/daftar-pustaka.tex` L14

- **Sebelum (Before):**
```latex
\begin{spacing}{1.0}
\nocite{*}
\printbibliography[heading=none]
\end{spacing}
```
- **Sesudah (After):**
```latex
\begin{spacing}{1.0}
\printbibliography[heading=none]
\end{spacing}
```
- **Alasan (Reason):** Memastikan Daftar Pustaka hanya mencetak referensi yang benar-benar disitir di dalam naskah (mengatasi 17+ entri *uncited*).

---

## Verifikasi Setelah Persetujuan
1. Jalankan `powershell -ExecutionPolicy Bypass -File scripts/build-and-clean.ps1` di `apps/Skripsi`.
2. Verifikasi `main.pdf` dan log kompilasi: pastikan `exit code 0`, nol *warning* `Hyper reference '_Ref...' undefined`, nol `Infinite glue shrinkage`, serta jumlah referensi di Daftar Pustaka cocok 100% dengan kunci yang disitir di `chapters/`.
3. Buat walkthrough di `apps/Skripsi/docs/superpowers/walkthroughs/` dan perbarui `apps/Skripsi/.agents/rules/CONTEXT.md`.
