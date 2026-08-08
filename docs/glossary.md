# Glossary (Kamus Istilah Teknis IT Project Manager)

Panduan praktis ini berisi penjelasan sederhana berbagai istilah teknis yang sering muncul dalam meeting pengembangan website. Setiap istilah dilengkapi definisi, contoh, dan kaitannya dengan project ini.

---

### 1. Browser
* **Definisi:** Program aplikasi di perangkat pengguna untuk membuka website.
* **Contoh:** Google Chrome, Safari, Firefox, Microsoft Edge.
* **Dalam Project Ini:** Menerima HTML/CSS/JS dari server PHP atau Node.js dan menampilkannya sebagai halaman interaktif. Lihat juga tab **Network** (F12) untuk melihat semua komunikasi browser ↔ server.

### 2. Frontend
* **Definisi:** Bagian aplikasi yang berjalan di browser pengguna dan berinteraksi langsung dengan mata/sentuhan pengguna (UI/UX).
* **Teknologi:** HTML (struktur), CSS (hiasan/warna), JavaScript (interaksi).
* **Dalam Project Ini:** `node-app/csr/index.html`, `php-app/csr/app.js`, dan semua file tampilan.

### 3. Backend
* **Definisi:** Bagian aplikasi yang berjalan di server, tidak terlihat langsung oleh pengguna. Mengatur logika aplikasi, pengolahan data, keamanan, dan database.
* **Teknologi:** PHP, Node.js, Python, Java, Go.
* **Dalam Project Ini:** `php-app/ssr/products.php`, `php-app/api/products.php`, `node-app/api/*.js` + `node-app/server.js`.

### 4. Server (Web Server)
* **Definisi:** Komputer cloud yang selalu menyala dan terhubung ke internet, menyimpan kode program dan melayani request dari seluruh browser di dunia.
* **Dalam Project Ini:** Server PHP bawaan (`php -S localhost:8000`) dan server HTTP Node.js (`node server.js`).

### 5. Client
* **Definisi:** Pihak yang meminta/menerima layanan — lawan dari server.
* **Dalam konteks web:** Browser pengguna. Istilah "client-side" artinya proses terjadi di perangkat pengguna.

### 6. Database
* **Definisi:** Tempat terstruktur untuk menyimpan data secara aman dan permanen (data user, daftar produk, transaksi).
* **Contoh:** SQLite (dalam project ini), MySQL, PostgreSQL.
* **Dalam Project Ini:** `database/database.sqlite` — satu file yang dipakai bersama PHP dan Node.js.

### 7. SQL (Structured Query Language)
* **Definisi:** Bahasa standar untuk berkomunikasi dengan database (ambil, tambah, ubah, hapus data).
* **Contoh:** `SELECT * FROM products;` (ambil semua produk).
* **Dalam Project Ini:** Terlihat di `php-app/ssr/products.php`, `php-app/api/products.php`, dan di `node-app/api/db.js` (via driver bawaan `node:sqlite`).

### 8. HTTP (Hypertext Transfer Protocol)
* **Definisi:** Protokol komunikasi standar antara browser (client) dan server.
* **Sifatnya:** *Stateless* — server tidak mengingat percakapan sebelumnya; setiap request dianggap baru.
* **Contoh percakapan:** `GET /ssr/products.php HTTP/1.1` → `HTTP/1.1 200 OK`.

### 9. HTTPS
* **Definisi:** Versi HTTP yang **terenkripsi** (aman). Data antara browser dan server diacak sehingga tidak bisa dibaca penyadap.
* **Kapan wajib:** Saat website memakai login, pembayaran, atau data pribadi. Google juga memberi nilai lebih pada website HTTPS.

### 10. Request & Response
* **Request:** Pesan browser meminta halaman/data ke server. Terdiri dari method (GET/POST), URL, headers, dan opsional body.
* **Response:** Jawaban server mengirimkan halaman/data kembali ke browser. Terdiri dari status code, headers, dan body.

