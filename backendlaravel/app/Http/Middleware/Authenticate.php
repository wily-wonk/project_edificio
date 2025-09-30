<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    protected function redirectTo(Request $request): ?string
    {
        // En API: NUNCA redirigir; que responda 401 JSON
        if ($request->expectsJson() || $request->is('api/*')) {
            return null;
        }

        // Si no tienes rutas web de login, puedes devolver null:
        return null; // <- evita "Route [login] not defined"
        // Si tuvieras una ruta web llamada 'login', podrías usar: return route('login');
    }
}
