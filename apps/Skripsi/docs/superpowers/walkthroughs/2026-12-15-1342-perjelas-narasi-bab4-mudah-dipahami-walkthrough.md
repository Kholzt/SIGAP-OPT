# Walkthrough: Penulisan Ulang Narasi Bab 4 (Lebih Detail & Mudah Dipahami)

**Tanggal:** 2026-12-15 13:42 WIB  
**Rencana Terkait:** `apps/Skripsi/docs/superpowers/plans/2026-12-15-1342-perjelas-narasi-bab4-mudah-dipahami.md`  
**File yang Diubah:** `apps/Skripsi/chapters/bab4-hasil-dan-pembahasan.tex`

---

## Ringkasan Perubahan

1. **Alur Sebab-Akibat yang Jelas (`4.1`–`4.6`, `4.8`):**
   - `4.1` & `4.2`: Diperluas menjadi penjelasan runtut mengenai alasan dibutuhkannya dua alur paralel dan alasan pemilihan *Random Forest*, *recursive forecasting*, LPHP 2017, serta *Equal Interval*.
   - `4.3` & `4.4`: Menjelaskan arti praktis *in-memory zero-filling* (mengisi bulan aman yang kosong di memori agar deret waktu 119 bulan tidak terputus) serta pembagian peran Laravel–MySQL dan FastAPI.
   - `4.5` & `4.6`: Menjelaskan secara mudah dipahami dampak penurunan serangan (`0,611` $\rightarrow$ `0,278 ha`), fungsi `log1p/expm1`, `max_features='sqrt'`, `Climatology Engine`, makna praktis `MAE = 0,2590 ha`, validasi 7 fitur vs 6/14 fitur, serta batas alami dataset bulanan.
2. **Kepatuhan Format & Data:** Seluruh 5 tabel `tabularx` dan seluruh angka dari `hasil-evaluasi-bab4.md` tetap utuh 100%, tanpa *bullet point*, dan memakai istilah asing `\emph{...}`.

---

## Bukti Verifikasi

- `scripts/build-and-clean.ps1` selesai dengan `exit code 0`, menghasilkan `main.pdf` (**71 halaman**) tanpa *undefined reference*.
