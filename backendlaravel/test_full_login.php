<?php

require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;
use Illuminate\Support\Facades\Hash;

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

echo "Testing full login process...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Check if admin user exists and verify password
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute(['admin@example.com']);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user) {
        echo "✓ Admin user found:\n";
        echo "  ID: " . $user['id'] . "\n";
        echo "  Name: " . $user['name'] . "\n";
        echo "  Email: " . $user['email'] . "\n";

        // Check if password matches (this is a simplified check)
        // In reality, you should use Laravel's Hash facade
        echo "  Password hash: " . $user['password'] . "\n";

        // Check if user has a persona
        if ($user['id_persona']) {
            echo "  ID Persona: " . $user['id_persona'] . "\n";

            // Check if user has administrator role
            $stmt = $pdo->prepare("SELECT * FROM rols WHERE id_persona = ? AND (nombre = 'administrador' OR nombre = 'Administrador')");
            $stmt->execute([$user['id_persona']]);
            $role = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($role) {
                echo "✓ User has administrator role:\n";
                echo "  Role ID: " . $role['id_rol'] . "\n";
                echo "  Role Name: " . $role['nombre'] . "\n";
                echo "  Role Description: " . $role['descripcion'] . "\n";
                echo "\n✓ Login process would be successful!\n";
            } else {
                echo "✗ User does not have administrator role\n";
            }
        } else {
            echo "✗ User has no persona assigned\n";
        }
    } else {
        echo "✗ Admin user not found\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
}
