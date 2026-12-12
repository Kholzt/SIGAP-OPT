# Standardisasi Tabel Full Width, Caption Rata Kiri, Eliminasi Caption Ganda, dan Penataan Bebas Ruang Kosong Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menstandarkan seluruh tabel pada naskah skripsi agar berukuran penuh (*full width* $\text{\textbackslash textwidth}$), memformat seluruh *caption* tabel menjadi rata kiri di atas tabel dengan *caption* gambar tetap di tengah di bawah gambar (standar KTI Polije), menghilangkan kalimat pengantar yang berulang/redundant (*caption double*) sebelum setiap tabel di Bab 2 dan Bab 3, menjaga keterbacaan gambar ($\ge 0.70\text{\textbackslash linewidth}$) dengan penguatan narasi akademis (Opsi 1), serta mengunci perilaku alur gambar seperti Microsoft Word (*Strict Sequential In-Line Flow*) sehingga gambar yang turun ke halaman berikutnya mutlak menggeser teks di bawahnya dan tidak membiarkan teks subbab berikutnya menyelinap naik ke atas gambar.

**Architecture:** 
1. **Sentralisasi Perilaku Float & Caption (`untouch/xx-preambles.tex`):**
   * Mengonfigurasi `\captionsetup[table]` dengan opsi `singlelinecheck=false, justification=raggedright, labelsep=space, position=above, skip=6pt` agar seluruh judul tabel rata kiri di atas tabel.
   * Mempertahankan `\captionsetup[figure]` tetap rata tengah (*centered*) di bawah gambar (`labelsep=space, skip=8pt`) sesuai standar Buku Pedoman KTI Polije.
   * Memasang paket `placeins` dengan opsi `[section]` (`\usepackage[section]{placeins}`) sebagai dinding pembatas mutlak (*float barrier*) sehingga elemen float (tabel/gambar) dari suatu subbab tidak akan pernah bisa melompat menyeberang ke subbab berikutnya.
2. **Perilaku Gambar Menggeser Teks (*Word-Style Strict In-Line Flow*):**
   * Mengganti seluruh penentu posisi gambar `[htbp]` di Bab 2 dan Bab 3 menjadi `[H]` (dari paket `float`). Dengan `[H]`, gambar bertindak sebagai blok padat yang menggeser seluruh teks setelahnya ke bawah (persis seperti *In Line with Text* pada Word), mencegah teks di bawahnya berganti naik ke atas.
   * Menstandarkan skala seluruh gambar di Bab 2 dan Bab 3 pada kisaran proporsional (`0.70\linewidth` s.d. `0.85\linewidth`) agar teks diagram, mockup UI, dan simbol bagan alir tetap terbaca tajam dan nyaman bagi penguji.
3. **Standardisasi Tabel Full Width (`tabularx`):**
   * Memodifikasi Tabel 2.1 s.d. 2.5 di `b2-bab2.tex` dan Tabel 3.2 di `b3-bab3.tex` dari `tabular` konvensional menjadi `tabularx` selebar `\textwidth`.
   * Pada Tabel 2.1 s.d. 2.5, kolom 'Kelas' dan 'Kisaran Nilai' disetel rata tengah (`c`), sedangkan kolom 'Kriteria' disetel rata kiri dinamis (`>{\RaggedRight\arraybackslash}X`) yang membentang mengisi sisa lebar halaman secara proporsional.
4. **Eliminasi Efek Double Caption:**
   * Menyatukan rujukan tabel ke dalam kalimat penjelasan rumus/interval (misalnya: *"...dikelompokkan ke dalam empat tingkatan kelas sebagaimana diuraikan pada Tabel 2.2."*) secara luwes sehingga tidak terjadi pengulangan kalimat kaku tepat di atas caption.
