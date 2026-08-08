@echo off
title How Web Works - Start All Servers
setlocal

where php >nul 2>nul || (echo [ERROR] PHP tidak ditemukan di PATH & pause & exit /b 1)
where node >nul 2>nul || (echo [ERROR] Node.js tidak ditemukan di PATH & pause & exit /b 1)

rem Cek port 8000 & 3000
netstat -ano | findstr /r /c:":8000 .*LISTENING" >nul 2>nul
if not errorlevel 1 (
    echo [ERROR] Port 8000 sudah dipakai. Server PHP lain sedang berjalan?
    pause
    exit /b 1
)
netstat -ano | findstr /r /c:":3000 .*LISTENING" >nul 2>nul
if not errorlevel 1 (
    echo [ERROR] Port 3000 sudah dipakai. Server Node.js lain sedang berjalan?
    pause
    exit /b 1
)

if not exist "%~dp0database\database.sqlite" (
    echo [INFO] Database belum ada. Menjalankan php database/init.php ...
    php "%~dp0database\init.php"
)

echo [INFO] Membuka 2 server...
echo   - PHP Stack     : http://localhost:8000
echo   - Node.js Stack : http://localhost:3000

start "PHP Server :8000" /D "%~dp0" cmd /k "php -S localhost:8000 -t php-app"
start "Node.js Server :3000" /D "%~dp0" cmd /k "node node-app\server.js"

echo [INFO] Selesai. Tutup window server untuk menghentikannya.
pause
