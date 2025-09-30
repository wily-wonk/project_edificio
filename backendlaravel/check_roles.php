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

echo "Checking roles...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Check roles table
    $stmt = $pdo->query("SELECT * FROM rols");
    $roles = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if ($roles) {
        echo "✓ Roles found:\n";
        foreach ($roles as $role) {
            echo "  ID: " . $role['id_rol'] . "\n";
            echo "  Nombre: " . $role['nombre'] . "\n";
            echo "  Descripcion: " . $role['descripcion'] . "\n";
            echo "  ID Persona: " . $role['id_persona'] . "\n";
            echo "  ---\n";
        }
    } else {
        echo "⚠ No roles found\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
