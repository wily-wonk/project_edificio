<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements MustVerifyEmail
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $fillable = [
        'name',
        'email',
        'password',
        'id_persona', // FK a personas.id_persona
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            // Laravel hashea automáticamente usando config/hashing.php
            'password' => 'hashed',
        ];
    }

    /* ----------------- Relaciones ----------------- */

    // Un usuario pertenece a una persona (users.id_persona -> personas.id_persona)
    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona', 'id_persona');
    }

    // Roles del usuario por el mismo id_persona
    public function roles()
    {
        return $this->hasMany(Rol::class, 'id_persona', 'id_persona');
    }

    // Si esa persona es empleado (1 a 1 por id_persona)
    public function empleado()
    {
        return $this->hasOne(Empleado::class, 'id_persona', 'id_persona');
    }

    // Si esa persona es residente (1 a 1 por id_persona)
    public function residente()
    {
        return $this->hasOne(Residente::class, 'id_persona', 'id_persona');
    }

    /* ------------- Helpers de roles --------------- */

    // Array simple con nombres de rol
    public function getRoleNamesAttribute()
    {
        return $this->roles->pluck('nombre')->values();
    }

    public function hasRole(string $role): bool
    {
        return $this->roles->contains('nombre', $role);
    }

    public function hasAnyRole(array|string $roles): bool
    {
        $roles = is_array($roles) ? $roles : [$roles];
        return $this->roles->pluck('nombre')->intersect($roles)->isNotEmpty();
    }
}
