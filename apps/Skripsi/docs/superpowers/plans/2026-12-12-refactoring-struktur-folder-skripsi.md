# Refactoring Struktur Folder `apps/skripsi` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merapikan dan menyederhanakan struktur direktori `apps/skripsi` dengan menghapus file sampah sementara (`.tmp`, lock file Word, log lama), mengeliminasi duplikasi folder/berkas (`media/`, `pedoman/`, skrip lama `compile.sh`), tanpa merusak alur kompilasi `scripts/build_docs.py` maupun tautan dokumen aktif.

**Architecture:**
1. Membersihkan puluhan file sementara MS Word (`~WRL*.tmp`, `~$*.docx`) di `arsip_word/versions/`.
2. Membersihkan sisa file LaTeX/log lama di `arsip_word/` (`*.tex`, `*.synctex.gz`, `Skripsi Latex.pdf`) dan di `naskah_latex/` (`out.txt`, `compile.sh`, folder `media/` yang sudah duplikat dengan `gambar/`).
3. Menggabungkan folder `pedoman/` ke dalam `referensi/pedoman/` serta menghapus salinan ganda `BUKU PEDOMAN KARYA TULIS ILMIAH.pdf` di `referensi/`.
4. Memperbarui `.gitignore` agar file sementara Word dan cache Python tidak lagi menumpuk, lalu memverifikasi build PDF & Word tetap 100% sukses.

**Tech Stack:** Python (`os`, `shutil`, `pathlib`), `scripts/build_docs.py` (XeLaTeX + Pandoc), Git ignore rules.

## Global Constraints
- **Jangan sentuh** `.git/`, `.agents/`, `.vscode/`, `naskah_latex/*.tex`, `naskah_latex/untouch/`, `arsip_word/TEMPLATE.docx`, dan `arsip_word/[1] Revisi Aktif.docx/.pdf`.
- Seluruh path yang dipakai oleh `scripts/build_docs.py` (`naskah_latex/` dan `arsip_word/`) tetap dipertahankan agar skrip build tidak putus.
- Setiap perubahan wajib diverifikasi dengan menjalankan `python apps/skripsi/scripts/build_docs.py` pasca-refactoring, dilanjutkan pembuatan dokumen walkthrough.

---

### Task 1: Pembersihan File Sampah MS Word di `arsip_word/versions/` dan Berkas Lama di `arsip_word/`

**Sebelum (Before):**
- `apps/skripsi/arsip_word/versions/` berisi 45+ file sementara/lock MS Word (`~WRL*.tmp`, `~$1231973_revisi_sempro_1.docx`, `~$1231973_revisi_tahapan_penelitian_1.docx`) yang memakan >200 MB ruang penyimpanan.
- `apps/skripsi/arsip_word/` bercampur dengan berkas LaTeX/output lama (`Skripsi Latex.pdf`, `Skripsi Latex.tex`, `[1] Revisi Aktif.tex`, `[1] Revisi Aktif.synctex.gz`).

**Sesudah (After):**
- Seluruh file `~WRL*.tmp` dan `~$*.docx` di `arsip_word/versions/` **dihapus**.
- Berkas lama `Skripsi Latex.pdf`, `Skripsi Latex.tex`, `[1] Revisi Aktif.tex`, `[1] Revisi Aktif.synctex.gz` dipindahkan ke `arsip_word/versions/` (atau dihapus jika sudah terwakili di git/versi LaTeX aktif), sehingga `arsip_word/` hanya berisi:
  - `[1] Revisi Aktif.docx`
  - `[1] Revisi Aktif.pdf`
  - `TEMPLATE.docx`
  - `SURAT VALIDASI.docx`
  - `Analisis Multivariant Paddy.docx`
  - `versions/`

**Alasan (Reason):**
File `~WRL*.tmp` dan `~$*.docx` adalah file sampah otomatis Microsoft Word yang tidak bernilai dan memperlambat indeks/pencarian. Pemisahan berkas arsip lama ke `versions/` membuat `arsip_word/` langsung menampilkan hasil build aktif dan template resmi saja.

- [ ] **Step 1:** Hapus seluruh `~WRL*.tmp` dan `~$*.docx` di `apps/skripsi/arsip_word/versions/`.
- [ ] **Step 2:** Pindahkan `Skripsi Latex.pdf`, `Skripsi Latex.tex`, `[1] Revisi Aktif.tex`, dan `[1] Revisi Aktif.synctex.gz` ke `apps/skripsi/arsip_word/versions/`.

---

### Task 2: Pembersihan Duplikat & Sisa Skrip Lama di `naskah_latex/`

