# ML Forecasting Pipeline (Random Forest) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Membangun pipeline Machine Learning end-to-end berbasis Random Forest Regressor di `apps/ml` yang mengintegrasikan data serangan OPT dan data cuaca (curah hujan & hari hujan), mendukung time-series split, evaluasi MAE/RMSE/$R^2$, recursive multi-step forecasting (1–6 bulan) dengan baseline klimatologis, dan antarmuka REST API FastAPI sesuai spesifikasi Bab 3 naskah skripsi `laporan.tex`.

**Architecture:** Modul `apps/ml` diorganisasikan dengan memisahkan domain database (`app/models`, `app/services`), engine komputasi inti di `app/core` (`preprocessor.py`, `climatology.py`, `trainer.py`, `forecaster.py`), direktori model terisolasi (`saved_models/`), dan REST API controller di `main.py`.

**Tech Stack:** Python 3.10+, FastAPI, Uvicorn, Scikit-learn (RandomForestRegressor, GridSearchCV), Pandas, NumPy, SQLAlchemy 2.x, PyMySQL, Joblib, Pytest.

**Spec:** `apps/Skripsi/naskah_latex/laporan.tex` (Sub-bab 3.4, 3.5, 3.6, dan 3.8) & `apps/ml/PRD.md`.

## Global Constraints

- **Scope boundary:** Seluruh pekerjaan strictly di dalam direktori `apps/ml/`.
- **Fitur Input Model:** Tepat 7 prediktor sesuai Bab 3.5: `[tahun, bulan, kecamatan_id, opt_id, lag_serangan, lag_curah_hujan, lag_hari_hujan]`.
- **Data Splitting:** Time Series Split temporal tanpa shuffle (data latih <= 2023, data uji 2024–2025).
- **Forecasting Scheme:** Recursive forecasting $H = 1 \dots 6$ bulan ke depan.
- **Cuaca Masa Depan:** Menggunakan monthly climatological mean baseline historis per kecamatan.
- **Metrik Evaluasi:** MAE, RMSE, dan $R^2$.
- **Klasifikasi Risiko:** Equal Interval Classification (Aman, Ringan, Sedang, Berat).

---

### Task 1: Setup Testing & Tambah Model ORM `CurahHujan`

**Files:**
- Modify: `apps/ml/requirements.txt`
- Modify: `apps/ml/app/src/models/opt_models.py`
- Modify: `apps/ml/app/src/services/opt_service.py`
- Create: `apps/ml/tests/test_opt_service.py`

**Interfaces:**
- Consumes: MySQL database table `curah_hujan`.
- Produces: `CurahHujan` SQLAlchemy model, `OptService.get_curah_hujan(tahun=None, bulan=None, kecamatan_id=None) -> List[Dict[str, Any]]`.

- [x] **Step 1: Update requirements.txt untuk menambahkan pytest**

Tambahkan `pytest>=8.0.0` dan `httpx>=0.27.0` (untuk TestClient FastAPI) ke `apps/ml/requirements.txt`.

- [x] **Step 2: Tulis failing test untuk `CurahHujan` model dan `get_curah_hujan`**

Buat file `apps/ml/tests/test_opt_service.py`:
```python
from app.src.models.opt_models import CurahHujan
from app.src.services.opt_service import OptService


def test_curah_hujan_model_definition():
    assert hasattr(CurahHujan, "__tablename__")
    assert CurahHujan.__tablename__ == "curah_hujan"
    assert hasattr(CurahHujan, "curah_hujan")
    assert hasattr(CurahHujan, "hari_hujan")


def test_opt_service_has_get_curah_hujan(db_session=None):
    # Verifikasi metode get_curah_hujan tersedia pada kelas OptService
    assert hasattr(OptService, "get_curah_hujan")
```

- [x] **Step 3: Jalankan test untuk memverifikasi kegagalan**

Run: `pytest apps/ml/tests/test_opt_service.py -v`
Expected: FAIL (AttributeError: cannot import name 'CurahHujan' / 'OptService' has no attribute 'get_curah_hujan').

- [x] **Step 4: Implementasi Model `CurahHujan` dan metode service**

Di `apps/ml/app/src/models/opt_models.py`, tambahkan class `CurahHujan`:
```python
class CurahHujan(Base):
    """Model untuk tabel curah_hujan."""

    __tablename__ = "curah_hujan"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    tahun = Column(Integer, nullable=False)
    bulan = Column(Integer, nullable=False)
    kecamatan_id = Column(BigInteger, ForeignKey("kecamatan.id"), nullable=False)
    curah_hujan = Column(Float, nullable=False, default=0.0)
    hari_hujan = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=True)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "tahun": self.tahun,
            "bulan": self.bulan,
            "kecamatan_id": self.kecamatan_id,
            "curah_hujan": self.curah_hujan,
            "hari_hujan": self.hari_hujan,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }
```

