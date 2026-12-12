"""Build main.docx from main.tex chapters using Pandoc + Citeproc with Polije template."""

import shutil
import subprocess
import sys
from pathlib import Path

REPORT_DIR = Path(__file__).resolve().parent.parent
ARSIP_DIR = REPORT_DIR / "arsip_word"


def main() -> None:
    input_files = [
        "config/macros.tex",
        "chapters/bab1-pendahuluan.tex",
        "chapters/bab2-tinjauan-pustaka.tex",
        "chapters/bab3-metodologi.tex",
    ]
    out_docx = REPORT_DIR / "main.docx"
    out_arsip = ARSIP_DIR / "[1] Revisi Aktif.docx"
    ref_template = ARSIP_DIR / "TEMPLATE.docx"
    bib_file = REPORT_DIR / "referensi.bib"
    csl_file = REPORT_DIR / "apa.csl"

    cmd = [
        "pandoc",
        *input_files,
        "-o",
        str(out_docx),
        f"--reference-doc={ref_template}",
        f"--bibliography={bib_file}",
        f"--csl={csl_file}",
        "--citeproc",
        "-M",
        "link-citations=true",
        "-M",
        "lang=id-ID",
    ]
    res = subprocess.run(cmd, cwd=str(REPORT_DIR), capture_output=True, text=True)
    if res.returncode != 0:
        print("[ERROR] Pandoc failed:", res.stderr[-1500:])
        sys.exit(res.returncode)

    if out_docx.exists() and ARSIP_DIR.exists():
        shutil.copy2(out_docx, out_arsip)
    print(f"[BERHASIL] Word DOCX terbit: {out_docx} ({out_docx.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
