from __future__ import annotations

from typing import Optional
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src.db import (
    load_cuaca_df,
    load_latest_cuaca_map,
    load_latest_serangan_map,
    load_master_ids,
    load_serangan_df,
    test_db_connection,
)
from src.forecaster import ClimatologyEngine, RecursiveForecaster
from src.preprocessor import DataPreprocessor
from src.trainer import ModelTrainer

app = FastAPI(
    title="SIGAP-TANI ML Forecasting API",
    description="Service Machine Learning Random Forest untuk prediksi luas serangan OPT padi",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TrainRequest(BaseModel):
    tune_hyperparameters: bool = False
    split_year: Optional[int] = None


class ForecastRequest(BaseModel):
    kecamatan_id: Optional[int] = None
    opt_id: Optional[int] = None
    start_year: int = Field(..., ge=2000, le=2100)
    start_month: int = Field(..., ge=1, le=12)
    initial_lag_serangan: Optional[float] = None
    steps: int = Field(6, ge=1, le=12)


@app.get("/", tags=["Health"])
def root():
    return {
        "status": "online",
        "app": "SIGAP-TANI ML API",
        "version": "1.0.0",
        "database_connected": test_db_connection(),
    }


@app.get("/health", tags=["Health"])
def health_check():
    db_ok = test_db_connection()
    if not db_ok:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection failed",
        )
    return {"status": "healthy", "database": True}


@app.post("/api/ml/train", tags=["Machine Learning"])
def train_model(payload: TrainRequest = TrainRequest()):
    """Melatih model Random Forest dari data MySQL dan menyimpan metrik evaluasi."""
    df_opt = load_serangan_df()
    if df_opt.empty:
        raise HTTPException(status_code=400, detail="Data histori serangan kosong di database.")

    df_cuaca = load_cuaca_df()

    preprocessor = DataPreprocessor()
    df_features = preprocessor.build_feature_matrix(df_opt, df_cuaca)
    train_df, test_df = preprocessor.split_train_test(df_features, split_year=payload.split_year)

    trainer = ModelTrainer()
    metadata = trainer.train(train_df, test_df, tune_hyperparameters=payload.tune_hyperparameters)

    climatology = ClimatologyEngine()
    climatology.fit(df_cuaca)
    climatology.save()

    return {"success": True, "message": "Model berhasil dilatih", "metadata": metadata}


@app.post("/api/ml/forecast", tags=["Machine Learning"])
def forecast(payload: ForecastRequest):
    """Menghasilkan peramalan rekursif 1-6 bulan dengan filter opsional kecamatan_id dan opt_id."""
    prev_month = 12 if payload.start_month == 1 else payload.start_month - 1
    prev_year = payload.start_year - 1 if payload.start_month == 1 else payload.start_year

    if payload.kecamatan_id is not None and payload.opt_id is not None:
        kec_ids = [payload.kecamatan_id]
        opt_ids = [payload.opt_id]
    else:
        all_kec, all_opt = load_master_ids()
        kec_ids = [payload.kecamatan_id] if payload.kecamatan_id is not None else all_kec
        opt_ids = [payload.opt_id] if payload.opt_id is not None else all_opt

    if not kec_ids or not opt_ids:
        raise HTTPException(status_code=400, detail="Master kecamatan atau OPT kosong di database.")

    serangan_map = (
        load_latest_serangan_map(prev_year, prev_month)
        if payload.initial_lag_serangan is None
        else {}
    )
    cuaca_map = load_latest_cuaca_map(prev_year, prev_month)

    climatology = ClimatologyEngine()
    if not climatology.load():
        climatology.fit(load_cuaca_df())
        climatology.save()

    try:
        forecaster = RecursiveForecaster(climatology=climatology)
        all_predictions = []

        for kec_id in kec_ids:
            weather_t1 = cuaca_map.get(kec_id)
            for opt_id in opt_ids:
                init_lag = (
                    payload.initial_lag_serangan
                    if payload.initial_lag_serangan is not None
                    else serangan_map.get((kec_id, opt_id), 0.0)
                )
                preds = forecaster.forecast(
                    kecamatan_id=kec_id,
                    opt_id=opt_id,
                    start_year=payload.start_year,
                    start_month=payload.start_month,
                    initial_lag_serangan=init_lag,
                    steps=payload.steps,
                    initial_weather=weather_t1,
                )
                all_predictions.extend(preds)

        categories = RecursiveForecaster.classify_equal_interval(
            [r["predicted_luas"] for r in all_predictions]
        )
        for row, cat in zip(all_predictions, categories):
            row["risk_category"] = cat

        return {"success": True, "count": len(all_predictions), "data": all_predictions}
    except FileNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/ml/evaluation", tags=["Machine Learning"])
def get_evaluation():
    """Mengambil metadata dan metrik performa model terkini."""
    metadata = ModelTrainer().load_metadata()
    if not metadata:
        return {"success": True, "trained": False, "message": "Model belum dilatih."}
    return {"success": True, "trained": True, "data": metadata}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=8001, reload=True)
