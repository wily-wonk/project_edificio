<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        // Get the authenticated user
        $user = $request->user();

        // If no user is authenticated, return 401
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'No autenticado'
            ], 401);
        }

        // If no roles are specified, allow access
        if (empty($roles)) {
            return $next($request);
        }

        // Check if user has any of the required roles
        foreach ($roles as $role) {
            if ($this->userHasRole($user, $role)) {
                return $next($request);
            }
        }

        // User doesn't have any of the required roles
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para acceder a este recurso'
        ], 403);
    }

    /**
     * Check if user has the specified role
     */
    private function userHasRole($user, $role)
    {
        // For this implementation, we'll check based on the relationships
        switch ($role) {
            case 'empleado':
                return $user->empleado !== null;
            case 'residente':
                return $user->residente !== null;
            case 'administrador':
            case 'admin':
                // Check if user has admin role in roles table
                return $user->hasRole('administrador') || $user->hasRole('admin');
            default:
                return false;
        }
    }
}
