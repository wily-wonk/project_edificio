<?php

$token = '7|SQwxgnb5gcjHSPj5JDv2rIFEuG6jbATmjy1imb1gb0361b0b'; // Use the token from the previous response

$context = stream_context_create([
    'http' => [
        'method' => 'GET',
        'header' => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
        ],
    ],
]);

$result = file_get_contents('http://127.0.0.1:8000/api/estados-cuenta', false, $context);

if ($result === FALSE) {
    echo "Error occurred\n";
} else {
    echo "Response:\n";
    echo $result;
}