5. **Penguatan Narasi Akademis Subbab 2.10 & 2.11 (Opsi 1 Brainstorming):**
   * Memperkuat narasi penjelas di Subbab 2.10 ($R^2$) dan Subbab 2.11 (*Flowchart*) pada `b2-bab2.tex`, sehingga Halaman 15 terisi padat teks berbobot tanpa sisa ruang kosong (*zero blank space*), dan Gambar 2.1 (*Simbol Flowchart*) dapat ditampilkan dalam ukuran besar dan sangat jelas dibaca (`width=0.70\linewidth`) di Halaman 16 tanpa terdesak atau menyisakan ruang kosong.

**Tech Stack:** XeLaTeX, LaTeX tabularx, float [H], placeins, caption package, setspace, Pandoc, Python build runner (`scripts/build_docs.py`).

**Spec & Konsensus Grill-Me:**
1. Aturan tabel *full width* (`tabularx` `\textwidth`) dengan perataan kolom: 'Kelas' & 'Kisaran Nilai' rata tengah (`c`), 'Kriteria' rata kiri dinamis (`X`).
2. *Caption* tabel rata kiri (*raggedright*) di atas tabel; *Caption* gambar tetap rata tengah (*centered*) di bawah gambar (standar KTI Polije).
3. Eliminasi kalimat pengantar duplikatif/mirip judul tabel (*double caption effect*) dengan menyatukan rujukan ke kalimat rumus/interval.
4. Jangan biarkan ada ruang kosong pada halaman yang masih dalam satu bab (*zero blank space rule*).
5. Ukuran gambar tidak boleh terlalu kecil (kisaran aman `0.70\linewidth` s.d. `0.85\linewidth`).
6. Perilaku gambar menggeser teks ke bawah seperti Microsoft Word menggunakan `[H]` dan `\usepackage[section]{placeins}`.

## Global Constraints

- Standar Pedoman KTI Politeknik Negeri Jember (Polije): Times New Roman 12pt, margin 4-4-3-3 cm, spasi naskah 1.5, tabel spasi tunggal (`\setstretch{1.0}`), penomoran hierarkis tanpa bullet/dash.
- Aturan *Word-Style In-Line Flow*: Elemen gambar dan tabel wajib menggunakan `[H]` dan dipagari `\usepackage[section]{placeins}` agar tidak dapat disalip oleh teks di bawahnya.
- Aturan *Zero Blank Space* Antarhalaman: Dilarang membiarkan ruang kosong menganga di tengah-tengah bab. Halaman baru hanya berlaku pada pergantian bab.
- Aturan Batas Keterbacaan Gambar (*Readability Threshold*): Gambar bagan alir dan diagram arsitektur tidak boleh diperkecil di bawah `0.68\linewidth` (standar: `0.70\linewidth` s.d. `0.85\linewidth`) agar teks di dalam simbol tetap terbaca tajam dan nyaman bagi penguji.
- Bebas *Infinite glue shrinkage* dan bebas *overfull/underfull hbox* ekstrem.
- Kompilasi ganda wajib 100% sukses: `python apps/skripsi/scripts/build_docs.py` menghasilkan PDF dan Word DOCX tanpa error.
- Mandat Walkthrough: Setelah implementasi selesai, wajib membuat dokumen walkthrough di `apps/skripsi/docs/superpowers/walkthroughs/` dan mencatat log di `CONTEXT.md`.

---

### Task 1: Konfigurasi Sentral Caption dan Pembatas Float Barrier pada `xx-preambles.tex`

**Files:**
- Modify: `apps/skripsi/naskah_latex/untouch/xx-preambles.tex:19-70`

**Interfaces:**
- Consumes: Paket `caption`, `float`, dan `placeins`.
- Produces: 
  1. Seluruh caption tabel rata kiri (`justification=raggedright, singlelinecheck=false`).
  2. Caption gambar tetap di tengah (`caption[figure]` default).
  3. Pembatas `\usepackage[section]{placeins}` yang mengunci float agar tidak pernah menyeberang ke subbab berikutnya.

- [ ] **Step 1: Periksa baris pemanggilan paket float dan caption di `xx-preambles.tex`**

Buka baris 19-21:
```latex
\usepackage{float}       % Mengatur posisi gambar dalam teks
```
Dan baris 68-70:
```latex
\captionsetup[figure]{labelsep=space, skip=8pt}
\captionsetup[table]{labelsep=space, position=above, skip=6pt}
```

