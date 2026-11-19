---
trigger: always_on
---

# Project Context & Session Log — Machine Learning Service (`apps/ml`)

> [!IMPORTANT]
> **FOKUS AKTIF MODUL ML (LOCKED SCOPE):**
> Dokumen ini adalah **Single Source of Truth (SSOT)** yang terisolasi khusus untuk modul **Machine Learning Forecasting Service (`apps/ml`)**. Seluruh perancangan fitur ML, pemrosesan data, pemodelan Random Forest, recursive forecasting 1–6 bulan, kalkulasi cuaca klimatologis, pengujian pytest, dan endpoint REST API FastAPI wajib berpusat dan mematuhi dokumen ini.

---

## 🔬 1. Identitas & Tujuan Modul ML

- **Nama Modul:** SIGAP-TANI Machine Learning Forecasting Engine & API
- **Peran Sistem:** Layanan komputasi prediktif independen yang mengeksekusi *recursive multi-step forecasting* (1 sampai 6 bulan ke depan) luas serangan OPT padi di Kabupaten Bondowoso dan menyajikan klasifikasi risiko keparahan (*Equal Interval Classification*).
- **Korelasi Sistem:** Dikonsumsi langsung oleh Web GIS Laravel/React (`apps/web`) via HTTP REST API dan berlandaskan metodologi penelitian pada naskah skripsi Bab 3 (`apps/Skripsi/naskah_latex/laporan.tex`).
- **Target OPT (6 Jenis):** Blas, Hawar Daun Bakteri (HDB), Penggerek Batang Padi (PBP), Tungro, Tikus Sawah, dan Wereng Batang Coklat (WBC).
- **Cakupan Wilayah:** 23 Kecamatan di Kabupaten Bondowoso.

---

## 🛠 2. Tech Stack & Lingkungan Kerja

- **Runtime & Bahasa:** Python 3.10+ / 3.12
- **Web Framework:** FastAPI (dengan Pydantic v2 & CORS Middleware)
- **ASGI Server:** Uvicorn
- **Machine Learning & Statistik:** Scikit-learn (RandomForestRegressor, GridSearchCV, TimeSeriesSplit), NumPy, Pandas
- **Basis Data & ORM:** MySQL 8.x, SQLAlchemy 2.x, PyMySQL, Cryptography
- **Serialisasi Model:** Joblib (`saved_models/random_forest.joblib`)
- **Testing Framework:** Pytest 8.x, HTTPX TestClient (`tests/`)
- **Konfigurasi Environment:** `python-dotenv` (`.env`)

---

## 🏗 3. Arsitektur Modul & Struktur Direktori

```text
apps/ml/
├── app/
│   ├── config/
│   │   └── db.py               # Engine SQLAlchemy, SessionLocal, get_db()
│   ├── core/                   # ENGINE KOMPUTASI INTI ML (Sesuai Bab 3)
│   │   ├── __init__.py
│   │   ├── preprocessor.py     # DataPreprocessor (agregasi, zero-clamping, 3 lag t-1, split temporal)
│   │   ├── climatology.py      # ClimatologyEngine (baseline rata-rata cuaca historis WMO)
│   │   ├── trainer.py          # ModelTrainer (RF training, GridSearch, evaluasi MAE/RMSE/R2, Joblib dump)
│   │   └── forecaster.py       # RecursiveForecaster (inferensi 1-6 bulan + Equal Interval Classification)
│   └── src/
│       ├── models/
│       │   └── opt_models.py   # SQLAlchemy ORM (Kecamatan, Opt, HistoriSerangan, CurahHujan, StatusEndemis, ModelMetadata)
│       ├── services/
│       │   └── opt_service.py  # Abstraksi query DB untuk histori serangan, curah hujan, & master data
│       └── notebook/           # Notebook eksplorasi (formatdata.ipynb, testing.ipynb)
├── saved_models/               # Lokasi file model terkompilasi (.joblib & model_metadata.json)
├── tests/                      # Pytest automated test suite
│   ├── test_api.py             # Pengujian endpoint REST API FastAPI
│   ├── test_climatology.py     # Pengujian baseline klimatologis
│   ├── test_forecaster.py      # Pengujian peramalan rekursif 6 bulan
│   ├── test_opt_service.py     # Pengujian ORM CurahHujan & query service
│   ├── test_preprocessor.py    # Pengujian feature matrix & lag features
│   └── test_trainer.py         # Pengujian training & evaluasi metrik
├── main.py                     # REST API FastAPI entrypoint
├── Dockerfile                  # Containerization Python 3.12-slim
└── requirements.txt            # Dependensi Python
```

