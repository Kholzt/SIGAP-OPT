# Rencana Penulisan Ulang Narasi Bab 4 (Lebih Detail & Mudah Dipahami)

**Tanggal:** 2026-12-15 13:42 WIB  
**Target File:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`  
**Tujuan:** Memperluas penjelasan pada Subbab `4.1`–`4.6` dan `4.8` agar lebih runtut, detail, dan mudah dipahami selayaknya gaya penulisan mahasiswa tingkat akhir (menjelaskan *mengapa* suatu langkah dilakukan, *apa* yang terjadi pada data/model, dan *apa arti praktisnya*), sambil tetap mematuhi aturan `/polije-latex-template` (bahasa Indonesia baku, istilah asing `\emph{...}`, tanpa *bullet list*, tanpa angka rekaan).

---

## Perubahan yang Direncanakan (`bab4-hasil-dan-pembahasan.tex`)

### Perubahan 1 — Subbab `4.1` & `4.2` (Identifikasi Masalah & Studi Literatur)
- **Sebelum (Before):** Masing-masing hanya 1 paragraf singkat yang langsung merangkum angka tanpa alur pengantar.
- **Sesudah (After):** Masing-masing diperjelas menjadi 2 paragraf yang runtut:
  - `4.1`: Menjelaskan temuan kondisi lapangan (petugas baru bertindak setelah serangan meluas, data historis 2016–2025 menumpuk sebagai arsip tanpa sistem prediksi) $\rightarrow$ alasan dibutuhkannya dua alur sejajar (prediksi luas serangan 6 bulan ke depan + status endemis LPHP).
  - `4.2`: Menjelaskan alasan pemilihan masing-masing teori dari literatur (mengapa *Random Forest* cocok untuk data tabel multivariat yang tidak linear, mengapa *recursive forecasting* dipilih agar cukup melatih satu model, dan mengapa LPHP 2017 serta *Equal Interval* dipakai untuk klasifikasi wilayah).
- **Alasan (Reason):** Membuat transisi dari Bab 3 ke Bab 4 terasa natural dan mudah diikuti pembaca/penguji.

---

### Perubahan 2 — Subbab `4.3` & `4.4` (Pengolahan Data & Perancangan Sistem)
- **Sebelum (Before):** Istilah *in-memory zero-filling*, *grid kontinyu*, dan arsitektur API dijelaskan terlalu ringkas.
- **Sesudah (After):**
  - `4.3`: Menjelaskan langkah penyaringan (`24.682` $\rightarrow$ `20.782` $\rightarrow$ `20.125` $\rightarrow$ `6.443`), menjelaskan arti praktis `zero-filling` (mengisi bulan-bulan yang tidak ada laporan serangan dengan angka `0` secara sementara di memori komputer agar deret waktu 119 bulan untuk setiap kecamatan dan jenis OPT tidak terputus, sehingga menghasilkan `15.708` baris latih-uji), serta menjelaskan arti hasil audit MySQL (`0` duplikat, `0` data cuaca kosong, dan `0,49%` anomali minor curah hujan tidak mengganggu pohon keputusan).
  - `4.4`: Menguraikan secara jelas pembagian peran antara aplikasi web Laravel (antarmuka pengguna dan basis data MySQL) dengan layanan FastAPI (khusus melatih model dan menghitung prediksi), serta fungsi kelima halaman yang dirancang.
- **Alasan (Reason):** Menghilangkan kesan "lompat istilah teknis" agar pembaca awam pun paham cara data disiapkan.

---

### Perubahan 3 — Subbab `4.5` & `4.6` (Implementasi Model RF & Analisis Hasil Prediksi)
- **Sebelum (Before):** Langsung menyebut *distribution shift*, `TransformedTargetRegressor`, `log1p/expm1`, `max_features='sqrt'`, dan uji ablasi secara padat.
- **Sesudah (After):**
  - `4.5`: Menjelaskan mengapa data dibagi kronologis `2016–2023` (latih) dan `2024–2025` (uji), menjelaskan temuan penurunan intensitas serangan di lapangan (`0,611 ha` $\rightarrow$ `0,278 ha`) dengan bahasa sederhana, menjelaskan mengapa pohon yang terlalu dalam (`max_depth=15`) menebak terlalu tinggi (*overfitting*), serta menjelaskan fungsi `log1p/expm1` (mengecilkan rentang angka lonjakan ekstrem `51,90 ha` saat pelatihan lalu mengembalikannya ke satuan hektar saat prediksi) dan `Climatology Engine` (menggunakan rata-rata cuaca bulanan historis sebagai pengganti data cuaca masa depan yang belum terjadi).
  - `4.6`: Membahas Tabel 4.2 (Tahap 1–8) secara bertahap dari kondisi awal ($R^2 = -0,2593$) hingga model final ($R^2 = 0,2028$, `MAE = 0,2590 ha` yang berarti rata-rata selisih prediksi sekitar 0,26 hektar per bulan per kecamatan-OPT), menjelaskan arti Tabel 4.3 (seluruh 6 OPT bernilai $R^2$ positif), menjelaskan Tabel 4.4 (peran `lag_serangan` `65,83%` dan `opt_id` `19,92%`), serta menjelaskan Tabel 4.5 (uji ablasi membuktikan fitur hujan membantu menurunkan galat dan mengapa penambahan fitur hingga 14 variabel hanya menaikkan $R^2$ ke `0,2105` karena keterbatasan data bulanan dinas).
- **Alasan (Reason):** Membantu mahasiswa/pembaca memahami inti eksperimen 8 tahap secara mendalam tanpa kehilangan ketepatan ilmiah.

---

## Verifikasi Setelah Persetujuan
1. Jalankan `powershell -ExecutionPolicy Bypass -File scripts/build-and-clean.ps1` di `apps/Skripsi`.
2. Pastikan `main.pdf` terkompilasi (`exit code 0`), seluruh tabel tetap utuh (`tab:ringkasan_split`, `tab:skenario_training`, `tab:evaluasi_per_opt`, `tab:feature_importance`, `tab:uji_ablasi`), dan buat walkthrough.
