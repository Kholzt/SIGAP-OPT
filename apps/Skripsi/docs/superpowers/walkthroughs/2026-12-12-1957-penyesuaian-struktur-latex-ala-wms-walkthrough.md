# Walkthrough: Penyesuaian Struktur Folder Skripsi Mengikuti `report-latex` (WMS)

> **Tanggal:** 2026-12-12 19:57 WIB  
> **Rencana Terkait:** [`2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md`](../plans/2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md)  
> **Lokasi:** Tetap di dalam `d:\Projek\2026-07\SIGAP-TANI\apps\skripsi\`

---

## 1. Struktur Baru yang Diterapkan

Seluruh berkas LaTeX dari `naskah_latex/` kini ditata langsung di `apps/skripsi/` mengikuti struktur `report-latex`:

- **Root (`apps/skripsi/`):** `main.tex`, `main.pdf`, `main.docx`, `referensi.bib`, `apa.csl`, `.latexmkrc`
- **`config/`:** `macros.tex` (sebelumnya `a0-identitas.tex`), `hyphenate.tex` (`a1-database.hyphenate.tex`), `preamble.tex` (`untouch/xx-preambles.tex`)
- **`frontmatter/`:** `01-sampul-proposal.tex`, `01-sampul-laporan.tex`, `02-sampuldalam-proposal.tex`, `02-sampuldalam-laporan.tex`, `03-persetujuan-proposal.tex`, `03-persetujuan-ujian.tex`, `04-pengesahan.tex`, `05-pernyataan.tex`, `06-abstrak.tex`, `07-abstract.tex`, `08-persembahan.tex`, `09-katapengantar.tex`, `10-daftar.tex`, `11-daftarsingkatan.tex`
- **`chapters/`:** `bab1-pendahuluan.tex` s.d. `bab6-tutorial.tex`
- **`backmatter/`:** `daftar-pustaka.tex`, `lampiran.tex`
- **`gambar/` & `kode/`:** Dipindahkan dari `naskah_latex/`; folder `naskah_latex/` dihapus.
- **Folder Pendukung Tetap Utuh:** `arsip_word/`, `data/`, `docs/`, `referensi/`, `scripts/`, `sempro/`.

---

## 2. Pembaruan Konfigurasi & Skrip

- [`main.tex`](../../main.tex) dan [`frontmatter/10-daftar.tex`](../../frontmatter/10-daftar.tex): Seluruh `\input` dan `\include` diperbarui ke `config/*`, `frontmatter/*`, `chapters/*`, dan `backmatter/*`.
- [`scripts/build_docs.py`](../../scripts/build_docs.py): `LATEX_DIR` diubah ke `ROOT_DIR`, kompilasi target ke `main.tex` / `main.pdf` / `main.docx`, bibliografi ke `referensi.bib`, dan input Pandoc ke `config/macros.tex` serta `chapters/bab1-pendahuluan.tex` s.d. `bab3-metodologi.tex`.
- [`scripts/watch_docs.py`](../../scripts/watch_docs.py): Memantau perubahan `.tex` dan `.bib` di `ROOT_DIR` dengan mengabaikan `arsip_word`, `docs`, `.agents`, `referensi`, `data`, `sempro`.

---

## 3. Bukti Verifikasi Build (`scripts/build_docs.py`)

```powershell
python apps/skripsi/scripts/build_docs.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (XeLaTeX 2-pass):** SUKSES — `main.pdf` (`4.587.012 bytes`), disinkronkan ke `arsip_word/[1] Revisi Aktif.pdf`, serta otomatis membersihkan 14 file auxiliary LaTeX.
- **Word (Pandoc + Citeproc):** SUKSES — `3.768.330 bytes`, terbit di `arsip_word/[1] Revisi Aktif.docx` dan disinkronkan ke `main.docx`.
