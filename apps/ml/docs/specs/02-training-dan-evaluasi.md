# Spec 02: Training & Evaluasi Model

**File Terkait:** [`src/trainer.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/trainer.py)

## 1. Algoritma & Optimasi (`ModelTrainer.train`)
- **Model:** `RandomForestRegressor(random_state=42, n_jobs=-1)`.
- **Mode Default (`tune_hyperparameters=False`):** `n_estimators=200`, `max_depth=6`, `min_samples_leaf=15`, `max_features="sqrt"`.
- **Mode Grid Search (`tune_hyperparameters=True`):** `GridSearchCV` dengan `TimeSeriesSplit(n_splits=3)` dan `scoring="neg_mean_absolute_error"` pada ruang parameter:
  - `n_estimators`: `[100, 200]`
  - `max_depth`: `[5, 6, 8, 10]`
  - `min_samples_leaf`: `[5, 10, 15]`
  - `max_features`: `["sqrt", 1.0]`

## 2. Evaluasi Regresi (Data Uji 20%)
Metrik dihitung terhadap `y_test` vs `y_pred`:
- **MAE** (*Mean Absolute Error*): Rata-rata galat absolut (ha).
- **RMSE** (*Root Mean Squared Error*): Penalti lebih besar untuk error ekstrem.
- **$R^2$** (*Coefficient of Determination*): Proporsi variasi data aktual yang dijelaskan model.

## 3. Artefak Tersimpan (`saved_models/`)
- `saved_models/random_forest.joblib`: Serialisasi model terlatih via Joblib.
- `saved_models/model_metadata.json`: Berisi `algorithm`, `version`, `training_date`, `train_samples`, `test_samples`, `mae`, `rmse`, `r2`, `best_params`, `feature_importances`, `model_path`.
