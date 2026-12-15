# Rencana Penulisan Bab 4 (Hasil dan Pembahasan Berbasis Modul ML)

**Tanggal:** 2026-12-15 12:22 WIB  
**Target File:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`  
**Sumber Data Nyata:**
- `apps/ml/docs/hasil-evaluasi-bab4.md` (hasil `POST /api/ml/train` pada periode 2016–2025)
- `apps/ml/src/preprocessor.py`, `apps/ml/src/trainer.py`, `apps/ml/src/forecaster.py`, `apps/ml/main.py`

**Tujuan:** Mengganti seluruh teks *template* IoT pada `bab4-hasil-dan-pembahasan.tex` dengan hasil nyata pengolahan data, pelatihan & evaluasi model *Random Forest*, temuan teknis selama pengembangan sistem ML (*zero-filling*, *distribution shift*, regularisasi pohon, *feature importance*, dan *Climatology Engine* pada *recursive forecasting*), serta kerangka terstruktur untuk bagian yang datanya belum tersedia (Status Endemis LPHP, UI Web GIS, *Black Box*, dan UAT) sesuai `/polije-latex-template`.

---

## Perubahan yang Direncanakan

### Perubahan 1 — Penggantian Isi Template `bab4-hasil-dan-pembahasan.tex`
**Lokasi:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex` (L1–39)

- **Sebelum (Before):**
```latex
\chapter[HASIL DAN PEMBAHASAN]{\\ HASIL DAN PEMBAHASAN}

\section{Hasil Implementasi Sistem}
Bagian ini menyajikan hasil dari implementasi sistem, termasuk pengujian terhadap komponen individu dan keseluruhan sistem untuk memastikan bahwa sistem berfungsi sesuai dengan desain yang telah direncanakan...
\subsection{Pengujian Komponen Individu}
... komponen seperti sensor, aktuator, dan modul komunikasi ...
...
\subsection{Penyempurnaan Berdasarkan Hasil Pengujian}
Berdasarkan hasil pengujian dan evaluasi kendala, penye
```
- **Sesudah (After):**
Struktur Bab 4 disusun mengikuti urutan tahapan penelitian pada Bab 3 (`3.3.3`–`3.3.10`):
1. `\section{Hasil Pengumpulan dan Pengolahan Data}` *(selaras 3.3.3–3.3.4)*
   - Merangkum hasil penyaringan & agregasi data historis (`20.782` raw padi $\rightarrow$ `20.125` seleksi 6 OPT $\rightarrow$ `6.443` agregasi bulanan) serta pembentukan *grid* kontinyu *in-memory zero-filling* + fitur *lag* ($t-1$) hingga menghasilkan **`15.708` baris fitur**.
2. `\section{Hasil Implementasi Model Random Forest}` *(selaras 3.3.6)*
   - **Tabel 4.1 (`\label{tab:ringkasan_split}`):** Ringkasan Pembagian Data Latih (`2016–2023`: `12.540` baris, nol `67,0%`, rata-rata `0,611 ha`, maks `51,90 ha`) dan Data Uji (`2024–2025`: `3.168` baris, nol `65,7%`, rata-rata `0,278 ha`, maks `9,60 ha`).
   - Membahas temuan selama pembuatan model: dominasi nilai nol (`67,0%` latih vs `65,7%` uji), *distribution shift* (`0,611 ha` $\rightarrow$ `0,278 ha`), proses penyetelan `GridSearchCV` (v1 ke v2 dengan regularisasi `max_depth=5`, `min_samples_leaf=5`), serta implementasi *recursive forecasting* 6 bulan dengan *Climatology Engine* untuk mengisi fitur cuaca masa depan.
3. `\section{Analisis Hasil Prediksi}` *(selaras 3.3.7)*
   - **Tabel 4.2 (`\label{tab:skenario_training}`):** Perbandingan 3 skenario pelatihan (`Default`: MAE `0,3695`, RMSE `0,7049`, $R^2$ `-0,2593`; `GridSearch v1`: MAE `0,3350`, RMSE `0,6500`, $R^2$ `-0,0708`; `GridSearch v2 (Terpilih)`: MAE `0,3289`, RMSE `0,6237`, $R^2$ `0,0139`).
   - Menjelaskan secara jujur nilai $R^2 = 0,0139$ dalam konteks domain (66% data nol dan *distribution shift* pada periode uji), sambil menonjolkan rendahnya galat absolut (`MAE = 0,3289 ha`) dan keberhasilan regularisasi membalikkan $R^2$ dari `-0,2593` menjadi positif (`0,0139`).
   - **Tabel 4.3 (`\label{tab:feature_importance}`):** Bobot kontribusi 7 fitur prediktor (`lag_serangan` `75,31%`, `tahun` `4,87%`, `kecamatan_id` `4,58%`, `lag_curah_hujan` `4,41%`, `opt_id` `4,39%`, `bulan` `3,73%`, `lag_hari_hujan` `2,72%`).
   - Menjelaskan pengelompokan hasil prediksi ke 4 kelas risiko (*Aman, Ringan, Sedang, Berat*) menggunakan *Equal Interval Classification*.
4. `\section{Hasil Penentuan Status Endemis}` *(selaras 3.3.8)*
   - Menampilkan penanda `[Menunggu hasil perhitungan status endemis LPHP per kecamatan dari modul Web/Excel]` langsung di PDF agar terlihat jelas bagian yang belum terisi.
5. `\section{Hasil Implementasi Sistem}` *(selaras 3.3.9)*
   - Menjelaskan implementasi layanan API FastAPI (`apps/ml/main.py`: `/train`, `/forecast`, `/health`) + penanda `[Menunggu tangkapan layar antarmuka Web GIS Laravel + Leaflet]`.
6. `\section{Hasil Pengujian Sistem}` *(selaras 3.3.10)*
   - Menampilkan penanda `[Menunggu hasil Black Box Testing dan User Acceptance Testing (UAT)]` langsung di PDF.

- **Alasan (Reason):** Menghilangkan teks *template* IoT (`TD-001` pada Bab 4), mendokumentasikan hasil eksperimen dan temuan teknis ML yang sudah terverifikasi, serta menjaga kepatuhan `/polije-latex-template` (tabel `tabularx` rata kiri atas, tanpa *bullet list*, tanpa angka rekaan).

---

## Verifikasi Setelah Persetujuan
1. Ubah sementara `\newcommand{\Jenis}{Laporan}` di `main.tex`, jalankan `build-and-clean.ps1` untuk memverifikasi render Bab 4 di `main.pdf`, lalu kembalikan `\Jenis` ke `Proposal` (setelah verifikasi selesai).
2. Buat walkthrough di `apps/Skripsi/docs/superpowers/walkthroughs/` dan sebagai artifact.
