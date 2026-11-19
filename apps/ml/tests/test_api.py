import os
import sys
from unittest.mock import MagicMock

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from app.config.db import get_db
from app.core.climatology import ClimatologyEngine
import main
from main import app, climatology_engine

client = TestClient(app)


def override_get_db():
    mock_session = MagicMock()
    try:
        yield mock_session
    finally:
        pass


app.dependency_overrides[get_db] = override_get_db


def test_api_health():
    response = client.get("/health")
    assert response.status_code in [200, 503]


def test_api_evaluation_endpoint():
    response = client.get("/api/ml/evaluation")
    assert response.status_code == 200
    assert "success" in response.json()


def test_api_climatology_endpoint():
    # Set mock baseline pada climatology_engine
    climatology_engine.baseline_map = {(1, 1): (150.0, 15.0)}
    response = client.get("/api/ml/climatology")
    assert response.status_code == 200
    assert "data" in response.json()
    assert "1_1" in response.json()["data"]


def test_api_forecast_endpoint():
    # Pastikan model tersedia di saved_models/
    from unittest.mock import patch
    with patch("app.core.forecaster.RecursiveForecaster.forecast") as mock_forecast:
        mock_forecast.return_value = [
            {"step": 1, "tahun": 2025, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "predicted_luas": 5.2, "risk_category": "Sedang"}
        ]
        response = client.post(
            "/api/ml/forecast",
            json={
                "kecamatan_id": 1,
                "opt_id": 1,
                "start_year": 2025,
                "start_month": 1,
                "initial_lag_serangan": 5.0,
                "steps": 1,
            },
        )
        assert response.status_code == 200
        assert response.json()["success"] is True
        assert len(response.json()["data"]) == 1

