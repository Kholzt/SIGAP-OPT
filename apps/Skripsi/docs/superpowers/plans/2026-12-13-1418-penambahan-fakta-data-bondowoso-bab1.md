# Penambahan Fakta Data Serangan OPT Bondowoso pada Latar Belakang Bab 1 Implementation Plan

> **Waktu Pembuatan:** 2026-12-13 14:18 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperkuat urgensi lokal Latar Belakang (`chapters/bab1-pendahuluan.tex` Paragraf 7) dengan menyisipkan angka fakta empiris dari sheet `Data Serangan Rekap` pada `apps/Skripsi/data/Data Serangan.xlsx` (periode 2016–2025, 8.665,14 ha total serangan, puncak 2020 sebesar 1.440,83 ha, dominasi PBP/HDB/Blas, serta variasi antar kecamatan tertinggi di Tenggarang 952,51 ha).

**Tech Stack:** XeLaTeX (`build-and-clean.ps1`), Pandoc (`build-docx.py`).

---

### Task 1: Sisipkan Fakta Kuantitatif `Data Serangan Rekap` ke Paragraf 7 (`chapters/bab1-pendahuluan.tex`)

**Files:**
- Modify: `apps/Skripsi/chapters/bab1-pendahuluan.tex:73-83`

**Sebelum (Before):**
```latex
Penelitian ini dilaksanakan di Kabupaten Bondowoso dengan memanfaatkan
data historis serangan OPT tanaman padi selama sepuluh tahun
(2016--2025) pada 23 kecamatan yang diperoleh dari Dinas Pertanian
setempat. Kabupaten Bondowoso dipilih sebagai lokasi penelitian karena
tercatat memiliki luas panen padi sebesar 56.112,32 hektar pada tahun
2025 \citep{BadanPusatStatistikProvinsiJawaTimur2025}, yang menunjukkan
posisinya sebagai salah satu sentra produksi padi utama di Provinsi
Jawa Timur. Ketersediaan data historis hingga tingkat kecamatan
memungkinkan proses prediksi dan pemetaan wilayah terdampak dilakukan
secara rinci sesuai kondisi lapangan.
```

**Sesudah (After):**
```latex
Penelitian ini dilaksanakan di Kabupaten Bondowoso dengan memanfaatkan
data historis serangan OPT tanaman padi selama sepuluh tahun
(2016--2025) dari Dinas Pertanian setempat. Kabupaten Bondowoso dipilih
sebagai lokasi penelitian karena tercatat memiliki luas panen padi
sebesar 56.112,32 hektar pada tahun 2025
\citep{BadanPusatStatistikProvinsiJawaTimur2025}, yang menunjukkan
posisinya sebagai salah satu sentra produksi padi utama di Provinsi
Jawa Timur. Berdasarkan rekaman data Dinas Pertanian periode
2016--2025, akumulasi luas serangan enam OPT prioritas tercatat mencapai
8.665,14 hektar dari 5.266 kejadian pada 22 kecamatan terdampak, dengan
puncak tahunan sebesar 1.440,83 hektar pada tahun 2020 serta didominasi
oleh PBP (3.326,87 hektar), HDB (2.223,91 hektar), dan Blas (1.909,58
hektar). Intensitas serangan juga bervariasi antar wilayah, dengan
akumulasi tertinggi terjadi di Kecamatan Tenggarang sebesar 952,51
hektar, sehingga pemetaan dan prediksi hingga tingkat kecamatan sangat
diperlukan.
```

**Alasan (Reason):**
Memberikan bukti kuantitatif lokal yang terverifikasi langsung dari `Data Serangan.xlsx` (sheet `Data Serangan Rekap`) untuk menjawab pertanyaan penguji mengenai urgensi permasalahan serangan OPT di Kabupaten Bondowoso.

- [ ] **Step 1:** Perbarui Paragraf 7 di `apps/Skripsi/chapters/bab1-pendahuluan.tex`.

---

### Task 2: Verifikasi Build & Walkthrough

- [ ] **Step 1:** Jalankan `build-and-clean.ps1` + `build-docx.py` untuk memastikan PDF & Word terbit normal.
- [ ] **Step 2:** Buat walkthrough (`2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1-walkthrough.md`) dan perbarui `apps/Skripsi/.agents/rules/CONTEXT.md`.
