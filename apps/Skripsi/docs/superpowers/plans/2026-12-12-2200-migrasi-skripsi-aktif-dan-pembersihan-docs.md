# Migrasi Isi `Skripsi Aktif - Prediksi 6 Bulan.docx` ke `main.tex` dan Pembersihan `docs/` Implementation Plan

> **Waktu Pembuatan:** 2026-12-12 22:00 WIB  
> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengganti seluruh isi naskah aktif (`chapters/bab1-pendahuluan.tex`, `bab2-tinjauan-pustaka.tex`, `bab3-metodologi.tex` yang dipanggil oleh `main.tex`) dengan isi dari `arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx`, membersihkan dokumen `docs/superpowers/` dari plan/walkthrough perubahan isi sebelumnya (menyisakan yang performatan), serta mengarsipkan catatan penting alur & konsep teori dari plan sebelumnya di dokumen ini untuk acuan penulisan berikutnya.

**Architecture:**
1. Mengarsipkan catatan inti (alur, konsep teori, metodologi, dan referensi) dari plan-plan perubahan isi sebelumnya langsung di Bagian 1 rencana ini sebelum berkas plan lama dihapus.
2. Mengekstrak dan mengonversi `arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx` ke LaTeX menggunakan Pandoc, lalu membersihkan artefak konversi Pandoc dan memetakannya ke `chapters/bab1-pendahuluan.tex`, `chapters/bab2-tinjauan-pustaka.tex`, dan `chapters/bab3-metodologi.tex` agar tetap kompatibel penuh dengan `main.tex` dan `config/preamble.tex`.
3. Menghapus berkas plan dan walkthrough perubahan isi sebelumnya di `docs/superpowers/plans/` dan `docs/superpowers/walkthroughs/`, menyisakan hanya dokumen performatan, tata letak, dan struktur.
4. Memverifikasi kompilasi PDF dan Word DOCX berjalan 100% sukses, lalu membuat walkthrough.

**Tech Stack:** Pandoc, Python, XeLaTeX.

---

## 1. Catatan Informasi Penting dari Plan-Plan Sebelumnya (Arsip Konsep & Alur)

Catatan ini dirangkum dari plan perubahan isi sebelumnya (`revisi-menyeluruh`, `data-processing-dual-output`, `rencana-ringkasan-seluruh-jurnal`, `humanisasi`, `penyederhanaan-diksi`) agar tetap terjaga sebelum berkas-berkas tersebut dihapus:

1. **Arsitektur Dua Cabang Output Paralel Independen (Satu Sumber Data Bersih):**
   - **Cabang A — Status Endemis (LPHP Kementan 2017):** Dihitung murni dari observasi historis 10 tahun (2016–2025) per Musim Tanam (MH/MK) menggunakan 4 indikator ($t_j$, $p_j$, $Rp_j$, $F_j$) menjadi skor komposit $KtpRpF \in [0,12]$ (Aman, Potensial, Sporadis, Endemis).
   - **Cabang B — Prediksi Luas Serangan (*Random Forest*):** Proyeksi kontinu luas serangan (ha) 1–6 bulan ke depan ($t+1$ s.d. $t+6$) dengan *recursive multi-step forecasting* dan diklasifikasikan ke 4 kelas risiko (*Equal Interval*: Aman, Ringan, Sedang, Berat).
   - **Alasan Pemisahan Berbasis Data:** Variabel `Luas Puso` memiliki $>99\%$ nilai nol (*extreme zero-inflation*) sehingga tidak valid diprediksi dengan regresi ML, status endemis mensyaratkan frekuensi lintas tahun (5–10 tahun), serta mencegah *error propagation* ke status resmi wilayah. Keduanya berkolaborasi di hilir pada layer & popup peta GIS.
