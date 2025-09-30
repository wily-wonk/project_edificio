<?php
// Simple database test
require_once 'vendor/autoload.php';

use Illuminate\Database\Capsule\Manager as Capsule;

// Initialize database connection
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

echo "Database connection test:\n";

try {
    // Test connection
    $conn = $capsule::connection();
    echo "Connection successful!\n";

    // Test if tables exist
    $tables = $conn->select("SHOW TABLES");
    echo "Tables in database:\n";
    foreach ($tables as $table) {
        $tableName = array_values((array)$table)[0];
        echo "- " . $tableName . "\n";
    }

    // Check if nominas table exists and has data
    if (in_array('nominas', array_column($tables, array_keys((array)$tables[0])[0]))) {
        $nominas = $conn->select("SELECT * FROM nominas LIMIT 5");
        echo "\nNominas table data:\n";
        echo "Count: " . count($nominas) . "\n";
        foreach ($nominas as $nomina) {
            print_r($nomina);
        }
    } else {
        echo "\nNominas table not found!\n";
    }

    // Check if empleados table exists and has data
    if (in_array('empleados', array_column($tables, array_keys((array)$tables[0])[0]))) {
        $empleados = $conn->select("SELECT * FROM empleados LIMIT 5");
        echo "\nEmpleados table data:\n";
        echo "Count: " . count($empleados) . "\n";
        foreach ($empleados as $empleado) {
            print_r($empleado);
        }
    } else {
        echo "\nEmpleados table not found!\n";
    }

    // Check if personas table exists and has data
    if (in_array('personas', array_column($tables, array_keys((array)$tables[0])[0]))) {
        $personas = $conn->select("SELECT * FROM personas LIMIT 5");
        echo "\nPersonas table data:\n";
        echo "Count: " . count($personas) . "\n";
        foreach ($personas as $persona) {
            print_r($persona);
        }
    } else {
        echo "\nPersonas table not found!\n";
    }
} catch (Exception $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
}
