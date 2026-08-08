# How Web Works — Website Edukasi Cara Kerja Website dari Nol

Project website edukatif interaktif ini dirancang khusus untuk pemula dan **IT Project Manager** agar memahami bagaimana teknologi website bekerja dari ujung ke ujung (End-to-End).

Untuk mendemonstrasikan perbedaan mendasar arsitektur website, **PHP** dan **Node.js** masing-masing memiliki contoh modul **Server-Side Rendering (SSR)** dan **Client-Side Rendering (CSR)** yang berdiri sendiri dan interaktif.

---

## 🎯 Tujuan Pembelajaran

Setelah menyelesaikan modul pembelajaran ini, kamu akan memahami:
1. Apa yang terjadi ketika seseorang mengetik URL di browser.
2. Peran **Browser**, **Web Server**, **Backend**, dan **Database**.
3. Perbedaan **HTTP Request** dan **HTTP Response** (`GET`, `POST`, status code `200`, `404`, `500`).
4. Perbedaan nyata **Server-Side Rendering (SSR)** dan **Client-Side Rendering (CSR)** di PHP maupun Node.js.
5. Bagaimana **REST API** bekerja dan cara membaca format data **JSON**.
6. Bagaimana data mengalir dari **Browser → Backend → Database → Backend → Browser**.
7. Apa itu arsitektur **Monolith**.
8. Perspektif nyata IT Project Manager saat berkomunikasi dengan developer.

---

## 🏗️ Struktur Folder Project

Project ini menggunakan **teknologi native / minimal** tanpa framework berat atau `npm install` yang rumit agar alur kerjanya transparan dan mudah dipelajari:

```text
belajar-website/
├── README.md                   # Dokumentasi Utama & Panduan Belajar Lengkap
├── run.bat                     # Jalankan semua server sekaligus (Windows CMD)
├── run.ps1                     # Jalankan semua server sekaligus (Windows PowerShell)
├── run.sh                      # Jalankan semua server sekaligus (Linux/macOS/Git Bash)
├── database/
│   ├── init.php                # Skrip Inisialisasi Database SQLite & Seed Data
│   └── database.sqlite         # File Database SQLite bersama
│
├── php-app/                    # Dijalankan di Port 8000
│   ├── index.php               # Halaman Utama (Home & Navigasi Modul PHP)
│   ├── assets/
│   │   └── style.css           # CSS bersama (warna tema via CSS variables)
│   ├── api/
│   │   ├── products.php        # REST API Endpoint PHP (JSON Provider)
│   │   └── simulate.php        # API Simulasi Request (delay opsional via ?wait=)
│   ├── ssr/
│   │   ├── products.php        # Halaman Produk (PHP Server-Side Rendering)
│   │   └── add-product.php     # Form Tambah Produk (HTTP POST Handling)
│   ├── csr/
│   │   ├── index.html          # Dashboard SPA (Client-Side Rendering HTML/JS)
│   │   └── app.js              # Frontend JS (Fetch ke PHP API & DOM Render)
│   └── hybrid/
│       └── index.php           # Contoh Hybrid (HTML Render Server + Fetch API)
│
├── node-app/                   # Dijalankan di Port 3000
│   ├── server.js               # Web Server Native Node.js (Routing SSR, CSR, API, & Simulasi)
│   ├── api/
│   │   ├── db.js               # Akses Database SQLite (node:sqlite, bawaan Node.js)
│   │   ├── products.js         # Handler REST API — GET/POST /api/products
│   │   └── simulate.js         # Handler API Simulasi — GET /simulate-api?wait=
│   ├── assets/
│   │   └── style.css           # CSS bersama (tema hijau Node.js)
│   ├── home/
│   │   └── index.html          # Halaman Utama Node.js (Simulasi Request via /simulate-api)
│   ├── ssr/
│   │   ├── products.js         # Renderer HTML Server-Side di Node.js (digabung di server.js)
│   │   └── add-product.js      # Renderer Form Tambah Produk (HTTP POST Handling)
│   ├── hybrid/
│   │   └── index.js            # Renderer Hybrid (HTML Render Server + Fetch API)
│   └── csr/
│       ├── index.html          # Dashboard SPA (HTML)
│       └── app.js              # Frontend JS (Fetch ke Node.js API)
│
├── tests/
│   ├── app.test.js             # Test integrasi kedua stack (node:test, tanpa dependency)
│   └── helpers.js              # Helper spawn server & setup/cleanup database test
│
└── docs/
    ├── levels/                 # Modul Belajar Bertahap Level 1 - Level 8
    ├── glossary.md             # Kamus Istilah Teknis Lengkap untuk PM
    └── pm-scenarios.md         # Skenario Nyata Percakapan PM & Developer
```

---

## 🚀 Cara Menjalankan Project Secara Lokal

Asumsi: Komputer kamu sudah ter-install **PHP** dan **Node.js**. Tidak perlu `npm install` atau `composer install`.

Ada dua cara: **pakai script `run`** (cepat, menjalankan semua server sekaligus) atau **manual** (satu per satu, untuk melihat prosesnya).

---

### Cara A: Jalankan Semua Server Sekaligus (Script `run`)

