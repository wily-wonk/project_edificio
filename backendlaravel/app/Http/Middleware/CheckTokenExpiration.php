<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Laravel\Sanctum\PersonalAccessToken;

class CheckTokenExpiration
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Get the bearer token from the request
        $token = $request->bearerToken();

        if ($token) {
            // Find the token in the database
            $accessToken = PersonalAccessToken::findToken($token);

            if ($accessToken) {
                // Check if token has expired
                if ($accessToken->expires_at && $accessToken->expires_at->isPast()) {
                    // Token has expired, return 401
                    return response()->json([
                        'success' => false,
                        'message' => 'Token de acceso expirado. Por favor, inicia sesión nuevamente.'
                    ], 401);
                }

                // Update last used timestamp
                $accessToken->update(['last_used_at' => now()]);
            }
        }

        return $next($request);
    }
}
