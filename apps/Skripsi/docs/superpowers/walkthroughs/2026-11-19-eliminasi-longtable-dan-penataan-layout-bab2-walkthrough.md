# Walkthrough: Eliminasi Longtable, Warning Infinite Glue Shrinkage, dan Penataan Layout Bab 2

**Tanggal:** 2026-11-19  
**Sub-proyek:** `apps/skripsi`  
**Dokumen Rujukan:** [`apps/skripsi/docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md`](../plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md)  
**Status:** **SUKSES (100% Selesai & Terverifikasi)**

---

## 🎯 1. Ringkasan Eksekusi

Sesi ini menyelesaikan dua permasalahan krusial pada penataan dokumen naskah Bab 2 ([`b2-bab2.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/naskah_latex/b2-bab2.tex)):
1. **Peringatan TeX pada Line 367:** Pesan `ignored error: Infinite glue shrinkage found in box being split` pada `\end{longtable}` yang menimbulkan garis merah/error pada panel *Problems* di VS Code LaTeX Workshop berhasil dihilangkan tuntas.
2. **Eliminasi Ruang Kosong (*Zero Blank Space*):** Menata ulang aliran halaman alami sehingga tidak ada halaman yang terbuang setengah kosong di Halaman 15 dan 16. Gambar 2.1 (*Flowchart*) dan Tabel 2.6 (*State of the Art*) kini menempati subbab masing-masing secara utuh, presisi, dan padat.

---

## 🛠 2. Perubahan Teknis yang Dilakukan

### A. Refaktor Tabel 2.6 dari `longtable` ke `table` + `tabularx`
* **Berkas yang dimodifikasi:** [`apps/skripsi/naskah_latex/b2-bab2.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/naskah_latex/b2-bab2.tex)
* **Akar Masalah:** `longtable` menggunakan algoritma pemotongan vertikal TeX (`\vsplit`) antarhalaman. Karena dokumen menggunakan `\emergencystretch=\maxdimen` dan spasi 1.5, perpecahan baris sel memicu deteksi elastisitas lem tak hingga (*infinite glue shrinkage*).
* **Solusi Implementasi:**
  * Mengganti `longtable` dengan float mutlak standar skripsi `\begin{table}[H]` dan `\begin{tabularx}{\textwidth}{...}` dengan font `\footnotesize` dan spasi tunggal (`\setstretch{1.0}`).
  * Format ini seragam dengan standar seluruh tabel di Bab 3 (Tabel 3.1 s.d. 3.7).
  * Efek: Peringatan TeX lenyap 100%, garis merah pada line 367 di VS Code hilang.

### B. Penataan Aliran Halaman Tanpa Ruang Kosong (*Zero Blank Space*)
* **Menghapus Pemutus Paksa `\newpage`:** Seluruh perintah `\newpage` buatan di sebelum Subbab 2.11 dan Subbab 2.12 dihapus.
* **Penyelarasan Skala Gambar 2.1:** Skala simbol flowchart disetel ke `width=0.48\linewidth` (~6,7 cm tinggi). Dengan skala ini, simbol tetap sangat jelas dibaca dan tertampung padat di bagian bawah Halaman 15 tepat di bawah pengantar Subbab 2.11.
* **Kompaksi Tabel 2.6:** Dengan `\footnotesize` dan `\setstretch{1.0}`, tinggi Tabel 2.6 menjadi ringkas (~11 cm), sehingga Subbab 2.12 (*State of the Art*) dan Tabel 2.6 termuat utuh berdampingan di Halaman 16.

---

## 📊 3. Hasil Pemetaan Halaman (Distribusi Teks Pasca-Perbaikan)

Berdasarkan audit ekstraksi teks PDF langsung:

| Halaman Dokumen | Konten yang Ditampilkan | Evaluasi Tata Letak |
| :--- | :--- | :--- |
| **Halaman 15** | Subbab 2.10 Koefisien Determinasi ($R^2$), Subbab 2.11 Flowchart, dan Gambar 2.1 Simbol Bagan Alir. | **Padat & Proporsional** (tidak ada ruang kosong putih di bawah). |
| **Halaman 16** | Subbab 2.12 State of the Art (teks pengantar) dan Tabel 2.6 Pemetaan Riset Terdahulu. | **Utuh Satu Halaman** (judul subbab dan tabel tidak terpisah). |
| **Halaman 17** | Paragraf telaah sintesis Tabel 2.6, rincian kontribusi riset (a, b, c), dan penutup Bab 2. | Mengalir alami mengisi halaman 17. |
| **Halaman 18** | **BAB 3 METODE PENELITIAN** dimulai dari halaman baru sesuai aturan Polije. | Awal bab baru yang presisi. |

---

## ✅ 4. Bukti Verifikasi Hasil Build

Eksekusi script `python apps/skripsi/scripts/build_docs.py` mencatat hasil:
* **PDF XeLaTeX:** Terbit **SUKSES** (Ukuran berkas 4.585.932 bytes).
* **Word DOCX (Pandoc):** Terbit **SUKSES** (Ukuran berkas 3.767.929 bytes).
* **Auxiliary Cleanup:** 13 berkas sampah auxiliary LaTeX berhasil dibersihkan otomatis.
* **TeX Error/Warning:** **0 error, 0 warning Infinite glue shrinkage**.
