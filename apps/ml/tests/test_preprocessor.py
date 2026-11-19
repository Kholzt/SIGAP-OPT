import os
import sys
import numpy as np
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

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
