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
   - Dokumen walkthrough harus merinci berkas yang dimodifikasi, keputusan teknis/metodologis yang diambil, bukti verifikasi (misal: log kompilasi sukses atau output pengujian), dan ditautkan langsung ke dalam log sesi di `CONTEXT.md`.
6. **Mandat Transparansi Diff Teks/Kalimat/Paragraf pada Implementation Plan (Wajib):**
   - **MUTLAK:** Setiap kali membuat rencana implementasi (*implementation plan*) yang melibatkan modifikasi teks naskah (LaTeX/Word) maupun kode, agen **WAJIB** menyertakan cuplikan spesifik kata, kalimat, atau paragraf apa yang akan diubah dalam format perbandingan sebelum (*before*) dan sesudah (*after*).
   - Pengembang dan pengguna harus dapat mengetahui secara persis perubahan redaksional maupun struktural naskah sebelum eksekusi dilakukan.
7. **Penamaan Berkas Plan & Walkthrough dengan Jam dan Menit (Wajib):**
   - **MUTLAK:** Setiap berkas *implementation plan* dan *walkthrough* baru wajib diberi stempel waktu lengkap hingga jam dan menit dengan format `YYYY-MM-DD-HHMM-<nama-topik>.md` dan `YYYY-MM-DD-HHMM-<nama-topik>-walkthrough.md` agar berkas yang dibuat pada hari yang sama tetap terbedakan secara jelas.

---

## 📑 4. Referensi Dokumen Panduan & Rencana Implementasi

Jika membutuhkan detail operasional lebih mendalam, rujuk berkas-berkas berikut:
- **Panduan Operasional Lengkap:** [WALKTHROUGH.md](../../WALKTHROUGH.md)
- **Rencana Kepatuhan KTI Polije:** [2026-11-17-tambahan-implement-plan-pedoman-kti.md](../../docs/superpowers/plans/2026-11-17-tambahan-implement-plan-pedoman-kti.md)
- **Rencana Eliminasi Longtable & Penataan Layout Bab 2:** [2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md](../../docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md)
- **Rencana Standardisasi Tabel Full Width & Caption:** [2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md](../../docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md)
- **Rencana Refactoring Struktur Folder Skripsi:** [2026-12-12-refactoring-struktur-folder-skripsi.md](../../docs/superpowers/plans/2026-12-12-refactoring-struktur-folder-skripsi.md)
- **Rencana Penyesuaian Struktur ala WMS (`report-latex`):** [2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md](../../docs/superpowers/plans/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md)
- **Rencana Adopsi Setup Penuh WMS (`biblatex/biber`, `scripts/`, `.vscode/`):** [2026-12-12-2115-adopsi-setup-full-wms.md](../../docs/superpowers/plans/2026-12-12-2115-adopsi-setup-full-wms.md)
- **Rencana Migrasi Isi Skripsi Aktif, Arsip Konsep, & Bahasa WMS:** [2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md](../../docs/superpowers/plans/2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md)
- **Rencana Pembersihan File & Penamaan Ulang Gambar:** [2026-12-12-2215-pembersihan-file-tidak-perlu.md](../../docs/superpowers/plans/2026-12-12-2215-pembersihan-file-tidak-perlu.md)
- **Rencana Perbaikan Struktur Format & Caption:** [2026-12-13-1248-perbaikan-struktur-format-dan-caption.md](../../docs/superpowers/plans/2026-12-13-1248-perbaikan-struktur-format-dan-caption.md)
- **Rencana Perbaikan Latar Belakang (Bahasa WMS & Sitasi):** [2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md](../../docs/superpowers/plans/2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md)
- **Rencana Penambahan Fakta Data Bondowoso Bab 1:** [2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md](../../docs/superpowers/plans/2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md)
- **Rencana Perbaikan Bab 2 (Bahasa, Sitasi, Alur, & Format):** [2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md](../../docs/superpowers/plans/2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md)
- **Laporan Walkthrough Eliminasi Longtable & Penataan Layout Bab 2:** [2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md](../../docs/superpowers/walkthroughs/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md)
- **Laporan Walkthrough Standardisasi Tabel Full Width & Caption:** [2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md](../../docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md)
- **Laporan Walkthrough Refactoring Struktur Folder Skripsi:** [2026-12-12-refactoring-struktur-folder-skripsi-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-12-refactoring-struktur-folder-skripsi-walkthrough.md)
- **Laporan Walkthrough Penyesuaian Struktur ala WMS (`report-latex`):** [2026-12-12-1957-penyesuaian-struktur-latex-ala-wms-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms-walkthrough.md)
- **Laporan Walkthrough Migrasi Skripsi Aktif & Adopsi Setup WMS:** [2026-12-12-2200-migrasi-skripsi-aktif-dan-adopsi-wms-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-12-2200-migrasi-skripsi-aktif-dan-adopsi-wms-walkthrough.md)
- **Laporan Walkthrough Pembersihan File & Rename Gambar:** [2026-12-12-2218-pembersihan-file-dan-rename-gambar-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-12-2218-pembersihan-file-dan-rename-gambar-walkthrough.md)
- **Laporan Walkthrough Perbaikan Struktur Format & Caption:** [2026-12-13-1248-perbaikan-struktur-format-dan-caption-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-13-1248-perbaikan-struktur-format-dan-caption-walkthrough.md)
- **Laporan Walkthrough Perbaikan Latar Belakang (Bahasa WMS & Sitasi):** [2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi-walkthrough.md)
- **Laporan Walkthrough Penambahan Fakta Data Bondowoso Bab 1:** [2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1-walkthrough.md)
- **Laporan Walkthrough Perbaikan Bab 2 (Bahasa, Sitasi, Alur, & Format):** [2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format-walkthrough.md](../../docs/superpowers/walkthroughs/2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format-walkthrough.md)

