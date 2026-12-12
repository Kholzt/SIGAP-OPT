# Perbaikan Tata Letak Halaman 31 dan Standardisasi Tabel Multi-Halaman (xltabular) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperbaiki redaksi judul "Pengujian Akurasi Model (Bab 3 & 4)" menjadi bahasa akademik baku, menata aliran teks Halaman 31 agar tidak terpotong canggung, dan mengimplementasikan paket `xltabular` pada tabel-tabel multi-baris naskah skripsi sehingga tabel dapat terpotong antar-halaman secara alami (*page-breakable*) dengan *zero blank space* dan pengulangan kepala tabel (*repeated header*) sesuai standar KTI Polije.

**Architecture:** 
1. Di `apps/skripsi/naskah_latex/untouch/xx-preambles.tex`, tambahkan paket `xltabular` untuk mendukung tabel fleksibel selebar `\textwidth` yang dapat berpindah halaman secara dinamis.
2. Di `apps/skripsi/naskah_latex/b3-bab3.tex`, perbaiki redaksi judul penanganan cuaca dari `Pengujian Akurasi Model (Bab 3 & 4)` menjadi `Skenario Evaluasi Model (Perfect Prognosis)` dan pasangannya `Skenario Operasional Web GIS (Baseline Klimatologis Bulanan)`, serta tata alinea agar poin `a.` dan `b.` tersaji utuh tanpa terbelah di dasar Halaman 31.
3. Di `apps/skripsi/naskah_latex/b2-bab2.tex`, refaktor Tabel 2.6 (*State of the Art*) dari lingkungan kaku `table[H]` + `tabularx` ke `xltabular` multi-halaman dengan font `\small` (menggantikan font sempit `\footnotesize`), mengeliminasi ruang kosong di Halaman 16.
4. Di `apps/skripsi/naskah_latex/b3-bab3.tex`, terapkan pola yang sama pada tabel-tabel panjang jika diperlukan agar tidak memicu pemaksaan halaman kosong.
5. Verifikasi hasil kompilasi ganda (PDF & Word DOCX), pastikan tidak ada warning *infinite glue shrinkage*, dan buat dokumen walkthrough lengkap.

**Tech Stack:** XeLaTeX (Windows `fontspec`), `xltabular`, `booktabs`, `ragged2e`, Pandoc + Citeproc (`apa.csl`), Python build runner (`scripts/build_docs.py`).

## Global Constraints
- Standar Pedoman KTI Polije: Margin 4-4-3-3 cm, Times New Roman 12pt, spasi 1.5 baris (spasi 1.0 dalam tabel).
- Caption tabel wajib di atas tabel, rata kiri (`\captionsetup[table]{justification=raggedright}`), teks tabel berukuran `\small`.
- Bebas ruang kosong menganga (*Zero Blank Space*) di seluruh bab.
- Strict In-Line Flow: Gambar dan tabel menggeser teks di bawahnya tanpa membiarkan teks subbab lain menyalip.
- Mandat Transparansi: Setiap perubahan teks/kalimat dicantumkan dalam format diff perbandingan sebelum (*before*) dan sesudah (*after*).

---

### Task 1: Perbaikan Redaksi Judul dan Penataan Aliran Teks Halaman 31 (`b3-bab3.tex`)

**Files:**
- Modify: `apps/skripsi/naskah_latex/b3-bab3.tex:345-360`

**Diff Kalimat / Paragraf yang Diubah:**

