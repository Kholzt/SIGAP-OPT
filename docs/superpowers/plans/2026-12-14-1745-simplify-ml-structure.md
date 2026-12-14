# Simplify `apps/ml` Structure & Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyederhanakan struktur folder dan alur data `apps/ml` menjadi struktur datar 1-level (`src/`), membaca data langsung dari MySQL via `pd.read_sql()`, memfokuskan API hanya pada layanan ML (`/health`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`), serta menyediakan `notebooks/experiment.ipynb` untuk percobaan.

**Architecture:** Menghapus layer berlapis `app/core/` dan `app/src/` (beserta ORM & endpoint master/histori yang sudah ditangani Laravel), lalu menggantinya dengan 4 modul ringkas di `src/` (`db.py`, `preprocessor.py`, `trainer.py`, `forecaster.py`), `saved_models/` untuk artefak lokal (`.joblib` + `.json`), dan `main.py` di root `apps/ml`.

**Tech Stack:** Python 3.10+, FastAPI, Pandas, Scikit-learn, SQLAlchemy (`pd.read_sql`), PyMySQL, Joblib, Pytest.

**Knowledge Base (`apps/Skripsi`):**
- `apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`: Equal Interval Classification ($\text{Interval} = (\max - \min) / 4$, Persamaan 2.11), MAE, RMSE, $R^2$.
- `apps/Skripsi/chapters/bab3-metodologi.tex`: 7 prediktor (`tahun, bulan, kecamatan_id, opt_id, lag_serangan, lag_curah_hujan, lag_hari_hujan`), Time Series Split 80:20 (`shuffle=False`, latih 2016–2023, uji 2024–2025), Grid Search (`n_estimators` [100, 200, 300], `max_depth` [10, 20, None], `min_samples_split` [2, 5, 10]), Recursive Forecasting $H=6$ bulan, WMO climatological mean baseline, dan zero-threshold clamping ($< 0.01 \text{ ha} \to 0.0$).

---

## Ringkasan Perubahan Berkas (Before → After)

| Aksi | Berkas Sebelum | Berkas Sesudah | Alasan |
|---|---|---|---|
| **Create** | `app/config/db.py`, `app/src/services/opt_service.py`, `app/src/models/opt_models.py` | `src/db.py` | Mengganti ORM & query service panjang dengan helper `pd.read_sql()` langsung ke MySQL. |
| **Move/Simplify** | `app/core/preprocessor.py` | `src/preprocessor.py` | Meratakan struktur folder ke `src/`. |
| **Move/Simplify** | `app/core/trainer.py` | `src/trainer.py` | Meratakan struktur folder ke `src/`. |
| **Merge** | `app/core/forecaster.py` + `app/core/climatology.py` | `src/forecaster.py` | Menyatukan baseline klimatologis WMO & recursive forecaster (plus simpan/muat `climatology.json`). |
| **Create** | `app/src/notebook/formatdata.ipynb`, `testing.ipynb` | `notebooks/experiment.ipynb` | 1 notebook bersih untuk eksperimen end-to-end yang langsung mengimpor modul `src/`. |
| **Modify** | `main.py` | `main.py` | Hapus endpoint `/api/histori` & `/api/master/*`; sisakan `/`, `/health`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`. |
| **Modify** | `tests/test_*.py` | `tests/test_*.py` | Sesuaikan import ke `src.*` dan hapus test ORM lama. |
| **Delete** | `app/`, `test.py`, `data/Dataset.xlsx` | *(dihapus)* | Menghilangkan duplikasi (`app/src/preprocessing.py`), file scratch, dan dataset mentah agar repo bersih. |

---

### Task 1: Buat `src/db.py` (Koneksi MySQL & Query DataFrames)

**Files:**
- Create: `apps/ml/src/__init__.py`
- Create: `apps/ml/src/db.py`
- Test: `apps/ml/tests/test_db.py`

- [ ] **Step 1: Buat `apps/ml/src/__init__.py` dan `apps/ml/src/db.py`**

```python
# apps/ml/src/db.py
from __future__ import annotations

