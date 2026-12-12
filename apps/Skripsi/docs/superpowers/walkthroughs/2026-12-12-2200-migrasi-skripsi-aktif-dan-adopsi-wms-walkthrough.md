# Walkthrough: Migrasi Isi `Skripsi Aktif - Prediksi 6 Bulan.docx` & Adopsi Setup Penuh WMS

> **Tanggal:** 2026-12-12 22:00 WIB  
> **Rencana Terkait:**
> - [`2026-12-12-2115-adopsi-setup-full-wms.md`](../plans/2026-12-12-2115-adopsi-setup-full-wms.md)
> - [`2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md`](../plans/2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md)

---

## 1. Perubahan yang Dilakukan

1. **Penggantian Isi Naskah dari `arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx`:**
   - Mengonversi `Skripsi Aktif - Prediksi  6 Bulan.docx` via Pandoc dan memetakan Bab 1, Bab 2, serta Bab 3 ke [`chapters/bab1-pendahuluan.tex`](../../chapters/bab1-pendahuluan.tex), [`chapters/bab2-tinjauan-pustaka.tex`](../../chapters/bab2-tinjauan-pustaka.tex), dan [`chapters/bab3-metodologi.tex`](../../chapters/bab3-metodologi.tex).
   - Menyesuaikan struktur heading (`\chapter`, `\section`, `\subsection`, `\subsubsection`), daftar berjenjang `enumerate`, path gambar `gambar/image*.png`, serta simbol matematika/subscript agar kompatibel dengan `main.tex` dan XeLaTeX.

2. **Pembersihan `docs/superpowers/` (Sisakan Performatan & Arsip Konsep):**
   - Menghapus 5 berkas plan dan 4 berkas walkthrough perubahan isi sebelumnya (`revisi-menyeluruh`, `data-processing-dual-output`, `humanisasi`, `penyederhanaan-diksi`, `rencana-ringkasan-seluruh-jurnal`).
   - Menyisakan dokumen performatan/tata letak/struktur (`pedoman-kti`, `eliminasi-longtable`, `standardisasi-tabel-fullwidth`, `halaman-31`, `refactoring-struktur-folder`, `penyesuaian-struktur-latex-ala-wms`, `adopsi-setup-full-wms`, `migrasi-skripsi-aktif-dan-pembersihan-docs`).
   - Seluruh poin penting (alur 2 output paralel, alasan berbasis data `Luas Puso >99%` nol, *in-memory Cartesian grid*, *Perfect Prognosis* vs *Monthly Climatology*, 27 referensi, dan standar gaya bahasa vokasi WMS) telah diarsipkan di Bagian 1 [`2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md`](../plans/2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md).

3. **Adopsi Setup Penuh WMS (`biblatex + biber`, `scripts/`, `.vscode/`):**
   - [`config/preamble.tex`](../../config/preamble.tex) & [`backmatter/daftar-pustaka.tex`](../../backmatter/daftar-pustaka.tex): Bermigrasi ke `biblatex` (`backend=biber, style=authoryear, natbib=true`) membaca `referensi.bib` dengan `\nocite{*}` dan `\printbibliography[heading=none]`.
   - `scripts/`: Mengganti `build_docs.py`, `build_docs.ps1`, `watch_docs.py` dengan [`build-and-clean.ps1`](../../scripts/build-and-clean.ps1), [`build-docx.py`](../../scripts/build-docx.py), dan [`watch-clean.js`](../../scripts/watch-clean.js).
   - `.vscode/`: Menyelaraskan [`settings.json`](../../.vscode/settings.json) dan menambahkan [`tasks.json`](../../.vscode/tasks.json) (`Auto-Clean LaTeX on Save (Watcher)`).

---

## 2. Bukti Verifikasi Build

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File apps/skripsi/scripts/build-and-clean.ps1
python apps/skripsi/scripts/build-docx.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (`xelatex` + `biber`):** SUKSES — `main.pdf` terbit **57 halaman**, disinkronkan ke `arsip_word/[1] Revisi Aktif.pdf`, dan 17 file auxiliary dibersihkan otomatis.
- **Word (`build-docx.py`):** SUKSES — `main.docx` (**3.762.057 bytes**) terbit dan disinkronkan ke `arsip_word/[1] Revisi Aktif.docx`.
