from __future__ import annotations

from typing import Optional, Tuple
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

    def merge_and_clean(
        self,
        df_opt: pd.DataFrame,
        df_cuaca: pd.DataFrame,
        kec_ids: Optional[list[int]] = None,
        opt_ids: Optional[list[int]] = None,
    ) -> pd.DataFrame:
        """Mengisi periode kosong dengan 0 (in-memory) lalu menggabungkan data cuaca berdasarkan tahun, bulan, kecamatan_id."""
        if df_opt.empty:
            return pd.DataFrame()

        opt_clean = df_opt.copy()
        opt_clean["tahun"] = opt_clean["tahun"].astype(int)
        opt_clean["bulan"] = opt_clean["bulan"].astype(int)
        opt_clean["kecamatan_id"] = opt_clean["kecamatan_id"].astype(int)
        opt_clean["opt_id"] = opt_clean["opt_id"].astype(int)
        opt_clean["jumlah_serangan"] = (
            pd.to_numeric(opt_clean["jumlah_serangan"], errors="coerce").fillna(0.0).clip(lower=0.0)
        )

        # Agregasi SUM jika terdapat lebih dari 1 record per kombinasi
        opt_agg = (
            opt_clean.groupby(["tahun", "bulan", "kecamatan_id", "opt_id"], as_index=False)["jumlah_serangan"]
            .sum()
        )

        # Bentuk grid kontinyu dari bulan pertama hingga bulan terakhir di data
        ym = opt_agg["tahun"] * 100 + opt_agg["bulan"]
        min_ym, max_ym = int(ym.min()), int(ym.max())
        start_period = pd.Period(year=min_ym // 100, month=min_ym % 100, freq="M")
        end_period = pd.Period(year=max_ym // 100, month=max_ym % 100, freq="M")
        periods = pd.period_range(start=start_period, end=end_period, freq="M")

        period_df = pd.DataFrame({"tahun": periods.year.astype(int), "bulan": periods.month.astype(int)})
        kec_ids = sorted(kec_ids) if kec_ids else sorted(opt_agg["kecamatan_id"].unique().tolist())
        opt_ids = sorted(opt_ids) if opt_ids else sorted(opt_agg["opt_id"].unique().tolist())

        grid = (
            period_df.merge(pd.DataFrame({"kecamatan_id": kec_ids}), how="cross")
            .merge(pd.DataFrame({"opt_id": opt_ids}), how="cross")
        )

        opt_full = pd.merge(
            grid,
            opt_agg,
            on=["tahun", "bulan", "kecamatan_id", "opt_id"],
            how="left",
        )
        opt_full["jumlah_serangan"] = opt_full["jumlah_serangan"].fillna(0.0)

        if not df_cuaca.empty:
            cuaca_clean = df_cuaca.copy()
            cuaca_clean["tahun"] = cuaca_clean["tahun"].astype(int)
            cuaca_clean["bulan"] = cuaca_clean["bulan"].astype(int)
            cuaca_clean["kecamatan_id"] = cuaca_clean["kecamatan_id"].astype(int)
            cuaca_clean["curah_hujan"] = (
                pd.to_numeric(cuaca_clean["curah_hujan"], errors="coerce").fillna(0.0).clip(lower=0.0)
            )
            cuaca_clean["hari_hujan"] = (
                pd.to_numeric(cuaca_clean["hari_hujan"], errors="coerce").fillna(0).clip(lower=0, upper=31).astype(int)
            )

            cuaca_agg = (
                cuaca_clean.groupby(["tahun", "bulan", "kecamatan_id"], as_index=False)
                .agg({"curah_hujan": "mean", "hari_hujan": "mean"})
            )
            merged = pd.merge(opt_full, cuaca_agg, on=["tahun", "bulan", "kecamatan_id"], how="left")

            # Fallback rata-rata historis per (kecamatan_id, bulan) jika ada bulan cuaca yang kosong
            clim_kec = (
                cuaca_agg.groupby(["kecamatan_id", "bulan"], as_index=False)
                .agg(ch_clim=("curah_hujan", "mean"), hh_clim=("hari_hujan", "mean"))
            )
            merged = pd.merge(merged, clim_kec, on=["kecamatan_id", "bulan"], how="left")
            merged["curah_hujan"] = merged["curah_hujan"].fillna(merged["ch_clim"])
            merged["hari_hujan"] = merged["hari_hujan"].fillna(merged["hh_clim"])
            merged = merged.drop(columns=["ch_clim", "hh_clim"])
        else:
            merged = opt_full.copy()
            merged["curah_hujan"] = 0.0
            merged["hari_hujan"] = 0.0

        merged["curah_hujan"] = merged["curah_hujan"].fillna(0.0)
        merged["hari_hujan"] = merged["hari_hujan"].fillna(0.0)
        return merged

    def build_feature_matrix(
        self,
        df_opt: pd.DataFrame,
        df_cuaca: pd.DataFrame,
        kec_ids: Optional[list[int]] = None,
        opt_ids: Optional[list[int]] = None,
    ) -> pd.DataFrame:
        """Membentuk matriks fitur lengkap (7 prediktor: 4 identitas + 3 variabel lag t-1)."""
        df = self.merge_and_clean(df_opt, df_cuaca, kec_ids=kec_ids, opt_ids=opt_ids)
        if df.empty:
            return pd.DataFrame()

        df = df.sort_values(["kecamatan_id", "opt_id", "tahun", "bulan"]).reset_index(drop=True)

        grouped = df.groupby(["kecamatan_id", "opt_id"])
        df["lag_serangan"] = grouped["jumlah_serangan"].shift(1)
        df["lag_curah_hujan"] = grouped["curah_hujan"].shift(1)
        df["lag_hari_hujan"] = grouped["hari_hujan"].shift(1)

        df_valid = df.dropna(subset=["lag_serangan", "lag_curah_hujan", "lag_hari_hujan"]).copy()
        return df_valid.reset_index(drop=True)

    def split_train_test(
        self,
        df_features: pd.DataFrame,
        train_ratio: float = 0.8,
        split_year: Optional[int] = None,
    ) -> Tuple[pd.DataFrame, pd.DataFrame]:
        """Time Series Split 80:20 berdasarkan urutan periode (tahun, bulan) tanpa shuffle."""
        if df_features.empty:
            return df_features.copy(), df_features.copy()

        if split_year is not None:
            train = df_features[df_features["tahun"] < split_year].copy().reset_index(drop=True)
            test = df_features[df_features["tahun"] >= split_year].copy().reset_index(drop=True)
            return train, test

        ym_series = df_features["tahun"] * 100 + df_features["bulan"]
        unique_ym = sorted(ym_series.unique().tolist())
        if len(unique_ym) < 2:
            return df_features.copy().reset_index(drop=True), df_features.iloc[0:0].copy()
        split_idx = max(1, min(len(unique_ym) - 1, int(round(len(unique_ym) * train_ratio))))
        cutoff_ym = unique_ym[split_idx]

        train = df_features[ym_series < cutoff_ym].copy().reset_index(drop=True)
        test = df_features[ym_series >= cutoff_ym].copy().reset_index(drop=True)
        return train, test
