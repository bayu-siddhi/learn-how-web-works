/**
 * Node.js Database Access Module (via node:sqlite, driver bawaan Node.js)
 */
const { DatabaseSync } = require('node:sqlite');
const path = require('path');

// Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
const DB_PATH = path.resolve(process.env.DB_PATH || path.join(__dirname, '../../database/database.sqlite'));

let db = null;
try {
    db = new DatabaseSync(DB_PATH);
} catch (err) {
    console.error('Error opening SQLite database:', err.message);
}

/**
 * Menunggu beberapa detik tanpa memblokir event loop (delay opsional simulasi).
 * @param {number} seconds - Lama delay dalam detik.
 * @returns {Promise<void>}
 */
function sleep(seconds) {
    return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

/**
 * Mengambil semua produk dari database, diurutkan dari yang terbaru.
 * @param {number} waitSeconds - Delay opsional (detik) untuk mensimulasikan request lambat.
 * @returns {Promise<Array>} Array objek produk dari tabel `products`.
 */
async function getProductsFromDB(waitSeconds = 0) {
    if (!db) return [];
    try {
        if (waitSeconds > 0) {
            await sleep(waitSeconds);
        }
        return db.prepare('SELECT * FROM products ORDER BY id DESC').all();
    } catch (err) {
        return [];
    }
}

/**
 * Menyimpan produk baru ke database (dipakai oleh form POST dan API POST).
 * @param {string} name - Nama produk.
 * @param {number} price - Harga produk.
 * @param {string} description - Deskripsi produk.
 * @param {number} stock - Jumlah stok produk.
 * @returns {number} ID baris yang baru dimasukkan, atau -1 jika gagal.
 */
function insertProduct(name, price, description, stock = 10) {
    if (!db) return -1;
    try {
        const result = db.prepare(
            'INSERT INTO products (name, price, description, stock) VALUES (?, ?, ?, ?)'
        ).run(name, price, description, stock);
        return Number(result.lastInsertRowid);
    } catch (err) {
        console.error('Error inserting product:', err.message);
        return -1;
    }
}

module.exports = { getProductsFromDB, insertProduct };