Di `apps/ml/app/src/services/opt_service.py`, tambahkan metode `get_curah_hujan`:
```python
    def get_curah_hujan(
        self,
        tahun: Optional[int] = None,
        bulan: Optional[int] = None,
        kecamatan_id: Optional[int] = None,
    ) -> List[Dict[str, Any]]:
        """Mengambil data curah hujan dengan filter opsional."""
        query = "SELECT id, tahun, bulan, kecamatan_id, curah_hujan, hari_hujan FROM curah_hujan"
        clauses = []
        params = {}
        if tahun is not None:
            clauses.append("tahun = :tahun")
            params["tahun"] = tahun
        if bulan is not None:
            clauses.append("bulan = :bulan")
            params["bulan"] = bulan
        if kecamatan_id is not None:
            clauses.append("kecamatan_id = :kecamatan_id")
            params["kecamatan_id"] = kecamatan_id

        if clauses:
            query += " WHERE " + " AND ".join(clauses)
        query += " ORDER BY tahun ASC, bulan ASC, kecamatan_id ASC"

        if self.db is None:
            return []
        result = self.db.execute(text(query), params)
        return [
            {
                "id": r[0],
                "tahun": r[1],
                "bulan": r[2],
                "kecamatan_id": r[3],
                "curah_hujan": float(r[4]),
                "hari_hujan": int(r[5]),
            }
            for r in result.fetchall()
        ]
```

- [x] **Step 5: Jalankan test kembali dan pastikan lulus**

Run: `pytest apps/ml/tests/test_opt_service.py -v`
Expected: PASS.

---

### Task 2: Modul Preprocessing & Feature Lag Cuaca

**Files:**
- Create: `apps/ml/app/core/preprocessor.py`
- Create: `apps/ml/tests/test_preprocessor.py`

**Interfaces:**
- Consumes: Dataframe serangan OPT (`tahun, bulan, kecamatan_id, opt_id, jumlah_serangan`) dan Dataframe cuaca (`tahun, bulan, kecamatan_id, curah_hujan, hari_hujan`).
- Produces: `DataPreprocessor.build_feature_matrix(df_serangan, df_cuaca) -> pd.DataFrame` menghasilkan kolom `[tahun, bulan, kecamatan_id, opt_id, lag_serangan, lag_curah_hujan, lag_hari_hujan, jumlah_serangan]`.
- Produces: `DataPreprocessor.split_train_test(df_features, split_year=2024) -> Tuple[pd.DataFrame, pd.DataFrame]`.

- [x] **Step 1: Tulis unit test untuk preprocessing dan feature lag**

Buat file `apps/ml/tests/test_preprocessor.py`:
```python
import numpy as np
import pandas as pd
from app.core.preprocessor import DataPreprocessor


def test_build_feature_matrix_creates_lags():
    preprocessor = DataPreprocessor()

    # Mock data 2 bulan untuk 1 kecamatan dan 1 opt
    df_opt = pd.DataFrame(
        [
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 10.0},
            {"tahun": 2023, "bulan": 2, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 15.0},
        ]
    )
    df_cuaca = pd.DataFrame(
        [
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 120.0, "hari_hujan": 10},
            {"tahun": 2023, "bulan": 2, "kecamatan_id": 1, "curah_hujan": 200.0, "hari_hujan": 14},
        ]
    )

    result = preprocessor.build_feature_matrix(df_opt, df_cuaca)

    # Cek kolom wajib 7 prediktor + target
    expected_cols = [
        "tahun",
        "bulan",
        "kecamatan_id",
        "opt_id",
        "lag_serangan",
        "lag_curah_hujan",
        "lag_hari_hujan",
        "jumlah_serangan",
    ]
    for col in expected_cols:
        assert col in result.columns

    # Cek baris bulan 2 memiliki lag dari bulan 1
    row_b2 = result[result["bulan"] == 2].iloc[0]
    assert row_b2["lag_serangan"] == 10.0
    assert row_b2["lag_curah_hujan"] == 120.0
    assert row_b2["lag_hari_hujan"] == 10


def test_time_series_split():
    preprocessor = DataPreprocessor()
    df = pd.DataFrame(
        [
            {"tahun": 2022, "jumlah_serangan": 5.0},
            {"tahun": 2023, "jumlah_serangan": 8.0},
            {"tahun": 2024, "jumlah_serangan": 12.0},
            {"tahun": 2025, "jumlah_serangan": 14.0},
        ]
    )
    train, test = preprocessor.split_train_test(df, split_year=2024)
    assert len(train) == 2
    assert (train["tahun"] < 2024).all()
    assert len(test) == 2
    assert (test["tahun"] >= 2024).all()
```

