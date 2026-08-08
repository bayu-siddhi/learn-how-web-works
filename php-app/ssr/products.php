<?php
/**
 * PHP Server-Side Rendering (SSR) Demo
 */
// Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
$dbPath = getenv('DB_PATH') ?: __DIR__ . '/../../database/database.sqlite';
$products = [];
$error = null;

try {
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $stmt = $db->query("SELECT * FROM products ORDER BY id DESC");
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (Exception $e) {
    $error = $e->getMessage();
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP SSR - Daftar Produk</title>
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body>
    <header>
        <h1>Modul 1: Server-Side Rendering (SSR)</h1>
        <p>Server merakit HTML secara utuh sebelum dikirim ke browser</p>
    </header>

    <div class="container">
        <nav>
            <ul>
                <li><a href="/index.php">Home (Info)</a></li>
                <li><a href="/ssr/products.php" class="active">1. SSR</a></li>
                <li><a href="/ssr/add-product.php">2. Form POST</a></li>
                <li><a href="/csr/index.html">3. CSR (API)</a></li>
                <li><a href="/api/products.php">4. API (JSON)</a></li>
                <li><a href="/hybrid/index.php">5. Hybrid</a></li>
            </ul>
        </nav>

        <div class="stack-switch">
            <a href="http://localhost:3000" class="btn btn-secondary">Ke Node.js Stack →</a>
        </div>

        <div class="card">
            <h2>Prinsip Kerja Server-Side Rendering (SSR)</h2>
            <span class="badge">Pola: SSR</span>
            <p>Pada Server-Side Rendering, browser menerima <strong>HTML yang sudah siap tampil</strong>. Server memproses logika bisnis dan query database SQLite di komputer server, lalu menyatukannya dengan template HTML.</p>

            <div class="diagram">Browser                 Server (PHP)              Database (SQLite)
   │                         │                           │
   │── GET /ssr/products.php ─>│                           │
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
        </div>

        <div class="card">
            <h2>Contoh Format HTTP Headers di Balik Layar</h2>
            <h3>1. HTTP Request (Dikirim oleh Browser)</h3>
            <div class="code-box">GET /ssr/products.php HTTP/1.1
Host: localhost:8000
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
            <?php if ($error): ?>
                <p style="color: red;">Error: <?= htmlspecialchars($error) ?></p>
            <?php else: ?>
                <div class="product-grid">
                    <?php foreach ($products as $p): ?>
                        <div class="product-card">
                            <h3><?= htmlspecialchars($p['name']) ?></h3>
                            <div class="product-price">Rp <?= number_format($p['price'], 0, ',', '.') ?></div>
                            <div class="product-desc"><?= htmlspecialchars($p['description']) ?></div>
                            <div style="font-size: 0.8em; color: #888;">Stok di DB: <?= $p['stock'] ?> unit</div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>

        <div class="footer">How Web Works — PHP Stack</div>
    </div>
</body>
</html>
