# Arsip Log Aktivitas Web (pps/web)

Dipindahkan dari pps/web/.agents/rules/CONTEXT.md agar hemat token.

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