- [x] **Step 2: Jalankan test untuk memverifikasi kegagalan**

Run: `pytest apps/ml/tests/test_preprocessor.py -v`
Expected: FAIL (ModuleNotFoundError: No module named 'app.core.preprocessor').

- [x] **Step 3: Implementasi `DataPreprocessor` di `apps/ml/app/core/preprocessor.py`**

Buat file `apps/ml/app/core/preprocessor.py`:
```python
from __future__ import annotations

from typing import Tuple
import pandas as pd


class DataPreprocessor:
    """Preprocessor data deret waktu serangan OPT dan cuaca sesuai Bab 3 Skripsi."""

    FEATURE_COLUMNS = [
        "tahun",
        "bulan",
        "kecamatan_id",
        "opt_id",
        "lag_serangan",
        "lag_curah_hujan",
        "lag_hari_hujan",
    ]
    TARGET_COLUMN = "jumlah_serangan"

    def merge_and_clean(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame) -> pd.DataFrame:
        """Menggabungkan data serangan OPT dengan cuaca berdasarkan tahun, bulan, kecamatan_id."""
        if df_opt.empty:
            return pd.DataFrame()

        opt_clean = df_opt.copy()
        opt_clean["tahun"] = opt_clean["tahun"].astype(int)
        opt_clean["bulan"] = opt_clean["bulan"].astype(int)
        opt_clean["kecamatan_id"] = opt_clean["kecamatan_id"].astype(int)
        opt_clean["opt_id"] = opt_clean["opt_id"].astype(int)
        opt_clean["jumlah_serangan"] = pd.to_numeric(
            opt_clean["jumlah_serangan"], errors="coerce"
        ).fillna(0.0).clip(lower=0.0)

        # Agregasi data jika terdapat duplikasi record per kombinasi
        opt_agg = (
            opt_clean.groupby(["tahun", "bulan", "kecamatan_id", "opt_id"], as_index=False)["jumlah_serangan"]
            .sum()
        )

        if not df_cuaca.empty:
            cuaca_clean = df_cuaca.copy()
            cuaca_clean["tahun"] = cuaca_clean["tahun"].astype(int)
            cuaca_clean["bulan"] = cuaca_clean["bulan"].astype(int)
            cuaca_clean["kecamatan_id"] = cuaca_clean["kecamatan_id"].astype(int)
            cuaca_clean["curah_hujan"] = pd.to_numeric(
                cuaca_clean["curah_hujan"], errors="coerce"
            ).fillna(0.0).clip(lower=0.0)
            cuaca_clean["hari_hujan"] = pd.to_numeric(
                cuaca_clean["hari_hujan"], errors="coerce"
            ).fillna(0).clip(lower=0, upper=31).astype(int)

            cuaca_agg = (
                cuaca_clean.groupby(["tahun", "bulan", "kecamatan_id"], as_index=False)
                .agg({"curah_hujan": "mean", "hari_hujan": "mean"})
            )
            merged = pd.merge(opt_agg, cuaca_agg, on=["tahun", "bulan", "kecamatan_id"], how="left")
        else:
            merged = opt_agg.copy()
            merged["curah_hujan"] = 0.0
            merged["hari_hujan"] = 0

        merged["curah_hujan"] = merged["curah_hujan"].fillna(0.0)
        merged["hari_hujan"] = merged["hari_hujan"].fillna(0)

        return merged

    def build_feature_matrix(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame) -> pd.DataFrame:
        """Membentuk matriks fitur lengkap dengan 3 variabel lag (t-1)."""
        df = self.merge_and_clean(df_opt, df_cuaca)
        if df.empty:
            return pd.DataFrame()

        # Urutkan kronologis
        df = df.sort_values(["kecamatan_id", "opt_id", "tahun", "bulan"]).reset_index(drop=True)

        # Bentuk lag t-1 per kelompok kecamatan dan OPT
        grouped = df.groupby(["kecamatan_id", "opt_id"])
        df["lag_serangan"] = grouped["jumlah_serangan"].shift(1)
        df["lag_curah_hujan"] = grouped["curah_hujan"].shift(1)
        df["lag_hari_hujan"] = grouped["hari_hujan"].shift(1)

        # Drop baris pertama setiap grup yang lag-nya bernilai NaN
        df_valid = df.dropna(subset=["lag_serangan", "lag_curah_hujan", "lag_hari_hujan"]).copy()
        return df_valid.reset_index(drop=True)

    def split_train_test(
        self, df_features: pd.DataFrame, split_year: int = 2024
    ) -> Tuple[pd.DataFrame, pd.DataFrame]:
        """Time Series Split temporal tanpa shuffle (Train < split_year, Test >= split_year)."""
        train = df_features[df_features["tahun"] < split_year].copy().reset_index(drop=True)
        test = df_features[df_features["tahun"] >= split_year].copy().reset_index(drop=True)
        return train, test
```

