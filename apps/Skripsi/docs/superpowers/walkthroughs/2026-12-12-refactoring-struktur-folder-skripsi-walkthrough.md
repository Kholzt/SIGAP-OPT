# Walkthrough: Refactoring Struktur Folder `apps/skripsi`

> **Tanggal:** 2026-12-12  
> **Rencana Terkait:** [`2026-12-12-refactoring-struktur-folder-skripsi.md`](../plans/2026-12-12-refactoring-struktur-folder-skripsi.md)  
> **Lokasi:** Tetap di dalam `d:\Projek\2026-07\SIGAP-TANI\apps\skripsi\`

---

## 1. Ringkasan Perubahan yang Dilakukan

1. **Pembersihan Sampah MS Word & Pengarsipan Berkas Lama (`arsip_word/`)**
   - Menghapus **47 file sementara/lock MS Word** (`~WRL*.tmp` dan `~$*.docx`) di `arsip_word/versions/` (membebaskan **226.525.166 bytes / ~216 MB**).
   - Memindahkan berkas lama (`Skripsi Latex.pdf`, `Skripsi Latex.tex`, `[1] Revisi Aktif.tex`, `[1] Revisi Aktif.synctex.gz`) dari `arsip_word/` ke `arsip_word/versions/`.
   - Isi `arsip_word/` kini bersih: hanya `[1] Revisi Aktif.docx`, `[1] Revisi Aktif.pdf`, `TEMPLATE.docx`, `SURAT VALIDASI.docx`, `Analisis Multivariant Paddy.docx`, dan `versions/`.

2. **Penghapusan Duplikat & File Usang (`naskah_latex/`)**
   - Memverifikasi bahwa seluruh 16 berkas di `naskah_latex/media/` sudah tersedia di `naskah_latex/gambar/` dan tidak dirujuk oleh `.tex` mana pun (`0` file hilang).
   - Menghapus folder `naskah_latex/media/`, berkas log `naskah_latex/out.txt` (69.894 bytes), dan skrip lama `naskah_latex/compile.sh` (26.818 bytes).

3. **Penyatuan Folder Pedoman (`referensi/pedoman/`)**
   - Memindahkan folder `apps/skripsi/pedoman/` ke `apps/skripsi/referensi/pedoman/`.
   - Menghapus salinan ganda `apps/skripsi/referensi/BUKU PEDOMAN KARYA TULIS ILMIAH.pdf` (1.433.924 bytes).

4. **Pembersihan Cache Python**
   - Menghapus `apps/skripsi/__pycache__/` dan `apps/skripsi/scripts/__pycache__/`.
   - Aturan ignore untuk `*.tmp`, `~$*`, dan `__pycache__/` dipastikan sudah aktif di `apps/skripsi/.gitignore`.

---

## 2. Bukti Verifikasi Build (`scripts/build_docs.py`)

Setelah seluruh refactoring struktur selesai, kompilasi penuh dijalankan dengan perintah:

```powershell
python apps/skripsi/scripts/build_docs.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (XeLaTeX 2-pass):** SUKSES — `4.587.011 bytes`, disinkronkan ke `arsip_word/[1] Revisi Aktif.pdf`, serta otomatis membersihkan 13 file auxiliary LaTeX.
- **Word (Pandoc + Citeproc):** SUKSES — `3.768.340 bytes`, terbit di `arsip_word/[1] Revisi Aktif.docx` dan disinkronkan ke `naskah_latex/laporan.docx`.
