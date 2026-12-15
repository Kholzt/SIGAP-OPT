import os
import sys
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.trainer import ModelTrainer


def test_model_trainer_training_and_evaluation(tmp_path):
    trainer = ModelTrainer(model_dir=str(tmp_path))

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
    assert set(result["feature_importances"].keys()) == {
        "tahun", "bulan", "kecamatan_id", "opt_id",
        "lag_serangan", "lag_curah_hujan", "lag_hari_hujan",
    }


def test_model_trainer_grid_search_and_empty_guard(tmp_path):
    import pytest

    trainer = ModelTrainer(model_dir=str(tmp_path))
    with pytest.raises(ValueError):
        trainer.train(pd.DataFrame(), pd.DataFrame())

    rows = [
        {
            "tahun": 2021 + (i // 12),
            "bulan": (i % 12) + 1,
            "kecamatan_id": 1,
            "opt_id": 1,
            "lag_serangan": float(i % 8),
            "lag_curah_hujan": float(i * 4),
            "lag_hari_hujan": float(i % 12),
            "jumlah_serangan": float((i % 8) * 1.1),
        }
        for i in range(24)
    ]
    df = pd.DataFrame(rows)
    result = trainer.train(df.iloc[:18], df.iloc[18:], tune_hyperparameters=True)
    assert "n_estimators" in result["best_params"]