### 11. HTTP Method
* **Definisi:** "Kata kerja" request yang menyatakan maksudnya.
* **GET:** mengambil data (tidak mengubah apa pun).
* **POST:** mengirim data baru.
* **PUT/PATCH:** mengubah data yang ada.
* **DELETE:** menghapus data.

### 12. Status Code
* **Definisi:** Angka tiga digit dalam response yang menyatakan hasil proses di server.
* **Umum:** `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `500` Internal Server Error.
* **Aturan cepat:** 2xx sukses, 4xx masalah di sisi pengguna, 5xx masalah di sisi server.

### 13. URL (Uniform Resource Locator)
* **Definisi:** Alamat lengkap sebuah halaman/sumber daya di internet.
* **Bagian-bagiannya:** `http://` (protokol) + `localhost:3000` (host:port) + `/api/products` (path/endpoint).
* **Dalam Project Ini:** `http://localhost:3000/api/products`, `http://localhost:8000/ssr/products.php`.

### 14. Port
* **Definisi:** "Pintu" pada komputer tempat layanan tertentu mendengarkan koneksi.
* **Dalam Project Ini:** Port `8000` = PHP Stack, port `3000` = Node.js Stack. Bedanya port membuat dua server bisa berjalan bersamaan di satu komputer.

### 15. API (Application Programming Interface)
* **Definisi:** Perantara/pintu gerbang resmi yang disediakan backend agar frontend/aplikasi lain bisa meminta atau mengirim data (biasanya dalam format JSON). Aplikasi tidak boleh menyentuh database langsung — selalu lewat API.
* **Analogi:** Pelayan restoran yang membawakan pesanan dari dapur (backend) ke meja (aplikasi).
* **Dalam Project Ini:** `/api/products` (Node.js), `/api/products.php` (PHP). Materi lengkap: `docs/levels/level6-api.md`.

### 16. Endpoint
* **Definisi:** Alamat URL spesifik tempat API bisa dipanggil.
* **Contoh:** `GET /api/products` adalah satu endpoint; `POST /api/products` adalah endpoint lain yang berbeda fungsi.
* **Aturan REST:** URL endpoint menunjuk "benda" (kata benda, mis. `products`), bukan aksi.

### 17. JSON (JavaScript Object Notation)
* **Definisi:** Format teks standar pertukaran data yang ringan dan universal (dibaca semua bahasa pemrograman, bukan hanya JavaScript).
* **Struktur:** Pasangan `"kunci": nilai`, dibungkus `{ }` untuk satu objek dan `[ ]` untuk kumpulan objek.
* **Contoh:** `{ "name": "Laptop", "price": 8500000 }`.
* **Dalam Project Ini:** Semua API (`/api/products.php`, `/api/products`) mengembalikan JSON.

### 18. REST / REST API (Representational State Transfer)
* **Definisi:** Gaya arsitektur API yang memakai aturan baku: method HTTP (GET/POST/PUT/DELETE) + URL yang menunjuk sumber daya + status code. API yang mengikuti aturan ini disebut REST API / RESTful API.
* **Cara mudah ingat:** GET = ambil, POST = tambah, PUT/PATCH = ubah, DELETE = hapus.
* **Dalam Project Ini:** `php-app/api/products.php` mengikuti pola REST (GET ambil, POST tambah).

### 19. HTTP Headers
* **Definisi:** "Meta-informasi" tambahan yang disertakan dalam request/response (di luar isi utama). Bisa berisi: browser apa pengirimnya, format data yang diminta/dikirim, dll.
* **Contoh umum:** `Content-Type: application/json` (isinya berupa JSON), `Host: localhost:3000`.
* **Dalam Project Ini:** `php-app/api/products.php` mengirim header `Content-Type: application/json`.

### 20. Payload (Body)
* **Definisi:** Isi data yang dikirim dalam request atau response. Pada `GET` biasanya kosong; pada `POST` berisi data baru (misalnya data produk dalam JSON).
* **Dalam Project Ini:** Saat `POST` ke `/api/products.php`, frontend mengirim JSON sebagai payload (baca lewat `file_get_contents('php://input')`).

