# Level 8 — Bagaimana Semuanya Terhubung

Pelajaran terakhir ini merangkum **arsitektur utuh** bagaimana semua komponen yang kita pelajari bekerja sama, dari browser sampai database, termasuk bagaimana website ditayangkan ke seluruh dunia.

---

## 1. Peta Lengkap Arsitektur Project Ini

```text
                            INTERNET (Jaringan Global)
                                      │
                                      ▼
                              ┌───────────────┐
                              │    Browser    │   ← Client (perangkat pengguna)
                              └───────┬───────┘
                                      │
                            HTTP Request / Response
                                      │
                    ┌─────────────────┴─────────────────┐
                    ▼                                   ▼
          ┌───────────────────┐               ┌────────────────────┐
          │  PHP Stack        │               │  Node.js Stack     │
          │  localhost:8000   │               │  localhost:3000    │
          │                   │               │                    │
          │  SSR / CSR / API  │               │  SSR / CSR / API   │
          │  Form / Hybrid    │               │  Form / Hybrid     │
          │                   │               │  Simulasi          │
          └─────────┬─────────┘               └─────────┬──────────┘
                    │                                   │
                    └───────────────┬───────────────────┘
                                    ▼
                          ┌──────────────────┐
                          │   Database       │
                          │  SQLite (1 file) │
                          │ database.sqlite  │
                          └──────────────────┘
```

**Poin penting:** PHP Stack dan Node.js Stack **berbagi database SQLite yang sama** (`database/database.sqlite`). Kedua server membaca/menulis data dari gudang yang sama — ini menunjukkan bahwa arsitektur frontend/backend bisa beda, tetapi data tetap satu sumber.

## 2. Alur Lengkap Satu Permintaan (End-to-End)

Ambil contoh: membuka **halaman produk CSR di Node.js** (`http://localhost:3000/csr/`).

```text
1. Browser        → GET /csr/ (minta halaman)
2. Node.js Server → kirim HTML kosong + app.js
3. Browser        → jalankan app.js, lalu fetch GET /api/products
4. Node.js Server → terima request, query SQLite langsung via `node:sqlite`
5. SQLite         → SELECT * FROM products, kembalikan array data produk
6. Node.js Server → ubah array jadi JSON, kirim sebagai HTTP Response (200)
7. Browser        → baca JSON, bangun tampilan produk di layar
```

Semua itu terjadi dalam hitungan milidetik untuk data kecil seperti project ini.

## 3. Gabungkan Semua Level

| Level | Konsep | Tempat Belajar |
|-------|--------|----------------|
| Level 1 | Browser, server, internet | `level1-apa-itu-website.md` |
| Level 2 | HTTP Request & Response, status code | `level2-request-response.md` |
| Level 3 | Backend & database (SQLite) | `level3-backend-database.md` |
| Level 4 | SSR — server merakit HTML | `level4-ssr.md` |
| Level 5 | CSR — browser merakit HTML | `level5-csr.md` |
| Level 6 | API & JSON | `level6-api.md` |
| Level 7 | Arsitektur monolith | `level7-monolith.md` |
| Level 8 | Semuanya terhubung (halaman ini) | `level8-arsitektur-utuh.md` |

## 4. Cara Website Tayang ke Seluruh Dunia (Deployment)

Agar website di laptop ini bisa diakses semua orang, kita perlu "memindahkan" project ke internet:

### a. Hosting / Server Cloud
* **Apa itu:** Menyewa komputer cloud yang menyala 24/7 (AWS, DigitalOcean, Vercel, Netlify, Niagahoster, dll) untuk menaruh folder project.
* **Alasan:** Laptop kita tidak bisa dijadikan server publik — mati saat tidur, IP berubah, tidak aman, dan tidak stabil.
* **Di project ini:** `php-app/` dan `node-app/` tinggal di-upload ke server, lalu proses PHP & Node.js dijalankan di sana.

### b. Domain Name
* **Apa itu:** Alamat cantik yang mudah diingat pengguna (contoh: `tokopedia.com`, `belajarweb.id`).
* **Alasan:** Alamat IP (`192.168.1.100`) tidak mudah diingat. Domain menggantinya dengan nama yang bermakna.
* **Cara kerja:** Pengguna mengetik `belajarweb.id` → DNS menerjemahkan → browser menuju IP server.

### c. DNS (Domain Name System)
* **Apa itu:** "Buku telepon" internet yang menerjemahkan nama domain menjadi alamat IP server asli.
* **Contoh alur:**
  ```text
  User mengetik belajarweb.id
      ▼
  DNS: "belajarweb.id itu IP-nya 103.xx.xx.xx"
      ▼
  Browser menuju IP server dan memuat website
  ```
* **Trik penting:** Perubahan server (pindah hosting) cukup dengan mengganti record DNS (baris alamat di "buku telepon" DNS yang menunjuk domain ke IP server) — nama domain tetap sama, pengguna tidak perlu tahu apa-apa.

## 5. Perjalanan Singkat "Kenapa Website Bisa Dibuka"

1. Kamu mengetik **domain** → browser bertanya ke **DNS**.
2. DNS menjawab dengan **IP server** → browser mengirim **HTTP Request**.
3. Request melewati **internet** → sampai **web server** (PHP/Node.js).
4. Server menjalankan **backend**, mengakses **database** SQLite.
5. Server menyusun **response** (HTML atau JSON) → dikirim balik.
6. **Browser** menerima dan menampilkan website.

---

## Latihan Final (Uji Pemahaman)

1. **Buka** `http://localhost:3000` → klik "Simulasikan Request" dan amati 8 langkah simulasi request.
2. **Bandingkan** di tab Network:
   - `/ssr/products` → response berisi HTML lengkap (SSR).
   - `/csr/` → response HTML kosong, lalu `/api/products` mengirim JSON (CSR).
3. **Tambah data** lewat `http://localhost:8000/ssr/add-product.php` (atau versi Node.js: `http://localhost:3000/ssr/add-product`), lalu buka `http://localhost:3000/api/products` → produk baru muncul dari database yang sama.
4. **Putuskan sambungan** — matikan server Node.js dan buka `http://localhost:3000` → halaman gagal dimuat. Ini menunjukkan peran server.
5. **Gambarkan** di secarik kertas alur: browser → internet → server → database → kembali ke browser, lengkap dengan status code.

## Pesan untuk PM

Ketika memimpin project website, ingat gambaran besar ini:
- **Frontend** = apa yang pengguna lihat dan rasakan (UX).
- **Backend + API** = aturan dan jembatan data (bisnis logic).
- **Database** = aset paling berharga (data).
- **Hosting + Domain + DNS** = cara website dijangkau publik.

Masalah di salah satu lapisan punya gejala yang berbeda — dan dengan memahami arsitektur utuh, kamu bisa mengarahkan tim ke akar masalah dengan cepat.
