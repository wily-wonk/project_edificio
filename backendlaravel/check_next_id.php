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

echo "Checking next available ID for rols table...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Check the next value of the sequence
    $stmt = $pdo->query("SELECT last_value FROM rols_id_rol_seq");
    $lastValue = $stmt->fetchColumn();

    echo "Last value in sequence: " . $lastValue . "\n";
    echo "Next available ID: " . ($lastValue + 1) . "\n";
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