### 21. Query Parameter
* **Definisi:** Data tambahan yang menempel di URL setelah tanda `?`, dipakai untuk mengirim opsi ke server (mis. `?wait=5`).
* **Contoh:** `http://localhost:3000/simulate-api?wait=5` → server membaca nilai `wait = 5` untuk memberi delay simulasi 5 detik (maksimal 12 detik).
* **Catatan:** Jangan dikira bagian dari alamat "asli" halaman — itu adalah instruksi tambahan untuk server.

### 22. API Key / Token
* **Definisi:** Kunci rahasia (berupa teks) yang harus disertakan saat memanggil API tertentu, sebagai bukti bahwa pemanggil berhak mengakses.
* **Analoginya:** Kartu akses kantor — tanpa kartu, pintu (API) tidak terbuka.
* **Catatan PM:** API Key tidak boleh bocor ke publik; jika bocor, siapa pun bisa memakai API itu atas nama kita.

### 25. SSR (Server-Side Rendering)
* **Definisi:** Metode di mana server merakit HTML lengkap sebelum dikirim ke browser.
* **Kelebihan:** SEO bagus, konten cepat terlihat.
* **Dalam Project Ini:** `php-app/ssr/products.php`, `node-app/ssr/products.js`.

### 26. CSR (Client-Side Rendering)
* **Definisi:** Metode di mana browser menerima kerangka kosong, lalu JavaScript fetch data JSON dari API dan merakit UI di browser.
* **Kelebihan:** Interaksi responsif tanpa reload.
* **Dalam Project Ini:** `php-app/csr/index.html` + `app.js`, `node-app/csr/index.html` + `app.js`.

### 27. Hybrid (SSR + CSR)
* **Definisi:** Gabungan keduanya: konten utama dirender server (SSR, cepat + SEO), data yang sering berubah dimuat via API (CSR, realtime).
* **Dalam Project Ini:** `php-app/hybrid/index.php` dan `node-app/hybrid/index.js` — produk dirender server, stok diambil via `fetch('/api/products.php')` (PHP) atau `fetch('/api/products')` (Node.js).

### 28. Fetch (fetch())
* **Definisi:** Fungsi JavaScript bawaan browser untuk memanggil URL/API dan menerima responsenya.
* **Contoh:** `const res = await fetch('/api/products'); const data = await res.json();`
* **Dalam Project Ini:** Dipakai di `php-app/csr/app.js`, `node-app/csr/app.js`, `php-app/hybrid/index.php`, dan `node-app/hybrid/index.js`.

### 29. Monolith
* **Definisi:** Arsitektur di mana seluruh komponen aplikasi (Frontend, Backend, Database Access) disatukan dalam satu codebase/project tunggal.
* **Dalam Project Ini:** `php-app/` dan `node-app/` masing-masing adalah monolith kecil.

### 30. Microservices
* **Definisi:** Arsitektur di mana aplikasi dipecah menjadi banyak layanan kecil terpisah yang masing-masing berjalan sendiri dan berkomunikasi lewat jaringan.
* **Catatan PM:** Lebih fleksibel skalanya, tetapi jauh lebih mahal dan rumit secara operasional.

### 31. Database Index
* **Definisi:** Struktur bantu dalam database yang mempercepat pencarian data (seperti indeks buku di perpustakaan).
* **Tanpa index:** query lambat saat data banyak. **Dengan index:** pencarian cepat.
* **Istilah saat meeting:** "Query belum di-index" = pencarian datanya lambat.

### 32. Hosting
* **Definisi:** Layanan menyewa komputer server (cloud) untuk menaruh website agar selalu bisa diakses publik.
* **Contoh penyedia:** AWS, DigitalOcean, Vercel, Netlify, Niagahoster.

### 33. Domain
* **Definisi:** Nama cantik alamat website (contoh: `google.com`, `belajarweb.id`).
* **Perbandingan:** IP = alamat rumah (angka), domain = nama cantik yang mudah diingat.

### 34. DNS (Domain Name System)
* **Definisi:** Sistem penjelas yang mengubah nama domain menjadi alamat IP numerik server yang sesungguhnya (contoh: `belajarweb.id` → `103.xx.xx.xx`).
* **Perumpamaan:** "Buku telepon" internet.