- [x] **Step 4: Jalankan test dan verifikasi kelulusan**

Run: `pytest apps/ml/tests/test_preprocessor.py -v`
Expected: PASS.

---

### Task 3: Modul Baseline Cuaca Klimatologis

**Files:**
- Create: `apps/ml/app/core/climatology.py`
- Create: `apps/ml/tests/test_climatology.py`

**Interfaces:**
- Consumes: Dataframe cuaca historis (`tahun, bulan, kecamatan_id, curah_hujan, hari_hujan`).
- Produces: `ClimatologyEngine.calculate_baseline(df_cuaca) -> pd.DataFrame` yang memetakan `(kecamatan_id, bulan) -> mean(curah_hujan), mean(hari_hujan)`.
- Produces: `ClimatologyEngine.get_weather_for(kecamatan_id, bulan) -> Tuple[float, float]`.

- [x] **Step 1: Tulis unit test untuk `ClimatologyEngine`**

Buat file `apps/ml/tests/test_climatology.py`:
```python
import pandas as pd
from app.core.climatology import ClimatologyEngine


def test_climatology_baseline_calculation():
    df_cuaca = pd.DataFrame(
        [
            {"tahun": 2020, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 100.0, "hari_hujan": 10},
            {"tahun": 2021, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 200.0, "hari_hujan": 20},
            {"tahun": 2020, "bulan": 2, "kecamatan_id": 1, "curah_hujan": 50.0, "hari_hujan": 5},
        ]
    )
    engine = ClimatologyEngine()
    engine.fit(df_cuaca)

    ch, hh = engine.get_weather_for(kecamatan_id=1, bulan=1)
    assert ch == 150.0
    assert hh == 15.0

    ch2, hh2 = engine.get_weather_for(kecamatan_id=1, bulan=2)
    assert ch2 == 50.0
    assert hh2 == 5.0


def test_climatology_fallback_when_unknown():
    engine = ClimatologyEngine()
    engine.fit(pd.DataFrame())
    ch, hh = engine.get_weather_for(kecamatan_id=99, bulan=12)
    assert ch == 0.0
    assert hh == 0.0
```

- [x] **Step 2: Jalankan test untuk memverifikasi kegagalan**

Run: `pytest apps/ml/tests/test_climatology.py -v`
Expected: FAIL (ModuleNotFoundError: No module named 'app.core.climatology').

- [x] **Step 3: Implementasi `ClimatologyEngine` di `apps/ml/app/core/climatology.py`**

Buat file `apps/ml/app/core/climatology.py`:
```python
from __future__ import annotations

from typing import Dict, Tuple
import pandas as pd


class ClimatologyEngine:
    """Mesin kalkulasi baseline klimatologis historis rata-rata bulanan (WMO standard)."""

    def __init__(self):
        self.baseline_map: Dict[Tuple[int, int], Tuple[float, float]] = {}

    def fit(self, df_cuaca: pd.DataFrame) -> None:
        """Menghitung rata-rata curah hujan dan hari hujan per (kecamatan_id, bulan)."""
        if df_cuaca.empty:
            self.baseline_map = {}
            return

        grouped = (
            df_cuaca.groupby(["kecamatan_id", "bulan"], as_index=False)
            .agg({"curah_hujan": "mean", "hari_hujan": "mean"})
        )

        self.baseline_map = {
            (int(row["kecamatan_id"]), int(row["bulan"])): (
                round(float(row["curah_hujan"]), 2),
                round(float(row["hari_hujan"]), 1),
            )
            for _, row in grouped.iterrows()
        }

    def get_weather_for(self, kecamatan_id: int, bulan: int) -> Tuple[float, float]:
        """Mengambil perkiraan cuaca klimatologis untuk kombinasi (kecamatan_id, bulan)."""
        return self.baseline_map.get((kecamatan_id, bulan), (0.0, 0.0))

    def to_dict(self) -> Dict[str, Dict[str, float]]:
        """Mengekspor seluruh baseline untuk inspeksi API/metadata."""
        return {
            f"{k[0]}_{k[1]}": {"curah_hujan": v[0], "hari_hujan": v[1]}
            for k, v in self.baseline_map.items()
        }
```

- [x] **Step 4: Jalankan test dan pastikan lulus**

