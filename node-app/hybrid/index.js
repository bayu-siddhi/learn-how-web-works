/**
 * Node.js Server-Side Rendering — Halaman Hybrid (SSR + API Call).
 * Paritas dengan php-app/hybrid/index.php.
 */
const { getProductsFromDB } = require('../api/db');

/**
 * Meng-escape karakter HTML agar aman ditampilkan (mencegah XSS).
 * @param {string} text - Teks mentah dari database.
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
 * Merakit halaman Hybrid: konten produk dirender di server (SSR),
 * sedangkan stok dimuat browser secara async via fetch('/api/products').
 * @returns {Promise<string>} HTML lengkap halaman hybrid.
 */
async function renderHybridPage() {
    const products = await getProductsFromDB();

    const productCards = products.map((p) => `
        <div class="product-card">
            <h3>${escapeHtml(p.name)}</h3>
            <div class="product-price">Rp ${new Intl.NumberFormat('id-ID').format(p.price)}</div>
            <p style="font-size: 0.9em; color: #666; margin-bottom: 10px;">${escapeHtml(p.description)}</p>
            <div>Status Stok: <span class="stock-tag" id="stock-${p.id}">Memuat stok via API...</span></div>
        </div>
    `).join('');

    return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Node.js Hybrid - SSR + API</title>
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body>
    <header>
        <h1>Node.js Hybrid Approach (SSR + API)</h1>
        <p>Gabungan Server-Side Rendering untuk konten utama & API Call untuk data realtime</p>
    </header>
    <nav>
        <ul>
            <li><a href="/">Home (Info)</a></li>
            <li><a href="/ssr/products">1. SSR</a></li>
            <li><a href="/ssr/add-product">2. Form POST</a></li>
            <li><a href="/csr/">3. CSR (API)</a></li>
            <li><a href="/api/products">4. API (JSON)</a></li>
            <li><a href="/hybrid/" class="active">5. Hybrid</a></li>
        </ul>
    </nav>

    <div class="stack-switch">
        <a href="http://localhost:8000" class="btn btn-secondary">← Ke PHP Stack</a>
    </div>
    <div class="container">
        <div class="card">
            <h2>Bagaimana Pendekatan Hybrid Bekerja?</h2>
            <span class="badge">Pola: Hybrid SSR + CSR API</span>
            <p>1. <strong>Server Merender Halaman Dasar (SSR):</strong> Nama produk dan deskripsi langsung dirender oleh server saat pertama kali dibuka.</p>
            <p>2. <strong>Browser Mengambil Data Realtime via API (CSR):</strong> Informasi stok produk yang sering berubah dimuat via <code>fetch()</code> ke endpoint API secara asynchronous setelah halaman tampil.</p>

            <div class="learn-box">
                <h4>Mengapa Menggunakan Hybrid?</h4>
                <p>Website besar seperti Tokopedia atau Shopee menggunakan pola Hybrid: Halaman utama dirender server agar cepat dan bagus untuk SEO Google, sedangkan promo/stok/rekomendasi dimuat via API secara bertahap.</p>
            </div>
        </div>

        <div class="card">
            <h2>Daftar Produk (Hybrid Model)</h2>
            <div class="product-grid">
                ${productCards || '<p>Belum ada produk.</p>'}
            </div>
        </div>

        <div class="footer">How Web Works — Node.js Stack</div>
    </div>

    <script>
        // Menerima data stok secara terpisah via API (CSR Async)
        document.addEventListener('DOMContentLoaded', async () => {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();

                data.forEach(item => {
                    const el = document.getElementById('stock-' + item.id);
                    if (el) {
                        el.textContent = item.stock + ' unit tersedia';
                        el.style.background = '#d4edda';
                        el.style.color = '#155724';
                    }
                });
            } catch (err) {
                console.error('Gagal memuat stok:', err);
            }
        });
    </script>
</body>
</html>`;
}

module.exports = { renderHybridPage };