**Sebelum (Before):**
- `apps/skripsi/naskah_latex/media/` berisi 16 file (`image1.png` s.d. `image16.jpeg`) yang tidak lagi dirujuk oleh file `.tex` mana pun (semua `\includegraphics` di `.tex` sudah merujuk ke `gambar/image*.png/jpeg`).
- `apps/skripsi/naskah_latex/out.txt` (69 KB log kompilasi lama) dan `apps/skripsi/naskah_latex/compile.sh` (skrip bash lama 26 KB yang sudah digantikan oleh `scripts/build_docs.py`).

**Sesudah (After):**
- Folder `apps/skripsi/naskah_latex/media/` **dihapus** (karena seluruh isinya sudah ada di `naskah_latex/gambar/`).
- File `apps/skripsi/naskah_latex/out.txt` dan `apps/skripsi/naskah_latex/compile.sh` **dihapus**.

**Alasan (Reason):**
Menghilangkan aset gambar ganda (`media/` vs `gambar/`) dan skrip/log usang agar `naskah_latex/` hanya berisi kode sumber `.tex`, `.bib`, `.csl`, `gambar/`, `kode/`, `untouch/`, dan output utama `laporan.pdf` / `laporan.docx`.

- [ ] **Step 1:** Verifikasi ulang bahwa seluruh file di `media/` sudah ada di `gambar/` atau tidak ada yang direferensikan oleh `.tex`.
- [ ] **Step 2:** Hapus `apps/skripsi/naskah_latex/media/`, `out.txt`, dan `compile.sh`.

---

### Task 3: Penyatuan Folder `pedoman/` ke `referensi/pedoman/`

**Sebelum (Before):**
- Terdapat dua folder terpisah di root `apps/skripsi/`:
  - `apps/skripsi/pedoman/` berisi `BUKU PEDOMAN KARYA TULIS ILMIAH.pdf` dan `BUKU PEDOMAN KARYA TULIS ILMIAH.md`.
  - `apps/skripsi/referensi/` juga berisi `BUKU PEDOMAN KARYA TULIS ILMIAH.pdf` (duplikat).

**Sesudah (After):**
- Folder `apps/skripsi/pedoman/` dipindahkan ke `apps/skripsi/referensi/pedoman/`.
- File duplikat `apps/skripsi/referensi/BUKU PEDOMAN KARYA TULIS ILMIAH.pdf` **dihapus** (cukup satu di `referensi/pedoman/`).

**Alasan (Reason):**
Menyederhanakan root `apps/skripsi/` dengan menyatukan seluruh dokumen rujukan dan pedoman penulisan di bawah satu folder `referensi/`, serta menghapus PDF pedoman yang ganda.

- [ ] **Step 1:** Pindahkan `apps/skripsi/pedoman/` ke `apps/skripsi/referensi/pedoman/`.
- [ ] **Step 2:** Hapus file duplikat `apps/skripsi/referensi/BUKU PEDOMAN KARYA TULIS ILMIAH.pdf`.

---

### Task 4: Pembersihan `__pycache__/`, Verifikasi Build, dan Pembuatan Walkthrough

**Sebelum (Before):**
- Terdapat folder cache Python `apps/skripsi/__pycache__/` (meskipun aturan `*.tmp`, `~$*`, dan `__pycache__/` sudah ada di `apps/skripsi/.gitignore`).

**Sesudah (After):**
- Folder `apps/skripsi/__pycache__/` dan `apps/skripsi/scripts/__pycache__/` dihapus dari direktori kerja.

**Alasan (Reason):**
Membersihkan direktori kerja dari cache Python yang tersisa, lalu memastikan pipeline build PDF dan Word berjalan normal di dalam `d:\Projek\2026-07\SIGAP-TANI\apps\skripsi\`.

- [ ] **Step 1:** Hapus `apps/skripsi/__pycache__/` dan `apps/skripsi/scripts/__pycache__/`.
- [ ] **Step 2:** Jalankan `python apps/skripsi/scripts/build_docs.py` untuk memastikan `laporan.pdf`, `laporan.docx`, `[1] Revisi Aktif.pdf`, dan `[1] Revisi Aktif.docx` terbit 100% SUKSES tanpa error.
- [ ] **Step 3:** Buat dokumen walkthrough di `apps/skripsi/docs/superpowers/walkthroughs/2026-12-12-refactoring-struktur-folder-skripsi-walkthrough.md` dan perbarui log sesi di `apps/skripsi/.agents/rules/CONTEXT.md`.
