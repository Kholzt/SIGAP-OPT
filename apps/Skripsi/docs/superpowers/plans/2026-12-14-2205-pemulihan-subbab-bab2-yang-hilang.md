# Rencana Pemulihan Isi Bab 2 yang Hilang (Subbab LPHP & Simbol Matematika)

**Tanggal:** 2026-12-14 22:05 WIB  
**Target File:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`  
**Tujuan:** Memulihkan bagian Bab 2 yang terpotong/hilang dibandingkan `arsip_word/versions/Skripsi Aktif.pdf` (Tabel KRp, Subbab 2.5.4 Frekuensi Serangan $F$ + Tabel KF, Subbab 2.5.5 Penentuan Kategori Daerah Serangan $KtpRpF$, serta simbol matematika kosong pada Subbab 2.7), sambil tetap mempertahankan seluruh perbaikan dari rencana sebelumnya (penggabungan Subbab 2.7, sitasi `\citep`/`\citet`, tabel `tabularx`/`xltabular`, dan paragraf alur paralel di akhir Bab 2).

---

## Perubahan yang Direncanakan

### Perubahan 1 — Merapikan Persamaan 2.1 dan 2.2 (Subbab 2.5.1)
**Lokasi:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex` (L204–228)

- **Sebelum (Before):**
```latex
\\(t_{j} = \frac{1}{m}\sum_{i=1}^{m} T_{ij}\)

2. 1
```
dan
```latex
\(S_{t}\  = \frac{1}{3}Maks(T)\)...............................................

2. 2
```
- **Sesudah (After):**
```latex
\begin{equation}
t_{j} = \frac{1}{m}\sum_{i=1}^{m} T_{ij}
\tag{2.1}\label{eq:tj}
\end{equation}
```
dan
```latex
\begin{equation}
S_{t} = \frac{1}{3}\text{Maks}(T)
\tag{2.2}\label{eq:st}
\end{equation}
```
- **Alasan (Reason):** Menghilangkan artefak titik-titik Pandoc dan nomor persamaan manual agar konsisten dengan Persamaan `(2.11)`–`(2.14)` sesuai aturan `/polije-latex-template`.

---

### Perubahan 2 — Merapikan Persamaan 2.3 dan 2.4 (Subbab 2.5.2)
**Lokasi:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex` (L267–292)

- **Sebelum (Before):**
```latex
\(p_{j} = \ \frac{1}{m}\sum_{i = 1}^{m}P_{ij}\)..........................................

2. 3
```
dan
```latex
\(S_{p}\  = \frac{1}{3}Maks(P)\)......................................................

2. 4
```
- **Sesudah (After):**
```latex
\begin{equation}
p_{j} = \frac{1}{m}\sum_{i=1}^{m} P_{ij}
\tag{2.3}\label{eq:pj}
\end{equation}
```
dan
```latex
\begin{equation}
S_{p} = \frac{1}{3}\text{Maks}(P)
\tag{2.4}\label{eq:sp}
\end{equation}
```
- **Alasan (Reason):** Menyeragamkan format persamaan matematika dengan lingkungan `equation` LaTeX yang bersih.

---

### Perubahan 3 — Merapikan Persamaan 2.5–2.6 dan Memulihkan Tabel KRp, Subbab 2.5.4 ($F$), serta Subbab 2.5.5 ($KtpRpF$)
**Lokasi:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex` (L330–370)

