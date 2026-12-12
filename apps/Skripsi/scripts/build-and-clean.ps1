param(
  [switch]$CleanOnly
)

$ErrorActionPreference = 'Stop'
$ReportRoot = Split-Path -Parent $PSScriptRoot
$MainTex = Join-Path $ReportRoot 'main.tex'

if (-not (Test-Path $MainTex)) {
  Write-Error "main.tex not found at $MainTex"
  exit 1
}

# 1. Remove all temporary LaTeX build artifacts
function Remove-LatexTempFiles {
  $TempExtensions = @(
    '*.aux', '*.log', '*.out', '*.toc', '*.lof', '*.lot', '*.lol',
    '*.bbl', '*.blg', '*.fls', '*.fdb_latexmk', '*.synctex.gz',
    '*.synctex(busy)', '*.nav', '*.snm', '*.vrb', '*.bcf', '*.run.xml', '*.xdv'
  )
  foreach ($ext in $TempExtensions) {
    Get-ChildItem -Path $ReportRoot -Filter $ext -File -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
      Remove-Item -Path $_.FullName -Force -ErrorAction SilentlyContinue
      Write-Output "[Clean-Temp] Removed temporary artifact: $($_.FullName)"
    }
  }
}

Remove-LatexTempFiles

if (-not $CleanOnly) {
  $Xelatex = Get-Command xelatex -ErrorAction SilentlyContinue
  if ($null -eq $Xelatex -and (Test-Path "$env:LOCALAPPDATA\Programs\MiKTeX\miktex\bin\x64\xelatex.exe")) {
    $env:PATH = "$env:LOCALAPPDATA\Programs\MiKTeX\miktex\bin\x64;" + $env:PATH
    $Xelatex = Get-Command xelatex -ErrorAction SilentlyContinue
  }
  if ($null -ne $Xelatex) {
    Push-Location $ReportRoot
    try {
      xelatex -interaction=nonstopmode main.tex
      biber main
      xelatex -interaction=nonstopmode main.tex
      xelatex -interaction=nonstopmode main.tex
      $SrcPdf = Join-Path $ReportRoot 'main.pdf'
      $DstPdf = Join-Path $ReportRoot 'arsip_word\[1] Revisi Aktif.pdf'
      if (Test-Path $SrcPdf) {
        Copy-Item -Path $SrcPdf -Destination $DstPdf -Force
      }
    } finally {
      Remove-LatexTempFiles
      Pop-Location
    }
  } else {
    Write-Output "[Info] xelatex not found in PATH; skipped PDF compilation and completed hygiene cleanup."
  }
}
