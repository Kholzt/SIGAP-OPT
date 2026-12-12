# Penyesuaian Struktur Folder Skripsi Mengikuti `report-latex` (WMS) Implementation Plan

> **Waktu Pembuatan:** 2026-12-12 19:57 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menata ulang struktur direktori `apps/skripsi` agar mengikuti pola standar yang bersih seperti `D:\Projek\2026-11\Warehouse-Management-System (wms)\docs\report-latex` (`config/`, `frontmatter/`, `chapters/`, `backmatter/`, `gambar/`, `referensi/`, `scripts/`, `main.tex`, `referensi.bib`) sambil mempertahankan folder pendukung (`arsip_word/`, `data/`, `sempro/`, `docs/`) tetap di dalam `apps/skripsi/`.

**Architecture:**
1. Menghilangkan lapisan folder ekstra `naskah_latex/` dan memetakan seluruh berkas LaTeX ke sub-folder tematik di `apps/skripsi/`: `config/`, `frontmatter/`, `chapters/`, `backmatter/`, `gambar/`, dan `kode/`.
2. Mengganti nama master file `laporan.tex` $\to$ `main.tex` dan `a7-pustaka.bib` $\to$ `referensi.bib` (serta output utama `main.pdf` dan `main.docx`, tetap disinkronkan ke `arsip_word/[1] Revisi Aktif.pdf/.docx`).
3. Memperbarui path `\input` / `\include` di `main.tex`, `frontmatter/10-daftar.tex`, serta path kerja di `scripts/build_docs.py` dan `scripts/watch_docs.py`.
4. Memverifikasi kompilasi XeLaTeX 2-pass dan Pandoc DOCX sukses 100%, lalu membuat walkthrough.

**Tech Stack:** XeLaTeX, Pandoc + Citeproc, Python (`scripts/build_docs.py`, `scripts/watch_docs.py`).

## Global Constraints
- Seluruh berkas tetap berada di dalam `d:\Projek\2026-07\SIGAP-TANI\apps\skripsi\`.
- Isi teks akademis di bab-bab (`b1-bab1.tex` s.d. `b6-bab6.tex`) dan aturan format KTI Polije di preamble **tidak diubah**.
- `arsip_word/`, `data/`, `sempro/`, `docs/`, `.agents/`, `.vscode/` tetap dipertahankan.

---

### Task 1: Pemetaan Direktori & Penamaan Berkas (`naskah_latex/` $\to$ Struktur `report-latex`)

**Sebelum (Before):**
```text
apps/skripsi/
  naskah_latex/
    laporan.tex, laporan.pdf, laporan.docx, a7-pustaka.bib, apa.csl
    a0-identitas.tex, a1-database.hyphenate.tex
    a2-abstrak.tex, a3-abstract.tex, a4-persembahan.tex, a5-katapengantar.tex, a6-daftarsingkatan.tex
    a8-lampiran.tex
    b1-bab1.tex .. b6-bab6.tex
    gambar/, kode/
    untouch/ (xx-preambles.tex, xx-sampul-*.tex, xx-persetujuan-*.tex, xx-pengesahan.tex, xx-pernyataan.tex, xx-daftar.tex, xx-daftarpustaka.tex)
  arsip_word/, data/, docs/, referensi/, scripts/, sempro/
