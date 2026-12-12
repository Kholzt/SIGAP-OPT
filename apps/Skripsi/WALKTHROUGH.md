# Walkthrough Panduan Proyek Skripsi (LaTeX Polije)

Dokumen ini memuat panduan lengkap tata kelola, cara kerja, alur penulisan, dan pemeliharaan proyek naskah Skripsi/Tugas Akhir berbasis LaTeX yang disesuaikan 100% dengan standar **Buku Pedoman Karya Tulis Ilmiah Politeknik Negeri Jember (Polije)**.

---

## 1. Struktur Folder Workspace

Proyek di [`d:\Skripsi`](.) telah ditata rapi secara modular:

```text
d:\Skripsi/
├── .agents/                      # Skill AI (thesis-debugger, humanizer-id, academic-research)
├── .vscode/                      # Konfigurasi editor VS Code (auto-clean build artifacts)
│   └── settings.json
├── .gitignore                    # Filter file build (aux, log, toc, dll.) agar Git tetap bersih
├── arsip_word/                   # Arsip naskah versi DOCX sebelumnya
│   └── versions/
├── data/                         # Data tabular & GeoJSON peta spasial Bondowoso
│   ├── Batas_Desa.json
│   └── data_opt_bulanan_bersih.csv
├── naskah_latex/                 # MODUL UTAMA NASKAH SKRIPSI LATEX
│   ├── .latexmkrc                # Konfigurasi engine XeLaTeX
│   ├── laporan.tex               # File master compiler
│   ├── a0-identitas.tex          # Metadata mahasiswa, judul, pembimbing
│   ├── a1-database.hyphenate.tex # Kamus pemenggalan kata bahasa Indonesia
│   ├── a2-abstrak.tex            # Abstrak (Bahasa Indonesia)
│   ├── a3-abstract.tex           # Abstract (Bahasa Inggris)
│   ├── a6-daftarsingkatan.tex    # Daftar singkatan istilah
│   ├── a7-pustaka.bib            # Database referensi BibTeX (Mendeley)
│   ├── a8-lampiran.tex           # Lampiran dokumen & data
│   ├── b1-bab1.tex               # BAB 1 PENDAHULUAN
│   ├── b2-bab2.tex               # BAB 2 TINJAUAN PUSTAKA
│   ├── b3-bab3.tex               # BAB 3 METODE PENELITIAN
│   ├── b4-bab4.tex               # BAB 4 HASIL DAN PEMBAHASAN
│   ├── b5-bab5.tex               # BAB 5 PENUTUP (KESIMPULAN & SARAN)
│   ├── untouch/                  # Format baku Polije (preamble, sampul, lembar pengesahan, daftar)
│   ├── gambar/                   # File gambar, bagan, dan peta
│   └── laporan.pdf               # Output PDF akhir hasil compile
├── pedoman/                      # Rujukan pedoman penulisan KTI Polije
├── referensi/                    # Koleksi jurnal ilmiah & buku rujukan PDF
└── sempro/                       # Slide presentasi seminar proposal
```

---

## 2. Standar Format Naskah Polije yang Diterapkan

Seluruh tata letak dikunci di [`naskah_latex/untouch/xx-preambles.tex`](naskah_latex/untouch/xx-preambles.tex):
* **Ukuran Kertas & Margin:** Kertas A4 (80 gram), Margin Kiri: 4 cm, Atas: 4 cm, Kanan: 3 cm, Bawah: 3 cm.
* **Tipografi:** Huruf **Times New Roman** asli (TrueType Windows via `fontspec`), 12 pt untuk isi teks.
* **Spasi & Indentasi:** Spasi 1.5 baris (`\setstretch{1.5}`), paragraf pertama menjorok **1 cm** (`\setlength\parindent{1cm}`).
* **Judul Bab & Sub-Bab:**
  * Judul Bab: `BAB 1. PENDAHULUAN` (14 pt, bold, kapital, simetris di tengah).
  * Sub-Bab: `1.1 Latar Belakang` (12 pt, bold, rata kiri).
  * Anak Sub-Bab: `1.1.1 Identifikasi Masalah` (12 pt, regular, maksimal 3 digit penomoran).
* **Penomoran Halaman:**
  * Bagian awal (halaman judul s.d. daftar lampiran): Angka Romawi kecil (`i, ii, iii, ...`) di tengah bawah.
  * Bagian inti (BAB 1 ke depan): Angka Arab (`1, 2, 3, ...`) di kanan atas, kecuali halaman pertama bab di tengah bawah.
* **Daftar Isi, Gambar, & Tabel:**
  * Judul simetris di tengah atas (14 pt bold) tanpa jarak kosong ekstra terhadap batas margin atas 4 cm.

---

## 3. Alur Kerja Menulis & Meng-compile

### Mengedit Naskah
1. Cukup edit file bab yang bersangkutan:
   * Edit Bab 1 di [`naskah_latex/b1-bab1.tex`](naskah_latex/b1-bab1.tex).
   * Edit Bab 2 di [`naskah_latex/b2-bab2.tex`](naskah_latex/b2-bab2.tex).
   * Edit Bab 3 di [`naskah_latex/b3-bab3.tex`](naskah_latex/b3-bab3.tex).
   * Edit data diri/judul di [`naskah_latex/a0-identitas.tex`](naskah_latex/a0-identitas.tex).

