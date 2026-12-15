# Walkthrough: Refaktor Bab 3, Sinkronisasi Dataset, dan Integritas Sitasi

**Tanggal:** 2026-12-14 22:25 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-14-2225-refaktor-bab3-dan-sinkronisasi-data.md`  
**File yang Diubah:**
- `apps/Skripsi/chapters/bab3-metodologi.tex`
- `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`
- `apps/Skripsi/backmatter/daftar-pustaka.tex`

---

## Ringkasan Perubahan

1. **Sinkronisasi Dataset Bab 3 (`TD-002`):**
   - Narasi `Bahan` dan `Tabel Detail Dataset` (`tab:detail_dataset`) diselaraskan dengan `data lengkap.xlsx` (`Pangan 16-26`) & `Dataset_Preprocessing_Kecamatan.xlsx`: `24.682` semua komoditas $\rightarrow$ `20.782` *raw* Padi (2016–2025, 22 kec, 21 OPT, 20 var) $\rightarrow$ `20.125` seleksi 6 OPT prioritas $\rightarrow$ `6.443` agregasi bulanan per kecamatan (6 OPT, 8 var).
   - Penyebutan `luas penanganan` yang keliru pada `Bahan` dihapus dan typo `,kecamatan,` diperbaiki.
2. **Standar Tabel & Referensi Silang Bab 3 (`TD-006` + `/polije-latex-template`):**
   - Seluruh 7 `longtable` Pandoc dikonversi ke `tabularx` dengan `\setstretch{1.0}` dan `\label{tab:...}`.
   - Seluruh `\hyperref[_Ref...]` diganti menjadi `\ref{...}`, dan salah rujuk `Gambar 3. 2` diperbaiki menjadi `Tabel~\ref{tab:var_tidak_digunakan}`.
3. **Penyelarasan Arsitektur ML (`TD-003`, `TD-005`):**
   - Seluruh penyebutan `Flask` diubah menjadi `FastAPI` sesuai `apps/ml/main.py`.
   - Subbab `Pembagian Data Latih dan Uji`, `Pemodelan dan Optimasi Random Forest`, dan `Recursive Forecasting` dilengkapi dengan penjelasan *chronological split*, `TimeSeriesSplit` pada `GridSearchCV`, serta penggunaan rata-rata klimatologi historis bulanan per kecamatan (`Climatology Engine`) untuk fitur cuaca horizon ke-2 s.d. ke-6.
4. **Integritas Sitasi & Daftar Pustaka (`TD-004`):**
   - 6 sitasi teks biasa di Bab 2 (`Adisti2024`, `Tyralis2017`, `Manurung2025`) dan Bab 3 (`BBPOPT2025`, `DirektoratPerlindunganTanamanPangan2017`) dikonversi menjadi `\citep`/`\citet`.
   - `\nocite{*}` dihapus dari `backmatter/daftar-pustaka.tex` sehingga Daftar Pustaka otomatis hanya mencetak entri yang disitir di naskah.

---

## Bukti Verifikasi

- `scripts/build-and-clean.ps1` selesai dengan `exit code 0`, menghasilkan `main.pdf` (**53 halaman**).
- **Log Bab 3:** Nol *warning* `Hyper reference '_Ref...' undefined`, nol `Infinite glue shrinkage`, dan nol `Overfull \hbox` pada tabel Bab 3.
- **Daftar Pustaka:** Hanya menampilkan referensi yang disitir (2 halaman: hal. 40–41, turun dari 4 halaman sebelum `\nocite{*}` dihapus).
