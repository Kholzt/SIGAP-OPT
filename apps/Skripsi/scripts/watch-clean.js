const { spawn } = require('child_process');
const path = require('path');

const reportRoot = path.resolve(__dirname, '..');
const scriptPath = path.join(__dirname, 'build-and-clean.ps1');

console.log(`[Watch-Clean] Memantau perubahan file di: ${reportRoot}`);
console.log('[Watch-Clean] Setiap file .tex disimpan, artefak sementara LaTeX akan otomatis dibersihkan.');

let debounceTimer = null;

function runClean() {
  const ps = spawn('powershell.exe', [
    '-NoProfile',
    '-ExecutionPolicy',
    'Bypass',
    '-File',
    scriptPath,
    '-CleanOnly'
  ], {
    cwd: reportRoot,
    stdio: 'inherit'
  });

  ps.on('close', (code) => {
    if (code === 0) {
      console.log(`[Watch-Clean] Selesai pembersihan pada ${new Date().toLocaleTimeString()}.\n`);
    }
  });
}

const fs = require('fs');
fs.watch(reportRoot, { recursive: true }, (eventType, filename) => {
  if (!filename) return;
  if (filename.endsWith('.tex')) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      console.log(`[Watch-Clean] Terdeteksi perubahan pada: ${filename}`);
      runClean();
    }, 500);
  }
});

runClean();
