# Walkthrough: Perbaikan Bab 2 (Bahasa WMS, Sitasi BibLaTeX, Kejelasan Alur, & Format Tabel/Rumus)

> **Tanggal:** 2026-12-14 17:08 WIB  
> **Rencana Terkait:** [`2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md`](../plans/2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md)

---

## 1. Ringkasan Perubahan

1. **Penyatuan Subbab 2.7 & 2.8 + Penegasan Alur 2 Output Paralel ([`chapters/bab2-tinjauan-pustaka.tex`](../../chapters/bab2-tinjauan-pustaka.tex)):**
   - Menggabungkan *Equal range Classification* dan *Equal Interval Classification* menjadi satu `\section{\emph{Equal Interval Classification} (Kisaran Sama)}` dengan dua peran yang dijelaskan berurutan (penentuan kelas skor indikator LPHP dan klasifikasi peta risiko GIS).
   - Menambahkan paragraf penegas di akhir Bab 2 (*State of the Art*) mengenai posisi Status Endemis LPHP dan Prediksi *Random Forest* sebagai dua alur pemodelan paralel yang saling melengkapi dari satu pangkalan data historis yang sama.

2. **Aktivasi Sitasi (`biblatex + biber`):**
   - Mengonversi 27 sitasi di Bab 2 (termasuk pada Tabel 2.6 *State of the Art*) menjadi `\citep{...}` dan `\citet{...}` yang terhubung ke [`referensi.bib`](../../referensi.bib).

3. **Konversi Tabel & Persamaan Matematika:**
   - Menambahkan `\usepackage{xltabular}` di [`config/preamble.tex`](../../config/preamble.tex).
   - Mengonversi Tabel 2.1–2.5 ke `\begin{table}[H]` + `\begin{tabularx}{\textwidth}` dengan `\setstretch{1.0}` dan caption rata kiri di atas tabel.
   - Mengonversi Tabel 2.6 (*State of the Art*) ke `\begin{xltabular}{\textwidth}` multi-halaman dengan header berulang (`Lanjutan Tabel ...`).
   - Mengonversi persamaan `\ldots` (`2.11`–`2.14`) ke lingkungan `\begin{equation}` (`\tag{2.11}`–`\tag{2.14}`) dengan `\label{eq:...}` dan `\eqref{...}`.

4. **Perbaikan Sintaksis & Diksi (`humanizer-id-sintaksis` & WMS):**
   - Menghapus spasi sebelum tanda baca, memperbaiki ejaan `nonlinier`, `Cokelat`, `di mana`/`tempat`, `terdiri atas`, dan `berdasarkan`.

---

## 2. Bukti Verifikasi Build

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File apps/Skripsi/scripts/build-and-clean.ps1
python apps/Skripsi/scripts/build-docx.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (`xelatex` + `biber`):** SUKSES — `main.pdf` (**54 halaman**), `0` warning `Infinite glue shrinkage` dan `0` `undefined citation` di Bab 2, 17 file temporary dibersihkan otomatis.
- **Word (`build-docx.py`):** SUKSES — `main.docx` (**3.765.234 bytes**), tersinkron ke `arsip_word/[1] Revisi Aktif.docx`.
