# Level 6 — API, REST API, dan JSON (Dijelaskan dari Nol)

> Materi ini ditulis untuk pembaca yang **belum pernah tahu apa pun soal IT**. Tidak ada istilah teknis yang dipakai tanpa dijelaskan dulu. Baca pelan-pelan dari atas, setiap bagian dibangun dari bagian sebelumnya.

---

## 0. Mulai dari Bayangan Paling Sederhana

Bayangkan kamu sedang di **restoran**:

- Kamu duduk, lalu **memanggil pelayan** untuk memesan makanan.
- Pelayan mencatat pesananmu, masuk ke **dapur**, menyampaikannya ke koki.
- Koki memasak menggunakan bahan dari **gudang penyimpanan**.
- Pelayan membawa makanan matang dan meletakkannya di mejamu.

Sekarang, ganti perannya dengan istilah dunia web:

| Di Restoran | Di Dunia Web |
|-------------|--------------|
| Kamu (pengunjung) | **Browser / aplikasi** (pihak yang meminta) |
| Pelayan | **API** (perantara / kurir) |
| Koki | **Backend** (otak yang memproses) |
| Gudang penyimpanan | **Database** (tempat data disimpan) |
| Makanan jadi | **Response** (jawaban server) |

**Poin terpenting:** Kamu (aplikasi) **tidak pernah langsung masuk ke dapur (database)**. Kamu selalu lewat pelayan (API). Ini penting untuk keamanan dan keteraturan.

---

## 1. Apa itu API?

**API = Application Programming Interface.**

Terjemahan sederhananya: **"perantara resmi"** atau **"pintu gerbang"** yang menghubungkan satu aplikasi dengan aplikasi/server lain.

API itu bukan database, bukan juga file, bukan juga sebuah halaman web. API adalah **aturan + pintu** yang disepakati dua pihak untuk bertukar data.

### Kenapa perlu perantara?

1. **Database tidak boleh diakses langsung.** Jika sembarang orang bisa masuk ke database, mereka bisa mencuri, menghapus, atau mengacaukan semua data. API bertindak seperti resepsionis yang hanya melayani permintaan yang sah.
2. **Bahasa bisa berbeda-beda.** Satu server bisa berbicara dengan aplikasi website, aplikasi HP, aplikasi kasir — semuanya dengan bahasa yang sama melalui API.
3. **Dipakai berulang-ulang.** Satu API yang dibuat sekali bisa dipakai oleh banyak aplikasi.

### Cara paling gampang melihat API

Di project ini ada halaman yang isinya murni data (bukan tampilan): buka **http://localhost:3000/api/products** di browser.

Yang kamu lihat adalah data mentah produk dalam format JSON — **itulah output API**. Perhatikan: tidak ada hiasan, tidak ada tombol, tidak ada gambar. Hanya data. Tampilan cantiknya dibuat oleh aplikasi lain (frontend) nanti.

---

## 2. Cara Kerja API (Langkah demi Langkah)

Saat frontend (browser) memanggil API `/api/products`, ini yang terjadi:

```text
Langkah 1:  Browser   ──(saya minta data produk)──>   API
Langkah 2:  API       ──(tolong ambilkan produk)──>   Database
Langkah 3:  Database  ──(ini data produknya)──────>   API
Langkah 4:  API       ──(ini data produknya, JSON)─>  Browser
Langkah 5:  Browser   ──(data diterima, ditampilkan)
```

Diuraikan:

1. **Browser mengirim permintaan** ke alamat API (disebut **endpoint**), misalnya `GET /api/products`.
2. **API menerima permintaan** dan mengecek: alamatnya benar? metode yang diminta boleh? datanya lengkap?
3. **API menyuruh backend** mengambil data dari database.
4. **Database mengembalikan data** (misalnya daftar produk) ke API.
5. **API membungkus data menjadi JSON** dan mengirimkannya kembali ke browser.
6. **Browser menerima JSON**, lalu frontend menampilkannya sebagai halaman produk yang rapi.

**Intinya:** API itu seperti jasa kurir. Kamu pesan lewat kurir, kurir ambil di gudang, kurir antar ke rumahmu. Kamu tidak perlu tahu gudangnya di mana dan bagaimana barang disimpan.

---

## 3. Apa itu JSON?

**JSON = JavaScript Object Notation** — tapi jangan tertipu namanya. Meskipun namanya "JavaScript", JSON **dibaca oleh semua bahasa pemrograman** (PHP, JavaScript, Python, Java, dsb). Itulah mengapa JSON dipilih: **bahasa universal untuk pertukaran data.**

### Bentuk JSON — Aturan Cuma 2

Aturan JSON sangat sederhana, hanya dua bentuk:

**Bentuk 1 — Satu objek** (dibungkus kurung kurawal `{ }`):
```json
{
  "name": "Laptop ASUS VivoBook",
  "price": 8500000,
  "stock": 15
}
```

