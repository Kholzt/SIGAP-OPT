---
trigger: always_on
---

# Project Context & Session Log — Machine Learning Service (`apps/ml`)

> [!IMPORTANT]
> **FOKUS AKTIF MODUL ML (LOCKED SCOPE):**
> Dokumen ini adalah **Single Source of Truth (SSOT)** yang terisolasi khusus untuk modul **Machine Learning Forecasting Service (`apps/ml`)**. Seluruh perancangan fitur ML, pemrosesan data, pemodelan Random Forest, recursive forecasting 1–6 bulan, kalkulasi cuaca klimatologis, pengujian pytest, dan endpoint REST API FastAPI wajib berpusat dan mematuhi dokumen ini.
>
> **ATURAN PENJELASAN TRAINING (WAJIB):**
> Setiap kali membuat atau memodifikasi proses/konfigurasi *training* model, agen **WAJIB** memberikan penjelasan detail mengenai:
> 1. **Fungsi** setiap komponen, parameter, atau transformasi yang dipakai.
> 2. **Pengaruhnya** terhadap hasil/metrik model.
> 3. **Akibat jika tidak digunakan** (beserta perbandingan dampak nyatanya).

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
├── src/
│   ├── __init__.py
│   ├── db.py               # Koneksi MySQL & pd.read_sql (serangan, cuaca, lag awal)
│   ├── preprocessor.py     # DataPreprocessor (agregasi, 7 fitur + lag t-1, TimeSeriesSplit)
│   ├── trainer.py          # ModelTrainer (RF training, GridSearch, evaluasi MAE/RMSE/R2, Joblib dump)
│   └── forecaster.py       # ClimatologyEngine (WMO baseline) + RecursiveForecaster (1-6 bulan + Equal Interval)
├── notebooks/
│   └── experiment.ipynb    # Notebook percobaan end-to-end menggunakan modul src/
├── saved_models/           # random_forest.joblib, model_metadata.json, climatology.json
├── tests/                  # Pytest automated test suite
│   ├── test_api.py         # Pengujian endpoint REST API FastAPI
│   ├── test_db.py          # Pengujian helper koneksi & query pd.read_sql
│   ├── test_forecaster.py  # Pengujian klimatologi, peramalan rekursif 6 bulan, & Equal Interval
│   ├── test_preprocessor.py# Pengujian feature matrix & lag features
│   └── test_trainer.py     # Pengujian training & evaluasi metrik
├── main.py                 # REST API FastAPI entrypoint
├── Dockerfile              # Containerization Python 3.12-slim
└── requirements.txt        # Dependensi Python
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
   - Dinamis sesuai Persamaan 2.11 (`bab2-tinjauan-pustaka.tex`): $\text{Interval} = (\max - \min) / 4$ untuk 4 kelas (`Aman`, `Ringan`, `Sedang`, `Berat`).
   - Fallback ambang batas tetap apabila $\max == \min$: $\le 0.05$ (**Aman**), $\le 5.0$ (**Ringan**), $\le 15.0$ (**Sedang**), $> 15.0$ (**Berat**).
   - *Zero-threshold clamping*: nilai prediksi $< 0.01$ ha dibulatkan menjadi `0.0`.

5. **Metrik Evaluasi Model:**
   - *Mean Absolute Error* (MAE)
   - *Root Mean Squared Error* (RMSE)
   - Koefisien Determinasi ($R^2$)

---

## 🔌 5. Spesifikasi REST API (`main.py`)

| Method | Endpoint | Fungsi | Payload / Response |
|---|---|---|---|
| `GET` | `/` | Status API & koneksi DB | `{ status, database_connected }` |
| `GET` | `/health` | Healthcheck monitoring | `{ status: healthy }` (503 jika DB gagal) |
| `POST` | `/api/ml/train` | Retraining model Random Forest | `{ tune_hyperparameters: bool, split_year: Optional[int] }` |
| `POST` | `/api/ml/forecast` | Eksekusi recursive forecasting 1-6 bulan | `{ kecamatan_id?: int, opt_id?: int, start_year, start_month, steps, initial_lag_serangan? }` |
| `GET` | `/api/ml/evaluation` | Ambil metrik performa model aktif | `{ trained: bool, data: { mae, rmse, r2, ... } }` |

---

## 📑 6. Referensi Terkait

