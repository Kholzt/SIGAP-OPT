---
trigger: always_on
---

# Project Context & Session Log

Dokumen ini melacak riwayat konteks pekerjaan, fitur yang telah diimplementasikan, serta keputusan teknis (Architecture/Design) yang telah diambil sepanjang proses _development_. Tujuannya agar setiap agen AI atau _developer_ baru yang masuk ke sesi dapat langsung memahami keadaan (_state_) terkini dari proyek.

## 🛠 Tech Stack & Environment

- **Backend:** Laravel 10/11
- **Frontend:** React + Inertia.js (Tailwind CSS v4)
- **E2E Testing:** Playwright (berada di folder terpisah: `apps/auto-testing`)
- **Desain & UI:** Tersimpan di `docs/DESIGN.md` (Menggunakan desain _Soft UI_, font Poppins, dan palet warna kustom Indigo/Slate).

## 🏗 Arsitektur & Aturan Kode (Code Conventions)

1. **Service Pattern:** Seluruh logika pengambilan data, kalkulasi, atau query ke database tidak boleh dilakukan langsung di dalam _Controller_. Semuanya harus di-_handle_ dan dipecah ke dalam **Service Class** berdasarkan model spesifiknya (contoh: `DataSeranganService`, `OPTService`). _Controller_ murni hanya bertugas sebagai pengatur _request_ dan pengirim _response_/_props_.
2. **Pemisahan Komponen UI:** Halaman yang panjang (seperti Dashboard) wajib dipecah menjadi potongan komponen-komponen kecil (per bagian) agar terisolasi dan _maintainable_.
3. **Konsistensi Folder Komponen (Partials):** Komponen-komponen spesifik yang hanya digunakan pada satu halaman wajib ditempatkan di dalam folder bernama `partials/` di dalam folder _Page_ tersebut (contoh: `Pages/dashboard/partials/KpiCards.jsx`). Penamaan `partials/` ini harus sama dan konsisten di setiap halaman lain.
4. **Fase Penelusuran Berbasis Graphify (Wajib):** Sebelum melakukan perubahan atau modifikasi kode, agen WAJIB menggunakan perintah `graphify` (`graphify query`, `graphify path`, `graphify explain`) untuk memetakan titik/komponen yang saling terhubung secara presisi daripada melakukan pencarian teks mentah manual.

---

## 📅 Log Aktivitas & Konteks Saat Ini

### [2026-08-28] - Implementasi Auth, Standarisasi UI & Navbar Admin

**Konteks Pekerjaan:**
Fokus pada integrasi _Authentication_ yang lengkap dan konsisten dengan panduan desain (`DESIGN.md`), serta peningkatan _User Experience_ di halaman _Admin_.

**Pekerjaan yang Telah Diselesaikan:**

1. **Penerapan _Auth Middleware_:**
   - Memastikan semua rute yang berkaitan dengan Dashboard dan CRUD Master Data telah diproteksi dengan _middleware_ `auth` di `routes/web.php`.
2. **Kesesuaian _Design System_ (UI):**
   - Melakukan refaktor komponen dasar (`PrimaryButton`, `SecondaryButton`, `DangerButton`, `TextInput`, dan `GuestLayout`) agar membulat (`rounded-xl` / `rounded-2xl`) dan menggunakan warna yang didefinisikan (Slate & Primary).
3. **Pengaturan Halaman Profil (`Profile/Edit.jsx`):**
   - Bermigrasi dari `AuthenticatedLayout` bawaan Breeze ke `AdminLayout` agar konsisten dengan halaman admin lainnya.
   - Mengubah _styling_ formulir pembaruan data, _password_, dan hapus akun agar menyesuaikan dengan standar warna aplikasi.
4. **Pembaruan Navigasi Admin (`AdminLayout.jsx`):**
   - Menambahkan komponen _Dropdown_ pada sudut kanan atas (Header Navbar) agar nama profil (`user.name`) dapat diklik untuk memunculkan menu **Profil** dan **Keluar**.
