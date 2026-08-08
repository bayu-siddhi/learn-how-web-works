# Level 3 — Backend & Database

Di balik tampilan website yang indah, ada **otak** (Backend) dan **gudang penyimpanan** (Database) yang bekerja tanpa henti.

---

## 1. Backend (Server-Side Code)

* **Perannya:** Otak dari aplikasi web. Backend bertugas:
  1. Menerima HTTP request dari browser.
  2. Memvalidasi input (memastikan data yang masuk benar dan lengkap).
  3. Berkomunikasi dengan database (mengambil / menyimpan / mengubah data).
  4. Menyusun response untuk dikirim kembali ke browser.
* **Di mana ia berjalan:** Bukan di perangkat pengguna, melainkan di **server**. Karena itu ia tidak terlihat oleh pengguna.
* **Teknologi dalam project ini:**
  * **PHP** — semua logika ada di file `.php` di folder `php-app/` (contoh: `php-app/ssr/products.php`, `php-app/api/products.php`).
  * **Node.js** — semua logika ada di `node-app/server.js`, modul `node-app/ssr/products.js`, dan handler API di `node-app/api/`.

### Contoh Backend: Query Database di PHP
File `php-app/ssr/products.php` (baris 10-13) meminta data dari database:
```php
$db = new PDO('sqlite:' . $dbPath);
$stmt = $db->query("SELECT * FROM products ORDER BY id DESC");
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);
```

### Contoh Backend: Query Database di Node.js
Node.js sejak versi 22.5 punya driver SQLite bawaan (`node:sqlite`) — tanpa perlu menginstal apa pun. Di `node-app/api/db.js`:
```js
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('database/database.sqlite');
const products = db.prepare('SELECT * FROM products ORDER BY id DESC').all();
```
Ini menunjukkan satu hal penting: **bahasa backend bisa beda-beda, tetapi semuanya mengakses database yang sama** (`database/database.sqlite`).

## 2. Database (SQLite)

* **Perannya:** Gudang penyimpanan data yang aman, terstruktur, dan **permanen** (data tidak hilang meskipun komputer/server dimatikan).
* **Konsep penting — data disimpan dalam bentuk Tabel:**
  * Tabel diibaratkan spreadsheet dengan baris (record) dan kolom (field).
  * Di project ini, tabelnya bernama `products` dengan kolom: `id`, `name`, `price`, `description`, `stock`, `created_at`.

| id | name | price | description | stock |
|----|------|-------|-------------|-------|
| 1 | Laptop ASUS VivoBook | 8500000 | Laptop ringan untuk kerja | 15 |
| 2 | Keyboard Mechanical | 750000 | Keyboard mekanik Cherry MX | 25 |
| 3 | Mouse Logitech MX | 450000 | Mouse wireless ergonomic | 40 |

* **SQLite:** Database **file tunggal** yang sangat ringan, tanpa perlu menginstal server database terpisah — sangat cocok untuk pembelajaran. Buka `database/database.sqlite` dan lihat filenya hanya satu.
* **Bahasa untuk berkomunikasi dengan database:** SQL (Structured Query Language). Perintah SQL sering disebut juga **query** — artinya "pertanyaan". Kamu *bertanya* ke database: "tolong ambilkan produk", database menjawab dengan datanya. Contoh sederhana:
  ```sql
  SELECT * FROM products;                    -- ambil semua produk
  SELECT name, price FROM products;          -- ambil kolom tertentu saja
  INSERT INTO products (name, price) VALUES ('TV', 2000000);  -- tambah produk
  ```
* **Perbandingan:** SQLite cocok untuk belajar/ukuran kecil; sistem produksi besar biasanya memakai MySQL, PostgreSQL, atau SQL Server (lebih kuat untuk banyak pengguna).

## 3. Alur Data (Data Flow)

```text
  Browser ──(HTTP Request)──> Backend ──(SQL Query)──> Database
                                                            │
  Browser <──(HTTP Response)── Backend <──(Data Array)──────┘
```

**Langkah demi langkah:**
1. Browser meminta halaman produk (`GET /ssr/products.php`).
2. Backend (PHP) menerima permintaan.
3. Backend mengirim perintah SQL ke database: `SELECT * FROM products`.
4. Database menjalankan query dan mengembalikan **array data** produk.
5. Backend mengolah data (misalnya memasukkan ke template HTML).
6. Backend mengirimkan hasil akhir (HTML atau JSON) sebagai HTTP Response.
7. Browser menampilkannya.

## 4. Cara Membuat Database (Skrip Inisialisasi)

Database di project ini dibuat dan diisi data awal lewat `database/init.php`:
```bash
php database/init.php
```
Skrip ini membuat tabel `products` dan mengisi 5 produk sampel. Setiap kali kamu menjalankan ulang, data awal akan **di-seed** (ditanam/diisi ulang dari awal) — bagus untuk eksperimen tanpa takut merusak data.

## 5. Coba Sendiri (Praktik)

1. Buka **http://localhost:8000/ssr/products.php** → halaman berisi produk dari database.
2. Buka **http://localhost:8000/api/products.php** → kamu melihat data mentah JSON yang sama, diambil langsung dari database.
3. Buka **http://localhost:3000/api/products** → data yang sama, tapi diambil via Node.js.
4. Ubah data lewat form **http://localhost:8000/ssr/add-product.php**, lalu refresh halaman produk — perubahan tersimpan permanen di database.

---

## Ringkasan

| Komponen | Peran | Di Project Ini |
|----------|-------|----------------|
| **Backend** | Otak: terima request, validasi, akses DB, susun response | `php-app/*.php`, `node-app/server.js` + `node-app/api/` |
| **Database** | Gudang: simpan data permanen & terstruktur | `database/database.sqlite` |
| **SQL** | Bahasa komunikasi ke database | Query `SELECT` / `INSERT` di semua modul |

## Pesan untuk PM

- "Backend error" artinya logika server bermasalah, bukan tampilan.
- "Database down" artinya server tidak bisa mengakses gudang data — biasanya berdampak ke seluruh fitur.
- "Query lambat" artinya proses pencarian data kurang efisien (belum di-index) — ini isu performa, bukan isu tampilan.

Memisahkan tiga hal ini dalam laporan bug akan mempercepat developer menemukan akar masalah.
