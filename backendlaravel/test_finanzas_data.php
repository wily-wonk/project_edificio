<?php
// test_finanzas_data.php
require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;
use App\Models\Pago;
use App\Models\Factura;
use App\Models\Nomina;
use App\Models\Notificacion;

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

echo "Testing financial data...\n";

try {
    // Test pagos data
    echo "=== PAGOS DATA ===\n";
    $pagos = Pago::with(['servicio', 'departamento', 'reserva'])->limit(3)->get();
    echo "Found " . $pagos->count() . " pagos\n";
    foreach ($pagos as $pago) {
        echo "Pago ID: " . $pago->id_pago . "\n";
        echo "  Concepto: " . $pago->concepto . "\n";
        echo "  Costo total: " . $pago->costo_total . "\n";
        echo "  Metodo: " . $pago->metodo . "\n";
        echo "  Servicio: " . ($pago->servicio ? $pago->servicio->nombre : 'N/A') . "\n";
        echo "  Departamento: " . ($pago->departamento ? $pago->departamento->nro_depa : 'N/A') . "\n";
        echo "  Reserva: " . ($pago->reserva ? $pago->reserva->id_reserva : 'N/A') . "\n";
        echo "\n";
    }

    // Test facturas data
    echo "=== FACTURAS DATA ===\n";
    $facturas = Factura::with(['residente', 'consumo'])->limit(3)->get();
    echo "Found " . $facturas->count() . " facturas\n";
    foreach ($facturas as $factura) {
        echo "Factura ID: " . $factura->id_factura . "\n";
        echo "  Fecha emision: " . $factura->fecha_emision . "\n";
        echo "  Monto total: " . $factura->monto_total . "\n";
        echo "  Residente: " . ($factura->residente ? $factura->residente->id_residente : 'N/A') . "\n";
        echo "  Consumo: " . ($factura->consumo ? $factura->consumo->id_consumo : 'N/A') . "\n";
        echo "\n";
    }

    // Test nominas data
    echo "=== NOMINAS DATA ===\n";
    $nominas = Nomina::with('empleado')->limit(3)->get();
    echo "Found " . $nominas->count() . " nominas\n";
    foreach ($nominas as $nomina) {
        echo "Nomina ID: " . $nomina->id_nomina . "\n";
        echo "  Salario base: " . $nomina->salario_base . "\n";
        echo "  Bono: " . $nomina->bono . "\n";
        echo "  Descuento: " . $nomina->descuento . "\n";
        echo "  Total: " . $nomina->total . "\n";
        echo "  Empleado: " . ($nomina->empleado ? $nomina->empleado->id_empleado : 'N/A') . "\n";
        echo "\n";
    }

    // Test notificaciones data
    echo "=== NOTIFICACIONES DATA ===\n";
    $notificaciones = Notificacion::with(['residente', 'empleado'])->limit(3)->get();
    echo "Found " . $notificaciones->count() . " notificaciones\n";
    foreach ($notificaciones as $notificacion) {
        echo "Notificacion ID: " . $notificacion->id_notificacion . "\n";
        echo "  Titulo: " . $notificacion->titulo . "\n";
        echo "  Mensaje: " . $notificacion->mensaje . "\n";
        echo "  Fecha envio: " . $notificacion->fecha_envio . "\n";
        echo "  Residente: " . ($notificacion->residente ? $notificacion->residente->id_residente : 'N/A') . "\n";
        echo "  Empleado: " . ($notificacion->empleado ? $notificacion->empleado->id_empleado : 'N/A') . "\n";
        echo "\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
