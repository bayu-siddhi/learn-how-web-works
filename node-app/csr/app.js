/**
 * Mengambil daftar produk dari API Node.js lalu merender sebagai kartu (CSR).
 */
async function loadProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '<p style="color: #666; font-style: italic;">Memanggil API...</p>';

    try {
        const response = await fetch('/api/products');
        if (!response.ok) {
            throw new Error('Gagal mengambil data dari API (Status: ' + response.status + ')');
        }

        const products = await response.json();

        if (products.length === 0) {
            container.innerHTML = '<p>Belum ada produk di database.</p>';
            return;
        }

        container.innerHTML = products.map(p => `
            <div class="product-card">
                <h3>${escapeHtml(p.name)}</h3>
                <div class="product-price">Rp ${new Intl.NumberFormat('id-ID').format(p.price)}</div>
                <p class="product-desc">${escapeHtml(p.description)}</p>
                <div class="product-stock">Stok: ${p.stock} unit</div>
            </div>
        `).join('');

    } catch (err) {
        container.innerHTML = `<p style="color: red;">Error: ${err.message}</p>`;
    }
}

/**
 * Meng-escape karakter HTML agar aman ditampilkan (mencegah XSS).
 * @param {string} text - Teks mentah dari API.
 * @returns {string} Teks yang sudah aman untuk HTML.
 */
function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

document.addEventListener('DOMContentLoaded', loadProducts);