Run: `pytest apps/ml/tests/test_climatology.py -v`
Expected: PASS.

---

### Task 4: Model Training Engine & Evaluasi (MAE, RMSE, $R^2$)

**Files:**
- Create: `apps/ml/app/core/trainer.py`
- Create: `apps/ml/tests/test_trainer.py`
- Directory: `apps/ml/saved_models/`

**Interfaces:**
- Consumes: Matriks fitur latih dan uji dari `DataPreprocessor`.
- Produces: `ModelTrainer.train(train_df, test_df) -> Dict[str, Any]` (menghasilkan metrik dan path model tersimpan).
- Produces: File serialisasi `apps/ml/saved_models/random_forest.joblib` dan `model_metadata.json`.

- [x] **Step 1: Tulis unit test untuk `ModelTrainer`**

Buat file `apps/ml/tests/test_trainer.py`:
```python
import os
import pandas as pd
from app.core.trainer import ModelTrainer


def test_model_trainer_training_and_evaluation(tmp_path):
    trainer = ModelTrainer(model_dir=str(tmp_path))

    # Mock dataset kecil
    rows = []
    for i in range(40):
        rows.append(
            {
                "tahun": 2020 + (i // 12),
                "bulan": (i % 12) + 1,
                "kecamatan_id": 1,
                "opt_id": 1,
                "lag_serangan": float(i % 10),
                "lag_curah_hujan": float(i * 5),
                "lag_hari_hujan": float(i % 15),
                "jumlah_serangan": float((i % 10) * 1.2),
            }
        )
    df = pd.DataFrame(rows)
    train_df = df[df["tahun"] < 2023]
    test_df = df[df["tahun"] >= 2023]

    result = trainer.train(train_df, test_df, tune_hyperparameters=False)

    assert "mae" in result
    assert "rmse" in result
    assert "r2" in result
    assert os.path.exists(result["model_path"])
    assert result["mae"] >= 0.0
```

- [x] **Step 2: Jalankan test untuk memverifikasi kegagalan**

Run: `pytest apps/ml/tests/test_trainer.py -v`
Expected: FAIL (ModuleNotFoundError: No module named 'app.core.trainer').

- [x] **Step 3: Implementasi `ModelTrainer` di `apps/ml/app/core/trainer.py`**

Buat file `apps/ml/app/core/trainer.py`:
```python
from __future__ import annotations

import json
import os
from datetime import datetime
from typing import Any, Dict, Optional

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import GridSearchCV, TimeSeriesSplit

from app.core.preprocessor import DataPreprocessor


class ModelTrainer:
    """Pelatihan model Random Forest Regressor & evaluasi metrik (MAE, RMSE, R2)."""

    def __init__(self, model_dir: str = "saved_models"):
        self.model_dir = model_dir
        os.makedirs(self.model_dir, exist_ok=True)
        self.model_path = os.path.join(self.model_dir, "random_forest.joblib")
        self.metadata_path = os.path.join(self.model_dir, "model_metadata.json")

    def train(
        self,
        train_df: pd.DataFrame,
        test_df: pd.DataFrame,
        tune_hyperparameters: bool = False,
    ) -> Dict[str, Any]:
        """Melatih model Random Forest pada data latih dan mengevaluasi pada data uji."""
        feature_cols = DataPreprocessor.FEATURE_COLUMNS
        target_col = DataPreprocessor.TARGET_COLUMN

        X_train = train_df[feature_cols]
        y_train = train_df[target_col]

        if tune_hyperparameters:
            tscv = TimeSeriesSplit(n_splits=3)
            param_grid = {
                "n_estimators": [100, 200],
                "max_depth": [10, 20, None],
                "min_samples_split": [2, 5],
            }
            grid_search = GridSearchCV(
                estimator=RandomForestRegressor(random_state=42, n_jobs=-1),
                param_grid=param_grid,
                cv=tscv,
                scoring="neg_mean_absolute_error",
            )
            grid_search.fit(X_train, y_train)
            model: RandomForestRegressor = grid_search.best_estimator_
            best_params = grid_search.best_params_
        else:
            model = RandomForestRegressor(
                n_estimators=100,
                max_depth=15,
                min_samples_split=2,
                random_state=42,
                n_jobs=-1,
            )
            model.fit(X_train, y_train)
            best_params = model.get_params()

        # Evaluasi pada data uji
        if not test_df.empty:
            X_test = test_df[feature_cols]
            y_test = test_df[target_col]
            y_pred = model.predict(X_test)
            mae = float(mean_absolute_error(y_test, y_pred))
            rmse = float(np.sqrt(mean_squared_error(y_test, y_pred)))
            r2 = float(r2_score(y_test, y_pred))
        else:
            mae, rmse, r2 = 0.0, 0.0, 0.0

        # Serialisasi model
        joblib.dump(model, self.model_path)

        metadata = {
            "algorithm": "Random Forest Regressor",
            "version": "1.0.0",
            "training_date": datetime.utcnow().isoformat(),
            "train_samples": len(train_df),
            "test_samples": len(test_df),
            "mae": round(mae, 4),
            "rmse": round(rmse, 4),
            "r2": round(r2, 4),
            "best_params": {k: str(v) for k, v in best_params.items() if k in ["n_estimators", "max_depth", "min_samples_split"]},
            "model_path": self.model_path,
        }

        with open(self.metadata_path, "w", encoding="utf-8") as f:
            json.dump(metadata, f, indent=2)

        return metadata

    def load_metadata(self) -> Optional[Dict[str, Any]]:
        """Membaca metadata evaluasi tersimpan."""
        if os.path.exists(self.metadata_path):
            with open(self.metadata_path, "r", encoding="utf-8") as f:
                return json.load(f)
        return None
```

