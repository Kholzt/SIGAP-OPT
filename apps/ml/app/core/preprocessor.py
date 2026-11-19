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
