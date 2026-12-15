# Walkthrough: Forecasting, Klasifikasi & API Tests (`03` & `04`)

**Plan:** [`2026-12-15-1153-forecasting-dan-api-tests.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/plans/2026-12-15-1153-forecasting-dan-api-tests.md)  
**Specs:** [`03-forecasting-dan-klasifikasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/03-forecasting-dan-klasifikasi.md), [`04-api-dan-pengujian.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/04-api-dan-pengujian.md)

## Perubahan yang Diterapkan

1. [`apps/ml/tests/test_forecaster.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/tests/test_forecaster.py):
   - Menambahkan `test_forecast_clamping_initial_weather_and_equal_interval_fallback` untuk menguji *zero-threshold clamping* (`< 0.01 -> 0.0`), `initial_weather` step-1, dan fallback `classify_equal_interval` (`max - min < 0.01`).
2. [`apps/ml/tests/test_api.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/tests/test_api.py):
   - Menambahkan `test_api_error_contracts_and_train_endpoint` untuk menguji HTTP `503` (`/health` gagal DB), `400` (`/api/ml/train` & `/api/ml/forecast` kosong), dan `404` (`/api/ml/forecast` model belum dilatih).

## Bukti Verifikasi

- `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v` → **`16 passed, 2 warnings in 30.70s`**.
