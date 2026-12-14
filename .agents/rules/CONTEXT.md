# Project Context & Hub Router (SSOT)

Dokumen ini adalah **Hub Router** proyek SIGAP-TANI. Untuk menghemat token, detail teknis dan log aktivitas setiap modul diisolasi di `CONTEXT.md` masing-masing modul, sedangkan arsip log sesi lama disimpan di [`docs/CONTEXT_LOG_ARCHIVE.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/CONTEXT_LOG_ARCHIVE.md).

> [!IMPORTANT]
> **ATURAN ISOLASI MODUL & LOKASI DOKUMEN (WAJIB):**
> - **Modul Web (`apps/web`) — Kode Sesi: `eb42bd92-8e62-4406-89d0-949558ce7dec`:**
>   Seluruh plan (`apps/web/docs/superpowers/plans/`), spec (`apps/web/docs/specs/`), walkthrough (`apps/web/docs/superpowers/walkthroughs/`), kode, dan pencarian informasi Web wajib berada di dalam `apps/web`. Rujuk & perbarui [`apps/web/.agents/rules/CONTEXT.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/web/.agents/rules/CONTEXT.md).
> - **Modul Skripsi (`apps/Skripsi`) — Kode Sesi: `5edf8ceb-1d83-4ad8-9be6-fab05fb6dd59`:**
>   Seluruh plan (`apps/Skripsi/docs/superpowers/plans/`), spec, walkthrough (`apps/Skripsi/docs/superpowers/walkthroughs/`), naskah, dan pencarian informasi Skripsi wajib berada di dalam `apps/Skripsi`. Rujuk & perbarui [`apps/Skripsi/.agents/rules/CONTEXT.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/Skripsi/.agents/rules/CONTEXT.md).
> - **Modul Machine Learning (`apps/ml`) — Kode Sesi: `4073674a-f01a-44e3-aac1-d8d7640b45ac`:**
>   Seluruh plan (`apps/ml/docs/superpowers/plans/`), tech spec (`apps/ml/docs/specs/`), walkthrough (`apps/ml/docs/superpowers/walkthroughs/`), kode/notebook, dan pencarian informasi ML wajib berada di dalam `apps/ml`. Rujukan metodologi penelitian boleh membaca `apps/Skripsi/chapters/`. Rujuk & perbarui [`apps/ml/.agents/rules/CONTEXT.md`](file:///d:/Projek/2026-07/SIGAP-TANI/apps/ml/.agents/rules/CONTEXT.md).

---

## 🛠 Tech Stack Ringkas
- **Web (`apps/web`):** Laravel 11 (PHP 8.2+), React 18 + Inertia.js, Tailwind CSS v4, Leaflet GIS, MySQL 8.x.
- **ML (`apps/ml`):** Python 3.10+, FastAPI, Scikit-learn (Random Forest Regressor), Pandas, PyMySQL, Joblib.
- **Skripsi (`apps/Skripsi`):** LaTeX (XeLaTeX, `biblatex + biber`), Pandoc DOCX (`TEMPLATE.docx`).

---

## 🏗 Aturan Lintas Modul
1. **Service Pattern:** Query DB, kalkulasi, dan integrasi eksternal wajib di Service (`apps/web/app/Services/` atau `apps/ml/src/`), bukan di Controller/Router.
2. **UI Web:** Mengacu ke `docs/DESIGN.md` (Adminator, `rounded-md` untuk input/tombol, `rounded-lg` untuk card/modal/peta, sub-komponen di `partials/`).
3. **Plan & Walkthrough:** Penamaan wajib `YYYY-MM-DD-HHMM-<topik>.md` dan `YYYY-MM-DD-HHMM-<topik>-walkthrough.md` di folder modul terkait, disertai diff *before/after* saat mengubah teks/konfigurasi.
4. **Graphify:** Gunakan `graphify query/path/explain` sebelum modifikasi besar, dan `graphify update .` setelah perubahan struktural.
5. **Arsip & Panduan Lain:**
   - Arsip log sesi 1–17: [`docs/CONTEXT_LOG_ARCHIVE.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/CONTEXT_LOG_ARCHIVE.md)
   - Panduan E2E Playwright (dipindah sementara dari `.agents/rules/`): [`docs/playwright_testing.md`](file:///d:/Projek/2026-07/SIGAP-TANI/docs/playwright_testing.md)
