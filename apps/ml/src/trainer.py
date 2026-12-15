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

from src.preprocessor import DataPreprocessor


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
        if train_df.empty:
            raise ValueError("Data latih (train_df) kosong, model tidak dapat dilatih.")

        feature_cols = DataPreprocessor.FEATURE_COLUMNS
        target_col = DataPreprocessor.TARGET_COLUMN

        X_train = train_df[feature_cols]
        y_train = train_df[target_col]

        if tune_hyperparameters:
            tscv = TimeSeriesSplit(n_splits=3)
            param_grid = {
                "n_estimators": [100, 200],
                "max_depth": [5, 6, 8, 10],
                "min_samples_leaf": [5, 10, 15],
                "max_features": ["sqrt", 1.0],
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
                n_estimators=200,
                max_depth=6,
                min_samples_leaf=15,
                max_features="sqrt",
                random_state=42,
                n_jobs=-1,
            )
            model.fit(X_train, y_train)
            best_params = model.get_params()

        if not test_df.empty:
            X_test = test_df[feature_cols]
            y_test = test_df[target_col]
            y_pred = model.predict(X_test)
            mae = float(mean_absolute_error(y_test, y_pred))
            rmse = float(np.sqrt(mean_squared_error(y_test, y_pred)))
            r2 = float(r2_score(y_test, y_pred))
        else:
            mae, rmse, r2 = 0.0, 0.0, 0.0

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
            "best_params": {
                k: str(v)
                for k, v in best_params.items()
                if k in ["n_estimators", "max_depth", "min_samples_split", "min_samples_leaf", "max_features"]
            },
            "feature_importances": {
                col: round(float(imp), 4)
                for col, imp in zip(feature_cols, model.feature_importances_)
            },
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