- [ ] **Step 2: Pasang paket `placeins` dan perbarui `captionsetup[table]`**

Di bawah `\usepackage{float}`, tambahkan:
```latex
\usepackage[section]{placeins} % Mencegah float melompati batas section (Word-style flow)
```
Dan perbarui baris konfigurasi caption tabel agar rata kiri, sementara caption gambar tetap rata tengah:
```latex
\captionsetup[figure]{labelsep=space, skip=8pt}
\captionsetup[table]{singlelinecheck=false, justification=raggedright, labelsep=space, position=above, skip=6pt}
```

- [ ] **Step 3: Uji kompilasi untuk memastikan konfigurasi diterima mesin TeX**

Jalankan perintah:
```powershell
python apps/skripsi/scripts/build_docs.py
```
Ekspektasi: Kompilasi sukses tanpa error sintaksis.

---

### Task 2: Standardisasi Gambar Menggeser Teks (Strict `[H]` Placement & Skala Proporsional) di Bab 2 dan Bab 3

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex` (Gambar 2.1: skala `0.70\linewidth`, float `[H]`)
- Modify: `apps/skripsi/naskah_latex/b3-bab3.tex` (Gambar 3.1 s.d. 3.9: ganti `[htbp]` menjadi `[H]`, verifikasi skala `0.70\linewidth` s.d. `0.85\linewidth`)

**Interfaces:**
- Consumes: Paket `float` specifier `[H]`.
- Produces: Seluruh gambar bertindak sebagai *In Line with Text*, menggeser teks di bawahnya ke bawah, dan tidak membiarkan teks subbab berikutnya naik.

- [ ] **Step 1: Ubah semua `\begin{figure}[htbp]` menjadi `\begin{figure}[H]` di `b3-bab3.tex`**
Pada baris 72, 254, 265, 272, 279, 286, 293, 348, dan 382 di `b3-bab3.tex`, ganti `\begin{figure}[htbp]` menjadi `\begin{figure}[H]`.

- [ ] **Step 2: Pastikan skala gambar di Bab 3 berada di rentang proporsional**
Verifikasi bahwa seluruh gambar Bab 3 berada pada rentang `0.70\linewidth` hingga `0.85\linewidth` agar teks diagram terbaca tajam dan tidak kekecilan.

- [ ] **Step 3: Pastikan Gambar 2.1 di `b2-bab2.tex` menggunakan `[H]` dan skala `0.70\linewidth`**
Menyesuaikan skala Gambar 2.1 menjadi `width=0.70\linewidth` dengan float `[H]`.

---

### Task 3: Standardisasi Tabel 2.1 s.d. 2.5 Bab 2 Menjadi Full Width dan Eliminasi Narasi Redundan

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex:90-250`

**Interfaces:**
- Consumes: Paket `tabularx`, `booktabs`, dan `ragged2e`.
- Produces: Tabel 2.1 s.d. 2.5 full width `\textwidth` dengan kolom 'Kelas' & 'Kisaran Nilai' rata tengah (`c`), 'Kriteria' rata kiri dinamis (`X`), dan integrasi kalimat pengantar ke narasi rumus.

- [ ] **Step 1: Refaktor Tabel 2.1 dan integrasi narasinya**

```latex
Lebar selang kelas rata-rata luas serangan terkena ($S_t$) ditentukan dengan membagi nilai tertinggi antarwilayah dengan 3 (tiga kelas aktif):
\begin{equation}
S_t = \frac{1}{3} \max_{j}(t_j)
\label{eq:s_t}
\end{equation}
Nilai interval $S_t$ tersebut membagi tingkat keparahan serangan menjadi empat tingkatan kelas ($Kt_j$) mulai dari tidak ada serangan hingga kategori tinggi, sebagaimana diuraikan pada Tabel 2.1.

\begin{table}[H]
\setstretch{1.0}
\centering
\caption{Klasifikasi Rata-rata Luas Serangan Terkena ($Kt$)}
\label{tab:klasifikasi_kt}
\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
\toprule
\textbf{Kelas $Kt_j$} & \textbf{Kisaran Nilai $t_j$} & \textbf{Kriteria} \\
\midrule
0 & $t_j = 0$ & Tidak pernah mengalami serangan \\
1 & $0 < t_j \le S_t$ & Luas serangan rendah \\
2 & $S_t < t_j \le 2S_t$ & Luas serangan menengah \\
3 & $2S_t < t_j \le 3S_t$ & Luas serangan tinggi \\
\bottomrule
\end{tabularx}
\end{table}
```

