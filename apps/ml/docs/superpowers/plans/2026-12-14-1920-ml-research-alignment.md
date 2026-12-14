# ML Research Alignment (Bab 3 Skripsi) Implementation Plan

> **Status:** Completed & Verified (12 passed in `pytest apps/ml/tests/ -v`)

**Goal:** Menyelaraskan alur preprocessing, penggabungan cuaca, pembagian data 80:20, dan fleksibilitas endpoint forecast di `apps/ml` dengan tahapan penelitian Bab 3 naskah skripsi (`apps/Skripsi/chapters/bab3-metodologi.tex`).

**Architecture:** Menjaga proses *data cleaning* tetap di admin web (`apps/web`), sementara `apps/ml` melakukan *in-memory continuous zero-filling* (`pd.period_range`), penggabungan cuaca per `(tahun, bulan, kecamatan_id)` dengan fallback rata-rata historis, split kronologis 80:20, serta inferensi step-1 menggunakan cuaca aktual `t-1` dan step 2–6 menggunakan rata-rata historis bulanan.

**Tech Stack:** Python 3.10+, FastAPI, Pandas, Scikit-learn, SQLAlchemy (`pd.read_sql`), Pytest.

---

## Ringkasan Perubahan (Before → After)

| Berkas | Sebelum | Sesudah | Alasan |
|---|---|---|---|
| `src/db.py` | Hanya `load_latest_serangan` untuk 1 pasangan `(kecamatan_id, opt_id)` | Tambah `load_master_ids()`, `load_latest_serangan_map()`, `load_latest_cuaca_map()` | Mendukung filter opsional `kecamatan_id`/`opt_id` dan cuaca `t-1` dalam 1 query batch (bebas N+1). |
| `src/preprocessor.py` | Tidak mengisi bulan tanpa serangan; missing weather diisi `0.0`; `split_train_test` fixed `split_year=2024` | Grid kontinyu `pd.period_range` isi `0.0`; missing weather fallback rata-rata historis `(kecamatan_id, bulan)`; `split_train_test` otomatis 80:20 kronologis | Menjaga akurasi lag `t-1`, mencegah bias kekeringan palsu saat cuaca kosong, dan menjaga rasio 80:20 saat data bertambah. |
| `src/forecaster.py` | Step 1–6 seluruhnya pakai rata-rata historis `curr_month` | Step 1 pakai cuaca aktual `t-1` dari DB (fallback historis), step 2–6 pakai rata-rata historis `prev_month` | Menyelaraskan fitur `lag_curah_hujan` dan `lag_hari_hujan` (`t-1`) antara training dan inferensi. |
| `main.py` | `kecamatan_id` & `opt_id` wajib diisi pada `/api/ml/forecast` | `kecamatan_id` & `opt_id` opsional (`None` = semua), klasifikasi Equal Interval $(\max - \min)/4$ dihitung atas seluruh hasil | Satu endpoint melayani grafik tren 1 kecamatan maupun peta tematik GIS seluruh kecamatan. |

---

### Task 1: Tambah Batch DB Helpers di `src/db.py`
**Files:** `apps/ml/src/db.py`, `apps/ml/src/__init__.py`
- [x] **Step 1:** Tambahkan `load_master_ids()`, `load_latest_serangan_map(tahun, bulan)`, dan `load_latest_cuaca_map(tahun, bulan)` di `src/db.py`.
- [x] **Step 2:** Ekspor helper baru di `src/__init__.py`.

### Task 2: Zero-Filling Kontinyu, Fallback Cuaca, & Split 80:20 di `src/preprocessor.py`
**Files:** `apps/ml/src/preprocessor.py`, `apps/ml/tests/test_preprocessor.py`
- [x] **Step 1:** Bentuk grid kontinyu `pd.period_range(min_period, max_period, freq='M')` × semua `kecamatan_id` × semua `opt_id`, isi `jumlah_serangan` kosong dengan `0.0`.
- [x] **Step 2:** Gabungkan `df_cuaca` berdasarkan `["tahun", "bulan", "kecamatan_id"]` dengan fallback rata-rata historis `(kecamatan_id, bulan)`.
- [x] **Step 3:** Perbarui `split_train_test(df_features, train_ratio=0.8, split_year=None)` agar menghitung cutoff 80:20 otomatis berdasarkan urutan periode `(tahun, bulan)` unik.
- [x] **Step 4:** Tambahkan unit test `test_build_feature_matrix_zero_fills_gaps_and_weather_fallback` dan `test_time_series_split_auto_80_20`.

### Task 3: Step-1 Actual Weather & Filter Opsional Forecast di `src/forecaster.py` & `main.py`
**Files:** `apps/ml/src/forecaster.py`, `apps/ml/main.py`, `apps/ml/tests/test_api.py`
- [x] **Step 1:** Tambahkan parameter `initial_weather` di `RecursiveForecaster.forecast()` dan gunakan `prev_month` untuk lag cuaca.
- [x] **Step 2:** Jadikan `kecamatan_id` dan `opt_id` opsional di `ForecastRequest` pada `main.py`, lalu hitung Equal Interval $(\max - \min)/4$ pada batch hasil prediksi.
- [x] **Step 3:** Tambahkan `test_api_forecast_optional_all_kecamatan` di `tests/test_api.py`.

### Task 4: Verifikasi & Update Konteks
- [x] **Step 1:** Jalankan `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v` → **12 passed**.
- [x] **Step 2:** Perbarui `apps/ml/.agents/rules/CONTEXT.md`.
