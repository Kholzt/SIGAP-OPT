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

---

_(Catatan: Harap selalu perbarui dokumen ini jika ada penyelesaian modul besar, perubahan arsitektur, atau dependensi baru yang signifikan)._
