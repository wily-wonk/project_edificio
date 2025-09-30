<?php

require_once 'vendor/autoload.php';

// Load .env file
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

// Database configuration for PostgreSQL
$config = [
    'host'      => $_ENV['DB_HOST'],
    'port'      => $_ENV['DB_PORT'],
    'database'  => $_ENV['DB_DATABASE'],
    'username' => $_ENV['DB_USERNAME'],
    'password' => $_ENV['DB_PASSWORD'],
];

try {
    $dsn = "pgsql:host={$config['host']};port={$config['port']};dbname={$config['database']}";
    $pdo = new PDO($dsn, $config['username'], $config['password']);
    echo "Database connection successful\n";

    // First, let's get a resident and department to use for the test data
    $stmt = $pdo->query("SELECT id_residente FROM residentes LIMIT 1");
    $resident = $stmt->fetch(PDO::FETCH_ASSOC);

    $stmt = $pdo->query("SELECT id_departamento FROM departamentos LIMIT 1");
    $department = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$resident || !$department) {
        echo "No resident or department found. Please make sure you have data in residentes and departamentos tables.\n";
        exit(1);
    }

    $id_residente = $resident['id_residente'];
    $id_departamento = $department['id_departamento'];

    // Insert sample account statements
    $sql = "INSERT INTO estados_cuenta (
        id_residente, id_departamento, periodo, 
        saldo_anterior, cargos_mes, pagos_mes, saldo_actual, 
        fecha_generacion, observaciones
    ) VALUES (
        :id_residente, :id_departamento, :periodo,
        :saldo_anterior, :cargos_mes, :pagos_mes, :saldo_actual,
        :fecha_generacion, :observaciones
    )";

    $stmt = $pdo->prepare($sql);

    $sampleData = [
        [
            'periodo' => '2025-08',
            'saldo_anterior' => 1500.00,
            'cargos_mes' => 350.50,
            'pagos_mes' => 200.00,
            'saldo_actual' => 1650.50,
            'observaciones' => 'Estado de cuenta de agosto 2025'
        ],
        [
            'periodo' => '2025-09',
            'saldo_anterior' => 1650.50,
            'cargos_mes' => 420.75,
            'pagos_mes' => 300.00,
            'saldo_actual' => 1771.25,
            'observaciones' => 'Estado de cuenta de septiembre 2025'
        ]
    ];

    foreach ($sampleData as $data) {
        $stmt->execute([
            ':id_residente' => $id_residente,
            ':id_departamento' => $id_departamento,
            ':periodo' => $data['periodo'],
            ':saldo_anterior' => $data['saldo_anterior'],
            ':cargos_mes' => $data['cargos_mes'],
            ':pagos_mes' => $data['pagos_mes'],
            ':saldo_actual' => $data['saldo_actual'],
            ':fecha_generacion' => date('Y-m-d H:i:s'),
            ':observaciones' => $data['observaciones']
        ]);
        echo "Inserted account statement for period {$data['periodo']}\n";
    }

    echo "Sample data inserted successfully!\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
