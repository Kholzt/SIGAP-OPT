# Walkthrough: Data Access & Preprocessing (`01-data-dan-preprocessing`)

**Plan:** [`2026-12-15-1130-data-dan-preprocessing.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/superpowers/plans/2026-12-15-1130-data-dan-preprocessing.md)  
**Spec:** [`01-data-dan-preprocessing.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/docs/specs/01-data-dan-preprocessing.md)

## Perubahan yang Diterapkan

1. [`apps/ml/src/preprocessor.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/src/preprocessor.py):
   - Menambahkan parameter opsional `kec_ids: Optional[list[int]] = None` dan `opt_ids: Optional[list[int]] = None` pada `merge_and_clean` dan `build_feature_matrix` (default tetap `None` → mengambil ID unik dari `df_opt`, kompatibel dengan pemanggil lama).
   - Memperjelas docstring `build_feature_matrix` menjadi 7 prediktor (4 identitas + 3 variabel lag $t-1$).
   - Menambahkan guard `if len(unique_ym) < 2` pada `split_train_test` agar tidak memicu `IndexError` ketika hanya ada 1 periode unik.
2. [`apps/ml/tests/test_preprocessor.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/tests/test_preprocessor.py):
   - Menambahkan `test_sum_aggregation_optional_master_ids_and_single_period_split` untuk menguji agregasi `SUM`, parameter opsional `kec_ids`/`opt_ids`, dan `split_train_test` 1-periode.

## Bukti Verifikasi (TDD)

- **Red (sebelum implementasi):** `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/test_preprocessor.py -v` → `1 failed, 3 passed` (`TypeError: unexpected keyword argument 'kec_ids'`).
- **Green (sesudah implementasi):** `apps/ml/.venv/Scripts/python.exe -m pytest apps/ml/tests/ -v` → **`13 passed, 2 warnings in 4.74s`**.
