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

echo "Testing database connection...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();
    echo "✓ Database connection successful\n";

    // Test users table
    $stmt = $pdo->query("SELECT COUNT(*) FROM users");
    $count = $stmt->fetchColumn();
    echo "✓ Found $count records in users table\n";

    // Test personal_access_tokens table
    $stmt = $pdo->query("SELECT COUNT(*) FROM personal_access_tokens");
    $count = $stmt->fetchColumn();
    echo "✓ Found $count records in personal_access_tokens table\n";
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
