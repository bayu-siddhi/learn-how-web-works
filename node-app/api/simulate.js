/**
 * Node.js Simulate API Endpoint Handler — GET /simulate-api?wait=5
 */
const { getProductsFromDB } = require('./db');

const MAX_WAIT_SECONDS = 12; // Batas delay agar server tidak membeku terlalu lama (sesuai SIM_WAIT_SECONDS=12 di halaman home)

/**
 * Handler simulasi HTTP Request & Response dengan delay opsional (non-blocking).
 * GET /simulate-api?wait=N -> menunda respons N detik lalu mengembalikan JSON produk.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 * @returns {Promise<boolean>} true jika request ini ditangani oleh handler.
 */
async function handleSimulate(req, res) {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/simulate-api' || req.method !== 'GET') return false;

    res.setHeader('Access-Control-Allow-Origin', '*');

    const wait = Math.min(Math.max(parseInt(url.searchParams.get('wait') || '0', 10), 0), MAX_WAIT_SECONDS);
    const products = await getProductsFromDB(wait);

    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({
        status: 'success',
        message: 'Simulasi HTTP Request & Response berhasil diproses oleh Server Node.js dan Database SQLite.',
        server_time: new Date().toISOString(),
        total_products: products.length,
        products
    }, null, 2));
    return true;
}

module.exports = { handleSimulate };
