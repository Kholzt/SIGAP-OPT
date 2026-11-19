---
trigger: always_on
---

# Project Context & Session Log — Web Application (`apps/web`)

> [!IMPORTANT]
> **FOKUS PENGEMBANGAN AKTIF (LOCKED FOCUS):**
> Dokumen ini adalah **Single Source of Truth (SSOT)** eksklusif untuk modul **`apps/web`** (Aplikasi Web SIGAP-TANI).
> Seluruh pengembangan fitur, controller, service layer, komponen React/Inertia, styling Adminator, integrasi Leaflet GIS, serta impor/ekspor Excel wajib mematuhi aturan di dokumen ini.
>
> **ATURAN WAJIB SETIAP SESI:**
> 1. Setiap kali menyelesaikan fitur, refaktor, atau bugfix di `apps/web`, agen **WAJIB** memperbarui bagian **"Log Aktivitas & Keputusan Teknis"** di file ini sebelum mengakhiri sesi.
> 2. Jangan mencampuradukkan konteks naskah skripsi (`apps/skripsi`) atau backend ML (`apps/ml`) ke dalam file ini kecuali sebatas antarmuka integrasi (API contract/schema).

---

## 🛠 1. Tech Stack & Environment

- **Backend Framework:** Laravel 11 (PHP 8.2+)
- **Authentication & Starter:** Laravel Breeze (Inertia React stack)
- **Frontend Framework:** React 18 + Inertia.js (`@inertiajs/react`)
- **Build Tool:** Vite 5+
- **Styling:** Tailwind CSS v4 + Lucide React Icons
- **GIS Mapping:** Leaflet.js (`leaflet`, GeoJSON batas kecamatan Kabupaten Bondowoso)
- **Charts:** Chart.js (`react-chartjs-2`)
- **Excel Processing:** `maatwebsite/excel` (Import/Export .xlsx)
- **Database:** MySQL 8.x (DB: `sigap_opt` / `sigap_tani`, default port 3306)
- **Desain & UI Tokens:** Mengacu pada `docs/DESIGN.md` (Gaya Adminator Dashboard, Soft UI palet Slate/Emerald/Indigo, `rounded-md` untuk form/tombol, `rounded-lg` untuk card/container/modal).

---

## 🏗 2. Arsitektur & Aturan Kode (Code Conventions)

### A. Backend Architecture (Laravel)
1. **Service Pattern (Fat Service, Thin Controller):**
   - **DILARANG KERAS** meletakkan query database kompleks, manipulasi matriks, formula kalkulasi (seperti rumus LPHP), atau logic ekspor/impor langsung di Controller.
   - Controller murni hanya bertugas menerima HTTP Request, validasi via FormRequest, memanggil method di `app/Services/`, dan mengembalikan Response/Inertia render props.
   - Contoh Services yang aktif:
     - `App\Services\DataSeranganService` (agregasi serangan bulanan, matriks luasan 3D).
     - `App\Services\StatusEndemisService` (kalkulasi rumus LPHP $Kt, Kp, KRp, KF, KtpRpF$, matriks status 3D).
     - `App\Services\CurahHujanService` (agregasi agroklimat CH/HH, statistik musiman MK/MP, import multi-sheet).
     - `App\Services\OPTService` & `KecamatanService`.
2. **Form Request Validation:**
   - Seluruh endpoint `POST`, `PUT`, `DELETE` wajib divalidasi menggunakan class Form Request terpisah di `app/Http/Requests/`.

### B. Frontend Architecture (React + Inertia)
1. **Pemisahan Komponen Modular (`partials/`):**
   - Setiap halaman di `resources/js/Pages/<nama-halaman>/` dengan konten kompleks wajib dipecah menjadi sub-komponen kecil di dalam folder `partials/` (contoh: `resources/js/Pages/dashboard/partials/KpiCards.jsx`).
   - Komponen global yang digunakan lintas halaman wajib disimpan di `resources/js/Components/` (misal: `StatusEndemisMap.jsx`, `StatusBadge.jsx`).
2. **Standar Desain & Semantik Warna Risiko:**
   - Hindari radius berlebihan (`rounded-2xl`, `rounded-3xl`). Gunakan:
     - Form input, tombol, badge: `rounded-md`
     - Card container, tabel, modal dialog, canvas peta: `rounded-lg`
   - Warna Status Kerentanan OPT (Konsisten di Peta, Badge, Donut Chart):
     - **Endemis (Skor 9–12):** Merah (`#EF4444` / `bg-red-500`)
     - **Sporadis (Skor 5–8):** Oranye (`#F97316` / `bg-orange-500`)
     - **Potensial (Skor 1–4):** Kuning/Amber (`#F59E0B` / `bg-amber-500`)
     - **Aman (Skor 0):** Hijau/Emerald (`#10B981` / `bg-emerald-500`)

---

## 🗺 3. Modul & Fitur Terpasang di Web