```

**Sesudah (After):**
```text
apps/skripsi/
  main.tex, main.pdf, main.docx, referensi.bib, apa.csl
  .latexmkrc
  config/
    macros.tex              (dari a0-identitas.tex)
    hyphenate.tex           (dari a1-database.hyphenate.tex)
    preamble.tex            (dari untouch/xx-preambles.tex)
  frontmatter/
    01-sampul-proposal.tex        (dari untouch/xx-sampul-proposal.tex)
    01-sampul-laporan.tex         (dari untouch/xx-sampul-laporan.tex)
    02-sampuldalam-proposal.tex   (dari untouch/xx-sampuldalam-proposal.tex)
    02-sampuldalam-laporan.tex    (dari untouch/xx-sampuldalam-laporan.tex)
    03-persetujuan-proposal.tex   (dari untouch/xx-persetujuan-proposal.tex)
    03-persetujuan-ujian.tex      (dari untouch/xx-persetujuan-ujian.tex)
    04-pengesahan.tex             (dari untouch/xx-pengesahan.tex)
    05-pernyataan.tex             (dari untouch/xx-pernyataan.tex)
    06-abstrak.tex                (dari a2-abstrak.tex)
    07-abstract.tex               (dari a3-abstract.tex)
    08-persembahan.tex            (dari a4-persembahan.tex)
    09-katapengantar.tex          (dari a5-katapengantar.tex)
    10-daftar.tex                 (dari untouch/xx-daftar.tex)
    11-daftarsingkatan.tex        (dari a6-daftarsingkatan.tex)
  chapters/
    bab1-pendahuluan.tex          (dari b1-bab1.tex)
    bab2-tinjauan-pustaka.tex     (dari b2-bab2.tex)
    bab3-metodologi.tex           (dari b3-bab3.tex)
    bab4-hasil-dan-pembahasan.tex (dari b4-bab4.tex)
    bab5-kesimpulan-dan-saran.tex (dari b5-bab5.tex)
    bab6-tutorial.tex             (dari b6-bab6.tex)
  backmatter/
    daftar-pustaka.tex            (dari untouch/xx-daftarpustaka.tex)
    lampiran.tex                  (dari a8-lampiran.tex)
  gambar/                         (dipindahkan dari naskah_latex/gambar/)
  kode/                           (dipindahkan dari naskah_latex/kode/)
  arsip_word/, data/, docs/, referensi/, scripts/, sempro/