- [x] **Step 4: Jalankan test dan pastikan lulus**

Run: `pytest apps/ml/tests/test_trainer.py -v`
Expected: PASS.

---

### Task 5: Recursive Forecaster (1–6 Bulan) & Klasifikasi Equal Interval

**Files:**
- Create: `apps/ml/app/core/forecaster.py`
- Create: `apps/ml/tests/test_forecaster.py`

**Interfaces:**
- Consumes: Model Joblib terload, `ClimatologyEngine`, data historis titik awal ($t$).
- Produces: `RecursiveForecaster.forecast(kecamatan_id, opt_id, start_year, start_month, steps=6) -> List[Dict[str, Any]]` mengembalikan peramalan 6 bulan dengan estimasi numerik dan kategori Equal Interval.

- [x] **Step 1: Tulis unit test untuk `RecursiveForecaster`**

Buat file `apps/ml/tests/test_forecaster.py`:
```python
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from app.core.climatology import ClimatologyEngine
from app.core.forecaster import RecursiveForecaster


def test_recursive_forecasting_generates_six_months(tmp_path):
    # Buat dummy model
    model = RandomForestRegressor(n_estimators=5, random_state=42)
    X = pd.DataFrame(
        [
            {"tahun": 2024, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "lag_serangan": 10.0, "lag_curah_hujan": 100.0, "lag_hari_hujan": 10.0},
            {"tahun": 2024, "bulan": 2, "kecamatan_id": 1, "opt_id": 1, "lag_serangan": 12.0, "lag_curah_hujan": 120.0, "lag_hari_hujan": 12.0},
        ]
    )
    y = [12.0, 15.0]
    model.fit(X, y)

    model_path = str(tmp_path / "model.joblib")
    joblib.dump(model, model_path)

    climatology = ClimatologyEngine()
    climatology.fit(
        pd.DataFrame([{"kecamatan_id": 1, "bulan": m, "curah_hujan": 100.0, "hari_hujan": 10} for m in range(1, 13)])
    )

    forecaster = RecursiveForecaster(model_path=model_path, climatology=climatology)
    predictions = forecaster.forecast(
        kecamatan_id=1,
        opt_id=1,
        start_year=2025,
        start_month=1,
        initial_lag_serangan=10.0,
        steps=6,
    )

    assert len(predictions) == 6
    assert predictions[0]["bulan"] == 1
    assert predictions[5]["bulan"] == 6
    for p in predictions:
        assert "predicted_luas" in p
        assert "risk_category" in p
        assert p["risk_category"] in ["Aman", "Ringan", "Sedang", "Berat"]
```

- [x] **Step 2: Jalankan test untuk memverifikasi kegagalan**

Run: `pytest apps/ml/tests/test_forecaster.py -v`
Expected: FAIL (ModuleNotFoundError: No module named 'app.core.forecaster').

- [x] **Step 3: Implementasi `RecursiveForecaster` di `apps/ml/app/core/forecaster.py`**

