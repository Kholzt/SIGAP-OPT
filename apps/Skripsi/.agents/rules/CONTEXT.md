---
trigger: always_on
---

# Project Context & Session Log — Skripsi (Politeknik Negeri Jember)

> [!IMPORTANT]
> **FOKUS PENGEMBANGAN AKTIF (LOCKED FOCUS & ISOLATED CONTEXT):**
> Dokumen ini adalah **Single Source of Truth (SSOT)** mandiri dan terisolasi untuk modul **`apps/skripsi`**.
> Konteks naskah skripsi ini berdiri sendiri dan **TIDAK BERCAMPUR** dengan konteks aplikasi lain (`apps/web` atau `apps/ml`).
> Seluruh penulisan dan penyempurnaan naskah LaTeX, kepatuhan Buku Pedoman KTI Polije (penomoran hierarkis tanpa bullet/dash, margin 4-4-3-3 cm, Times New Roman 12pt), manajemen sitasi APA 7th Edition Mendeley (`a7-pustaka.bib`), penataan tabel/gambar, serta kompilasi PDF/Word (`build_docs.py`) dikelola secara mandiri dan eksklusif di sini.

Dokumen ini melacak riwayat konteks pekerjaan, struktur arsitektur naskah, keputusan metodologis/teknis, serta konvensi penulisan naskah Skripsi/Tugas Akhir berbasis LaTeX dan panduan KTI Politeknik Negeri Jember (Polije). Tujuannya agar setiap agen AI atau pengembang yang masuk ke sesi dapat langsung memahami keadaan (*state*) terkini naskah secara instan.

---

## 🎓 1. Identitas & Ruang Lingkup Penelitian

- **Judul Skripsi:** Prediksi dan Pemetaan Luas Serangan Serta Status Endemis Organisme Pengganggu Tanaman Padi Menggunakan *Random Forest* Berbasis GIS
- **Penulis:** Muhammad Nor Kholit (NIM: E41231973)
- **Program Studi / Jurusan:** Sarjana Terapan Teknik Informatika / Jurusan Teknologi Informasi, Politeknik Negeri Jember (2026)
- **Lokus Penelitian:** Kabupaten Bondowoso (23 Kecamatan, periode data latih & uji: 2016–2025)
- **Komoditas & Target OPT:** Tanaman Padi (*Oryza sativa* L.); Penggerek Batang Padi (PBP), Wereng Batang Cokelat (WBC), Walang Sangit, Tikus, Blas, dll.
- **Korelasi Proyek:** Naskah skripsi ini merupakan basis teoritis dan metodologis dari aplikasi web GIS SIGAP-TANI yang berada di direktori `apps/web`.

---

## 🛠 2. Tech Stack, Toolchain & Lingkungan Kerja

- **Format Naskah Master:** LaTeX (Compiler: XeLaTeX dengan engine font asli Windows `fontspec` — Times New Roman 12 pt).
- **Format Target Distribusi:**
  - **PDF Utama:** `naskah_latex/laporan.pdf` (hasil kompilasi XeLaTeX).
  - **Word DOCX Resmi:** `arsip_word/[1] Revisi Aktif.docx` dan `naskah_latex/laporan.docx` (dikonversi dari LaTeX menggunakan Pandoc + Citeproc dengan template resmi Polije `arsip_word/TEMPLATE.docx`).
- **Otomatisasi Build:**
  - Script Python: `python scripts/build_docs.py` (Kompilasi XeLaTeX 2-pass + konversi Pandoc DOCX + pembersihan file auxiliary).
  - Script PowerShell: `.\scripts\build_docs.ps1`
  - Realtime Watcher: `latexmk -pvc laporan.tex` (di folder `naskah_latex/`).
- **Sitasi & Manajemen Referensi:**
  - Database Referensi: `naskah_latex/a7-pustaka.bib` (terintegrasi dengan Mendeley BibTeX).
  - Format Sitasi: APA 7th Edition berbahasa Indonesia (`apa.csl` untuk Pandoc, natbib/custom bibstyle untuk XeLaTeX).
  - Clickable Links: Tautan sitasi internal aktif (*link-citations*) di dokumen Word dan PDF.

---

## 🏗 3. Konvensi Penulisan & Format Baku (Standar KTI Polije)

