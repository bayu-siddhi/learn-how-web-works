# Level 5 — Client-Side Rendering (CSR)

Client-Side Rendering (CSR) adalah metode modern di mana **halaman dirakit oleh browser** menggunakan JavaScript. Server hanya mengirimkan "kerangka kosong" + data mentah (JSON).

---

## Konsep Dasar

* **Idenya:** Server mengirimkan halaman HTML **kosong** beserta file JavaScript. JavaScript di browser-lah yang nanti meminta data ke server (via API), lalu **merakit tampilan** di layar pengguna.
* **Browser yang bekerja keras:** Proses membangun elemen HTML dilakukan di perangkat pengguna, bukan di server.
* **Analogi Sederhana:** CSR seperti membeli furnitur IKEA. Toko hanya mengirim kotak datar berisi suku cadang, sekrup, dan manual perakitan. Kamu harus merakit sendiri di rumah agar menjadi meja utuh.

## Cara Kerja CSR (6 Langkah)

```text
Browser                      Server (PHP/Node.js)              Database (SQLite)
   │                                │                                │
   │── GET /csr/index.html ────────>│                                │
   │<── HTML kosong + <script> ─────│                                │
   │                                │                                │
   │── GET /api/products (fetch) ──>│                                │
   │                                │── SELECT * FROM products ─────>│
   │                                │                                │
   │                                │<──── Array Data Produk ────────│
   │<──── JSON ─────────────────────│                                │
   ▼                                ▼                                ▼
(Browser merakit elemen HTML dari JSON di perangkat pengguna)
```

1. Browser meminta halaman `/csr/index.html`.
2. Server mengirimkan kerangka HTML kosong beserta file JavaScript (`app.js`).
3. Browser memuat halaman kosong tersebut dan mengeksekusi JavaScript.
4. JavaScript melakukan pemanggilan API (`fetch()`) ke server untuk mengambil data produk.
5. Server mengembalikan data mentah produk berupa format **JSON**.
6. JavaScript di browser mengolah data JSON tersebut dan membangun struktur elemen HTML di browser pengguna secara dinamis.

## Lihat Kodenya Langsung

### HTML Kerangka — `php-app/csr/index.html`
Perhatikan: HTML-nya hanya berisi `<div id="product-container">` yang masih **kosong**:
```html
<div id="product-container">
    <p style="color: #666; font-style: italic;">Sedang mengambil data...</p>
</div>
<script src="app.js"></script>
```

### JavaScript Perakit — `php-app/csr/app.js`
JavaScript mengambil data JSON lalu membangun kartu produk:
```js
async function fetchProducts() {
    const response = await fetch('/api/products.php');
    const products = await response.json();

    let html = '<div class="product-grid">';
    products.forEach(p => {
        html += `
            <div class="product-card">
                <h3>${escapeHtml(p.name)}</h3>
                <div class="product-price">Rp ${new Intl.NumberFormat('id-ID').format(p.price)}</div>
                <div class="product-desc">${escapeHtml(p.description)}</div>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}
document.addEventListener('DOMContentLoaded', fetchProducts);
```

Versi Node.js ada di `node-app/csr/app.js` (memanggil `/api/products`).

### Penanda Penting — Lihat Tab Network
1. Buka **http://localhost:3000/csr/**.
2. Tekan **F12 → Network** → reload (Ctrl+R).
3. Amati ada **dua request**:
   * `index.html` → mengirim HTML kosong.
   * `/api/products` → mengirim data **JSON** (lihat tab Response: bentuknya array JSON, bukan HTML).
4. Sementara itu, isi halaman produk yang kamu lihat dibuat oleh JavaScript di tab **Elements** secara dinamis.

## Kelebihan & Kekurangan CSR

### Kelebihan
1. **Interaksi Sangat Responsif:** Setelah halaman pertama dimuat, klik/filter/tab tidak perlu reload — hanya mengambil data baru via API. Terasa seperti aplikasi.
2. **Beban Server Ringan:** Server cukup melayani API data, tidak perlu merakit HTML untuk tiap pengunjung.
3. **Cocok untuk Aplikasi:** Dashboard, aplikasi admin, aplikasi yang penuh interaksi pengguna.

### Kekurangan
1. **SEO Kurang Baik:** Mesin pencari Google melihat HTML yang masih kosong, karena konten baru dibuat setelah JavaScript berjalan.
2. **Halaman Pertama Lebih Lambat:** Pengguna harus menunggu HTML + JS + fetch data selesai sebelum konten terlihat.
3. **Tergantung JavaScript:** Jika JavaScript error/blokir, halaman tampil kosong.

## Kapan Memakai CSR?

- Dashboard internal admin (butuh interaksi cepat, tidak butuh SEO).
- Aplikasi web yang "mirip aplikasi" (SPA — Single Page Application).
- Halaman yang butuh update data realtime (chat, notifikasi, stok bergerak).

## Contoh dalam Project Ini

* **PHP CSR:** `http://localhost:8000/csr/index.html` (memanggil API di `/api/products.php`)
* **Node.js CSR:** `http://localhost:3000/csr/` (memanggil API di `/api/products`)

## SSR vs CSR — Inti Perbedaannya

| Aspek | SSR | CSR |
|-------|-----|-----|
| Siapa yang merakit HTML? | **Server** | **Browser (JavaScript)** |
| Isi halaman saat pertama terima HTML | Lengkap | Kosong (diisi JS) |
| SEO | Bagus | Kurang |
| Kecepatan konten pertama terlihat | Cepat | Ada jeda |
| Beban server | Lebih berat (tiap klik) | Ringan (hanya API) |
| Interaksi tanpa reload | Sulit | Sangat baik |

## Pesan untuk PM

Jika fitur adalah **aplikasi interaktif internal** (dashboard, admin, tool) → CSR lebih pas. Tapi untuk **halaman publik yang harus muncul di Google** → ingat bahwa CSR bisa merugikan SEO tanpa teknik tambahan. Solusi yang umum dipakai adalah *prerendering*: konten CSR tetap dirender menjadi HTML statis di server (hanya untuk dibaca mesin pencari), sehingga Google tetap bisa mengindeks halaman tersebut.
