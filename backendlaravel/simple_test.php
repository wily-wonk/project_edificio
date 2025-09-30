<?php

// Test if the estados-cuenta endpoints are working
$token = '7|SQwxgnb5gcjHSPj5JDv2rIFEuG6jbATmjy1imb1gb0361b0b';

$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
        ],
    ],
]);

// Test getting all account statements
$result = file_get_contents('http://127.0.0.1:8000/api/estados-cuenta', false, $context);

if ($result === FALSE) {
    echo "Error occurred\n";
} else {
    echo "Get all account statements - Success:\n";
    echo $result . "\n\n";
}