Buat file `apps/ml/app/core/forecaster.py`:
```python
from __future__ import annotations

import os
from typing import Any, Dict, List, Optional
import joblib
import pandas as pd

from app.core.climatology import ClimatologyEngine
from app.core.preprocessor import DataPreprocessor


class RecursiveForecaster:
    """Mesin Recursive Multi-step Forecasting 1-6 bulan dengan Equal Interval Classification."""

    def __init__(
        self,
        model_path: str = "saved_models/random_forest.joblib",
        climatology: Optional[ClimatologyEngine] = None,
    ):
        self.model_path = model_path
        self.climatology = climatology or ClimatologyEngine()
        self._model = None

    def _load_model(self):
        if self._model is None:
            if not os.path.exists(self.model_path):
                raise FileNotFoundError(f"Model file not found at {self.model_path}. Train the model first.")
            self._model = joblib.load(self.model_path)
        return self._model

    @staticmethod
    def classify_risk(luas: float) -> str:
        """Equal Interval Classification (Bab 3.6 & Persamaan 3.19)."""
        if luas <= 0.05:
            return "Aman"
        elif luas <= 5.0:
            return "Ringan"
        elif luas <= 15.0:
            return "Sedang"
        else:
            return "Berat"

    def forecast(
        self,
        kecamatan_id: int,
        opt_id: int,
        start_year: int,
        start_month: int,
        initial_lag_serangan: float,
        steps: int = 6,
    ) -> List[Dict[str, Any]]:
        """Melakukan peramalan rekursif 1 sampai H langkah ke depan."""
        model = self._load_model()
        results: List[Dict[str, Any]] = []

        curr_year = start_year
        curr_month = start_month
        curr_lag_serangan = max(0.0, float(initial_lag_serangan))

        for step in range(1, steps + 1):
            # Ambil cuaca klimatologis untuk bulan saat ini sebagai proxy lag cuaca
            lag_ch, lag_hh = self.climatology.get_weather_for(kecamatan_id, curr_month)

            input_df = pd.DataFrame(
                [
                    {
                        "tahun": curr_year,
                        "bulan": curr_month,
                        "kecamatan_id": kecamatan_id,
                        "opt_id": opt_id,
                        "lag_serangan": curr_lag_serangan,
                        "lag_curah_hujan": lag_ch,
                        "lag_hari_hujan": lag_hh,
                    }
                ]
            )[DataPreprocessor.FEATURE_COLUMNS]

            pred_val = float(model.predict(input_df)[0])
            pred_val = max(0.0, round(pred_val, 2))  # non-negative clamping

            results.append(
                {
                    "step": step,
                    "tahun": curr_year,
                    "bulan": curr_month,
                    "kecamatan_id": kecamatan_id,
                    "opt_id": opt_id,
                    "predicted_luas": pred_val,
                    "risk_category": self.classify_risk(pred_val),
                }
            )

            # Recursive step: update lag serangan untuk iterasi bulan berikutnya
            curr_lag_serangan = pred_val

            # Increment bulan dan tahun
            curr_month += 1
            if curr_month > 12:
                curr_month = 1
                curr_year += 1

        return results
```

- [x] **Step 4: Jalankan test dan pastikan lulus**

Run: `pytest apps/ml/tests/test_forecaster.py -v`
Expected: PASS.

---

### Task 6: Endpoint REST API FastAPI & Integrasi

**Files:**
- Modify: `apps/ml/main.py`
- Create: `apps/ml/tests/test_api.py`

**Interfaces:**
- `POST /api/ml/train`: Request body `{ "tune_hyperparameters": false }`, Response metadata model evaluasi.
- `POST /api/ml/forecast`: Request body `{ "kecamatan_id": 1, "opt_id": 1, "start_year": 2025, "start_month": 1, "steps": 6 }`, Response list peramalan.
- `GET /api/ml/evaluation`: Mengambil metadata performa model aktif.
- `GET /api/ml/climatology`: Mengambil data baseline iklim per kecamatan.

- [x] **Step 1: Tulis integration test untuk FastAPI endpoints**

Buat file `apps/ml/tests/test_api.py`:
```python
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_api_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert "status" in response.json()


def test_api_evaluation_endpoint():
    response = client.get("/api/ml/evaluation")
    assert response.status_code == 200
    assert "success" in response.json()


def test_api_climatology_endpoint():
    response = client.get("/api/ml/climatology")
    assert response.status_code == 200
    assert "data" in response.json()
```

- [x] **Step 2: Jalankan test API untuk melihat status saat ini**

Run: `pytest apps/ml/tests/test_api.py -v`
Expected: FAIL pada endpoint `/api/ml/evaluation` dan `/api/ml/climatology` (404 Not Found).

- [x] **Step 3: Update `apps/ml/main.py` untuk mengimplementasikan endpoint ML**

