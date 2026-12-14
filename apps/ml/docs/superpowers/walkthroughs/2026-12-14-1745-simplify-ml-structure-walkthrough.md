# Walkthrough: Penyederhanaan Struktur & Pipeline `apps/ml`

**Tanggal:** 2026-12-14  
**Rujukan Plan:** [`docs/superpowers/plans/2026-12-14-1745-simplify-ml-structure.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/superpowers/plans/2026-12-14-1745-simplify-ml-structure.md)

## Ringkasan Perubahan
1. **Struktur Datar 1-Level (`apps/ml/src/`):**
   - `src/db.py`: Koneksi MySQL & pembacaan langsung via `pd.read_sql()` (`load_serangan_df`, `load_cuaca_df`, `load_latest_serangan`), menggantikan ORM `opt_models.py` dan `opt_service.py`.
   - `src/preprocessor.py`: Penggabungan OPT + cuaca, 7 prediktor input dengan lag `t-1`, dan `TimeSeriesSplit` temporal tanpa shuffle.
   - `src/trainer.py`: Pelatihan `RandomForestRegressor` dengan ruang `GridSearchCV` sesuai Bab 3 skripsi (`n_estimators`: `[100, 200, 300]`, `max_depth`: `[10, 20, None]`, `min_samples_split`: `[2, 5, 10]`), evaluasi MAE/RMSE/$R^2$, dan penyimpanan ke `saved_models/`.
   - `src/forecaster.py`: Penggabungan `ClimatologyEngine` (persistensi `saved_models/climatology.json`), `RecursiveForecaster` 1–6 bulan, *zero-threshold clamping* (`< 0.01 -> 0.0`), dan *Equal Interval Classification* dinamis $(\max - \min)/4$.
2. **REST API Minimalis (`apps/ml/main.py`):**
   - Endpoint difokuskan pada `/`, `/health`, `/api/ml/train`, `/api/ml/forecast`, dan `/api/ml/evaluation` (endpoint `/api/histori` dan `/api/master/*` dihapus karena sudah ditangani Laravel).
3. **Notebook Eksperimen & Pembersihan:**
   - Menambahkan `apps/ml/notebooks/experiment.ipynb` yang langsung mengimpor modul `src/`.
   - Menghapus direktori/file usang (`app/`, `test.py`, `data/`).
4. **Update Konteks:**
   - Memperbarui [`apps/ml/.agents/rules/CONTEXT.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/.agents/rules/CONTEXT.md) termasuk rujukan ke `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex` dan `bab3-metodologi.tex`.

## Verifikasi
- Menjalankan `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v` — seluruh test unit dan API lulus 100%.
