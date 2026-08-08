/**
 * Helper untuk menjalankan test integrasi (tanpa dependency eksternal).
 * Bukan file test — dipakai oleh tests/app.test.js.
 */
const { spawn, execFileSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TMP_DIR = path.join(__dirname, 'tmp');
const DB_PATH = path.join(ROOT, 'database', 'database.sqlite');
const TEST_DB_PATH = path.join(TMP_DIR, 'test.sqlite');

// Port test khusus agar tidak bentrok dengan server dev (8000 / 3000)
const NODE_PORT = 3010;
const PHP_PORT = 8010;

/**
 * Memastikan folder sementara tests/tmp/ tersedia.
 */
function ensureTmpDir() {
    fs.mkdirSync(TMP_DIR, { recursive: true });
}

/**
 * Membuat database test terpisah (tests/tmp/test.sqlite) via php database/init.php
 * dengan env DB_PATH. Database utama database/database.sqlite tidak pernah disentuh.
 */
function setupTestDatabase() {
    ensureTmpDir();
    if (fs.existsSync(TEST_DB_PATH)) fs.rmSync(TEST_DB_PATH, { force: true });
    execFileSync('php', ['database/init.php'], {
        cwd: ROOT,
        env: { ...process.env, DB_PATH: TEST_DB_PATH },
        stdio: 'pipe',
    });
}

/**
 * Menghapus database test beserta file sisa SQLite (-journal / -wal) jika ada.
 */
function cleanupTestDatabase() {
    if (fs.existsSync(TEST_DB_PATH)) fs.rmSync(TEST_DB_PATH, { force: true });
    for (const suffix of ['-journal', '-wal', '-shm']) {
        const extra = TEST_DB_PATH + suffix;
        if (fs.existsSync(extra)) fs.rmSync(extra, { force: true });
    }
}

/**
 * Menyediakan env untuk child process agar memakai database test.
 * @param {Object} [extra] - Variabel env tambahan.
 * @returns {Object}
 */
function testEnv(extra = {}) {
    return { ...process.env, DB_PATH: TEST_DB_PATH, ...extra };
}

/**
 * Menjalankan server sebagai child process (di luar proses test),
 * persis seperti menjalankan server di terminal biasa. Semua akses database
 * terjadi di dalam child process dengan env DB_PATH menunjuk database test.
 * @param {string} command - Perintah yang dijalankan (mis. 'node' / 'php').
 * @param {string[]} args - Argumen perintah.
 * @param {Object} [env] - Variabel env tambahan.
 * @returns {ChildProcess}
 */
function startServer(command, args, env = {}) {
    const child = spawn(command, args, {
        cwd: ROOT,
        env: { ...process.env, ...env },
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    child.stdout.on('data', () => {});
    child.stderr.on('data', () => {});
    return child;
}

/**
 * Menghentikan server child process dan menunggu prosesnya benar-benar mati.
 * @param {ChildProcess} child
 * @returns {Promise<void>}
 */
function stopServer(child) {
    return new Promise((resolve) => {
        if (!child || child.exitCode !== null) return resolve();
        child.once('exit', () => resolve());
        child.kill();
        setTimeout(resolve, 3000); // jaga-jaga bila sinyal tidak sampai
    });
}

/**
 * Mengirim HTTP request dengan path mentah (tidak dinormalisasi).
 * Penting untuk test path traversal.
 * @param {number} port
 * @param {string} method
 * @param {string} rawPath - Path persis seperti dikirim browser (bisa berisi '..').
 * @param {Object} [options]
 * @returns {Promise<{status: number, headers: Object, body: string}>}
 */
function request(port, method, rawPath, { body, headers = {} } = {}) {
    return new Promise((resolve, reject) => {
        const req = http.request({
            host: '127.0.0.1',
            port,
            method,
            path: rawPath,
            headers,
        }, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
        });
        req.on('error', reject);
        if (body) req.write(body);
        req.end();
    });
}

/**
 * Menunggu server siap menerima request.
 * @param {number} port
 * @param {number} [timeoutMs]
 * @returns {Promise<void>}
 */
async function waitForServer(port, timeoutMs = 8000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            await request(port, 'GET', '/');
            return;
        } catch (err) {
            await new Promise((r) => setTimeout(r, 200));
        }
    }
    throw new Error('Server tidak mau start di port ' + port);
}

module.exports = {
    ROOT,
    DB_PATH,
    TEST_DB_PATH,
    NODE_PORT,
    PHP_PORT,
    setupTestDatabase,
    cleanupTestDatabase,
    testEnv,
    startServer,
    stopServer,
    request,
    waitForServer,
};
