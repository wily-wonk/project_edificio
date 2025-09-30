<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Hashing Driver
    |--------------------------------------------------------------------------
    |
    | Controla el algoritmo por defecto para hashear contraseñas. Recomendado:
    | "argon2id". Si tu PHP no lo soporta, usa "bcrypt" como fallback.
    |
    */

    'driver' => 'argon2id', // <- recomendado

    /*
    |--------------------------------------------------------------------------
    | Opciones para Bcrypt
    |--------------------------------------------------------------------------
    */

    'bcrypt' => [
        'rounds' => env('BCRYPT_ROUNDS', 12),
    ],

    /*
    |--------------------------------------------------------------------------
    | Opciones para Argon
    |--------------------------------------------------------------------------
    | Ajusta los costos si tu servidor es más/menos potente.
    */

    'argon' => [
        'memory'  => 65536,  // 64 MB
        'threads' => 2,
        'time'    => 3,
    ],
];
