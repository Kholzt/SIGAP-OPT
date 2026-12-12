# Eliminasi Longtable, Warning Infinite Glue Shrinkage, dan Penataan Layout Bab 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menghilangkan peringatan TeX `ignored error: Infinite glue shrinkage found in box being split` pada penutup tabel riset terdahulu (`\end{longtable}`) di Bab 2, serta menata aliran layout Gambar 2.1 (*Flowchart*) dan Tabel 2.6 (*State of the Art*) agar terhindar dari ruang kosong (*blank space*) dan tidak melompat ke subbab lain.

**Architecture:** Mengganti lingkungan `longtable` multi-halaman pada Tabel 2.6 dengan lingkungan float tunggal standar naskah skripsi `\begin{table}[H]` dan `tabularx` menggunakan font `\footnotesize` serta spasi sel tunggal (`\setstretch{1.0}`). Menghapus pemutus paksa halaman `\newpage` dan menyesuaikan skala proporsional Gambar 2.1 (`width=0.48\linewidth`) sehingga mengalir padat bersama Subbab 2.10 dan 2.11 pada Halaman 15, sementara Subbab 2.12 dan Tabel 2.6 menempati Halaman 16 secara utuh.

**Tech Stack:** XeLaTeX, LaTeX tabularx, float [H], setspace, Pandoc, Python build runner (`scripts/build_docs.py`).

**Spec:** Mengatasi laporan error: `ignored error: Infinite glue shrinkage found in box being split` pada line 366/367 `b2-bab2.tex`, serta memperbaiki tata letak gambar flowchart dan tabel riset agar tidak menyisakan ruang kosong yang dipermasalahkan penguji.

## Global Constraints

- Standar Pedoman KTI Politeknik Negeri Jember (Polije): Times New Roman 12pt, margin 4-4-3-3 cm, spasi 1.5 baris, tabel spasi tunggal, penomoran berjenjang tanpa bullet/dash.
- Zero Blank Space: Aliran halaman mengalir padat alami tanpa sisa ruang kosong putih yang mencolok di bagian bawah halaman.
- Integritas Kompilasi: PDF XeLaTeX dan Word DOCX terbit 100% SUKSES tanpa error dan bebas sisa file sampah auxiliary.

---

### Task 1: Eliminasi Lingkungan Longtable dan Peringatan Infinite Glue Shrinkage

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex`

**Interfaces:**
- Consumes: Paket `tabularx` dan `ragged2e`.
- Produces: Tabel 2.6 berbasis `tabularx` yang bebas dari pemotongan vertikal `\vsplit` bermasalah.

- [ ] **Step 1: Analisis akar penyebab peringatan TeX di line 367**
Mengidentifikasi bahwa primitif `\vsplit` pada `longtable` memicu deteksi elastisitas lem tak terhingga saat berinteraksi dengan `\emergencystretch=\maxdimen` dan spasi 1.5.

- [ ] **Step 2: Konversi tabel ke `table` + `tabularx`**
Mengganti `\begin{longtable}` dan baris kendali kepala/kaki tabel (`\endfirsthead`, `\endhead`, `\endfoot`, `\endlastfoot`, `\end{longtable}`) menjadi:
```latex
\begin{table}[H]
\footnotesize
\setstretch{1.0}
\centering
\caption{Pemetaan Sintesis Riset Terdahulu (\emph{State of the Art})}
\label{tab:state_of_the_art}
\begin{tabularx}{\textwidth}{@{} c >{\RaggedRight\arraybackslash}p{2.1cm} >{\RaggedRight\arraybackslash}p{2.5cm} >{\RaggedRight\arraybackslash}p{2.0cm} >{\RaggedRight\arraybackslash}X >{\RaggedRight\arraybackslash}X @{}}
...
\end{tabularx}
\end{table}
```

- [ ] **Step 3: Uji kompilasi mandiri untuk memvalidasi hilangnya warning**
Menjalankan `xelatex -interaction=nonstopmode laporan.tex` dan memfilter kata `Infinite glue`. Memastikan warning 100% hilang.

---

### Task 2: Penataan Aliran Alami Tanpa Ruang Kosong (Zero Blank Space)

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex`

**Interfaces:**
- Consumes: Dimensi halaman A4 (`\textheight`) dan paket `graphicx`.
- Produces: Penataan halaman padat alami tanpa ruang kosong di Halaman 15, 16, dan 17.

- [ ] **Step 1: Hapus pemisah paksa halaman `\newpage`**
Menghapus `\newpage` sebelum `\section{Flowchart}` dan `\newpage` sebelum `\section{State of the Art}`.

- [ ] **Step 2: Skalakan gambar Gambar 2.1 secara proporsional**
Mengubah ukuran gambar flowchart dari `0.65\linewidth` (~9,5 cm tinggi) menjadi `0.48\linewidth` (~6,7 cm tinggi) agar Gambar 2.1 muat tuntas di bagian bawah Halaman 15 tepat di bawah Subbab 2.11.

- [ ] **Step 3: Kompaksi spasi sel Tabel 2.6**
Menerapkan `\footnotesize` dan `\setstretch{1.0}` pada Tabel 2.6 sehingga Subbab 2.12 (*State of the Art*) dan Tabel 2.6 termuat berdampingan di Halaman 16 tanpa melompat ke halaman lain.

---

### Task 3: Verifikasi Kompilasi Penuh dan Pembersihan Auxiliary

**Files:**
- Output: `naskah_latex/laporan.pdf` & `arsip_word/[1] Revisi Aktif.docx`

- [ ] **Step 1: Jalankan pembangunan dokumen lengkap via `build_docs.py`**
Memastikan XeLaTeX dan Pandoc menyelesaikan kompilasi dengan kode keluar 0 dan membersihkan 13 berkas auxiliary.

- [ ] **Step 2: Audit ekstraksi halaman PDF dengan script Python**
Mengekstraksi teks pada Halaman 15, 16, 17, dan 18 untuk memvalidasi kepadatan isi dan ketiadaan ruang kosong.
