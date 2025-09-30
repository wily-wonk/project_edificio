<?php
// test_models.php
require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;
use App\Models\ReservaArea;
use App\Models\Pago;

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

    // Test reserva_areas table
    $stmt = $pdo->query("SELECT COUNT(*) FROM reserva_areas");
    $count = $stmt->fetchColumn();
    echo "✓ Found $count records in reserva_areas table\n";

    // Test pagos table
    $stmt = $pdo->query("SELECT COUNT(*) FROM pagos");
    $count = $stmt->fetchColumn();
    echo "✓ Found $count records in pagos table\n";

    // Test ReservaArea model
    echo "Testing ReservaArea model...\n";
    $reservas = ReservaArea::limit(5)->get();
    echo "✓ ReservaArea model working, found " . $reservas->count() . " records\n";

    // Test Pago model with relationships
    echo "Testing Pago model with relationships...\n";
    $pagos = Pago::with(['servicio', 'departamento', 'reserva'])->limit(5)->get();
    echo "✓ Pago model with relationships working, found " . $pagos->count() . " records\n";

    echo "All tests passed!\n";
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
