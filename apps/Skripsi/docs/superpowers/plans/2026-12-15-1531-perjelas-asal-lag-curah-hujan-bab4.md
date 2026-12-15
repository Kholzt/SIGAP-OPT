# Rencana Penjelasan Asal Fitur `lag_curah_hujan` dan `lag_hari_hujan` di Bab 4

**Tanggal:** 2026-12-15 15:31 WIB  
**Target File:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`  
**Tujuan:** Memperjelas asal-usul nilai `lag_curah_hujan` dan `lag_hari_hujan` secara rinci dan mudah dipahami pada Subbab `4.3` (saat pelatihan & prediksi bulan ke-1) serta Subbab `4.5` (saat *recursive forecasting* bulan ke-2 hingga ke-6 melalui *Climatology Engine*).

---

## Perubahan yang Direncanakan

### Perubahan 1 — Memperjelas Asal `lag` Cuaca saat Pembentukan Fitur (`4.3`)
**Lokasi:** `bab4-hasil-dan-pembahasan.tex` L21

- **Sebelum (Before):**
```latex
Setelah ditambah fitur riwayat satu bulan sebelumnya (\emph{lag} $t-1$) untuk luas serangan, curah hujan, dan hari hujan, terbentuk 15.708 baris data siap latih (berasal dari 22 kecamatan $\times$ 6 OPT $\times$ 119 bulan aktif).
```
- **Sesudah (After):**
```latex
Setelah seluruh data bulanan tersusun rapi tanpa celah, sistem membentuk fitur riwayat satu bulan sebelumnya (\emph{lag} $t-1$) untuk luas serangan, curah hujan, dan hari hujan. Khusus fitur \texttt{lag\_curah\_hujan} dan \texttt{lag\_hari\_hujan}, nilainya diambil langsung dari catatan cuaca aktual bulan sebelumnya ($t-1$) pada kecamatan yang sama (misalnya, untuk memprediksi serangan pada bulan Maret, sistem membaca total curah hujan dan jumlah hari hujan yang tercatat pada bulan Februari di kecamatan tersebut). Karena bulan pertama pada deret waktu (Januari 2016) belum memiliki data bulan sebelumnya, baris bulan pertama tersebut gugur saat pergeseran \emph{lag}, sehingga terbentuk 15.708 baris data siap latih (22 kecamatan $\times$ 6 OPT $\times$ 119 bulan aktif).
```
- **Alasan (Reason):** Menjelaskan dengan contoh konkret dari mana `lag_curah_hujan` berasal saat pelatihan dan mengapa 120 bulan menjadi 119 bulan aktif (`15.708` baris).

---

### Perubahan 2 — Memperjelas Asal `lag` Cuaca saat *Recursive Forecasting* (`4.5`)
**Lokasi:** `bab4-hasil-dan-pembahasan.tex` L53

- **Sebelum (Before):**
```latex
Selanjutnya, agar model dapat memprediksi enam bulan ke depan untuk satu musim tanam penuh, sistem menjalankan prediksi secara berurutan bulan demi bulan (\emph{recursive forecasting}). Hasil prediksi luas serangan bulan ke-1 dijadikan nilai masukan untuk memprediksi bulan ke-2, dan seterusnya hingga bulan ke-6. Sementara itu, untuk masukan curah hujan dan hari hujan pada bulan ke-2 hingga ke-6 yang belum terjadi di dunia nyata, sistem menggunakan rata-rata cuaca historis pada bulan dan kecamatan yang sama melalui \emph{Climatology Engine}, sehingga sistem tetap realistis dan tidak mengasumsikan data cuaca masa depan sudah tersedia.
```
- **Sesudah (After):**
```latex
Selanjutnya, agar model dapat memprediksi enam bulan ke depan untuk satu musim tanam penuh, sistem menjalankan prediksi secara berurutan bulan demi bulan (\emph{recursive forecasting}). Pada prediksi bulan ke-1, nilai \texttt{lag\_serangan}, \texttt{lag\_curah\_hujan}, dan \texttt{lag\_hari\_hujan} masih diambil dari data aktual bulan terakhir yang sudah tercatat di basis data. Namun, untuk memprediksi bulan ke-2 hingga ke-6, hasil prediksi luas serangan bulan sebelumnya dipakai kembali sebagai nilai \texttt{lag\_serangan}, sedangkan nilai \texttt{lag\_curah\_hujan} dan \texttt{lag\_hari\_hujan} tidak mungkin diambil dari kejadian nyata karena cuacanya belum terjadi. Untuk mengatasinya, sistem menggunakan komponen \emph{Climatology Engine} yang menghitung rata-rata curah hujan dan hari hujan dari seluruh riwayat tahun 2016--2025 pada kecamatan dan bulan kalender yang bersangkutan (misalnya, \texttt{lag\_curah\_hujan} untuk memprediksi bulan April diisi dari rata-rata curah hujan historis bulan Maret di kecamatan tersebut). Dengan cara ini, alur peramalan enam bulan tetap berjalan realistis tanpa mengasumsikan data cuaca masa depan telah diketahui.
```
- **Alasan (Reason):** Menjelaskan perbedaan sumber `lag_curah_hujan` antara langkah ke-1 (data aktual $t-1$) dan langkah ke-2 s.d. ke-6 (rata-rata historis per kecamatan dan bulan kalender dari `ClimatologyEngine`).

---

## Verifikasi Setelah Persetujuan
1. Jalankan `powershell -ExecutionPolicy Bypass -File scripts/build-and-clean.ps1` di `apps/Skripsi`.
2. Pastikan `main.pdf` terkompilasi (`exit code 0`), lalu buat walkthrough di `apps/Skripsi/docs/superpowers/walkthroughs/` dan sebagai artifact.
