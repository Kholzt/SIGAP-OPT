# Data Access & Preprocessing (`01-data-dan-preprocessing`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menutup 2 *edge case* pada `DataPreprocessor` (guard `split_train_test` < 2 periode & parameter opsional `kec_ids`/`opt_ids` sesuai catatan Spec 01) serta melengkapi unit test agregasi `SUM` dan *edge case* tersebut.

**Architecture:** `src/db.py` membaca data bersih MySQL via `pd.read_sql()`; `src/preprocessor.py` tetap memakai *in-memory grid* `pd.period_range` tanpa menulis dummy ke DB, dengan parameter opsional `kec_ids`/`opt_ids` (default `None` → ambil dari `df_opt` unik) dan guard 1-periode pada `split_train_test`.

**Tech Stack:** Python 3.10+, Pandas, Pytest (`apps/ml/.venv/Scripts/python.exe -m pytest`).

**Spec:** [`apps/ml/docs/specs/01-data-dan-preprocessing.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/01-data-dan-preprocessing.md)

## Global Constraints
- Seluruh file, test, dan rencana tetap terisolasi di dalam `apps/ml/`.
- Tanpa menulis data dummy ke MySQL (*in-memory zero-filling* saja).
- Pertahankan 7 prediktor input: `["tahun", "bulan", "kecamatan_id", "opt_id", "lag_serangan", "lag_curah_hujan", "lag_hari_hujan"]`.
- `/ponytail`: Jangan ubah signature pemanggil lama (`kec_ids=None, opt_ids=None` bersifat opsional), jangan tambah dependensi baru.

---

### Task 1: Guard `split_train_test` 1-Periode & Dukungan Opsional `kec_ids`/`opt_ids` + Test

**Files:**
- Modify: `apps/ml/src/preprocessor.py:21,49-50,101-103,132-135`
- Test: `apps/ml/tests/test_preprocessor.py:70`

**Interfaces:**
- `DataPreprocessor.merge_and_clean(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame, kec_ids: Optional[list[int]] = None, opt_ids: Optional[list[int]] = None) -> pd.DataFrame`
- `DataPreprocessor.build_feature_matrix(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame, kec_ids: Optional[list[int]] = None, opt_ids: Optional[list[int]] = None) -> pd.DataFrame`

#### Rencana Perubahan File (`Before / After / Reason`)

1. **`apps/ml/src/preprocessor.py` (Baris 21, 49–50, 101–103)**
   - **Sebelum (Before):**
     ```python
     def merge_and_clean(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame) -> pd.DataFrame:
     ...
         kec_ids = sorted(opt_agg["kecamatan_id"].unique().tolist())
         opt_ids = sorted(opt_agg["opt_id"].unique().tolist())
     ...
     def build_feature_matrix(self, df_opt: pd.DataFrame, df_cuaca: pd.DataFrame) -> pd.DataFrame:
         """Membentuk matriks fitur lengkap dengan 3 variabel lag (t-1)."""
         df = self.merge_and_clean(df_opt, df_cuaca)
     ```
   - **Sesudah (After):**
     ```python
     def merge_and_clean(
         self,
         df_opt: pd.DataFrame,
         df_cuaca: pd.DataFrame,
         kec_ids: Optional[list[int]] = None,
         opt_ids: Optional[list[int]] = None,
     ) -> pd.DataFrame:
     ...
         kec_ids = sorted(kec_ids) if kec_ids else sorted(opt_agg["kecamatan_id"].unique().tolist())
         opt_ids = sorted(opt_ids) if opt_ids else sorted(opt_agg["opt_id"].unique().tolist())
     ...
     def build_feature_matrix(
         self,
         df_opt: pd.DataFrame,
         df_cuaca: pd.DataFrame,
         kec_ids: Optional[list[int]] = None,
         opt_ids: Optional[list[int]] = None,
     ) -> pd.DataFrame:
         """Membentuk matriks fitur lengkap dengan 3 variabel lag (t-1)."""
         df = self.merge_and_clean(df_opt, df_cuaca, kec_ids=kec_ids, opt_ids=opt_ids)
     ```
   - **Alasan (Reason):** Memenuhi catatan batas Spec 01 agar grid zero-filling dapat menerima daftar master `kecamatan_id`/`opt_id` jika ada kecamatan atau OPT baru yang belum memiliki baris serangan di `histori_serangan`, tanpa memutus pemanggil lama.

2. **`apps/ml/src/preprocessor.py` (Baris 132–135)**
   - **Sebelum (Before):**
     ```python
         ym_series = df_features["tahun"] * 100 + df_features["bulan"]
         unique_ym = sorted(ym_series.unique().tolist())
         split_idx = max(1, min(len(unique_ym) - 1, int(round(len(unique_ym) * train_ratio))))
         cutoff_ym = unique_ym[split_idx]
     ```
   - **Sesudah (After):**
     ```python
         ym_series = df_features["tahun"] * 100 + df_features["bulan"]
         unique_ym = sorted(ym_series.unique().tolist())
         if len(unique_ym) < 2:
             return df_features.copy().reset_index(drop=True), df_features.iloc[0:0].copy()
         split_idx = max(1, min(len(unique_ym) - 1, int(round(len(unique_ym) * train_ratio))))
         cutoff_ym = unique_ym[split_idx]
     ```
   - **Alasan (Reason):** Mencegah `IndexError` ketika `df_features` hanya memiliki 1 periode unik `(tahun, bulan)`.

3. **`apps/ml/tests/test_preprocessor.py` (Tambahan di akhir file, baris 70)**
   - **Sebelum (Before):**
     ```python
         assert len(test) == 2
         assert (test["tahun"] >= 2024).all()
     ```
   - **Sesudah (After):**
     ```python
         assert len(test) == 2
         assert (test["tahun"] >= 2024).all()


     def test_sum_aggregation_optional_master_ids_and_single_period_split():
         preprocessor = DataPreprocessor()
         df_opt = pd.DataFrame(
             [
                 {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 4.0},
                 {"tahun": 2023, "bulan": 1, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 6.0},
                 {"tahun": 2023, "bulan": 2, "kecamatan_id": 1, "opt_id": 1, "jumlah_serangan": 5.0},
             ]
         )
         result = preprocessor.build_feature_matrix(df_opt, pd.DataFrame(), kec_ids=[1, 2], opt_ids=[1])
         row_k1 = result[result["kecamatan_id"] == 1].iloc[0]
         row_k2 = result[result["kecamatan_id"] == 2].iloc[0]
         assert row_k1["lag_serangan"] == 10.0  # 4.0 + 6.0
         assert row_k2["jumlah_serangan"] == 0.0

         train, test = preprocessor.split_train_test(result)
         assert len(train) == 2 and len(test) == 0
     ```
   - **Alasan (Reason):** Memverifikasi agregasi `SUM`, zero-filling master IDs opsional, dan guard `split_train_test` 1-periode.

#### Langkah Eksekusi

- [ ] **Step 1: Tambahkan test baru di `apps/ml/tests/test_preprocessor.py`**
- [ ] **Step 2: Jalankan test untuk verifikasi gagal**
  Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_preprocessor.py -v`
  Expected: FAIL (`TypeError: unexpected keyword argument 'kec_ids'` dan/atau `IndexError`).
- [ ] **Step 3: Terapkan perubahan minimal di `apps/ml/src/preprocessor.py`**
- [ ] **Step 4: Jalankan seluruh test suite ML untuk verifikasi lulus**
  Run: `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v`
  Expected: 13 passed.
- [ ] **Step 5: Buat walkthrough di `apps/ml/docs/superpowers/walkthroughs/2026-12-15-1130-data-dan-preprocessing-walkthrough.md`**
