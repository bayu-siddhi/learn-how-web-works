/**
 * Mengambil daftar produk dari API PHP lalu merender sebagai kartu (CSR).
 */
async function fetchProducts() {
    const container = document.getElementById('product-container');
    container.innerHTML = '<p style="color: #666; font-style: italic;">Memanggil API...</p>';

    try {
        const response = await fetch('/api/products.php');
        if (!response.ok) {
            throw new Error('Gagal mengambil data dari API (Status: ' + response.status + ')');
        }

        const products = await response.json();

        if (products.length === 0) {
            container.innerHTML = '<p>Belum ada produk di database.</p>';
            return;
        }

        let html = '<div class="product-grid">';
        products.forEach(p => {
            const formattedPrice = new Intl.NumberFormat('id-ID').format(p.price);
            html += `
                <div class="product-card">
                    <h3>${escapeHtml(p.name)}</h3>
                    <div class="product-price">Rp ${formattedPrice}</div>
                    <div class="product-desc">${escapeHtml(p.description)}</div>
                    <div style="font-size: 0.8em; color: #888;">Stok: ${p.stock} unit</div>
                </div>
            `;
        });
        html += '</div>';

        container.innerHTML = html;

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

document.addEventListener('DOMContentLoaded', fetchProducts);
