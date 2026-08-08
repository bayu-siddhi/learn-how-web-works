<?php
/**
 * PHP Form Handling (HTTP POST) Demo
 */
$message = null;
$error = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $price = trim($_POST['price'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $stock = (int)($_POST['stock'] ?? 10);

    if (empty($name) || empty($price) || empty($description)) {
        $error = "Semua kolom wajib diisi!";
    } else {
        try {
            // Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
            $dbPath = getenv('DB_PATH') ?: __DIR__ . '/../../database/database.sqlite';
            $db = new PDO('sqlite:' . $dbPath);
            $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            $stmt = $db->prepare("INSERT INTO products (name, price, description, stock) VALUES (:name, :price, :description, :stock)");
            $stmt->execute([
                ':name' => $name,
                ':price' => (int)$price,
                ':description' => $description,
                ':stock' => $stock
            ]);

            $message = "Produk berhasil disimpan ke database SQLite!";
        } catch (Exception $e) {
            $error = "Gagal menyimpan: " . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP SSR - Tambah Produk (Form POST)</title>
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body>
    <header>
        <h1>Modul 2: Form Handling & HTTP POST</h1>
        <p>Proses pengiriman data dari browser ke server untuk disimpan di database</p>
    </header>

    <div class="container">
        <nav>
            <ul>
                <li><a href="/index.php">Home (Info)</a></li>
                <li><a href="/ssr/products.php">1. SSR</a></li>
                <li><a href="/ssr/add-product.php" class="active">2. Form POST</a></li>
                <li><a href="/csr/index.html">3. CSR (API)</a></li>
                <li><a href="/api/products.php">4. API (JSON)</a></li>
                <li><a href="/hybrid/index.php">5. Hybrid</a></li>
            </ul>
        </nav>

        <div class="stack-switch">
            <a href="http://localhost:3000" class="btn btn-secondary">Ke Node.js Stack →</a>
        </div>

        <div class="card">
            <h2>Alur Pengiriman Form (HTTP POST)</h2>
            <div class="diagram">Pengguna Mengisi Form -> Klik "Simpan Produk"
       │
       ▼
Browser Membuat HTTP POST Request (Body membawa data form)
       │
       ▼
Server Menerima Data dari Body Request
       │
       ▼
Server Validasi & Eksekusi SQL INSERT INTO products di SQLite
       │
       ▼
Server Mengirimkan Kembali Response HTML (Pesan Sukses/Gagal)</div>
        </div>

        <div class="card">
            <h2>Form Input Produk</h2>
            <span class="badge">Pola: HTML Form → HTTP POST → Database</span>

            <?php if ($message): ?>
                <div class="alert-success">
                    <?= htmlspecialchars($message) ?> 
                    <a href="/ssr/products.php" style="color: #155724; font-weight: bold; margin-left: 10px;">Lihat Hasil di Halaman SSR →</a>
                </div>
            <?php endif; ?>

            <?php if ($error): ?>
                <div class="alert-error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>

            <form method="POST" action="">
                <div class="form-group">
                    <label for="name">Nama Produk</label>
                    <input type="text" id="name" name="name" required placeholder="Contoh: MicroSD 128GB">
                </div>
                <div class="form-group">
                    <label for="price">Harga (Rupiah)</label>
                    <input type="number" id="price" name="price" required placeholder="Contoh: 250000">
                </div>
                <div class="form-group">
                    <label for="stock">Jumlah Stok</label>
                    <input type="number" id="stock" name="stock" value="10" required>
                </div>
                <div class="form-group">
                    <label for="description">Deskripsi</label>
                    <textarea id="description" name="description" required placeholder="Spesifikasi singkat..."></textarea>
                </div>
                <button type="submit" class="btn">Simpan Produk (HTTP POST)</button>
            </form>
        </div>

        <div class="footer">How Web Works — PHP Stack</div>
    </div>
</body>
</html>