```diff
--- SEBELUM (apps/skripsi/naskah_latex/b3-bab3.tex:347-351)
-Mengenai penanganan data cuaca ($chJ$ dan $fhJ$) pada peramalan 6 bulan ke depan, penelitian ini menerapkan dua strategi perlakuan:
-\begin{enumerate}[label=\alph*.]
-    \item \textbf{Pengujian Akurasi Model (Bab 3 \& 4):} Mengadopsi prinsip evaluasi \emph{Perfect Prognosis} \citep{Hyndman_2021, Bontempi_2013}. Pada pengujian performa model dengan dataset uji \periodeUji, variabel cuaca diisi dengan data observasi iklim aktual yang tercatat di stasiun pengamatan. Pendekatan ini bertujuan mengukur akurasi murni dari model \metode\ tanpa terpengaruh oleh kesalahan prakiraan cuaca eksternal.
-    \item \textbf{Penerapan Operasional pada Aplikasi Web GIS (Sistem Produksi):} Ketika sistem web GIS digunakan di masa operasional nyata di mana data cuaca masa depan belum terjadi, sistem memanfaatkan nilai rata-rata klimatologis historis bulanan per kecamatan (\emph{monthly climatological mean baseline}) yang dihitung dari arsip data historis 10 tahun sesuai kaidah \emph{World Meteorological Organization} \citep{WMO_2018}. Pendekatan ini memungkinkan aplikasi menyajikan peramalan multi-langkah \horizonPrediksi\ secara otomatis dan mandiri.
-\end{enumerate}

+++ SESUDAH (apps/skripsi/naskah_latex/b3-bab3.tex)
+Mengenai penanganan data cuaca ($chJ$ dan $fhJ$) pada peramalan 6 bulan ke depan, penelitian ini menerapkan dua strategi perlakuan:
+\begin{enumerate}[label=\alph*.]
+    \item \textbf{Skenario Evaluasi Model (\emph{Perfect Prognosis}):} Mengadopsi prinsip evaluasi \emph{Perfect Prognosis} \citep{Hyndman_2021, Bontempi_2013}. Pada pengujian performa model dengan dataset uji \periodeUji, variabel cuaca diisi dengan data observasi iklim aktual yang tercatat di stasiun pengamatan. Pendekatan ini bertujuan mengukur akurasi murni dari model \metode\ tanpa terpengaruh oleh kesalahan prakiraan cuaca eksternal; dan
+    \item \textbf{Skenario Operasional Web GIS (Baseline Klimatologis Bulanan):} Ketika sistem web GIS digunakan pada fase operasional di mana data cuaca masa depan belum terjadi, sistem memanfaatkan nilai rata-rata klimatologis historis bulanan per kecamatan (\emph{monthly climatological mean baseline}) yang dihitung dari arsip data historis 10 tahun sesuai kaidah \emph{World Meteorological Organization} \citep{WMO_2018}. Pendekatan ini memungkinkan aplikasi menyajikan peramalan multi-langkah \horizonPrediksi\ secara otomatis dan mandiri.
+\end{enumerate}
```

- [ ] **Step 1:** Buka `apps/skripsi/naskah_latex/b3-bab3.tex` dan ganti redaksi judul kedua poin tersebut.
- [ ] **Step 2:** Cek alur pemotongan halaman di sekitar Halaman 30–32; jika poin `a.` masih patah di baris terbawah Halaman 31, tambahkan sedikit penyesuaian spasi atau pemadatan narasi pengantar sehingga poin `a.` dan `b.` tampil utuh bersama-sama di Halaman 32.

---

### Task 2: Pemasangan Paket `xltabular` pada Preamble (`untouch/xx-preambles.tex`)

**Files:**
- Modify: `apps/skripsi/naskah_latex/untouch/xx-preambles.tex`

**Diff Konfigurasi yang Diubah:**

```diff
--- SEBELUM (apps/skripsi/naskah_latex/untouch/xx-preambles.tex:125-130)
 \usepackage{tabularx}
 \usepackage{longtable}

+++ SESUDAH (apps/skripsi/naskah_latex/untouch/xx-preambles.tex)
 \usepackage{tabularx}
 \usepackage{longtable}
+\usepackage{xltabular} % Mendukung tabel full-width \textwidth yang dapat terpotong antar-halaman
```

- [ ] **Step 1:** Buka `apps/skripsi/naskah_latex/untouch/xx-preambles.tex` dan tambahkan `\usepackage{xltabular}`.
- [ ] **Step 2:** Pastikan tidak ada konflik konfigurasi dengan `caption` atau `tabularx`.

---

### Task 3: Refactoring Tabel 2.6 (State of the Art) Menggunakan `xltabular` Multi-Halaman (`b2-bab2.tex`)

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex:340-375`

**Tujuan:**
Mengizinkan Tabel 2.6 terpotong secara alami di Halaman 16 dan Halaman 17. Baris 1 dan 2 tampil di Halaman 16 tepat setelah Subbab 2.12 (*Zero Blank Space*), sementara baris 3, 4, 5 bersambung ke Halaman 17 dengan teks `Lanjutan Tabel 2.6 Pemetaan Sintesis Riset Terdahulu (State of the Art)`. Font dinaikkan kembali ke `\small` (mudah dibaca).

**Diff Teks / Kode yang Diubah:**

```diff
--- SEBELUM (apps/skripsi/naskah_latex/b2-bab2.tex:341-370)
-\begin{table}[H]
-\setstretch{1.0}
-\caption{Pemetaan Sintesis Riset Terdahulu (\emph{State of the Art})}
-\label{tab:sota}
-\footnotesize
-\begin{tabularx}{\textwidth}{@{} c >{\RaggedRight\arraybackslash}p{2.1cm} >{\RaggedRight\arraybackslash}p{2.8cm} >{\RaggedRight\arraybackslash}p{2.1cm} >{\RaggedRight\arraybackslash}X >{\RaggedRight\arraybackslash}X @{}}
-\toprule
-\textbf{No.} & \textbf{Penulis} & \textbf{Judul / Tahun} & \textbf{Metode} & \textbf{Hasil} & \textbf{Keterbatasan / Pembeda} \\
-\midrule
-1 & Anugraha dkk. (2026) ... \\ \midrule
-2 & Yasin dkk. (2025) ... \\ \midrule
-3 & Manurung dkk. (2025) ... \\ \midrule
-4 & Wulandari dkk. (2022) ... \\ \midrule
-5 & Negara dkk. (2022) ... \\
-\bottomrule
-\end{tabularx}
-\end{table}