import os
from typing import Optional
import pandas as pd
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME", "sigap_tani")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}?charset=utf8mb4"
engine = create_engine(DATABASE_URL, pool_pre_ping=True)


def test_db_connection() -> bool:
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False


def load_serangan_df() -> pd.DataFrame:
    query = """
        SELECT tahun, bulan, kecamatan_id, opt_id, jumlah_serangan
        FROM histori_serangan
        ORDER BY tahun ASC, bulan ASC, kecamatan_id ASC, opt_id ASC
    """
    return pd.read_sql(query, engine)


def load_cuaca_df() -> pd.DataFrame:
    query = """
        SELECT tahun, bulan, kecamatan_id, curah_hujan, hari_hujan
        FROM curah_hujan
        ORDER BY tahun ASC, bulan ASC, kecamatan_id ASC
    """
    return pd.read_sql(query, engine)


def load_latest_serangan(kecamatan_id: int, opt_id: int, tahun: int, bulan: int) -> float:
    query = text("""
        SELECT jumlah_serangan FROM histori_serangan
        WHERE kecamatan_id = :kecamatan_id AND opt_id = :opt_id
          AND tahun = :tahun AND bulan = :bulan
        LIMIT 1
    """)
    with engine.connect() as conn:
        row = conn.execute(query, {
            "kecamatan_id": kecamatan_id,
            "opt_id": opt_id,
            "tahun": tahun,
            "bulan": bulan,
        }).fetchone()
    return float(row[0]) if row else 0.0
```

- [ ] **Step 2: Buat `apps/ml/tests/test_db.py`**

```python
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from src import db


def test_db_helpers_exist():
    assert callable(db.test_db_connection)
    assert callable(db.load_serangan_df)
    assert callable(db.load_cuaca_df)
    assert callable(db.load_latest_serangan)
```

- [ ] **Step 3: Jalankan test**
Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_db.py -v`
Expected: PASS.

---

### Task 2: Pindahkan & Sederhanakan Core Pipeline di `src/`

**Files:**
- Create: `apps/ml/src/preprocessor.py` (dari `app/core/preprocessor.py`)
- Create: `apps/ml/src/trainer.py` (dari `app/core/trainer.py`, import `from src.preprocessor import DataPreprocessor`)
- Create: `apps/ml/src/forecaster.py` (gabungan `climatology.py` + `forecaster.py`, dengan `save_climatology()` / `load_climatology()` ke `saved_models/climatology.json`)
- Modify: `apps/ml/tests/test_preprocessor.py`, `apps/ml/tests/test_trainer.py`, `apps/ml/tests/test_forecaster.py` (update import ke `src.*`)

- [ ] **Step 1: Buat `apps/ml/src/preprocessor.py` dan `apps/ml/src/trainer.py`**

Salin isi `app/core/preprocessor.py` ke `src/preprocessor.py` (tambahkan *in-memory Cartesian grid zero-filling* opsional bila dibutuhkan saat training), dan salin `app/core/trainer.py` ke `src/trainer.py` dengan mengubah import menjadi `from src.preprocessor import DataPreprocessor` serta menyelaraskan `param_grid` GridSearch sesuai `bab3-metodologi.tex`:
```python
param_grid = {
    "n_estimators": [100, 200, 300],
    "max_depth": [10, 20, None],
    "min_samples_split": [2, 5, 10],
}
```

- [ ] **Step 2: Buat `apps/ml/src/forecaster.py`**

