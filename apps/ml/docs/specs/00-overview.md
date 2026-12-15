# Spec 00: Overview & Arsitektur `apps/ml`

**Acuan Skripsi:** [`bab3-metodologi.tex`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/chapters/bab3-metodologi.tex)  
**Peran:** Microservice Python (FastAPI + Scikit-learn) untuk training *Random Forest Regressor* dan *recursive multi-step forecasting* (1–6 bulan) luas serangan OPT padi Kabupaten Bondowoso (23 kecamatan, 6 OPT prioritas).

## Alur End-to-End

```text
[MySQL: histori_serangan, curah_hujan, kecamatan, opt]
   │
   ▼ (1) src/db.py — pd.read_sql()
[Data Mentah Bersih dari Admin Web]
   │
   ▼ (2) src/preprocessor.py
[Zero-Filling In-Memory + Join Cuaca + 7 Fitur (Lag t-1) + Split 80:20]
   │
   ├──► (3) src/trainer.py ──► saved_models/random_forest.joblib + model_metadata.json
   │
   └──► (4) src/forecaster.py ◄── saved_models/climatology.json
           │
           ▼ (5) main.py (FastAPI :8001)
[JSON Prediksi 1-6 Bulan + Risk Category (Equal Interval)] ──► Laravel (apps/web)
```

## Indeks Modul Spec
1. [`01-data-dan-preprocessing.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/01-data-dan-preprocessing.md) — `src/db.py` & `src/preprocessor.py`
2. [`02-training-dan-evaluasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/02-training-dan-evaluasi.md) — `src/trainer.py`
3. [`03-forecasting-dan-klasifikasi.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/03-forecasting-dan-klasifikasi.md) — `src/forecaster.py`
4. [`04-api-dan-pengujian.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/04-api-dan-pengujian.md) — `main.py` & `tests/`

## Batasan YAGNI (Sengaja Dilewati)
- **Tanpa antrean async (Celery/Redis):** `/api/ml/train` & `/api/ml/forecast` sinkron; cukup untuk skala 23 kecamatan × 6 OPT.
- **Tanpa auth internal:** Port `8001` diakses lokal oleh Laravel (`apps/web`) di jaringan Docker `sigap-tani`.
- **Tanpa tulis balik DB:** ML hanya *read-only* ke MySQL (`histori_serangan`, `curah_hujan`, `kecamatan`, `opt`); hasil prediksi dikembalikan via JSON.
- **Tanpa fitur tambahan:** Hanya 7 prediktor (`lag` $t-1$ saja, tanpa *rolling mean* atau *sin/cos* bulan) sesuai Bab 3 skripsi.
