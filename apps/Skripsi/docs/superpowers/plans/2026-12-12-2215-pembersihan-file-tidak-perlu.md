# Pembersihan File Tidak Perlu, Penyederhanaan Struktur, & Penamaan Ulang Gambar Implementation Plan

> **Waktu Pembuatan:** 2026-12-12 22:18 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menghapus seluruh berkas yang tidak ada di skripsi (`11-daftarsingkatan.tex`, `bab6-tutorial.tex`, `kode/`, 29 gambar tidak terpakai) sehingga struktur sesederhana mungkin, serta mengganti nama seluruh file gambar (`image2`–`image16`) menjadi judul singkat yang jelas dan deskriptif.

**Tech Stack:** Python (`pathlib`, `shutil`), `build-and-clean.ps1`, `build-docx.py`.

---

### Task 1: Hapus 29 File Gambar Tidak Terpakai di `apps/skripsi/gambar/`

**Sebelum (Before):**
- 29 file di `gambar/` tidak dirujuk oleh `.tex` mana pun (~10,8 MB): `Dashboard.png`, `Desain Sistem.png`, `Grafik PPT.png`, `History Serangan OPT.png`, `Implementasi Random Forest.png`, `Landing - Luas Serangan.png`, `Lembar Pengesahan.png`, `POSTER SEMPRO.png`, `Prediksi.png`, `Puncak Serangan.png`, `Rancangan SIstem.png`, `Scanned_20260713-1259.jpg`, `Status Endemis.png`, `Tahapan Penelitian 2.png`, `Tahapan Penelitian.png`, `WhatsApp Image 2026-06-28 at 7.06.44 PM.jpeg`, `Whatsapp Scan June 28, 2026 at 19.06.06-1.jpg`, `Whatsapp Scan June 28, 2026 at 19.06.06-2.jpg`, `Whatsapp Scan June 28, 2026 at 19.08.47-1.jpg`, `alur_status_endemis_dua_kolom 1.png`, `alur_status_endemis_dua_kolom.svg`, `hdphoto1.wdp`, `image1.png`, `rancangan sistem 2.png`, `screenshot-miktex.png`, `screenshot-overleaf.png`, `screenshot-texstudio-macos.png`, `screenshot-texstudio-windows.png`, `waterfall model.png`.

**Sesudah (After):**
- Ke-29 file tersebut dihapus.

**Alasan (Reason):**
Menghilangkan ~10,8 MB aset sisa/duplikat yang tidak dipakai.

- [ ] **Step 1:** Hapus 29 file gambar tidak terpakai tersebut.

---

### Task 2: Hapus Berkas Template Tidak Terpakai (`bab6-tutorial.tex`, `kode/`, `11-daftarsingkatan.tex`)

**Sebelum (Before):**
- Terdapat `chapters/bab6-tutorial.tex`, `kode/`, `gambar/gambar-kucing.jpg`, `gambar/logo-uny.png`, dan `frontmatter/11-daftarsingkatan.tex` (yang dikomentari di `frontmatter/10-daftar.tex` dan tidak ada di skripsi).
- `main.tex` masih memuat baris `%\include{chapters/bab6-tutorial}` dan `\include{chapters/bab6-tutorial}`.

**Sesudah (After):**
- `chapters/bab6-tutorial.tex`, `kode/`, `gambar/gambar-kucing.jpg`, `gambar/logo-uny.png`, dan `frontmatter/11-daftarsingkatan.tex` dihapus.
- Baris referensi ke `bab6-tutorial` di `main.tex` dan `% \input{frontmatter/11-daftarsingkatan}` di `frontmatter/10-daftar.tex` dihapus.

**Alasan (Reason):**
Menyederhanakan struktur agar hanya memuat berkas yang benar-benar dipakai oleh naskah skripsi.

- [ ] **Step 1:** Hapus berkas-berkas tersebut dan bersihkan referensinya di `main.tex` serta `frontmatter/10-daftar.tex`.

---

### Task 3: Penamaan Ulang File Gambar Menjadi Judul Singkat Deskriptif

**Sebelum (Before) $\to$ Sesudah (After):**
- `gambar/image2.png` $\to$ `gambar/lembar-persetujuan.png` (`frontmatter/03-persetujuan-proposal.tex`)
- `gambar/image3.png` $\to$ `gambar/simbol-flowchart.png` (`chapters/bab2-tinjauan-pustaka.tex`)
- `gambar/image4.png` $\to$ `gambar/tahapan-penelitian.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image5.png` $\to$ `gambar/rancangan-alur-sistem.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image6.png` $\to$ `gambar/desain-landing.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image7.png` $\to$ `gambar/desain-dashboard.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image8.png` $\to$ `gambar/desain-data-opt.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image9.png` $\to$ `gambar/desain-prediksi.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image10.png` $\to$ `gambar/desain-status-endemis.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image11.png` $\to$ `gambar/alur-random-forest.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image12.png` $\to$ `gambar/alur-status-endemis.png` (`chapters/bab3-metodologi.tex`)
- `gambar/image13.jpeg` $\to$ `gambar/lampiran-wawancara-1.jpeg` (`backmatter/lampiran.tex`)
- `gambar/image14.jpeg` $\to$ `gambar/lampiran-wawancara-2.jpeg` (`backmatter/lampiran.tex`)
- `gambar/image15.jpeg` $\to$ `gambar/lampiran-wawancara-3.jpeg` (`backmatter/lampiran.tex`)
- `gambar/image16.jpeg` $\to$ `gambar/lampiran-surat-validasi.jpeg` (`backmatter/lampiran.tex`)

**Alasan (Reason):**
Memudahkan identifikasi isi gambar langsung dari nama filenya seperti pada setup WMS.

- [ ] **Step 1:** Ganti nama seluruh 15 file gambar dan perbarui path `\includegraphics` di keempat berkas `.tex` terkait.

---

### Task 4: Verifikasi Build & Walkthrough

- [ ] **Step 1:** Jalankan `build-and-clean.ps1` + `build-docx.py` dan pastikan sukses tanpa error gambar hilang.
- [ ] **Step 2:** Buat walkthrough (`2026-12-12-2218-pembersihan-file-dan-rename-gambar-walkthrough.md`) dan perbarui `apps/skripsi/.agents/rules/CONTEXT.md`.