---

## 📅 5. Log Aktivitas & Keputusan Teknis

### [2026-11-16] - Inisialisasi Modular LaTeX & Penyesuaian Standar Polije
- **Pekerjaan Selesai:**
  1. Migrasi naskah Word awal ke dalam struktur modular LaTeX Polije (`a0` s.d. `a8`, `b1` s.d. `b6`).
  2. Penerapan tata letak baku: margin 4-4-3-3 cm, font Times New Roman via `fontspec`, spasi 1.5, dan indentasi 1 cm.
  3. Konfigurasi awal database referensi BibTeX (`a7-pustaka.bib`) dengan integrasi Mendeley.

### [2026-11-17] - Otomatisasi Kompilasi (PDF + Word DOCX) & Kepatuhan Format KTI
- **Pekerjaan Selesai:**
  1. Pembuatan script build ganda `scripts/build_docs.py` dan `scripts/build_docs.ps1` yang mengeksekusi kompilasi XeLaTeX 2-pass sekaligus konversi Pandoc ke DOCX menggunakan template resmi Polije (`arsip_word/TEMPLATE.docx`).
  2. Integrasi sitasi APA 7th Edition dengan tautan internal yang dapat diklik (*link-citations*) di naskah Word.
  3. Refaktor Bab 1, Bab 2, dan Bab 3: menghilangkan seluruh daftar bertitik (*bullet/dash*) dan mengonversinya menjadi format penomoran berjenjang baku Polije (1., 1.1, a., 1)).