2. **Rekonstruksi Kisi Waktu *In-Memory* & *Zero-Threshold Clamping*:**
   - Ketiadaan laporan pada bulan tertentu merupakan *true zero event* ($0.0\text{ ha}$), bukan *missing value*.
   - Dibentuk kisi Cartesian lengkap di RAM ($23\text{ kecamatan} \times 6\text{ OPT} \times 12\text{ bulan} \times 10\text{ tahun}$) dan *zero-filling* tanpa menambah data tiruan ke MySQL agar fitur lag ($t-1$) tetap akurat.
   - Prediksi fraksional $< 0,01\text{ ha}$ di-*clamp* menjadi $0,0\text{ ha}$ (*zero-threshold clamping*).
3. **Dua Strategi Penanganan Cuaca pada Horizon 6 Bulan:**
   - **Skenario Evaluasi Model (*Perfect Prognosis*):** Dataset uji 2024–2025 memakai data cuaca aktual stasiun pengamatan untuk mengukur akurasi murni model *Random Forest*.
   - **Skenario Operasional Web GIS:** Menggunakan rata-rata klimatologis bulanan historis 10 tahun per kecamatan sesuai kaidah WMO (2018).
4. **Standar Bahasa, Diksi, & Sitasi (27 Referensi):**
   - Konsistensi frasa *"diumpankan kembali (\emph{fed back})"* pada peramalan rekursif.
   - Gaya bahasa mahasiswa Sarjana Terapan TI (komunikatif, bebas istilah hiper-akademis dan kalke AI-slop), seluruh daftar wajib memakai penomoran hierarkis Polije (`a.`, `1)`, `a)`, `(1)`) tanpa bullet/dash.
   - 27 referensi terverifikasi di `referensi.bib` (Adisti 2024, Ahmed 2024, Anugraha 2026, Arimawarni 2023, BPS 2025, BPS Jatim 2025, BBPOPT 2025, Ben Taieb 2012, Bontempi 2013, Breiman 2001, De Fretes 2025, Kementan 2017, Esri 2024, Hasjim 2025, Hyndman 2021, Jeong 2016, Manurung 2025, Negara 2022, Pricillia 2021, Prihandoko 2024, Salbaqish 2025, Schlosser 2024, Tyralis 2017, Wahyuni 2025, WMO 2018, Wulandari 2022, Yasin 2025).
5. **Standar Penggunaan Bahasa & Gaya Penulisan (Mengacu pada `report-latex` WMS):**
   - **Gaya Bahasa Vokasi Lugas:** Menggunakan Bahasa Indonesia baku yang komunikatif, langsung ke inti persoalan teknis, tidak bertele-tele, dan menghindari diksi hiper-akademis/AI-slop.
   - **Istilah Asing & Padanan:** Istilah bahasa Inggris yang belum diserap dicetak miring dengan `\textit{...}` atau `\emph{...}` (contoh: `\textit{time series}`, `\textit{zero-filling}`), dan saat mengenalkan padanan digunakan pola `istilah Indonesia (\textit{istilah Inggris})`. Nama teknologi, akronim, dan sistem tetap ditulis tegak (contoh: *Random Forest*, GIS, Laravel, Flask API, MySQL).
   - **Referensi Silang & Spasi:** Selalu menggunakan `Gambar~\ref{...}`, `Tabel~\ref{...}`, dan `Persamaan~\eqref{...}` dengan `~` (*non-breaking space*) agar nomor tidak terputus di akhir baris.
   - **Macro Terpusat:** Data identitas dan parameter penelitian yang berulang menggunakan macro dari `config/macros.tex`.
   - **Daftar Berjenjang Tanpa Bullet:** Seluruh perincian wajib memakai `enumerate` berjenjang Polije (`a.`, `1)`, `a)`, `(1)`), tanpa *bullet points* atau tanda hubung.

---

### Task 1: Penggantian Isi Naskah dari `arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx`

**Files:**
- Source: `apps/skripsi/arsip_word/versions/Skripsi Aktif - Prediksi  6 Bulan.docx`
- Modify: `apps/skripsi/chapters/bab1-pendahuluan.tex`, `apps/skripsi/chapters/bab2-tinjauan-pustaka.tex`, `apps/skripsi/chapters/bab3-metodologi.tex`

