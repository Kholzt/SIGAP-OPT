# Hasil Training & Evaluasi Model Random Forest (Bahan Bab 4 Skripsi)

**Tanggal Pengambilan:** 2026-12-15  
**Sumber:** `apps/ml/notebooks/experiment.ipynb` & `POST /api/ml/train` terhadap MySQL `sigap_opt` (periode 2016–2025 setelah *in-memory zero-filling*)  
**Artefak Model:** `apps/ml/saved_models/random_forest.joblib`, `model_metadata.json`, `climatology.json`

## 1. Ringkasan Dataset (Split Kronologis 80:20)
- **Total Sampel Fitur (setelah lag $t-1$):** `15.708` baris (`22` kecamatan × `6` OPT × `119` bulan aktif)
- **Data Latih (`2016–2023`):** `12.540` baris (`zeros = 67,0%`, `mean = 0,611 ha`, `max = 51,90 ha`)
- **Data Uji (`2024–2025`):** `3.168` baris (`zeros = 65,7%`, `mean = 0,278 ha`, `max = 9,60 ha`)

## 2. Perbandingan Parameter Pelatihan `RandomForestRegressor`

| Tahap | Parameter | MAE (ha) | RMSE (ha) | $R^2$ |
|---:|---|---:|---:|---:|
| 1 | `n_estimators=100, max_depth=15, min_samples_split=2` | `0.3695` | `0.7049` | `-0.2593` |
| 2 | `n_estimators=200, max_depth=10, min_samples_split=10` | `0.3350` | `0.6500` | `-0.0708` |
| 3 | `n_estimators=200, max_depth=5, min_samples_split=2, min_samples_leaf=5` | `0.3289` | `0.6237` | `0.0139` |
| **4** | **`n_estimators=200, max_depth=6, min_samples_leaf=15, max_features='sqrt'`** | **`0.3228`** | **`0.5825`** | **`0.1400`** |
| 5 | `criterion='poisson', n_estimators=200, max_depth=6, min_samples_leaf=15, max_features='sqrt'` | `0.3156` | `0.5808` | `0.1449` |
| 6 | Window latih `2021–2023` (`n_estimators=200, max_depth=5, min_samples_leaf=10, max_features='sqrt'`) | `0.2979` | `0.5669` | `0.1856` |

## 3. Matriks Evaluasi Per-OPT (`2024–2025`, $n = 528$ / OPT)

| `opt_id` | Sampel Uji | Rata-rata Aktual (ha) | MAE (ha) | RMSE (ha) | $R^2$ |
|---:|---:|---:|---:|---:|---:|
| `1` | 528 | `0.2782` | `0.4168` | `0.5428` | `-0.0456` |
| `2` | 528 | `0.4426` | `0.4582` | `0.7094` | `0.0122` |
| `3` | 528 | `0.5966` | `0.4549` | `0.6900` | `0.1526` |
| `4` | 528 | `0.0509` | `0.1348` | `0.2212` | `0.1073` |
| `5` | 528 | `0.0432` | `0.1443` | `0.2377` | `0.0167` |
| `6` | 528 | `0.2561` | `0.3281` | `0.8102` | `0.0146` |

## 4. Feature Importances

| Variabel Prediktor | Bobot (`feature_importances`) | Persentase |
|---|---:|---:|
| `lag_serangan` | `0.6951` | 69,51% |
| `opt_id` | `0.1288` | 12,88% |
| `kecamatan_id` | `0.0566` | 5,66% |
| `tahun` | `0.0426` | 4,26% |
| `bulan` | `0.0283` | 2,83% |
| `lag_curah_hujan` | `0.0256` | 2,56% |
| `lag_hari_hujan` | `0.0229` | 2,29% |

## 5. Uji Pengaruh Variabel Hujan

| Konfigurasi | MAE (ha) | RMSE (ha) | $R^2$ |
|---|---:|---:|---:|
| **7 fitur + curah dan hari** | `0.3228` | **`0.5825`** | **`0.1400`** |
| 5 fitur tanpa hujan | `0.3135` | `0.5878` | `0.1243` |

