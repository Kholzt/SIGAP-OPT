# Spec 01: Data Access & Preprocessing

**File Terkait:** [`src/db.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/db.py), [`src/preprocessor.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/preprocessor.py)

## 1. Akses Database (`src/db.py`)
Python membaca langsung dari MySQL bersama menggunakan SQLAlchemy `engine` + `pd.read_sql()` (tanpa ORM class):
- `load_serangan_df()`: Ambil `tahun, bulan, kecamatan_id, opt_id, jumlah_serangan` dari `histori_serangan`.
- `load_cuaca_df()`: Ambil `tahun, bulan, kecamatan_id, curah_hujan, hari_hujan` dari `curah_hujan`.
- `load_master_ids()`: Ambil daftar `id` dari `kecamatan` dan `opt`.
- `load_latest_serangan_map(tahun, bulan)` & `load_latest_cuaca_map(tahun, bulan)`: Query batch 1x untuk inisialisasi lag `t-1` saat forecast.

## 2. Preprocessing (`DataPreprocessor`)
*Data cleaning* (validasi input, hapus duplikat, filter 6 OPT: `BLAS, HDB, PBP, TIKUS, TUNGRO, WBC`) dilakukan di Admin Web (`apps/web`). Di ML:

1. **Agregasi:** `SUM(jumlah_serangan)` per `(tahun, bulan, kecamatan_id, opt_id)`.
2. **Zero-Filling In-Memory:**
   - Bentuk grid kontinyu `pd.period_range(min_ym, max_ym, freq='M')` × `kecamatan_id` unik × `opt_id` unik yang ada di `df_opt`.
   - Isi bulan tanpa serangan dengan `0.0` (tanpa menulis data dummy ke MySQL).
   - *Catatan batas (`ponytail:`):* Grid memakai ID unik dari `df_opt`; jika nanti ada kecamatan/OPT baru yang 0 baris di `histori_serangan`, kirim daftar dari `load_master_ids()` ke `build_feature_matrix`.
3. **Join Cuaca:**
   - `LEFT JOIN` dengan `curah_hujan` berdasarkan `(tahun, bulan, kecamatan_id)`.
   - Jika ada bulan cuaca kosong (`NaN`), fallback ke rata-rata historis `(kecamatan_id, bulan)` (lalu `0.0` bila belum ada).
4. **Feature Engineering (7 Prediktor Input):**
   - Vektor fitur: `[tahun, bulan, kecamatan_id, opt_id, lag_serangan, lag_curah_hujan, lag_hari_hujan]`.
   - Lag dihitung via `shift(1)` ($t-1$) per grup `(kecamatan_id, opt_id)`. Baris pertama tiap grup (NaN) dibuang.
5. **Time Series Split (80:20):**
   - `split_train_test(df_features, train_ratio=0.8, split_year=None)` membagi kronologis (`shuffle=False`) berdasarkan urutan periode `(tahun, bulan)` unik (atau `split_year` manual jika diisi).