```

**Alasan (Reason):**
Menghilangkan penamaan kode awalan `a0/b1/xx` serta folder `naskah_latex/untouch/` yang kurang intuitif, sehingga langsung sejajar dengan struktur modular `report-latex` (`config/`, `frontmatter/`, `chapters/`, `backmatter/`).

- [ ] **Step 1:** Buat folder `config/`, `frontmatter/`, `chapters/`, `backmatter/` di `apps/skripsi/`.
- [ ] **Step 2:** Pindahkan dan ganti nama seluruh berkas `.tex`, `.bib`, `.csl`, `gambar/`, dan `kode/` sesuai pemetaan di atas, lalu hapus folder kosong `naskah_latex/` (termasuk `naskah_latex/untouch/.DS_Store` dan `naskah_latex/.gitignore` yang sudah tercakup oleh `apps/skripsi/.gitignore`).

---

### Task 2: Pembaruan Path di `main.tex` dan `frontmatter/10-daftar.tex`

**Sebelum (Before — `laporan.tex`):**
```latex
\input{a0-identitas}
\input{untouch/xx-preambles}
\input{a1-database.hyphenate}
...
\include{untouch/xx-sampul-proposal}
\include{untouch/xx-sampuldalam-proposal}
\include{untouch/xx-persetujuan-proposal}
\include{untouch/xx-daftar}
\include{b1-bab1}
\include{b2-bab2}
\include{b3-bab3}
...
\include{untouch/xx-sampul-laporan}
\include{untouch/xx-sampuldalam-laporan}
\include{a2-abstrak}
\include{a3-abstract}
\include{untouch/xx-pernyataan}
\include{untouch/xx-persetujuan-ujian}
\include{untouch/xx-pengesahan}
\include{a4-persembahan}
\include{a5-katapengantar}
\include{b4-bab4}
\include{b5-bab5}
\include{b6-bab6}
\input{untouch/xx-daftarpustaka}
\input{a8-lampiran}
```

**Sesudah (After — `main.tex`):**
```latex
\input{config/macros}
\input{config/preamble}
\input{config/hyphenate}
...
\include{frontmatter/01-sampul-proposal}
\include{frontmatter/02-sampuldalam-proposal}
\include{frontmatter/03-persetujuan-proposal}
\include{frontmatter/10-daftar}
\include{chapters/bab1-pendahuluan}
\include{chapters/bab2-tinjauan-pustaka}
\include{chapters/bab3-metodologi}
...
\include{frontmatter/01-sampul-laporan}
\include{frontmatter/02-sampuldalam-laporan}
\include{frontmatter/06-abstrak}
\include{frontmatter/07-abstract}
\include{frontmatter/05-pernyataan}
\include{frontmatter/03-persetujuan-ujian}
\include{frontmatter/04-pengesahan}
\include{frontmatter/08-persembahan}
\include{frontmatter/09-katapengantar}
\include{chapters/bab4-hasil-dan-pembahasan}
\include{chapters/bab5-kesimpulan-dan-saran}
\include{chapters/bab6-tutorial}
\input{backmatter/daftar-pustaka}
\input{backmatter/lampiran}
```

**Sebelum & Sesudah (`frontmatter/10-daftar.tex` baris 15):**
- **Sebelum:** `% \input{a6-daftarsingkatan}`
- **Sesudah:** `% \input{frontmatter/11-daftarsingkatan}`

**Alasan (Reason):**
Menjaga seluruh referensi `\input` dan `\include` tetap valid setelah pemindahan folder.

- [ ] **Step 1:** Perbarui seluruh path di `apps/skripsi/main.tex` dan `apps/skripsi/frontmatter/10-daftar.tex`.

---

### Task 3: Pembaruan `scripts/build_docs.py` dan `scripts/watch_docs.py`

**Sebelum (Before — `scripts/build_docs.py`):**
```python
LATEX_DIR = ROOT_DIR / "naskah_latex"
ARSIP_DIR = ROOT_DIR / "arsip_word"
...
xelatex ... laporan.tex
src_pdf = LATEX_DIR / "laporan.pdf"
...
input_files = ["a0-identitas.tex", "b1-bab1.tex", "b2-bab2.tex", "b3-bab3.tex"]
out_docx_latex = LATEX_DIR / "laporan.docx"
bib_file = LATEX_DIR / "a7-pustaka.bib"
```

**Sesudah (After — `scripts/build_docs.py`):**
```python
LATEX_DIR = ROOT_DIR
ARSIP_DIR = ROOT_DIR / "arsip_word"
...
xelatex ... main.tex
src_pdf = LATEX_DIR / "main.pdf"
...
input_files = [
    "config/macros.tex",
    "chapters/bab1-pendahuluan.tex",
    "chapters/bab2-tinjauan-pustaka.tex",
    "chapters/bab3-metodologi.tex",
]
out_docx_latex = LATEX_DIR / "main.docx"
bib_file = LATEX_DIR / "referensi.bib"
```
Dan di `scripts/watch_docs.py`: `LATEX_DIR` memantau `config/`, `frontmatter/`, `chapters/`, `backmatter/`, `main.tex`, dan `referensi.bib` (atau `ROOT_DIR` dengan mengabaikan `arsip_word/`, `docs/`, `.agents/`).

**Alasan (Reason):**
Memastikan perintah `python apps/skripsi/scripts/build_docs.py` dan `watch_docs.py` langsung bekerja pada struktur baru.

- [ ] **Step 1:** Perbarui `apps/skripsi/scripts/build_docs.py` dan `apps/skripsi/scripts/watch_docs.py`.

---

### Task 4: Verifikasi Build & Walkthrough

- [ ] **Step 1:** Jalankan `python apps/skripsi/scripts/build_docs.py` dan pastikan `main.pdf`, `main.docx`, `arsip_word/[1] Revisi Aktif.pdf`, dan `arsip_word/[1] Revisi Aktif.docx` terbit 100% SUKSES tanpa error.
- [ ] **Step 2:** Buat dokumen walkthrough di `apps/skripsi/docs/superpowers/walkthroughs/2026-12-12-penyesuaian-struktur-latex-ala-wms-walkthrough.md` dan perbarui `apps/skripsi/.agents/rules/CONTEXT.md`.
