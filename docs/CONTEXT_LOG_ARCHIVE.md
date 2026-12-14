# Arsip Log Aktivitas & Keputusan Teknis SIGAP-TANI

Dipindahkan dari .agents/rules/CONTEXT.md untuk menghemat token context.

## 📅 Log Aktivitas & Keputusan Teknis

### [2026-12-14] (Sesi 17) - Penyederhanaan Struktur `apps/ml`, Penyelarasan Riset Skripsi, & Tech Spec Modular
- **Ringkasan Pekerjaan:**
  1. Menyederhanakan struktur `apps/ml` ke 1-level `src/` (`db.py`, `preprocessor.py`, `trainer.py`, `forecaster.py`), `notebooks/experiment.ipynb`, dan API minimalis (`main.py`).
  2. Menyelaraskan preprocessing & forecasting dengan Bab 3 skripsi (*in-memory zero-filling* `pd.period_range`, join cuaca + fallback historis, split 80:20 otomatis, filter opsional `kecamatan_id`/`opt_id`, step-1 cuaca aktual `t-1`, dan Equal Interval $(\max - \min)/4$).
  3. Menyusun tech spec modular di `apps/ml/docs/specs/` (`00-overview` s.d. `04-api-dan-pengujian`) serta memindahkan plan & walkthrough ML ke `apps/ml/docs/superpowers/`.
  4. Mengunci aturan di `CONTEXT.md` utama bahwa seluruh plan, spec, file, dan pencarian informasi ML wajib berada di dalam `apps/ml`.
  5. Verifikasi: `pytest apps/ml/tests/ -v` lulus 12/12.

---

