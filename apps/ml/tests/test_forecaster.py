import os
import sys
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestRegressor

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.forecaster import ClimatologyEngine, RecursiveForecaster


def test_climatology_baseline_save_load(tmp_path):
    clim_path = str(tmp_path / "climatology.json")
    df_cuaca = pd.DataFrame(
        [
            {"tahun": 2020, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 100.0, "hari_hujan": 10},
            {"tahun": 2021, "bulan": 1, "kecamatan_id": 1, "curah_hujan": 200.0, "hari_hujan": 20},
        ]
    )
    engine = ClimatologyEngine(path=clim_path)
    engine.fit(df_cuaca)
    engine.save()

    loaded = ClimatologyEngine(path=clim_path)
    assert loaded.load() is True
    ch, hh = loaded.get_weather_for(kecamatan_id=1, bulan=1)
    assert ch == 150.0
    assert hh == 15.0


def test_recursive_forecasting_generates_six_months(tmp_path):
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

    climatology = ClimatologyEngine(path=str(tmp_path / "clim.json"))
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


def test_equal_interval_classification():
    cats = RecursiveForecaster.classify_equal_interval([0.0, 4.0, 8.0, 12.0])
    assert cats == ["Aman", "Ringan", "Sedang", "Berat"]


def test_forecast_clamping_initial_weather_and_equal_interval_fallback(tmp_path):
    model = RandomForestRegressor(n_estimators=2, random_state=42)
    X = pd.DataFrame(
        [
            {
                "tahun": 2024, "bulan": 1, "kecamatan_id": 1, "opt_id": 1,
                "lag_serangan": 0.0, "lag_curah_hujan": 0.0, "lag_hari_hujan": 0.0,
            },
            {
                "tahun": 2024, "bulan": 2, "kecamatan_id": 1, "opt_id": 1,
                "lag_serangan": 0.0, "lag_curah_hujan": 100.0, "lag_hari_hujan": 10.0,
            },
        ]
    )
    model.fit(X, [0.001, 0.001])  # < 0.01 -> harus di-clamp ke 0.0
    model_path = str(tmp_path / "model_zero.joblib")
    joblib.dump(model, model_path)

    forecaster = RecursiveForecaster(model_path=model_path, climatology=ClimatologyEngine(path=str(tmp_path / "c.json")))
    preds = forecaster.forecast(
        kecamatan_id=1, opt_id=1, start_year=2025, start_month=1,
        initial_lag_serangan=0.0, steps=2, initial_weather=(180.0, 14.0),
    )
    assert [p["predicted_luas"] for p in preds] == [0.0, 0.0]

    # Fallback Equal Interval saat max - min < 0.01
    assert RecursiveForecaster.classify_equal_interval([0.02, 0.02]) == ["Aman", "Aman"]
    assert RecursiveForecaster.classify_equal_interval([10.0, 10.0]) == ["Sedang", "Sedang"]