- [ ] **Step 2: Refaktor Tabel 2.2 dan integrasi narasinya**

```latex
Lebar selang kelas rata-rata puso ($S_p$) dihitung menggunakan persamaan:
\begin{equation}
S_p = \frac{1}{3} \max_{j}(p_j)
\label{eq:s_p}
\end{equation}
Berdasarkan nilai $S_p$, tingkat keparahan puso dikelompokkan ke dalam empat kelas ($Kp_j$) sebagaimana disajikan pada Tabel 2.2.

\begin{table}[H]
\setstretch{1.0}
\centering
\caption{Klasifikasi Rata-rata Luas Serangan Puso ($Kp$)}
\label{tab:klasifikasi_kp}
\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
\toprule
\textbf{Kelas $Kp_j$} & \textbf{Kisaran Nilai $p_j$} & \textbf{Kriteria} \\
\midrule
0 & $p_j = 0$ & Tidak pernah mengalami puso \\
1 & $0 < p_j \le S_p$ & Luas puso rendah \\
2 & $S_p < p_j \le 2S_p$ & Luas puso menengah \\
3 & $2S_p < p_j \le 3S_p$ & Luas puso tinggi \\
\bottomrule
\end{tabularx}
\end{table}
```

- [ ] **Step 3: Refaktor Tabel 2.3 dan integrasi narasinya**

```latex
Lebar selang kelas rasio puso ($SRp$) ditentukan dengan:
\begin{equation}
SRp = \frac{1}{3} \max_{j}(Rp_j)
\label{eq:s_rp}
\end{equation}
Besaran rasio ini membagi tingkat letalitas serangan ke dalam empat tingkatan kelas ($KRp_j$) sebagaimana dirangkum pada Tabel 2.3.

\begin{table}[H]
\setstretch{1.0}
\centering
\caption{Klasifikasi Rasio Puso ($KRp$)}
\label{tab:klasifikasi_krp}
\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
\toprule
\textbf{Kelas $KRp_j$} & \textbf{Kisaran Nilai $Rp_j$} & \textbf{Kriteria} \\
\midrule
0 & $Rp_j = 0$ & Tidak terdapat kejadian puso \\
1 & $0 < Rp_j \le SRp$ & Rasio puso rendah \\
2 & $SRp < Rp_j \le 2SRp$ & Rasio puso menengah \\
3 & $2SRp < Rp_j \le 3SRp$ & Rasio puso tinggi \\
\bottomrule
\end{tabularx}
\end{table}
```

- [ ] **Step 4: Refaktor Tabel 2.4 dan integrasi narasinya**

```latex
Interval kelas frekuensi serangan ($SF$) dirumuskan:
\begin{equation}
SF = \frac{1}{3} \max_{j}(F_j)
\label{eq:s_f}
\end{equation}
Nilai selang ini menjadi acuan dalam membagi persistensi serangan antarmusim ke dalam empat tingkatan ($KF_j$) sebagaimana tercantum pada Tabel 2.4.

\begin{table}[H]
\setstretch{1.0}
\centering
\caption{Klasifikasi Frekuensi Serangan ($KF$)}
\label{tab:klasifikasi_kf}
\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
\toprule
\textbf{Kelas $KF_j$} & \textbf{Kisaran Nilai $F_j$} & \textbf{Kriteria} \\
\midrule
0 & $F_j = 0$ & Tidak pernah mengalami serangan \\
1 & $0 < F_j \le SF$ & Frekuensi serangan rendah \\
2 & $SF < F_j \le 2SF$ & Frekuensi serangan menengah \\
3 & $2SF < F_j \le 3SF$ & Frekuensi serangan tinggi \\
\bottomrule
\end{tabularx}
\end{table}
```

