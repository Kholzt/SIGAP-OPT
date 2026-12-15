# Walkthrough: Penulisan Bab 4 (Hasil dan Pembahasan Berbasis Modul ML)

**Tanggal:** 2026-12-15 12:22 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-15-1222-penulisan-bab4-hasil-modul-ml.md`  
**File yang Diubah:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`

---

## Ringkasan Perubahan

1. **Penyelarasan Urutan Bab 4 dengan Bab 3 (`3.3.3`–`3.3.10`):**
   - `4.1 Hasil Pengumpulan dan Pengolahan Data`: alur penyaringan `24.682` $\rightarrow$ `20.782` $\rightarrow$ `20.125` $\rightarrow$ `6.443`, penerapan *in-memory zero-filling* pada kombinasi 22 kecamatan $\times$ 6 OPT, dan pembentukan fitur *lag* ($t-1$) hingga menghasilkan **`15.708` baris fitur**.
   - `4.2 Hasil Implementasi Model Random Forest`: Tabel `tab:ringkasan_split` (`2016–2023`: `12.540` baris, nol `67,0%`, rata-rata `0,611 ha`, maks `51,90 ha`; `2024–2025`: `3.168` baris, nol `65,7%`, rata-rata `0,278 ha`, maks `9,60 ha`), pembahasan temuan *distribution shift* + *overfitting* yang diatasi lewat regularisasi (`max_depth=5`, `min_samples_leaf=5`), serta *recursive forecasting* 6 bulan memakai *Climatology Engine*.
   - `4.3 Analisis Hasil Prediksi`: Tabel `tab:skenario_training` (perbandingan 3 skenario dengan `GridSearch v2` terpilih: `MAE = 0,3289 ha`, `RMSE = 0,6237 ha`, `R² = 0,0139`), penjelasan jujur mengenai $R^2$ positif kecil pada data ~66% nol, klasifikasi 4 kelas risiko via *Equal Interval Classification*, dan Tabel `tab:feature_importance` (`lag_serangan` `75,31%`).
   - `4.4`, `4.5`, `4.6`: implementasi FastAPI (`/train`, `/forecast`, `/health`) dan penanda eksplisit `[Menunggu hasil ...]` di PDF untuk Status Endemis LPHP, tangkapan layar Web GIS, serta hasil *Black Box Testing* dan UAT.
2. **Standar `/polije-latex-template`:** Seluruh tabel memakai `tabularx` penuh `\textwidth`, `\setstretch{1.0}`, caption rata kiri di atas, dan tanpa *bullet list*.

---

## Bukti Verifikasi

- `main.tex` diubah sementara ke mode `Laporan` dan dikompilasi dengan `scripts/build-and-clean.ps1` $\rightarrow$ `exit code 0`, menghasilkan `main.pdf` (**70 halaman**, Bab 4 ter-render rapi pada halaman isi 40–44) tanpa *undefined reference*.
- Setelah verifikasi, `main.tex` dikembalikan ke mode `Proposal`.
