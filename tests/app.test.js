/**
 * Test integrasi kedua stack (Node.js & PHP) + database bersama.
 * Memakai test runner bawaan Node.js (`node:test`) — tanpa dependency eksternal.
 *
 * Jalankan: node --test
 *
 * Alur: buat database test terpisah (tests/tmp/test.sqlite) -> mulai kedua server
 *       di port test (3010 & 8010) dengan env DB_PATH -> jalankan semua test
 *       -> hentikan server -> hapus database test.
 */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('child_process');
const helpers = require('./helpers');

let nodeServer;
let phpServer;

before(async () => {
    try {
        helpers.setupTestDatabase();
        nodeServer = helpers.startServer('node', ['node-app/server.js'], helpers.testEnv({ PORT: String(helpers.NODE_PORT) }));
        phpServer = helpers.startServer('php', ['-S', `127.0.0.1:${helpers.PHP_PORT}`, '-t', 'php-app'], helpers.testEnv());
        await Promise.all([
            helpers.waitForServer(helpers.NODE_PORT),
            helpers.waitForServer(helpers.PHP_PORT),
        ]);
    } catch (err) {
        await helpers.stopServer(nodeServer);
        await helpers.stopServer(phpServer);
        throw err;
    }
});

after(async () => {
    await helpers.stopServer(nodeServer);
    await helpers.stopServer(phpServer);
    helpers.cleanupTestDatabase();
});

// ---------------------------------------------------------------------------
// Node.js stack
// ---------------------------------------------------------------------------

test('Node: semua route utama mengembalikan 200', async () => {
    const paths = [
        '/',
        '/ssr/products',
        '/ssr/add-product',
        '/hybrid/',
        '/api/products',
        '/csr/',
        '/assets/style.css',
    ];
    for (const p of paths) {
        const res = await helpers.request(helpers.NODE_PORT, 'GET', p);
        assert.equal(res.status, 200, `GET ${p}`);
    }
});

test('Node: route tidak dikenal mengembalikan 404', async () => {
    const res = await helpers.request(helpers.NODE_PORT, 'GET', '/tidak-ada');
    assert.equal(res.status, 404);
});

test('Node: path traversal ditolak (404)', async () => {
    const attempts = [
        '/csr/../server.js',
        '/assets/../api/db.js',
        '/csr/%2e%2e/server.js',
        '/assets/%2e%2e/api/products.js',
    ];
    for (const p of attempts) {
        const res = await helpers.request(helpers.NODE_PORT, 'GET', p);
        assert.equal(res.status, 404, `GET ${p}`);
        assert.ok(!res.body.includes('server.js'), `GET ${p} tidak boleh membocorkan isi file`);
    }
});

test('Node: GET /api/products mengembalikan JSON daftar produk', async () => {
    const res = await helpers.request(helpers.NODE_PORT, 'GET', '/api/products');
    assert.equal(res.status, 200);
    assert.match(res.headers['content-type'], /application\/json/);
    const products = JSON.parse(res.body);
    assert.ok(Array.isArray(products), 'body harus berupa array JSON');
    assert.ok(products.length >= 5, 'DB seed harus berisi minimal 5 produk');
});

test('Node: POST /api/products (JSON) -> 201 dan produk terlihat di GET', async () => {
    const post = await helpers.request(helpers.NODE_PORT, 'POST', '/api/products', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Produk Test Node', price: 123456, description: 'dibuat oleh test', stock: 3 }),
    });
    assert.equal(post.status, 201);

    const list = await helpers.request(helpers.NODE_PORT, 'GET', '/api/products');
    assert.match(list.body, /Produk Test Node/);
});

test('Node: POST /api/products dengan data tidak lengkap -> 400', async () => {
    const post = await helpers.request(helpers.NODE_PORT, 'POST', '/api/products', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: 5000 }),
    });
    assert.equal(post.status, 400);
});

test('Node: POST /ssr/add-product (form) -> 200 + pesan sukses', async () => {
    const post = await helpers.request(helpers.NODE_PORT, 'POST', '/ssr/add-product', {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'name=Produk+Form+Test&price=5000&description=via+form&stock=2',
    });
    assert.equal(post.status, 200);
    assert.match(post.body, /Produk berhasil disimpan/);
});

test('Node: API mengirim header CORS', async () => {
    const res = await helpers.request(helpers.NODE_PORT, 'GET', '/api/products');
    assert.equal(res.headers['access-control-allow-origin'], '*');
});

test('Node: /simulate-api path eksak, prefix salah -> 404', async () => {
    const ok = await helpers.request(helpers.NODE_PORT, 'GET', '/simulate-api?wait=0');
    assert.equal(ok.status, 200);
    assert.match(ok.body, /Simulasi/);

    const bad = await helpers.request(helpers.NODE_PORT, 'GET', '/simulate-apixyz?wait=0');
    assert.equal(bad.status, 404);
});

test('Node: /simulate-api?wait=1 memakan waktu sekitar 1 detik', async () => {
    const start = Date.now();
    await helpers.request(helpers.NODE_PORT, 'GET', '/simulate-api?wait=1');
    const elapsed = Date.now() - start;
    assert.ok(elapsed >= 800, `wait=1 seharusnya ~1s, aktual ${elapsed}ms`);
});

test('Node: /simulate-api non-blocking (2 request paralel tidak saling menunggu)', async () => {
    const start = Date.now();
    await Promise.all([
        helpers.request(helpers.NODE_PORT, 'GET', '/simulate-api?wait=2'),
        helpers.request(helpers.NODE_PORT, 'GET', '/simulate-api?wait=2'),
    ]);
    const elapsed = Date.now() - start;
    assert.ok(elapsed < 3500, `dua request wait=2 seharusnya selesai paralel (~2s), aktual ${elapsed}ms`);
});