### Meng-compile Menjadi PDF & Word DOCX Secara Otomatis
* **Mode 1 — Satu Perintah Build PDF & Word Sekaligus (Direkomendasikan):**
  Jalankan di terminal:
  ```powershell
  python scripts/build_docs.py
  # atau
  .\scripts\build_docs.ps1
  ```
  Perintah ini secara otomatis:
  1. Mengompilasi naskah LaTeX dengan XeLaTeX (2 siklus) menghasilkan [`naskah_latex/laporan.pdf`](naskah_latex/laporan.pdf) dan menyalinnya ke [`arsip_word/[1] Revisi Aktif.pdf`](arsip_word/[1] Revisi Aktif.pdf).
  2. Mengonversi bab naskah ke format Microsoft Word menggunakan Pandoc + Citeproc dengan template resmi Polije ([`arsip_word/TEMPLATE.docx`](arsip_word/TEMPLATE.docx)) menghasilkan [`arsip_word/[1] Revisi Aktif.docx`](arsip_word/[1] Revisi Aktif.docx) dan [`naskah_latex/laporan.docx`](naskah_latex/laporan.docx).
  3. Menyusun daftar pustaka bergaya **APA 7th Edition** berbahasa Indonesia dan mengaktifkan **tautan sitasi internal (link-citations)** sehingga seluruh sitasi di dalam teks Word dapat diklik untuk melompat langsung ke daftar pustaka.
  4. Membersihkan berkas sisa auxiliary LaTeX.

* **Mode 2 — Terminal Watcher PDF Saja (Otomatis Realtime saat Save):**
  Buka terminal di folder `d:\Skripsi\naskah_latex`, jalankan:
  ```powershell
  latexmk -pvc laporan.tex
  ```
  Setiap file `.tex` disimpan (`Ctrl+S`), PDF akan langsung ter-update otomatis seketika.

* **Mode 3 — Compile Manual XeLaTeX:**
  ```powershell
  cd d:\Skripsi\naskah_latex
  xelatex -interaction=nonstopmode -halt-on-error laporan.tex
  latexmk -c
  ```

---

## 4. Integrasi Sitasi Mendeley (BibTeX)

1. **Sinkronisasi / Ekspor dari Mendeley:**
   * Di Mendeley Desktop: `Tools` $\to$ `Options` $\to$ `BibTeX` $\to$ centang `Enable BibTeX syncing` $\to$ arahkan file sync ke:
     `d:\Skripsi\naskah_latex\a7-pustaka.bib`
   * Atau di Mendeley Reference Manager baru: Pilih semua paper $\to$ `Export` $\to$ pilih format `BibTeX (.bib)` $\to$ simpan ke file tersebut.
2. **Cara Sitasi di Dalam Naskah:**
   * Sitasi di dalam kurung: `\cite{Breiman2001}` $\to$ menghasilkan: *(Breiman, 2001)*.
   * Sitasi naratif: `Menurut \citet{Breiman2001}...` $\to$ menghasilkan: *Menurut Breiman (2001)...*.
3. **Format Daftar Pustaka:**
   * Sudah terkonfigurasi standar APA 7th Edition di [`naskah_latex/untouch/xx-daftarpustaka.tex`](naskah_latex/untouch/xx-daftarpustaka.tex).

---

## 5. Panduan Penggunaan Skill AI (Slash Commands)

Skill AI akademik terpasang di [`.agents/skills/`](.agents/skills). Gunakan perintah berikut langsung di chat:

| Trigger Command | Deskripsi Fungsi | Contoh Penggunaan |
| :--- | :--- | :--- |
| **`/thesis-debugger`** | Audit logika skripsi, konsistensi rumusan $\to$ metode $\to$ kesimpulan, cek celah ujian/sidang skripsi. | `/thesis-debugger audit kesesuaian b1-bab1.tex dengan metodologi b3-bab3.tex` |
| **`/humanizer-id`** | Naturalisasi teks bahasa Indonesia, hapus gaya kaku robotik/AI-slop, perbaiki ritme kalimat. | `/humanizer-id perbaiki paragraf 3 latar belakang b1-bab1.tex agar mengalir alami` |
| **`/humanizer-id-naskah-resmi`** | Standarisasi laras bahasa baku akademik formal (EYD/PUEBI). | `/humanizer-id-naskah-resmi periksa istilah teknis di b2-bab2.tex` |
| **`/academic-paper-reviewer`** | Simulasi review kritis ala dosen penguji / reviewer jurnal bereputasi. | `/academic-paper-reviewer evaluasi keabsahan metrik evaluasi di b3-bab3.tex` |
| **`/academic-paper`** | Asisten drafting artikel ilmiah / manuskrip publikasi berbasis argumen. | `/academic-paper susun draf artikel jurnal dari bab 1 dan bab 3` |
| **`/deep-research`** | Riset literatur mendalam berbasis bukti ilmiah dan cross-source synthesis. | `/deep-research cari studi terkini tentang recursive forecasting OPT padi` |

---

## 6. Alur Kerja Git & GitHub

Repository lokal telah diinisialisasi pada branch `main`.

### Menghubungkan & Mengunggah ke GitHub:
1. Buat repository baru di [GitHub](https://github.com/new) (kosong, tanpa template README).
2. Jalankan di terminal:
   ```powershell
   cd d:\Skripsi
   git remote add origin https://github.com/<USERNAME>/<NAMA-REPO>.git
   git push -u origin main
   ```

### Alur Commit Rutin Saat Mengerjakan Bab Baru:
```powershell
cd d:\Skripsi
git add naskah_latex/
git commit -m "Update isi BAB 3: penambahan diagram alur sistem"
git push
```
*(File sampah `.aux`, `.log`, `.synctex.gz` otomatis diabaikan dan tidak akan masuk ke Git).*