---

## 📐 4. Aturan Pemodelan & Spesifikasi Metodologis (Bab 3 Skripsi)

1. **Vektor Fitur Masukan (7 Prediktor):**
   Vektor fitur input model dibatasi tepat 7 prediktor sesuai Bab 3.5:
   $$\mathbf{x} = [\text{tahun}, \text{bulan}, \text{kecamatan\_id}, \text{opt\_id}, ltsJ_{t-1}, chJ_{t-1}, fhJ_{t-1}]$$
   - $ltsJ_{t-1}$: Lag Luas Serangan 1 bulan sebelumnya.
   - $chJ_{t-1}$: Lag Akumulasi Curah Hujan (mm) 1 bulan sebelumnya.
   - $fhJ_{t-1}$: Lag Frekuensi Hari Hujan (hari) 1 bulan sebelumnya.

2. **Pembagian Dataset (*Time Series Split*):**
   - Data Latih (80%): Tahun $\le 2023$ (2016–2023).
   - Data Uji (20%): Tahun $\ge 2024$ (2024–2025).
   - **Tanpa Pengacakan (*Shuffle = False*):** Mencegah kebocoran data (*data leakage*).

3. **Skema Peramalan Rekursif (*Recursive Multi-step Forecasting*):**
   - Horizon peramalan $H = 6$ bulan (satu musim tanam penuh).
   - Nilai estimasi bulan $t+1$ diumpankan kembali (*fed back*) sebagai lag serangan ($ltsJ$) untuk memprediksi bulan $t+2$, hingga bulan $t+6$.
   - **Cuaca Eksogen Masa Depan:** Menggunakan rata-rata klimatologis bulanan historis per kecamatan (*monthly climatological mean baseline*) yang dihitung oleh `ClimatologyEngine`.

4. **Klasifikasi Risiko (*Equal Interval Classification*):**
   - $\le 0.05$ ha $\rightarrow$ **Aman**
   - $\le 5.0$ ha $\rightarrow$ **Ringan**
   - $\le 15.0$ ha $\rightarrow$ **Sedang**
   - $> 15.0$ ha $\rightarrow$ **Berat**

5. **Metrik Evaluasi Model:**
   - *Mean Absolute Error* (MAE)
   - *Root Mean Squared Error* (RMSE)
   - Koefisien Determinasi ($R^2$)

---

## 🔌 5. Spesifikasi REST API (`main.py`)

| Method | Endpoint | Fungsi | Payload / Response |
|---|---|---|---|
| `GET` | `/` | Status API & koneksi DB | `{ status, database_connected }` |
| `GET` | `/health` | Healthcheck monitoring | `{ status: healthy/degraded }` |
| `GET` | `/api/histori` | Filter histori serangan dinamis | Query param: bulan, tahun, kecamatan, opt, limit, offset |
| `GET` | `/api/master/kecamatan` | List master kecamatan | List ID & nama kecamatan |
| `GET` | `/api/master/opt` | List master OPT | List ID & nama jenis OPT |
| `POST` | `/api/ml/train` | Retraining model Random Forest | `{ tune_hyperparameters: bool, split_year: int }` |
| `POST` | `/api/ml/forecast` | Eksekusi recursive forecasting 1-6 bulan | `{ kecamatan_id, opt_id, start_year, start_month, steps, initial_lag_serangan }` |
| `GET` | `/api/ml/evaluation` | Ambil metrik performa model aktif | `{ trained: bool, data: { mae, rmse, r2, ... } }` |
| `GET` | `/api/ml/climatology` | Ambil baseline cuaca klimatologis | `{ data: { [kec_bulan]: { curah_hujan, hari_hujan } } }` |