- **Hasil Evaluasi Nyata (Bahan Bab 4):** [`apps/ml/docs/hasil-evaluasi-bab4.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/hasil-evaluasi-bab4.md)
- **Tech Spec Modular ML (`apps/ml/docs/specs/`):** [`00-overview.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/00-overview.md) (dipecah menjadi `01-data-dan-preprocessing`, `02-training-dan-evaluasi`, `03-forecasting-dan-klasifikasi`, `04-api-dan-pengujian`)
- **Plan Penyederhanaan Struktur:** [`apps/ml/docs/superpowers/plans/2026-12-14-1745-simplify-ml-structure.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/plans/2026-12-14-1745-simplify-ml-structure.md)
- **Plan Penyelarasan Riset Bab 3:** [`apps/ml/docs/superpowers/plans/2026-12-14-1920-ml-research-alignment.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/plans/2026-12-14-1920-ml-research-alignment.md)
- **Walkthrough Penyederhanaan:** [`apps/ml/docs/superpowers/walkthroughs/2026-12-14-1745-simplify-ml-structure-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/walkthroughs/2026-12-14-1745-simplify-ml-structure-walkthrough.md)
- **Naskah Tinjauan Pustaka Skripsi:** [`apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/chapters/bab2-tinjauan-pustaka.tex)
- **Naskah Metode Skripsi:** [`apps/Skripsi/chapters/bab3-metodologi.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/chapters/bab3-metodologi.tex)

---

## 📊 Status Progress Terkini (`apps/ml`)

- **Selesai (Kode, Unit Test, & Training Data Asli):** Struktur datar `src/` (`db.py`, `preprocessor.py`, `trainer.py`, `forecaster.py`), API FastAPI (`main.py`), notebook `notebooks/experiment.ipynb`, **16/16 unit & API test** lulus (`pytest apps/ml/tests/ -v`), model terlatih di `saved_models/`, dan hasil metrik Bab 4 (`MAE=0.3228`, `RMSE=0.5825`, `R²=0.1400`) tercatat di [`hasil-evaluasi-bab4.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/hasil-evaluasi-bab4.md).
- **Belum Dijalankan:**
  1. Integrasi HTTP dari `apps/web` (`ModelPrediksiController.php` & `ModelPrediksi.jsx`) ke `http://ml:8001/api/ml/forecast`.

---

## 📅 7. Log Aktivitas & Keputusan Teknis (Modul ML)

### [2026-12-14] (Sesi 2) - Zero-Filling Kontinyu, Split 80:20 Otomatis, & Filter Opsional Forecast
**Konteks Pekerjaan:**
Menyelaraskan alur data preprocessing dan forecasting di `apps/ml` dengan tahapan penelitian Bab 3 (`bab3-metodologi.tex`) serta mendukung pemetaan GIS seluruh kecamatan.

**Pekerjaan yang Telah Diselesaikan:**
1. **Zero-Filling In-Memory Kontinyu (`src/preprocessor.py`):** Membuat grid `pd.period_range(min, max, freq='M')` × semua kecamatan × semua OPT, mengisi periode kosong dengan `0.0` sebelum join cuaca & `shift(1)`, serta fallback rata-rata historis per `(kecamatan_id, bulan)` jika ada bulan cuaca yang kosong.
2. **Time Series Split 80:20 Otomatis (`src/preprocessor.py`):** Split berdasarkan urutan kronologis periode `(tahun, bulan)` unik (dengan opsi `split_year` manual).
3. **Forecast Step-1 Cuaca Aktual & Filter Opsional (`src/db.py`, `src/forecaster.py`, `main.py`):** `kecamatan_id` dan `opt_id` bersifat opsional pada `/api/ml/forecast`; step 1 memakai cuaca aktual `t-1` dari DB (fallback klimatologi), step 2–6 memakai rata-rata klimatologis bulanan, dan hasil diklasifikasikan dengan Equal Interval $(\max - \min)/4$.

---

### [2026-12-14] - Penyederhanaan Struktur `apps/ml` & Sinkronisasi Knowledge Skripsi
**Konteks Pekerjaan:**
Menyederhanakan struktur folder bertumpuk (`app/core/` & `app/src/`) menjadi struktur datar 1-level (`src/`), mengalihkan pembacaan data langsung via `pd.read_sql()`, memfokuskan API hanya pada endpoint ML, serta menyelaraskan rumus Equal Interval, GridSearch, dan zero-threshold clamping sesuai `apps/Skripsi`.

**Pekerjaan yang Telah Diselesaikan:**
1. **Struktur Datar `src/`:** Membuat `src/db.py`, `src/preprocessor.py`, `src/trainer.py`, dan `src/forecaster.py` (gabungan `ClimatologyEngine` + `RecursiveForecaster` + `climatology.json`).
2. **Penyelarasan Skripsi:** Memperbarui `param_grid` GridSearch (`[100, 200, 300]`, `[10, 20, None]`, `[2, 5, 10]`), *zero-threshold clamping* (`< 0.01 -> 0.0`), dan Equal Interval dinamis $(\max - \min)/4$.
3. **API Minimalis (`main.py`):** Menghapus `/api/histori` dan `/api/master/*` (ditangani Laravel); menyisakan `/`, `/health`, `/api/ml/train`, `/api/ml/forecast`, `/api/ml/evaluation`.
4. **Notebook & Cleanup:** Membuat `notebooks/experiment.ipynb` serta menghapus folder/file usang (`app/`, `test.py`, `data/`).
5. **Verifikasi:** Seluruh test suite di `apps/ml/tests/` lulus 100%.

---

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
