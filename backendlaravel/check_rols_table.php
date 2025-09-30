<?php

require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;

// Load .env file
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

// Configure database
$capsule = new Capsule;
$capsule->addConnection([
    'driver'    => $_ENV['DB_CONNECTION'],
    'host'      => $_ENV['DB_HOST'],
    'port'      => $_ENV['DB_PORT'],
    'database'  => $_ENV['DB_DATABASE'],
    'username'  => $_ENV['DB_USERNAME'],
    'password' => $_ENV['DB_PASSWORD'],
    'charset'   => 'utf8',
    'prefix'    => '',
    'schema'    => 'public',
]);

$capsule->setAsGlobal();
$capsule->bootEloquent();

echo "Checking rols table structure...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Check table structure
    $stmt = $pdo->query("SELECT column_name, data_type, is_nullable, column_default FROM information_schema.columns WHERE table_name = 'rols'");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if ($columns) {
        echo "✓ Rols table structure:\n";
        foreach ($columns as $column) {
            echo "  " . $column['column_name'] . " (" . $column['data_type'] . ")";
            if ($column['is_nullable'] === 'NO') {
                echo " NOT NULL";
            }
            if ($column['column_default']) {
                echo " DEFAULT " . $column['column_default'];
            }
            echo "\n";
        }
    } else {
        echo "⚠ Could not get table structure\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