5. **Pembuatan `DESIGN.md`:**
   - Mengekstraksi _design tokens_ (ukuran font, radius, palet warna, dan properti bayangan) sebagai panduan _styling_ frontend ke depannya.
6. **E2E Testing Setup (Playwright):**
   - Inisiasi awal berada di folder `apps/auto-testing` dengan `playwright.config.ts` menargetkan `localhost:8000` (saat ini menggunakan `npm run dev` & `php artisan serve`).

### [2026-09-27] - Refaktor Arsitektur Dashboard (UI & Service Pattern)

**Pekerjaan yang Telah Diselesaikan:**

1. **Perombakan Layout Dashboard:** Menerapkan struktur UI menggunakan prinsip _anti-slop_ dan memecah 1 file utuh `Dashboard.jsx` menjadi sub-komponen terpisah ke dalam folder `partials/` (KPI, Grafik Tren, Grafik Distribusi, dsb).
2. **Penerapan _Service Layer_:** Mengubah logika pengambilan data di `DashboardController` dengan mengalokasikannya ke _service class_ terkait (`DataSeranganService`, `OPTService`, `StatusEndemisService`).

**Aturan Keputusan Teknis (Rules Applied):**

- Menggunakan mode `/ponytail` (YAGNI / _Laziest Path_): Sebisa mungkin memodifikasi _scaffolding_ bawaan Laravel Breeze tanpa menambahkan logika atau pustaka _React/PHP_ eksternal secara berlebihan.
- Tidak menulis komponen _dropdown_ dari nol, melainkan menggunakan kembali (`reuse`) `Dropdown.jsx` milik Breeze.

### [2026-09-27] (Sesi 2) - Sinkronisasi Data Historis (Luas) & Prediksi (Endemis) pada Peta

**Pekerjaan yang Telah Diselesaikan:**

1. **Pemisahan Logika Kunci Pencarian Peta (`StatusEndemisMap.jsx`):**
   - Ditemukan adanya perbedaan tipe data dan format musim antara `status_endemis` (Data Prediksi Masa Depan, e.g., `"26"`, `"26/27"`) dengan `histori_serangan` (Data Historis, e.g., `"2025"`, `"19/20"`).
   - Melakukan refaktor komponen Peta dengan membuat dua variabel kunci independen (`effectiveStatusMusim` dan `effectiveLuasMusim`) sehingga Peta bisa secara bersamaan membaca status prediksi masa depan dan membaca luas dari kejadian historis nyata tanpa menyebabkan nilai `0`.
2. **Perbaikan _State_ Rendering React:**
   - Menambahkan `filters?.year` ke dalam array _dependencies_ `useMemo` agar peta (_dashboard_) dapat merespon interaksi pergantian tahun secara langsung (re-render) tanpa perlu _refresh_ halaman.
3. **Format Data Konsisten (Backend):**
   - Memodifikasi `getLuasMatrix3D()` di `DataSeranganService.php` agar secara otomatis memangkas tahun Kemarau (MK) dari format 4 digit (`2020`) menjadi 2 digit (`20`) sehingga cocok dan konsisten jika dicocokkan dengan algoritma pencarian peta di sisi _frontend_.

### [2026-10-13] - Refaktor & Peningkatan Sidebar (Desktop Full/Compact & Mobile Full Drawer)

**Konteks Pekerjaan:**
Peningkatan UI/UX Sidebar pada mode Desktop dan Mobile. Sidebar desktop kini mendukung tampilan penuh (_full view_) dengan teks dan pengelompokan menu, serta dapat diciutkan (_collapsible_). Pada tampilan mobile, sidebar selalu menggunakan tampilan penuh (_full width drawer_) dengan teks, logo/branding, dan tombol tutup (_close button_).

**Pekerjaan yang Telah Diselesaikan:**

1. **Peningkatan `SidebarMenu.jsx`:**
   - Mendukung mode `isDesktopExpanded`: menampilkan teks menu di samping ikon saat mode penuh, dan otomatis beralih menjadi ikon tunggal (`w-12 h-12`) dengan tooltip saat desktop diciutkan.
   - Pada mode mobile, teks menu selalu ditampilkan secara penuh (`w-full` dengan teks dan ikon).
