<?php
require_once 'vendor/autoload.php';

try {
    // Create a simple test to see if we can connect to the database
    $pdo = new PDO('pgsql:host=127.0.0.1;port=5432;dbname=edificio_db', 'postgres', '123456');
    echo "Database connection successful\n";

    // Try to query the estados_cuenta table
    $stmt = $pdo->query('SELECT * FROM estados_cuenta LIMIT 1');
    echo "Table query successful\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
