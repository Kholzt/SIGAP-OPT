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