**Bentuk 2 — Kumpulan objek** (dibungkus kurung siku `[ ]`):
```json
[
  { "name": "Laptop ASUS VivoBook", "price": 8500000, "stock": 15 },
  { "name": "Keyboard Mechanical", "price": 750000, "stock": 25 }
]
```

### Isi JSON: "kunci" dan "nilai"

Setiap data di JSON berupa pasangan **kunci (key) dan nilai (value)**, ditulis `"kunci": nilai`, dipisah koma antar-pasangan.

```json
{
  "name": "Laptop ASUS VivoBook",
  "price": 8500000,
  "stock": 15
}
```

- `"name"` adalah kunci (nama kolom data).
- `"Laptop ASUS VivoBook"` adalah nilainya.

### Tipe-tipe nilai di JSON

| Tipe | Contoh Nilai | Penjelasan |
|------|--------------|------------|
| Teks (string) | `"Laptop ASUS"` | Harus diapit tanda kutip `"..."` |
| Angka (number) | `8500000` | Tanpa tanda kutip |
| Benar/Salah (boolean) | `true` atau `false` | Tanpa tanda kutip |
| Kumpulan (array) | `[1, 2, 3]` | Dibungkus `[ ]` |
| Objek lain | `{ "nama": "..." }` | Dibungkus `{ }` |

### Contoh JSON nyata dari project ini

Buka **http://localhost:3000/api/products** — server mengembalikan array berisi semua produk:
```json
[
  {
    "id": 1,
    "name": "Laptop ASUS VivoBook",
    "price": 8500000,
    "description": "Laptop ringan untuk kerja sehari-hari.",
    "stock": 15,
    "created_at": "2026-08-08 03:39:35"
  }
]
```

### Kenapa data lewat JSON, bukan lewat halaman HTML?

Karena **HTML adalah tampilan, JSON adalah data**. Bedanya seperti foto makanan yang sudah jadi (HTML) vs resep bahan-bahannya (JSON):
- Jika server mengirim HTML, aplikasi tinggal menampilkan apa adanya — tapi tidak bisa diolah bebas.
- Jika server mengirim JSON, aplikasi **bebas menentukan sendiri** bagaimana menampilkannya: di halaman web, di aplikasi HP, di grafik, di tabel — sesuka hati.

---

## 4. Apa itu REST API?

**REST API** adalah API yang mengikuti seperangkat aturan baku yang bernama **REST** (Representational State Transfer).

Bayangkan REST sebagai **tata tertib restoran**: ada aturan cara memesan, aturan menu, aturan cara pelayan melayani. Jika semua orang mengikuti tata tertib yang sama, komunikasi jadi rapi dan bisa diprediksi. REST API melakukan hal yang sama untuk dunia web.

### Aturan REST yang penting (ada 3)

**Aturan 1 — Memakai "kata kerja" HTTP (method).**
Setiap permintaan harus menyebutkan *maksudnya* lewat salah satu kata kerja standar:

| Method | Artinya | Contoh Penggunaan |
|--------|---------|-------------------|
| `GET` | **Ambil** data | Melihat daftar produk |
| `POST` | **Kirim/Tambah** data baru | Menambah produk baru |
| `PUT` / `PATCH` | **Ubah** data | Mengubah harga produk |
| `DELETE` | **Hapus** data | Menghapus produk |

**Aturan 2 — URL mengarah ke "sumber daya" (benda nyata).**
Alamat API menunjuk ke benda yang diperlakukan, bukan ke aksi. Contoh:
- `GET /api/products` → ambil daftar produk (benda: products).
- `POST /api/products` → tambah produk.

Bandingkan dengan gaya yang bukan REST: URL seperti `/api/getProductsData` atau `/api/doAction` — menunjuk aksi, bukan benda. REST memakai kata benda (`products`).

**Aturan 3 — Balasan memakai status code HTTP.**
Server memberi tahu hasilnya lewat kode 3 digit (dijelaskan di Level 2):
- `200 OK` → sukses ambil data.
- `201 Created` → sukses tambah data baru.
- `400 Bad Request` → permintaan salah/data tidak lengkap.
- `404 Not Found` → alamat tidak ada.
- `500 Internal Server Error` → server bermasalah.

### Contoh REST API nyata di project ini

Di `php-app/api/products.php`, backend membedakan maksud request berdasarkan method:

```php
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // AMBIL semua produk → balas 200 + JSON
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($products);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // TAMBAH produk baru
    if (!$input || empty($input['name']) || empty($input['price'])) {
        http_response_code(400);   // data tidak lengkap
        echo json_encode(['error' => 'Data tidak lengkap']);
        exit;
    }
    http_response_code(201);       // sukses dibuat
    echo json_encode(['message' => 'Produk berhasil ditambahkan via PHP API']);
}
```