1. **Aturan Penomoran (Bebas Titik/Bullet/Dash):**
   - **MUTLAK:** Naskah skripsi, ringkasan referensi, dan dokumen lampiran dilarang keras menggunakan daftar bertitik (*bullet points*, `-`, `*`).
   - Gunakan hirarki penomoran baku Polije:
     - Bab: `BAB 1. PENDAHULUAN`
     - Sub-bab tingkat 1: `1.1 Latar Belakang`
     - Sub-bab tingkat 2: `1.1.1 Identifikasi Masalah`
     - Rincian tingkat 3: `a.`, `b.`, `c.`
     - Rincian tingkat 4: `1)`, `2)`, `3)`
     - Rincian tingkat 5: `a)`, `b)`, `c)`
2. **Tata Letak & Tipografi:**
   - Kertas: A4 (80 gram), Margin: Kiri 4 cm, Atas 4 cm, Kanan 3 cm, Bawah 3 cm.
   - Font: Times New Roman 12 pt, Spasi 1.5 baris, Indentasi paragraf pertama 1 cm (`\parindent 1cm`).
   - Penomoran Halaman: Bagian awal angka romawi kecil (`i, ii, iii`) di tengah bawah. Bagian inti angka arab (`1, 2, 3`) di kanan atas, kecuali halaman pembuka bab di tengah bawah.
3. **Struktur Modular Berkas LaTeX:**
   - `naskah_latex/laporan.tex`: Master compile file.
   - `naskah_latex/a0-identitas.tex`: Parameter sentral judul, penulis, instansi, tanggal.
   - `naskah_latex/b1-bab1.tex` s.d. `b5-bab5.tex`: File independen masing-masing bab (hanya berisi konten, tidak memuat `\begin{document}`).
   - `naskah_latex/untouch/`: Berkas template baku institusi (preamble, lembar pengesahan, layout cover). Jangan diubah tanpa alasan kritis.
4. **Bahasa & Diksi Akademik:**
   - Menggunakan Bahasa Indonesia formal baku (EYD V / PUEBI).
   - Menghindari kalimat pasif rancu dan gaya bahasa AI generik (*slop*).
   - Konsistensi istilah teknis: frasa "diumpankan kembali (*\emph{fed back}*)" pada peramalan deret waktu rekursif dipertahankan sesuai konsensus.
5. **Aturan Wajib Pasca-Eksekusi Plan (Walkthrough Mandat):**
   - **MUTLAK:** Setiap kali sebuah rencana implementasi (*implementation plan*) selesai dieksekusi, agen **WAJIB** membuat dokumen laporan hasil (*walkthrough*) di folder `docs/superpowers/walkthroughs/` pada sub-proyek terkait.
   - Dokumen walkthrough harus merinci berkas yang dimodifikasi, keputusan teknis/metodologis yang diambil, bukti verifikasi (misal: log kompilasi sukses atau output pengujian), dan ditautkan ke `apps/Skripsi/docs/CONTEXT_LOG_ARCHIVE.md` (jangan menumpuk log di `.agents/rules/CONTEXT.md` agar hemat token).
6. **Mandat Transparansi Diff Teks/Kalimat/Paragraf pada Implementation Plan (Wajib):**
   - **MUTLAK:** Setiap kali membuat rencana implementasi (*implementation plan*) yang melibatkan modifikasi teks naskah (LaTeX/Word) maupun kode, agen **WAJIB** menyertakan cuplikan spesifik kata, kalimat, atau paragraf apa yang akan diubah dalam format perbandingan sebelum (*before*) dan sesudah (*after*).
   - Pengembang dan pengguna harus dapat mengetahui secara persis perubahan redaksional maupun struktural naskah sebelum eksekusi dilakukan.
7. **Penamaan Berkas Plan & Walkthrough dengan Jam dan Menit (Wajib):**
   - **MUTLAK:** Setiap berkas *implementation plan* dan *walkthrough* baru wajib diberi stempel waktu lengkap hingga jam dan menit dengan format `YYYY-MM-DD-HHMM-<nama-topik>.md` dan `YYYY-MM-DD-HHMM-<nama-topik>-walkthrough.md` agar berkas yang dibuat pada hari yang sama tetap terbedakan secara jelas.

---

## 📑 4. Referensi & Arsip Log

- **Panduan Operasional:** [WALKTHROUGH.md](../../WALKTHROUGH.md)
- **Arsip Plan, Walkthrough & Log Sesi:** [pps/Skripsi/docs/CONTEXT_LOG_ARCHIVE.md](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/docs/CONTEXT_LOG_ARCHIVE.md)
