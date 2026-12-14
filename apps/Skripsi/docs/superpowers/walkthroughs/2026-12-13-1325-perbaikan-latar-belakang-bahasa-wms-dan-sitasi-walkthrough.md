# Walkthrough: Perbaikan Latar Belakang (Bahasa WMS, Validitas Data, & Sitasi BibLaTeX)

> **Tanggal:** 2026-12-13 13:25 WIB  
> **Rencana Terkait:** [`2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md`](../plans/2026-12-13-1325-perbaikan-latar-belakang-bahasa-wms-dan-sitasi.md)

---

## 1. Ringkasan Perubahan

1. **Migrasi Database Referensi (`my referensi.bib` $\to$ `referensi.bib`):**
   - Mengganti [`referensi.bib`](../../referensi.bib) dengan seluruh 37 entri dari `my referensi.bib` (lalu menghapus `my referensi.bib`).
   - Memperbarui entri `BadanPusatStatistik2025` menjadi rilis `1 Desember 2026` (*Produksi Tanaman Pangan Nasional, 2025*, diakses `13 Desember 2026`) beserta URL lengkap, serta menyelaraskan [`05_BPS_2025_Produksi_Padi_Nasional.md`](../../referensi/ringkasan_jurnal/05_BPS_2025_Produksi_Padi_Nasional.md) ke `60.207.101 ton`.
   - Membersihkan 23 kolom `abstract = {...}` dari `referensi.bib` yang sebelumnya memicu error `Runaway argument` pada `main.bbl`.

2. **Perbaikan Latar Belakang ([`chapters/bab1-pendahuluan.tex`](../../chapters/bab1-pendahuluan.tex)):**
   - Mengonversi seluruh 9 sitasi teks biasa ke `\citep{...}` sesuai kunci di `referensi.bib` (`BadanPusatStatistik2025`, `BBPOPT2025`, `Hasjim2025`, `Arimawarni2023`, `Negara2022`, `Wulandari2022`, `Yasin2025`, `DeFretes2025`, `BadanPusatStatistikProvinsiJawaTimur2025`).
   - Memisahkan 5 OPT utama BBPOPT vs tambahan Tungro pada pengamatan lapangan di Bondowoso, serta mencantumkan cakupan data **2016–2025** pada **23 kecamatan**.
   - Menerapkan gaya bahasa vokasi WMS: konsistensi cetak miring `\emph{machine learning}` dan `\emph{multivariat}`, meluruskan `koefisien determinasi` dan `nonlinier`, memperbaiki ejaan `Cokelat`, menghapus spasi sebelum titik, memadatkan kalimat berulang di paragraf 4, mengganti `lokus` $\to$ `lokasi`, dan menghapus pengulangan *"Berdasarkan latar belakang tersebut, maka..."*.

---

## 2. Bukti Verifikasi Build

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File apps/Skripsi/scripts/build-and-clean.ps1
python apps/Skripsi/scripts/build-docx.py
```

**Hasil Eksekusi (`exit code 0`):**
- **PDF (`xelatex` + `biber`):** SUKSES — `main.pdf` (**59 halaman**), seluruh sitasi Bab 1 terhubung tanpa peringatan `undefined citation`, 17 file temporary dibersihkan otomatis.
- **Word (`build-docx.py`):** SUKSES — `main.docx` (**3.763.920 bytes**), tersinkron ke `arsip_word/[1] Revisi Aktif.docx`.
