/**
 * Node.js Server-Side Rendering Module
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
 * Merakit halaman daftar produk (SSR) di server sebelum dikirim ke browser.
 * @returns {Promise<string>} HTML lengkap halaman SSR.
 */
async function renderProductsPage() {
    const products = await getProductsFromDB();

    let productCardsHtml = products.map((p) => `
        <div class="product-card">
            <h3>${escapeHtml(p.name)}</h3>
            <div class="product-price">Rp ${new Intl.NumberFormat('id-ID').format(p.price)}</div>
            <p class="product-desc">${escapeHtml(p.description)}</p>
            <div class="product-stock">Stok di DB: ${p.stock} unit</div>
        </div>
    `).join('');

    return `
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Node.js SSR - Daftar Produk</title>
            <link rel="stylesheet" href="/assets/style.css">
        </head>
        <body>
            <header>
                <h1>Node.js Server-Side Rendering (SSR)</h1>
                <p>Server merakit HTML secara utuh sebelum dikirim ke browser</p>
            </header>
            <nav>
                <ul>
                    <li><a href="/">Home (Info)</a></li>
                    <li><a href="/ssr/products" class="active">1. SSR</a></li>
                    <li><a href="/ssr/add-product">2. Form POST</a></li>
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
                    <h2>Prinsip Kerja Server-Side Rendering (SSR)</h2>
                    <span class="badge">Pola: SSR</span>
                    <p>Pada Server-Side Rendering, browser menerima <strong>HTML yang sudah siap tampil</strong>. Server memproses logika bisnis dan query database SQLite di komputer server, lalu menyatukannya dengan template HTML.</p>

                    <div class="diagram">Browser                 Server (Node.js)          Database (SQLite)
   │                         │                           │
   │── GET /ssr/products ─>│                           │
   │                         │── SELECT * FROM products ─>│
   │                         │                           │
   │                         │<── Array Data Produk ─────│
   │                         │                           │
   │                         │   (Server merakit HTML)   │
   │<── Response HTTP (HTML) ◄───────────────────────────│
   ▼                         ▼                           ▼
(Browser langsung menampilkan HTML tanpa perlu fetch data tambahan)</div>

                    <div class="learn-box">
                        <h4>Instruksi Praktik: Cek via Chrome DevTools Network</h4>
                        <p>Tekan <strong>F12</strong> → pilih tab <strong>Network</strong> → Reload halaman ini (<code>Ctrl+R</code>). Klik nama request halaman ini lalu buka sub-tab <strong>Response</strong>. Kamu akan melihat HTML utuh berisi teks produk. Tidak ada file JSON yang dikirimkan terpisah.</p>
                    </div>
                </div>

                <div class="card">
                    <h2>Contoh Format HTTP Headers di Balik Layar</h2>
                    <h3>1. HTTP Request (Dikirim oleh Browser)</h3>
                    <div class="code-box">GET /ssr/products HTTP/1.1
Host: localhost:3000
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: text/html,application/xhtml+xml</div>

                    <h3>2. HTTP Response (Dibalas oleh Server)</h3>
                    <div class="code-box">HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
    &lt;h1&gt;Daftar Produk&lt;/h1&gt;
    ...
&lt;/body&gt;
&lt;/html&gt;</div>
                </div>

                <div class="card">
                    <h2>Daftar Produk dari Database SQLite (SSR)</h2>
                    <div class="product-grid">
                        ${productCardsHtml || '<p>Belum ada produk.</p>'}
                    </div>
                </div>

                <div class="footer">How Web Works — Node.js Stack</div>
            </div>
        </body>
        </html>
    `;
}

module.exports = { renderProductsPage };
