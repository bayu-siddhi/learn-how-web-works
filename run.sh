#!/usr/bin/env bash
# How Web Works - Start All Servers
set -e

cd "$(dirname "$0")"

if ! command -v php >/dev/null 2>&1; then
    echo "[ERROR] PHP tidak ditemukan di PATH"
    exit 1
fi
if ! command -v node >/dev/null 2>&1; then
    echo "[ERROR] Node.js tidak ditemukan di PATH"
    exit 1
fi

if [ ! -f "database/database.sqlite" ]; then
    echo "[INFO] Database belum ada. Menjalankan php database/init.php ..."
    php database/init.php
fi

echo "[INFO] Menjalankan 2 server..."
echo "  - PHP Stack     : http://localhost:8000"
echo "  - Node.js Stack : http://localhost:3000"

trap 'echo; echo "[INFO] Menghentikan server..."; kill $PHP_PID $NODE_PID 2>/dev/null' EXIT INT TERM

php -S localhost:8000 -t php-app &
PHP_PID=$!

node node-app/server.js &
NODE_PID=$!

wait