### 35. IP Address
* **Definisi:** Alamat numerik unik sebuah perangkat di jaringan.
* **Contoh:** `127.0.0.1` (localhost — komputer sendiri), `192.168.1.100` (IP lokal).
* **Dalam Project Ini:** `localhost` mengacu ke komputer sendiri di IP `127.0.0.1`.

### 36. Deployment
* **Definisi:** Proses menaruh & menjalankan aplikasi ke server produksi agar bisa diakses pengguna.
* **Dalam Project Ini:** Memindahkan `php-app/` + `node-app/` + `database/` ke hosting, lalu menjalankan PHP & Node.js di sana.

### 37. Bug
* **Definisi:** Kesalahan dalam kode yang membuat program berperilaku tidak sesuai.
* **Contoh gejala:** halaman error 500, data tidak muncul, tombol tidak berfungsi.

### 38. Timeout
* **Definisi:** Kondisi ketika suatu proses tidak selesai dalam batas waktu yang ditentukan (contoh: koneksi ke database terlalu lama).
* **Saat meeting:** "Database timeout" = server gagal terhubung ke database dalam batas waktu.

### 39. Cache
* **Definisi:** Penyimpanan sementara data/halaman agar akses berikutnya lebih cepat (di browser maupun server).
* **Catatan PM:** Cache mempercepat website, tetapi bisa membuat "data lama" bertahan — salah satu penyebab "saya sudah ubah, tapi belum terlihat".

### 40. SEO (Search Engine Optimization)
* **Definisi:** Upaya agar website muncul di posisi atas hasil pencarian Google.
* **Kaitan teknis:** SSR/HTML lengkap lebih mudah diindeks Google daripada CSR murni.

### 41. SPA (Single Page Application)
* **Definisi:** Aplikasi web dengan satu halaman HTML yang kontennya diganti-ganti oleh JavaScript tanpa reload penuh. Umumnya dibangun dengan pola CSR.
* **Contoh:** Gmail, aplikasi dashboard modern.

### 42. CI/CD (Continuous Integration / Continuous Delivery)
* **Definisi:** Praktik otomatis — setiap perubahan kode diuji otomatis (CI) dan diluncurkan otomatis ke server (CD).
* **Kaitannya:** Mempercepat rilis dan mengurangi human error saat deploy.

### 43. Latency
* **Definisi:** Waktu yang dibutuhkan data berpindah dari satu titik ke titik lain (sering disebut "ping").
* **Kaitannya:** Latency tinggi = website terasa lambat merespons, meski servernya cepat.

### 44. Load Balancing
* **Definisi:** Teknik membagi lalu lintas ke beberapa server agar tidak ada satu server yang kewalahan.
* **Kaitannya:** Solusi untuk website yang mulai ramai pengunjung.

### 45. Version Control (Git)
* **Definisi:** Sistem pencatatan perubahan kode secara historis — bisa melihat siapa mengubah apa dan kapan, serta kembali ke versi lama.
* **Manfaat PM:** Jejak audit perubahan, kolaborasi tim tanpa menimpa pekerjaan.

### 46. Framework vs Native
* **Framework:** Kerangka kerja siap pakai (Laravel, Express, Next.js) — mempercepat development dengan aturan & fitur bawaan.
* **Native:** Kode murni bahasa tanpa framework — lebih transparan untuk belajar.
* **Dalam Project Ini:** Memakai pendekatan native (PHP murni, Node.js `http`) agar alur kerja terlihat transparan.

### 47. Integrasi Pihak Ketiga (Third-Party Integration)
* **Definisi:** Penggunaan layanan dari perusahaan lain lewat API mereka (mis. pembayaran Midtrans, peta Google Maps, login Google/Facebook).
* **Kaitannya:** Data peta/pembayaran tidak dibuat sendiri — kita cukup "menyambungkan" aplikasi ke API penyedia.
* **Catatan PM:** Jika layanan pihak ketiga down, fitur yang bergantung padanya ikut terganggu meski aplikasi kita sendiri sehat.
