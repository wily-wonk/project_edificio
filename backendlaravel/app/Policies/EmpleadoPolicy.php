<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Empleado;

class EmpleadoPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        // Only admins can view all employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Empleado $empleado): bool
    {
        // Admins can view any employee
        // Employees can view their own data
        return $user->hasAnyRole(['administrador', 'admin']) ||
            ($user->empleado && $user->empleado->id_empleado === $empleado->id_empleado);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        // Only admins can create employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Empleado $empleado): bool
    {
        // Only admins can update employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Empleado $empleado): bool
    {
        // Only admins can delete employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Empleado $empleado): bool
    {
        // Only admins can restore employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Empleado $empleado): bool
    {
        // Only admins can permanently delete employees
        return $user->hasAnyRole(['administrador', 'admin']);
    }
}
