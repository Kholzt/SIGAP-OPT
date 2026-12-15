# Walkthrough: Adopsi Format Laporan Skripsi (Referensi Silabel.pdf)

**Tanggal:** 2026-12-15 13:25 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-15-1325-adopsi-format-laporan-silabel.md`  
**File yang Diubah:**
- `apps/Skripsi/main.tex`
- `apps/Skripsi/config/macros.tex`
- `apps/Skripsi/frontmatter/01-sampul-laporan.tex`, `02-sampuldalam-laporan.tex`, `05-pernyataan.tex`, `09-katapengantar.tex`
- `apps/Skripsi/chapters/bab5-kesimpulan-dan-saran.tex`

---

## Ringkasan Perubahan

1. **Aktivasi Mode `Laporan` & Identitas (`main.tex`, `macros.tex`):**
   - `\Jenis` diubah ke `Laporan` dengan urutan halaman depan diselaraskan ke `Silabel.pdf` (`01`, `02`, `04`, `05`, `08`, `07`, `06`, `09`, `10`).
   - `\tipe` diubah ke `Skripsi`, `\type` ke `Undergraduate Thesis`, dan `\jumlahKecamatan` ke `22`.
2. **Perapian Frontmatter Laporan (`01`, `02`, `05`, `09`):**
   - Sampul luar dan sampul dalam disesuaikan ke format `SKRIPSI` Program Studi Teknik Informatika, Jurusan Teknologi Informasi, Politeknik Negeri Jember (gelar `S.Tr.Kom.`).
   - Sisa template `Teknik Elektronika`, `Wates`, dan baris `tambahkan sesuai kebutuhan` dihapus/diganti ke `Jember` & `Teknik Informatika`.
3. **Bab 5 (`PENUTUP`):**
   - Diubah menjadi `\chapter[PENUTUP]` (`5.1 Kesimpulan`, `5.2 Saran`) berisi kesimpulan dan saran dari temuan aktual Bab 4 ML serta penanda `[Menunggu ...]` untuk bagian Status Endemis LPHP & UAT.

---

## Bukti Verifikasi

- `scripts/build-and-clean.ps1` selesai dengan `exit code 0`, menghasilkan `main.pdf` (**67 halaman**) lengkap dengan halaman depan Laporan yang rapi dan Bab 1–5.
