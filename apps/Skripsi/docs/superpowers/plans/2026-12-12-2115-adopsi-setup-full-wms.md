# Adopsi Setup Penuh WMS (`biblatex/biber`, `scripts/`, `.vscode/`) Implementation Plan

> **Waktu Pembuatan:** 2026-12-12 21:15 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengadopsi setup penuh dari `D:\Projek\2026-11\Warehouse-Management-System (wms)` ke `apps/skripsi`: migrasi Daftar Pustaka ke `biblatex + biber` (`referensi.bib`), mengadopsi aturan `preamble.tex` WMS yang relevan (hyphenation, `csquotes`, `biblatex`), mengganti seluruh isi `scripts/` dengan `build-and-clean.ps1`, `build-docx.py`, dan `watch-clean.js`, serta menyelaraskan `.vscode/settings.json` dan `.vscode/tasks.json`.

**Architecture:**
1. **Konfigurasi Bibliografi & Preamble (`config/preamble.tex`, `backmatter/daftar-pustaka.tex`):** Mengganti `natbib` + `daftar-pustaka.tex` manual menjadi `biblatex` (`backend=biber, style=authoryear, sorting=nyt, maxcitenames=2, natbib=true`) yang membaca langsung `referensi.bib`, serta menerapkan pengaturan hyphenation (`hyphenat`, `microtype`) dan `csquotes` ala WMS.
2. **Skrip Otomatisasi (`scripts/`):** Menghapus `build_docs.py`, `build_docs.ps1`, `watch_docs.py`, lalu menyalin dan menyesuaikan `build-and-clean.ps1`, `build-docx.py`, dan `watch-clean.js` dari WMS agar bekerja di `apps/skripsi/` (menggunakan `xelatex` + `biber` untuk PDF dan Pandoc untuk `main.docx` serta menyinkronkan ke `arsip_word/[1] Revisi Aktif.pdf/.docx` jika diinginkan, atau `main.pdf`/`main.docx` ala WMS).
3. **Konfigurasi Editor (`.vscode/`):** Menyelaraskan `.vscode/settings.json` (formatOnSave false untuk LaTeX, autoClean, `emeraldwalk.runonsave` ke `scripts\build-and-clean.ps1 -CleanOnly`) dan menambahkan `.vscode/tasks.json` (`Auto-Clean LaTeX on Save (Watcher)`).

**Tech Stack:** XeLaTeX, Biber (`biblatex`), Pandoc, PowerShell (`build-and-clean.ps1`), Python (`build-docx.py`), Node.js (`watch-clean.js`).

## Global Constraints
- Seluruh file tetap berada di dalam `d:\Projek\2026-07\SIGAP-TANI\apps\skripsi\`.
- Format penomoran KTI Polije, margin 4-4-3-3 cm, spasi 1.5, dan isi bab (`chapters/bab1-*.tex` s.d. `bab3-*.tex`) tetap terjaga.
- Opsi `natbib=true` wajib diaktifkan di `biblatex` agar seluruh `\citet{}` dan `\citep{}` di bab-bab tetap valid tanpa error.

---

### Task 1: Migrasi `config/preamble.tex` ke `biblatex + biber` & Aturan WMS

**Files:**
- Modify: `apps/skripsi/config/preamble.tex`

**Sebelum (Before — baris 189–191):**
```latex
% Paket untuk bibliografi menggunakan BibTeX
\usepackage[sort]{natbib}
\bibliographystyle{apalike} % Ganti dengan apalike jika menggunakan Overleaf
```

**Sesudah (After):**
```latex
% Paket untuk bibliografi menggunakan BibLaTeX + Biber (Setup WMS)
\usepackage{csquotes}
\DeclareQuoteAlias{english}{indonesian}
\usepackage[backend=biber,style=authoryear,sorting=nyt,maxcitenames=2,maxbibnames=99,giveninits=true,uniquename=false,natbib=true]{biblatex}
\DeclareLanguageMapping{indonesian}{english}
\addbibresource{referensi.bib}
\renewcommand*{\nameyeardelim}{\addcomma\space}
\DefineBibliographyStrings{english}{%
  andothers = {dkk\adddot},
  urlseen   = {diakses},
  pages     = {hal\adddot},
}
\setlength{\bibhang}{1cm}
\setlength{\bibitemsep}{14pt}
```
*(Catatan: juga memastikan `xurl` aktif dan `\urlstyle{same}` menjaga URL memakai Times New Roman seperti di WMS).*

**Alasan (Reason):**
Menggantikan daftar pustaka statis dengan `biblatex + biber` yang membaca `referensi.bib` secara otomatis, sambil menjaga kompatibilitas `\citet` / `\citep` melalui `natbib=true`.

- [ ] **Step 1:** Perbarui `apps/skripsi/config/preamble.tex` dengan konfigurasi `biblatex + biber` di atas.

---

### Task 2: Pembaruan `backmatter/daftar-pustaka.tex` ala WMS

**Files:**
- Modify: `apps/skripsi/backmatter/daftar-pustaka.tex`

**Sebelum (Before):**
```latex
%% DILARANG EDIT BAGIAN INI
\clearpage
\phantomsection
\addcontentsline{toc}{chapter}{DAFTAR PUSTAKA}
\renewcommand{\bibname}{DAFTAR PUSTAKA}
\begin{sloppypar}
\begin{thebibliography}{99}
\setlength{\itemsep}{12pt}
\setlength{\parskip}{0pt}

\bibitem[Adisti dan Razak(2024)]{Adisti_2024}
... (27 entri manual) ...
\end{thebibliography}
\end{sloppypar}
```

**Sesudah (After — identik pola WMS):**
```latex
\clearpage
\phantomsection
\addcontentsline{toc}{chapter}{DAFTAR PUSTAKA}
\begin{center}
  {\fontsize{12}{15}\selectfont\bfseries DAFTAR PUSTAKA\par}