- [ ] **Step 5: Refaktor Tabel 2.5 dan integrasi narasinya**

```latex
Interval pengelompokan kategori daerah serangan ($SKtpRpF$) dihitung dengan membagi nilai skor maksimum teoretis (12) dengan 3 kategori aktif:
\begin{equation}
SKtpRpF = \frac{12}{3} = 4
\label{eq:s_ktprpf}
\end{equation}
Berdasarkan akumulasi skor tersebut, kategori daerah serangan dikelompokkan ke dalam empat status endemis wilayah sebagaimana dipetakan pada Tabel 2.5.

\begin{table}[H]
\setstretch{1.0}
\centering
\caption{Klasifikasi Kategori Daerah Serangan (Status Endemis)}
\label{tab:klasifikasi_endemis}
\begin{tabularx}{\textwidth}{@{} c c >{\RaggedRight\arraybackslash}X @{}}
\toprule
\textbf{Kelas $KKtpRpF_j$} & \textbf{Skor $KtpRpF_j$} & \textbf{Kategori Wilayah} \\
\midrule
0 & $0$ & Aman \\
1 & $1 \le KtpRpF_j \le 4$ & Potensial \\
2 & $5 \le KtpRpF_j \le 8$ & Sporadis \\
3 & $9 \le KtpRpF_j \le 12$ & Endemis \\
\bottomrule
\end{tabularx}
\end{table}
```

---

### Task 4: Penguatan Narasi Akademis Subbab 2.10 & 2.11 (Opsi 1) untuk Gambar Besar & Zero Blank Space

**Files:**
- Modify: `apps/skripsi/naskah_latex/b2-bab2.tex:320-335`

**Interfaces:**
- Consumes: Teori evaluasi model dan representasi diagram alir.
- Produces: Halaman 15 terisi padat oleh Subbab 2.10 dan pengantar Subbab 2.11; Gambar 2.1 berukuran leluasa (`width=0.70\linewidth`) di Halaman 16 tanpa menyisakan ruang kosong.

- [ ] **Step 1: Pengayaan narasi penjelas pada Subbab 2.10 (Koefisien Determinasi $R^2$)**

```latex
Nilai $R^2$ memiliki batas maksimal 1. Semakin nilai $R^2$ mendekati 1, berarti model semakin baik dalam mempelajari pola dan memprediksi fluktuasi serangan OPT. Dalam konteks pemodelan agrikultur spasial, metrik $R^2$ digunakan secara beriringan dengan MAE dan RMSE untuk memastikan bahwa ketepatan tren selaras dengan rendahnya deviasi nominal kesalahan hektare di lapangan.
```

- [ ] **Step 2: Pengayaan narasi penjelas pada Subbab 2.11 (Flowchart)**

```latex
\section{Flowchart}\label{flowchart}

\emph{Flowchart} atau bagan alir merupakan representasi grafis diagramatik yang memvisualisasikan tahapan alur proses logika komputasi dan interaksi data sistem secara berurutan menggunakan simbol standar ANSI/ISO. Penggunaan bagan alir memudahkan pemahaman alur kerja perangkat lunak mulai dari pembersihan data mentah, pelatihan algoritma \metode, inferensi rekursif bulanan, hingga zonasi spasial GIS.

Setiap bentuk simbol memiliki fungsi spesifik, seperti simbol terminator untuk menandai awal dan akhir proses, kotak persegi panjang untuk tahap komputasi dan pemrosesan data, belah ketupat untuk pencabangan keputusan logika, jajar genjang untuk operasi masukan dan keluaran data, serta garis panah sebagai penunjuk arah alur kerja sistem. Standar simbol yang digunakan disajikan pada Gambar \ref{fig:flowchart_symbols}.

\begin{figure}[H]
\centering
\includegraphics[width=0.70\linewidth]{gambar/image3.png}
\caption{Simbol Bagan Alir (\emph{Flowchart})}
\label{fig:flowchart_symbols}
\end{figure}
```

