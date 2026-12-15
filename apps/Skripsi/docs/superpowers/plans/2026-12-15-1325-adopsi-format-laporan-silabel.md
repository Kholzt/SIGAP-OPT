# Rencana Adopsi Format Laporan Skripsi (Referensi Silabel.pdf)

**Tanggal:** 2026-12-15 13:25 WIB  
**Referensi Struktur & Kerapian:** `apps/Skripsi/referensi/Silabel.pdf`  
**Target File:**
- `apps/Skripsi/main.tex`
- `apps/Skripsi/config/macros.tex`
- `apps/Skripsi/frontmatter/01-sampul-laporan.tex`
- `apps/Skripsi/frontmatter/02-sampuldalam-laporan.tex`
- `apps/Skripsi/frontmatter/05-pernyataan.tex`
- `apps/Skripsi/frontmatter/09-katapengantar.tex`
- `apps/Skripsi/chapters/bab5-kesimpulan-dan-saran.tex`

**Tujuan:** Mengaktifkan mode `Laporan` pada `main.tex` dan merapikan seluruh *frontmatter* Laporan (`01`, `02`, `05`, `09`) serta kerangka Bab 5 (`PENUTUP`) agar sesuai struktur, identitas Polije Teknik Informatika, dan kerapian `Silabel.pdf` (menghapus sisa template `Teknik Elektronika` dan `Wates`).

---

## Perubahan yang Direncanakan

### Perubahan 1 — Identitas `Laporan` di `config/macros.tex` & `main.tex`
- **Lokasi:** `config/macros.tex` L11–12, L46 dan `main.tex` L12, L36–57
- **Sebelum (Before):**
  - `macros.tex`: `\providecommand{\tipe}{Proposal Skripsi}` dan `\providecommand{\jumlahKecamatan}{23}`
  - `main.tex`: `\newcommand{\Jenis}{Proposal}`
- **Sesudah (After):**
  - `macros.tex`: `\providecommand{\tipe}{Skripsi}`, `\providecommand{\type}{Undergraduate Thesis}`, `\providecommand{\jumlahKecamatan}{22}`
  - `main.tex`: `\newcommand{\Jenis}{Laporan}` dengan urutan *frontmatter* mengikuti `Silabel.pdf` (`01-sampul-laporan`, `02-sampuldalam-laporan`, `04-pengesahan`, `05-pernyataan`, `08-persembahan`, `07-abstract`, `06-abstrak`, `09-katapengantar`, `10-daftar`).
- **Alasan (Reason):** Mengaktifkan output Laporan Skripsi utuh (Bab 1–5) dan menyelaraskan urutan halaman depan dengan `Silabel.pdf`.

---

### Perubahan 2 — Sampul Luar & Sampul Dalam Laporan (`01-sampul-laporan.tex`, `02-sampuldalam-laporan.tex`)
- **Lokasi:** `frontmatter/01-sampul-laporan.tex` L10–29 dan `frontmatter/02-sampuldalam-laporan.tex` L10–39
- **Sebelum (Before):**
  - `01-sampul-laporan.tex`: tertulis `"Program Studi Teknik Elektronika"`, `"Oleh:"`, `"Prodi \prodi"`, `\the\year{}`.
  - `02-sampuldalam-laporan.tex`: tertulis `"Sebagai Persyaratan"`, `"Prodi \prodi"`.
- **Sesudah (After):**
  - `01-sampul-laporan.tex`: disamakan dengan gaya `01-sampul-proposal.tex` & `Silabel.pdf` hal. 1 (`SKRIPSI`, logo Polije warna `4.5cm`, `oleh`, `\penulis`, `NIM \nim`, `PROGRAM STUDI TEKNIK INFORMATIKA`, `\fakultas`, `\universitas`, `\tahun`).
  - `02-sampuldalam-laporan.tex`: disamakan dengan `Silabel.pdf` hal. 2 (`SKRIPSI`, logo Polije BW `4cm`, `"Sebagai salah satu syarat untuk memperoleh gelar Sarjana Sains Terapan Komputer (S.Tr.Kom.) di Program Studi Teknik Informatika Jurusan Teknologi Informasi"`, `oleh`, `\penulis`, `NIM \nim`, `PROGRAM STUDI TEKNIK INFORMATIKA`, `\fakultas`, `\universitas`, `\tahun`).
- **Alasan (Reason):** Menghapus sisa template `Teknik Elektronika` dan menyamakan kerapian sampul luar/dalam dengan `Silabel.pdf`.

---

### Perubahan 3 — Surat Pernyataan & Kata Pengantar (`05-pernyataan.tex`, `09-katapengantar.tex`)
- **Lokasi:** `frontmatter/05-pernyataan.tex` L27–32 dan `frontmatter/09-katapengantar.tex` L15–36
- **Sebelum (Before):**
  - `05-pernyataan.tex`: `Wates, \tglpernyataan`
  - `09-katapengantar.tex`: `Teknik Elektronika`, placeholder `tambahkan sesuai kebutuhan`, `Wates, \tglpengesahan`
- **Sesudah (After):**
  - `05-pernyataan.tex`: `Jember, \tglpernyataan` dan isi pernyataan karya asli sesuai `Silabel.pdf` hal. 4.
  - `09-katapengantar.tex`: `Program Studi Teknik Informatika`, hapus placeholder `tambahkan sesuai kebutuhan`, ganti `Wates` $\rightarrow$ `Jember`.
- **Alasan (Reason):** Menghapus sisa template UNY Wates dan Teknik Elektronika.

---

### Perubahan 4 — Kerangka Bab 5 (`PENUTUP`) Mengikuti `Silabel.pdf`
- **Lokasi:** `chapters/bab5-kesimpulan-dan-saran.tex` L6–42
- **Sebelum (Before):**
  - `\chapter[KESIMPULAN DAN SARAN]` berisi pedoman generik `"Bagian kesimpulan menyajikan ringkasan..."` dan `packed_item` template.
- **Sesudah (After):**
  - `\chapter[PENUTUP]{\\ PENUTUP}` dengan `\section{Kesimpulan}` (merangkum jawaban langsung untuk 3 rumusan masalah Bab 1 berdasarkan hasil aktual Bab 4 ML + penanda `[Menunggu hasil akhir Status Endemis LPHP & UAT]`) dan `\section{Saran}` (saran pengembangan lanjutan berbasis temuan batas alami dataset & fitur cuaca pada Bab 4).
- **Alasan (Reason):** Menyamakan struktur `BAB 5. PENUTUP` seperti `Silabel.pdf` dan menghapus teks template pedoman.

---

## Verifikasi Setelah Persetujuan
1. Jalankan `powershell -ExecutionPolicy Bypass -File scripts/build-and-clean.ps1` di `apps/Skripsi`.
2. Pastikan `main.pdf` terkompilasi (`exit code 0`), sampul depan rapi bertuliskan `Teknik Informatika` & `Jember`, serta Bab 1–5 tampil lengkap.
3. Buat walkthrough di `apps/Skripsi/docs/superpowers/walkthroughs/` dan sebagai artifact.
