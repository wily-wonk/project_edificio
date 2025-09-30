<?php

require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;
use App\Models\User;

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

echo "Testing user roles...\n";

try {
    // Find the admin user
    $user = User::where('email', 'admin@example.com')->first();

    if ($user) {
        echo "✓ Admin user found:\n";
        echo "  ID: " . $user->id . "\n";
        echo "  Name: " . $user->name . "\n";
        echo "  Email: " . $user->email . "\n";
        echo "  ID Persona: " . $user->id_persona . "\n";

        // Load the user's roles
        $roles = $user->roles;
        echo "  Number of roles: " . $roles->count() . "\n";

        if ($roles->count() > 0) {
            echo "  Roles:\n";
            foreach ($roles as $role) {
                echo "    - " . $role->nombre . " (" . $role->descripcion . ")\n";
            }
        }

        // Test hasRole method
        echo "  Has 'administrador' role: " . ($user->hasRole('administrador') ? 'Yes' : 'No') . "\n";
        echo "  Has 'Administrador' role: " . ($user->hasRole('Administrador') ? 'Yes' : 'No') . "\n";
        echo "  Has 'admin' role: " . ($user->hasRole('admin') ? 'Yes' : 'No') . "\n";

        // Test hasAnyRole method
        echo "  Has any of ['administrador', 'admin']: " . ($user->hasAnyRole(['administrador', 'admin']) ? 'Yes' : 'No') . "\n";
    } else {
        echo "✗ Admin user not found\n";
    }
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
