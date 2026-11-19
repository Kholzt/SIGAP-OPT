import os
import sys
import pandas as pd

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.core.trainer import ModelTrainer


def test_model_trainer_training_and_evaluation(tmp_path):
    trainer = ModelTrainer(model_dir=str(tmp_path))

    # Mock dataset kecil (40 baris dengan 7 kolom prediktor + target)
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