+++ SESUDAH (apps/skripsi/naskah_latex/b2-bab2.tex)
+\setstretch{1.0}
+\small
+\begin{xltabular}{\textwidth}{@{} c >{\RaggedRight\arraybackslash}p{2.1cm} >{\RaggedRight\arraybackslash}p{2.8cm} >{\RaggedRight\arraybackslash}p{2.1cm} >{\RaggedRight\arraybackslash}X >{\RaggedRight\arraybackslash}X @{}}
+\caption{Pemetaan Sintesis Riset Terdahulu (\emph{State of the Art})}\label{tab:sota} \\
+\toprule
+\textbf{No.} & \textbf{Penulis} & \textbf{Judul / Tahun} & \textbf{Metode} & \textbf{Hasil} & \textbf{Keterbatasan / Pembeda} \\
+\midrule
+\endfirsthead
+
+\multicolumn{6}{@{}l}{\small\textit{Lanjutan Tabel \ref{tab:sota} Pemetaan Sintesis Riset Terdahulu (\emph{State of the Art)}}} \\[4pt]
+\toprule
+\textbf{No.} & \textbf{Penulis} & \textbf{Judul / Tahun} & \textbf{Metode} & \textbf{Hasil} & \textbf{Keterbatasan / Pembeda} \\
+\midrule
+\endhead
+
+\midrule
+\multicolumn{6}{r}{\footnotesize\textit{Bersambung ke halaman berikutnya}} \\
+\bottomrule
+\endfoot
+
+\bottomrule
+\endendfoot
+
+1 & Anugraha dkk. (2026) ... \\ \midrule
+2 & Yasin dkk. (2025) ... \\ \midrule
+3 & Manurung dkk. (2025) ... \\ \midrule
+4 & Wulandari dkk. (2022) ... \\ \midrule
+5 & Negara dkk. (2022) ... \\
+\end{xltabular}
+\setstretch{1.5}
+\normalsize
```

- [ ] **Step 1:** Modifikasi blok Tabel 2.6 di `apps/skripsi/naskah_latex/b2-bab2.tex` menjadi struktur `xltabular` lengkap dengan `\endfirsthead`, `\endhead`, `\endfoot`, dan `\endendfoot`.
- [ ] **Step 2:** Jalankan kompilasi awal untuk memverifikasi tata letak Halaman 16 dan 17.

---

### Task 4: Standardisasi Tabel Panjang Bab 3 Menggunakan Format Breakable (`b3-bab3.tex`)

**Files:**
- Modify: `apps/skripsi/naskah_latex/b3-bab3.tex`

**Tujuan:**
Memeriksa tabel-tabel panjang di Bab 3 (Tabel 3.2, Tabel 3.3, Tabel 3.5, Tabel 3.7). Jika ada tabel yang tingginya menyebabkan halaman sebelumnya kosong karena dipaksa `[H]`, konversikan ke `xltabular` dengan pola yang sama sehingga tabel bisa mengalir memotong halaman secara wajar.

- [ ] **Step 1:** Audit posisi dan tinggi setiap tabel di Bab 3 terhadap sisa halaman.
- [ ] **Step 2:** Untuk tabel yang berpotensi memotong batas halaman secara alami, terapkan struktur `xltabular`.

---

### Task 5: Kompilasi Ganda, Verifikasi Zero Blank Space, dan Pembuatan Walkthrough

**Files:**
- Execute: `python apps/skripsi/scripts/build_docs.py`
- Verify: `apps/skripsi/naskah_latex/laporan.pdf` & `apps/skripsi/arsip_word/[1] Revisi Aktif.docx`
- Create: `apps/skripsi/docs/superpowers/walkthroughs/2026-11-21-tata-letak-halaman-31-dan-tabel-multi-halaman-walkthrough.md`
- Modify: `apps/skripsi/.agents/rules/CONTEXT.md` & `d:/Projek/2026-07/SIGAP-TANI/.agents/rules/CONTEXT.md`

- [ ] **Step 1:** Eksekusi kompilasi penuh menggunakan script `python apps/skripsi/scripts/build_docs.py`.
- [ ] **Step 2:** Verifikasi log kompilasi untuk memastikan 0 error dan 0 warning.
- [ ] **Step 3:** Verifikasi visualisasi halaman via `pypdf` pada Halaman 16–17 (Bab 2) dan Halaman 30–32 (Bab 3) untuk memastikan teks mengalir mulus tanpa ruang kosong.
- [ ] **Step 4:** Tulis dokumen walkthrough rinci di folder `walkthroughs/` yang mencatat diff perubahan, screenshot/pemeriksaan layout, dan status verifikasi.
- [ ] **Step 5:** Perbarui log aktivitas sesi di kedua berkas `CONTEXT.md`.
