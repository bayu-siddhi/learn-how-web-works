# Level 7 — Arsitektur Monolith

Arsitektur Monolith adalah pendekatan tradisional di mana **seluruh komponen aplikasi disatukan dalam satu kesatuan basis kode (codebase)** dan biasanya dijalankan sebagai satu aplikasi/server.

---

## Konsep Dasar

* **Idenya:** Semuanya dalam satu paket — tampilan (frontend), logika (backend), akses database, semuanya hidup dalam satu project dan satu server.
* **Lawannya (sebagai pembanding):** **Microservices** — aplikasi dipecah menjadi banyak layanan kecil terpisah yang masing-masing berjalan sendiri dan saling berkomunikasi lewat jaringan.

**Analogi sederhana:** Monolith itu seperti toko kelontong satu pintu — belanja, kasir, dan gudang ada dalam satu ruangan. Microservices itu seperti mall besar — tiap toko punya pintu sendiri, dan pembeli pindah dari satu toko ke toko lain.

## Komponen Monolith dalam Project Ini

Di dalam folder `php-app/` atau `node-app/`, semua komponen berjalan bersama dalam satu server/project:

```text
Monolith Project (PHP atau Node.js)
├── Frontend (HTML, CSS, JS)
│   ├── php-app/csr/index.html  /  node-app/csr/index.html
│   └── php-app/csr/app.js      /  node-app/csr/app.js
├── Backend (Routing, API Endpoints)
│   ├── php-app/api/products.php /  node-app/api/products.js
│   └── php-app/ssr/products.php
├── Logika Bisnis (Validasi form, perhitungan)
│   └── php-app/ssr/add-product.php
└── Akses Database (Query SQLite)
    └── database/database.sqlite  (dipakai bersama)
```

### Bukti Monolith: Satu Server Melayani Semua
Coba jalankan Node.js server (`node node-app/server.js`) lalu buka beberapa URL di **port yang sama (3000)**:
- `http://localhost:3000/` → halaman home (frontend statis)
- `http://localhost:3000/ssr/products` → SSR (backend + DB)
- `http://localhost:3000/csr/` → CSR (frontend)
- `http://localhost:3000/api/products` → API JSON (backend + DB)

Semua dijalankan oleh **satu proses server.js**. Begitu pula PHP: satu server `php -S localhost:8000 -t php-app` melayani `index.php`, `ssr/`, `csr/`, dan `hybrid/`.

## Kelebihan Monolith

1. **Sederhana:** Sangat mudah di-develop (dikembangkan), ditest (diuji), dan dideploy (dipasang ke server) karena hanya ada satu project. Developer baru cepat paham.
2. **Performa Tinggi:** Komunikasi antar-fungsi sangat cepat karena berada dalam satu memori yang sama — tanpa biaya transfer data antar jaringan.
3. **Mudah di-debug (ditelusuri error-nya):** Alur kode linear; melacak bug tidak perlu menyeberang banyak layanan.
4. **Cocok untuk skala kecil-menengah:** Tim kecil dan aplikasi yang belum terlalu besar berkembang paling cepat dengan monolith.

## Kekurangan Monolith

1. **Skalabilitas Sulit:** Jika hanya satu modul yang ramai (misalnya API pesanan), kita tetap harus menduplikasi **seluruh aplikasi** ke server baru — boros dan berat.
2. **Ketergantungan Tinggi:** Jika ada bug fatal di satu modul, **seluruh website bisa crash/down** bersamaan.
3. **Kode Membesar:** Seiring bertambahnya fitur, satu project makin rumit (sering disebut "spaghetti code" jika tidak dirawat).
4. **Teknologi Terikat:** Sulit memakai teknologi berbeda untuk tiap bagian (semua terpaksa satu bahasa/stack).

## Kapan Monolith Masih Menjadi Pilihan Tepat?

* Startup / produk baru yang ingin rilis cepat.
* Tim kecil (di bawah ~10 developer).
* Aplikasi yang fiturnya belum terlalu banyak.
* Infrastruktur sederhana dengan budget terbatas.

> Banyak perusahaan besar justru memulai dari monolith, lalu perlahan dipecah ke microservices hanya saat benar-benar dibutuhkan. Memecah lebih awal sering jadi keputusan mahal yang sia-sia.

## Cara Membuktikannya di Project Ini

1. Matikan semua server, lalu jalankan hanya PHP: `php -S localhost:8000 -t php-app`.
2. Buka `http://localhost:8000/ssr/products.php`, `http://localhost:8000/csr/index.html`, dan `http://localhost:8000/api/products.php` — **semua hidup dari satu server**. Itu monolith.
3. Sekarang matikan server itu. Semua halaman mati bersamaan — bukti nyata "satu titik kegagalan" monolith.

---

## Ringkasan

| Aspek | Monolith | Microservices |
|-------|----------|---------------|
| Jumlah project/server | Satu | Banyak, terpisah |
| Pengembangan awal | Cepat & mudah | Lambat & rumit |
| Kegagalan | Satu bug bisa menghentikan semua | Terisolasi per layanan |
| Skalabilitas | Harus menduplikasi semuanya | Per-layanan saja |
| Cocok untuk | Startup, tim kecil, fitur terbatas | Perusahaan besar, tim banyak |

## Pesan untuk PM

- Monolith bukan "tidak modern" — itu **pilihan paling pragmatis** untuk banyak kasus bisnis, terutama di awal.
- Jangan biarkan tim memecah ke microservices hanya karena "kelihatan keren". Pikirkan biaya: tim, infra, monitoring, dan operasional yang jauh lebih besar.
- Pertanyaan kunci: "Berapa banyak orang yang akan memelihara ini, dan seberapa cepat bisnis tumbuh?" Jawabannya menentukan kapan (jika perlu) meninggalkan monolith.
