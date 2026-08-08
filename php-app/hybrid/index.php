<?php
/**
 * Hybrid SSR + API Demo
 */
// Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
$dbPath = getenv('DB_PATH') ?: __DIR__ . '/../../database/database.sqlite';
$products = [];

try {
    $db = new PDO('sqlite:' . $dbPath);
    $stmt = $db->query("SELECT id, name, price, description FROM products ORDER BY id DESC");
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
    <title>PHP Hybrid - SSR + API</title>
    <link rel="stylesheet" href="/assets/style.css">
    <style>
        :root { --primary: #8e24aa; --primary-dark: #4a148c; --primary-soft: #f3e5f5; --box-bg: #f3e5f5; --box-border: #8e24aa; --box-text: #8e24aa; }
    </style>
</head>
<body>
    <header>
        <h1>Modul 4: Hybrid Approach (SSR + API)</h1>
        <p>Gabungan Server-Side Rendering untuk konten utama & API Call untuk data realtime</p>
    </header>

    <div class="container">
        <nav>
            <ul>
                <li><a href="/index.php">Home (Info)</a></li>
                <li><a href="/ssr/products.php">1. SSR</a></li>
                <li><a href="/ssr/add-product.php">2. Form POST</a></li>
                <li><a href="/csr/index.html">3. CSR (API)</a></li>
                <li><a href="/api/products.php">4. API (JSON)</a></li>
                <li><a href="/hybrid/index.php" class="active">5. Hybrid</a></li>
            </ul>
        </nav>

        <div class="stack-switch">
            <a href="http://localhost:3000" class="btn btn-secondary">Ke Node.js Stack →</a>
        </div>

        <div class="card">
            <h2>Bagaimana Pendekatan Hybrid Bekerja?</h2>
            <span class="badge">Pola: Hybrid SSR + CSR API</span>
            <p>1. <strong>Server Merender Halaman Dasar (SSR):</strong> Nama produk dan deskripsi langsung dirender oleh server saat pertama kali dibuka.</p>
            <p>2. <strong>Browser Mengambil Data Realtime via API (CSR):</strong> Informasi stok produk yang sering berubah dimuat via <code>fetch()</code> ke endpoint API secara asynchronous setelah halaman tampil.</p>

            <div class="learn-box">
                <h4>Mengapa Menggunakan Hybrid?</h4>
                <p>Website besar seperti Tokopedia atau Shopee menggunakan pola Hybrid: Halaman utama dirender server agar cepat dan bagus untuk SEO Google, sedangkan promo/stok/rekomendasi dimuat via API secara bertahap.</p>
            </div>
        </div>

        <div class="card">
            <h2>Daftar Produk (Hybrid Model)</h2>
            <div class="product-grid">
                <?php foreach ($products as $p): ?>
                    <div class="product-card">
                        <h3><?= htmlspecialchars($p['name']) ?></h3>
                        <div class="product-price">Rp <?= number_format($p['price'], 0, ',', '.') ?></div>
                        <p style="font-size: 0.9em; color: #666; margin-bottom: 10px;"><?= htmlspecialchars($p['description']) ?></p>
                        <div>
                            Status Stok: <span class="stock-tag" id="stock-<?= $p['id'] ?>">Memuat stok via API...</span>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <div class="footer">How Web Works — PHP Stack</div>
    </div>

    <script>
        // Menerima data stok secara terpisah via API (CSR Async)
        document.addEventListener('DOMContentLoaded', async () => {
            try {
                const res = await fetch('/api/products.php');
                const data = await res.json();

                data.forEach(item => {
                    const el = document.getElementById('stock-' + item.id);
                    if (el) {
                        el.textContent = item.stock + ' unit tersedia';
                        el.style.background = '#d4edda';
                        el.style.color = '#155724';
                    }
                });
            } catch (err) {
                console.error('Gagal memuat stok:', err);
            }
        });
    </script>
</body>
</html>