\end{center}
\vspace{0.6cm}

% Format Daftar Pustaka POLIJE:
% - Tanpa nomor urut, diurutkan sesuai abjad nama penulis
% - Baris kedua dan seterusnya menjorok 1 cm (5 ketukan) dengan jarak 1 spasi
% - Jarak antar pustaka adalah 2 spasi
\begin{spacing}{1.0}
\printbibliography[heading=none]
\end{spacing}
```

**Alasan (Reason):**
Daftar pustaka kini digenerate otomatis oleh `biber` dari `referensi.bib`, persis seperti di WMS.

- [ ] **Step 1:** Ganti isi `apps/skripsi/backmatter/daftar-pustaka.tex` dengan `\printbibliography[heading=none]`.

---

### Task 3: Penggantian Total `scripts/` Mengikuti WMS (`build-and-clean.ps1`, `build-docx.py`, `watch-clean.js`)

**Files:**
- Delete: `apps/skripsi/scripts/build_docs.py`, `apps/skripsi/scripts/build_docs.ps1`, `apps/skripsi/scripts/watch_docs.py`
- Create: `apps/skripsi/scripts/build-and-clean.ps1`, `apps/skripsi/scripts/build-docx.py`, `apps/skripsi/scripts/watch-clean.js`

**Sebelum (Before):**
- `scripts/` berisi `build_docs.py`, `build_docs.ps1`, `watch_docs.py`.

**Sesudah (After):**
- `scripts/build-and-clean.ps1`:
  - Mendukung `-CleanOnly`.
  - Membersihkan artefak sementara LaTeX (`*.aux`, `*.log`, `*.bbl`, `*.bcf`, `*.run.xml`, dll.).
  - Menjalankan `xelatex -interaction=nonstopmode main.tex` $\to$ `biber main` $\to$ `xelatex` $\to$ `xelatex`, lalu membersihkan file sementara kembali.
  - *(Catatan keamanan: untuk pruning file `.tex` tak terpakai, seluruh `\include`/`\input` di `main.tex` termasuk `Proposal` dan `Laporan` tetap terdeteksi karena ada di `main.tex`).*
- `scripts/build-docx.py`:
  - Diadaptasi dari WMS `build-docx.py` untuk membaca `main.tex` (atau bab aktif sesuai `chapters/bab1` s.d. `bab3` + `referensi.bib` + `apa.csl` + `arsip_word/TEMPLATE.docx`) dan menghasilkan `main.docx`.
- `scripts/watch-clean.js`:
  - Disalin persis dari WMS untuk memantau perubahan `.tex` secara rekursif dan menjalankan `build-and-clean.ps1 -CleanOnly`.

**Alasan (Reason):**
Memenuhi kesepakatan desain untuk menyamakan 100% arsitektur skrip build dan watcher dengan WMS.

- [ ] **Step 1:** Hapus `build_docs.py`, `build_docs.ps1`, `watch_docs.py`.
- [ ] **Step 2:** Buat `build-and-clean.ps1`, `build-docx.py`, dan `watch-clean.js` sesuai pola WMS.

---

### Task 4: Penyelarasan `.vscode/settings.json` dan `.vscode/tasks.json` ala WMS

**Files:**
- Modify: `apps/skripsi/.vscode/settings.json`
- Create: `apps/skripsi/.vscode/tasks.json`

**Sebelum (Before — `.vscode/settings.json`):**
- Memakai recipe `build_docs_all` (`python scripts/build_docs.py`) dan belum menonaktifkan `editor.formatOnSave` untuk `[latex]`/`[tex]`, belum ada `emeraldwalk.runonsave`, dan belum ada `tasks.json`.

**Sesudah (After — identik pola WMS):**
- `.vscode/settings.json`:
  - `[latex]` & `[tex]`: `"editor.formatOnSave": false`, `"editor.defaultFormatter": null`.
  - `latex-workshop.latex.autoClean.run: "onBuilt"`, `clean.subfolder.enabled: true`, daftar `clean.fileTypes` lengkap termasuk `*.bcf`, `*.run.xml`, `*.synctex(busy)`.
  - `emeraldwalk.runonsave`: menjalankan `scripts\build-and-clean.ps1 -CleanOnly` saat `.tex` disimpan.
- `.vscode/tasks.json`:
  - Task `Auto-Clean LaTeX on Save (Watcher)` menjalankan `node scripts/watch-clean.js` dengan `runOn: "folderOpen"`.

**Alasan (Reason):**
Menyamakan pengalaman editor dan auto-clean watcher di VS Code persis seperti WMS.

- [ ] **Step 1:** Perbarui `apps/skripsi/.vscode/settings.json` dan buat `apps/skripsi/.vscode/tasks.json`.

---

### Task 5: Verifikasi Build Penuh (`build-and-clean.ps1` + `build-docx.py`) & Walkthrough

- [ ] **Step 1:** Jalankan `powershell -ExecutionPolicy Bypass -File apps/skripsi/scripts/build-and-clean.ps1` dan verifikasi `main.pdf` terbit lengkap dengan Daftar Pustaka hasil `biber` tanpa error.
- [ ] **Step 2:** Jalankan `python apps/skripsi/scripts/build-docx.py` dan verifikasi `main.docx` terbit tanpa error.
- [ ] **Step 3:** Buat dokumen walkthrough di `apps/skripsi/docs/superpowers/walkthroughs/2026-12-12-2115-adopsi-setup-full-wms-walkthrough.md` dan perbarui `apps/skripsi/.agents/rules/CONTEXT.md`.
