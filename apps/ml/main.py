from __future__ import annotations

from typing import Any, Dict, List, Optional

import pandas as pd
from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.config.db import get_db, test_db_connection
from app.core.climatology import ClimatologyEngine
from app.core.forecaster import RecursiveForecaster
from app.core.preprocessor import DataPreprocessor
from app.core.trainer import ModelTrainer
from app.src.services.opt_service import OptService

# Shared global climatology instance
climatology_engine = ClimatologyEngine()

app = FastAPI(
    title="SIGAP-TANI Forecasting Backend API",
    description="Backend API dan Machine Learning Forecasting Luas Serangan OPT menggunakan Random Forest",
    version="1.0.0",
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Health"])
def root():
    """Root endpoint untuk memeriksa status API."""
    return {
        "status": "online",
        "app": "SIGAP-TANI Backend API",
        "version": "1.0.0",
        "database_connected": test_db_connection(),
    }


@app.get("/health", tags=["Health"])
def health_check():
    """Health check endpoint untuk monitoring."""
    try:
        db_ok = test_db_connection()
        return {"status": "healthy" if db_ok else "degraded", "database": db_ok}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Database connection error: {str(e)}",
        )


@app.get("/api/histori", tags=["Histori OPT"])
def get_histori(
    bulan: Optional[int] = Query(None, ge=1, le=12, description="Filter bulan (1-12)"),
    tahun: Optional[int] = Query(None, ge=2000, description="Filter tahun"),
    kecamatan_id: Optional[int] = Query(None, description="Filter ID Kecamatan"),
    opt_id: Optional[int] = Query(None, description="Filter ID OPT"),
    musim_tanaman: Optional[str] = Query(None, description="Filter musim tanaman (contoh: '24/25')"),
    include_relations: bool = Query(True, description="Sertakan nama kecamatan dan nama OPT"),
    limit: int = Query(50, ge=1, le=1000, description="Jumlah record maksimal"),
    offset: int = Query(0, ge=0, description="Offset data"),
    db: Session = Depends(get_db),
):
    """Mengambil daftar histori serangan OPT dengan filter dinamis."""
    service = OptService(db)
    data = service.get_histori_serangan(
        bulan=bulan,
        tahun=tahun,
        kecamatan_id=kecamatan_id,
        opt_id=opt_id,
        musim_tanaman=musim_tanaman,
        include_relations=include_relations,
        limit=limit,
        offset=offset,
    )
    total = service.count_histori_serangan(
        bulan=bulan,
        tahun=tahun,
        kecamatan_id=kecamatan_id,
        opt_id=opt_id,
        musim_tanaman=musim_tanaman,
    )
    return {
        "success": True,
        "total": total,
        "count": len(data),
        "limit": limit,
        "offset": offset,
        "data": data,
    }


@app.get("/api/master/kecamatan", tags=["Master Data"])
def get_kecamatan(db: Session = Depends(get_db)):
    """Mengambil daftar seluruh kecamatan."""
    service = OptService(db)
    return {"success": True, "data": service.get_kecamatan_list()}


@app.get("/api/master/opt", tags=["Master Data"])
def get_opt(db: Session = Depends(get_db)):
    """Mengambil daftar seluruh jenis OPT."""
    service = OptService(db)
    return {"success": True, "data": service.get_opt_list()}


@app.get("/api/master/summary", tags=["Master Data"])
def get_summary(db: Session = Depends(get_db)):
    """Mengambil ringkasan data ketersediaan (tahun, musim, total record)."""
    service = OptService(db)
    min_yr, max_yr = service.get_year_range()
    return {
        "success": True,
        "total_records": service.count_histori_serangan(),
        "year_range": {"min_year": min_yr, "max_year": max_yr},
        "musim_tanaman_list": service.get_distinct_musim_tanaman(),
        "total_kecamatan": len(service.get_kecamatan_list()),
        "total_opt": len(service.get_opt_list()),
    }


