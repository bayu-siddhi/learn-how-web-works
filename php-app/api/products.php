<?php
/**
 * PHP REST API Endpoint (JSON Provider)
 */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Bisa di-override via env DB_PATH (dipakai test agar terpisah dari database utama)
$dbPath = getenv('DB_PATH') ?: __DIR__ . '/../../database/database.sqlite';

try {
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $db->query("SELECT * FROM products ORDER BY id DESC");
        $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($products, JSON_PRETTY_PRINT);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || empty($input['name']) || empty($input['price'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Data tidak lengkap']);
            exit;
        }

        $stmt = $db->prepare("INSERT INTO products (name, price, description, stock) VALUES (:name, :price, :description, :stock)");
        $stmt->execute([
            ':name' => $input['name'],
            ':price' => (int)$input['price'],
            ':description' => $input['description'] ?? '',
            ':stock' => (int)($input['stock'] ?? 10)
        ]);

        http_response_code(201);
        echo json_encode(['message' => 'Produk berhasil ditambahkan via PHP API']);
        exit;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
    exit;
}
?>
