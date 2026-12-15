import os
import sys
from unittest.mock import patch

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_api_health():
    with patch("main.test_db_connection", return_value=True):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"


def test_api_evaluation_endpoint():
    response = client.get("/api/ml/evaluation")
    assert response.status_code == 200
    assert "success" in response.json()


def test_api_forecast_single_filter():
    with patch("main.load_latest_serangan_map", return_value={(1, 1): 5.0}), patch(
        "main.load_latest_cuaca_map", return_value={1: (150.0, 12.0)}
    ), patch("src.forecaster.ClimatologyEngine.load", return_value=True), patch(
        "src.forecaster.RecursiveForecaster.forecast"
    ) as mock_forecast:
        mock_forecast.return_value = [
            {
                "step": 1,
                "tahun": 2025,
                "bulan": 1,
                "kecamatan_id": 1,
                "opt_id": 1,
                "predicted_luas": 5.2,
                "risk_category": "Sedang",
            }
        ]
        response = client.post(
            "/api/ml/forecast",
            json={
                "kecamatan_id": 1,
                "opt_id": 1,
                "start_year": 2025,
                "start_month": 1,
                "steps": 1,
            },
        )
        assert response.status_code == 200
        assert response.json()["success"] is True
        assert len(response.json()["data"]) == 1


def test_api_forecast_optional_all_kecamatan():
    with patch("main.load_master_ids", return_value=([1, 2], [1])), patch(
        "main.load_latest_serangan_map", return_value={(1, 1): 2.0, (2, 1): 10.0}
    ), patch("main.load_latest_cuaca_map", return_value={}), patch(
        "src.forecaster.ClimatologyEngine.load", return_value=True
    ), patch("src.forecaster.RecursiveForecaster.forecast") as mock_forecast:
        mock_forecast.side_effect = [
            [{"step": 1, "tahun": 2025, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "predicted_luas": 1.0}],
            [{"step": 1, "tahun": 2025, "bulan": 1, "kecamatan_id": 2, "opt_id": 1, "predicted_luas": 12.0}],
        ]
        response = client.post(
            "/api/ml/forecast",
            json={
                "opt_id": 1,
                "start_year": 2025,
                "start_month": 1,
                "steps": 1,
            },
        )
        assert response.status_code == 200
        data = response.json()["data"]
        assert len(data) == 2
        assert data[0]["risk_category"] == "Aman"
        assert data[1]["risk_category"] == "Berat"


def test_api_error_contracts_and_train_endpoint():
    with patch("main.test_db_connection", return_value=False):
        assert client.get("/health").status_code == 503

    with patch("main.load_serangan_df", return_value=__import__("pandas").DataFrame()):
        assert client.post("/api/ml/train", json={}).status_code == 400

    with patch("main.load_master_ids", return_value=([], [])):
        assert client.post("/api/ml/forecast", json={"start_year": 2025, "start_month": 1}).status_code == 400

    with patch("main.load_latest_serangan_map", return_value={}), patch(
        "main.load_latest_cuaca_map", return_value={}
    ), patch("src.forecaster.ClimatologyEngine.load", return_value=True), patch(
        "src.forecaster.RecursiveForecaster.forecast", side_effect=FileNotFoundError("Model not found")
    ):
        assert (
            client.post(
                "/api/ml/forecast",
                json={"kecamatan_id": 1, "opt_id": 1, "start_year": 2025, "start_month": 1},
            ).status_code
            == 404
        )