| URL Rute | Halaman / Controller | Fungsi Utama | Status |
| :--- | :--- | :--- | :--- |
| `/` | `landing/Landing.jsx` (`PublicMapController`) | Peta publik sebaran status endemis & luasan serangan | Aktif |
| `/dashboard` | `dashboard/Dashboard.jsx` (`DashboardController`) | KPI cards, tren serangan tahunan, donut endemis, Leaflet GIS, grafik curah hujan | Aktif |
| `/data-serangan`| `data-serangan/DataSerangan.jsx` | CRUD data serangan OPT bulanan, import Excel, filter terintegrasi | Aktif |
| `/curah-hujan` | `curah-hujan/CurahHujan.jsx` | CRUD iklim bulanan (CH & HH), metrik musiman MK/MP, import multi-sheet auto-clamp hari kalender | Aktif |
| `/status-endemis` | `status-endemis/StatusEndemis.jsx` | Matriks status endemis 3D/2D, perhitungan formula baku LPHP Kementan, peta GIS tematik | Aktif |
| `/model-prediksi` | `model-prediksi/ModelPrediksi.jsx` | Antarmuka peramalan 6 bulan ke depan | **Dalam Pengerjaan (Perlu integrasi API ML & ganti Desa -> Kecamatan)** |
| `/kecamatan` | `kecamatan/Kecamatan.jsx` | Master data wilayah kecamatan | Aktif (22 kecamatan terdaftar) |
| `/opt` | `opt/Opt.jsx` | Master data 6 OPT prioritas (Blas, HDB, PBP, Tikus, Tungro, WBC) | Aktif |

---

## 🔌 4. Integrasi dengan Layanan Lain

1. **Layanan Machine Learning (`apps/ml`):**
   - Microservice FastAPI (`http://localhost:8001`) yang mengeksekusi *Random Forest Regressor* dan *Recursive Forecasting* 6 bulan.
   - Endpoint target: `POST /api/ml/forecast` dan `GET /api/ml/evaluation`.
   - Web memanggil endpoint ini melalui HTTP Client Laravel (`Http::post(...)`) dari dalam `ModelPrediksiService`.
2. **Kesesuaian dengan Dokumen Skripsi (`apps/skripsi`):**
   - Skala analisis: Wajib tingkat **Kecamatan** (variabel Desa dieliminasi).
   - Jumlah kecamatan: Target 23 kecamatan di Kabupaten Bondowoso.
   - Metrik evaluasi yang perlu ditampilkan: MAE, RMSE, dan $R^2$.

---

## 📅 5. Log Aktivitas & Keputusan Teknis Web

### [2026-11-19] - Pemisahan Konteks Khusus Web & Audit Kesesuaian Skripsi
**Konteks Pekerjaan:**
Membuat file konteks terisolasi (`apps/web/.agents/rules/CONTEXT.md`) agar seluruh pengembangan web tidak tercampur dengan modul lain, serta mencatat hasil audit fungsional web terhadap naskah skripsi.

**Keputusan Teknis & Rencana Tindak Lanjut:**
1. **Isolasi Konteks:** Seluruh aturan Service Pattern, arsitektur UI React/Inertia, dan panduan styling Adminator resmi dikunci di file ini.
2. **Refaktor Modul Prediksi (`/model-prediksi`):**
   - Mengubah elemen UI dari "Desa" menjadi "Kecamatan" sesuai batasan masalah Bab 3.
   - Menyiapkan `ModelPrediksiService` di backend Laravel untuk berkomunikasi dengan microservice ML.
3. **Master Wilayah:**
   - Menambahkan Kecamatan Ijen/Sempol ke dalam database seeder agar menggenapkan 23 kecamatan sesuai lokus penelitian resmi.
4. **Metrik Evaluasi:**
   - Menyiapkan card penampilan metrik performa model (MAE, RMSE, $R^2$) di antarmuka prediksi.

---

### [2026-10-22] - Modul Curah Hujan (Import Multi-Sheet & Auto-Clamp)
- Pembuatan migrasi tabel `curah_hujan` dengan foreign key ke `kecamatan` dan compound unique `[tahun, bulan, kecamatan_id]`.
- Implementasi `CurahHujanImport` (WithMultipleSheets) dan `CurahHujanSheetImport` untuk menangani file Excel dinas multi-sheet.
- Logika auto-clamp hari hujan menggunakan `date('t', ...)` untuk mencegah anomali data > hari kalender.
- Penambahan kartu metrik musiman (Kemarau MK dan Penghujan MP) di antarmuka web.

---

### [2026-10-13] - Redesign UI Adminator & Formula LPHP
- Penyeragaman gaya UI Adminator (flush sidebar, flat navbar, palet warna slate/indigo).
- Standarisasi token radius: `rounded-md` untuk tombol/form, `rounded-lg` untuk card/container.
- Penguncian palet semantik status risiko OPT (Endemis: Merah, Sporadis: Oranye, Potensial: Kuning, Aman: Hijau).
- Penyempurnaan formula status endemis 3D (`resolveMusimKey`) untuk kesesuaian filter peta dan tabel.