- [ ] **Step 3: Verifikasi skala gambar dan posisi halaman**
Pastikan Gambar 2.1 berukuran `0.70\linewidth` (teks label simbol terbaca tajam dan jelas) serta tertata rapi tanpa menyisakan ruang kosong di halaman sebelumnya.

---

### Task 5: Audit dan Standardisasi Tabel Bab 3 (`b3-bab3.tex`)

**Files:**
- Modify: `apps/skripsi/naskah_latex/b3-bab3.tex:95-115` (Tabel 3.2)
- Review: `apps/skripsi/naskah_latex/b3-bab3.tex` (Tabel 3.1, 3.3, 3.4, 3.5, 3.6, 3.7)

**Interfaces:**
- Consumes: Kolom ekspansif `X` dari `tabularx`.
- Produces: Seluruh tabel Bab 3 memenuhi 100% `\textwidth` secara presisi.

- [ ] **Step 1: Refaktor spesifikasi kolom Tabel 3.2**

Pada Tabel 3.2 saat ini:
```latex
\begin{tabularx}{\textwidth}{lcccc}
```
Ubah spesifikasi kolom menjadi:
```latex
\begin{tabularx}{\textwidth}{@{} >{\RaggedRight\arraybackslash}p{4cm} *{4}{>{\centering\arraybackslash}X} @{}}
```
sehingga tabel membentang tepat 100% `\textwidth`.

- [ ] **Step 2: Tinjau kalimat pengantar Tabel 3.2 s.d. 3.7**

Pastikan kalimat sebelum Tabel 3.2 s.d. 3.7 tidak berbunyi kaku seperti *"Tabel X.X merangkum pembagian..."* yang berdiri sendiri, melainkan menyatu secara gramatikal dengan paragraf analisis.

---

### Task 6: Verifikasi Kompilasi Penuh dan Audit Visual Tata Letak

**Files:**
- Verification: `naskah_latex/laporan.pdf` & `arsip_word/[1] Revisi Aktif.docx`

- [ ] **Step 1: Jalankan kompilasi penuh melalui `build_docs.py`**

Eksekusi:
```powershell
python apps/skripsi/scripts/build_docs.py
```
Ekspektasi:
- `Status PDF : SUKSES`
- `Status Word: SUKSES`
- 0 file auxiliary tersisa di direktori.

- [ ] **Step 2: Verifikasi perataan teks dan caption dengan skrip ekstraksi PDF**

Jalankan skrip inspeksi teks PDF untuk memverifikasi bahwa:
1. Seluruh caption tabel tercetak rata kiri di atas tabel.
2. Seluruh caption gambar tercetak rata tengah di bawah gambar.
3. Tidak ada kalimat pengantar yang berulang kaku di atas caption.
4. Tabel 2.1 s.d. 2.6 dan Tabel 3.1 s.d. 3.7 membentang selebar `\textwidth`.
5. Gambar 2.1 berukuran leluasa (`0.70\linewidth`) dengan teks simbol yang tajam dan terbaca jelas.
6. Aliran halaman padat dan tidak ada sisa ruang kosong menganga di tengah bab.
7. Perilaku float seperti Word terbukti: tidak ada teks subbab berikutnya yang menyalip naik ke atas gambar/tabel.

---

### Task 7: Dokumentasi Walkthrough dan Pembaruan Log Sesi CONTEXT.md

**Files:**
- Create: `apps/skripsi/docs/superpowers/walkthroughs/2026-11-19-standardisasi-tabel-dan-caption-walkthrough.md`
- Modify: `apps/skripsi/.agents/rules/CONTEXT.md`
- Modify: `.agents/rules/CONTEXT.md`

- [ ] **Step 1: Buat dokumen walkthrough**
Dokumentasikan perubahan teknis, file yang disentuh, dan hasil verifikasi.

- [ ] **Step 2: Perbarui log sesi CONTEXT.md di kedua level (root dan submodul)**
Catat hasil pengerjaan pada log aktivitas.