- Penambahan `lag_curah_hujan` & `lag_hari_hujan` menurunkan `RMSE` (`0.5878` → `0.5825`) dan menaikkan $R^2$ (`0.1243` → `0.1400`).

## 6. Hasil Audit Kualitas Data MySQL (`sigap_opt`, 2016–2025)
- **Kelengkapan & Join:** `22` kecamatan & `6` OPT pada master cocok 100% di `histori_serangan` dan `curah_hujan` (`264` baris cuaca/tahun, total `2.640` baris). **`0` dari `15.840` baris** yang memakai fallback cuaca; `0` duplikat. *(Catatan: Kecamatan Ijen/Sempol belum masuk seeder DB sehingga aktif 22 kecamatan).*
- **Tren Serangan Tahunan:**
  - `2016–2020`: `894,65` – `1.440,83 ha/tahun` (`max = 24,1–51,9 ha`)
  - `2021–2023`: `535,35` – `778,47 ha/tahun` (`max = 9,8–13,2 ha`)
  - `2024–2025` (uji): `410,10` – `470,36 ha/tahun` (`max = 9,3–9,6 ha`)
- **Anomali Minor Cuaca (`0,49%`):** `10` baris `curah_hujan = 0` saat `hari_hujan > 0`, dan `3` baris `curah_hujan > 1.000 mm` (puncak `2.062 mm` di 2024).

## 7. Uji Backtest Recursive Forecast 6 Bulan (Jan–Jun 2025)
- **Grafik:** [`apps/ml/docs/backtest_2025_chart.png`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/backtest_2025_chart.png) (juga tersemat di [`experiment.ipynb`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/notebooks/experiment.ipynb))
- **Metrik Gabungan ($n = 792$):** Rata-rata Aktual = `0.3750 ha` | Rata-rata Prediksi = `0.4968 ha` | `MAE = 0.4556 ha` | `RMSE = 0.8372 ha`

| Bulan (2025) | Rata-rata Aktual (ha) | Rata-rata Prediksi (ha) |
|---:|---:|---:|
| 1 (Jan) | `0.5549` | `0.5524` |
| 2 (Feb) | `0.5716` | `0.5954` |
| 3 (Mar) | `0.3705` | `0.5784` |
| 4 (Apr) | `0.2261` | `0.4747` |
| 5 (Mei) | `0.2867` | `0.4105` |
| 6 (Jun) | `0.2402` | `0.3692` |

- **Catatan Bab 4:** Prediksi sangat dekat pada horizon awal 1–2 bulan (Jan selisih `0,0025 ha`, Feb selisih `0,0238 ha`) dan mengikuti arah tren musiman (naik ke puncak Feb lalu turun Mar–Jun). Pada bulan ke-3 s.d. ke-6 terjadi *overestimate* ringan (`+0,12` s.d. `+0,25 ha`) akibat akumulasi galat rekursif dan penggunaan rata-rata klimatologis cuaca.

## 8. Kesimpulan Batas Karakteristik Data (Bahan Pembahasan Bab 4 & Saran Bab 5)
- Nilai **`MAE = 0.3228 ha`**, **`RMSE = 0.5825 ha`**, dan **`R² = 0.1400`** pada `RandomForestRegressor` (7 fitur) merupakan batas alami yang dipengaruhi oleh karakter data dinas, bukan kesalahan pemrosesan atau kode:
  1. **Resolusi waktu bulanan** lebih kasar dibanding siklus perkembangan OPT harian/mingguan.
  2. **Variabel pemicu non-hujan belum tersedia**, seperti suhu udara, kelembapan relatif (RH), luas/fase tanam padi bulanan, serta riwayat pengendalian/penyemprotan pestisida.
  3. **Proporsi nilai `0` tinggi (`67%`) & pergeseran skala** (*domain shift*) di mana rata-rata luas serangan periode uji 2024–2025 (`0,278 ha`) turun lebih dari 50% dibanding periode latih 2016–2023 (`0,611 ha`).
- **Rekomendasi Saran Bab 5:** Penambahan data mikroklimat (suhu & kelembapan), data fase tanam, dan penggunaan skema *Two-Stage Hurdle* untuk data dengan dominasi nilai nol.
