# Perbaikan Struktur Hierarki (1.5.0.1), Penomoran List, & Pembersihan Caption Pandoc Implementation Plan

> **Waktu Pembuatan:** 2026-12-13 12:48 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperbaiki anomali hierarki `1.5.0.1` pada Batasan Masalah di Bab 1, mengembalikan subsubbab yang berubah menjadi item list di Subbab 3.3.6, membersihkan artefak `\protect\phantomsection\label{_Toc...}{}` dan nomor ganda `Gambar X. Y` / `Tabel X. Y` pada caption, menyeragamkan `enumerate` Polije serta `\begin{figure}[H]`.

**Tech Stack:** XeLaTeX, Pandoc (`build-docx.py`), Python.

---

### Task 1: Perbaiki Anomali `1.5.0.1` pada Batasan Masalah (`chapters/bab1-pendahuluan.tex`)

**Sebelum (Before — baris 153–156):**
```latex
\subsubsection{Data yang digunakan adalah data historis serangan OPT tanaman padi Kabupaten Bondowoso.}\label{data-yang-digunakan-adalah-data-historis-serangan-opt-tanaman-padi-kabupaten-bondowoso.}

\begin{enumerate}[label=\alph*.]
\item Jenis OPT dibatasi pada Blas, HDB, Penggerek Batang Padi (PBP), Tungro, Tikus Sawah, dan WBC.
```

**Sesudah (After):**
```latex
\begin{enumerate}[label=\alph*.]
\item Data yang digunakan adalah data historis serangan OPT tanaman padi Kabupaten Bondowoso.

\item Jenis OPT dibatasi pada Blas, HDB, Penggerek Batang Padi (PBP), Tungro, Tikus Sawah, dan WBC.
```

**Alasan (Reason):**
Menghilangkan `\subsubsection` yang tidak semestinya di bawah `\section{Batasan Masalah}` (yang menyebabkan munculnya nomor `1.5.0.1`).

- [ ] **Step 1:** Perbaiki `chapters/bab1-pendahuluan.tex` baris 153–156.

---

### Task 2: Rapikan Subbab 3.3.6 & Hapus Titik Nyasar (`chapters/bab3-metodologi.tex`)

**Sebelum (Before — baris 660–742):**
- `Transformasi Data`, `Feature Engineering`, dan `Recursive Forecasting` berada sebagai `\item` di dalam `enumerate` (dan `gambar/alur-random-forest.png` terjebak di dalam `enumerate`), serta ada baris `.` tunggal di baris 733.

**Sesudah (After):**
- `Transformasi Data`, `Feature Engineering`, dan `Recursive Forecasting` dijadikan `\subsubsection{...}` yang sejajar di bawah `\subsection{Implementasi Model \emph{Random Forest}}` (`3.3.6.1` s.d. `3.3.6.6`).
- Baris `.` tunggal di baris 733 dihapus, dan `\begin{figure}[H]` diletakkan di luar `enumerate`.

**Alasan (Reason):**
Memastikan hierarki Subbab 3.3.6 konsisten (`3.3.6.1`–`3.3.6.6`) tanpa list bersarang yang memecah struktur bab.

- [ ] **Step 1:** Rapikan Subbab 3.3.6 di `chapters/bab3-metodologi.tex`.

---

### Task 3: Bersihkan Artefak Caption Pandoc, `\def\labelenum*`, dan Terapkan `[H]` (`bab2`, `bab3`, `lampiran`)

**Sebelum (Before):**
- Terdapat 19 caption (di `bab2-tinjauan-pustaka.tex`, `bab3-metodologi.tex`, `backmatter/lampiran.tex`) yang memuat `\protect\phantomsection\label{_Toc...}{}` dan/atau awalan manual `Gambar X. Y` / `Tabel X. Y` sehingga memicu penomoran ganda.
- Terdapat 4 blok `\def\labelenumi{\arabic{enumi}.}` / `\def\labelenumii{...}` sisa Pandoc.
- Terdapat 10 `\begin{figure}` tanpa `[H]`.

**Sesudah (After):**
- Seluruh `\caption{...}` dibersihkan dari `\protect\phantomsection\label{...}{}` dan awalan manual `Gambar X. Y` / `Tabel X. Y` (otomatis dinomori oleh LaTeX).
- Seluruh `\def\labelenum...` diganti ke `[label=\arabic*)]` / `[label=\alph*.]` sesuai hierarki KTI Polije.
- Seluruh `\begin{figure}` diberi `[H]`.

**Alasan (Reason):**
Menjamin tidak ada nomor bab/gambar/tabel yang ganda atau bernilai `0`, serta aliran gambar mengikuti teks layaknya Word.

- [ ] **Step 1:** Bersihkan caption, `enumerate`, dan `[H]` di `bab2-tinjauan-pustaka.tex`, `bab3-metodologi.tex`, dan `backmatter/lampiran.tex`.

---

### Task 4: Verifikasi Build, Audit Struktur, & Walkthrough

- [ ] **Step 1:** Jalankan audit hierarki heading untuk memastikan 0 anomali (`0` di nomor subbab/subsubbab).
- [ ] **Step 2:** Jalankan `build-and-clean.ps1` + `build-docx.py` dan buat walkthrough (`2026-12-13-1248-perbaikan-struktur-format-dan-caption-walkthrough.md`) serta perbarui `CONTEXT.md`.
