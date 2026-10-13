---
trigger: always_on
description: Consult the graphify knowledge graph at graphify-out/ for codebase and architecture questions.
---

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- **Fase Penelusuran (Wajib):** Sebelum eksekusi atau modifikasi kode, selalu gunakan `graphify query "<pertanyaan/komponen>"` (CLI) atau `query_graph` (MCP) terlebih dahulu untuk langsung menuju titik yang terhubung. Gunakan `graphify path "<A>" "<B>"` / `shortest_path` untuk melihat relasi dependensi dan `graphify explain "<concept>"` / `get_node` untuk fokus subgraf suatu komponen.
- Jika `graphify-out/wiki/index.md` ada, navigasi wiki tersebut untuk pemahaman menyeluruh sebelum membaca file mentah secara manual.
- Baca `graphify-out/GRAPH_REPORT.md` hanya untuk arsitektur tingkat tinggi ketika query/path/explain belum cukup.
- Setelah memodifikasi file kode dalam sesi, selalu jalankan `graphify update .` untuk memperbarui knowledge graph (AST-only, tanpa biaya API).
