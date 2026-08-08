/**
 * Node.js Native Web Server (SSR, CSR, & API Provider)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { renderProductsPage } = require('./ssr/products');
const { renderAddProductPage } = require('./ssr/add-product');
const { renderHybridPage } = require('./hybrid/index');
const { handleProducts } = require('./api/products');
const { handleSimulate } = require('./api/simulate');

// Port bisa di-override via env PORT (dipakai test untuk menghindari konflik dengan server dev)
const PORT = Number(process.env.PORT) || 3000;
const CSR_DIR = path.join(__dirname, 'csr');
const HOME_FILE = path.join(__dirname, 'home', 'index.html');

/**
 * Mengubah path URL menjadi path file absolut yang aman (mencegah path traversal).
 * Hasil dipastikan tetap berada di dalam baseDir; selain itu mengembalikan null.
 * @param {string} baseDir - Direktori yang diizinkan (mis. folder assets/csr).
 * @param {string} urlPath - Path dari URL request.
 * @returns {string|null} Path file absolut, atau null jika path tidak aman.
 */
function resolveIn(baseDir, urlPath) {
    try {
        const decoded = decodeURIComponent(urlPath);
        const resolved = path.resolve(baseDir, '.' + path.sep + decoded);
        const base = path.resolve(baseDir);
        if (resolved !== base && !resolved.startsWith(base + path.sep)) return null;
        return resolved;
    } catch (err) {
        return null;
    }
}

/**
 * Melayani file statis jika path yang diminta aman dan file-nya ada.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 * @param {string} baseDir - Direktori asal file statis.
 * @param {string} urlPath - Path dari URL request.
 */
function serveStatic(req, res, baseDir, urlPath) {
    let safePath = resolveIn(baseDir, urlPath);
    if (!safePath) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('Not Found');
        return;
    }

    fs.readFile(safePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
            res.end('Not Found');
            return;
        }
        let mime = 'text/plain';
        if (safePath.endsWith('.html')) mime = 'text/html';
        else if (safePath.endsWith('.css')) mime = 'text/css';
        else if (safePath.endsWith('.js')) mime = 'text/javascript';
        res.writeHead(200, { 'Content-Type': mime + '; charset=UTF-8' });
        res.end(content, 'utf-8');
    });
}

const server = http.createServer(async (req, res) => {
    console.log(`[Node.js Server] ${req.method} ${req.url}`);

    try {
        if (req.url === '/' && req.method === 'GET') {
            fs.readFile(HOME_FILE, (err, content) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8' });
                    res.end('Error membaca home/index.html');
                    return;
                }
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.end(content, 'utf-8');
            });
            return;
        }

        if (req.url === '/ssr/products' && req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.end(await renderProductsPage());
            return;
        }

        if (req.url === '/ssr/add-product' && (req.method === 'GET' || req.method === 'POST')) {
            await renderAddProductPage(req, res);
            return;
        }

        if ((req.url === '/hybrid/' || req.url === '/hybrid') && req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.end(await renderHybridPage());
            return;
        }

        if (await handleProducts(req, res)) return;

        if (await handleSimulate(req, res)) return;

        // Static assets (node-app/assets/)
        if (req.url.startsWith('/assets/') && req.method === 'GET') {
            serveStatic(req, res, path.join(__dirname, 'assets'), req.url.replace(/^\/assets\//, ''));
            return;
        }

        // CSR Static files from node-app/csr/
        if (req.url.startsWith('/csr') && req.method === 'GET') {
            let reqPath = req.url.replace(/^\/csr/, '');
            if (reqPath === '' || reqPath === '/') reqPath = '/index.html';
            serveStatic(req, res, CSR_DIR, reqPath);
            return;
        }

        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('Not Found');
    } catch (err) {
        console.error('[Node.js Server] Error:', err.message);
        if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8' });
        }
        res.end('Internal Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Node.js server running on http://localhost:${PORT}`);
});