2. **Peningkatan `Sidebar.jsx`:**
   - **Mode Desktop:** Mendukung transisi lebar `lg:w-64` (penuh) dan `lg:w-20` (ciut), lengkap dengan pengelompokan kategori (_Overview_, _Analitik_, _Master Data_) dan tombol toggle ciut/perluas di bagian bawah.
   - **Mode Mobile:** Dibuat _full drawer_ (`w-[calc(100vw-2rem)] sm:w-80`) yang melayang dengan margin seragam, dilengkapi header khusus mobile (branding "SIGAP-TANI" dan tombol silang `X`), serta otomatis tertutup saat link diklik atau backdrop di-tap.
3. **Peningkatan `AdminLayout.jsx`:**
   - Menambahkan state `isDesktopExpanded` yang tersimpan di `localStorage` (`admin_sidebar_expanded`) agar preferensi tampilan user tetap terjaga saat berpindah halaman.
   - Mengaktifkan tombol hamburger menu di header untuk semua ukuran layar (berfungsi sebagai pembuka _mobile drawer_ di mobile, dan tombol _toggle_ penuh/ciut di desktop).

### [2026-10-13] (Sesi 2) - Redesign Gaya Adminator (Sidebar & Navbar)

**Konteks Pekerjaan:**
Mengganti seluruh gaya visual sidebar dan navbar agar menyerupai template _Adminator dashboard_. Perubahan besar pada arsitektur layout dari _floating glassmorphism_ menjadi _flush full-height sidebar_ dengan _flat navbar_.

**Pekerjaan yang Telah Diselesaikan:**

1. **Perombakan `AdminLayout.jsx` (Layout Utama):**
   - Layout berubah dari `p-4 gap-4` (semua floating) menjadi `flex` flush (sidebar kiri + konten kanan).
   - Navbar berubah dari `rounded-3xl bg-white/90 backdrop-blur` menjadi flat `border-b` biasa.
   - Navbar kini menampilkan: breadcrumb ("Workspace > Dashboard"), search input dekoratif (`⌘K`), tombol notifikasi, dan avatar inisial.
   - User dropdown di header dihapus, profil user dipindahkan ke footer sidebar.
2. **Perombakan `Sidebar.jsx` (Adminator-Style):**
   - Posisi: dari floating `rounded-3xl` menjadi flush kiri full-height `h-screen border-r`.
   - Header sidebar: logo warna primary (`bg-primary-600`) + "SIGAP-TANI" + versi.
   - Footer sidebar: user profile card (avatar inisial + nama + role) yang dapat diklik ke halaman profil.
   - Compact mode (`w-[72px]`): hanya ikon, avatar & label disembunyikan.
3. **Perombakan `SidebarMenu.jsx` (Active State Baru):**
   - Dari `bg-slate-900 text-white` (kotak gelap penuh) menjadi `border-l-[3px] border-primary-500 text-primary-600 bg-primary-50/60` (garis kiri biru + teks biru).
   - Mendukung prop `badge` untuk menampilkan label kecil ("NEW", "PRO") di samping item menu.

**Keputusan Teknis:**
- Gaya body berubah dari `bg-slate-100` menjadi `bg-slate-50` (lebih terang sesuai Adminator).
- `DESIGN.md` telah diperbarui dengan token border-radius baru (`rounded-md` untuk button/input, `rounded-lg` untuk card/tabel/modal).

### [2026-10-13] (Sesi 3) - Standarisasi Radius Tombol, Form, & Kartu (Adminator Style)