class TrainRequest(BaseModel):
    tune_hyperparameters: bool = False
    split_year: int = 2024


class ForecastRequest(BaseModel):
    kecamatan_id: int
    opt_id: int
    start_year: int = Field(..., ge=2000, le=2100)
    start_month: int = Field(..., ge=1, le=12)
    initial_lag_serangan: Optional[float] = 0.0
    steps: int = Field(6, ge=1, le=12)


@app.post("/api/ml/train", tags=["Machine Learning"])
def train_model(payload: TrainRequest = TrainRequest(), db: Session = Depends(get_db)):
    """Melatih ulang model Random Forest dan menyimpan metrik evaluasi."""
    service = OptService(db)
    df_opt = pd.DataFrame(service.get_histori_serangan(include_relations=False, limit=None))
    df_cuaca = pd.DataFrame(service.get_curah_hujan())

    if df_opt.empty:
        raise HTTPException(status_code=400, detail="Data histori serangan kosong di database.")

    preprocessor = DataPreprocessor()
    df_features = preprocessor.build_feature_matrix(df_opt, df_cuaca)
    train_df, test_df = preprocessor.split_train_test(df_features, split_year=payload.split_year)

    trainer = ModelTrainer()
    metadata = trainer.train(train_df, test_df, tune_hyperparameters=payload.tune_hyperparameters)

    # Sinkronisasi baseline cuaca
    climatology_engine.fit(df_cuaca)

    return {"success": True, "message": "Model berhasil dilatih", "metadata": metadata}


@app.post("/api/ml/forecast", tags=["Machine Learning"])
def forecast(payload: ForecastRequest, db: Session = Depends(get_db)):
    """Menghasilkan peramalan rekursif 1–6 bulan ke depan."""
    service = OptService(db)

    # Inisialisasi lag awal jika tidak diberikan secara manual
    initial_lag = payload.initial_lag_serangan
    if initial_lag is None or initial_lag == 0.0:
        prev_month = 12 if payload.start_month == 1 else payload.start_month - 1
        prev_year = payload.start_year - 1 if payload.start_month == 1 else payload.start_year
        recent_data = service.get_histori_serangan(
            bulan=prev_month,
            tahun=prev_year,
            kecamatan_id=payload.kecamatan_id,
            opt_id=payload.opt_id,
            limit=1,
        )
        if recent_data:
            initial_lag = float(recent_data[0].get("jumlah_serangan", 0.0))

    if not climatology_engine.baseline_map:
        climatology_engine.fit(pd.DataFrame(service.get_curah_hujan()))

    try:
        forecaster = RecursiveForecaster(climatology=climatology_engine)
        predictions = forecaster.forecast(
            kecamatan_id=payload.kecamatan_id,
            opt_id=payload.opt_id,
            start_year=payload.start_year,
            start_month=payload.start_month,
            initial_lag_serangan=initial_lag or 0.0,
            steps=payload.steps,
        )
        return {"success": True, "count": len(predictions), "data": predictions}
    except FileNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/ml/evaluation", tags=["Machine Learning"])
def get_evaluation():
    """Mengambil metadata dan metrik performa model terkini."""
    trainer = ModelTrainer()
    metadata = trainer.load_metadata()
    if not metadata:
        return {"success": True, "trained": False, "message": "Model belum dilatih."}
    return {"success": True, "trained": True, "data": metadata}


@app.get("/api/ml/climatology", tags=["Machine Learning"])
def get_climatology(db: Session = Depends(get_db)):
    """Mengambil peta baseline cuaca klimatologis bulanan per kecamatan."""
    if not climatology_engine.baseline_map:
        service = OptService(db)
        climatology_engine.fit(pd.DataFrame(service.get_curah_hujan()))
    return {"success": True, "data": climatology_engine.to_dict()}



if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main.py:app", host="127.0.0.1", port=8000, reload=True)
