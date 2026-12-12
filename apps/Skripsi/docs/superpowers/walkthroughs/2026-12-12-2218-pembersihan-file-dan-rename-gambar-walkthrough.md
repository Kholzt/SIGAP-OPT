# Walkthrough: Pembersihan File Tidak Perlu & Penamaan Ulang Gambar

> **Tanggal:** 2026-12-12 22:18 WIB  
> **Rencana Terkait:** [`2026-12-12-2215-pembersihan-file-tidak-perlu.md`](../plans/2026-12-12-2215-pembersihan-file-tidak-perlu.md)

---

## 1. Ringkasan Perubahan

1. **Pembersihan Gambar Tidak Terpakai (`gambar/`):**
   - Menghapus **29 file gambar** yang tidak dirujuk oleh `.tex` mana pun (**10.846.621 bytes / ~10,3 MiB**).
2. **Penghapusan Berkas Template & Tutorial Tak Terpakai:**
   - Menghapus `chapters/bab6-tutorial.tex`, folder `kode/`, `gambar/gambar-kucing.jpg`, `gambar/logo-uny.png`, dan `frontmatter/11-daftarsingkatan.tex`.
   - Membersihkan baris referensi ke berkas tersebut di [`main.tex`](../../main.tex) dan [`frontmatter/10-daftar.tex`](../../frontmatter/10-daftar.tex).
3. **Penamaan Ulang 15 Gambar ke Judul Singkat Deskriptif:**
   - `image2.png` $\to$ `lembar-persetujuan.png`
   - `image3.png` $\to$ `simbol-flowchart.png`
   - `image4.png` $\to$ `tahapan-penelitian.png`
   - `image5.png` $\to$ `rancangan-alur-sistem.png`
   - `image6.png` – `image10.png` $\to$ `desain-landing.png`, `desain-dashboard.png`, `desain-data-opt.png`, `desain-prediksi.png`, `desain-status-endemis.png`
   - `image11.png` – `image12.png` $\to$ `alur-random-forest.png`, `alur-status-endemis.png`
   - `image13.jpeg` – `image16.jpeg` $\to$ `lampiran-wawancara-1.jpeg`..`3.jpeg`, `lampiran-surat-validasi.jpeg`
   - Seluruh path `\includegraphics` di `03-persetujuan-proposal.tex`, `bab2-tinjauan-pustaka.tex`, `bab3-metodologi.tex`, dan `lampiran.tex` telah diperbarui.

---

## 2. Bukti Verifikasi Build

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File apps/skripsi/scripts/build-and-clean.ps1
python apps/skripsi/scripts/build-docx.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (`xelatex` + `biber`):** SUKSES — `main.pdf` (**57 halaman**), 17 file temporary dibersihkan otomatis.
- **Word (`build-docx.py`):** SUKSES — `main.docx` (**3.762.096 bytes**), tersinkron ke `arsip_word/[1] Revisi Aktif.docx`.