**Konteks Pekerjaan:**
Menghilangkan gaya tombol & kartu yang terlalu membulat (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-[2rem]`) dan menggantinya dengan radius halus & tegas ala Adminator dashboard (`rounded-md` untuk tombol/input/select, `rounded-lg` untuk card/table/modal container).

**Pekerjaan yang Telah Diselesaikan:**
1. **Base Components:**
   - `PrimaryButton.jsx`, `SecondaryButton.jsx`, `DangerButton.jsx`: `rounded-xl` → `rounded-md`.
   - `TextInput.jsx`: `rounded-xl` → `rounded-md`.
   - `Alert.jsx`: `rounded-xl` → `rounded-md`.
   - `Dropdown.jsx`: `rounded-xl` → `rounded-md`.
   - `Pagination.jsx`: `rounded-lg` → `rounded-md`.
2. **Layout & Sidebar:**
   - `Sidebar.jsx`: Logo & user item `rounded-xl` → `rounded-md`.
   - `AdminLayout.jsx`: Search input & action buttons `rounded-xl`/`rounded-lg` → `rounded-md`.
   - `GuestLayout.jsx`: Container card `rounded-2xl` → `rounded-lg`.
3. **Master Data & Modals:**
   - `kecamatan`: Form input, table container, buttons, delete modal disesuaikan ke `rounded-md` dan `rounded-lg`.
   - `opt`: Form input, table container, buttons, delete modal disesuaikan ke `rounded-md` dan `rounded-lg`.
   - `data-serangan`: Action buttons, summary cards, filter card/inputs, table, form modal, delete modal, import modal disesuaikan ke `rounded-md` dan `rounded-lg`.
4. **Dashboard & Analitik:**
   - `Dashboard.jsx`: Map wrapper `rounded-[2rem]` / `rounded-[1.5rem]` → `rounded-lg` / `rounded-md`.
   - `KpiCards.jsx`: KPI cards `rounded-3xl` → `rounded-lg`, icons `rounded-xl` → `rounded-md`.
   - `DashboardFilter.jsx`: Container `rounded-3xl` → `rounded-lg`, select dropdowns `rounded-xl` → `rounded-md`.
   - `AttackTrendChart.jsx`, `EndemicStatusChart.jsx`, `OptDistributionChart.jsx`, `WeatherChart.jsx`: Cards `rounded-3xl` → `rounded-lg`.
   - `StatusEndemis.jsx` & `ModelPrediksi.jsx`: Map containers, controls, parameter cards, tables disesuaikan ke `rounded-lg` dan `rounded-md`.
5. **Design System:**
   - Memperbarui `docs/DESIGN.md` dengan pedoman border radius Adminator.

### [2026-10-13] (Sesi 4) - Perbaikan Rendering Status Endemis pada Peta & Tabel

**Konteks Pekerjaan:**
Peta dan Tabel Status Endemis sebelumnya selalu menampilkan status "Aman" di seluruh sel/wilayah meskipun database menyimpan variasi status (Endemis, Sporadis, Potensial, Aman).

**Pekerjaan yang Telah Diselesaikan:**
1. **`StatusEndemisTable.jsx`:**
   - Menambahkan resolusi musim 3D (`resolveMusimKey`) untuk membaca `statusMatrix[effectiveMusim][kec.id][opt.id]`.
   - Mengubah pembacaan status sel dari `statusMatrix[kec.id]?.[o.id]` menjadi pembacaan bertingkat (3D musim lalu fallback ke 2D).
   - Sinkronisasi label musim periode dan nama file saat ekspor CSV.
2. **`StatusEndemisMap.jsx`:**
   - Mengekstrak `resolveMusimKey` ke fungsi modul untuk menangani format kode musim (`"MK"` / `"MP"` / `"26"` / `"26/27"`).
   - Memperbaiki pembacaan `statusMatrix` dan `luasMatrix` pada `finalMapData`.
   - Menambahkan `selectedMusim` dan `filters.year` ke `key` komponen `<GeoJSON>` agar Leaflet otomatis merender ulang warna poligon ketika filter berubah.
3. **`useStatusEndemis.js` & `StatusEndemis.jsx`:**
   - Menyelaraskan penerimaan properti filter dari backend (`opt_id`, `musim`, `kecamatan_id`) agar nilai default dari controller tidak terabaikan (`null`).

### [2026-10-22] - Konsistensi Warna Status Endemis & Perapian Filter Dashboard

**Konteks Pekerjaan:**
Menstandarkan warna status endemis di seluruh aplikasi (peta, kartu, badge, dan chart donut) serta menghilangkan ambiguitas filter ganda (filter global vs filter lokal peta) pada halaman Dashboard.

**Pekerjaan yang Telah Diselesaikan:**
1. **Standarisasi Warna Status Endemis (`StatusBadge.jsx`, `EndemicStatusChart.jsx`, `StatusEndemisMap.jsx`, `LegendaStatusCard.jsx`):**
   - Mendefinisikan konstanta bersama `STATUS_COLORS` di `StatusBadge.jsx` dengan hirarki semantik risiko:
     - **Endemis:** Merah (`#EF4444` / `bg-red-500`)
     - **Sporadis:** Oranye (`#F97316` / `bg-orange-500`)
     - **Potensial:** Amber/Kuning (`#F59E0B` / `bg-amber-500`)
     - **Aman:** Emerald/Hijau (`#10B981` / `bg-emerald-500`)
   - `EndemicStatusChart.jsx`: Sinkronisasi warna donut chart & label legend dengan `STATUS_COLORS`.
   - `StatusEndemisMap.jsx`: Sinkronisasi item Legenda dan style layer poligon.
   - `LegendaStatusCard.jsx`: Menyesuaikan titik warna status Sporadis menjadi `#F97316`.
2. **Perapian Filter Dashboard (Opsi A - Filter Terpusat):**
   - Menghilangkan ambiguitas duplikasi kontrol Tahun, Musim, dan OPT.
   - Filter data utama (Tahun, Musim, OPT) dikendalikan terpusat oleh `DashboardFilter.jsx` (Global Filter).
   - Menambahkan prop `showKecamatanOnly` pada `StatusEndemisMap.jsx`. Pada Dashboard, overlay peta hanya berfokus pada mode spasial (`luas`, `endemis`, `prediksi`) dan fokus wilayah per kecamatan.
   - Mengalirkan prop `filters` dari Inertia langsung ke peta tanpa memutus reaktifitas state lokal.

### [2026-10-22] (Sesi 2) - Modul CRUD Data Curah Hujan (Import & Export Excel)

**Konteks Pekerjaan:**
Membuat modul master data baru "Data Curah Hujan" dengan validasi lengkap, relasi kecamatan, serta fitur import dan export Excel sesuai format yang diberikan.

**Pekerjaan yang Telah Diselesaikan:**
1. **Database & Schema:**
   - Membuat migrasi `2026_10_22_143000_create_curah_hujan_table.php` dengan kolom: `tahun`, `bulan`, `kecamatan_id` (foreign key `kecamatan.id`), `curah_hujan` (decimal 8,2), `hari_hujan` (integer).
   - Index unik gabungan: `[tahun, bulan, kecamatan_id]` untuk mencegah redundansi data.
2. **Model & Eloquent:**
   - Membuat model `CurahHujan` dengan relasi `kecamatan()`.
   - Menambahkan relasi `curahHujan()` pada model `Kecamatan`.
3. **Form Requests & Validasi:**
   - `StoreCurahHujanRequest` & `UpdateCurahHujanRequest`: Validasi tahun (1990–2100), bulan (1–12), kecamatan_id (exists), curah_hujan (numeric >= 0), hari_hujan (0–31), serta aturan keunikan (unique compound rule).
   - `ImportCurahHujanRequest`: Validasi file Excel/CSV (mimes: xlsx, xls, csv, max 5MB).
4. **Excel Import & Export (`maatwebsite/excel`):**
   - `CurahHujanImport`: Pemetaan otomatis kolom `Tahun`, `Bulan`, `Kecamatan`, `Curah Hujan`, `Hari Hujan`. Pencarian nama kecamatan case-insensitive & pembersihan prefix "Kecamatan ". Menggunakan `updateOrCreate`.
   - `CurahHujanExport`: Ekspor data curah hujan dengan filter aktif.
   - `CurahHujanTemplateExport`: Unduh template Excel dengan contoh baris data format baku.
5. **Service Layer & Controller:**
   - `CurahHujanService`: Isolasi logika pagination, filter pencarian, CRUD, summary stats, serta trigger export/import.
   - `CurahHujanController`: Menghubungkan request HTTP dengan service dan Inertia rendering.
6. **Frontend (Inertia + React):**
   - Halaman utama `CurahHujan.jsx` di `resources/js/Pages/curah-hujan/`.
   - Sub-komponen modular di folder `partials/`: `SummaryCard.jsx`, `CurahHujanTable.jsx`, `CurahHujanFilter.jsx`, `CurahHujanFormModal.jsx`, `CurahHujanDeleteModal.jsx`, `CurahHujanImportModal.jsx`.
   - Menambahkan menu `Data Curah Hujan` pada grup Master Data di `AdminLayout.jsx`.

### [2026-10-22] (Sesi 3) - Standarisasi Aksi, Reset Data & Metrik Musim/Tahunan Curah Hujan

**Konteks Pekerjaan:**
Menstandarkan tombol aksi pada tabel Curah Hujan agar selaras dengan tabel master data lain (`Pencil` "Edit" dan `Trash2` "Hapus"), mengosongkan data lama di tabel `curah_hujan`, serta menambahkan metrik rata-rata musiman (MK/MP) dan tahunan di kartu ringkasan beserta filter musim.

**Pekerjaan yang Telah Diselesaikan:**
1. **Standarisasi Tombol Aksi Tabel (`CurahHujanTable.jsx`):**
   - Menyelaraskan tombol aksi dari ikon melingkar tunggal menjadi tombol tegas berlabel teks (`Edit` dengan background primary dan `Hapus` dengan background rose). Lebar kolom diset `w-44` rata kanan.
2. **Pembersihan Data (`CurahHujan::truncate()`):**
   - Mengosongkan data pada tabel `curah_hujan` (0 rows) agar siap menerima re-import data yang bersih dan tervalidasi.
3. **Statistik & Filter Musim/Tahunan (`CurahHujanService.php`, `SummaryCard.jsx`, `CurahHujanFilter.jsx`):**
   - Menambahkan kalkulasi rata-rata musiman: Musim Kemarau (MK: Bulan 4-9) dan Musim Penghujan (MP: Bulan 1-3 & 10-12).
   - Menambahkan dropdown filter `musim` pada form filter dan integrasi query ke pagination serta ekspor Excel.
   - Memperbarui `SummaryCard.jsx` menjadi 4 kartu metrik: Total Data, Rata-rata Curah Hujan (aktif filter), Rata-rata Musim Kemarau (MK), dan Rata-rata Musim Penghujan (MP).

### [2026-10-22] (Sesi 4) - Perbaikan Import Excel Curah Hujan (Multi-Sheet & Auto-Clamp Hari Hujan)

**Konteks Pekerjaan:**
Mengatasi kegagalan import pada file Excel `curah hujan.xlsx` yang memiliki multi-sheet (`Kecamatan` dan `Curah Hujan`) serta anomali nilai `hari_hujan` di atas 31 pada beberapa baris data mentah dinas.

**Pekerjaan yang Telah Diselesaikan:**
1. **Penanganan Multi-Sheet (`CurahHujanImport.php` & `CurahHujanSheetImport.php`):**
   - Memecah importir menjadi `CurahHujanImport` (implementing `WithMultipleSheets`) dan `CurahHujanSheetImport` (pemroses baris data).
   - Menghindari pembacaan sheet referensi `Kecamatan` sebagai data curah hujan sehingga 44 validation errors tereliminasi.
2. **Deteksi Sheet Otomatis (`CurahHujanService.php`):**
   - Membaca daftar sheet file menggunakan `PhpOffice\PhpSpreadsheet\IOFactory::createReaderForFile()->listWorksheetNames()` secara cepat tanpa me-load isi file.
   - Mengarahkan target sheet ke sheet bernama `Curah Hujan` (case-insensitive) atau fallback ke sheet index `0` jika file hanya 1 sheet (seperti template).
3. **Auto-Clamp Hari Hujan / Opsi A (`CurahHujanSheetImport.php`):**
   - Menambahkan kalkulasi batas hari kalender per bulan (`date('t', ...)`).
   - Nilai `hari_hujan > maxDays` (seperti 36, 42, 80, 135, 333) otomatis di-clamp ke batas maksimum hari bulan tersebut, dan nilai `< 0` di-clamp ke `0`.
4. **Verifikasi:**
   - Berhasil mengimpor seluruh 2.640 baris data dari `curah hujan.xlsx` dengan 0 error dan tersimpan di database.

### [2026-10-22] (Sesi 5) - Pengujian Browser Interaktif (Playwright MCP)

**Konteks Pekerjaan:**
Melakukan pengujian langsung melalui automasi peramban web (browser testing via Playwright MCP) untuk memverifikasi fungsionalitas seluruh modul aplikasi, otentikasi, rendering peta Leaflet GIS, data visualisasi chart, serta interaksi CRUD & filter pada modul Data Curah Hujan.

**Pekerjaan & Skenario Pengujian yang Telah Dilakukan:**
1. **Verifikasi Server & Lingkungan:**
   - Menjalankan backend server Laravel (`artisan serve`) pada port 8000 dan Vite frontend dev server pada port 5173.
   - Memastikan koneksi database MySQL (`sigap_opt`) pada port 3306 aktif dan terisi (2.640 data curah hujan & 22 kecamatan).
2. **Pengujian Alur Autentikasi (`/login`):**
   - Menavigasi ke halaman publik `/` dan membuka form login di `/login`.
   - Mengisi kredensial (`test@example.com` / `password`), menekan tombol `Log in`, dan memvalidasi pengalihan sukses ke `/dashboard`.
3. **Pengujian Halaman Dashboard (`/dashboard`):**
   - Kartu KPI, Grafik Tren Serangan, Donut Chart Status Endemis, dan Grafik Curah Hujan & Hari Hujan Bulanan ter-render dengan sempurna.
   - Peta Leaflet GIS menampilkan batas poligon kecamatan dengan pewarnaan dinamis, kontrol mode visualisasi (Luas, Endemis, Prediksi), serta legenda.
4. **Pengujian Halaman Data Curah Hujan (`/curah-hujan`):**
   - Kartu statistik metrik: Total Catatan Data (2.640), Rata-rata Curah Hujan (151.5 mm), Rata-rata MK (60.1 mm), dan Rata-rata MP (242.8 mm) terhitung akurat.
   - Filter Musim: Menguji pemilihan opsi `Kemarau (MK)` dan tombol `Filter` -> tabel data dan metrik otomatis ter-filter menjadi 1.320 data (hanya bulan MK).
   - Modal Tambah Data: Tombol `Tambah Data` membuka modal form dengan input tahun, select bulan, select kecamatan, dan input curah/hari hujan.
   - Modal Edit Data: Tombol `Edit` pada baris tabel membuka modal dengan data terisi (*pre-populated*) sesuai data baris yang dipilih.
   - Modal Hapus Data: Tombol `Hapus` memunculkan dialog konfirmasi bahaya dengan nama wilayah dan periode spesifik.
   - Modal Import Excel: Tombol `Import Excel` menampilkan area drag-and-drop, panduan header kolom, serta tautan unduh template Excel.
5. **Pengujian Modul Spasial & Master Data Lain:**
   - `/status-endemis`: Peta GIS satelit dan matriks klasifikasi status per kecamatan & jenis OPT ter-render lengkap dengan lencana semantik warna.
   - `/model-prediksi`, `/data-serangan`, `/opt`, dan `/kecamatan`: Seluruh halaman termuat responsif tanpa kesalahan fatal.
   - Perbaikan kecil: Menghilangkan peringatan React controlled input pada `select` kecamatan di [StatusEndemisMap.jsx](file:///d:/Projek/2026-07/SIGAP-TANI/apps/web/resources/js/Components/StatusEndemisMap.jsx) (`value={selectedKecamatanId || ""}`).

---

_(Catatan: Harap selalu perbarui dokumen ini jika ada penyelesaian modul besar, perubahan arsitektur, atau dependensi baru yang signifikan)._



