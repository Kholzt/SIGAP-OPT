from __future__ import annotations

import json
import os
from typing import Any, Dict, List, Optional, Tuple
import joblib
import pandas as pd

from src.preprocessor import DataPreprocessor


class ClimatologyEngine:
    """Mesin kalkulasi & persistensi baseline klimatologis bulanan (WMO standard)."""

    def __init__(self, path: str = "saved_models/climatology.json"):
        self.path = path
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

    def save(self) -> None:
        os.makedirs(os.path.dirname(self.path) or ".", exist_ok=True)
        with open(self.path, "w", encoding="utf-8") as f:
            json.dump(self.to_dict(), f, indent=2)

    def load(self) -> bool:
        if not os.path.exists(self.path):
            return False
        with open(self.path, "r", encoding="utf-8") as f:
            raw = json.load(f)
        self.baseline_map = {
            tuple(map(int, k.split("_"))): (float(v["curah_hujan"]), float(v["hari_hujan"]))
            for k, v in raw.items()
        }
        return True

    def get_weather_for(self, kecamatan_id: int, bulan: int) -> Tuple[float, float]:
        return self.baseline_map.get((kecamatan_id, bulan), (0.0, 0.0))

    def to_dict(self) -> Dict[str, Dict[str, float]]:
        return {
            f"{k[0]}_{k[1]}": {"curah_hujan": v[0], "hari_hujan": v[1]}
            for k, v in self.baseline_map.items()
        }


class RecursiveForecaster:
    """Mesin Recursive Multi-step Forecasting 1-6 bulan dengan Equal Interval Classification."""

    RISK_LABELS = ["Aman", "Ringan", "Sedang", "Berat"]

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
    def classify_fixed(luas: float) -> str:
        """Fallback klasifikasi saat max == min atau nilai tunggal."""
        if luas <= 0.05:
            return "Aman"
        elif luas <= 5.0:
            return "Ringan"
        elif luas <= 15.0:
            return "Sedang"
        return "Berat"

    @classmethod
    def classify_equal_interval(cls, values: List[float]) -> List[str]:
        """Equal Interval Classification sesuai Bab 2 Persamaan 2.11: Interval = (max - min) / 4."""
        if not values:
            return []
        min_val = min(values)
        max_val = max(values)
        if max_val - min_val < 0.01:
            return [cls.classify_fixed(v) for v in values]

        interval = (max_val - min_val) / 4.0
        labels: List[str] = []
        for v in values:
            if v <= min_val + interval:
                labels.append("Aman")
            elif v <= min_val + 2 * interval:
                labels.append("Ringan")
            elif v <= min_val + 3 * interval:
                labels.append("Sedang")
            else:
                labels.append("Berat")
        return labels

    def forecast(
        self,
        kecamatan_id: int,
        opt_id: int,
        start_year: int,
        start_month: int,
        initial_lag_serangan: float,
        steps: int = 6,
        initial_weather: Optional[Tuple[float, float]] = None,
    ) -> List[Dict[str, Any]]:
        """Melakukan peramalan rekursif 1 sampai H langkah ke depan."""
        model = self._load_model()
        results: List[Dict[str, Any]] = []

        curr_year = start_year
        curr_month = start_month
        curr_lag_serangan = max(0.0, float(initial_lag_serangan))

        for step in range(1, steps + 1):
            prev_month = 12 if curr_month == 1 else curr_month - 1
            if step == 1 and initial_weather is not None:
                lag_ch, lag_hh = initial_weather
            else:
                lag_ch, lag_hh = self.climatology.get_weather_for(kecamatan_id, prev_month)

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
            # Zero-threshold clamping sesuai Bab 3: < 0.01 ha dibulatkan ke 0.0
            pred_val = 0.0 if pred_val < 0.01 else round(pred_val, 2)

            results.append(
                {
                    "step": step,
                    "tahun": curr_year,
                    "bulan": curr_month,
                    "kecamatan_id": kecamatan_id,
                    "opt_id": opt_id,
                    "predicted_luas": pred_val,
                }
            )

            curr_lag_serangan = pred_val
            curr_month += 1
            if curr_month > 12:
                curr_month = 1
                curr_year += 1

        categories = self.classify_equal_interval([r["predicted_luas"] for r in results])
        for row, cat in zip(results, categories):
            row["risk_category"] = cat

        return results
