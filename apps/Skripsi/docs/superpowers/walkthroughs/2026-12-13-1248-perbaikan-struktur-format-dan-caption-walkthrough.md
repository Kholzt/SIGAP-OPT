# Walkthrough: Perbaikan Struktur Hierarki (1.5.0.1), Penomoran List, & Pembersihan Caption Pandoc

> **Tanggal:** 2026-12-13 12:48 WIB  
> **Rencana Terkait:** [`2026-12-13-1248-perbaikan-struktur-format-dan-caption.md`](../plans/2026-12-13-1248-perbaikan-struktur-format-dan-caption.md)

---

## 1. Ringkasan Perubahan

1. **Perbaikan Anomali `1.5.0.1` (`chapters/bab1-pendahuluan.tex`):**
   - Memindahkan item pertama Batasan Masalah (*"Data yang digunakan adalah data historis serangan OPT tanaman padi Kabupaten Bondowoso."*) dari `\subsubsection` ke `\item` pertama di dalam `\begin{enumerate}[label=\alph*.]`.
2. **Perapian Subbab `3.3.6` (`chapters/bab3-metodologi.tex`):**
   - Mengembalikan *Transformasi Data*, *Feature Engineering*, dan *Recursive Forecasting* sebagai `\subsubsection` (`3.3.6.1`–`3.3.6.6`), memindahkan `\begin{figure}[H]` keluar dari `enumerate`, dan menghapus baris `.` tunggal di baris 733.
3. **Pembersihan Artefak Pandoc (`bab2`, `bab3`, `lampiran.tex`):**
   - Menghapus `\protect\phantomsection\label{...}{}` dan nomor manual `Gambar X. Y` / `Tabel X. Y` dari 19 caption.
   - Mengganti seluruh `\def\labelenumi{\arabic{enumi}.}` menjadi `\begin{enumerate}[label=\alph*.]`.
   - Menambahkan `[H]` ke seluruh `\begin{figure}`.

---

## 2. Bukti Verifikasi

- **Audit Struktur Python:** `0` anomali hierarki, `0` `\def\labelenum`, `0` `\phantomsection` di caption, dan `0` `figure` tanpa `[H]` di seluruh `chapters/*.tex`.
- **Build (`build-and-clean.ps1` + `build-docx.py`):** **SUKSES** (`exit code 0`) — `main.pdf` (**58 halaman**) dan `main.docx` (**3.761.352 bytes**).