Di `apps/ml/main.py`, tambahkan skema Pydantic dan rute API:
```python
from pydantic import BaseModel, Field
from app.core.climatology import ClimatologyEngine
from app.core.forecaster import RecursiveForecaster
from app.core.preprocessor import DataPreprocessor
from app.core.trainer import ModelTrainer

# Shared global climatology instance
climatology_engine = ClimatologyEngine()


class TrainRequest(BaseModel):
    tune_hyperparameters: bool = False
    split_year: int = 2024


class ForecastRequest(BaseModel):
    kecamatan_id: int
    opt_id: int
    start_year: int = Field(..., ge=2000, le=2100)
    start_month: int = Field(..., ge=1, le=12)
    initial_lag_serangan: Optional[float] = 0.0
    steps: int = Field(6, ge=1, le=12)


@app.post("/api/ml/train", tags=["Machine Learning"])
def train_model(payload: TrainRequest, db: Session = Depends(get_db)):
    """Melatih ulang model Random Forest dan menyimpan metrik evaluasi."""
    service = OptService(db)
    df_opt = pd.DataFrame(service.get_histori_serangan(include_relations=False, limit=None))
    df_cuaca = pd.DataFrame(service.get_curah_hujan())

    if df_opt.empty:
        raise HTTPException(status_code=400, detail="Data histori serangan kosong di database.")

    preprocessor = DataPreprocessor()
    df_features = preprocessor.build_feature_matrix(df_opt, df_cuaca)
    train_df, test_df = preprocessor.split_train_test(df_features, split_year=payload.split_year)

    trainer = ModelTrainer()
    metadata = trainer.train(train_df, test_df, tune_hyperparameters=payload.tune_hyperparameters)

    # Sinkronisasi baseline cuaca
    climatology_engine.fit(df_cuaca)

    return {"success": True, "message": "Model berhasil dilatih", "metadata": metadata}


@app.post("/api/ml/forecast", tags=["Machine Learning"])
def forecast(payload: ForecastRequest, db: Session = Depends(get_db)):
    """Menghasilkan peramalan rekursif 1–6 bulan ke depan."""
    service = OptService(db)

    # Inisialisasi lag awal jika tidak diberikan secara manual
    initial_lag = payload.initial_lag_serangan
    if initial_lag is None or initial_lag == 0.0:
        # Cek data serangan historis 1 bulan sebelumnya
        prev_month = 12 if payload.start_month == 1 else payload.start_month - 1
        prev_year = payload.start_year - 1 if payload.start_month == 1 else payload.start_year
        recent_data = service.get_histori_serangan(
            bulan=prev_month,
            tahun=prev_year,
            kecamatan_id=payload.kecamatan_id,
            opt_id=payload.opt_id,
            limit=1,
        )
        if recent_data:
            initial_lag = float(recent_data[0].get("jumlah_serangan", 0.0))

    if not climatology_engine.baseline_map:
        climatology_engine.fit(pd.DataFrame(service.get_curah_hujan()))

    try:
        forecaster = RecursiveForecaster(climatology=climatology_engine)
        predictions = forecaster.forecast(
            kecamatan_id=payload.kecamatan_id,
            opt_id=payload.opt_id,
            start_year=payload.start_year,
            start_month=payload.start_month,
            initial_lag_serangan=initial_lag or 0.0,
            steps=payload.steps,
        )
        return {"success": True, "count": len(predictions), "data": predictions}
    except FileNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/ml/evaluation", tags=["Machine Learning"])
def get_evaluation():
    """Mengambil metadata dan metrik performa model terkini."""
    trainer = ModelTrainer()
    metadata = trainer.load_metadata()
    if not metadata:
        return {"success": True, "trained": False, "message": "Model belum dilatih."}
    return {"success": True, "trained": True, "data": metadata}


@app.get("/api/ml/climatology", tags=["Machine Learning"])
def get_climatology(db: Session = Depends(get_db)):
    """Mengambil peta baseline cuaca klimatologis bulanan per kecamatan."""
    if not climatology_engine.baseline_map:
        service = OptService(db)
        climatology_engine.fit(pd.DataFrame(service.get_curah_hujan()))
    return {"success": True, "data": climatology_engine.to_dict()}
```

- [x] **Step 4: Jalankan test API kembali dan pastikan seluruh test suite lulus**

Run: `pytest apps/ml/tests/ -v`
Expected: ALL PASS.

---

### Task 7: Verifikasi Akhir & Update Session Context

**Files:**
- Modify: `.agents/rules/CONTEXT.md`

- [x] **Step 1: Jalankan seluruh test suite di `apps/ml`**

Run: `pytest apps/ml/tests/ -v`
Expected: 100% tests passing.

- [x] **Step 2: Update dokumen `CONTEXT.md`**

Catat selesainya implementasi pipeline ML (Task 1 s.d. Task 6) di bagian Log Aktivitas & Keputusan Teknis di `.agents/rules/CONTEXT.md` dengan menyertakan tautan ke plan ini `docs/superpowers/plans/2026-11-19-ml-forecasting-pipeline.md`.