---

## 📑 6. Referensi Terkait

- **PRD Modul ML:** [`PRD.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/PRD.md)
- **Implementation Plan Pipeline:** [`docs/superpowers/plans/2026-11-19-ml-forecasting-pipeline.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/superpowers/plans/2026-11-19-ml-forecasting-pipeline.md)
- **Naskah Metode Skripsi:** [`apps/Skripsi/naskah_latex/b3-bab3.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/naskah_latex/b3-bab3.tex)

---

## 📅 7. Log Aktivitas & Keputusan Teknis (Modul ML)

### [2026-11-19] - Pembangunan Pipeline End-to-End Random Forest & REST API
**Konteks Pekerjaan:**
Membangun seluruh infrastruktur komputasi *machine learning* sesuai dengan cetak biru Bab 3 skripsi Polije (`laporan.tex`).

**Pekerjaan yang Telah Diselesaikan:**
1. **Model ORM Curah Hujan & Service Data:**
   - Menambahkan class `CurahHujan` pada `opt_models.py` yang terhubung ke tabel MySQL `curah_hujan`.
   - Mengimplementasikan metode `get_curah_hujan()` pada `OptService`.
2. **Engine Preprocessing & Lag Cuaca (`preprocessor.py`):**
   - Menggabungkan data historis serangan OPT dan data cuaca bulanan.
   - Membentuk 3 fitur lag temporal ($t-1$): `lag_serangan`, `lag_curah_hujan`, dan `lag_hari_hujan`.
   - Menyiapkan fungsi pemisahan data temporal *Time Series Split* non-shuffle (80% train $\le 2023$, 20% test $\ge 2024$).
3. **Engine Baseline Klimatologis (`climatology.py`):**
   - Menghitung rata-rata historis 10 tahun curah hujan dan hari hujan per (kecamatan, bulan) berstandar WMO sebagai input variabel eksogen cuaca masa depan.
4. **Engine Pelatihan Model & Evaluasi (`trainer.py`):**
   - Melatih `RandomForestRegressor` dengan opsi `GridSearchCV` TimeSeriesSplit.
   - Menghitung metrik performa MAE, RMSE, dan $R^2$.
   - Menyimpan model terkompresi ke `saved_models/random_forest.joblib` dan metadata performa ke `saved_models/model_metadata.json`.
5. **Engine Recursive Forecasting & Equal Interval (`forecaster.py`):**
   - Menjalankan iterasi peramalan rekursif 1 sampai 6 bulan ke depan.
   - Mengklasifikasikan estimasi luas serangan ke dalam kategori risiko (Aman, Ringan, Sedang, Berat).
6. **Endpoints REST API FastAPI (`main.py`):**
   - Mengimplementasikan endpoint `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`, dan `/api/ml/climatology`.
7. **Verifikasi Test Suite:**
   - Membuat 12 unit & integration test di folder `tests/` (`test_opt_service.py`, `test_preprocessor.py`, `test_climatology.py`, `test_trainer.py`, `test_forecaster.py`, `test_api.py`).
   - Seluruh 12 pengujian lulus 100% (*green suite*).
8. **Isolasi Konteks:**
   - Membuat dokumen `apps/ml/.agents/rules/CONTEXT.md` khusus untuk memisahkan konteks pengembangan ML dari modul web dan skripsi.

---

*(Catatan: Setiap kali melakukan modifikasi algoritma, penambahan fitur lag, perubahan skema database ML, atau endpoint baru, pengembang/agen WAJIB memperbarui log aktivitas di atas).*
