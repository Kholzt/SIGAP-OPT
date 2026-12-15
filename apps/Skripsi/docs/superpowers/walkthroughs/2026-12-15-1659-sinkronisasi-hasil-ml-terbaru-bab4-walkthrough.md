# Walkthrough: Sinkronisasi Bab 4–5 & Abstrak dengan Hasil Evaluasi ML Terbaru

**Tanggal:** 2026-12-15 16:59 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-15-1659-sinkronisasi-hasil-ml-terbaru-bab4.md`  
**File yang Diubah:** `bab4-hasil-dan-pembahasan.tex`, `bab5-kesimpulan-dan-saran.tex`, `06-abstrak.tex`, `07-abstract.tex`

---

## Ringkasan Perubahan

1. **Sinkronisasi Model & Evaluasi (`bab4`, `bab5`, `06-abstrak`, `07-abstract`):**
   - Menyelaraskan metrik final `RandomForestRegressor` 7 fitur: `MAE = 0,3228 ha`, `RMSE = 0,5825 ha`, `R² = 0,1400`, ditambah Tahap 5 (`criterion='poisson'`) dan Tahap 6 (*window* latih `2021–2023`).
   - Memperbarui Tabel Evaluasi Per-OPT dengan nama OPT (`Blas`, `HDB`, `PBP`, `Tikus Sawah`, `Tungro`, `WBC`), *Feature Importances* (`lag_serangan = 69,51%`), dan Uji Pengaruh Variabel Hujan.
   - Menambahkan Tabel `tab:backtest_2025` dan Gambar `gambar/backtest-recursive-2025.png` (*backtest* Jan–Jun 2025, `MAE = 0,4556 ha`, `RMSE = 0,8372 ha`) serta pembahasan batas alami karakteristik data dan saran *Two-Stage Hurdle*.
   - Menjadikan penjelasan kualitas data pada Subbab `4.3` bersifat konseptual (tanpa `sigap_opt` maupun nama tabel basis data).

---

## Bukti Verifikasi

- `scripts/build-and-clean.ps1` selesai dengan `exit code 0`, menghasilkan `main.pdf` (**73 halaman**) tanpa *Overfull* di Bab 4 dan tanpa *undefined reference*.
