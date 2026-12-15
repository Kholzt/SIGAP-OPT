# Walkthrough: Training & Evaluasi Model (`02-training-dan-evaluasi`)

**Plan:** [`2026-12-15-1147-training-dan-evaluasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/plans/2026-12-15-1147-training-dan-evaluasi.md)  
**Spec:** [`02-training-dan-evaluasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/02-training-dan-evaluasi.md)

## Perubahan yang Diterapkan

1. [`apps/ml/src/trainer.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/trainer.py):
   - Menambahkan guard `if train_df.empty: raise ValueError(...)`.
   - Menambahkan `feature_importances` untuk 7 prediktor ke `model_metadata.json`.
2. [`apps/ml/docs/specs/02-training-dan-evaluasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/02-training-dan-evaluasi.md):
   - Menambahkan `feature_importances` ke daftar field `saved_models/model_metadata.json`.
3. [`apps/ml/tests/test_trainer.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/tests/test_trainer.py):
   - Memverifikasi key `feature_importances` (7 prediktor) dan menambahkan `test_model_trainer_grid_search_and_empty_guard`.

## Bukti Verifikasi (TDD)

- **Red:** `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_trainer.py -v` → `2 failed` (`KeyError: 'feature_importances'` dan `KeyError` kolom kosong).
- **Green:** `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v` → **`14 passed, 2 warnings in 27.61s`**.
