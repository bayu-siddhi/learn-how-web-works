/**
 * Node.js REST API Endpoint Handler — GET/POST /api/products
 */
const { getProductsFromDB, insertProduct } = require('./db');

/**
 * Memasang header CORS agar API dapat dipanggil dari origin lain.
 * @param {http.ServerResponse} res
 */
function setCorsHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

/**
 * Membaca body request yang berbentuk JSON menjadi objek.
 * @param {http.IncomingMessage} req
 * @returns {Promise<Object|null>} Objek hasil parse JSON, atau null jika gagal/tidak valid.
 */
function readJsonBody(req) {
    return new Promise((resolve) => {
        let body = '';
        req.on('data', (chunk) => { body += chunk; });
        req.on('end', () => {
            if (!body) return resolve({});
            try {
                resolve(JSON.parse(body));
            } catch (err) {
                resolve(null);
            }
        });
        req.on('error', () => resolve(null));
    });
}

/**
 * Handler REST API untuk daftar produk.
 * GET  /api/products -> mengembalikan daftar produk dalam bentuk JSON.
 * POST /api/products -> menyimpan produk baru (body JSON berisi name, price, description, stock).
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 * @returns {Promise<boolean>} true jika request ini ditangani oleh handler.
 */
async function handleProducts(req, res) {
    const isApiPath = req.url === '/api/products';
    const isGet = isApiPath && req.method === 'GET';
    const isPost = isApiPath && req.method === 'POST';
    if (!isGet && !isPost) return false;

    setCorsHeaders(res);

    if (isGet) {
        const products = await getProductsFromDB();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify(products, null, 2));
        return true;
    }

    // POST: baca data JSON lalu simpan ke database
    const input = await readJsonBody(req);
    if (!input || !input.name || !input.price) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ error: 'Data tidak lengkap (name dan price wajib)' }));
        return true;
    }

    const id = insertProduct(
        String(input.name),
        Number(input.price),
        String(input.description || ''),
        Number(input.stock) || 10
    );
    if (id === -1) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ error: 'Gagal menyimpan produk ke database' }));
        return true;
    }

    res.writeHead(201, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({ message: 'Produk berhasil ditambahkan via Node.js API', id }));
    return true;
}

module.exports = { handleProducts };