test('Node: nama produk ber-<script> di-escape di halaman SSR (anti XSS)', async () => {
    await helpers.request(helpers.NODE_PORT, 'POST', '/api/products', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: '<script>alert(1)</script>', price: 1, description: '<b>teks</b>', stock: 1 }),
    });

    const page = await helpers.request(helpers.NODE_PORT, 'GET', '/ssr/products');
    assert.ok(!page.body.includes('<script>alert(1)</script>'), 'tag script mentah tidak boleh muncul');
    assert.ok(page.body.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), 'harus tampil dalam bentuk escape');
});

// ---------------------------------------------------------------------------
// PHP stack
// ---------------------------------------------------------------------------

test('PHP: semua route utama mengembalikan 200', async () => {
    const paths = [
        '/',
        '/ssr/products.php',
        '/ssr/add-product.php',
        '/csr/index.html',
        '/api/products.php',
        '/hybrid/index.php',
        '/assets/style.css',
    ];
    for (const p of paths) {
        const res = await helpers.request(helpers.PHP_PORT, 'GET', p);
        assert.equal(res.status, 200, `GET ${p}`);
    }
});

test('PHP: route tidak dikenal mengembalikan 404', async () => {
    const res = await helpers.request(helpers.PHP_PORT, 'GET', '/tidak-ada.php');
    assert.equal(res.status, 404);
});

test('PHP: path traversal ditolak (404)', async () => {
    // Catatan: server PHP menormalkan '/../x' menjadi '/x' sebelum meresolusi file di docroot,
    // jadi gunakan nama yang dijamin tidak ada di php-app/ agar selalu 404.
    const attempts = [
        '/../run.sh',
        '/../database/init.php',
        '/../secrets.txt',
    ];
    for (const p of attempts) {
        const res = await helpers.request(helpers.PHP_PORT, 'GET', p);
        assert.equal(res.status, 404, `GET ${p}`);
        assert.ok(!res.body.includes('<?php'), `GET ${p} tidak boleh membocorkan isi file`);
    }
});

test('PHP: GET /api/products.php mengembalikan JSON', async () => {
    const res = await helpers.request(helpers.PHP_PORT, 'GET', '/api/products.php');
    assert.equal(res.status, 200);
    assert.match(res.headers['content-type'], /application\/json/);
    assert.ok(Array.isArray(JSON.parse(res.body)));
});

test('PHP: POST /api/products.php (JSON) -> 201', async () => {
    const post = await helpers.request(helpers.PHP_PORT, 'POST', '/api/products.php', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Produk Via PHP Test', price: 7000, description: 'dari test', stock: 4 }),
    });
    assert.equal(post.status, 201);
});

test('PHP: POST /ssr/add-product.php (form) -> 200 + pesan sukses', async () => {
    const post = await helpers.request(helpers.PHP_PORT, 'POST', '/ssr/add-product.php', {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'name=Produk+PHP+Form&price=8000&description=via+form&stock=6',
    });
    assert.equal(post.status, 200);
    assert.match(post.body, /Produk berhasil disimpan/);
});

test('PHP: API mengirim header CORS', async () => {
    const res = await helpers.request(helpers.PHP_PORT, 'GET', '/api/products.php');
    assert.equal(res.headers['access-control-allow-origin'], '*');
});

test('PHP: /api/simulate.php?wait=1 memakan waktu sekitar 1 detik', async () => {
    const start = Date.now();
    await helpers.request(helpers.PHP_PORT, 'GET', '/api/simulate.php?wait=1');
    const elapsed = Date.now() - start;
    assert.ok(elapsed >= 800, `wait=1 seharusnya ~1s, aktual ${elapsed}ms`);
});

test('PHP: nama produk ber-<script> di-escape di halaman SSR (anti XSS)', async () => {
    await helpers.request(helpers.PHP_PORT, 'POST', '/api/products.php', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: '<script>alert(2)</script>', price: 2, description: '<i>x</i>', stock: 1 }),
    });

    const page = await helpers.request(helpers.PHP_PORT, 'GET', '/ssr/products.php');
    assert.ok(!page.body.includes('<script>alert(2)</script>'), 'tag script mentah tidak boleh muncul');
    assert.ok(page.body.includes('&lt;script&gt;alert(2)&lt;/script&gt;'), 'harus tampil dalam bentuk escape');
});

// ---------------------------------------------------------------------------
// Database bersama (kedua stack berbagi database/database.sqlite)
// ---------------------------------------------------------------------------

test('DB: produk yang ditambah via Node API terlihat di API PHP (DB bersama)', async () => {
    await helpers.request(helpers.NODE_PORT, 'POST', '/api/products', {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Produk Shared DB', price: 999, description: 'dibuat via Node', stock: 1 }),
    });

    const phpList = await helpers.request(helpers.PHP_PORT, 'GET', '/api/products.php');
    assert.match(phpList.body, /Produk Shared DB/);
});

test('DB: fungsi node-app/api/db.js bekerja (via child process)', () => {
    const script = `
        const { getProductsFromDB, insertProduct } = require('./node-app/api/db.js');
        (async () => {
            const id = insertProduct('Produk DB Unit Test', 111, 'dari unit test', 9);
            if (id === -1) throw new Error('insert gagal');
            const list = await getProductsFromDB(0);
            const found = list.find(p => p.name === 'Produk DB Unit Test');
            if (!found) throw new Error('produk tidak ditemukan setelah insert');
            console.log('OK id=' + id);
        })().catch(e => { console.error(e.message); process.exit(1); });
    `;
    const out = execFileSync('node', ['-e', script], {
        cwd: helpers.ROOT,
        env: helpers.testEnv(),
        encoding: 'utf8',
    });
    assert.match(out, /OK id=/);
});
