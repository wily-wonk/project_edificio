<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    // Incluye localhost y 127.0.0.1 en los puertos que uses (5173/5174/5175)
    'allowed_origins' => [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5174',
        'http://localhost:5175',
        'http://127.0.0.1:5175',
    ],

    // patrón comodín para cualquier puerto local durante dev
    'allowed_origins_patterns' => ['#^http://(localhost|127\.0\.0\.1):\d+$#'],

    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,

    // IMPORTANTE: con Bearer NO necesitas credenciales/cookies
    'supports_credentials' => false,
];
