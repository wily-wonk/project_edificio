<?php

require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;
use App\Models\ReservaArea;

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

try {
    // Test if we can instantiate the ReservaArea model
    echo "Testing ReservaArea model...\n";
    $reservas = ReservaArea::all();
    echo "Found " . $reservas->count() . " reserva areas\n";

    // Test if we can instantiate the Pago model
    echo "Testing Pago model...\n";
    $pagos = \App\Models\Pago::with(['servicio', 'departamento', 'reserva'])->get();
    echo "Found " . $pagos->count() . " pagos\n";

    echo "All tests passed!\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