### [2026-11-19] (Sesi 2) - Pengolahan Data Dua Cabang Output & Penataan Tata Letak Tabel Bab 3
- **Dokumen Terkait:** Rencana di [2026-11-19-data-processing-dual-output-dan-layout-tabel.md](../../docs/superpowers/plans/2026-11-19-data-processing-dual-output-dan-layout-tabel.md) dan walkthrough di [2026-11-19-data-processing-dual-output-dan-layout-tabel-walkthrough.md](../../docs/superpowers/walkthroughs/2026-11-19-data-processing-dual-output-dan-layout-tabel-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Mengatur jarak vertikal antar-float dan teks di `untouch/xx-preambles.tex` menggunakan `\setlength{\floatsep}`, `\textfloatsep`, `\intextsep`, `\arraystretch{1.15}`, dan `\captionsetup[table]{position=above, skip=6pt}`.
  2. Mengonfigurasi `\@fpsep`, `\@fptop`, `\@fpbot`, dan `\raggedbottom` untuk mengeliminasi celah renggang ekstrem di halaman 25.
  3. Memecah penempatan tabel beruntun yang menempel di Bab 3 (Tabel 3.2, 3.3, 3.4 dan Tabel 3.5, 3.6) dengan menambahkan kalimat naratif pengantar dan pemisah standar KTI Polije, serta mengubah posisi tabel menjadi `[H]`.
  4. Merancang arsitektur pengolahan data dua cabang output (Status Endemis vs Prediksi Luas Serangan) dengan metode *In-Memory Cartesian Grid & Zero-Filling* tanpa mengotori basis data MySQL.
  5. Memperbaiki jalur relatif gambar lampiran di `a8-lampiran.tex` (`gambar/image13.jpeg`).
  6. Verifikasi build: Dokumen `laporan.pdf` (4,58 MB) dan `[1] Revisi Aktif.docx` (3,76 MB) berhasil terbit 100% tanpa error.

### [2026-11-19] (Sesi 3) - Penyusunan Implementation Plan Humanisasi Naskah (`laporan.tex`)
- **Dokumen Terkait:** Rencana di [2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md](../../docs/superpowers/plans/2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md).
- **Pekerjaan Selesai:**
  1. Menyusun rencana implementasi komprehensif 5 tugas modular untuk memurnikan isi naskah Bab 1 s.d. Bab 3 yang dikompilasi oleh `laporan.tex`.
  2. Menerapkan 3 pilar linguistik Humanizer ID: wacana retorika (eliminasi pembuka mekanis & perajutan sitasi alami), diksi istilah (pembersihan kalke AI-slop & penertiban istilah miring/tegak), serta sintaksis (kalimat efektif SPOK, kehematan, dan paralelisme perincian).
  3. Mengunci batasan global kepatuhan Pedoman KTI Polije (bebas bullet/dash) dan keteraturan kompilasi ganda XeLaTeX/Pandoc.

### [2026-11-19] (Sesi 4) - Eksekusi Humanisasi dan Pemurnian Naskah Laporan (`laporan.tex`)
- **Dokumen Terkait:** Rencana di [2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md](../../docs/superpowers/plans/2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md) dan walkthrough di [2026-11-19-humanisasi-dan-pemurnian-isi-laporan-walkthrough.md](../../docs/superpowers/walkthroughs/2026-11-19-humanisasi-dan-pemurnian-isi-laporan-walkthrough.md).
- **Pekerjaan Selesai:**
  1. **Bab 1:** Menghapus pembuka paragraf mekanis (*"Namun,..."*, *"Berdasarkan latar belakang tersebut..."*), membersihkan kalke AI, menyeragamkan paralelisme rumusan masalah, tujuan, manfaat, dan batasan masalah.
  2. **Bab 2:** Standardisasi sitasi naratif vs tanda kurung (`\citep`), merajut sitasi tematis, memparalelkan klausul keterangan variabel rumus matematika dengan tanda titik koma (;) dan konjungsi (dan), penertiban istilah asing miring/tegak.
  3. **Bab 3:** Mendokumentasikan metode rekonstruksi kisi Cartesian dalam memori (*in-memory Cartesian grid*) dan penjepitan ambang batas nol (*zero-threshold clamping*), merapikan sintaksis perangkat keras/lunak, serta mempertahankan frasa konsensus *"diumpankan kembali (\emph{fed back})"*.
  4. **Identitas & Metadata:** Audit `a0-identitas.tex` dan `laporan.tex` agar siap alih mode Proposal/Skripsi tanpa konflik.
  5. **Verifikasi Kompilasi Penuh:** Dokumen PDF XeLaTeX `laporan.pdf` (4.587.352 bytes) dan Dokumen Word Pandoc `[1] Revisi Aktif.docx` (3.768.525 bytes) terbit 100% SUKSES tanpa error. Jarak tabel halaman 25 tetap rapat dan presisi.

### [2026-11-19] (Sesi 5) - Penyesuaian Diksi Mahasiswa (Student-Friendly Academic Tone) pada `laporan.tex`
- **Dokumen Terkait:** Rencana di [2026-11-19-penyederhanaan-diksi-mahasiswa-laporan.md](../../docs/superpowers/plans/2026-11-19-penyederhanaan-diksi-mahasiswa-laporan.md) dan walkthrough di [2026-11-19-penyederhanaan-diksi-mahasiswa-walkthrough.md](../../docs/superpowers/walkthroughs/2026-11-19-penyederhanaan-diksi-mahasiswa-walkthrough.md).
- **Pekerjaan Selesai:**
  1. **Bab 1:** Mengganti istilah hiper-akademis/pompous (*lokus*, *tonase panen*, *heterogenitas tingkat serangan*, *layer kartografi tematik interaktif*, *instrumen mitigasi proaktif*) menjadi padanan wajar mahasiswa Sarjana Terapan TI (*lokasi penelitian*, *jumlah hasil panen*, *perbedaan tingkat serangan di lapangan*, *peta digital interaktif*, *memperkirakan potensi serangan lebih awal*).
  2. **Bab 2:** Menyederhanakan teori biologis dan teknis (*fase fenologi* $\to$ *tahap pertumbuhan*, *komoditas pengganggu* $\to$ *jenis OPT*, *variabel eksogen* $\to$ *variabel eksternal*, *vektor masukan* $\to$ *data masukan*, *rerata aritmetika* $\to$ *nilai rata-rata*). Memberikan penjelasan fungsional yang mudah dipahami pada metrik MAE, RMSE, dan $R^2$.
  3. **Bab 3:** Menyederhanakan penjelasan *in-memory grid*, pembulatan mendekati nol (*zero-threshold clamping*), pemilahan cuaca uji vs operasional, spesifikasi Leaflet.js, serta pengujian UAT bersama petugas PHP Dinas Pertanian Bondowoso.
  4. **Verifikasi Kompilasi Ganda:** Dokumen PDF `laporan.pdf` (4.586.379 bytes) dan Word `[1] Revisi Aktif.docx` (3.767.927 bytes) terbit 100% SUKSES tanpa error. Jarak halaman 25 tetap stabil dan proporsional.

### [2026-11-19] (Sesi 6) - Perbaikan Sistem Auto-Clean File Sampah/Auxiliary LaTeX
- **Pekerjaan Selesai:**
  1. Menemukan penyebab file sampah LaTeX (`.aux`, `.log`, `.toc`, `.lof`, `.lot`, `.out`, `.fls`, `.fdb_latexmk`) tidak terhapus: perintah bawaan `latexmk -c` tidak menghapus file di subfolder (`untouch/`) dan tidak menghapus file indeks (`.toc`, `.lof`, `.lot`). Selain itu, setting VS Code `"latex-workshop.latex.autoClean.run"` sebelumnya bernilai `"never"`.
  2. Mengimplementasikan fungsi Python pembersih rekursif `clean_auxiliary_files(target_dir)` di [`scripts/build_docs.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/scripts/build_docs.py) yang otomatis menyapu bersih seluruh file auxiliary sampah setelah PDF diterbitkan.
  3. Memperbarui konfigurasi VS Code di [`apps/skripsi/.vscode/settings.json`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/.vscode/settings.json) dan root [`.vscode/settings.json`](file:///d:/Projek/2026-07/SIGAP-TANI/.vscode/settings.json) dengan parameter `"latex-workshop.latex.autoClean.run": "onBuilt"` serta `"latex-workshop.latex.clean.subfolder.enabled": true`.
  4. Verifikasi: 20 file sampah berhasil dibersihkan otomatis, folder `naskah_latex/` kini 100% bersih tanpa sisa file auxiliary.

### [2026-11-19] (Sesi 7) - Eliminasi Longtable & Warning Infinite Glue Shrinkage pada Bab 2 (`b2-bab2.tex`)
- **Dokumen Terkait:** Rencana di [`docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md) dan walkthrough di [`docs/superpowers/walkthroughs/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md).
- **Pekerjaan Selesai:**
  1. **Akar Masalah Line 367:** Pesan `ignored error: Infinite glue shrinkage found in box being split` pada `\end{longtable}` (Tabel 2.6 *State of the Art*) dipicu oleh algoritma pemisahan vertikal `\vsplit` milik paket `longtable` yang bertabrakan dengan `\emergencystretch=\maxdimen` dan `\setstretch{1.5}` pada sel paragraf bertingkat.
  2. **Refaktor ke Standar Naskah (`table` + `tabularx`):** Mengganti `longtable` menjadi lingkungan float mutlak `\begin{table}[H]` dengan `tabularx` dan font `\small` serta perataan `\RaggedRight`. Pola ini 100% seragam dengan seluruh tabel di Bab 3 (Tabel 3.1 s.d. 3.7).
  3. **Penataan Aliran Alami Tanpa Ruang Kosong (Zero Blank Space):** Menghapus seluruh paksaan `\newpage` buatan. Mengatur skala proporsional Gambar 2.1 (`width=0.48\linewidth`) sehingga Subbab 2.11 (*Flowchart*) beserta gambarnya tertampung padat di halaman 15 bersama Subbab 2.10. Menerapkan `\setstretch{1.0}` dan `\footnotesize` pada Tabel 2.6 sehingga judul Subbab 2.12 (*State of the Art*) dan Tabel 2.6 termuat berdampingan di halaman 16 tanpa meninggalkan ruang kosong sedikit pun. Halaman 17 memuat analisis sintesis, dan Bab 3 dimulai tepat di halaman 18.
  4. **Hasil & Verifikasi:** Peringatan dan garis merah/error pada line 367 di VS Code hilang 100%. Kompilasi XeLaTeX dan Pandoc Word (`build_docs.py`) menghasilkan output PDF (4,58 MB) dan Word DOCX (3,76 MB) dengan status 100% SUKSES tanpa error maupun warning.

### [2026-11-19] (Sesi 8) - Standardisasi Tabel Full Width, Caption Rata Kiri, Eliminasi Caption Ganda, dan Penataan Bebas Ruang Kosong
- **Dokumen Terkait:** Rencana di [`docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md) dan walkthrough di [`docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md).
- **Pekerjaan Selesai:**
  1. **Konfigurasi Preamble & Float Barrier:** Menambahkan `\usepackage[section]{placeins}` di `untouch/xx-preambles.tex` agar tidak ada float yang melompati bab/subbab, dan mengatur `\captionsetup[table]` rata kiri (`justification=raggedright, singlelinecheck=false`) dengan caption gambar tetap di tengah (standar KTI Polije).
  2. **Standardisasi Tabel Full Width:** Mengonversi seluruh Tabel 2.1 s.d. 2.5 dan Tabel 3.2 ke `tabularx` selebar `\textwidth` dengan spasi tunggal `\setstretch{1.0}`. Kolom 'Kelas' dan 'Kisaran' rata tengah (`c`), dan 'Kriteria' rata kiri dinamis (`X`).
  3. **Eliminasi Efek Double Caption:** Mengintegrasikan rujukan tabel ke dalam kalimat rumus/interval secara luwes, menghapus seluruh kalimat pengantar kaku di atas tabel.
  4. **Strict Word-Style In-Line Flow:** Seluruh gambar di Bab 2 dan Bab 3 dikonversi menggunakan specifier `[H]` dan skala proporsional (`0.70\linewidth` s.d. `0.90\linewidth`), memastikan gambar menggeser teks di bawahnya ke bawah tanpa teks subbab lain menyalip naik.
  5. **Pengayaan Narasi Akademis (Opsi 1):** Subbab 2.10 dan 2.11 diperkaya pembahasannya sehingga Halaman 15 terisi padat penuh; Gambar 2.1 tampil tajam (`0.70\linewidth`) di Halaman 16.
  6. **Verifikasi Build:** PDF (4,58 MB) dan Word DOCX (3,76 MB) terbit 100% SUKSES tanpa error maupun warning.

### [2026-12-12] (Sesi 9) - Refactoring & Penyederhanaan Struktur Folder `apps/skripsi`
- **Dokumen Terkait:** Rencana di [`docs/superpowers/plans/2026-12-12-refactoring-struktur-folder-skripsi.md`](../../docs/superpowers/plans/2026-12-12-refactoring-struktur-folder-skripsi.md) dan walkthrough di [`docs/superpowers/walkthroughs/2026-12-12-refactoring-struktur-folder-skripsi-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-12-refactoring-struktur-folder-skripsi-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Menghapus 47 file sementara/lock MS Word (`~WRL*.tmp`, `~$*.docx`, ~226,5 MB) di `arsip_word/versions/` dan memindahkan berkas lama (`Skripsi Latex.*`, `[1] Revisi Aktif.tex/.synctex.gz`) dari `arsip_word/` ke `arsip_word/versions/`.
  2. Menghapus duplikat `naskah_latex/media/`, log lama `out.txt`, dan skrip lama `compile.sh`.
  3. Menyatukan `pedoman/` ke `referensi/pedoman/` dan menghapus salinan ganda `referensi/BUKU PEDOMAN KARYA TULIS ILMIAH.pdf`.
  4. Menghapus cache `__pycache__/` serta memverifikasi `python apps/skripsi/scripts/build_docs.py` berhasil 100% (`[1] Revisi Aktif.pdf` 4.587.011 bytes dan `[1] Revisi Aktif.docx` 3.768.340 bytes).

### [2026-12-12] (Sesi 10) - Penyesuaian Struktur Folder Skripsi Mengikuti `report-latex` (WMS)
- **Dokumen Terkait:** Rencana di [`docs/superpowers/plans/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md`](../../docs/superpowers/plans/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md) dan walkthrough di [`docs/superpowers/walkthroughs/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Memindahkan seluruh berkas LaTeX dari `naskah_latex/` ke root `apps/skripsi/` dengan pola `config/` (`macros.tex`, `preamble.tex`, `hyphenate.tex`), `frontmatter/` (`01` s.d. `11`), `chapters/` (`bab1-pendahuluan.tex` s.d. `bab6-tutorial.tex`), `backmatter/` (`daftar-pustaka.tex`, `lampiran.tex`), `gambar/`, `kode/`, `main.tex`, dan `referensi.bib`.
  2. Memperbarui path di `main.tex`, `frontmatter/10-daftar.tex`, `scripts/build_docs.py`, dan `scripts/watch_docs.py`.
  3. Verifikasi `python apps/skripsi/scripts/build_docs.py` sukses 100% (`main.pdf` 4.587.012 bytes, `[1] Revisi Aktif.docx` 3.768.330 bytes, 14 file auxiliary dibersihkan).

### [2026-12-12] (Sesi 11) - Migrasi Isi `Skripsi Aktif - Prediksi 6 Bulan.docx`, Pembersihan `docs/`, & Adopsi Setup Penuh WMS
- **Dokumen Terkait:** Rencana di [`2026-12-12-2115-adopsi-setup-full-wms.md`](../../docs/superpowers/plans/2026-12-12-2115-adopsi-setup-full-wms.md) & [`2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md`](../../docs/superpowers/plans/2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md), serta walkthrough di [`2026-12-12-2200-migrasi-skripsi-aktif-dan-adopsi-wms-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-12-2200-migrasi-skripsi-aktif-dan-adopsi-wms-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Mengonversi isi `arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx` ke `chapters/bab1-pendahuluan.tex`, `bab2-tinjauan-pustaka.tex`, dan `bab3-metodologi.tex` agar kompatibel dengan `main.tex`.
  2. Menghapus 5 plan dan 4 walkthrough perubahan isi sebelumnya di `docs/superpowers/` (menyisakan dokumen performatan/struktur), sambil mengarsipkan poin penting konsep, alur, dan standar bahasa vokasi WMS di `2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md`.
  3. Mengadopsi setup penuh WMS: migrasi `config/preamble.tex` & `backmatter/daftar-pustaka.tex` ke `biblatex + biber` (`referensi.bib`), mengganti `scripts/` dengan `build-and-clean.ps1`, `build-docx.py`, `watch-clean.js`, serta memperbarui `.vscode/settings.json` & `.vscode/tasks.json`.
  4. Verifikasi build (`build-and-clean.ps1` + `build-docx.py`) sukses `exit code 0`: `main.pdf` (57 halaman, 17 file temporary dibersihkan) dan `main.docx` (3.762.057 bytes).

### [2026-12-12] (Sesi 12) - Pembersihan File Tidak Perlu & Penamaan Ulang Gambar
- **Dokumen Terkait:** Rencana di [`2026-12-12-2215-pembersihan-file-tidak-perlu.md`](../../docs/superpowers/plans/2026-12-12-2215-pembersihan-file-tidak-perlu.md) dan walkthrough di [`2026-12-12-2218-pembersihan-file-dan-rename-gambar-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-12-2218-pembersihan-file-dan-rename-gambar-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Menghapus 29 gambar tidak terpakai di `gambar/` (10.846.621 bytes) serta berkas template/tutorial tak terpakai (`chapters/bab6-tutorial.tex`, `kode/`, `gambar/gambar-kucing.jpg`, `gambar/logo-uny.png`, `frontmatter/11-daftarsingkatan.tex`).
  2. Mengganti nama 15 file gambar (`image2`–`image16`) ke nama deskriptif singkat dan memperbarui path `\includegraphics` di berkas `.tex` terkait.
  3. Verifikasi build (`build-and-clean.ps1` + `build-docx.py`) sukses `exit code 0`: `main.pdf` (57 halaman) dan `main.docx` (3.762.096 bytes).

### [2026-12-13] (Sesi 13) - Perbaikan Struktur Hierarki (1.5.0.1), Penomoran List, & Pembersihan Caption Pandoc
- **Dokumen Terkait:** Rencana di [`2026-12-13-1248-perbaikan-struktur-format-dan-caption.md`](../../docs/superpowers/plans/2026-12-13-1248-perbaikan-struktur-format-dan-caption.md) dan walkthrough di [`2026-12-13-1248-perbaikan-struktur-format-dan-caption-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-13-1248-perbaikan-struktur-format-dan-caption-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Memperbaiki anomali `1.5.0.1` pada Batasan Masalah (`chapters/bab1-pendahuluan.tex`) menjadi `\item a.` di dalam `enumerate`.
  2. Merapikan Subbab `3.3.6` (`chapters/bab3-metodologi.tex`), menghapus baris `.` nyasar, membersihkan 19 caption Pandoc, menyeragamkan `enumerate`, dan menerapkan `[H]` pada seluruh `figure`.
  3. Verifikasi audit struktur (`0` anomali) serta build `main.pdf` (58 halaman) dan `main.docx` (3.761.352 bytes) sukses `exit code 0`.

### [2026-12-13] (Sesi 14) - Perbaikan Latar Belakang (Bahasa WMS, Validitas Data, & Sitasi `my referensi.bib`)
- **Dokumen Terkait:** Rencana di [`2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md`](../../docs/superpowers/plans/2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md) dan walkthrough di [`2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Memigrasikan 37 entri `my referensi.bib` ke `referensi.bib`, memperbarui `BadanPusatStatistik2025` (1 Des 2026, diakses 13 Des 2026, `60.207.101 ton`), serta membersihkan 23 kolom `abstract` agar `biber` berjalan bersih.
  2. Mengaktifkan `\citep{...}` di seluruh Latar Belakang (`chapters/bab1-pendahuluan.tex`), menyelaraskan klaim 5 OPT BBPOPT vs Tungro Bondowoso, menambahkan cakupan data `2016--2025` (`23 kecamatan`), dan menerapkan bahasa vokasi WMS.
  3. Verifikasi build (`build-and-clean.ps1` + `build-docx.py`) sukses `exit code 0`: `main.pdf` (59 halaman) dan `main.docx` (3.763.920 bytes).

### [2026-12-13] (Sesi 15) - Penambahan Fakta Data Serangan OPT Bondowoso pada Latar Belakang Bab 1
- **Dokumen Terkait:** Rencana di [`2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md`](../../docs/superpowers/plans/2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md) dan walkthrough di [`2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Menyisipkan fakta kuantitatif dari sheet `Data Serangan Rekap` (`data/Data Serangan.xlsx`) ke Paragraf 7 `chapters/bab1-pendahuluan.tex`: akumulasi 8.665,14 ha dari 5.266 kejadian pada 22 kecamatan terdampak (2016–2025), puncak 1.440,83 ha (2020), dominasi PBP/HDB/Blas, serta akumulasi tertinggi di Kecamatan Tenggarang (952,51 ha).
  2. Verifikasi build (`build-and-clean.ps1` + `build-docx.py`) sukses `exit code 0`: `main.pdf` (59 halaman) dan `main.docx` (3.764.082 bytes).

### [2026-12-14] (Sesi 16) - Perbaikan Bab 2 (Bahasa WMS, Sitasi BibLaTeX, Kejelasan Alur, & Format Tabel/Rumus)
- **Dokumen Terkait:** Rencana di [`2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md`](../../docs/superpowers/plans/2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format.md) dan walkthrough di [`2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format-walkthrough.md`](../../docs/superpowers/walkthroughs/2026-12-14-1708-perbaikan-bab2-bahasa-sitasi-alur-dan-format-walkthrough.md).
- **Pekerjaan Selesai:**
  1. Menyatukan Subbab 2.7 & 2.8 menjadi satu subbab `\emph{Equal Interval Classification} (Kisaran Sama)` dan menambahkan paragraf penegas alur 2 output paralel di akhir Bab 2.
  2. Mengaktifkan 27 sitasi `\citep`/`\citet` ke `referensi.bib`, mengonversi Tabel 2.1–2.5 ke `tabularx`, Tabel 2.6 ke `xltabular`, serta persamaan `2.11`–`2.14` ke `\begin{equation}`.
  3. Memperbaiki sintaksis & diksi sesuai `humanizer-id-sintaksis` dan gaya vokasi WMS, lalu memverifikasi `build-and-clean.ps1` + `build-docx.py` sukses `exit code 0` (`main.pdf` 54 halaman, `main.docx` 3.765.234 bytes).

---
