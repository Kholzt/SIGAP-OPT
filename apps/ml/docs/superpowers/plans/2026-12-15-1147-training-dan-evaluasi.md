# Training & Evaluasi Model (`02-training-dan-evaluasi`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan guard `train_df.empty`, menyimpan `feature_importances` ke `model_metadata.json` untuk analisis Bab 4, dan melengkapi test `GridSearchCV` (`tune_hyperparameters=True`).

**Architecture:** `ModelTrainer.train()` tetap mempertahankan default `tune_hyperparameters=False` (cepat untuk API/test) dan `GridSearchCV` (`TimeSeriesSplit(n_splits=3)`) saat `True`, dengan tambahan validasi `train_df.empty` dan pencatatan bobot 7 fitur (`feature_importances_`) dari `RandomForestRegressor`.

**Tech Stack:** Python 3.10+, Scikit-learn, Joblib, Pytest (`apps/ml/.venv/Scripts/python.exe -m pytest`).

**Spec:** [`apps/ml/docs/specs/02-training-dan-evaluasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/02-training-dan-evaluasi.md)

## Global Constraints
- Seluruh file, test, dan rencana terisolasi di dalam `apps/ml/`.
- Default `tune_hyperparameters` tetap `False` pada `ModelTrainer.train` dan `/api/ml/train`.
- `/ponytail`: Tanpa abstraksi baru, cukup pakai `model.feature_importances_` bawaan `RandomForestRegressor`.

---

### Task 1: Guard `train_df.empty`, `feature_importances`, & Test `GridSearchCV`

**Files:**
- Modify: `apps/ml/src/trainer.py:34-40,79-95`
- Modify: `apps/ml/docs/specs/02-training-dan-evaluasi.md:21`
- Test: `apps/ml/tests/test_trainer.py:37`

**Interfaces:**
- `ModelTrainer.train(self, train_df: pd.DataFrame, test_df: pd.DataFrame, tune_hyperparameters: bool = False) -> Dict[str, Any]` (mengembalikan dict dengan key tambahan `feature_importances: Dict[str, float]`).

#### Rencana Perubahan File (`Before / After / Reason`)

1. **`apps/ml/src/trainer.py` (Baris 34–38)**
   - **Sebelum (Before):**
     ```python
         feature_cols = DataPreprocessor.FEATURE_COLUMNS
         target_col = DataPreprocessor.TARGET_COLUMN

         X_train = train_df[feature_cols]
         y_train = train_df[target_col]
     ```
   - **Sesudah (After):**
     ```python
         if train_df.empty:
             raise ValueError("Data latih (train_df) kosong, model tidak dapat dilatih.")

         feature_cols = DataPreprocessor.FEATURE_COLUMNS
         target_col = DataPreprocessor.TARGET_COLUMN

         X_train = train_df[feature_cols]
         y_train = train_df[target_col]
     ```
   - **Alasan (Reason):** Memberikan pesan error yang jelas saat `train_df` kosong sebelum masuk ke `RandomForestRegressor.fit()`.

2. **`apps/ml/src/trainer.py` (Baris 88–95)**
   - **Sebelum (Before):**
     ```python
             "best_params": {
                 k: str(v)
                 for k, v in best_params.items()
                 if k in ["n_estimators", "max_depth", "min_samples_split"]
             },
             "model_path": self.model_path,
         }
     ```
   - **Sesudah (After):**
     ```python
             "best_params": {
                 k: str(v)
                 for k, v in best_params.items()
                 if k in ["n_estimators", "max_depth", "min_samples_split"]
             },
             "feature_importances": {
                 col: round(float(imp), 4)
                 for col, imp in zip(feature_cols, model.feature_importances_)
             },
             "model_path": self.model_path,
         }
     ```
   - **Alasan (Reason):** Menyimpan kontribusi masing-masing dari 7 prediktor di `model_metadata.json` untuk analisis pembahasan Bab 4 skripsi.

3. **`apps/ml/docs/specs/02-training-dan-evaluasi.md` (Baris 21)**
   - **Sebelum (Before):**
     ```markdown
     - `saved_models/model_metadata.json`: Berisi `algorithm`, `version`, `training_date`, `train_samples`, `test_samples`, `mae`, `rmse`, `r2`, `best_params`, `model_path`.
     ```
   - **Sesudah (After):**
     ```markdown
     - `saved_models/model_metadata.json`: Berisi `algorithm`, `version`, `training_date`, `train_samples`, `test_samples`, `mae`, `rmse`, `r2`, `best_params`, `feature_importances`, `model_path`.
     ```
   - **Alasan (Reason):** Menjaga sinkronisasi dokumentasi Spec 02 dengan field baru `feature_importances`.

4. **`apps/ml/tests/test_trainer.py` (Tambahan di akhir file, baris 37)**
   - **Sebelum (Before):**
     ```python
         assert os.path.exists(result["model_path"])
         assert result["mae"] >= 0.0
     ```
   - **Sesudah (After):**
     ```python
         assert os.path.exists(result["model_path"])
         assert result["mae"] >= 0.0
         assert set(result["feature_importances"].keys()) == {
             "tahun", "bulan", "kecamatan_id", "opt_id",
             "lag_serangan", "lag_curah_hujan", "lag_hari_hujan",
         }


     def test_model_trainer_grid_search_and_empty_guard(tmp_path):
         import pytest

         trainer = ModelTrainer(model_dir=str(tmp_path))
         with pytest.raises(ValueError):
             trainer.train(pd.DataFrame(), pd.DataFrame())

         rows = [
             {
                 "tahun": 2021 + (i // 12),
                 "bulan": (i % 12) + 1,
                 "kecamatan_id": 1,
                 "opt_id": 1,
                 "lag_serangan": float(i % 8),
                 "lag_curah_hujan": float(i * 4),
                 "lag_hari_hujan": float(i % 12),
                 "jumlah_serangan": float((i % 8) * 1.1),
             }
             for i in range(24)
         ]
         df = pd.DataFrame(rows)
         result = trainer.train(df.iloc[:18], df.iloc[18:], tune_hyperparameters=True)
         assert "n_estimators" in result["best_params"]
     ```
   - **Alasan (Reason):** Memverifikasi `feature_importances`, guard `train_df.empty`, dan jalur `GridSearchCV` (`tune_hyperparameters=True`).

#### Langkah Eksekusi

- [ ] **Step 1: Tambahkan test di `apps/ml/tests/test_trainer.py`**
- [ ] **Step 2: Jalankan test untuk verifikasi gagal**
  Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_trainer.py -v`
  Expected: FAIL (`KeyError: 'feature_importances'` dan tidak ada `ValueError`).
- [ ] **Step 3: Terapkan perubahan di `apps/ml/src/trainer.py` dan `apps/ml/docs/specs/02-training-dan-evaluasi.md`**
- [ ] **Step 4: Jalankan seluruh test suite ML**
  Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v`
  Expected: 14 passed.
- [ ] **Step 5: Buat walkthrough di `apps/ml/docs/superpowers/walkthroughs/2026-12-15-1147-training-dan-evaluasi-walkthrough.md`**
