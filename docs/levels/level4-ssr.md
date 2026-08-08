# Level 4 — Server-Side Rendering (SSR)

Server-Side Rendering (SSR) adalah metode tradisional di mana **halaman web dirakit di server**, sehingga browser menerima HTML yang sudah lengkap dan siap tampil.

---

## Konsep Dasar

* **Idenya:** Server melakukan semua pekerjaan berat — mengambil data dari database, menyusun HTML, lalu mengirimkan **satu paket HTML jadi** ke browser.
* **Browser tidak perlu bekerja lagi:** Begitu HTML diterima, browser tinggal menggambar di layar. Tidak ada proses mengambil data tambahan.
* **Analogi Sederhana:** SSR seperti memesan makanan matang di restoran. Koki di dapur merakit semua bahan, memasak, dan menyajikan di piring siap santap. Kamu tinggal makan.

## Cara Kerja SSR (6 Langkah)

```text
Browser                 Server (PHP/Node.js)              Database (SQLite)
   │                            │                              │
   │── GET /ssr/products ──────>│                              │
   │                            │── SELECT * FROM products ───>│
   │                            │                              │
   │                            │<──── Array Data Produk ──────│
   │                            │   (server merakit HTML)      │
   │<── Response HTTP (HTML) ───│                              │
   ▼                            ▼                              ▼
(Browser langsung menampilkan HTML, tanpa fetch data tambahan)
```

1. Browser meminta halaman `/ssr/products.php` (PHP) atau `/ssr/products` (Node.js).
2. Server (PHP/Node.js) mendeteksi permintaan tersebut.
3. Backend memanggil database SQLite untuk mendapatkan data produk.
4. Backend merakit file HTML lengkap dengan menyisipkan data produk ke dalam template.
5. Server mengirimkan file HTML utuh tersebut ke browser.
6. Browser langsung merender HTML tersebut ke layar pengguna.

## Lihat Kodenya Langsung

### PHP — `php-app/ssr/products.php`
Bagian atas file adalah logika backend:
```php
$db = new PDO('sqlite:' . $dbPath);
$stmt = $db->query("SELECT * FROM products ORDER BY id DESC");
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);
```
Lalu data disisipkan ke HTML:
```php
<?php foreach ($products as $p): ?>
    <h3><?= htmlspecialchars($p['name']) ?></h3>
    <div class="product-price">Rp <?= number_format($p['price'], 0, ',', '.') ?></div>
<?php endforeach; ?>
```

### Node.js — `node-app/ssr/products.js`
Fungsi `renderProductsPage()` mengambil data dan menyusun HTML:
```js
let productCardsHtml = products.map(p => `
    <h3 style="color: #0f9d58;">${p.name}</h3>
    <div style="font-weight: bold;">Rp ${new Intl.NumberFormat('id-ID').format(p.price)}</div>
`).join('');

return `<!DOCTYPE html> ... ${productCardsHtml} ...`;
```
> Catatan: contoh di atas disederhanakan agar fokus ke konsep. Kode asli di repo memakai helper `escapeHtml` pada `name`/`description` agar aman dari XSS.

### Penanda Penting — Lihat Tab Network
1. Buka **http://localhost:3000/ssr/products**.
2. Tekan **F12 → Network** → reload (Ctrl+R).
3. Klik request `products`, buka tab **Response**.
4. **Kamu akan melihat HTML utuh** berisi teks produk ("Laptop ASUS VivoBook" dst.) di dalam HTML — bukan kode kosong. Itu bukti SSR: semua data sudah "dikukus" di dapur server.

## Kelebihan & Kekurangan SSR

### Kelebihan
1. **SEO Bagus:** SEO (Search Engine Optimization) adalah kemampuan website muncul di hasil pencarian Google. Karena konten sudah ada di HTML yang dikirim, mesin pencari langsung bisa membacanya.
2. **Halaman Cepat Terlihat:** Pengguna langsung melihat konten, tanpa menunggu JavaScript memuat.
3. **Cocok untuk konten statis & landing page:** Halaman pertama kali dibuka sudah berisi data.

### Kekurangan
1. **Setiap Klik = Request Baru:** Setiap navigasi menyebabkan browser memuat ulang seluruh halaman.
2. **Server Beban Lebih Berat:** Server harus merakit HTML untuk setiap pengunjung.
3. **Interaksi Kurang Responsif:** Fitur dinamis (filter, pencarian realtime) terasa kaku karena selalu reload.

## Kapan Memakai SSR?

- Landing page / halaman promosi (butuh SEO).
- Halaman berita, artikel, blog (konten dibaca search engine & publik).
- Halaman pertama yang harus tampil secepat mungkin.

## Contoh dalam Project Ini

* **PHP SSR:** `http://localhost:8000/ssr/products.php`
* **Node.js SSR:** `http://localhost:3000/ssr/products`

## Pesan untuk PM

Jika fitur penting untuk **Google / SEO** dan harus **cepat terlihat** saat pertama dibuka → pilih SSR. Tapi ingat: setiap interaksi baru pada halaman SSR biasanya memuat ulang seluruh halaman.
