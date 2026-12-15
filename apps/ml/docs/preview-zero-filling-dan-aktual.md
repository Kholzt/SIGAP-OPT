# Preview Hasil Zero-Filling In-Memory & Data Aktual

**Sumber:** `DataPreprocessor.merge_and_clean()` dan `build_feature_matrix()` ([`preprocessor.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/preprocessor.py)) terhadap MySQL `sigap_opt` (2016–2025).

## 1. Ringkasan Proporsi Data
- **Total Grid Kontinyu (`22` kecamatan × `6` OPT × `120` bulan):** `15.840` baris
- **Data Aktual dari MySQL (`histori_serangan`):** `6.443` baris (`40,68%`)
- **Diisi `0.0` oleh Zero-Filling In-Memory:** `9.397` baris (`59,32%`)
- **Total Baris Fitur (setelah buang 1 baris awal per grup untuk lag $t-1$):** `15.708` baris (`12.540` latih + `3.168` uji)

## 2. Contoh Preview Campuran Aktual vs Zero-Filling (`kecamatan_id=1, opt_id=1, tahun=2024`)

| `tahun` | `bulan` | `kecamatan_id` | `opt_id` | `jumlah_serangan` (ha) | `curah_hujan` (mm) | `hari_hujan` | Sumber |
|---:|---:|---:|---:|---:|---:|---:|---|
| 2024 | 1 | 1 | 1 | `0.3` | `126.5` | `17` | Aktual DB |
| 2024 | 2 | 1 | 1 | `0.0` | `138.0` | `16` | Aktual DB |
| 2024 | 3 | 1 | 1 | `0.0` | `190.0` | `19` | Zero-Filling (`0.0`) |
| 2024 | 4 | 1 | 1 | `0.0` | `113.0` | `15` | Zero-Filling (`0.0`) |
| 2024 | 5 | 1 | 1 | `0.0` | `29.0` | `5` | Zero-Filling (`0.0`) |
| 2024 | 6 | 1 | 1 | `0.0` | `13.0` | `4` | Zero-Filling (`0.0`) |
| 2024 | 7 | 1 | 1 | `0.0` | `10.0` | `1` | Zero-Filling (`0.0`) |
| 2024 | 8 | 1 | 1 | `0.0` | `0.0` | `0` | Zero-Filling (`0.0`) |
| 2024 | 9 | 1 | 1 | `0.0` | `25.0` | `2` | Zero-Filling (`0.0`) |
| 2024 | 10 | 1 | 1 | `0.0` | `35.0` | `2` | Zero-Filling (`0.0`) |
| 2024 | 11 | 1 | 1 | `0.1` | `248.0` | `17` | Aktual DB |
| 2024 | 12 | 1 | 1 | `0.0` | `595.0` | `31` | Zero-Filling (`0.0`) |

## 3. Contoh Preview Matriks 7 Fitur + Target Setelah Lag $t-1$ (`kecamatan_id=1, opt_id=1, tahun=2016`)

| `tahun` | `bulan` | `kecamatan_id` | `opt_id` | `lag_serangan` | `lag_curah_hujan` | `lag_hari_hujan` | `jumlah_serangan` (Target) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2016 | 2 | 1 | 1 | `0.00` | `354.0` | `16` | `0.75` |
| 2016 | 3 | 1 | 1 | `0.75` | `541.0` | `16` | `0.75` |
| 2016 | 4 | 1 | 1 | `0.75` | `116.0` | `14` | `0.15` |
| 2016 | 5 | 1 | 1 | `0.15` | `212.0` | `11` | `0.50` |
| 2016 | 6 | 1 | 1 | `0.50` | `0.0` | `0` | `0.30` |
| 2016 | 7 | 1 | 1 | `0.30` | `52.0` | `11` | `0.80` |
| 2016 | 8 | 1 | 1 | `0.80` | `43.0` | `9` | `0.80` |
| 2016 | 9 | 1 | 1 | `0.80` | `5.0` | `1` | `0.00` |
| 2016 | 10 | 1 | 1 | `0.00` | `91.0` | `8` | `0.35` |
| 2016 | 11 | 1 | 1 | `0.35` | `63.0` | `9` | `0.60` |
| 2016 | 12 | 1 | 1 | `0.60` | `151.0` | `14` | `0.30` |
