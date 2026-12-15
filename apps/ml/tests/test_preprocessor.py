import os
import sys
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.preprocessor import DataPreprocessor


def test_build_feature_matrix_zero_fills_gaps_and_weather_fallback():
    preprocessor = DataPreprocessor()

    # Bulan 1 dan Bulan 3 tercatat, Bulan 2 kosong -> harus terisi 0.0 dan lag Bulan 3 = 0.0 (bukan 10.0)
    df_opt = pd.DataFrame(
        [
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 10.0},
            {"tahun": 2023, "bulan": 3, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 15.0},
        ]
    )
    df_cuaca = pd.DataFrame(
        [
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 120.0, "hari_hujan": 10},
            {"tahun": 2023, "bulan": 2, "kecamatan_id": 1, "curah_hujan": 200.0, "hari_hujan": 14},
            # Bulan 3 sengaja kosong, tapi ada historis bulan 3 di 2022 -> harus fallback ke 90.0
            {"tahun": 2022, "bulan": 3, "kecamatan_id": 1, "curah_hujan": 90.0, "hari_hujan": 8},
        ]
    )

    result = preprocessor.build_feature_matrix(df_opt, df_cuaca)

    # Bulan 2 dan Bulan 3 ada di result
    row_b2 = result[(result["tahun"] == 2023) & (result["bulan"] == 2)].iloc[0]
    assert row_b2["jumlah_serangan"] == 0.0
    assert row_b2["lag_serangan"] == 10.0
    assert row_b2["lag_curah_hujan"] == 120.0

    row_b3 = result[(result["tahun"] == 2023) & (result["bulan"] == 3)].iloc[0]
    assert row_b3["lag_serangan"] == 0.0
    assert row_b3["lag_curah_hujan"] == 200.0
    assert row_b3["curah_hujan"] == 90.0


def test_time_series_split_auto_80_20():
    preprocessor = DataPreprocessor()
    rows = [
        {"tahun": 2024 + (i // 12), "bulan": (i % 12) + 1, "jumlah_serangan": float(i)}
        for i in range(10)
    ]
    df = pd.DataFrame(rows)
    train, test = preprocessor.split_train_test(df, train_ratio=0.8)
    assert len(train) == 8
    assert len(test) == 2
    assert train["bulan"].max() < test["bulan"].min()


def test_time_series_split_by_year():
    preprocessor = DataPreprocessor()
    df = pd.DataFrame(
        [
            {"tahun": 2022, "bulan": 1, "jumlah_serangan": 5.0},
            {"tahun": 2023, "bulan": 1, "jumlah_serangan": 8.0},
            {"tahun": 2024, "bulan": 1, "jumlah_serangan": 12.0},
            {"tahun": 2025, "bulan": 1, "jumlah_serangan": 14.0},
        ]
    )
    train, test = preprocessor.split_train_test(df, split_year=2024)
    assert len(train) == 2
    assert (train["tahun"] < 2024).all()
    assert len(test) == 2
    assert (test["tahun"] >= 2024).all()


def test_sum_aggregation_optional_master_ids_and_single_period_split():
    preprocessor = DataPreprocessor()
    df_opt = pd.DataFrame(
        [
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 4.0},
            {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 6.0},
            {"tahun": 2023, "bulan": 2, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 5.0},
        ]
    )
    result = preprocessor.build_feature_matrix(df_opt, pd.DataFrame(), kec_ids=[1, 2], opt_ids=[1])
    row_k1 = result[result["kecamatan_id"] == 1].iloc[0]
    row_k2 = result[result["kecamatan_id"] == 2].iloc[0]
    assert row_k1["lag_serangan"] == 10.0  # 4.0 + 6.0
    assert row_k2["jumlah_serangan"] == 0.0

    train, test = preprocessor.split_train_test(result)
    assert len(train) == 2 and len(test) == 0
