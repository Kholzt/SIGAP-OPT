# Spec 03: Recursive Forecasting & Klasifikasi Risiko

**File Terkait:** [`src/forecaster.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/forecaster.py)

## 1. Baseline Cuaca Historis (`ClimatologyEngine`)
- Menghitung rata-rata historis `curah_hujan` dan `hari_hujan` per `(kecamatan_id, bulan)` dari tabel `curah_hujan` (standar WMO: rata-rata bulanan 10 tahun).
- Disimpan ke `saved_models/climatology.json` saat `/api/ml/train`, dan dimuat cepat saat `/api/ml/forecast`.

## 2. Recursive Multi-Step Forecasting (`RecursiveForecaster.forecast`)
- **Horizon:** $H = 1 \dots 6$ bulan ke depan (`steps=6`, maksimal `12`).
- **Mekanisme Iterasi:**
  - **Step 1 ($t+1$):**
    - `lag_serangan`: data aktual bulan $t-1$ dari DB (`load_latest_serangan_map`), fallback `0.0` jika tidak ada serangan.
    - `lag_curah_hujan`, `lag_hari_hujan`: data cuaca aktual bulan $t-1$ dari DB (`load_latest_cuaca_map`), fallback ke `climatology.json` (lalu `0.0` jika kosong).
  - **Step 2–6 ($t+2 \dots t+6$):**
    - `lag_serangan`: hasil prediksi langkah sebelumnya ($\hat{y}_{t+k-1}$).
    - `lag_curah_hujan`, `lag_hari_hujan`: rata-rata historis bulan $t+k-1$ dari `climatology.json` (fallback `0.0` jika kosong).
- **Zero-Threshold Clamping:** Nilai prediksi $< 0.01\text{ ha}$ dibulatkan menjadi `0.0` (non-negatif).

## 3. Klasifikasi Risiko GIS (`classify_equal_interval`)
Mengacu pada Persamaan 2.11 (`bab2-tinjauan-pustaka.tex`):
$$\text{Interval} = \frac{\max - \min}{4}$$
- Membagi rentang nilai prediksi menjadi 4 kelas: `Aman`, `Ringan`, `Sedang`, `Berat`.
- **Fallback:** Jika $\max - \min < 0.01$ (nilai seragam), gunakan ambang tetap: `<= 0.05` (**Aman**), `<= 5.0` (**Ringan**), `<= 15.0` (**Sedang**), `> 15.0` (**Berat**).
- **Batas Scope (`ponytail:`):** Perhitungan berjalan per *batch response* di `main.py`. Akurat saat memetakan batch multi-kecamatan; pada request 1 kecamatan × 1 OPT (6 baris), kategori relatif terhadap rentang 6 bulan tersebut saja.
