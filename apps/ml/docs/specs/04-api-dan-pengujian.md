# Spec 04: REST API & Rencana Pengujian

**File Terkait:** [`main.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/main.py), [`tests/`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/tests)

## 1. Kontrak REST API FastAPI (Port `8001`)

| Endpoint | Method | Request Body | Response |
|---|---|---|---|
| `/` | `GET` | — | `{ status, app, version, database_connected }` |
| `/health` | `GET` | — | `{ status: "healthy", database: true }` (`503` jika DB gagal) |
| `/api/ml/train` | `POST` | `{ tune_hyperparameters?: bool, split_year?: int }` | `{ success, message, metadata }` (`400` jika `histori_serangan` kosong) |
| `/api/ml/forecast` | `POST` | `{ kecamatan_id?: int, opt_id?: int, start_year, start_month, steps?: int, initial_lag_serangan?: float }` | `{ success, count, data: [...] }` (`400` master kosong, `404` model belum dilatih) |
| `/api/ml/evaluation` | `GET` | — | `{ success: true, trained: true, data: metadata }` atau `{ success: true, trained: false, message }` |

- Filter `kecamatan_id` dan `opt_id` pada `/api/ml/forecast` bersifat opsional (`None` = proses semua kecamatan/OPT sekaligus, lalu hitung Equal Interval di atas seluruh batch).

## 2. Rencana Pengujian

1. **Automated Unit & API Tests (`pytest apps/ml/tests/ -v`):**
   - `test_db.py`: Verifikasi keberadaan helper query DB.
   - `test_preprocessor.py`: Verifikasi *zero-filling* kontinyu `period_range`, fallback cuaca, lag `t-1`, dan split 80:20 otomatis & manual.
   - `test_trainer.py`: Verifikasi training `RandomForestRegressor`, kalkulasi `MAE/RMSE/R²`, dan simpan `.joblib`.
   - `test_forecaster.py`: Verifikasi save/load `climatology.json`, recursive 6 bulan, dan *Equal Interval Classification*.
   - `test_api.py`: Verifikasi status & payload `/health`, `/api/ml/evaluation`, `/api/ml/forecast` (single & multi-kecamatan dengan mock DB).
2. **Validasi Data Asli (`notebooks/experiment.ipynb` & `POST /api/ml/train`):**
   - Jalankan dengan MySQL aktif untuk menghasilkan `saved_models/` dan mencatat angka `MAE`, `RMSE`, `R²` riil untuk Bab 4 skripsi.