- **Sebelum (Before):**
```latex
\({Rp}_{j}\  = \frac{p_{j}}{t_{j}}\)..................................................

2. 5
```
dan
```latex
\(SRp\  = \frac{1}{3}Maks(Rp)\)..........................................

2. 6
```
serta
```latex
Berdasarkan nilai interval tersebut, klasifikasi rasio puso dibagi
menjadi empat kelas, yaitu tidak ada serangan, rendah, menengah, dan
tinggi sebagaimana disajikan pada Tabel~\ref{tab:krp}.

Tabel 2. 3 Klasifikasi
Rasio Puso (KRp)
```
- **Sesudah (After):**
  1. Persamaan `2.5` dan `2.6` diubah menjadi `\begin{equation}...\tag{2.5}\label{eq:rp}\end{equation}` dan `\begin{equation}...\tag{2.6}\label{eq:srp}\end{equation}`.
  2. Teks yatim `Tabel 2. 3 Klasifikasi Rasio Puso (KRp)` diganti dengan tabel `tabularx` resmi `\label{tab:krp}` (`Klasifikasi Rasio Puso (KRp)`).
  3. Dipulihkan `\subsection{Frekuensi Serangan (F)}\label{frekuensi-serangan-f}` lengkap dengan Persamaan `(2.7)` (`F_j = \sum_{i=1}^{m} I(T_{ij} > 0)`), Persamaan `(2.8)` (`S_F = \frac{1}{3}\text{Maks}(F)`), keterangan variabel, serta tabel `tabularx` `\label{tab:kf}` (`Klasifikasi Frekuensi Serangan (KF)`).
  4. Dipulihkan `\subsection{Penentuan Kategori Daerah Serangan (Status Endemis)}\label{penentuan-kategori-daerah-serangan}` lengkap dengan narasi penggabungan 4 kelas indikator, Persamaan `(2.9)` (`KtpRpF_j = Kt_j + Kp_j + KRp_j + KF_j`), Persamaan `(2.10)` (`S_{KtpRpF} = \frac{1}{3} \cdot 12`), serta pengantar menuju `Tabel~\ref{tab:status_endemis}` yang sudah ada.
- **Alasan (Reason):** Memulihkan bagian landasan matematis LPHP dari `Skripsi Aktif.pdf` (hal. 13–15) yang terpotong saat refaktor sebelumnya, sekaligus memperbaiki rujukan `\ref{tab:krp}` yang sebelumnya *undefined*.

---

### Perubahan 4 — Memulihkan Simbol Matematika yang Hilang pada Subbab 2.7
**Lokasi:** `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex` (L426)

- **Sebelum (Before):**
```latex
    \item \textbf{Penentuan Status Endemis (Metode LPHP):} Panjang selang dihitung berdasarkan nilai maksimum teoritis setiap indikator ($, $, $, dan $) sesuai Petunjuk Teknis LPHP \citep{DirektoratPerlindunganTanamanPangan2017}, sebagaimana ditunjukkan pada Persamaan 2.5, sehingga kelas tidak dipengaruhi distribusi data aktual di lapangan; dan
```
- **Sesudah (After):**
```latex
    \item \textbf{Penentuan Status Endemis (Metode LPHP):} Panjang selang dihitung berdasarkan nilai maksimum setiap indikator ($t_j$, $p_j$, $Rp_j$, dan $F_j$) sesuai Petunjuk Teknis LPHP \citep{DirektoratPerlindunganTanamanPangan2017}, sebagaimana ditunjukkan pada Persamaan~\eqref{eq:st}, \eqref{eq:sp}, \eqref{eq:srp}, dan \eqref{eq:sf}, sehingga kelas tidak dipengaruhi sebaran distribusi acak; dan
```
- **Alasan (Reason):** Memperbaiki simbol matematika kosong `($, $, $, dan $)` akibat kegagalan substitusi pada eksekusi sebelumnya dan menghubungkan rujukan persamaan ke label LaTeX yang benar.

---

## Verifikasi Setelah Persetujuan
1. Jalankan `powershell -ExecutionPolicy Bypass -File scripts/build-and-clean.ps1` di `apps/Skripsi`.
2. Pastikan kompilasi XeLaTeX + Biber berhasil (`exit code 0`), tidak ada `undefined reference` untuk `tab:krp`, `tab:kf`, `tab:status_endemis`, maupun `eq:*`, dan seluruh isi Bab 2 lengkap.
3. Buat walkthrough di `apps/Skripsi/docs/superpowers/walkthroughs/` dan perbarui `apps/Skripsi/.agents/rules/CONTEXT.md`.
