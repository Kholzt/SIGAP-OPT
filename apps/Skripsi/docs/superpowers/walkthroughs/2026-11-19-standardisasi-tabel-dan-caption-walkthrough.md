# Walkthrough: Standardisasi Tabel Full Width, Caption Rata Kiri, Eliminasi Caption Ganda, dan Penataan Bebas Ruang Kosong

**Tanggal:** 2026-11-19  
**Sub-proyek:** `apps/skripsi`  
**Dokumen Rujukan:** [`apps/skripsi/docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md`](../plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md)  
**Status:** **SUKSES (100% Selesai & Terverifikasi)**

---

## 🎯 1. Ringkasan Eksekusi

Sesi ini menyelesaikan 5 sasaran perbaikan tipografi dan tata letak dokumen skripsi secara menyeluruh di Bab 2 dan Bab 3:
1. **Standardisasi Seluruh Tabel Menjadi Full Width (`\textwidth`):** Seluruh tabel klasifikasi LPHP di Bab 2 (Tabel 2.1 s.d. 2.5) dan Tabel 3.2 di Bab 3 dikonversi ke lingkungan `tabularx` yang membentang tepat 100% dari margin kiri ke margin kanan (`\textwidth`).
2. **Format Perataan Caption:** Sesuai hasil wawancara `/grill-me`, judul tabel (*Caption Tabel*) dikonfigurasi rata kiri di atas tabel (`singlelinecheck=false, justification=raggedright`), sedangkan judul gambar (*Caption Gambar*) tetap rata tengah (*centered*) di bawah gambar sesuai standar Buku Pedoman KTI Polije.
3. **Eliminasi Efek Caption Ganda / Narasi Kaku:** Seluruh kalimat kaku yang berdiri sendiri di atas tabel (seperti *"Tabel 2.2 merangkum pembagian kelas..."*) dihapus dan disatukan secara luwes ke dalam kalimat penjelas rumus/interval.
4. **Aliran Gambar Menggeser Teks seperti Microsoft Word (*Strict In-Line Flow*):** Memasang paket `\usepackage[section]{placeins}` di preamble dan menstandarkan seluruh gambar di Bab 2 dan Bab 3 menggunakan penentu posisi mutlak **`[H]`**. Gambar yang turun ke halaman berikutnya mutlak menggeser teks di bawahnya dan tidak membiarkan teks subbab berikutnya menyelinap naik ke atas.
5. **Zero Blank Space & Keterbacaan Gambar (Opsi 1):** Penguatan narasi akademis pada Subbab 2.10 ($R^2$) dan Subbab 2.11 (*Flowchart*) berhasil mengisi Halaman 15 secara padat tanpa ruang kosong menganga, sehingga Gambar 2.1 dapat tampil dalam skala leluasa (`width=0.70\linewidth`) di Halaman 16 dengan teks simbol yang tajam dan nyaman dibaca.

---

## 🛠 2. Perubahan Teknis per Berkas

### A. `untouch/xx-preambles.tex`
* **Float Barrier:** Menambahkan `\usepackage[section]{placeins}` tepat di bawah `\usepackage{float}` untuk mengunci batas float agar tidak pernah menyeberang antar-subbab.
* **Perataan Caption:** Memperbarui konfigurasi `\captionsetup[table]` menjadi:
  ```latex
  \captionsetup[figure]{labelsep=space, skip=8pt}
  \captionsetup[table]{singlelinecheck=false, justification=raggedright, labelsep=space, position=above, skip=6pt}
  ```

### B. `b2-bab2.tex`
* **Tabel 2.1 s.d. 2.5 Full Width:** Mengubah `\begin{tabular}{ccl}` menjadi:
  ```latex
  \begin{table}[H]
  \setstretch{1.0}
  \centering
  \caption{...}
  \begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
  ...
  \end{tabularx}
  \end{table}
  ```
