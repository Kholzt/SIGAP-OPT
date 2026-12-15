# Walkthrough: Pemulihan Isi Bab 2 yang Hilang (Subbab LPHP & Simbol Matematika)

**Tanggal:** 2026-12-14 22:05 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-14-2205-pemulihan-subbab-bab2-yang-hilang.md`  
**File yang Diubah:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`

---

## Ringkasan Perubahan yang Dilaksanakan

1. **Standardisasi Persamaan `2.1`–`2.6` (`bab2-tinjauan-pustaka.tex`):**
   - Mengubah Persamaan `2.1` (`t_j`), `2.2` (`S_t`), `2.3` (`p_j`), `2.4` (`S_p`), `2.5` (`Rp_j`), dan `2.6` (`SRp`) dari teks Pandoc (`....... 2. 1`) ke lingkungan `\begin{equation}\tag{2.x}\label{eq:...}\end{equation}` yang seragam dengan Persamaan `2.11`–`2.14`.
2. **Pemulihan Tabel `KRp`, Subbab `2.5.4` (`F`), dan Subbab `2.5.5` (`KtpRpF`):**
   - Mengganti teks *caption* yatim `Tabel 2. 3 Klasifikasi Rasio Puso (KRp)` dengan tabel `tabularx` resmi `\label{tab:krp}`.
   - Memulihkan `\subsection{Frekuensi Serangan (F)}` beserta Persamaan `(2.7)` (`\label{eq:fj}`), Persamaan `(2.8)` (`\label{eq:sf}`), keterangan variabel, dan tabel `tabularx` `\label{tab:kf}`.
   - Memulihkan `\subsection{Penentuan Kategori Daerah Serangan (Status Endemis)}` beserta Persamaan `(2.9)` (`\label{eq:ktprpf}`), Persamaan `(2.10)` (`\label{eq:sktprpf}`), dan pengantar menuju `Tabel~\ref{tab:status_endemis}`.
3. **Pemulihan Simbol Matematika yang Hilang pada Subbab `2.7`:**
   - Memperbaiki string `($, $, $, dan $)` menjadi `($t_j$, $p_j$, $Rp_j$, dan $F_j$)` serta mengarahkan rujukan persamaan ke `\eqref{eq:st}`, `\eqref{eq:sp}`, `\eqref{eq:srp}`, dan `\eqref{eq:sf}`.
4. **Pertahanan Perubahan Sebelumnya:**
   - Penggabungan Subbab `2.7 Equal Interval Classification`, sitasi `\citep`/`\citet`, `xltabular` *State of the Art*, dan paragraf penjelas alur paralel di akhir Bab 2 tetap dipertahankan utuh.

---

## Bukti Verifikasi

- **Kompilasi PDF (`scripts/build-and-clean.ps1`):** `exit code 0` — menghasilkan `main.pdf` (**56 halaman**).
- **Verifikasi Ekstraksi `main.pdf` (hal. 17–23):**
  - `2.5.1 Rata-rata Luas Serangan Terkena (T)` $\rightarrow$ `Tabel 2.1`
  - `2.5.2 Rata-rata Luas Serangan Puso (P)` $\rightarrow$ `Tabel 2.2`
  - `2.5.3 Rasio Puso (Rp)` $\rightarrow$ `Tabel 2.3 Klasifikasi Rasio Puso (KRp)`
  - `2.5.4 Frekuensi Serangan (F)` $\rightarrow$ `Tabel 2.4 Klasifikasi Frekuensi Serangan (KF)`
  - `2.5.5 Penentuan Kategori Daerah Serangan (Status Endemis)` $\rightarrow$ `Tabel 2.5 Klasifikasi Kategori Daerah Serangan (Status Endemis)`
  - `2.7 Equal Interval Classification (Kisaran Sama)` $\rightarrow$ tidak ditemukan `??` maupun `($` rusak di Bab 2.
