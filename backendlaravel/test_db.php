<?php

require_once 'vendor/autoload.php';

// Load .env file
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

// Database configuration
$config = [
    'driver'    => $_ENV['DB_CONNECTION'],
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

    // Check if the estados_cuenta table exists
    $stmt = $pdo->query("SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'estados_cuenta'
    )");

    $exists = $stmt->fetchColumn();

    if ($exists) {
        echo "Table 'estados_cuenta' exists\n";

        // Try to query the table
        $stmt = $pdo->query("SELECT COUNT(*) FROM estados_cuenta");
        $count = $stmt->fetchColumn();
        echo "Number of records in 'estados_cuenta': $count\n";
    } else {
        echo "Table 'estados_cuenta' does not exist\n";
    }
} catch (Exception $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
}
