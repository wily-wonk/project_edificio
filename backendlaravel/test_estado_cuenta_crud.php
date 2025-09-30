<?php

$token = '7|SQwxgnb5gcjHSPj5JDv2rIFEuG6jbATmjy1imb1gb0361b0b'; // Use the token from the previous response

// First, let's get a resident and department to use for the test data
$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
        ],
    ],
]);

// Get resident
$residentResult = file_get_contents('http://127.0.0.1:8000/api/residentes?per_page=1', false, $context);
$residentData = json_decode($residentResult, true);
$id_residente = $residentData['data'][0]['id_residente'];

// Get department
$deptResult = file_get_contents('http://127.0.0.1:8000/api/departamentos?per_page=1', false, $context);
$deptData = json_decode($deptResult, true);
$id_departamento = $deptData['data'][0]['id_departamento'];

// Test creating a new account statement
$newEstado = [
    'id_residente' => $id_residente,
    'id_departamento' => $id_departamento,
    'periodo' => '2025-10',
    'saldo_anterior' => 1771.25,
    'cargos_mes' => 450.00,
    'pagos_mes' => 350.00,
    'saldo_actual' => 1871.25,
    'fecha_generacion' => date('Y-m-d H:i:s'),
    'observaciones' => 'Estado de cuenta de octubre 2025'
];

// Create new account statement
$createContext = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
        ],
        'content' => json_encode($newEstado)
    ],
]);

$createResult = file_get_contents('http://127.0.0.1:8000/api/estados-cuenta', false, $createContext);
echo "Create Result:\n";
echo $createResult . "\n\n";

// Get the created account statement ID
$createdData = json_decode($createResult, true);
$estadoId = $createdData['data']['id'] ?? null;

if ($estadoId) {
    // Test updating the account statement
    $updateData = [
        'observaciones' => 'Estado de cuenta de octubre 2025 - Actualizado'
    ];

    $updateContext = stream_context_create([
        'http' => [
            'method' => 'PUT',
            'header' => [
                'Authorization: Bearer ' . $token,
                'Content-Type: application/json',
            ],
            'content' => json_encode($updateData)
        ],
    ]);

    $updateResult = file_get_contents('http://127.0.0.1:8000/api/estados-cuenta/' . $estadoId, false, $updateContext);
    echo "Update Result:\n";
    echo $updateResult . "\n\n";

    // Test deleting the account statement
    $deleteContext = stream_context_create([
        'http' => [
            'method' => 'DELETE',
            'header' => [
                'Authorization: Bearer ' . $token,
                'Content-Type: application/json',
            ],
        ],
    ]);

    $deleteResult = file_get_contents('http://127.0.0.1:8000/api/estados-cuenta/' . $estadoId, false, $deleteContext);
    echo "Delete Result:\n";
    echo $deleteResult . "\n\n";
}

echo "CRUD tests completed!\n";
