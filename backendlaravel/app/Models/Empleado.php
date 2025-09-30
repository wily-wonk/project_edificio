<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Empleado extends Model
{
    protected $table = 'empleados';
    protected $primaryKey = 'id_empleado';

    protected $fillable = [
        'cargo',
        'turno',
        'sueldo',
        'id_persona',
        'id_solicitud',
    ];

    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona');
    }

    public function solicitud()
    {
        return $this->belongsTo(Solicitud::class, 'id_solicitud');
    }

    public function notificaciones()
    {
        return $this->hasMany(Notificacion::class, 'id_empleado', 'id_empleado');
    }

    public function nominas()
    {
        return $this->hasMany(Nomina::class, 'id_empleado', 'id_empleado');
    }
}
