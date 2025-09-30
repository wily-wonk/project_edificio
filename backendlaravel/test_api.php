<?php
// Simple script to test API endpoints with authentication

echo "Testing Login...\n";

// First, let's login to get a token
$login_data = json_encode([
    'email' => 'admin@demo.com',
    'password' => 'secret123'
]);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "http://127.0.0.1:8000/api/login");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $login_data);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json'
]);

$login_response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "Login HTTP Status Code: " . $http_code . "\n";

if ($http_code !== 200) {
    echo "Login failed. Response:\n" . $login_response . "\n";
    exit(1);
}

$login_result = json_decode($login_response, true);
$token = $login_result['data']['access_token'];

echo "Login successful. Token: " . $token . "\n\n";

echo "Testing Residentes API endpoint...\n";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "http://127.0.0.1:8000/api/residentes");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Authorization: Bearer ' . $token,
    'Accept: application/json'
]);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "Residentes HTTP Status Code: " . $http_code . "\n";
echo "Residentes Response:\n" . $response . "\n\n";

echo "Testing Empleados API endpoint...\n";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "http://127.0.0.1:8000/api/empleados");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Authorization: Bearer ' . $token,
    'Accept: application/json'
]);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "Empleados HTTP Status Code: " . $http_code . "\n";
echo "Empleados Response:\n" . $response . "\n";
