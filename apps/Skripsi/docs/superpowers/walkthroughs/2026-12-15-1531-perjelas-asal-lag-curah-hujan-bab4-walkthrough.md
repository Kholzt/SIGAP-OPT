# Walkthrough: Penjelasan Asal Fitur `lag_curah_hujan` dan `lag_hari_hujan` di Bab 4

**Tanggal:** 2026-12-15 15:31 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-15-1531-perjelas-asal-lag-curah-hujan-bab4.md`  
**File yang Diubah:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`

---

## Ringkasan Perubahan

1. **Subbab `4.3` (Saat Pembentukan Fitur):**
   - Menjelaskan bahwa `lag_curah_hujan` dan `lag_hari_hujan` diambil dari catatan cuaca aktual bulan sebelumnya ($t-1$) pada kecamatan yang sama (contoh konkret: prediksi Maret memakai cuaca Februari), serta alasan bulan pertama (Januari 2016) gugur sehingga tersisa 119 bulan aktif (`15.708` baris).
2. **Subbab `4.5` (Saat *Recursive Forecasting*):**
   - Membedakan sumber fitur pada prediksi bulan ke-1 (masih memakai data aktual bulan terakhir di basis data) dan bulan ke-2 s.d. ke-6 (memakai rata-rata historis 2016–2025 pada kecamatan dan bulan kalender yang sama melalui *Climatology Engine*, contoh: prediksi April memakai rata-rata historis Maret).

---

## Bukti Verifikasi

- `scripts/build-and-clean.ps1` selesai dengan `exit code 0`, menghasilkan `main.pdf` (**72 halaman**) tanpa *undefined reference*.
