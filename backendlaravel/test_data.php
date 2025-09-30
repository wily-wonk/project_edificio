<?php
require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;

// Initialize Laravel's database component
$capsule = new Capsule;
$capsule->addConnection([
    'driver' => 'mysql',
    'host' => 'localhost',
    'database' => 'sisedificiocontrol',
    'username' => 'root',
    'password' => '',
    'charset' => 'utf8',
    'collation' => 'utf8_unicode_ci',
    'prefix' => '',
]);

$capsule->setAsGlobal();
$capsule->bootEloquent();

// Test query
try {
    $nominas = Capsule::table('nominas')->get();
    echo "Nominas found: " . count($nominas) . "\n";

    foreach ($nominas as $nomina) {
        echo "ID: " . $nomina->id_nomina . "\n";
        echo "Salario Base: " . $nomina->salario_base . "\n";
        echo "Bono: " . $nomina->bono . "\n";
        echo "Descuento: " . $nomina->descuento . "\n";
        echo "Total: " . $nomina->total . "\n";
        echo "Fecha Pago: " . $nomina->fecha_pago . "\n";
        echo "---\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
