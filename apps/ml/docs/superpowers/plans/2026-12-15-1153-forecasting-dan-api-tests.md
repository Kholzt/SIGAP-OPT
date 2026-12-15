# Forecasting, Klasifikasi & API Tests (`03-forecasting-dan-klasifikasi` & `04-api-dan-pengujian`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Melengkapi unit test *edge-case* pada `test_forecaster.py` (step-1 aktual, *zero-threshold clamping*, fallback Equal Interval) dan kontrak error HTTP pada `test_api.py` (`503`, `400`, `404`, dan `POST /api/ml/train` sukses) tanpa mengubah kode produksi yang sudah sesuai spec.

**Architecture:** Menggunakan mock `TestClient` FastAPI dan model `RandomForestRegressor` mini di `tmp_path` untuk memverifikasi perilaku `src/forecaster.py` dan `main.py` terhadap seluruh poin Spec 03 & Spec 04.

**Tech Stack:** Python 3.10+, Pytest, FastAPI `TestClient`, `unittest.mock.patch`.

**Spec:** [`03-forecasting-dan-klasifikasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/03-forecasting-dan-klasifikasi.md), [`04-api-dan-pengujian.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/04-api-dan-pengujian.md)

## Global Constraints
- Seluruh file dan test terisolasi di dalam `apps/ml/`.
- `/ponytail`: Tidak mengubah `src/forecaster.py` maupun `main.py` (sudah sesuai spec). Tidak menambah fixture rumit atau dependensi baru.

---

### Task 1: Lengkapi Unit Test `test_forecaster.py` (Step-1 Weather, Clamping, Fallback Equal Interval)

**Files:**
- Modify: `apps/ml/tests/test_forecaster.py:85-87`

#### Rencana Perubahan File (`Before / After / Reason`)

1. **`apps/ml/tests/test_forecaster.py` (Tambahan di akhir file, baris 87)**
   - **Sebelum (Before):**
     ```python
     def test_equal_interval_classification():
         cats = RecursiveForecaster.classify_equal_interval([0.0, 4.0, 8.0, 12.0])
         assert cats == ["Aman", "Ringan", "Sedang", "Berat"]
     ```
   - **Sesudah (After):**
     ```python
     def test_equal_interval_classification():
         cats = RecursiveForecaster.classify_equal_interval([0.0, 4.0, 8.0, 12.0])
         assert cats == ["Aman", "Ringan", "Sedang", "Berat"]


     def test_forecast_clamping_initial_weather_and_equal_interval_fallback(tmp_path):
         model = RandomForestRegressor(n_estimators=2, random_state=42)
         X = pd.DataFrame(
             [
                 {
                     "tahun": 2024, "bulan": 1, "kecamatan_id": 1, "opt_id": 1,
                     "lag_serangan": 0.0, "lag_curah_hujan": 0.0, "lag_hari_hujan": 0.0,
                 },
                 {
                     "tahun": 2024, "bulan": 2, "kecamatan_id": 1, "opt_id": 1,
                     "lag_serangan": 0.0, "lag_curah_hujan": 100.0, "lag_hari_hujan": 10.0,
                 },
             ]
         )
         model.fit(X, [0.001, 0.001])  # < 0.01 -> harus di-clamp ke 0.0
         model_path = str(tmp_path / "model_zero.joblib")
         joblib.dump(model, model_path)

         forecaster = RecursiveForecaster(model_path=model_path, climatology=ClimatologyEngine(path=str(tmp_path / "c.json")))
         preds = forecaster.forecast(
             kecamatan_id=1, opt_id=1, start_year=2025, start_month=1,
             initial_lag_serangan=0.0, steps=2, initial_weather=(180.0, 14.0),
         )
         assert [p["predicted_luas"] for p in preds] == [0.0, 0.0]

         # Fallback Equal Interval saat max - min < 0.01
         assert RecursiveForecaster.classify_equal_interval([0.02, 0.02]) == ["Aman", "Aman"]
         assert RecursiveForecaster.classify_equal_interval([10.0, 10.0]) == ["Sedang", "Sedang"]
     ```
   - **Alasan (Reason):** Memverifikasi *zero-threshold clamping* (`< 0.01 -> 0.0`), penerimaan `initial_weather` pada step-1, dan fallback ambang tetap `classify_equal_interval` saat rentang `< 0.01`.

---

### Task 2: Lengkapi API Error Contract Tests di `test_api.py`

**Files:**
- Modify: `apps/ml/tests/test_api.py:81`

#### Rencana Perubahan File (`Before / After / Reason`)

1. **`apps/ml/tests/test_api.py` (Tambahan di akhir file, baris 81)**
   - **Sebelum (Before):**
     ```python
         assert data[0]["risk_category"] == "Aman"
         assert data[1]["risk_category"] == "Berat"
     ```
   - **Sesudah (After):**
     ```python
         assert data[0]["risk_category"] == "Aman"
         assert data[1]["risk_category"] == "Berat"


     def test_api_error_contracts_and_train_endpoint():
         with patch("main.test_db_connection", return_value=False):
             assert client.get("/health").status_code == 503

         with patch("main.load_serangan_df", return_value=__import__("pandas").DataFrame()):
             assert client.post("/api/ml/train", json={}).status_code == 400

         with patch("main.load_master_ids", return_value=([], [])):
             assert client.post("/api/ml/forecast", json={"start_year": 2025, "start_month": 1}).status_code == 400

         with patch("main.load_latest_serangan_map", return_value={}), patch(
             "main.load_latest_cuaca_map", return_value={}
         ), patch("src.forecaster.ClimatologyEngine.load", return_value=True), patch(
             "src.forecaster.RecursiveForecaster.forecast", side_effect=FileNotFoundError("Model not found")
         ):
             assert (
                 client.post(
                     "/api/ml/forecast",
                     json={"kecamatan_id": 1, "opt_id": 1, "start_year": 2025, "start_month": 1},
                 ).status_code
                 == 404
             )
     ```
   - **Alasan (Reason):** Memverifikasi kontrak error HTTP Spec 04: `503` (`/health` gagal DB), `400` (`/api/ml/train` & `/api/ml/forecast` data/master kosong), dan `404` (`/api/ml/forecast` model belum dilatih).

#### Langkah Eksekusi

- [ ] **Step 1: Tambahkan test baru ke `apps/ml/tests/test_forecaster.py` dan `apps/ml/tests/test_api.py`**
- [ ] **Step 2: Jalankan seluruh test suite ML**
  Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v`
  Expected: 16 passed.
- [ ] **Step 3: Buat walkthrough di `apps/ml/docs/superpowers/walkthroughs/2026-12-15-1153-forecasting-dan-api-tests-walkthrough.md`**
