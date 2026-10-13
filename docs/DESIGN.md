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
Desain aplikasi mengadopsi tampilan *Floating UI* (melayang), sudut bundar yang besar, dan batasan ketat pada efek bayangan/kaca (*glassmorphism*).

- **Global Scroll:** Menggunakan `min-h-screen` pada kontainer terluar untuk memungkinkan *scroll* alami pada jendela peramban, bukan *scroll* terisolasi di dalam kontainer utama.
- **Radius Kecil & Menengah (`rounded-md` - `rounded-2xl`):** Elemen pendukung, *dropdown*, *form inputs*, tombol (*badges*), dan kontainer ikon kecil.
- **Radius Utama (`rounded-3xl`):** Semua kartu konten utama, Sidebar, Header, dan Modal.
- **Efek Melayang (Floating Component):** Tidak ada komponen (*sidebar*/*header*) yang menyentuh ujung layar secara mutlak. Selalu dibingkai dengan padding dan gap seragam (contoh: `p-4 sm:p-6` dan `gap-4 sm:gap-6`).
- **Glassmorphism:** Sangat dibatasi sesuai aturan *anti-slop* (maksimal 1-2 elemen di layar) yaitu hanya pada elemen tetap/melayang di atas konten lain, seperti *sticky header* (`bg-white/90 backdrop-blur-md`) atau *overlay backdrop* modal/sidebar.

## 4. Komponen & Styling Pattern

### Navigation (Header & Sidebar)
- **Header:** Mengambang merentang penuh (*full-width floating*) di bagian atas, berposisi `sticky`.
- **Sidebar:** Model *compact floating pill* (`w-20 rounded-3xl`), diletakkan berdampingan dengan konten. Pada tampilan desktop ia bersifat `sticky` sejajar, sementara pada mobile ia menjadi *fixed drawer* yang melayang di atas *header* (`z-[60]`).
- **Sidebar Menu (Active):** Status aktif tidak menggunakan warna terang, melainkan mode kontras tinggi (kotak `bg-slate-900 text-white rounded-2xl`).

### Data Cards (Dashboard & Panel)
- **Standard Card:** `bg-white p-6 rounded-3xl border border-slate-100 shadow-sm`.
- **Focal Point Card:** Direkomendasikan minimal ada 1 kartu ringkasan menggunakan mode gelap (`bg-slate-900 text-white`) dengan ikon latar belakang besar (*watermark*) untuk memberikan variasi visual dan titik berat fokus bagi pengguna.
- **Stat Badges:** Label indikator angka/perubahan (misal `+12%`) dibuat dalam bentuk pil bulat yang terang (contoh: `bg-emerald-500/20 text-emerald-400 font-bold`).

## 5. Implementasi & Dependencies
- Menggunakan Tailwind CSS v4.
- Ikon menggunakan `lucide-react` dengan pengaturan *stroke* standar (tebalkan menjadi `stroke-[2.5]` hanya untuk *state* aktif).
- Tidak menggunakan CSS generik seperti gradient biru/ungu yang tidak memiliki struktur fungsional.
