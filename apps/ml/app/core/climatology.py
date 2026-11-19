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
