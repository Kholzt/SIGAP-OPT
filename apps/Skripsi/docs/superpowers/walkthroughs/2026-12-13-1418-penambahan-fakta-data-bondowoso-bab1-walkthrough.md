# Walkthrough: Penambahan Fakta Data Serangan OPT Bondowoso pada Latar Belakang Bab 1

> **Tanggal:** 2026-12-13 14:18 WIB  
> **Rencana Terkait:** [`2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md`](../plans/2026-12-13-1418-penambahan-fakta-data-bondowoso-bab1.md)

---

## 1. Ringkasan Perubahan

- Memperbarui Paragraf 7 Latar Belakang ([`chapters/bab1-pendahuluan.tex`](../../chapters/bab1-pendahuluan.tex)) dengan menyisipkan data empiris dari sheet `Data Serangan Rekap` pada [`data/Data Serangan.xlsx`](../../data/Data%20Serangan.xlsx):
  - Periode `2016--2025`: akumulasi **8.665,14 hektar** dari **5.266 kejadian** pada **22 kecamatan terdampak**.
  - Puncak tahunan sebesar **1.440,83 hektar** pada tahun **2020**.
  - Dominasi jenis OPT: **PBP (3.326,87 hektar)**, **HDB (2.223,91 hektar)**, dan **Blas (1.909,58 hektar)**.
  - Variasi antar wilayah dengan akumulasi tertinggi di **Kecamatan Tenggarang (952,51 hektar)**.

---

## 2. Bukti Verifikasi Build

- **Build (`build-and-clean.ps1` + `build-docx.py`):** **SUKSES** (`exit code 0`) — `main.pdf` (**59 halaman**, 17 file temporary dibersihkan) dan `main.docx` (**3.764.082 bytes**).
