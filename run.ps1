# How Web Works - Start All Servers (PowerShell)
$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

if (-not (Get-Command php -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] PHP tidak ditemukan di PATH" -ForegroundColor Red
    exit 1
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Node.js tidak ditemukan di PATH" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path "database\database.sqlite")) {
    Write-Host "[INFO] Database belum ada. Menjalankan php database/init.php ..."
    php database\init.php
}

Write-Host "[INFO] Menjalankan 2 server..."
Write-Host "  - PHP Stack     : http://localhost:8000" -ForegroundColor Cyan
Write-Host "  - Node.js Stack : http://localhost:3000" -ForegroundColor Cyan

Start-Process cmd -ArgumentList "/k", "cd /d `"$PSScriptRoot`" && php -S localhost:8000 -t php-app" -WindowStyle Normal
Start-Process cmd -ArgumentList "/k", "cd /d `"$PSScriptRoot`" && node node-app\server.js" -WindowStyle Normal

Write-Host ""
Write-Host "[INFO] Dua window server terbuka. Tekan Enter untuk keluar (server tetap berjalan)." -ForegroundColor Yellow
Read-Host