Script `run` akan otomatis:
1. Memeriksa PHP & Node.js sudah terinstall.
2. Memeriksa port `8000` dan `3000` (gagal dengan pesan jelas jika sudah terpakai).
3. Membuat database jika belum ada (`php database/init.php`).
4. Menjalankan **PHP Stack (port 8000)** dan **Node.js Stack (port 3000)** bersamaan.

Pilih sesuai sistem operasi kamu:

**Windows — CMD:**
```bat
run.bat
```
**Windows — PowerShell:**
```powershell
.\run.ps1
```
**Linux / macOS / Git Bash:**
```bash
./run.sh
```

> Catatan `run.bat` / `run.ps1`: setiap server dibuka di window cmd terpisah. **Tutup window** tersebut untuk menghentikan server-nya. Server lain di luar project (yang memakai port lain) tidak akan terpengaruh.
>
> Catatan `run.sh`: kedua server berjalan di terminal yang sama. Tekan **Ctrl+C** untuk menghentikan keduanya sekaligus.

Setelah berjalan, akses:
* PHP Stack: **http://localhost:8000**
* Node.js Stack: **http://localhost:3000**

---

### Cara B: Jalankan Manual (Satu per Satu)

Cara ini memperlihatkan proses tiap server secara terpisah — cocok untuk belajar atau debugging.

**Langkah 1: Inisialisasi Database**
Jalankan skrip ini sekali untuk membuat database SQLite dan mengisi 5 produk sampel awal:
```bash
php database/init.php
```

> ⚠️ **Perhatian:** `init.php` **menghapus database lama lalu mengisi ulang** 5 produk sampel. Semua produk yang kamu tambah lewat form/API akan hilang. Hanya jalankan untuk membuat ulang database dari nol.

**Langkah 2: Jalankan PHP Stack (Modul PHP SSR & CSR)**
Buka terminal baru, jalankan server PHP bawaan pada port 8000:
```bash
php -S localhost:8000 -t php-app
```
* Akses PHP Home: **http://localhost:8000**
* Akses PHP SSR Products: **http://localhost:8000/ssr/products.php**
* Akses PHP CSR Dashboard: **http://localhost:8000/csr/index.html**
* Akses PHP API (JSON): **http://localhost:8000/api/products.php**
* Akses PHP Simulasi API: **http://localhost:8000/api/simulate.php?wait=5**
* Akses PHP Hybrid Model: **http://localhost:8000/hybrid/index.php**

**Langkah 3: Jalankan Node.js Stack (Modul Node.js SSR & CSR)**
Buka terminal terpisah, jalankan server Node.js pada port 3000:
```bash
node node-app/server.js
```
* Akses Node.js Home: **http://localhost:3000**
* Akses Node.js SSR Products: **http://localhost:3000/ssr/products**
* Akses Node.js Form POST: **http://localhost:3000/ssr/add-product**
* Akses Node.js Hybrid: **http://localhost:3000/hybrid/**
* Akses Node.js CSR Dashboard: **http://localhost:3000/csr/**
* Akses Node.js API Endpoint: **http://localhost:3000/api/products**
* Akses Node.js Simulasi API: **http://localhost:3000/simulate-api?wait=5** (delay opsional dalam detik, dipakai halaman home)

**Menghentikan:** tekan **Ctrl+C** di masing-masing terminal.

---

## 🧪 Menjalankan Test

Test ditulis dengan **test runner bawaan Node.js (`node:test`)** — tanpa dependency tambahan:

```bash
node --test
```

Suite (`tests/app.test.js`) akan otomatis:
1. Membuat **database test terpisah** (`tests/tmp/test.sqlite`) via `php database/init.php` dengan env `DB_PATH` — database utama tidak disentuh.
2. Menjalankan kedua server di **port test** (`3010` Node & `8010` PHP) — tidak mengganggu server dev di `3000`/`8000`.
3. Menguji semua route, API POST, path traversal, escape XSS, header CORS, delay non-blocking, dan database bersama.
4. Menghentikan server lalu **menghapus database test**.

---

## 📖 Silabus Pembelajaran Bertahap
Kamu bisa membaca teori pembelajaran di folder `docs/levels/`:
1. [Level 1 — Apa itu Website?](docs/levels/level1-apa-itu-website.md)
2. [Level 2 — Request & Response](docs/levels/level2-request-response.md)
3. [Level 3 — Backend & Database](docs/levels/level3-backend-database.md)
4. [Level 4 — Server-Side Rendering](docs/levels/level4-ssr.md)
5. [Level 5 — Client-Side Rendering](docs/levels/level5-csr.md)
6. [Level 6 — API](docs/levels/level6-api.md)
7. [Level 7 — Monolith](docs/levels/level7-monolith.md)
8. [Level 8 — Bagaimana Semuanya Terhubung](docs/levels/level8-arsitektur-utuh.md)

---

## 💡 Bacaan Wajib untuk IT Project Manager
* **Kamus Istilah Teknis:** Baca penjelasannya di [docs/glossary.md](docs/glossary.md).
* **Skenario Percakapan Nyata:** Pahami cara berdiskusi dengan developer di [docs/pm-scenarios.md](docs/pm-scenarios.md).
