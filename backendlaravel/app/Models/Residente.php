<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Residente extends Model
{
    protected $table = 'residentes';
    protected $primaryKey = 'id_residente';

    protected $fillable = [
        'relacion_titular',
        'fecha_inicio_residencia',
        'fecha_fin_residencia',
        'es_encargado',
        'id_persona',
        'id_departamento',
    ];

    public function persona()
    {
        return $this->belongsTo(Persona::class, 'id_persona');
    }

    public function departamento()
    {
        return $this->belongsTo(Departamento::class, 'id_departamento');
    }

    public function solicitudes()
    {
        return $this->hasMany(Solicitud::class, 'id_residente');
    }

    public function facturas()
    {
        return $this->hasMany(Factura::class, 'id_residente', 'id_residente');
    }

    public function notificaciones()
    {
        return $this->hasMany(Notificacion::class, 'id_residente', 'id_residente');
    }

    public function reservas()
    {
        return $this->hasMany(ReservaArea::class, 'id_residente', 'id_residente');
    }
}
