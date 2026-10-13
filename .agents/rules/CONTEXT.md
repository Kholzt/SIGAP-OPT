---
trigger: always_on
---

# Project Context & Session Log

Dokumen ini melacak riwayat konteks pekerjaan, fitur yang telah diimplementasikan, serta keputusan teknis (Architecture/Design) yang telah diambil sepanjang proses *development*. Tujuannya agar setiap agen AI atau *developer* baru yang masuk ke sesi dapat langsung memahami keadaan (*state*) terkini dari proyek.

## 🛠 Tech Stack & Environment
- **Backend:** Laravel 10/11
- **Frontend:** React + Inertia.js (Tailwind CSS v4)
- **E2E Testing:** Playwright (berada di folder terpisah: `apps/auto-testing`)
- **Desain & UI:** Tersimpan di `docs/DESIGN.md` (Menggunakan desain *Soft UI*, font Poppins, dan palet warna kustom Indigo/Slate).

## 🏗 Arsitektur & Aturan Kode (Code Conventions)
1. **Service Pattern:** Seluruh logika pengambilan data, kalkulasi, atau query ke database tidak boleh dilakukan langsung di dalam *Controller*. Semuanya harus di-*handle* dan dipecah ke dalam **Service Class** berdasarkan model spesifiknya (contoh: `DataSeranganService`, `OPTService`). *Controller* murni hanya bertugas sebagai pengatur *request* dan pengirim *response*/*props*.
2. **Pemisahan Komponen UI:** Halaman yang panjang (seperti Dashboard) wajib dipecah menjadi potongan komponen-komponen kecil (per bagian) agar terisolasi dan *maintainable*.
3. **Konsistensi Folder Komponen (Partials):** Komponen-komponen spesifik yang hanya digunakan pada satu halaman wajib ditempatkan di dalam folder bernama `partials/` di dalam folder *Page* tersebut (contoh: `Pages/dashboard/partials/KpiCards.jsx`). Penamaan `partials/` ini harus sama dan konsisten di setiap halaman lain.

---

## 📅 Log Aktivitas & Konteks Saat Ini

### [2026-08-28] - Implementasi Auth, Standarisasi UI & Navbar Admin
**Konteks Pekerjaan:**
Fokus pada integrasi *Authentication* yang lengkap dan konsisten dengan panduan desain (`DESIGN.md`), serta peningkatan *User Experience* di halaman *Admin*.

**Pekerjaan yang Telah Diselesaikan:**
1. **Penerapan *Auth Middleware*:** 
   - Memastikan semua rute yang berkaitan dengan Dashboard dan CRUD Master Data telah diproteksi dengan *middleware* `auth` di `routes/web.php`.
2. **Kesesuaian *Design System* (UI):** 
   - Melakukan refaktor komponen dasar (`PrimaryButton`, `SecondaryButton`, `DangerButton`, `TextInput`, dan `GuestLayout`) agar membulat (`rounded-xl` / `rounded-2xl`) dan menggunakan warna yang didefinisikan (Slate & Primary).
3. **Pengaturan Halaman Profil (`Profile/Edit.jsx`):** 
   - Bermigrasi dari `AuthenticatedLayout` bawaan Breeze ke `AdminLayout` agar konsisten dengan halaman admin lainnya.
   - Mengubah *styling* formulir pembaruan data, *password*, dan hapus akun agar menyesuaikan dengan standar warna aplikasi.
4. **Pembaruan Navigasi Admin (`AdminLayout.jsx`):** 
   - Menambahkan komponen *Dropdown* pada sudut kanan atas (Header Navbar) agar nama profil (`user.name`) dapat diklik untuk memunculkan menu **Profil** dan **Keluar**.
5. **Pembuatan `DESIGN.md`:** 
   - Mengekstraksi *design tokens* (ukuran font, radius, palet warna, dan properti bayangan) sebagai panduan *styling* frontend ke depannya.
6. **E2E Testing Setup (Playwright):** 
   - Inisiasi awal berada di folder `apps/auto-testing` dengan `playwright.config.ts` menargetkan `localhost:8000` (saat ini menggunakan `npm run dev` & `php artisan serve`).

### [2026-09-27] - Refaktor Arsitektur Dashboard (UI & Service Pattern)
**Pekerjaan yang Telah Diselesaikan:**
1. **Perombakan Layout Dashboard:** Menerapkan struktur UI menggunakan prinsip *anti-slop* dan memecah 1 file utuh `Dashboard.jsx` menjadi sub-komponen terpisah ke dalam folder `partials/` (KPI, Grafik Tren, Grafik Distribusi, dsb).
2. **Penerapan *Service Layer*:** Mengubah logika pengambilan data di `DashboardController` dengan mengalokasikannya ke *service class* terkait (`DataSeranganService`, `OPTService`, `StatusEndemisService`).

**Aturan Keputusan Teknis (Rules Applied):**
- Menggunakan mode `/ponytail` (YAGNI / *Laziest Path*): Sebisa mungkin memodifikasi *scaffolding* bawaan Laravel Breeze tanpa menambahkan logika atau pustaka *React/PHP* eksternal secara berlebihan.
- Tidak menulis komponen *dropdown* dari nol, melainkan menggunakan kembali (`reuse`) `Dropdown.jsx` milik Breeze.

### [2026-09-27] (Sesi 2) - Sinkronisasi Data Historis (Luas) & Prediksi (Endemis) pada Peta
**Pekerjaan yang Telah Diselesaikan:**
1. **Pemisahan Logika Kunci Pencarian Peta (`StatusEndemisMap.jsx`):** 
   - Ditemukan adanya perbedaan tipe data dan format musim antara `status_endemis` (Data Prediksi Masa Depan, e.g., `"26"`, `"26/27"`) dengan `histori_serangan` (Data Historis, e.g., `"2025"`, `"19/20"`). 
   - Melakukan refaktor komponen Peta dengan membuat dua variabel kunci independen (`effectiveStatusMusim` dan `effectiveLuasMusim`) sehingga Peta bisa secara bersamaan membaca status prediksi masa depan dan membaca luas dari kejadian historis nyata tanpa menyebabkan nilai `0`.
2. **Perbaikan *State* Rendering React:**
   - Menambahkan `filters?.year` ke dalam array *dependencies* `useMemo` agar peta (*dashboard*) dapat merespon interaksi pergantian tahun secara langsung (re-render) tanpa perlu *refresh* halaman.
3. **Format Data Konsisten (Backend):** 
   - Memodifikasi `getLuasMatrix3D()` di `DataSeranganService.php` agar secara otomatis memangkas tahun Kemarau (MK) dari format 4 digit (`2020`) menjadi 2 digit (`20`) sehingga cocok dan konsisten jika dicocokkan dengan algoritma pencarian peta di sisi *frontend*.

**Status untuk Dilanjutkan Besok:**
- Data Luas dan Status Endemis sudah berhasil ditampilkan secara dinamis di peta (Landing & Dashboard) dan otomatis me-return `0` atau "Aman" apabila data pada tahun tersebut memang belum ada. Jika ada anomali filter lebih lanjut, periksa fungsi `findKey` di `StatusEndemisMap.jsx`.

---

*(Catatan: Harap selalu perbarui dokumen ini jika ada penyelesaian modul besar, perubahan arsitektur, atau dependensi baru yang signifikan).*
