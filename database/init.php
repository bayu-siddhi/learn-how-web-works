<?php
/**
 * Inisialisasi Database SQLite
 * 
 * Skrip ini membuat database SQLite dan mengisi data awal (seed data).
 * Cukup jalankan sekali: php database/init.php
 */

// Bisa di-override via env DB_PATH (dipakai test agar database utama tidak disentuh)
$dbPath = getenv('DB_PATH') ?: __DIR__ . '/database.sqlite';

if (file_exists($dbPath)) {
    unlink($dbPath);
    echo "Database lama dihapus.\n";
}

try {
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Buat tabel products
    $db->exec("
        CREATE TABLE products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            description TEXT NOT NULL,
            stock INTEGER DEFAULT 10,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ");

    echo "Tabel 'products' berhasil dibuat.\n";

    // Seed data
    $products = [
        ['Laptop ASUS VivoBook', 8500000, 'Laptop ringan untuk kerja sehari-hari. Layar 14 inci, RAM 8GB, SSD 512GB.', 15],
        ['Keyboard Mechanical', 750000, 'Keyboard mekanik dengan switch Cherry MX. Cocok untuk mengetik cepat dan nyaman.', 25],
        ['Mouse Logitech MX', 450000, 'Mouse wireless ergonomic. Cocok untuk penggunaan jangka panjang di kantor.', 40],
        ['Monitor LG 24"', 2200000, 'Monitor IPS 24 inci. Resolusi Full HD 1920x1080. Warna akurat untuk desain.', 8],
        ['Headset Sony WH-1000XM5', 3500000, 'Headset noise cancelling. Nyaman untuk bekerja di tempat bising.', 12],
    ];

    $stmt = $db->prepare("INSERT INTO products (name, price, description, stock) VALUES (:name, :price, :description, :stock)");

    foreach ($products as $product) {
        $stmt->execute([
            ':name' => $product[0],
            ':price' => $product[1],
            ':description' => $product[2],
            ':stock' => $product[3],
        ]);
        echo "Data produk '{$product[0]}' berhasil dimasukkan.\n";
    }

    $db = null;
    echo "\nSelesai! Database dibuat di: {$dbPath}\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
