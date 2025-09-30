<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Residente;

class ResidentePolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        // Admins and empleados can view all residents
        return $user->hasAnyRole(['administrador', 'admin']) || $user->empleado !== null;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Residente $residente): bool
    {
        // Admins and empleados can view any resident
        // Residents can view their own data
        return $user->hasAnyRole(['administrador', 'admin']) ||
            $user->empleado !== null ||
            ($user->residente && $user->residente->id_residente === $residente->id_residente);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        // Only admins and empleados can create residents
        return $user->hasAnyRole(['administrador', 'admin']) || $user->empleado !== null;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Residente $residente): bool
    {
        // Only admins and empleados can update residents
        return $user->hasAnyRole(['administrador', 'admin']) || $user->empleado !== null;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Residente $residente): bool
    {
        // Only admins can delete residents
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Residente $residente): bool
    {
        // Only admins can restore residents
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Residente $residente): bool
    {
        // Only admins can permanently delete residents
        return $user->hasAnyRole(['administrador', 'admin']);
    }
}
