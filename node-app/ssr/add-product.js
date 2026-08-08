/**
 * Node.js Server-Side Rendering — Halaman Form Tambah Produk (HTTP POST).
 * Paritas dengan php-app/ssr/add-product.php.
 */
const { insertProduct } = require('../api/db');

/**
 * Membaca body request menjadi objek, baik format form-urlencoded maupun JSON.
 * @param {http.IncomingMessage} req
 * @returns {Promise<Object>} Objek berisi pasangan field yang dikirim browser.
 */
function readFormBody(req) {
    return new Promise((resolve) => {
        let raw = '';
        req.on('data', (chunk) => { raw += chunk; });
        req.on('end', () => {
            if (!raw) return resolve({});
            const contentType = req.headers['content-type'] || '';
            if (contentType.includes('application/json')) {
                try { return resolve(JSON.parse(raw)); } catch (e) { return resolve({}); }
            }
            const params = new URLSearchParams(raw);
            const obj = {};
            for (const [key, value] of params) obj[key] = value;
            resolve(obj);
        });
        req.on('error', () => resolve({}));
    });
}

/**
 * Meng-escape karakter HTML agar aman ditampilkan (mencegah XSS).
 * @param {string} text - Teks mentah dari form/database.
 * @returns {string} Teks yang sudah aman untuk disisipkan ke HTML.
 */
function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Menyajikan halaman form tambah produk.
 * GET  -> menampilkan form kosong.
 * POST -> menyimpan data ke database lalu menampilkan pesan hasil.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 * @returns {Promise<void>}
 */
async function renderAddProductPage(req, res) {
    let message = null;
    let error = null;

    if (req.method === 'POST') {
        const input = await readFormBody(req);
        const name = String(input.name || '').trim();
        const price = String(input.price || '').trim();
        const description = String(input.description || '').trim();
        const stock = parseInt(input.stock || '10', 10) || 10;

        if (!name || !price || !description) {
            error = 'Semua kolom wajib diisi!';
        } else {
            const id = insertProduct(name, Number(price), description, stock);
            if (id === -1) {
                error = 'Gagal menyimpan produk ke database.';
            } else {
                message = 'Produk berhasil disimpan ke database SQLite!';
            }
        }
    }

    const messageHtml = message
        ? `<div class="alert-success">${escapeHtml(message)} <a href="/ssr/products" style="color: #155724; font-weight: bold; margin-left: 10px;">Lihat Hasil di Halaman SSR →</a></div>`
        : '';
    const errorHtml = error ? `<div class="alert-error">${escapeHtml(error)}</div>` : '';

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Node.js SSR - Tambah Produk (Form POST)</title>
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body>
    <header>
        <h1>Node.js Form Handling & HTTP POST</h1>
        <p>Proses pengiriman data dari browser ke server untuk disimpan di database</p>
    </header>
    <nav>
        <ul>
            <li><a href="/">Home (Info)</a></li>
            <li><a href="/ssr/products">1. SSR</a></li>
            <li><a href="/ssr/add-product" class="active">2. Form POST</a></li>
            <li><a href="/csr/">3. CSR (API)</a></li>
            <li><a href="/api/products">4. API (JSON)</a></li>
            <li><a href="/hybrid/">5. Hybrid</a></li>
        </ul>
    </nav>

    <div class="stack-switch">
        <a href="http://localhost:8000" class="btn btn-secondary">← Ke PHP Stack</a>
    </div>
    <div class="container">
        <div class="card">
            <h2>Alur Pengiriman Form (HTTP POST)</h2>
            <div class="diagram">Pengguna Mengisi Form -> Klik "Simpan Produk"
       │
       ▼
Browser Membuat HTTP POST Request (Body membawa data form)
       │
       ▼
Server Menerima Data dari Body Request
       │
       ▼
Server Validasi & Eksekusi SQL INSERT INTO products di SQLite
       │
       ▼
Server Mengirimkan Kembali Response HTML (Pesan Sukses/Gagal)</div>
        </div>

        <div class="card">
            <h2>Form Input Produk</h2>
            <span class="badge">Pola: HTML Form → HTTP POST → Database</span>
            ${messageHtml}
            ${errorHtml}
            <form method="POST" action="/ssr/add-product">
                <div class="form-group">
                    <label for="name">Nama Produk</label>
                    <input type="text" id="name" name="name" required placeholder="Contoh: MicroSD 128GB">
                </div>
                <div class="form-group">
                    <label for="price">Harga (Rupiah)</label>
                    <input type="number" id="price" name="price" required placeholder="Contoh: 250000">
                </div>
                <div class="form-group">
                    <label for="stock">Jumlah Stok</label>
                    <input type="number" id="stock" name="stock" value="10" required>
                </div>
                <div class="form-group">
                    <label for="description">Deskripsi</label>
                    <textarea id="description" name="description" required placeholder="Spesifikasi singkat..."></textarea>
                </div>
                <button type="submit" class="btn">Simpan Produk (HTTP POST)</button>
            </form>
        </div>

        <div class="footer">How Web Works — Node.js Stack</div>
    </div>
</body>
</html>`;

    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
    res.end(html);
}

module.exports = { renderAddProductPage };
