<?php
// Simple database connection test and data creation
echo "Testing database connection...\n";

// Database configuration
$host = 'localhost';
$dbname = 'sisedificiocontrol';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    echo "Database connection successful!\n";

    // Check if nominas table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'nominas'");
    $tableExists = $stmt->fetch();

    if ($tableExists) {
        echo "Nominas table exists.\n";

        // Check if there's any data
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM nominas");
        $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

        echo "Nominas count: $count\n";

        if ($count == 0) {
            echo "Creating test data...\n";

            // First check if we have employees
            $stmt = $pdo->query("SELECT COUNT(*) as count FROM empleados");
            $empCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

            echo "Empleados count: $empCount\n";

            if ($empCount == 0) {
                echo "Creating test employee...\n";
                // Create a test employee
                $stmt = $pdo->prepare("INSERT INTO empleados (cargo, turno, sueldo, id_persona, id_solicitud, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())");
                $stmt->execute(['Desarrollador', 'Diurno', 3500.00, 1, 1]);
                $empleadoId = $pdo->lastInsertId();
                echo "Created employee with ID: $empleadoId\n";
            } else {
                // Get first employee
                $stmt = $pdo->query("SELECT id_empleado FROM empleados LIMIT 1");
                $empleadoId = $stmt->fetch(PDO::FETCH_ASSOC)['id_empleado'];
                echo "Using existing employee with ID: $empleadoId\n";
            }

            // Create test payroll records
            $stmt = $pdo->prepare("INSERT INTO nominas (id_empleado, salario_base, bono, descuento, total, fecha_pago, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())");
            $stmt->execute([$empleadoId, 3500.00, 500.00, 200.00, 3800.00, date('Y-m-d')]);
            echo "Created test payroll record.\n";
        }

        // Display some data
        $stmt = $pdo->query("SELECT * FROM nominas LIMIT 5");
        $nominas = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo "Sample nominas data:\n";
        foreach ($nominas as $nomina) {
            print_r($nomina);
        }
    } else {
        echo "Nominas table does not exist!\n";
    }
} catch (PDOException $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
}
