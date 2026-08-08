<?php
/**
 * PHP Simulate API Endpoint for Real Network Inspection
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');

// Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
$dbPath = getenv('DB_PATH') ?: __DIR__ . '/../../database/database.sqlite';

// Delay maksimal dibatasi 12 detik agar server PHP tidak membeku terlalu lama
// (dipakai SIM_WAIT_SECONDS = 12 di halaman home agar data tiba tepat di langkah ke-7)
$waitSeconds = min(max((int) ($_GET['wait'] ?? 0), 0), 12);

// Berikan sedikit delay agar proses terlihat nyata di Network Tab (Detik)
usleep($waitSeconds * 1_000_000);

try {
    $db = new PDO('sqlite:' . $dbPath);
    $stmt = $db->query("SELECT * FROM products");
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'status' => 'success',
        'message' => 'Simulasi HTTP Request & Response berhasil diproses oleh Server PHP dan Database SQLite.',
        'server_time' => date('Y-m-d H:i:s'),
        'total_products' => count($products),
        'products' => $products
    ], JSON_PRETTY_PRINT);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
