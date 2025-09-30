<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Solicitud extends Model
{
    protected $table = 'solicitudes';
    protected $primaryKey = 'id_solicitud';

    protected $fillable = [
        'tipo',
        'descripcion',
        'prioridad',
        'estado',
        'id_residente',
        'id_departamento',
    ];

    public function residente()
    {
        return $this->belongsTo(Residente::class, 'id_residente');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento');
    }

    public function empleados()
    {
        return $this->hasMany(Empleado::class, 'id_solicitud');
    }
}