### [2026-12-12 s.d. 2026-12-14] (Sesi 11–16) - Refactoring ala WMS, Migrasi `Skripsi Aktif`, Merge Git Monorepo, & Refaktor Bab 1–2
- **Ringkasan Pekerjaan:**
  1. Menyelaraskan struktur `apps/Skripsi` dengan `report-latex` WMS (`main.tex`, `config/`, `frontmatter/`, `chapters/`, `backmatter/`, `gambar/`, `referensi.bib`), mengadopsi `biblatex + biber`, `build-and-clean.ps1`, `build-docx.py`, `watch-clean.js`, serta `.vscode/settings.json` & `tasks.json`.
  2. Mengganti isi Bab 1–3 dari `Skripsi Aktif - Prediksi  6 Bulan.docx`, membersihkan 29 gambar tak terpakai + berkas template lama, dan menamai ulang 15 gambar secara deskriptif.
  3. Menggabungkan `apps/Skripsi` ke monorepo `SIGAP-OPT.git` pada branch baru `feat/monorepo-web-ml-skripsi` (`0e0724f`).
  4. Memigrasikan 37 entri `my referensi.bib` ke `referensi.bib`, memperbarui `BadanPusatStatistik2025` (`60.207.101 ton`), menyisipkan fakta `Data Serangan Rekap` (2016–2025, `8.665,14 ha`, `5.266 kejadian`, `22 kecamatan`, `Tenggarang 952,51 ha`) ke Bab 1, serta merefaktor penuh Bab 2 (Subbab 2.7–2.8, 27 sitasi `\citep`/`\citet`, `tabularx` & `xltabular`, `\tag{2.11}`–`\tag{2.14}`, `humanizer-id-sintaksis`).
  5. Menyimpan template & aturan WMS secara global sebagai skill [`polije-latex-template`](file:///C:/Users/Muhammad%20Nor%20Kholit/.gemini/config/skills/polije-latex-template/SKILL.md) dan knowledge di Obsidian Vault (`Projects/SIGAP-TANI/Skripsi-Module-Knowledge.md`).

---

### [2026-11-19] (Sesi 10) - Standardisasi Tabel Full Width, Caption Rata Kiri, Eliminasi Caption Ganda, dan Penataan Bebas Ruang Kosong
**Konteks Pekerjaan:**
Menstandarkan seluruh tabel pada naskah skripsi agar berukuran penuh (*full width* `\textwidth`), memformat *caption* tabel rata kiri di atas tabel dengan caption gambar tetap rata tengah di bawah gambar (standar KTI Polije), mengeliminasi kalimat pengantar kaku (*double caption effect*), menerapkan aliran gambar menggeser teks seperti Word (*Strict In-Line Flow* via `placeins` & `[H]`), serta memperkuat narasi akademis (Opsi 1) untuk menjamin *Zero Blank Space* dan keterbacaan gambar yang tajam.

**Dokumen Rujukan Terkait:**
- Rencana Implementasi: [`apps/skripsi/docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-standardisasi-tabel-fullwidth-dan-caption-ratakiri.md)
- Laporan Walkthrough: [`apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md)

**Pekerjaan yang Telah Diselesaikan:**
1. Konfigurasi sentral preamble (`untouch/xx-preambles.tex`): Menambahkan `\usepackage[section]{placeins}` agar float tidak melompati batas bab/subbab, dan mengonfigurasi `\captionsetup[table]{singlelinecheck=false, justification=raggedright}` sehingga seluruh judul tabel rata kiri di atas tabel, sementara caption gambar tetap rata tengah di bawah gambar.
2. Standardisasi tabel full-width (`tabularx`): Mengonversi Tabel 2.1 s.d. 2.5 di `b2-bab2.tex` dan Tabel 3.2 di `b3-bab3.tex` ke lingkungan `tabularx` selebar `\textwidth` dengan spasi sel tunggal `\setstretch{1.0}`. Kolom 'Kelas' dan 'Kisaran' rata tengah (`c`), dan 'Kriteria' rata kiri dinamis (`X`).
3. Eliminasi efek *double caption*: Mengintegrasikan rujukan tabel ke dalam kalimat rumus/interval secara luwes, menghapus seluruh kalimat pengantar kaku yang berdiri sendiri di atas tabel.
4. Strict Word-style in-line flow: Seluruh gambar di Bab 2 dan Bab 3 dikonversi menggunakan specifier `[H]` dan skala proporsional (`0.70\linewidth` s.d. `0.90\linewidth`), memastikan gambar menggeser teks di bawahnya ke bawah tanpa teks subbab lain menyalip naik.
5. Pengayaan narasi akademis (Opsi 1): Subbab 2.10 dan 2.11 diperkaya pembahasannya sehingga Halaman 15 terisi padat penuh; Gambar 2.1 tampil tajam (`0.70\linewidth`) di Halaman 16.
6. Verifikasi build (`build_docs.py`): PDF (4,58 MB) dan Word DOCX (3,76 MB) terbit 100% SUKSES tanpa error maupun warning.

---

### [2026-11-19] (Sesi 9) - Eliminasi Longtable & Warning Infinite Glue Shrinkage pada Bab 2 (`b2-bab2.tex`)
**Konteks Pekerjaan:**
Menghilangkan pesan peringatan `ignored error: Infinite glue shrinkage found in box being split` pada `\end{longtable}` (Tabel 2.6 *State of the Art*) yang menimbulkan indikator garis merah/error pada line 367 di VS Code LaTeX Workshop.

**Dokumen Rujukan Terkait:**
- Rencana Implementasi: [`apps/skripsi/docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2.md)
- Laporan Walkthrough: [`apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-eliminasi-longtable-dan-penataan-layout-bab2-walkthrough.md)

**Pekerjaan yang Telah Diselesaikan:**
1. Mengidentifikasi akar masalah: TeX engine menggunakan primitif `\vsplit` pada `longtable` saat memotong baris tabel multi-halaman. Interaksi antara `\emergencystretch=\maxdimen`, spasi 1.5, dan sel paragraf bertingkat memicu deteksi elastisitas lem tak hingga (*infinite glue shrinkage*).
2. Mengganti `longtable` dengan lingkungan float baku skripsi `\begin{table}[H]` dan `\begin{tabularx}{\textwidth}{...}` dengan perataan `\RaggedRight` serta font `\small`. Format ini seragam dengan standar seluruh tabel Bab 3 (Tabel 3.1 s.d. 3.7).
3. Penataan Aliran Alami Tanpa Ruang Kosong (Zero Blank Space): Seluruh perintah pemutus paksa `\newpage` dihapus. Gambar 2.1 diskalakan proporsional (`width=0.48\linewidth`) sehingga tertampung padat di halaman 15 bersama Subbab 2.11 dan Subbab 2.10. Tabel 2.6 menggunakan spasi tunggal (`\setstretch{1.0}`) dan `\footnotesize` sehingga Subbab 2.12 (*State of the Art*) dan Tabel 2.6 termuat berdampingan di halaman 16 tanpa sisa ruang kosong.
4. Verifikasi kompilasi penuh (`build_docs.py`): PDF (4,58 MB) dan Word DOCX (3,76 MB) terbit 100% SUKSES tanpa ruang kosong menganga, tanpa warning, dan tanpa error TeX.

---

### [2026-11-19] (Sesi 8) - Perbaikan Sistem Auto-Clean File Sampah/Auxiliary LaTeX
**Konteks Pekerjaan:**
Mengatasi masalah file sampah sisa kompilasi LaTeX (`.aux`, `.log`, `.toc`, `.lof`, `.lot`, `.out`, `.fls`, `.fdb_latexmk`, dll.) yang menumpuk di folder `apps/skripsi/naskah_latex/` dan subfolder `untouch/` saat proses build maupun penyimpanan dokumen.

**Pekerjaan yang Telah Diselesaikan:**
1. Mengidentifikasi akar masalah: perintah `latexmk -c` bawaan tidak menjangkau subdirektori (`untouch/`) serta tidak menghapus file indeks (`.toc`, `.lof`, `.lot`). Konfigurasi VS Code LaTeX Workshop sebelumnya juga disetel `"latex-workshop.latex.autoClean.run": "never"`.
2. Menambahkan fungsi pembersih Python mandiri `clean_auxiliary_files(target_dir)` pada [`apps/skripsi/scripts/build_docs.py`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/scripts/build_docs.py) yang menelusuri folder secara rekursif dan menghapus seluruh file auxiliary segera setelah PDF berhasil diterbitkan.
3. Memperbarui konfigurasi editor VS Code pada [`apps/skripsi/.vscode/settings.json`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/.vscode/settings.json) dan root [`.vscode/settings.json`](file:///d:/Projek/2026-07/SIGAP-TANI/.vscode/settings.json) dengan menyetel `"latex-workshop.latex.autoClean.run": "onBuilt"` serta mengaktifkan pembersihan subfolder (`"latex-workshop.latex.clean.subfolder.enabled": true`).
4. Verifikasi: Eksekusi build berhasil membersihkan 20 berkas sampah secara otomatis (`Auxiliary files remaining: 0`), menghasilkan lingkungan naskah yang bersih rapi.

---

### [2026-11-19] (Sesi 7) - Penyesuaian Diksi Mahasiswa (Student-Friendly Academic Tone) pada `laporan.tex`
**Konteks Pekerjaan:**
Mengeksekusi rencana implementasi `apps/skripsi/docs/superpowers/plans/2026-11-19-penyederhanaan-diksi-mahasiswa-laporan.md` untuk menyelaraskan gaya bahasa naskah agar mencerminkan karakter penulisan mahasiswa Sarjana Terapan Teknik Informatika yang wajar, komunikatif, dan mudah dipahami, tanpa istilah hiper-akademis/pompous. Laporan walkthrough terdokumentasi di [`apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-penyederhanaan-diksi-mahasiswa-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-penyederhanaan-diksi-mahasiswa-walkthrough.md).

**Pekerjaan yang Telah Diselesaikan:**
1. **Bab 1:** Mengganti istilah hiper-akademis (*lokus*, *tonase panen*, *heterogenitas tingkat serangan*, *layer kartografi tematik interaktif*, *instrumen mitigasi proaktif*) menjadi padanan wajar mahasiswa (*lokasi penelitian*, *jumlah hasil panen*, *perbedaan tingkat serangan di lapangan*, *peta digital interaktif*, *memperkirakan potensi serangan lebih awal*).
2. **Bab 2:** Menyederhanakan teori biologis dan teknis (*fase fenologi* $\to$ *tahap pertumbuhan*, *komoditas pengganggu* $\to$ *jenis OPT*, *variabel eksogen* $\to$ *variabel eksternal*, *vektor masukan* $\to$ *data masukan*, *rerata aritmetika* $\to$ *nilai rata-rata*). Memberikan penjelasan fungsional pada metrik evaluasi MAE, RMSE, dan $R^2$.
3. **Bab 3:** Menyederhanakan penjelasan *in-memory grid*, pembulatan mendekati nol (*zero-threshold clamping*), pemilahan cuaca uji vs operasional, spesifikasi Leaflet.js, serta pengujian UAT.
4. **Verifikasi Kompilasi Ganda:** Dokumen PDF `laporan.pdf` (4,58 MB) dan Word `[1] Revisi Aktif.docx` (3,76 MB) terbit 100% SUKSES tanpa error. Jarak halaman 25 tetap stabil dan proporsional.

---

### [2026-11-19] (Sesi 6) - Eksekusi Humanisasi, Sintaksis, Diksi, dan Pemurnian Naskah Skripsi (`laporan.tex`)
**Konteks Pekerjaan:**
Mengeksekusi rencana implementasi `apps/skripsi/docs/superpowers/plans/2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md` untuk memurnikan isi naskah Bab 1 s.d. Bab 3 sesuai standar Pedoman KTI Polije dan Humanizer ID. Walkthrough terdokumentasi di [`apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-humanisasi-dan-pemurnian-isi-laporan-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-humanisasi-dan-pemurnian-isi-laporan-walkthrough.md).

**Pekerjaan yang Telah Diselesaikan:**
1. **Bab 1:** Eliminasi kalke AI-slop, pembuka paragraf mekanis (*"Namun,..."*, *"Berdasarkan latar belakang tersebut..."*), dan penyelarasan paralelisme perincian rumusan masalah, tujuan, manfaat, serta batasan masalah.
2. **Bab 2:** Standardisasi sitasi naratif vs dalam kurung (`\citep`), perajutan sitasi tematis, perapian klausul keterangan variabel rumus dengan tanda baca titik koma (;) dan konjungsi (dan), serta penertiban istilah asing dicetak miring (`\emph{...}`).
3. **Bab 3:** Penambahan dokumentasi metodologis *in-memory Cartesian grid* dan *zero-threshold clamping* ($< 0.01\text{ ha} \to 0.0$), perapian sintaksis perangkat keras/lunak, serta pengawalan frasa baku konsensus *"diumpankan kembali (\emph{fed back})"*.
4. **Driver & Metadata:** Audit parameter sentral di `a0-identitas.tex` dan `laporan.tex`.
5. **Verifikasi Kompilasi Ganda:** Build dokumen `build_docs.py` menghasilkan `laporan.pdf` (4,58 MB) dan `[1] Revisi Aktif.docx` (3,76 MB) dengan status 100% SUKSES tanpa error.

---

### [2026-11-19] (Sesi 5) - Pengalihan dan Penguncian Fokus Aktif ke Modul Skripsi (apps/skripsi)
**Konteks Pekerjaan:**
Mendokumentasikan instruksi pengguna untuk memusatkan dan mengunci fokus pengembangan secara eksklusif pada direktori `apps/skripsi` (naskah akademik skripsi Polije), perapian tata letak tabel naskah, serta penyusunan rencana implementasi dan walkthrough pengolahan data dua cabang output.

**Dokumen Rujukan Terkait:**
- Rencana Implementasi Data & Tabel: [`apps/skripsi/docs/superpowers/plans/2026-11-19-data-processing-dual-output-dan-layout-tabel.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-data-processing-dual-output-dan-layout-tabel.md)
- Rencana Implementasi Humanisasi Naskah: [`apps/skripsi/docs/superpowers/plans/2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/plans/2026-11-19-humanisasi-dan-pemurnian-isi-laporan.md)
- Laporan Walkthrough: [`apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-data-processing-dual-output-dan-layout-tabel-walkthrough.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-data-processing-dual-output-dan-layout-tabel-walkthrough.md)

**Pekerjaan yang Telah Diselesaikan:**
1. **Penguncian Fokus Aktif:** Memperbarui banner `LOCKED FOCUS` pada `.agents/rules/CONTEXT.md` root dan `apps/skripsi/.agents/rules/CONTEXT.md` agar memprioritaskan penulisan naskah LaTeX, format KTI Polije, sitasi BibTeX APA 7th, dan kompilasi build dokumen.
2. **Standardisasi Spacing Tabel & Gambar:**
   - Mengonfigurasi `\floatsep`, `\textfloatsep`, `\intextsep`, `\arraystretch{1.15}`, dan `\captionsetup[table]{position=above, skip=6pt}` di `untouch/xx-preambles.tex`.
   - Mengatasi peregangan raksasa di halaman 25 dengan mengunci `\@fpsep`, `\@fptop`, `\@fpbot`, dan `\raggedbottom`.
   - Menambahkan kalimat naratif transisi baku KTI di antara tabel beruntun di Bab 3 (Tabel 3.2, 3.3, 3.4 dan Tabel 3.5, 3.6), serta menetapkan specifier `[H]`.
   - Memperbaiki path relatif gambar lampiran di `a8-lampiran.tex`.
3. **Desain Pengolahan Data Dua Cabang Output:** Mengunci pendekatan *In-Memory Cartesian Grid & Zero-Filling* tanpa menyimpan data dummy ke MySQL.
4. **Verifikasi Build:** Memastikan `build_docs.py` menghasilkan `laporan.pdf` (XeLaTeX) dan `[1] Revisi Aktif.docx` (Pandoc) secara sukses 100%.

---

### [2026-11-19] (Sesi 4) - Penguncian Fokus ke Modul Machine Learning (apps/ml) & Penyusunan Implementation Plan Pipeline Prediksi
**Konteks Pekerjaan:**
Mengarahkan dan mengunci fokus pengembangan sepenuhnya ke direktori `apps/ml` (Python/FastAPI) untuk membangun pipeline *machine learning* peramalan luas serangan OPT sesuai spesifikasi Bab 3 naskah skripsi (`laporan.tex`).

**Pekerjaan yang Telah Diselesaikan:**
1. **Penguncian Fokus Aktif:** Memperbarui aturan `CONTEXT.md` agar seluruh aktivitas, analisis, dan eksekusi kode terisolasi secara eksklusif di dalam `apps/ml`.
2. **Penyusunan Implementation Plan End-to-End:**
   - Menyusun dokumen rencana implementasi terperinci di [`docs/superpowers/plans/2026-11-19-ml-forecasting-pipeline.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/superpowers/plans/2026-11-19-ml-forecasting-pipeline.md).
   - Rencana mencakup 6 tugas modular:
     - Task 1: Setup testing (Pytest) & model ORM SQLAlchemy `CurahHujan` + query service.
     - Task 2: Modul preprocessing gabungan OPT + Cuaca dengan 7 prediktor input: `[tahun, bulan, kecamatan_id, opt_id, lag_serangan, lag_curah_hujan, lag_hari_hujan]`.
     - Task 3: Modul baseline cuaca klimatologis bulanan per kecamatan (WMO standard).
     - Task 4: Modul pelatihan model Random Forest Regressor, TimeSeriesSplit (80:20), evaluasi MAE/RMSE/$R^2$, dan serialisasi Joblib.
     - Task 5: Modul *Recursive Multi-step Forecasting* (1–6 bulan) + *Equal Interval Classification* (Aman, Ringan, Sedang, Berat).
     - Task 6: Implementasi endpoint REST API FastAPI (`POST /api/ml/train`, `POST /api/ml/forecast`, `GET /api/ml/evaluation`, `GET /api/ml/climatology`).

---

### [2026-11-19] (Sesi 3) - Audit Kesesuaian Modul apps/web dengan Naskah Skripsi (laporan.tex) & Penguncian Fokus
**Konteks Pekerjaan:**
Melakukan komparasi fungsional menyeluruh antara aplikasi web (`apps/web`) dengan spesifikasi kebutuhan pada naskah skripsi Bab 3 (`apps/Skripsi/naskah_latex/laporan.tex` & `b3-bab3.tex`), serta mengunci direktori fokus pengembangan ke `apps/web`.

**Hasil Audit & Kesenjangan:**
1. **Target OPT & LPHP:** Sesuai 100%. 6 target OPT (Blas, HDB, PBP, Tungro, Tikus Sawah, WBC) dan formula status endemis KtpRpF (0–12) dengan 4 zonasi risiko sudah aktif.
2. **Kesenjangan Modul Prediksi (`/model-prediksi`):**
   - Halaman `ModelPrediksi.jsx` masih mock-up placeholder statis.
   - UI masih menggunakan label "Desa" padahal skripsi Bab 3 telah mengeliminasi variabel desa dan berfokus murni pada tingkat **Kecamatan**.
   - Belum terhubung dengan service API ML (FastAPI) untuk *recursive forecasting* 6 bulan.
3. **Kesenjangan Metrik Evaluasi:** Skripsi mewajibkan penampilan metrik MAE, RMSE, dan $R^2$ dari model, yang saat ini belum ditarik ke antarmuka web.
4. **Kesenjangan Master Wilayah:** Skripsi menetapkan 23 kecamatan di Bondowoso, sedangkan database saat ini berisi 22 kecamatan (Kecamatan Ijen/Sempol belum masuk seeder).
5. **Ketetapan:** Fokus pengembangan dikunci ke `apps/web` untuk menyelesaikan integrasi prediksi kecamatan, metrik evaluasi, dan penyelarasan layer GIS.

---

### [2026-11-19] (Sesi 2) - Setup Sistem Konteks Khusus Naskah Skripsi (apps/skripsi)
**Konteks Pekerjaan:**
Melakukan setup sistem pencatatan konteks proyek *Single Source of Truth* untuk modul naskah skripsi Polije (`apps/skripsi`) dan menghubungkannya dengan konteks monorepo utama.

**Pekerjaan yang Telah Diselesaikan:**
1. **Pembuatan Konteks Submodul Skripsi:**
   - Membuat file rule permanen [`apps/skripsi/.agents/rules/CONTEXT.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/.agents/rules/CONTEXT.md) yang mengunci identitas penelitian (Bondowoso, 23 kecamatan, Random Forest, GIS), toolchain (XeLaTeX, Pandoc, Python build scripts), aturan penomoran KTI Polije (tanpa bullet/dash), serta direktori rujukan rencana revisi dan matriks sitasi 27 jurnal.
2. **Sinkronisasi Konteks Monorepo:**
   - Memperbarui inventarisasi codebase pada `CONTEXT.md` root workspace untuk mencakup modul `apps/skripsi` secara terintegrasi.
   - Merujuk langsung ke dokumen operasional yang sudah ada ([WALKTHROUGH.md](file:///d:/Projek/2026-07/SIGAP-TANI/apps/skripsi/WALKTHROUGH.md) dan rencana di `apps/skripsi/docs/superpowers/plans/`).
3. **Pemberlakuan Aturan Wajib:**
   - Menetapkan aturan wajib bagi setiap agen AI untuk selalu memperbarui log aktivitas di `CONTEXT.md` setiap kali menyelesaikan penulisan bab, refaktor naskah, atau build dokumen skripsi.

---

### [2026-11-19] - Inventarisasi Modul Machine Learning (apps/ml) & Setup Konteks Single Source of Truth
**Konteks Pekerjaan:**
Melakukan eksplorasi mendalam terhadap modul `apps/ml` untuk memahami arsitektur forecasting Random Forest, pipeline preprocessing, serta meresmikan sistem pencatatan konteks proyek sebagai pedoman permanen setiap sesi.

**Pekerjaan yang Telah Diselesaikan:**
1. **Analisis Modul `apps/ml`:**
   - Memeriksa `PRD.md` (metode Random Forest Regressor, horizon 1–6 bulan recursive, evaluasi MAE/RMSE/R²).
   - Meninjau implementasi `preprocessing.py` (data cleaning, lag 1/2/3/6, rolling mean 3/6, cyclical sin/cos month, time series split).
   - Meninjau ORM SQLAlchemy di `opt_models.py` dan layer query `opt_service.py`.
   - Mengidentifikasi status kesiapan: pipeline preprocessing & query DB siap, endpoint training & forecast siap untuk dihubungkan.
2. **Standardisasi Sistem Konteks (`CONTEXT.md`):**
   - Menjadikan `.agents/rules/CONTEXT.md` sebagai *Single Source of Truth* yang selalu aktif di setiap sesi.
   - Memformalkan aturan wajib pembaruan log aktivitas dan rujukan implement plan/walkthrough pada setiap akhir sesi.

---

### [2026-10-22] (Sesi 5) - Pengujian Browser Interaktif (Playwright MCP)
**Konteks Pekerjaan:**
Melakukan pengujian langsung melalui automasi peramban web (browser testing via Playwright MCP) untuk memverifikasi fungsionalitas seluruh modul aplikasi, otentikasi, rendering peta Leaflet GIS, data visualisasi chart, serta interaksi CRUD & filter pada modul Data Curah Hujan.

**Pekerjaan & Skenario Pengujian yang Telah Dilakukan:**
1. **Verifikasi Server & Lingkungan:** Server Laravel (port 8000), Vite dev server (port 5173), dan database MySQL (`sigap_opt`, 2.640 data curah hujan & 22 kecamatan).
2. **Pengujian Alur Autentikasi (`/login`):** Validasi form login dan redirect ke `/dashboard`.
3. **Pengujian Halaman Dashboard (`/dashboard`):** KPI cards, grafik tren, donut chart, dan GIS Leaflet ter-render sempurna.
4. **Pengujian Halaman Data Curah Hujan (`/curah-hujan`):** Kartu statistik metrik, filter musim Kemarau (MK), modal tambah/edit/hapus data, dan modal import Excel tervalidasi berfungsi.
5. **Perbaikan Kecil:** Menghilangkan warning React controlled input pada select kecamatan di `StatusEndemisMap.jsx`.

---

### [2026-10-22] (Sesi 4) - Perbaikan Import Excel Curah Hujan (Multi-Sheet & Auto-Clamp Hari Hujan)
**Konteks Pekerjaan:**
Mengatasi kegagalan import pada file Excel `curah hujan.xlsx` yang memiliki multi-sheet (`Kecamatan` dan `Curah Hujan`) serta anomali nilai `hari_hujan` di atas 31 pada beberapa baris data mentah dinas.

**Pekerjaan yang Telah Diselesaikan:**
1. **Penanganan Multi-Sheet (`CurahHujanImport.php` & `CurahHujanSheetImport.php`):**
   - Memecah importir menjadi `CurahHujanImport` (WithMultipleSheets) dan `CurahHujanSheetImport` (pemroses baris data).
2. **Deteksi Sheet Otomatis (`CurahHujanService.php`):**
   - Membaca daftar sheet secara cepat dan mengarahkan target ke sheet `Curah Hujan` atau sheet index `0`.
3. **Auto-Clamp Hari Hujan (`CurahHujanSheetImport.php`):**
   - Menghitung batas hari kalender per bulan (`date('t', ...)`). Nilai yang melebihi hari kalender di-clamp ke batas maksimum hari bulan tersebut, dan nilai `< 0` di-clamp ke `0`.
4. **Verifikasi:** Berhasil mengimpor 2.640 baris data dari `curah hujan.xlsx` dengan 0 error.

---

### [2026-10-22] (Sesi 3) - Standarisasi Aksi, Reset Data & Metrik Musim/Tahunan Curah Hujan
**Pekerjaan yang Telah Diselesaikan:**
1. Standarisasi tombol aksi tabel `CurahHujanTable.jsx` (Edit tombol primary, Hapus tombol rose).
2. Pembersihan data lama `CurahHujan::truncate()` siap re-import bersih.
3. Penambahan kalkulasi metrik musiman (Kemarau/MK: bln 4-9, Penghujan/MP: bln 1-3 & 10-12) pada `CurahHujanService.php`, `SummaryCard.jsx`, dan filter musim `CurahHujanFilter.jsx`.

---

### [2026-10-22] (Sesi 2) - Modul CRUD Data Curah Hujan (Import & Export Excel)
**Pekerjaan yang Telah Diselesaikan:**
1. Database migration `curah_hujan` dengan foreign key kecamatan dan compound unique index `[tahun, bulan, kecamatan_id]`.
2. Model Eloquent `CurahHujan` dan relasi ke `Kecamatan`.
3. Form Requests `StoreCurahHujanRequest`, `UpdateCurahHujanRequest`, dan `ImportCurahHujanRequest`.
4. Fitur import dan export Excel (`CurahHujanImport`, `CurahHujanExport`, `CurahHujanTemplateExport`).
5. Service Layer `CurahHujanService`, Controller `CurahHujanController`, dan antarmuka React di `resources/js/Pages/curah-hujan/`.

---

### [2026-10-22] - Konsistensi Warna Status Endemis & Perapian Filter Dashboard
**Pekerjaan yang Telah Diselesaikan:**
1. Standarisasi konstanta warna risiko `STATUS_COLORS` (Endemis: Merah `#EF4444`, Sporadis: Oranye `#F97316`, Potensial: Amber `#F59E0B`, Aman: Hijau `#10B981`) di badge, donut chart, legenda, dan layer poligon peta.
2. Perapian filter terpusat di `DashboardFilter.jsx` dan penyederhanaan kontrol overlay peta.

---

### [2026-10-13] (Sesi 1 s.d. 4) - Redesign Adminator, Standarisasi Radius, & Resolusi Status Endemis
**Pekerjaan yang Telah Diselesaikan:**
1. Desain Sidebar & Navbar ala Adminator Dashboard (flush full-height sidebar, flat navbar, user card di footer).
2. Standarisasi border radius tegas (`rounded-md` untuk tombol/form, `rounded-lg` untuk card/tabel/modal) menggantikan style terlalu bulat (`rounded-2xl`/`3xl`).
3. Perbaikan pembacaan status endemis peta & tabel dengan resolusi musim 3D (`resolveMusimKey`).

---

### [2026-09-27] - Refaktor Arsitektur Dashboard & Sinkronisasi Peta
**Pekerjaan yang Telah Diselesaikan:**
1. Pemecahan komponen monolithic dashboard ke folder `partials/`.
2. Penerapan Service Layer di backend Laravel.
3. Sinkronisasi format musim antara data prediksi endemis dan data historis serangan pada peta.

---

### [2026-08-28] - Inisiasi Auth & Standarisasi UI Dasar
**Pekerjaan yang Telah Diselesaikan:**
1. Penerapan Auth Middleware pada seluruh rute dashboard dan master data.
2. Refaktor form login Breeze, layout profil, dan inisiasi dokumen desain `DESIGN.md`.
3. Setup awal automasi pengujian Playwright di `apps/auto-testing`.
