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

echo "Testing login process...\n";

try {
    // Test basic connection
    $pdo = $capsule->getConnection()->getPdo();

    // Check if admin user exists
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute(['admin@example.com']);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user) {
        echo "✓ Admin user found:\n";
        echo "  ID: " . $user['id'] . "\n";
        echo "  Name: " . $user['name'] . "\n";
        echo "  Email: " . $user['email'] . "\n";
        echo "  Email verified at: " . $user['email_verified_at'] . "\n";
        echo "  ID Persona: " . $user['id_persona'] . "\n";

        // Check if user has a persona
        if ($user['id_persona']) {
            $stmt = $pdo->prepare("SELECT * FROM personas WHERE id_persona = ?");
            $stmt->execute([$user['id_persona']]);
            $persona = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($persona) {
                echo "✓ Persona found:\n";
                echo "  ID: " . $persona['id_persona'] . "\n";
                echo "  Nombres: " . $persona['nombres'] . "\n";
                echo "  Apellidos: " . $persona['apellidos'] . "\n";
                echo "  Correo: " . $persona['correo'] . "\n";

                // Check if user has administrator role
                $stmt = $pdo->prepare("SELECT * FROM rols WHERE id_persona = ?");
                $stmt->execute([$persona['id_persona']]);
                $roles = $stmt->fetchAll(PDO::FETCH_ASSOC);

                if ($roles) {
                    echo "✓ Roles found:\n";
                    foreach ($roles as $role) {
                        echo "  - " . $role['nombre'] . ": " . $role['descripcion'] . "\n";
                    }
                } else {
                    echo "⚠ No roles found for this user\n";
                }
            } else {
                echo "⚠ Persona not found\n";
            }
        } else {
            echo "⚠ User has no persona assigned\n";
        }
    } else {
        echo "✗ Admin user not found\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