* **Integrasi Narasi Rumus & Rujukan Tabel:** Rujukan tabel disatukan ke akhir penjelasan rumus lebar selang ($S_t, S_p, SRp, SF, SKtpRpF$), mengeliminasi kalimat duplikatif sebelum tabel.
* **Pengayaan Narasi Subbab 2.10 & 2.11:** Menambahkan pembahasan multi-metrik evaluasi $R^2$ dengan MAE/RMSE pada regresi spasial OPT dan deskripsi fungsi 5 simbol diagram alir SIGAP-TANI.
* **Skala Proporsional Gambar 2.1:** Disetel ke `width=0.70\linewidth` dengan float `[H]`.

### C. `b3-bab3.tex`
* **Tabel 3.1 s.d. 3.7:** Menstandarkan seluruh tabel ke float `[H]`, spasi tunggal `\setstretch{1.0}`, dan full width `\textwidth` (khusus Tabel 3.2 dikonversi menjadi `\begin{tabularx}{\textwidth}{@{} >{\RaggedRight\arraybackslash}p{5.5cm} *{4}{>{\centering\arraybackslash}X} @{}}`).
* **Gambar 3.1 s.d. 3.9:** Mengonversi seluruh `\begin{figure}[htbp]` menjadi `\begin{figure}[H]` dengan skala proporsional `0.70\linewidth` s.d. `0.90\linewidth`.

---

## 📊 3. Hasil Pemetaan Tata Letak Halaman PDF

Berdasarkan audit ekstraksi teks PDF langsung:

| Halaman Dokumen | Konten yang Ditampilkan | Evaluasi Tata Letak |
| :--- | :--- | :--- |
| **Halaman 10** | Tabel 2.1 Klasifikasi Luas Terkena ($Kt$) dan Tabel 2.2 Klasifikasi Luas Puso ($Kp$). | **Full Width & Padat**, caption rata kiri di atas tabel. Narasi mengalir luwes. |
| **Halaman 11** | Rumus Rasio Puso ($Rp$) dan Frekuensi Serangan ($F$). | Rapi tanpa peregangan berlebih. |
| **Halaman 12** | Tabel 2.4 Klasifikasi Frekuensi Serangan ($KF$) dan Tabel 2.5 Status Endemis ($KtpRpF$). | **Full Width & Padat**, kolom 'Kelas' dan 'Kisaran' di tengah, 'Kriteria' dinamis rata kiri. |
| **Halaman 15** | Subbab 2.10 ($R^2$), rumus, keterangan, dan narasi Subbab 2.11 (*Flowchart*) beserta rincian simbol. | **Terisi Penuh & Padat**, tidak ada ruang kosong menganga di bawah. |
| **Halaman 16** | Gambar 2.1 Simbol Bagan Alir (`width=0.70\linewidth`), dilanjutkan Subbab 2.12 (*State of the Art*). | **Word-style flow**: Gambar menggeser teks Subbab 2.12 ke bawah secara alami. Teks simbol sangat tajam dibaca. |
| **Halaman 17** | Tabel 2.6 Pemetaan Riset Terdahulu dan paragraf telaah sintesis riset. | **Full Width & Spasi Tunggal**, tidak terbelah antarhalaman. |
| **Halaman 18** | Rincian kontribusi riset (a, b, c) dan penutup Bab 2. | Mengalir alami mengisi halaman 18. |
| **Halaman 19** | **BAB 3 METODE PENELITIAN** dimulai dari halaman baru sesuai standar Polije. | Awal bab baru yang presisi. |

---

## ✅ 4. Bukti Verifikasi Hasil Build

Eksekusi build via `python apps/skripsi/scripts/build_docs.py` mencatat:
* **PDF XeLaTeX:** Terbit **SUKSES** (Ukuran berkas 4.587.010 bytes).
* **Word DOCX (Pandoc):** Terbit **SUKSES** (Ukuran berkas 3.768.339 bytes).
* **Auxiliary Cleanup:** 13 berkas sampah auxiliary LaTeX berhasil dibersihkan otomatis (`0 files remaining`).
* **Kepatuhan:** **0 error, 0 warning TeX, 0 garis merah di VS Code**.