**Sebelum (Before):**
- `chapters/bab1-pendahuluan.tex`, `bab2-tinjauan-pustaka.tex`, `bab3-metodologi.tex` berisi naskah hasil revisi/humanisasi sesi-sesi sebelumnya.

**Sesudah (After):**
- Seluruh isi Bab 1 (Pendahuluan), Bab 2 (Tinjauan Pustaka), dan Bab 3 (Metode Penelitian) digantikan sepenuhnya oleh isi dari `Skripsi Aktif - Prediksi  6 Bulan.docx` yang dikonversi ke LaTeX modular (menggunakan `\section`, `\subsection`, `\subsubsection`, `enumerate` berjenjang Polije, `tabularx`, dan `gambar/image*.png` yang kompatibel dengan `main.tex`).

**Alasan (Reason):**
Mengembalikan basis isi naskah aktif ke `Skripsi Aktif - Prediksi  6 Bulan.docx` sesuai permintaan pengguna agar revisi berikutnya bertolak dari naskah tersebut.

- [ ] **Step 1:** Konversi `Skripsi Aktif - Prediksi  6 Bulan.docx` ke berkas LaTeX sementara via Pandoc (`--extract-media` jika ada gambar baru, lalu pastikan path gambar cocok dengan `gambar/`).
- [ ] **Step 2:** Pecah dan bersihkan bagian Bab 1, Bab 2, dan Bab 3 ke dalam `chapters/bab1-pendahuluan.tex`, `chapters/bab2-tinjauan-pustaka.tex`, dan `chapters/bab3-metodologi.tex`.

---

### Task 2: Pembersihan `docs/superpowers/` (Sisakan Hanya yang Performatan)

**Files to Delete:**
- Plans:
  - `2026-11-17-revisi-menyeluruh-skripsi.md`
  - `2026-11-19-data-processing-dual-output-dan-layout-tabel.md`
  - `2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md`
  - `2026-11-19-penyederhanaan-diksi-mahasiswa-laporan.md`
  - `2026-11-19-rencana-ringkasan-seluruh-jurnal-dan-sitasi.md`
- Walkthroughs:
  - `2026-11-17-revisi-menyeluruh-skripsi-walkthrough.md`
  - `2026-11-19-data-processing-dual-output-dan-layout-tabel-walkthrough.md`
  - `2026-11-19-humanisasi-dan-pemurnian-isi-laporan-walkthrough.md`
  - `2026-11-19-penyederhanaan-diksi-mahasiswa-walkthrough.md`

**Files to Keep (Performatan & Struktur):**
- `2026-11-17-tambahan-implement-plan-pedoman-kti.md`
- `2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md` (+ walkthrough)
- `2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md` (+ walkthrough)
- `2026-11-21-perbaikan-tata-letak-halaman-31-dan-tabel-multi-halaman.md`
- `2026-12-12-refactoring-struktur-folder-skripsi.md` (+ walkthrough)
- `2026-12-12-1957-penyesuaian-struktur-latex-ala-wms.md` (+ walkthrough)
- `2026-12-12-2115-adopsi-setup-full-wms.md`
- `2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs.md` (plan ini)

**Alasan (Reason):**
Menjaga folder `docs/` tetap fokus hanya pada dokumentasi performatan/tata letak, sementara intisari konsep dan alur dari plan perubahan isi tetap terarsip rapi di Bagian 1 dokumen ini.

- [ ] **Step 1:** Hapus 5 file plan dan 4 file walkthrough perubahan isi di atas.

---

### Task 3: Verifikasi Kompilasi & Walkthrough

- [ ] **Step 1:** Kompilasi `main.tex` via XeLaTeX dan verifikasi `main.pdf` terbit tanpa error.
- [ ] **Step 2:** Buat walkthrough dengan jam dan menit (`2026-12-12-2200-migrasi-skripsi-aktif-dan-pembersihan-docs-walkthrough.md`) dan perbarui `apps/skripsi/.agents/rules/CONTEXT.md`.