Perhatikan pola REST-nya: alamat sama (`products.php`), method berbeda → hasil berbeda.

### Endpoint REST yang tersedia di project ini

| Endpoint | Method | Fungsi |
|----------|--------|--------|
| `http://localhost:8000/api/products.php` | GET | Ambil semua produk (PHP) |
| `http://localhost:8000/api/products.php` | POST | Tambah produk baru (PHP) |
| `http://localhost:8000/api/simulate.php?wait=5` | GET | Ambil produk dengan delay simulasi (PHP) |
| `http://localhost:3000/api/products` | GET | Ambil semua produk (Node.js) |
| `http://localhost:3000/api/products` | POST | Tambah produk baru (Node.js) |
| `http://localhost:3000/simulate-api?wait=5` | GET | Ambil produk dengan delay simulasi (Node.js) |

---

## 5. Bagaimana Aplikasi Memakai API? (fetch)

Browser tidak mengetik URL secara manual — ia memakai perintah JavaScript bernama `fetch()` untuk "menelpon" API. Contoh dari `php-app/csr/app.js`:

```js
const response = await fetch('/api/products.php');  // 1. telpon API, minta data
const products = await response.json();        // 2. baca balasan, ubah dari JSON jadi data
// 3. sekarang data "products" siap ditampilkan
```

Di versi Node.js (`node-app/csr/app.js`) hanya beda alamatnya:
```js
const response = await fetch('/api/products');
const products = await response.json();
```

**Artinya:** frontend "bertanya" ke API, API "menjawab" dengan JSON, frontend mengubah JSON menjadi tampilan. Itu alur **CSR** yang dijelaskan di Level 5.

---

## 6. API Dipakai Di Mana Saja dalam Kehidupan Nyata?

API bukan teori — kamu memakai API hampir setiap hari:

1. **Aplikasi belanja online:** memanggil API toko untuk menampilkan produk, keranjang, dan pesanan.
2. **Aplikasi ojek online:** memanggil API peta (Google Maps) dan API pembayaran.
3. **Login dengan Google/Facebook:** aplikasi memanggil API Google untuk memverifikasi akunmu.
4. **Pembayaran online (Midtrans, Xendit, PayPal):** toko memanggil API penyedia pembayaran.
5. **Cuaca, berita, mata uang:** aplikasi menarik data dari API penyedia informasi.
6. **Website + aplikasi HP pada satu bisnis:** keduanya memakai API backend yang sama — data satu sumber, tampilan dua aplikasi.

---

## Ringkasan dalam 4 Kalimat

1. **API** = perantara/pintu resmi yang menghubungkan aplikasi dengan server, jadi aplikasi tidak menyentuh database langsung.
2. **Endpoint** = alamat URL tempat API dipanggil (contoh: `/api/products`).
3. **JSON** = bahasa universal pertukaran data — teks berisi pasangan "kunci: nilai".
4. **REST API** = API yang memakai aturan baku: method HTTP (GET/POST/PUT/DELETE) + URL sumber daya + status code.

| Konsep | Satu Kalimat Gampangnya |
|--------|-------------------------|
| **API** | Pelayan restoran yang membawakan pesananmu dari dapur. |
| **Endpoint** | Nomor meja / alamat tempat pelayan harus dihubungi. |
| **JSON** | Makanan jadi yang dibungkus rapi dan siap disantap semua orang. |
| **REST** | Tata tertib restoran agar semua pelanggan dilayani dengan cara yang sama. |
| **fetch()** | Cara aplikasi memanggil pelayan (API) lewat JavaScript. |

## Latihan Praktik (Tanpa Menulis Kode)

1. Buka **http://localhost:3000/api/products** — amati JSON mentahnya.
2. Buka **http://localhost:3000/csr/** lalu buka **F12 → Network** — lihat request `/api/products` dan balasannya di tab **Response**.
3. Coba tambah produk via **http://localhost:8000/ssr/add-product.php** (atau versi Node.js: **http://localhost:3000/ssr/add-product**), lalu buka lagi `/api/products` — produk baru muncul. Data yang sama, dibaca API PHP dan API Node.js dari database yang sama.
4. Ubah alamat `/api/products` menjadi `/api/tidakada` di browser — perhatikan error yang muncul (server tidak punya endpoint itu).

## Pesan untuk PM

- **API = kontrak data.** Sebelum tim coding, sepakati dulu: endpoint apa, data apa yang masuk, data apa yang keluar, dan siapa yang boleh akses. Kesepakatan ini disebut juga **API contract**.
- **"API down" bukan berarti tampilan rusak** — berarti jembatan datanya terganggu, dan semua aplikasi yang bergantung padanya (web, mobile, integrasi) ikut terdampak.
- **Satu API bisa melayani banyak aplikasi** — inilah alasan arsitektur berbasis API lebih murah dalam jangka panjang: backend dibangun sekali, dipakai banyak frontend.
