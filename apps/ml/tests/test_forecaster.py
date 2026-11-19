import os
import sys
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.core.climatology import ClimatologyEngine
from app.core.forecaster import RecursiveForecaster


def test_recursive_forecasting_generates_six_months(tmp_path):
    # Buat dummy model
    model = RandomForestRegressor(n_estimators=5, random_state=42)
    X = pd.DataFrame(
        [
            {
                "tahun": 2024,
                "bulan": 1,
                "kecamatan_id": 1,
                "opt_id": 1,
                "lag_serangan": 10.0,
                "lag_curah_hujan": 100.0,
                "lag_hari_hujan": 10.0,
            },
            {
                "tahun": 2024,
                "bulan": 2,
                "kecamatan_id": 1,
                "opt_id": 1,
                "lag_serangan": 12.0,
                "lag_curah_hujan": 120.0,
                "lag_hari_hujan": 12.0,
            },
        ]
    )
    y = [12.0, 15.0]
    model.fit(X, y)

    model_path = str(tmp_path / "model.joblib")
    joblib.dump(model, model_path)

    climatology = ClimatologyEngine()
    climatology.fit(
        pd.DataFrame([{"kecamatan_id": 1, "bulan": m, "curah_hujan": 100.0, "hari_hujan": 10} for m in range(1, 13)])
    )

    forecaster = RecursiveForecaster(model_path=model_path, climatology=climatology)
    predictions = forecaster.forecast(
        kecamatan_id=1,
        opt_id=1,
        start_year=2025,
        start_month=1,
        initial_lag_serangan=10.0,
        steps=6,
    )

    assert len(predictions) == 6
    assert predictions[0]["bulan"] == 1
    assert predictions[5]["bulan"] == 6
    for p in predictions:
        assert "predicted_luas" in p
        assert "risk_category" in p
        assert p["risk_category"] in ["Aman", "Ringan", "Sedang", "Berat"]