Gabungkan `ClimatologyEngine` dan `RecursiveForecaster` ke `src/forecaster.py`:
- Persistensi `saved_models/climatology.json` agar `/api/ml/forecast` tidak perlu query ulang seluruh tabel `curah_hujan` setiap kali dipanggil.
- *Zero-threshold clamping*: nilai prediksi `< 0.01` ha dibulatkan ke `0.0`.
- *Equal Interval Classification* dinamis sesuai Persamaan 2.11 (`bab2-tinjauan-pustaka.tex`): $\text{Interval} = (\max - \min) / 4$ untuk 4 kelas (`Aman`, `Ringan`, `Sedang`, `Berat`), dengan fallback ambang batas tetap apabila $\max == \min$.

- [ ] **Step 3: Update import pada `tests/test_preprocessor.py`, `tests/test_trainer.py`, `tests/test_forecaster.py`**

Ubah `from app.core...` menjadi `from src...`, serta gabungkan test climatology ke `tests/test_forecaster.py`.

- [ ] **Step 4: Jalankan test unit `src/`**
Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_preprocessor.py apps/ml/tests/test_trainer.py apps/ml/tests/test_forecaster.py -v`
Expected: PASS.

---

### Task 3: Sederhanakan `main.py` & Update `tests/test_api.py`

**Files:**
- Modify: `apps/ml/main.py`
- Modify: `apps/ml/tests/test_api.py`

**Rincian Perubahan `main.py`:**
- **Sebelum:** Mengimpor `app.config.db`, `app.core.*`, `app.src.services.opt_service`; memiliki endpoint `/`, `/health`, `/api/histori`, `/api/master/kecamatan`, `/api/master/opt`, `/api/master/summary`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`, `/api/ml/climatology`.
- **Sesudah:** Mengimpor `src.db`, `src.preprocessor`, `src.trainer`, `src.forecaster`; hanya memiliki endpoint `/`, `/health`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`.
- **Alasan:** Fokus 100% pada fungsi ML sesuai kesepakatan arsitektur; master data & histori sudah ditangani `apps/web` (Laravel).

- [ ] **Step 1: Rewrite `apps/ml/main.py`** dengan endpoint ringkas (`/`, `/health`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`).
- [ ] **Step 2: Update `apps/ml/tests/test_api.py`** untuk memverifikasi 4 endpoint aktif dengan mock `src.db`.
- [ ] **Step 3: Jalankan test API**
Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_api.py -v`
Expected: PASS.

---

### Task 4: Buat Notebook Percobaan `notebooks/experiment.ipynb`

**Files:**
- Create: `apps/ml/notebooks/experiment.ipynb`

- [ ] **Step 1: Buat `apps/ml/notebooks/experiment.ipynb`**

Notebook berisi 4 cell terstruktur:
1. Setup `sys.path` ke root `apps/ml` & load data via `src.db.load_serangan_df()`, `src.db.load_cuaca_df()`.
2. Preprocessing & split via `DataPreprocessor`.
3. Training & inspeksi metrik (`MAE`, `RMSE`, `R²`) via `ModelTrainer`.
4. Uji coba peramalan 6 bulan via `ClimatologyEngine` + `RecursiveForecaster`.

---

### Task 5: Bersihkan Folder Lama, Verifikasi Full Suite, & Update `CONTEXT.md`

**Files:**
- Delete: `apps/ml/app/`, `apps/ml/test.py`, `apps/ml/data/`
- Delete: `apps/ml/tests/test_opt_service.py`, `apps/ml/tests/test_climatology.py` (sudah tergantikan `test_db.py` dan `test_forecaster.py`)
- Modify: `apps/ml/.agents/rules/CONTEXT.md`

- [ ] **Step 1: Hapus direktori/file usang (`app/`, `test.py`, `data/`, test lama)**
- [ ] **Step 2: Jalankan seluruh test suite**
Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v`
Expected: ALL PASS.
- [ ] **Step 3: Perbarui struktur folder, referensi knowledge `apps/Skripsi`, & log aktivitas di `apps/ml/.agents/rules/CONTEXT.md`**
- [ ] **Step 4: Buat walkthrough** di `docs/superpowers/walkthroughs/2026-12-14-1745-simplify-ml-structure-walkthrough.md`.
