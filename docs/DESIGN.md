# Design System & Styling Guide

Dokumen ini mendeskripsikan panduan desain (UI/UX) dan *design tokens* yang digunakan pada `apps/web` (SIGAP-TANI). Panduan ini memastikan konsistensi visual di seluruh aplikasi dan menghindari tampilan "AI Slop" generik.

## 1. Typography
- **Primary Font:** `Poppins`
- **Fallback Fonts:** `ui-sans-serif, system-ui, sans-serif`
*(Didefinisikan secara global pada `body` dan `--font-sans` di dalam `app.css`)*

## 2. Color Palette
Aplikasi ini berfokus pada desain monokrom berani (Slate/Hitam/Putih) yang diselingi warna indikator semantik dan aksen (Indigo).

### Base & Grayscale (Slate)
- `slate-100`: Latar belakang kanvas utama (*body background*). Memberi kontras visual agar komponen putih terlihat "melayang".
- `slate-50` - `slate-100`: Warna latar tombol sekunder atau ikon placeholder.
- `slate-400` - `slate-500`: Teks sekunder, deksripsi, *placeholder*, dan ikon statis.
- `slate-800` - `slate-900`: Teks utama, *headings*, dan warna aksen kuat (seperti menu aktif di sidebar atau kartu *focal point* di dashboard).

### Semantic & Accent Colors
- **Primary (Indigo):** Digunakan untuk interaksi utama (*buttons*, *links*).
- **Danger/Error (Rose):** Tombol hapus, ikon peringatan, teks error.
- **Success (Emerald):** Digunakan pada badge peningkatan (misal +12%) atau status sukses.
- **Warning (Amber):** Digunakan pada peringatan waspada atau data medium-risk.

## 3. Spacing, Layout & Border Radius
Desain aplikasi mengadopsi tampilan *Adminator Dashboard* yang bersih, rapi, dengan sudut lengkung yang halus dan tegas (*subtle border-radius*).

- **Global Scroll:** Menggunakan `min-h-screen` pada kontainer terluar untuk memungkinkan *scroll* alami pada jendela peramban.
- **Radius Tombol & Form Inputs (`rounded-md` ~ 6px):** Tombol aksi (*PrimaryButton*, *SecondaryButton*, *DangerButton*), field input, select filter, dan pagination item.
- **Radius Kartu & Panel Konten (`rounded-lg` ~ 8px):** Semua kartu dashboard, panel master data, tabel, container peta, dan modal dialog.
- **Radius Elemen Kecil (`rounded` / `rounded-sm` ~ 2-4px):** Badge status, kbd shortcut, dan tag kecil.
- **Sidebar & Header:** Flush ke tepi layar (tidak mengambang/floating pill), sidebar *full-height* `h-screen border-r border-slate-200`, header `border-b border-slate-200`.

## 4. Komponen & Styling Pattern

### Navigation (Header & Sidebar)
- **Header:** Menempel di bagian atas (`sticky top-0 bg-white border-b border-slate-200`), memuat breadcrumb, search, icon aksi, dan avatar user.
- **Sidebar:** Flush di sisi kiri penuh (`h-screen border-r`), mendukung mode *expanded* (`w-64`) dan *compact* (`w-[72px]`).
- **Sidebar Menu (Active):** Menggunakan aksen garis kiri biru (`border-l-[3px] border-primary-500 text-primary-600 bg-primary-50/60`).

### Data Cards (Dashboard & Panel)
- **Standard Card:** `bg-white p-6 rounded-lg border border-slate-200 shadow-xs`.
- **Focal Point Card:** Kartu ringkasan dengan mode gelap (`bg-slate-900 text-white rounded-lg shadow-xs`).
- **Stat Badges:** Label indikator angka/perubahan (misal `+12%`) dibuat dalam bentuk badge ringkas (`rounded-md` atau `rounded-full`).

## 5. Implementasi & Dependencies
- Menggunakan Tailwind CSS v4.
- Ikon menggunakan `lucide-react` dengan pengaturan *stroke* standar (tebalkan menjadi `stroke-[2.5]` hanya untuk *state* aktif).
- Tidak menggunakan CSS generik seperti gradient biru/ungu yang tidak memiliki struktur fungsional.
