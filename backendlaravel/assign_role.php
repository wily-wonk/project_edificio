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

echo "Assigning administrator role to persona ID 4...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Insert the role directly
    $stmt = $pdo->prepare("INSERT INTO rols (nombre, descripcion, id_persona, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())");
    $result = $stmt->execute(['Administrador', 'Gestiona el edificio', 4]);

    if ($result) {
        echo "✓ Role assigned successfully\n";
    } else {
        echo "✗ Failed to assign role\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
