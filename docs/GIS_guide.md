# Panduan Sistem Peta (GIS Guide)

Sistem pemetaan (`StatusEndemisMap.jsx`) menampilkan dua set data berbeda dalam satu peta interaktif:
1. **Luas Serangan** (Data Historis masa lalu)
2. **Status Endemis** (Prediksi masa depan)

## 1. Format Data Utama (3D Matrix)

Data dikirim dari Controller ke View dalam bentuk array 3 dimensi (Matrix 3D):
`Matrix[Musim_Tanaman][Kecamatan_ID][OPT_ID] = Nilai`

Contoh:
```json
{
  "20": { 
    "1": { "3": 15.5 }, // Tahun 20, Kecamatan 1, OPT 3 = 15.5 Hektar
    "2": { "3": 0 }
  },
  "19/20": {
    "1": { "3": 5 }
  }
}
```

## 2. Perbedaan Kunci Musim (Musim Keys)

Terdapat perbedaan format string *Musim Tanam* antara data Historis dan Prediksi di Database:

- **Luas Serangan (Historis)**: Berasal dari tabel `histori_serangan`.
  - Kemarau (MK): Format 4 digit aslinya (`2020`). Di-format ulang di `DataSeranganService` menjadi 2 digit (`20`) agar konsisten.
  - Penghujan (MP): Format pecahan (`19/20`).
- **Status Endemis (Prediksi)**: Berasal dari tabel `status_endemis`.
  - Dibuat otomatis oleh fungsi `calculateEndemicStatus()`.
  - Selalu mengacu 1 musim ke depan. 
  - Format Kemarau (MK): 2 digit (`26`).
  - Format Penghujan (MP): Pecahan (`26/27`).

## 3. Logika Peta (Frontend: `StatusEndemisMap.jsx`)

### A. Input Filter
Peta menerima input filter dari pengguna:
- `filters.year`: Tahun (contoh: 2026).
- `filters.musim`: Tipe Musim (`MK` atau `MP`). Bisa juga menerima string mentah seperti `19/20` (kasus Landing Page).

### B. Pemisahan Kunci Pencarian (`findKey`)
Karena Historis dan Prediksi beda dimensi waktu (Historis maks sampai tahun ini, Prediksi untuk tahun depan), maka pencarian datanya *dipisah*:
- `effectiveStatusMusim`: Mencari key di `statusMatrix`.
- `effectiveLuasMusim`: Mencari key di `luasMatrix`.

Fungsi `findKey(keys, targetYear, targetMusim)` menerjemahkan `MK`/`MP` + `Year` menjadi kunci database yang tepat:
- Jika `MK` & `2020`: Dicari kunci `"20"` (tanpa garis miring).
- Jika `MP` & `2020`: Dicari kunci yang memiliki garis miring dan angka 20 (contoh: `"19/20"`).
- **Penting:** Jika data tidak ditemukan untuk tahun tersebut (misal cari Luas Historis tahun 2026 tapi belum terjadi), `findKey` wajib me-return `""` (kosong), sehingga nilai di-fallback jadi `0`. (Tidak boleh me-return data tahun lain).

### C. State Rendering (React `useMemo`)
Pembentukan data wilayah (warna, angka pop-up) dikerjakan dalam `finalMapData`.
`useMemo` ini wajib memantau perubahan `filters?.year`. Jika `filters.year` tidak dipantau, peta tidak akan *re-render* / macet ketika filter *dropdown* tahun diubah.

## 4. Penjelasan Kode `StatusEndemisMap.jsx`

### `findKey` Helper
```javascript
const findKey = (keys, targetYear, targetMusim) => {
    // Jika tidak ada data, kembalikan kosong
    if (keys.length === 0) return "";
    
    if (targetMusim === "MK" || targetMusim === "MP") {
        if (!targetYear) return keys[0]; // Fallback ke data pertama jika tahun kosong
        const yearStr = String(targetYear);
        const shortYear = yearStr.slice(-2); // Potong jadi 2 digit (2020 -> 20)
        
        if (targetMusim === "MK") {
            // Cari kunci yang pas dengan tahun & tidak ada garis miring (contoh: "20")
            return keys.find(k => (k === yearStr || k === shortYear) && !k.includes('/')) || "";
        } else {
            // Cari kunci yang punya garis miring & cocok dengan tahun (contoh: "19/20")
            return keys.find(k => k.includes('/') && k.includes(shortYear)) || "";
        }
    } else if (targetMusim) {
        // Mode Landing Page: string mentah langsung dipakai (contoh: "19/20")
        return keys.includes(targetMusim) ? targetMusim : "";
    } else {
        // Fallback default berdasar tahun
        const yearStr = targetYear ? String(targetYear) : "";
        if (yearStr) {
            const shortYear = yearStr.slice(-2);
            return keys.find(k => k.includes(shortYear)) || "";
        }
        return keys[0]; 
    }
};
```

### `useMemo` & *Dependencies*
Pembentukan matriks data (`data[k.id] = { luas, prediksi, status }`) dibungkus dalam `useMemo` agar optimal. Sangat penting menyertakan `filters?.year` ke dalam array dependensi `[..., filters?.year]` agar React mere-render peta secara reaktif saat filter diubah.

## 5. Alur Controller
1. `DashboardController` atau `PublicMapController` memanggil Service.
2. `StatusEndemisService->getStatusMatrix3D()`
3. `DataSeranganService->getLuasMatrix3D()` -> (*Melakukan pemangkasan 4 digit MK menjadi 2 digit*)
4. Dikirim via Inertia `render` ke Frontend.
